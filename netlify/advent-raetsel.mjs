// Rätsel des Adventskalenders. Nur der Server liest diese Datei und gibt ein Rätsel
// erst ab seinem Tag heraus. KEINE Lösungen hier eintragen, das Repo ist öffentlich!
// Lösungen gehören in die Netlify Umgebungsvariable ADVENT_LOESUNGEN.
//
// typ: "zahl" (nur Zahlen), "text" (freie Antwort), "keks" (Plätzchen Spiel) oder
//      "spiel" mit spiel: "tippen" | "giessen" | "kaffee" | "pong" (js/advent-spiele.js),
//      Antwort ist dann "geschafft (…)" oder "nicht geschafft (…)", Lösung also "geschafft"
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
    titel: "Die Wunschzettel Sekretariatsprüfung",
    typ: "spiel",
    spiel: "tippen",
    text: [
      "Der Weihnachtsmann ertrinkt in Wunschzetteln und sucht dringend Verstärkung für sein Sekretariat. Voraussetzung: zehn flinke Finger.",
      "So geht's: Nach dem Start erscheinen Wörter (diesmal mit weihnachtlichem Einschlag). Tippe sie ins Eingabefeld und schließe jedes Wort mit der Leertaste ab. Die 60 Sekunden laufen ab deinem ersten Buchstaben.",
      "Gezählt werden nur richtig getippte Wörter: WPM = richtige Anschläge (inklusive Leerzeichen) geteilt durch 5. Bestanden hat, wer MEHR als 50 WPM schafft.",
      "Achtung: Du hast genau einen Versuch. Wer das Fenster während des Tests schließt, hat ihn verbraucht. Zum Aufwärmen gibt es das normale Tippspiel unter Office Games. Am besten an einem Rechner mit richtiger Tastatur spielen."
    ]
  },
  5: {
    titel: "Gute Nachbarschaft",
    typ: "zahl",
    text: [
      "Raum 410 pflegt beste diplomatische Beziehungen zu seinen direkten Nachbarn. Die Grenze wird täglich mehrfach friedlich überquert, meist auf dem Weg zur Kaffeemaschine.",
      "Ein Mitglied der Nachbarschaft behauptet übrigens steif und fest, der echte Joni zu sein. Die Geschäftsleitung sieht das bekanntlich anders."
    ],
    frage: "Wie viele Personen sind die direkten Zimmernachbarn von Raum 410 in Richtung Osten?"
  },
  6: {
    titel: "Wo wohnen wir eigentlich?",
    typ: "zahl",
    text: [
      "Ihr geht hier jeden Tag ein und aus. Ihr bekommt hier Post. Ihr habt die Adresse vermutlich schon hundertmal in eine Mail Signatur oder ein Formular getippt.",
      "Heute gilt: NICHT NACHSCHAUEN. Kein Google, keine Mail Signatur, kein Blick auf das Klingelschild. Der Weihnachtsmann sieht alles."
    ],
    frage: "Welche Hausnummer hat das IBT in seiner Postanschrift? (Gemeint ist die Hausnummer der Straße, nicht die KIT Gebäudenummer.)"
  },
  7: {
    titel: "Der Aufstieg",
    typ: "zahl",
    text: [
      "Wer zwischen dem 4. und dem 5. Stock pendelt, kennt sie gut: die Treppe. Aber wer hat sie je gezählt?",
      "Damit es keinen Streit gibt, gilt folgende Zählweise: Gezählt wird jedes Mal, wenn es eine Stufe nach oben geht, also jeder Höhensprung Δh > 0. Das große Zwischenpodest, auf dem man sich umdreht, zählt als Stufe mit. Der letzte Schritt hinauf auf den Boden des 5. Stocks zählt ebenfalls mit. Der Boden des 4. Stocks, auf dem man losgeht, zählt nicht."
    ],
    frage: "Wie viele Stufen sind es nach dieser Zählweise vom Boden des 4. Stocks bis zum Boden des 5. Stocks?"
  },
  8: {
    titel: "Die Gästeliste",
    typ: "zahl",
    text: [
      "Am 20.11.2026 fand die erste offizielle Office Party in Raum 410 statt. Die Gästeliste war kurz, aber hochkarätig.",
      "Wer die Office News aufmerksam liest, ist heute klar im Vorteil."
    ],
    frage: "Wie viele Personen nahmen an der Office Party teil?"
  },
  11: {
    titel: "Der grüne Daumen",
    typ: "spiel",
    spiel: "giessen",
    text: [
      "Die Pflanzen von Raum 410 haben Durst. Heute darfst du gießen, aber mit Gefühl.",
      "So geht's: Nimm die Gießkanne auf und halte dann den Gießen Knopf gedrückt (oder die Leertaste). Solange du drückst, fließt Wasser in den Topf, und zwar immer schneller. Sobald du loslässt, ist Schluss. Du darfst nur EINMAL drücken.",
      "Ziel ist der grün markierte Bereich am Topf. Zu wenig Wasser, und die Pflanze verdurstet. Zu viel, und sie ertrinkt.",
      "Wichtig: Die Kanne tropft nach dem Loslassen noch kurz nach. Plane das ein! Es gibt nur einen Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  15: {
    titel: "Die Strichliste",
    typ: "spiel",
    spiel: "kaffee",
    text: [
      "Ehrlichkeit an der Kaffeemaschine ist die Grundlage jeder funktionierenden Arbeitsgruppe. Heute wird getestet, wie schnell und gewissenhaft du deine Striche setzt.",
      "So geht's: Schlage die Kaffeeliste auf. Die Maschine brummt, und nach einer zufälligen Wartezeit erscheint ein Getränk. Es kommen insgesamt fünf Getränke.",
      "☕ Kaffee (Tasse auf braunem Hintergrund): SOFORT einen Strich setzen, also auf das große Feld tippen oder klicken (oder Leertaste). Deine Reaktionszeit wird gemessen.",
      "🫖 Tee (Teekanne auf grünem Hintergrund): NICHT klicken! Tee kommt nicht auf die Kaffeeliste. Wer einen Tee abstreicht, ist sofort raus. Ebenso raus ist, wer einen Strich setzt, bevor überhaupt ein Getränk erscheint.",
      "Bestanden hat, wer keinen Fehlstrich macht und bei den Kaffees im Schnitt höchstens 400 Millisekunden braucht. Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  20: {
    titel: "Das Duell am Nordpol",
    typ: "spiel",
    spiel: "pong",
    text: [
      "Der Weihnachtsmann hat sich die Pingpong Rangliste von Raum 410 angesehen und war wenig beeindruckt. Er fordert euch heraus.",
      "So geht's: Du spielst links (grüner Schläger), der Weihnachtsmann rechts. Steuere deinen Schläger mit der Maus oder dem Finger direkt auf dem Spielfeld, oder mit den Pfeiltasten (bzw. W und S). Der Ball wird mit jedem Treffer schneller.",
      "Gespielt wird, bis einer 5 Punkte hat. Bestanden hat, wer dem Weihnachtsmann mindestens EINEN Punkt abnimmt. Er ist allerdings nicht mehr der Jüngste, und schnelle Bälle in die Ecken mag er gar nicht.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  }
};
