// Rätsel des Adventskalenders. Nur der Server liest diese Datei und gibt ein Rätsel
// erst ab seinem Tag heraus. KEINE Lösungen hier eintragen, das Repo ist öffentlich!
// Lösungen gehören in die Netlify Umgebungsvariable ADVENT_LOESUNGEN.
//
// typ: "zahl" (nur Zahlen) oder "text" (freie Antwort)
// link (optional): eigene Seite für ein Mini Game, dann erscheint ein Knopf dorthin

export const RAETSEL = {
  1: {
    titel: "Ein klassischer Weihnachtsarbeitstag",
    typ: "zahl",
    text: [
      "JJ und Andy haben sich an einem gemütlichen Arbeitstag morgens jeweils einen Kaffee Crème mit Milch geholt. JJ wurde erwischt und musste das Wasser wechseln. Andy war in besonders gnädiger und spendabler Laune und hat auf sein Konto mit bereits 12 unbezahlten Kaffeestrichen alle weiteren Striche von ihm und JJ gesetzt.",
      "Später, nach dem Mensaessen, hat sich JJ erneut einen Kaffee Crème mit Hafermilch geholt, um seine Verdauung anzuregen. Andy hat sich eine frische Mate aus dem Kühlschrank genommen, um den Durst zu stillen und den Koffeingehalt im System zu erhöhen. Mit dieser Mate wurden seine Kaltgetränkeschulden zweistellig. JJ hat vor der Mittagspause fein säuberlich per PayPal seine Schulden beglichen und eine neue Liste angefangen.",
      "Zu später Stunde um 16 Uhr haben sich die beiden Kollegen noch fix jeweils einen kurzen Espresso gegönnt, und dieser wurde gnädigerweise von JJ bezahlt.",
      "Generell hat sich der Arbeitstag unglaublich effektiv angefühlt, da die frische Office Luft, gestärkt vom koffeingeladenen Körper, die Gehirnkapazitäten der beiden jungen Kollegen toll angeregt hat."
    ],
    frage: "Wie viele vertikale Striche wurden von den beiden Kollegen an diesem Tag gemacht?"
  },
  2: {
    titel: "Die Plätzchen Prüfung",
    typ: "keks",
    text: [
      "Der Weihnachtsmann hat für jeden von euch ein Plätzchen gebacken und eine Form hineingeprägt. Welche Form du bekommst, entscheidet das Schicksal. Manche haben Glück, manche bekommen den Regenschirm.",
      "Deine Aufgabe: Schneide die Form sauber aus, in einem Zug und ohne die Linie zu verlassen. Du hast genau einen Versuch."
    ]
  },
  3: {
    titel: "Hausbesuch",
    typ: "zahl",
    text: [
      "Heute lädt das Office 410 euch zu sich ein! Eine simple Frage gilt es heute zu beantworten.",
      "Beantwortet ihr diese Frage heute, erhaltet ihr vielleicht sogar heute schon eine kleine Überraschung in eurem Büro."
    ],
    frage: "Wie viele Blätter hat die Pflanze, die räumlich und gedanklich die beiden jungen Forscher voneinander trennt?"
  },
  4: {
    titel: "Gute Nachbarschaft",
    typ: "zahl",
    text: [
      "Raum 410 pflegt beste diplomatische Beziehungen zu seinen direkten Nachbarn. Die Grenze wird täglich mehrfach friedlich überquert, meist auf dem Weg zur Kaffeemaschine.",
      "Ein Mitglied der Nachbarschaft behauptet übrigens steif und fest, der echte Joni zu sein. Die Geschäftsleitung sieht das bekanntlich anders."
    ],
    frage: "Wie viele Personen sind die direkten Zimmernachbarn von Raum 410 in Richtung Osten?"
  },
  5: {
    titel: "Wo wohnen wir eigentlich?",
    typ: "zahl",
    text: [
      "Ihr geht hier jeden Tag ein und aus. Ihr bekommt hier Post. Ihr habt die Adresse vermutlich schon hundertmal in eine Mail Signatur oder ein Formular getippt.",
      "Heute gilt: NICHT NACHSCHAUEN. Kein Google, keine Mail Signatur, kein Blick auf das Klingelschild. Der Weihnachtsmann sieht alles."
    ],
    frage: "Welche Hausnummer hat das IBT in seiner Postanschrift? (Gemeint ist die Hausnummer der Straße, nicht die KIT Gebäudenummer.)"
  },
  6: {
    titel: "Der Aufstieg",
    typ: "zahl",
    text: [
      "Wer zwischen dem 4. und dem 5. Stock pendelt, kennt sie gut: die Treppe. Aber wer hat sie je gezählt?",
      "Damit es keinen Streit gibt, gilt folgende Zählweise: Gezählt wird jedes Mal, wenn es eine Stufe nach oben geht, also jeder Höhensprung Δh > 0. Das große Zwischenpodest, auf dem man sich umdreht, zählt als Stufe mit. Der letzte Schritt hinauf auf den Boden des 5. Stocks zählt ebenfalls mit. Der Boden des 4. Stocks, auf dem man losgeht, zählt nicht."
    ],
    frage: "Wie viele Stufen sind es nach dieser Zählweise vom Boden des 4. Stocks bis zum Boden des 5. Stocks?"
  },
  7: {
    titel: "Die Gästeliste",
    typ: "zahl",
    text: [
      "Am 20.11.2026 fand die erste offizielle Office Party in Raum 410 statt. Die Gästeliste war kurz, aber hochkarätig.",
      "Wer die Office News aufmerksam liest, ist heute klar im Vorteil."
    ],
    frage: "Wie viele Personen nahmen an der Office Party teil?"
  }
};
