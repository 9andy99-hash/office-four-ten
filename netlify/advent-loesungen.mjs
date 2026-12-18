// Lösungen des Adventskalenders. Der Server zeigt eine Lösung erst ab dem Tag nach dem
// Türchen und nur denen, die schon geantwortet haben. (Dass sie hier im öffentlichen Repo
// stehen, ist den Nutzern ausdrücklich egal.)
//
// Schlüssel: Türchen Nummer, oder die Kennung aus advent-sammlung.mjs, solange ein
// Rätsel noch keinem Türchen zugeordnet ist.
//   antwort     richtige Antwort, gern als Liste mehrerer erlaubter Schreibweisen
//   mindestens  nur Kopfrechnen: so viele richtige Aufgaben braucht man für den Punkt
//   anzeige     optional, so wird die Lösung angezeigt (sonst die erste Antwort)
//   erklaerung  optional, Absätze für die Auflösung
//
// Türchen ohne Eintrag hier nimmt der Server aus der Netlify Variable ADVENT_LOESUNGEN.

export const LOESUNGEN = {
  1: {
    antwort: "7",
    erklaerung: [
      "Der Knackpunkt: Kaffee und Milch werden einzeln bezahlt, ein Kaffee mit Milch macht also zwei Striche. Und es zählen nur die vertikalen Striche, denn der fünfte Strich jeder Fünfergruppe ist horizontal.",
      "Morgens: zwei Kaffee Crème mit Milch, also vier Striche auf Andys Liste, die Striche 13 bis 16. Der 15. ist der Querstrich, bleiben 3 vertikale.",
      "Mittags: JJs Kaffee mit Hafermilch kommt auf seine frische Liste, zwei vertikale Striche. Andys Mate ist sein 10. Kaltgetränk und damit ein Querstrich, also 0.",
      "16 Uhr: zwei Espresso auf JJs Liste, Strich 3 und 4, beide vertikal.",
      "Macht 3 + 2 + 2 = 7."
    ]
  },
  2: {
    antwort: "geschafft",
    anzeige: "Plätzchen heil ausgeschnitten",
    erklaerung: [
      "Gewertet wird, wer die Form einmal komplett nachgefahren hat, ohne die Linie zu verlassen."
    ]
  },
  3: {
    antwort: "10",
    erklaerung: [
      "Die Pflanze zwischen den beiden jungen Forschern hat 10 Blätter. Die Geschäftsleitung hat zur Sicherheit zweimal nachgezählt."
    ]
  },
  4: {
    antwort: "6",
    erklaerung: [
      "Laut Office News waren es genau sechs Teilnehmende. Klein, aber hochkarätig."
    ]
  },
  5: {
    antwort: "bestanden",
    mindestens: 8,
    anzeige: "mindestens 8 von 10 richtig",
    erklaerung: [
      "Für den Punkt brauchte es mindestens 8 richtige Aufgaben, trotz Rentieren."
    ]
  },
  6: {
    antwort: "geschafft",
    anzeige: "mindestens ein Punkt gegen den Weihnachtsmann",
    erklaerung: [
      "Bestanden hat, wer dem Weihnachtsmann wenigstens einen Punkt abgenommen hat."
    ]
  },
  7: {
    antwort: "20",
    erklaerung: ["Vom Boden des 4. Stocks bis zum Boden des 5. Stocks sind es nach der vereinbarten Zählweise 20 Stufen, Zwischenpodest und letzter Schritt eingeschlossen."]
  },
  8: {
    antwort: "geschafft",
    anzeige: "mehr als 50 WPM",
    erklaerung: [
      "Bestanden hat, wer in 30 Sekunden auf mehr als 50 Wörter pro Minute gekommen ist (mehr als 125 richtige Anschläge)."
    ]
  },
  9: {
    antwort: "3",
    erklaerung: ["Östlich von Raum 410 sitzen 3 Personen. Ob einer davon der echte Joni ist, bleibt offen."]
  },
  10: {
    antwort: "geschafft",
    anzeige: "kein Fehlstrich, Schnitt höchstens 600 ms",
    erklaerung: [
      "Bestanden hat, wer keinen Tee abgestrichen hat und bei den Kaffees im Schnitt höchstens 600 Millisekunden brauchte."
    ]
  },
  11: {
    antwort: ["1", "12"],
    anzeige: "1 oder 12",
    erklaerung: [
      "Die offizielle Postanschrift des IBT lautet Kaiserstraße 12, 76131 Karlsruhe. Ursprünglich war hier die 1 als Lösung hinterlegt. Damit niemand einen Punkt verliert, zählen beide Antworten als richtig."
    ]
  },
  12: {
    antwort: "geschafft",
    anzeige: "JJ rechtzeitig zusammengesetzt",
    erklaerung: [
      "Gewertet wird, wer das Puzzle vor Ablauf der Zeit fertig hatte."
    ]
  },
  13: {
    antwort: "geschafft",
    anzeige: "mindestens 3 von 4 Gefäßen im grünen Bereich",
    erklaerung: [
      "Bestanden hat, wer bei mindestens 3 der 4 Gefäße mit einem einzigen Druck (samt Nachtropfen) im Zielbereich gelandet ist."
    ]
  },
  14: {
    antwort: "geschafft",
    anzeige: "mindestens 4 von 8 Fehlern gefunden",
    erklaerung: [
      "Die 8 Fehler: Der Mond fehlt, die Mütze auf dem Monitor ist grün, das Geschenk auf dem Tisch ist grün, die Steckdose rechts an der Wand fehlt, die Computermaus ist weg, eine gelbe Lampe der Lichterkette ist rosa, der Gegenstand auf der Fensterbank ist weg und im linken Fenster fehlt ein kleiner Tannenbaum."
    ]
  },
  15: {
    antwort: "geschafft",
    anzeige: "mindestens 10 Treffer in 30 Sekunden",
    erklaerung: ["Bestanden hat, wer in 30 Sekunden JJ oder Andy mindestens 10-mal getroffen hat."]
  },
  16: {
    antwort: "geschafft",
    anzeige: "alle 8 Paare in 75 Sekunden",
    erklaerung: ["Bestanden hat, wer alle 8 Paare innerhalb von 75 Sekunden gefunden hat."]
  },
  17: {
    antwort: "geschafft",
    anzeige: "mindestens 25 Punkte in 40 Sekunden",
    erklaerung: ["Bestanden hat, wer in 40 Sekunden mindestens 25 Punkte gesammelt hat (Zutat +1, Barsch, Socke oder Kakerlake −3)."]
  },
  18: {
    antwort: ["Zimtstern", "Barsch"],
    anzeige: "Zimtstern (von JJ) oder Barsch (von Andy)",
    erklaerung: ["Wer JJ einen Punsch oder Glühwein gebracht hat, bekam das Codewort „Zimtstern“, bei Andy war es „Barsch“. Beide zählen, aber pro Person gibt es nur einen Punkt."]
  },
  19: {
    antwort: "Andy",
    erklaerung: [
      "JJ und Andy widersprechen sich, also lügt einer von beiden. Joni und JED sagen damit sicher die Wahrheit: Joni, JJ und JED waren es nicht.",
      "Würde JJ lügen, hätte Andy die Wahrheit gesagt, und dann wäre es auch Andy nicht gewesen. Dann bliebe niemand übrig. Also lügt Andy, und JJ hat recht: Andy war's. ☕"
    ]
  },
  20: {
    antwort: ["Kevin allein zu Haus", "Kevin allein zu Hause", "Kevin – Allein zu Haus", "Kevin - Allein zu Haus", "Home Alone", "Kevin"],
    anzeige: "Kevin – Allein zu Haus (Home Alone)",
    erklaerung: ["Haus mit Weihnachtsbaum, ein erschrockener Junge, die Familie im Flugzeug, zwei Einbrecher und jede Menge Fallen: Kevin – Allein zu Haus."]
  },
  21: {
    antwort: "410",
    erklaerung: ["4 + 1 + 0 = 5, die 4 ist viermal so groß wie die 1, und die 0 am Ende macht die Zahl durch 10 teilbar. Es ist natürlich unsere Raumnummer: 410."]
  },
  22: {
    antwort: ["Der Grinch", "Grinch", "Der Grinch (2018)", "The Grinch", "Wie der Grinch Weihnachten gestohlen hat"],
    anzeige: "Der Grinch",
    erklaerung: ["Grün und schlecht gelaunt, lebt mit seinem Hund auf dem Berg, klaut die Geschenke und die Weihnachtsdeko aus dem Dorf, und am Ende wächst sein Herz: Der Grinch."]
  },
  23: {
    antwort: "JED",
    erklaerung: [
      "Weil niemand den eigenen Wichtel zurückbeschenkt, laufen die Geschenke in einem großen Kreis durch alle vier. Andy schenkt an Joni. JJ kann nicht an Andy schenken und nicht an Joni (die bekommt schon von Andy), also schenkt JJ an JED.",
      "Der ganze Kreis: JJ → JED → Andy → Joni → JJ. 🎁"
    ]
  },
  24: {
    antwort: "042",
    anzeige: "0 4 2",
    erklaerung: [
      "7 3 8: Keine Ziffer ist richtig, also fallen 7, 3 und 8 weg. Bei 7 8 0 bleibt dann nur die 0, und die steht nicht hinten.",
      "6 8 2: Eine Ziffer richtig und richtig platziert. Die 8 ist raus. Stünde die 6 vorne, wäre sie auch bei 6 1 4 an der richtigen Stelle, dort steht aber keine Ziffer richtig. Also ist es die 2, und sie steht hinten.",
      "2 0 6: Zwei Ziffern richtig, beide falsch platziert. Das sind die 2 (gehört nach hinten) und die 0 (nicht in die Mitte, nicht nach hinten, also nach vorne). Die 6 ist damit raus.",
      "6 1 4: Eine Ziffer richtig an falscher Stelle. Die 1 könnte nur in die Mitte, dort stünde sie aber richtig. Also ist es die 4, und sie gehört in die Mitte. Der Code lautet 0 4 2. 🔓"
    ]
  },
};
