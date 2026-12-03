// Netlify Function für den Adventskalender. Erreichbar unter /api/advent
//   GET                        -> { offen, vorbei, teilnehmer: [{ name, tuerchen, punkte? }] }
//   GET  ?tuer=N&name=X        -> { tuer, raetsel, antwort }  (Rätsel erst ab seinem Tag)
//   GET  ?alle=1               -> alle Antworten, erst nach der Enthüllung (24.12. um 24 Uhr)
//   POST { name, tuer, antwort } Antwort speichern (pro Name und Türchen nur einmal)
// Gespeichert in Netlify Blobs (Store "advent"), ein Eintrag pro Person.
import { getStore } from "@netlify/blobs";
import { RAETSEL } from "../advent-raetsel.mjs";
import { normName, nameKey, offeneTuerchen, vorbei, neueAntwort, uebersicht, leseLoesungen } from "../advent-logik.mjs";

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

const loesungen = () => leseLoesungen(process.env.ADVENT_LOESUNGEN);

function oeffentlich(r) {
  return { titel: r.titel, typ: r.typ, spiel: r.spiel, text: r.text, frage: r.frage, link: r.link };
}

export default async (req) => {
  const store = getStore({ name: "advent", consistency: "strong" });
  const jetzt = Date.now();
  try {
    if (req.method === "GET") {
      const url = new URL(req.url);
      if (url.searchParams.has("alle")) {
        if (!vorbei(jetzt)) return json({ fehler: "Erst nach der Enthüllung." }, 403);
        return json({ personen: await allePersonen(store) });
      }
      if (url.searchParams.has("tuer")) {
        const tuer = Number(url.searchParams.get("tuer"));
        const name = normName(url.searchParams.get("name"));
        if (!Number.isInteger(tuer) || tuer < 1 || tuer > 24) return json({ fehler: "Dieses Türchen gibt es nicht." }, 400);
        if (name.length < 2) return json({ fehler: "Bitte einen Namen mit mindestens 2 Zeichen eingeben." }, 400);
        if (tuer > offeneTuerchen(jetzt)) return json({ fehler: "zu früh", zuFrueh: true }, 403);
        const person = await store.get(schluessel(name), { type: "json" });
        const alt = person && person.antworten && person.antworten[tuer];
        const r = RAETSEL[tuer];
        return json({ tuer, raetsel: r ? oeffentlich(r) : null, antwort: alt ? alt.antwort : null, vorbei: vorbei(jetzt) });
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
      return json({ ok: true, antwort: ergebnis.person.antworten[body.tuer].antwort }, 201);
    }
    return json({ fehler: "Methode nicht erlaubt." }, 405);
  } catch (e) {
    console.error(e);
    return json({ fehler: "Interner Fehler. Bitte später nochmal versuchen." }, 500);
  }
};

export const config = { path: "/api/advent" };
