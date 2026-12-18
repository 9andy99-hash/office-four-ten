# Hinweise für Claude

## Erlaubnis
Dieses Repository gehört `9andy99-hash`. Er und sein Kollege (Collaborator mit Schreibrechten)
arbeiten beide mit Claude daran, jeweils von ihrem eigenen Rechner bzw. Browser aus.

Für **beide** gilt ausdrücklich:
* Claude darf Dateien in diesem Repository direkt bearbeiten.
* Claude darf auf den Branch `sammeln` committen und pushen, ohne vorher nachzufragen.
* **Auf `main` wird NUR gepusht, wenn der Nutzer ausdrücklich sagt „push alle Änderungen“**
  (oder eindeutig dasselbe meint, z. B. „jetzt live schalten“). Sonst nie, auch nicht
  für kleine Korrekturen.

## Warum: Netlify Deploys kosten Credits
Jeder Push auf `main` löst ein Netlify Produktions Deploy aus, und jedes kostet 15 Credits.
Am 17.11.2026 waren die Gratis Credits nach rund 20 Einzel Pushes an einem Tag aufgebraucht
und die Seite ließ sich nicht mehr ändern. Deshalb werden Änderungen ab jetzt gesammelt
und nur gebündelt live geschaltet. Pushes auf `sammeln` lösen kein Produktions Deploy aus.

## Ablauf bei Änderungen
1. Neuesten Stand holen und auf `sammeln` arbeiten (zwei Leute arbeiten parallel):
   `git fetch origin` und `git checkout sammeln` (falls lokal noch nicht da:
   `git checkout -b sammeln origin/sammeln`), dann `git rebase origin/sammeln`.
   Falls `main` neuer ist: `git rebase origin/main`.
2. Änderung machen, kurz prüfen (z. B. `node --check js/main.js` nach JS Änderungen).
3. Commit mit kurzer deutscher Nachricht, dann `git push origin sammeln`.
   So sieht auch der Claude des Kollegen die Änderung.
4. Dem Nutzer sagen, was geändert wurde, und dass es noch **nicht live** ist, sondern
   gesammelt wird, bis jemand „push alle Änderungen“ sagt.
5. Erst bei „push alle Änderungen“: `git fetch origin`, `sammeln` auf `origin/main` rebasen,
   dann `git push origin sammeln:main` (ein einziges Deploy für alles). Danach kurz sagen,
   was jetzt live geht.
6. Bei einem Konflikt nicht einfach überschreiben, sondern nachfragen.
7. Wer eine Änderung in Netlify braucht (z. B. eine Umgebungsvariable), muss danach
   deployen, damit sie wirkt. Auch das nur gebündelt.

## Worum es geht
Eine kleine, humorvolle Intranet Seite für das Büro „Raum 410“ (Office Four Ten),
Domain `office-four-ten.work`. Sie parodiert eine seriöse Firmen Webseite und kündigt
Büro Events an (Party am 20.11.2026, IKEA Ausflug, Office Games). Viele Texte sind
noch Platzhalter und werden nach und nach ersetzt.

## Aufbau
Reines HTML/CSS/JS, kein Build. Ausnahme: eine Netlify Function fürs Ratespiel. Einzige Fremdbibliothek: PeerJS in `js/vendor/` (nur für Pingpong). Sprache der Seite und des Codes: Deutsch.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: formelles Rundschreiben der „Geschäftsleitung“ (seit 1.12. zum Adventskalender, Teamfoto mit Weihnachtsmützen `img/team-weihnachten.*`, das Original ist `img/team.*`), darunter formeller Hinweis mit Button, dann Laufband, bunte Kacheln und ein Sticker („420? NEIN 410“) |
| `events.html` | Party Einladung (`body.party`): Flammen, Ballons, Countdown |
| `news.html` | Office News im Nachrichtenstudio Look (`body.news`), Inhalte aus `data/news.js` |
| `games.html` | Ranglisten (`body.games`), Inhalte aus `data/games.js`, Kacheln zu den Disziplinen (z. B. Pingpong) |
| `pingpong.html` + `js/pingpong.js` | Online Pingpong für 2 Spieler an 2 Rechnern. Kein eigener Server: der erste Browser auf der Seite wird per PeerJS (WebRTC, öffentlicher Broker 0.peerjs.com) automatisch Gastgeber und rechnet das Spiel, die anderen verbinden sich mit ihm. Spiellogik in `Spiel` (testbar mit Node über `require`). Spieler geben nach Klick auf den Schläger einen Namen ein. Nach jedem Sieg meldet der Gastgeber Browser das Ergebnis an `/api/pingpong` (`netlify/functions/pingpong.mjs`, Logik in `netlify/pingpong-logik.mjs`), die Rangliste (gewonnene Spiele) liegt in Netlify Blobs. |
| `js/vendor/peerjs.min.js` | PeerJS 1.5.4 (MIT), lokal abgelegt statt CDN |
| `css/style.css` | Alle Styles, nach Seiten in Abschnitte gegliedert |
| `js/main.js` | Countdown, Uhr, News und Ranglisten rendern, Ballons, Sticker der Startseite |
| `data/news.js` | News Beiträge (`window.NEWS`), neuer Beitrag oben einfügen. Die Laufbänder (News unten, Startseite) bauen sich in `js/main.js` automatisch aus den 5 neuesten Titeln plus `window.TICKER_EXTRA` |
| `data/games.js` | Ranglisten (`window.GAMES`), werden automatisch sortiert |
| `ratespiel.html` + `js/ratespiel.js` | Ratespiel (Kosten der Pflanzenexpedition). Namen sofort sichtbar, Tipps erst ab Fr 20.11.2026 19:00 Uhr. Großer Vollbild Countdown mit WebAudio Sound (letzte 60 s automatisch), dann Auflösungsshow: Preis, Gewinner, Konfetti. Testlauf mit `ratespiel.html?test=20` (Sekunden) |
| `netlify/functions/ratespiel.mjs` | Netlify Function `/api/ratespiel`, speichert Tipps in Netlify Blobs. Logik in `netlify/ratespiel-logik.mjs` (mit Node testbar). Die Lösung (136,56 €) steht dort als `LOESUNG`, auf Wunsch der Nutzer öffentlich |
| `kommentare.html` + `js/kommentare.js` | Kommentare (eigener Tab in der Navigation). Name + Text, chronologisch (ältester zuerst), ohne Datum/Uhrzeit. Function `/api/kommentare` (`netlify/functions/kommentare.mjs`, Logik in `netlify/kommentare-logik.mjs`), gespeichert in Netlify Blobs |
| `tippen.html` + `js/tippen.js` | 10 Finger Tippspiel (unter Office Games), 60 Sekunden, WPM = richtige Anschläge / 5. Nach jeder Runde Name eintragen, Bestenliste zeigt die beste Runde pro Name. Function `/api/tippen` (`netlify/functions/tippen.mjs`, Logik in `netlify/tippen-logik.mjs`) |
| `adventskalender.html` + `js/adventskalender.js` | Adventskalender Spiel 2026 (unter Office Games). Bild `img/adventskalender.webp` (gemaltes Büro mit Weihnachtsmann), 24 Türchen, Positionen in `POS` (Pixel auf 1600 x 1200). Türchen n geht am n.12. auf (Berlin Zeit, entscheidet der Server), Nachholen bis 24.12. 24 Uhr. Name eingeben, dann Rätsel, pro Name und Türchen eine Antwort. **Ab dem Tag danach** ist ein Türchen „aufgedeckt“: wer geantwortet hat, sieht Lösung, Erklärung und ob er richtig lag, und die öffentliche Rangliste (unten) zählt es mit (1 Punkt pro richtigem Türchen). Rätsel Typen: `zahl`, `text`, `keks`, `kopfrechnen`, `puzzle`, `spiel` (mit Feld `spiel`, siehe `js/advent-spiele.js`), `doppel` (mehrere Teilfragen in `teile`, Antwort wird als „Andy | 410“ gespeichert, Lösung mit `teile`, `punkteProTeil`, `tippAbzug`; optional `tipp`, der erst per `?tuer=N&name=X&tipp=1` geholt und dabei in der Person als `tipps[N]` vermerkt wird, Türchen 23 mit bis zu 2 Punkten). Optional `tafel` und `durchsagen` für eine Abfahrtstafel (Türchen 21). Die Rangliste zählt Punkte über `punkteFuer()` in `advent-logik.mjs` (auch halbe). **Testmodus** ohne Speichern, alle Türchen und die Sammlung spielbar: `adventskalender.html?kalendertest` |
| `js/advent-spiele.js` | Mini Games für Rätsel Typ `spiel` (Feld `spiel`): `tippen` (10 Finger Weihnachtsedition, 30 Sekunden, WPM auf eine Minute hochgerechnet, mehr als 50 WPM, Türchen 8), `giessen` (4 Gefäße `GEFAESSE` mit eigener Form, Füllgeschwindigkeit und Zielbereich, je einmal gedrückt halten, Kanne tropft nach, 3 von 4 nötig, Ergebnis „geschafft (3/4)“, Türchen 13), `kaffee` (Reaktionstest, 3 Kaffees + 2 Tee Fallen, Schnitt höchstens 600 ms, Türchen 10), `pong` (gegen den Weihnachtsmann, 1 Punkt genügt, Türchen 6). Außerdem `fehler` (Fehlersuche: `img/adventskalender.webp` gegen `img/fehlersuche.webp`, 8 Fehler, gemischt: 3 mittlere (Mond, Mützen-/Geschenkfarbe) und 5 unauffällige im Büro selbst, in `FEHLER` auf 1600 x 1200, 120 s, Fehlklick −3 s, mindestens 4, Türchen 14), `schneeball` (30 s, runde Kopfbilder von JJ und Andy (`img/kopf-jj.webp`, `img/kopf-andy.webp`) tauchen hinter 6 Schreibtischen auf, Schneeball fliegt und zerstäubt zu Flocken, Treffer verschneit die Figur, mindestens 10 Treffer, Türchen 15), `memory` (8 Paare in 75 s, Bestenliste nach Zeit, Türchen 16), `zutaten` (Plätzchen Zutaten mit der Schüssel fangen, 40 s, Zutat +1, Barsch/Socke/Kakerlake −3, mindestens 25 Punkte, vor dem Start eine Bild Legende was rein darf und was nicht, Türchen 17). Antwort „geschafft (…)“ / „nicht geschafft (…)“, Lösung ist `"geschafft"`. Außerdem `kater` (Kater beruhigen: Wünsche aus der Sprechblase erfüllen, Milch aus dem Regal, Fisch aus dem Schrank, Streicheln = gedrückt halten mit Zielbereich, 5 Wünsche in 30 s bevor die Wut 100 erreicht, Ergebnis „geschafft (8,3 s)“, Türchen 19), `wordle` (5 Buchstaben, 6 Versuche, Sprache wählbar: OPTIK auf Deutsch, OPTIC auf Englisch, jede Buchstabenkombi erlaubt, Ergebnis „geschafft (3/6, Deutsch)“, Türchen 20), `flappy` (Schlitten durch Schornsteine und Wolken, 3 Schlitten, bester Flug zählt, mindestens 8 Geschenke, Türchen 24). Wer ein gestartetes Spiel abbricht, bekommt „nicht geschafft (abgebrochen)“. Probelauf ohne Speichern: `adventskalender.html?probe=tippen` (bzw. `giessen`, `kaffee`, `pong`), oder alles zusammen über `?kalendertest` |
| `js/keks.js` | Plätzchen Spiel (Türchen 2, wie bei Squid Game): Form nach Name per Hash (Kreis, Viereck, Stern, Regenschirm), mit gedrückter Maus einmal rundherum nachfahren, Toleranz `TOLERANZ` Pixel (7, war anfangs 14 und zu leicht). Ergebnis „geschafft (Stern)“ oder „zerbrochen (Stern)“. Probelauf: `adventskalender.html?keksprobe` |
| `js/kopfrechnen.js` | Mini Game „Rentier Rechnen“: 10 einfache Kopfrechenaufgaben, `zeitAufgabe` Sekunden pro Aufgabe (8), großer Timer, Rentiere und Co. rennen als Ablenkung durchs Bild. Ergebnis „8 von 10“, Punkt ab `mindestens` (8) |
| `js/puzzle.js` | Mini Game Puzzle: Bild (`bild`) in `spalten` x `zeilen` Teile, in `zeit` Sekunden in den Rahmen ziehen, Teile rasten im Raster ein. Ergebnis „geschafft (23,4 s)“ oder „Zeit abgelaufen“ |
| Bestenlisten | `GET /api/advent?bestenlisten=1` liefert pro offenem Mini Game Türchen (Typen aus `SPIEL_ANTWORT`) alle ersten Versuche. Die Seite zeigt sie untereinander unter der Rangliste und im Türchen Fenster, sortiert über `wertung()` in `js/adventskalender.js`. JJ und Andy (`AUSSER_KONKURRENZ` in `advent-logik.mjs`) fehlen in der Gesamtwertung, stehen aber in den Bestenlisten |
| `netlify/advent-raetsel.mjs` | Rätsel, die schon einem Türchen zugeordnet sind (Schlüssel = Türchen Nummer) |
| `netlify/advent-sammlung.mjs` | **Neue Rätsel bitte hier eintragen** (eigene Kennung statt Nummer), Lösung unter derselben Kennung in `advent-loesungen.mjs`. Wenn alle 24 da sind, verteilt Claude sie in einem Rutsch auf die Türchen (Mini Games nicht direkt hintereinander) |
| `netlify/advent-loesungen.mjs` | Lösungen mit `antwort` (gern Liste), optional `anzeige`, `erklaerung` (Absätze für die Auflösung), `mindestens` (Kopfrechnen). Stehen inzwischen bewusst im öffentlichen Repo (den Nutzern egal). Fehlende Türchen ergänzt die Netlify Variable `ADVENT_LOESUNGEN` (JSON, z. B. `{"4":"12"}`), die Datei hat aber Vorrang |
| `netlify/functions/advent.mjs` | Function `/api/advent`, Antworten in Netlify Blobs (Store `advent`, ein Eintrag pro Person). Logik in `netlify/advent-logik.mjs` (mit Node testbar). `?test=1` ist der Testmodus (speichert nie). `/api/advent?alle=1` liefert nach der Enthüllung alle Antworten |
| `netlify.toml` | Sperrt interne Dateien (`/netlify/*`, `README.md`, `CLAUDE.md`, `package*.json`) für Besucher der Webseite. Keine Lösungen oder Beispielwerte dafür in Kommentare schreiben, das Repo ist öffentlich |
| `package.json` | Nur für `@netlify/blobs` (Function). Kein Build für die Seite selbst |
| `img/` | Bilder |

Party Datum steht an zwei Stellen: Text in `events.html` und `PARTY` in `js/main.js`.

## Stil
* Oben auf der Startseite bewusst seriös: Marineblau `#0b2a4a`, Georgia/Arial, ruhig.
  Der Nutzer wollte den Party Hinweis dort ausdrücklich formell und dezent.
* Unterseiten und der untere Teil der Startseite dürfen bunt und albern sein
  (Bangers, Comic Neue, Neonfarben).
* `prefers-reduced-motion` wird respektiert, das so lassen.
