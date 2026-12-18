// Reine Logik des Adventskalenders (ohne Netlify), mit Node testbar.
// Türchen n geht am n. Dezember 2026 um 0:00 Uhr (Berlin) auf. Nachholen ist bis zur
// Enthüllung erlaubt (24.12. um 24 Uhr). Pro Name und Türchen genau eine Antwort.
// Die Lösung eines Türchens wird ab dem nächsten Tag aufgedeckt: wer geantwortet hat,
// sieht sie dann, und die Rangliste zählt das Türchen ab dann mit.
// Lösungen stehen in netlify/advent-loesungen.mjs (öffentlich ist den Nutzern egal),
// optional ergänzt durch die Netlify Umgebungsvariable ADVENT_LOESUNGEN.

export const JAHR = 2026;
export const ENTHUELLUNG = Date.parse("2026-12-25T00:00:00+01:00");

export function normName(roh) {
  if (typeof roh !== "string") return "";
  return roh.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
}
export const nameKey = (name) => name.toLocaleLowerCase("de");

// Wie viele Türchen sind zum Zeitpunkt jetzt offen (0 bis 24)?
export function offeneTuerchen(jetzt) {
  const teile = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(new Date(jetzt)).map((p) => [p.type, p.value])
  );
  const j = +teile.year, m = +teile.month, t = +teile.day;
  if (j > JAHR) return 24;
  if (j < JAHR || m < 12) return 0;
  return Math.min(t, 24);
}

export const vorbei = (jetzt) => jetzt >= ENTHUELLUNG;

// Lösung eines Türchens ist ab dem nächsten Tag sichtbar (und nach der Enthüllung alle)
export const aufgedeckt = (tuer, jetzt) => vorbei(jetzt) || Number(tuer) < offeneTuerchen(jetzt);

// Erlaubte Ergebnisse der Mini Games
export const SPIEL_ANTWORT = {
  keks: /^(geschafft|zerbrochen) \((Kreis|Viereck|Stern|Regenschirm)\)$/,   // "geschafft (Stern)"
  kopfrechnen: /^([0-9]|10) von 10$/,                                       // "8 von 10"
  puzzle: /^(geschafft \(\d{1,3},\d s\)|Zeit abgelaufen)$/,                // "geschafft (23,4 s)"
  spiel: /^(geschafft|nicht geschafft) \([^()]{1,40}\)$/                   // JJs Spiele (js/advent-spiele.js): "geschafft (54 WPM)"
};
export const KEKS_ANTWORT = SPIEL_ANTWORT.keks;

export function normAntwort(roh, typ) {
  if (typeof roh !== "string" && typeof roh !== "number") return "";
  let a = String(roh).replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim();
  if (typ === "zahl") a = a.replace(/\s/g, "").slice(0, 15);
  return a.slice(0, 200);
}

// Prüft eine neue Antwort. person = bisheriger Eintrag oder null.
export function neueAntwort(body, raetsel, person, jetzt) {
  const name = normName(body && body.name);
  if (name.length < 2) return { status: 400, fehler: "Bitte einen Namen mit mindestens 2 Zeichen eingeben." };
  const tuer = Number(body && body.tuer);
  if (!Number.isInteger(tuer) || tuer < 1 || tuer > 24) return { status: 400, fehler: "Dieses Türchen gibt es nicht." };
  if (vorbei(jetzt)) return { status: 403, fehler: "Der Kalender ist vorbei, Antworten sind geschlossen." };
  if (tuer > offeneTuerchen(jetzt)) return { status: 403, fehler: "Zu früh! Dieses Türchen ist noch zu." };
  const r = raetsel[tuer];
  if (!r) return { status: 404, fehler: "Hinter diesem Türchen wird noch gebastelt." };
  if (person && person.antworten && person.antworten[tuer]) return { status: 409, fehler: "Dieses Türchen hast du schon geöffnet." };
  const antwort = normAntwort(body.antwort, r.typ);
  if (!antwort) return { status: 400, fehler: "Bitte eine Antwort eingeben." };
  if (r.typ === "zahl" && !/^-?\d+([.,]\d+)?$/.test(antwort)) return { status: 400, fehler: "Bitte nur eine Zahl eingeben." };
  if (r.typ === "doppel" && antwort.split("|").length !== (r.teile || []).length) return { status: 400, fehler: "Bitte alle Teile beantworten." };
  if (SPIEL_ANTWORT[r.typ] && !SPIEL_ANTWORT[r.typ].test(antwort)) return { status: 400, fehler: "Ungültiges Ergebnis." };
  const neu = {
    ...(person || {}),
    name: person ? person.name : name,
    antworten: { ...((person && person.antworten) || {}), [tuer]: { antwort, zeit: jetzt } }
  };
  return { person: neu };
}

// ---------- Lösungen ----------
// Eine Lösung ist { antwort: "7" | ["7", "sieben"], mindestens?: 8, anzeige?: "…", erklaerung?: ["…"] }

// Datei Lösungen gewinnen, die Umgebungsvariable ({"4":"12"}) ergänzt nur fehlende Türchen.
export function loesungenZusammen(datei, envText) {
  const aus = {};
  const env = leseLoesungen(envText) || {};
  for (const [k, v] of Object.entries(env)) aus[k] = v && typeof v === "object" && !Array.isArray(v) ? v : { antwort: v };
  for (const [k, v] of Object.entries(datei || {})) aus[k] = v;
  return aus;
}

export function leseLoesungen(text) {
  if (!text) return null;
  try { const l = JSON.parse(text); return l && typeof l === "object" ? l : null; } catch { return null; }
}

const norm = (x) => String(x).toLocaleLowerCase("de").replace(/\s+/g, " ").trim().replace(",", ".");

// Doppelrätsel: Antwort "Andy | 410", Lösung { teile: [{ antwort }, { antwort }] }
export function teileRichtig(antwort, l) {
  const teile = String(antwort).split("|");
  return l.teile.map((t, i) => teile[i] !== undefined && richtig(teile[i], t));
}

export function richtig(antwort, loesung) {
  if (loesung === undefined || loesung === null || antwort === undefined || antwort === null) return false;
  const l = typeof loesung === "object" && !Array.isArray(loesung) ? loesung : { antwort: loesung };
  if (l.teile) return teileRichtig(antwort, l).every(Boolean);
  if (l.mindestens !== undefined) {
    const m = String(antwort).match(/^(\d+)/);
    return !!m && Number(m[1]) >= l.mindestens;
  }
  const a = norm(antwort);
  const liste = Array.isArray(l.antwort) ? l.antwort : [l.antwort];
  return liste.some((x) => {
    const n = norm(x);
    if (n === a || a.startsWith(n + " (")) return true;
    return /^-?[\d.]+$/.test(n) && /^-?[\d.]+$/.test(a) && parseFloat(n) === parseFloat(a);
  });
}

// Punkte für eine Antwort: normal 1 oder 0. Doppelrätsel: punkteProTeil je richtigem Teil,
// minus tippAbzug, wenn der Tipp aufgedeckt wurde (nie unter 0).
export function punkteFuer(antwort, loesung, tippGenutzt) {
  if (loesung === undefined || loesung === null || antwort === undefined || antwort === null) return 0;
  const l = typeof loesung === "object" && !Array.isArray(loesung) ? loesung : { antwort: loesung };
  if (!l.teile) return richtig(antwort, l) ? 1 : 0;
  const roh = teileRichtig(antwort, l).filter(Boolean).length * (l.punkteProTeil || 1);
  return Math.max(0, roh - (tippGenutzt ? l.tippAbzug || 0 : 0));
}
export function maxPunkte(loesung) {
  return loesung && loesung.teile ? loesung.teile.length * (loesung.punkteProTeil || 1) : 1;
}

// Was der Spieler nach dem Aufdecken zu sehen bekommt
export function aufloesung(loesung) {
  if (!loesung) return null;
  const l = typeof loesung === "object" && !Array.isArray(loesung) ? loesung : { antwort: loesung };
  const erste = Array.isArray(l.antwort) ? l.antwort[0] : l.antwort;
  return { loesung: l.anzeige || String(erste), erklaerung: l.erklaerung || [] };
}

// Rangliste: richtige Antworten zählen nur bei schon aufgedeckten Türchen.
// Die Macher spielen außer Konkurrenz: nicht in der Gesamtwertung, aber in den Mini Game Bestenlisten
export const AUSSER_KONKURRENZ = ["jj", "andy"];

export function uebersicht(personen, jetzt, loesungen) {
  loesungen = loesungen || {};
  return personen
    .filter((p) => !AUSSER_KONKURRENZ.includes(nameKey(normName(p.name))))
    .map((p) => {
      const eintraege = Object.entries(p.antworten || {});
      const tipps = p.tipps || {};
      const punkte = eintraege.reduce((s, [t, a]) => s + (aufgedeckt(t, jetzt) ? punkteFuer(a.antwort, loesungen[t], tipps[t]) : 0), 0);
      return { name: p.name, tuerchen: eintraege.length, punkte };
    })
    .sort((a, b) => b.punkte - a.punkte || b.tuerchen - a.tuerchen || a.name.localeCompare(b.name, "de"));
}

export function punkte(person, loesungen) {
  const tipps = person.tipps || {};
  return Object.entries(person.antworten || {}).reduce((s, [t, a]) => s + punkteFuer(a.antwort, loesungen[t], tipps[t]), 0);
}
