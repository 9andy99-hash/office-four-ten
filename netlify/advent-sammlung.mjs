// Sammlung: fertige Rätsel, die noch keinem Türchen zugeordnet sind.
// Hier einfach neue Rätsel mit einer eigenen Kennung eintragen (Aufbau wie in
// advent-raetsel.mjs). Wenn alle beisammen sind, werden sie auf die Türchen verteilt.
// Testen geht vorher schon über adventskalender.html?kalendertest
//
// typ "kopfrechnen": zeitAufgabe = Sekunden pro Aufgabe
// typ "puzzle":      bild, spalten, zeilen, zeit (Sekunden)

export const SAMMLUNG = {
  kopfrechnen: {
    titel: "Rentier Rechnen",
    typ: "kopfrechnen",
    zeitAufgabe: 8,
    text: [
      "Die Rentiere haben Ausgang und sind völlig außer Rand und Band. Ausgerechnet heute muss der Weihnachtsmann seine Buchhaltung machen.",
      "Gleich kommen 10 kleine Aufgaben, eine nach der anderen. Tippe jeweils so schnell du kannst die richtige Antwort ein. Lass dich nicht ablenken."
    ]
  },
  puzzle: {
    titel: "JJ in Einzelteilen",
    typ: "puzzle",
    bild: "img/jj-nein.webp",
    spalten: 4,
    zeilen: 4,
    zeit: 45,
    text: [
      "Ein Wichtel ist mit einem Foto von JJ gestolpert. Jetzt liegt JJ in 16 Teilen auf dem Boden der Werkstatt.",
      "Setz ihn wieder zusammen, bevor die Zeit abläuft! Zieh die Teile in den Rahmen. Wenn alles an der richtigen Stelle liegt, hast du gewonnen."
    ]
  }
};
