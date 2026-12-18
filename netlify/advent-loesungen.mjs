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
    antwort: "geschafft",
    anzeige: "Kater zufrieden eingeschlafen",
    erklaerung: ["Bestanden hat, wer dem Kater in 30 Sekunden 5 Wünsche erfüllt hat, bevor ihm der Kragen geplatzt ist. In der Bestenliste zählt die Zeit bis zum Einschlafen."]
  },
  20: {
    antwort: "geschafft",
    anzeige: "OPTIK (bzw. OPTIC auf Englisch)",
    erklaerung: ["Das gesuchte Wort war OPTIK, auf Englisch OPTIC. Passend für ein Büro voller Mikroskop Fans. Bestanden hat, wer es in höchstens 6 Versuchen gefunden hat."]
  },
  21: {
    antwort: "9",
    anzeige: "Gleis 9 (RE 73)",
    erklaerung: [
      "Laut Tafel wäre der ICE 692 um 08:35 in Heidelberg, aber er hat 40 Minuten Verspätung und kommt erst gegen 09:15 an. Die S 3 ist erst um 09:10 da.",
      "Schneller ist also der RE 73 mit Ankunft 08:52. Der fährt heute aber nicht von Gleis 7, weil dort der verspätete IC aus Basel einfährt, sondern von Gleis 9. Andy also schnell zu Gleis 9, die Zellen warten! 🍪"
    ]
  },
  22: {
    antwort: ["Otter"],
    anzeige: "Otter 🦦",
    erklaerung: ["Wer zwischen 13:15 und 15:13 Uhr in Raum 410 angerufen hat, bekam das Codewort „Otter“ zu hören. Danke für die netten Anrufe!"]
  },
  23: {
    teile: [{ antwort: "Andy" }, { antwort: "410" }],
    punkteProTeil: 1,
    tippAbzug: 0.5,
    anzeige: "Andy und 410",
    erklaerung: [
      "Kaffeedieb: JJ und Andy widersprechen sich, also lügt genau einer der beiden. Damit sagen Joni und JED die Wahrheit, und weder Joni noch JED noch JJ war es. Übrig bleibt Andy. Passt auch: JJ sagt die Wahrheit, Andy ist der Lügner. ☕",
      "Geheime Zahl: Durch 10 teilbar heißt, die letzte Ziffer ist 0. Die ersten beiden ergeben zusammen 5, und die erste ist viermal so groß wie die zweite, also 4 und 1. Ergibt 410, die Nummer an unserer Bürotür.",
      "Pro richtigem Teil gab es einen Punkt. Wer den Tipp aufgedeckt hat, bekam einen halben Punkt abgezogen."
    ]
  },
  24: {
    antwort: "geschafft",
    anzeige: "mindestens 8 Geschenke in einem Flug",
    erklaerung: ["Bestanden hat, wer mit einem der 3 Schlitten mindestens 8 Schornsteine geschafft hat. Frohe Weihnachten! 🎅"]
  },
};
