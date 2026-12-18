// Netlify Function für den Adventskalender. Erreichbar unter /api/advent
//   GET                        -> { offen, vorbei, teilnehmer: [{ name, tuerchen, punkte }] }
//   GET  ?tuer=N&name=X        -> { tuer, raetsel, antwort, aufloesung?, richtig? }
//                                 Rätsel erst ab seinem Tag, Auflösung ab dem nächsten Tag
//                                 und nur, wenn X schon geantwortet hat
//   GET  ?alle=1               -> alle Antworten, erst nach der Enthüllung (24.12. um 24 Uhr)
//   GET  ?bestenlisten=1       -> pro offenem Mini Game Türchen alle Ergebnisse { listen: { "6": { titel, typ, spiel, eintraege: [{ name, antwort }] } } }
//   POST { name, tuer, antwort } Antwort speichern (pro Name und Türchen nur einmal)
// Testmodus (adventskalender.html?kalendertest), speichert nie etwas:
//   GET  ?test=1&liste=1       -> alle Türchen und die Sammlung
//   GET  ?test=1&tuer=N  oder  ?test=1&sammlung=ID  -> Rätsel unabhängig vom Datum
//   POST ?test=1 { tuer | sammlung, antwort }        -> { richtig, aufloesung }
// Gespeichert in Netlify Blobs (Store "advent"), ein Eintrag pro Person.
import { getStore } from "@netlify/blobs";
import { RAETSEL } from "../advent-raetsel.mjs";
import { SAMMLUNG } from "../advent-sammlung.mjs";
import { LOESUNGEN } from "../advent-loesungen.mjs";
import {
  normName, nameKey, offeneTuerchen, vorbei, aufgedeckt, neueAntwort, uebersicht,
  loesungenZusammen, richtig, aufloesung, normAntwort, SPIEL_ANTWORT, punkteFuer, maxPunkte
} from "../advent-logik.mjs";

const json = (daten, status = 200) =>
  new Response(JSON.stringify(daten), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

const schluessel = (name) => "p-" + encodeURIComponent(nameKey(name));

async function allePersonen(store) {
  const { blobs } = await store.list({ prefix: "p-" });
  const liste = await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })));
  return liste.filter(Boolean);
}

const loesungen = () => loesungenZusammen(LOESUNGEN, process.env.ADVENT_LOESUNGEN);

function oeffentlich(r) {
  if (!r) return null;
  const { titel, typ, spiel, text, frage, link, zeitAufgabe, bild, spalten, zeilen, zeit, teile, tafel, durchsagen, tippKosten } = r;
  // Der Tipp selbst (r.tipp) bleibt auf dem Server, bis jemand ihn bewusst aufdeckt
  return { titel, typ, spiel, text, frage, link, zeitAufgabe, bild, spalten, zeilen, zeit, teile, tafel, durchsagen, tippKosten, hatTipp: !!r.tipp };
}

// Punkte zusätzlich zu richtig/falsch, nur bei Rätseln mit mehreren Teilen interessant
function punkteInfo(aus, antwort, l, tippGenutzt) {
  if (l && l.teile) { aus.punkte = punkteFuer(antwort, l, tippGenutzt); aus.maxPunkte = maxPunkte(l); aus.tippGenutzt = !!tippGenutzt; }
  return aus;
}

// Rätsel und Lösung im Testmodus finden (Türchen Nummer oder Sammlung Kennung)
function testZiel(tuer, sammlung) {
  if (sammlung) return { r: SAMMLUNG[sammlung], l: loesungen()[sammlung] };
  return { r: RAETSEL[tuer], l: loesungen()[tuer] };
}

async function testmodus(req, url) {
  if (req.method === "GET") {
    if (url.searchParams.has("liste")) {
      const tuerchen = [];
      for (let t = 1; t <= 24; t++) tuerchen.push({ tuer: t, titel: RAETSEL[t] ? RAETSEL[t].titel : null, typ: RAETSEL[t] ? RAETSEL[t].typ : null });
      const sammlung = Object.entries(SAMMLUNG).map(([id, r]) => ({ id, titel: r.titel, typ: r.typ }));
      return json({ tuerchen, sammlung });
    }
    const { r } = testZiel(Number(url.searchParams.get("tuer")), url.searchParams.get("sammlung"));
    if (url.searchParams.has("tipp")) return json({ tipp: r && r.tipp ? r.tipp : null });
    return json({ raetsel: oeffentlich(r) });
  }
  let body;
  try { body = await req.json(); } catch { return json({ fehler: "Ungültige Anfrage." }, 400); }
  const { r, l } = testZiel(Number(body.tuer), body.sammlung);
  if (!r) return json({ fehler: "Dieses Rätsel gibt es nicht." }, 404);
  const antwort = normAntwort(body.antwort, r.typ);
  return json(punkteInfo({ antwort, richtig: l ? richtig(antwort, l) : null, aufloesung: aufloesung(l) }, antwort, l, !!body.tipp));
}

export default async (req) => {
  const store = getStore({ name: "advent", consistency: "strong" });
  const jetzt = Date.now();
  const url = new URL(req.url);
  try {
    if (url.searchParams.has("test")) return await testmodus(req, url);
    if (req.method === "GET") {
      if (url.searchParams.has("alle")) {
        if (!vorbei(jetzt)) return json({ fehler: "Erst nach der Enthüllung." }, 403);
        return json({ personen: await allePersonen(store) });
      }
      if (url.searchParams.has("bestenlisten")) {
        // Nur Mini Games: deren Ergebnisse verraten keine Lösung
        const offen = vorbei(jetzt) ? 24 : offeneTuerchen(jetzt);
        const personen = await allePersonen(store);
        const listen = {};
        for (let t = 1; t <= offen; t++) {
          const r = RAETSEL[t];
          if (!r || !SPIEL_ANTWORT[r.typ]) continue;
          listen[t] = {
            titel: r.titel, typ: r.typ, spiel: r.spiel || null,
            eintraege: personen.filter((p) => p.antworten && p.antworten[t]).map((p) => ({ name: p.name, antwort: p.antworten[t].antwort }))
          };
        }
        return json({ listen });
      }
      if (url.searchParams.has("tuer")) {
        const tuer = Number(url.searchParams.get("tuer"));
        const name = normName(url.searchParams.get("name"));
        if (!Number.isInteger(tuer) || tuer < 1 || tuer > 24) return json({ fehler: "Dieses Türchen gibt es nicht." }, 400);
        if (name.length < 2) return json({ fehler: "Bitte einen Namen mit mindestens 2 Zeichen eingeben." }, 400);
        if (tuer > offeneTuerchen(jetzt)) return json({ fehler: "zu früh", zuFrueh: true }, 403);
        let person = await store.get(schluessel(name), { type: "json" });
        const alt = person && person.antworten && person.antworten[tuer];
        const r = RAETSEL[tuer];
        // Tipp aufdecken: wird vor dem Antworten vermerkt und kostet Punkte
        if (url.searchParams.has("tipp")) {
          if (!r || !r.tipp) return json({ fehler: "Für dieses Türchen gibt es keinen Tipp." }, 404);
          if (!alt && !vorbei(jetzt)) {
            person = person || { name, antworten: {} };
            person.tipps = { ...(person.tipps || {}), [tuer]: true };
            await store.setJSON(schluessel(name), person);
          }
          return json({ tipp: r.tipp });
        }
        const tippGenutzt = !!(person && person.tipps && person.tipps[tuer]);
        const antwort = {
          tuer,
          raetsel: oeffentlich(RAETSEL[tuer]),
          antwort: alt ? alt.antwort : null,
          vorbei: vorbei(jetzt),
          aufgedeckt: aufgedeckt(tuer, jetzt)
        };
        if (tippGenutzt && r && r.tipp) { antwort.tipp = r.tipp; antwort.tippGenutzt = true; }
        if (alt && aufgedeckt(tuer, jetzt)) {
          const l = loesungen()[tuer];
          antwort.aufloesung = aufloesung(l);
          antwort.richtig = l ? richtig(alt.antwort, l) : null;
          punkteInfo(antwort, alt.antwort, l, tippGenutzt);
        }
        return json(antwort);
      }
      return json({ offen: offeneTuerchen(jetzt), vorbei: vorbei(jetzt), teilnehmer: uebersicht(await allePersonen(store), jetzt, loesungen()) });
    }
    if (req.method === "POST") {
      let body;
      try { body = await req.json(); } catch { return json({ fehler: "Ungültige Anfrage." }, 400); }
      const name = normName(body && body.name);
      const person = name.length >= 2 ? await store.get(schluessel(name), { type: "json" }) : null;
      const ergebnis = neueAntwort(body, RAETSEL, person, jetzt);
      if (ergebnis.fehler) return json({ fehler: ergebnis.fehler }, ergebnis.status);
      await store.setJSON(schluessel(name), ergebnis.person);
      const tuer = Number(body.tuer);
      const gespeichert = ergebnis.person.antworten[tuer].antwort;
      const aus = { ok: true, antwort: gespeichert, aufgedeckt: aufgedeckt(tuer, jetzt) };
      if (aufgedeckt(tuer, jetzt)) {
        const l = loesungen()[tuer];
        aus.aufloesung = aufloesung(l);
        aus.richtig = l ? richtig(gespeichert, l) : null;
        punkteInfo(aus, gespeichert, l, ergebnis.person.tipps && ergebnis.person.tipps[tuer]);
      }
      return json(aus, 201);
    }
    return json({ fehler: "Methode nicht erlaubt." }, 405);
  } catch (e) {
    console.error(e);
    return json({ fehler: "Interner Fehler. Bitte später nochmal versuchen." }, 500);
  }
};

export const config = { path: "/api/advent" };
