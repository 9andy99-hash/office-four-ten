// Reine Logik des Adventskalenders (ohne Netlify), mit Node testbar.
// Türchen n geht am n. Dezember 2026 um 0:00 Uhr (Berlin) auf. Nachholen ist bis zur
// Enthüllung erlaubt (24.12. um 24 Uhr). Pro Name und Türchen genau eine Antwort.
// Lösungen stehen NICHT im Repo, sondern in der Netlify Umgebungsvariable ADVENT_LOESUNGEN.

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

// Plätzchen Spiel: z. B. "geschafft (Stern)" oder "zerbrochen (Regenschirm)"
export const KEKS_ANTWORT = /^(geschafft|zerbrochen) \((Kreis|Viereck|Stern|Regenschirm)\)$/;

// Mini Games (Typ "spiel"): z. B. "geschafft (54 WPM)" oder "nicht geschafft (Fehlstrich)"
export const SPIEL_ANTWORT = /^(geschafft|nicht geschafft) \([^()]{1,40}\)$/;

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
  if (r.typ === "keks" && !KEKS_ANTWORT.test(antwort)) return { status: 400, fehler: "Ungültiges Ergebnis." };
  if (r.typ === "spiel" && !SPIEL_ANTWORT.test(antwort)) return { status: 400, fehler: "Ungültiges Ergebnis." };
  const neu = {
    name: person ? person.name : name,
    antworten: { ...((person && person.antworten) || {}), [tuer]: { antwort, zeit: jetzt } }
  };
  return { person: neu };
}

// Übersicht für alle: wer wie viele Türchen geöffnet hat (Punkte erst nach der Enthüllung).
export function uebersicht(personen, jetzt, loesungen) {
  const zeigePunkte = vorbei(jetzt) && loesungen;
  return personen
    .map((p) => {
      const tuerchen = Object.keys(p.antworten || {}).length;
      const e = { name: p.name, tuerchen };
      if (zeigePunkte) e.punkte = punkte(p, loesungen);
      return e;
    })
    .sort((a, b) => (b.punkte || 0) - (a.punkte || 0) || b.tuerchen - a.tuerchen || a.name.localeCompare(b.name, "de"));
}

// loesungen: { "1": "7" } oder { "1": ["7", "sieben"] }
export function richtig(antwort, loesung) {
  const liste = Array.isArray(loesung) ? loesung : [loesung];
  const norm = (x) => String(x).toLocaleLowerCase("de").replace(/\s+/g, " ").trim().replace(",", ".");
  return liste.some((l) => norm(l) === norm(antwort) || norm(antwort).startsWith(norm(l) + " (") || (!isNaN(parseFloat(norm(l))) && parseFloat(norm(l)) === parseFloat(norm(antwort)) && /^-?[\d.]+$/.test(norm(antwort))));
}

export function punkte(person, loesungen) {
  return Object.entries(person.antworten || {}).filter(([t, a]) => loesungen[t] !== undefined && richtig(a.antwort, loesungen[t])).length;
}

export function leseLoesungen(text) {
  if (!text) return null;
  try { const l = JSON.parse(text); return l && typeof l === "object" ? l : null; } catch { return null; }
}
