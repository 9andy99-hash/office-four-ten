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
  // 7: Lösung fehlt noch (Treppe)
  8: {
    antwort: "geschafft",
    anzeige: "mehr als 50 WPM",
    erklaerung: [
      "Bestanden hat, wer in 60 Sekunden mehr als 50 Wörter pro Minute geschafft hat."
    ]
  },
  // 9: Lösung fehlt noch (Nachbarn)
  10: {
    antwort: "geschafft",
    anzeige: "kein Fehlstrich, Schnitt höchstens 400 ms",
    erklaerung: [
      "Bestanden hat, wer keinen Tee abgestrichen hat und bei den Kaffees im Schnitt höchstens 400 Millisekunden brauchte."
    ]
  },
  // 11: Lösung fehlt noch (Hausnummer)
  12: {
    antwort: "geschafft",
    anzeige: "JJ rechtzeitig zusammengesetzt",
    erklaerung: [
      "Gewertet wird, wer das Puzzle vor Ablauf der Zeit fertig hatte."
    ]
  },
  13: {
    antwort: "geschafft",
    anzeige: "Wasserstand im grünen Bereich",
    erklaerung: [
      "Bestanden hat, wer mit einem einzigen Druck (samt Nachtropfen) im Zielbereich gelandet ist."
    ]
  },
};
