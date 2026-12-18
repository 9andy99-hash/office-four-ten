// Rätsel des Adventskalenders. Der Server gibt ein Rätsel erst ab seinem Tag heraus.
// Lösungen stehen in advent-loesungen.mjs (gleiche Türchen Nummer).
// Neue Rätsel bitte erst in advent-sammlung.mjs sammeln, dann hier verteilen.
//
// typ: "zahl" (nur Zahlen), "text" (freie Antwort), "keks" (Plätzchen Spiel, js/keks.js),
//      "kopfrechnen" (js/kopfrechnen.js, zeitAufgabe), "puzzle" (js/puzzle.js, bild/spalten/zeilen/zeit)
//      oder "spiel" mit spiel: "tippen", "giessen", "kaffee", "pong", "kater", "wordle", "flappy" … (js/advent-spiele.js),
//      "doppel" (mehrere Teilfragen in teile, optional tipp: wird erst auf Klick geholt und kostet tippAbzug)
//      Antwort ist dann "geschafft (…)" oder "nicht geschafft (…)", Lösung also "geschafft"
// tafel/durchsagen (optional): Abfahrtstafel und Durchsagen, als Tabelle angezeigt
// link (optional): eigene Seite für ein Mini Game, dann erscheint ein Knopf dorthin

export const RAETSEL = {
  // Di 1.12.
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
  // Mi 2.12.
  2: {
    titel: "Die Plätzchen Prüfung",
    typ: "keks",
    text: [
      "Der Weihnachtsmann hat für jeden von euch ein Plätzchen gebacken und eine Form hineingeprägt. Welche Form du bekommst, entscheidet das Schicksal. Manche haben Glück, manche bekommen den Regenschirm.",
      "Deine Aufgabe: Schneide die Form sauber aus, in einem Zug und ohne die Linie zu verlassen. Du hast genau einen Versuch."
    ]
  },
  // Do 3.12.
  3: {
    titel: "Hausbesuch",
    typ: "zahl",
    text: [
      "Heute lädt das Office 410 euch zu sich ein! Eine simple Frage gilt es heute zu beantworten.",
      "Beantwortet ihr diese Frage heute, erhaltet ihr vielleicht sogar heute schon eine kleine Überraschung in eurem Büro."
    ],
    frage: "Wie viele Blätter hat die Pflanze, die räumlich und gedanklich die beiden jungen Forscher voneinander trennt?"
  },
  // Fr 4.12.
  4: {
    titel: "Die Gästeliste",
    typ: "zahl",
    text: [
      "Am 20.11.2026 fand die erste offizielle Office Party in Raum 410 statt. Die Gästeliste war kurz, aber hochkarätig.",
      "Wer die Office News aufmerksam liest, ist heute klar im Vorteil."
    ],
    frage: "Wie viele Personen nahmen an der Office Party teil?"
  },
  // Sa 5.12.
  5: {
    titel: "Rentier Rechnen",
    typ: "kopfrechnen",
    zeitAufgabe: 8,
    text: [
      "Die Rentiere haben Ausgang und sind völlig außer Rand und Band. Ausgerechnet heute muss der Weihnachtsmann seine Buchhaltung machen.",
      "Gleich kommen 10 kleine Aufgaben, eine nach der anderen. Tippe jeweils so schnell du kannst die richtige Antwort ein. Lass dich nicht ablenken."
    ]
  },
  // So 6.12.
  6: {
    titel: "Das Duell am Nordpol",
    typ: "spiel",
    spiel: "pong",
    text: [
      "Der Weihnachtsmann hat sich die Pingpong Rangliste von Raum 410 angesehen und war wenig beeindruckt. Er fordert euch heraus.",
      "So geht's: Du spielst links (grüner Schläger), der Weihnachtsmann rechts. Steuere deinen Schläger mit der Maus oder dem Finger direkt auf dem Spielfeld, oder mit den Pfeiltasten (bzw. W und S). Der Ball wird mit jedem Treffer schneller.",
      "Gespielt wird, bis einer 5 Punkte hat. Bestanden hat, wer dem Weihnachtsmann mindestens EINEN Punkt abnimmt. Er ist allerdings nicht mehr der Jüngste, und schnelle Bälle in die Ecken mag er gar nicht.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  // Mo 7.12.
  7: {
    titel: "Der Aufstieg",
    typ: "zahl",
    text: [
      "Wer zwischen dem 4. und dem 5. Stock pendelt, kennt sie gut: die Treppe. Aber wer hat sie je gezählt?",
      "Damit es keinen Streit gibt, gilt folgende Zählweise: Gezählt wird jedes Mal, wenn es eine Stufe nach oben geht, also jeder Höhensprung Δh > 0. Das große Zwischenpodest, auf dem man sich umdreht, zählt als Stufe mit. Der letzte Schritt hinauf auf den Boden des 5. Stocks zählt ebenfalls mit. Der Boden des 4. Stocks, auf dem man losgeht, zählt nicht."
    ],
    frage: "Wie viele Stufen sind es nach dieser Zählweise vom Boden des 4. Stocks bis zum Boden des 5. Stocks?"
  },
  // Di 8.12.
  8: {
    titel: "Die Wunschzettel Sekretariatsprüfung",
    typ: "spiel",
    spiel: "tippen",
    text: [
      "Der Weihnachtsmann ertrinkt in Wunschzetteln und sucht dringend Verstärkung für sein Sekretariat. Voraussetzung: zehn flinke Finger.",
      "So geht's: Nach dem Start erscheinen Wörter (diesmal mit weihnachtlichem Einschlag). Tippe sie ins Eingabefeld und schließe jedes Wort mit der Leertaste ab. Du hast 30 Sekunden, die Zeit läuft ab deinem ersten Buchstaben.",
      "Gezählt werden nur richtig getippte Wörter. Das Ergebnis wird auf eine Minute hochgerechnet: WPM = richtige Anschläge (inklusive Leerzeichen) geteilt durch 5, mal 2. Bestanden hat, wer MEHR als 50 WPM schafft, also mehr als 125 richtige Anschläge in den 30 Sekunden.",
      "Achtung: Du hast genau einen Versuch. Wer das Fenster während des Tests schließt, hat ihn verbraucht. Zum Aufwärmen gibt es das normale Tippspiel unter Office Games. Am besten an einem Rechner mit richtiger Tastatur spielen."
    ]
  },
  // Mi 9.12.
  9: {
    titel: "Gute Nachbarschaft",
    typ: "zahl",
    text: [
      "Raum 410 pflegt beste diplomatische Beziehungen zu seinen direkten Nachbarn. Die Grenze wird täglich mehrfach friedlich überquert, meist auf dem Weg zur Kaffeemaschine.",
      "Ein Mitglied der Nachbarschaft behauptet übrigens steif und fest, der echte Joni zu sein. Die Geschäftsleitung sieht das bekanntlich anders."
    ],
    frage: "Wie viele Personen sind die direkten Zimmernachbarn von Raum 410 in Richtung Osten?"
  },
  // Do 10.12.
  10: {
    titel: "Die Strichliste",
    typ: "spiel",
    spiel: "kaffee",
    text: [
      "Ehrlichkeit an der Kaffeemaschine ist die Grundlage jeder funktionierenden Arbeitsgruppe. Heute wird getestet, wie schnell und gewissenhaft du deine Striche setzt.",
      "So geht's: Schlage die Kaffeeliste auf. Die Maschine brummt, und nach einer zufälligen Wartezeit erscheint ein Getränk. Es kommen insgesamt fünf Getränke.",
      "☕ Kaffee (Tasse auf braunem Hintergrund): SOFORT einen Strich setzen, also auf das große Feld tippen oder klicken (oder Leertaste). Deine Reaktionszeit wird gemessen.",
      "🫖 Tee (Teekanne auf grünem Hintergrund): NICHT klicken! Tee kommt nicht auf die Kaffeeliste. Wer einen Tee abstreicht, ist sofort raus. Ebenso raus ist, wer einen Strich setzt, bevor überhaupt ein Getränk erscheint.",
      "Bestanden hat, wer keinen Fehlstrich macht und bei den Kaffees im Schnitt höchstens 600 Millisekunden braucht. Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  // Fr 11.12.
  11: {
    titel: "Wo wohnen wir eigentlich?",
    typ: "zahl",
    text: [
      "Ihr geht hier jeden Tag ein und aus. Ihr bekommt hier Post. Ihr habt die Adresse vermutlich schon hundertmal in eine Mail Signatur oder ein Formular getippt.",
      "Heute gilt: NICHT NACHSCHAUEN. Kein Google, keine Mail Signatur, kein Blick auf das Klingelschild. Der Weihnachtsmann sieht alles."
    ],
    frage: "Welche Hausnummer hat das IBT in seiner Postanschrift? (Gemeint ist die Hausnummer der Straße, nicht die KIT Gebäudenummer.)"
  },
  // Sa 12.12.
  12: {
    titel: "JJ in Einzelteilen",
    typ: "puzzle",
    bild: "img/jj-nein.webp",
    spalten: 4,
    zeilen: 4,
    zeit: 80,
    text: [
      "Ein Wichtel ist mit einem Foto von JJ gestolpert. Jetzt liegt JJ in 16 Teilen auf dem Boden der Werkstatt.",
      "Setz ihn wieder zusammen, bevor die Zeit abläuft! Zieh die Teile in den Rahmen. Wenn alles an der richtigen Stelle liegt, hast du gewonnen."
    ]
  },
  // So 13.12.
  13: {
    titel: "Der grüne Daumen",
    typ: "spiel",
    spiel: "giessen",
    text: [
      "Die Pflanzen von Raum 410 haben Durst. Heute darfst du gießen, aber mit Gefühl.",
      "So geht's: Es warten vier Gefäße nacheinander: Blumentopf, Schnapsglas, Vase und Kübel. Jedes ist anders groß und anders geformt und füllt sich unterschiedlich schnell.",
      "Bei jedem Gefäß hältst du den Gießen Knopf gedrückt (oder die Leertaste). Solange du drückst, fließt Wasser hinein, und zwar immer schneller. Sobald du loslässt, ist Schluss. Pro Gefäß darfst du nur EINMAL drücken.",
      "Ziel ist jeweils der grün markierte Bereich. Zu wenig Wasser, und die Pflanze verdurstet. Zu viel, und sie ertrinkt. Bestanden hat, wer mindestens 3 der 4 Gefäße richtig gießt.",
      "Wichtig: Die Kanne tropft nach dem Loslassen noch kurz nach. Plane das ein! Es gibt nur einen Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  14: {
    titel: "Fälschung im Büro",
    typ: "spiel",
    spiel: "fehler",
    text: [
      "Skandal in Raum 410! Über Nacht ist eine Fälschung unseres Adventskalenderbilds aufgetaucht. Auf den ersten Blick sieht sie aus wie das Original, doch der Fälscher hat ganze Arbeit geleistet: Manche Änderungen fallen schnell auf, andere verstecken sich in ganz alltäglichen Dingen im Büro.",
      "So geht's: Du siehst das Original und die Fälschung. Insgesamt sind 8 Stellen verändert. Tippe oder klicke auf eine veränderte Stelle, egal in welchem der beiden Bilder. Gefundene Fehler werden grün eingekreist.",
      "Du hast 2 Minuten. Jeder Klick daneben kostet 3 Sekunden, also nicht wild herumklicken! Bestanden hat, wer mindestens 4 der 8 Fehler findet.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht. Am größeren Bildschirm geht's leichter."
    ]
  },
  // Di 15.12.
  15: {
    titel: "Schneeballschlacht",
    typ: "spiel",
    spiel: "schneeball",
    text: [
      "Die beiden Erfinder dieses Adventskalenders haben sich hinter den Schreibtischen von Raum 410 verschanzt. Zeit für die Rache: Schneeballschlacht!",
      "So geht's: Hinter sechs Schreibtischen tauchen abwechselnd JJ und Andy auf und verstecken sich schnell wieder. Tippe oder klicke sie an, solange sie zu sehen sind.",
      "Du hast 30 Sekunden. Bestanden hat, wer mindestens 10 Treffer landet. Daneben werfen kostet nichts.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  // Mi 16.12.
  16: {
    titel: "Büro Memory",
    typ: "spiel",
    spiel: "memory",
    text: [
      "Wer im Büro den Überblick behält, findet auch die zweite Tasse Kaffee. Heute wird das Gedächtnis geprüft.",
      "So geht's: 16 Karten liegen verdeckt, darauf 8 Paare (Kaffee, Pflanze, Weihnachtsmann, Tannenbaum, Plätzchen, Geschenk, Tastatur, Rentier). Decke immer zwei Karten auf. Passen sie zusammen, bleiben sie liegen, sonst werden sie wieder umgedreht.",
      "Du hast 75 Sekunden. Bestanden hat, wer alle 8 Paare findet. In der Bestenliste zählt die Zeit.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  // Do 17.12.
  17: {
    titel: "Die Backstube",
    typ: "spiel",
    spiel: "zutaten",
    text: [
      "Für die Weihnachtsplätzchen von Raum 410 fehlen noch die Zutaten. Zum Glück regnet es gerade welche vom Himmel. Leider nicht nur.",
      "So geht's: Unten steht eine Rührschüssel. Bewege sie mit der Maus oder dem Finger auf dem Spielfeld (oder mit den Pfeiltasten bzw. A und D) und fange die herabfallenden Zutaten auf: 🥚 🧈 🍫 🥜 🍯 🥛 🍋. Jede Zutat gibt einen Punkt.",
      "Vorsicht: Es fallen auch Dinge herunter, die nicht in Plätzchen gehören: 🐟 Barsch, 🧦 Socke und 🪳 Kakerlake. Wer die auffängt, verliert 3 Punkte. Mit der Zeit fällt alles schneller.",
      "Du hast 40 Sekunden. Bestanden hat, wer mindestens 25 Punkte sammelt. Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  18: {
    titel: "Der Glühwein-Deal",
    typ: "text",
    text: [
      "Heute ist Weihnachtsfeier! Und die beiden Wichtel JJ und Andy sind durstig.",
      "So geht's: Bring JJ oder Andy auf der Weihnachtsfeier einen Kinderpunsch oder Glühwein. Als Dank flüstert dir der Beschenkte sein geheimes Codewort ins Ohr. Trag das Codewort hier ein, dann gibt es den Punkt.",
      "Bestechung ist heute ausdrücklich erwünscht. Es zählt ein Getränk pro Person: Wer beiden etwas bringt, bekommt zwei Codewörter, aber trotzdem nur einen Punkt. Codewörter weitersagen gilt als Betrug (wird aber nicht verfolgt).",
      "Wer heute nicht auf der Feier ist, hat leider Pech gehabt. Prost! 🍷"
    ],
    frage: "Wie lautet das geheime Codewort?"
  },
  // Sa 19.12.
  19: {
    titel: "Der Bürokater",
    typ: "spiel",
    spiel: "kater",
    text: [
      "Ein Kater hat sich in Raum 410 eingeschlichen, und er hat ganz miese Laune. Bevor er die Pflanzen umschmeißt, muss er besänftigt werden.",
      "So geht's: Schau in seine Sprechblase und gib ihm, was er will. Getränke stehen im Regal, Essen liegt im Schrank, einfach anklicken. Will er gestreichelt werden, halte ihn gedrückt, aber nicht zu lange!",
      "Schaffst du 5 Wünsche, bevor seine Wut überkocht, schläft er zufrieden ein. Du hast 30 Sekunden. Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  // So 20.12.
  20: {
    titel: "Fünf Buchstaben",
    typ: "spiel",
    spiel: "wordle",
    text: [
      "Heute wird geraten! Gesucht ist ein Wort mit 5 Buchstaben, und du hast 6 Versuche.",
      "Du darfst vorher wählen, ob du auf Deutsch oder auf Englisch spielst. Gesucht ist in beiden Sprachen derselbe Begriff.",
      "🟩 Grün: richtiger Buchstabe an der richtigen Stelle. 🟨 Gelb: Buchstabe kommt vor, steht aber woanders. ⬛ Grau: kommt gar nicht vor. Jede beliebige Kombination aus 5 Buchstaben ist als Versuch erlaubt.",
      "Nur ein Spiel, das Ergebnis wird automatisch versiegelt. Wer weniger Versuche braucht, steht in der Bestenliste weiter oben."
    ]
  },
  // Mo 21.12.
  21: {
    titel: "Andy muss nach Heidelberg",
    typ: "zahl",
    text: [
      "Notfall! Andy, der junge Forscher, muss heute schon wieder ans DKFZ nach Heidelberg. Seine Zellen haben das Wochenende nur von Luft und Liebe gelebt und sind kurz vorm Verhungern. Im Rucksack: eine Dose Weihnachtsplätzchen als Notration für die Petrischalen.",
      "Es ist Montag, 8:00 Uhr. Andy steht in der Halle von Karlsruhe Hbf, schaut auf die Anzeigetafel und hört nebenbei die Durchsagen. Er will so früh wie möglich in Heidelberg ankommen."
    ],
    tafel: {
      titel: "Abfahrt Karlsruhe Hbf",
      kopf: ["Zeit", "Zug", "Nach", "Gleis", "an Heidelberg"],
      zeilen: [
        ["08:04", "S 31", "Odenheim", "2", "–"],
        ["08:07", "ICE 692", "Berlin Hbf über Heidelberg Hbf", "3", "08:35"],
        ["08:10", "S 3", "Heidelberg Hbf über Bruchsal", "1", "09:10"],
        ["08:12", "IC 2063", "Stuttgart Hbf", "4", "–"],
        ["08:15", "RE 73", "Heidelberg Hbf über Bruchsal", "7", "08:52"],
        ["08:18", "RB 44", "Mannheim Hbf über Graben-Neudorf", "8", "–"],
        ["08:21", "TGV 9573", "Paris Est", "5", "–"],
        ["08:26", "SZ 2412", "Nordpol über Rovaniemi", "12", "–"]
      ]
    },
    durchsagen: [
      "S 31 nach Odenheim fällt heute aus. Grund: Der Lokführer backt Plätzchen.",
      "ICE 692 nach Berlin fährt heute ca. 40 Minuten später ab. Grund: ein Rentier auf der Strecke. Auch die Ankunft in Heidelberg verschiebt sich um ca. 40 Minuten.",
      "Der Kaffeeautomat an Gleis 4 ist außer Betrieb. Wir bitten um Verständnis.",
      "S 3 nach Heidelberg fährt heute von Gleis 2.",
      "Achtung an Gleis 7: Der verspätete IC 2280 aus Basel fährt um 08:15 auf Gleis 7 ein. RE 73 nach Heidelberg Hbf fährt deshalb heute von Gleis 9. Bitte beachten Sie den Gleiswechsel.",
      "TGV 9573 nach Paris: Wagen 7 fehlt heute. Reisende mit Reservierung in Wagen 7 verteilen sich bitte selbstständig.",
      "Sonderzug 2412 zum Nordpol heute in umgekehrter Wagenreihung. Der Weihnachtsmann sitzt vorne."
    ],
    frage: "Zu welchem Gleis sollte Andy laufen, um am schnellsten in Heidelberg zu sein?"
  },
  // Di 22.12.
  22: {
    titel: "Bitte rufen Sie an",
    typ: "text",
    text: [
      "Heute wird's analog! Das Codewort steht nirgends auf dieser Seite, nicht im Netz und schon gar nicht im Quelltext (ja, wir sehen dich).",
      "So geht's: Ruf auf dem Bürotelefon von Raum 410 an und frag freundlich nach dem Codewort. Wer abhebt, flüstert es dir durch die Leitung.",
      "Aber Achtung, die Codewort Hotline ist nur zwischen 13:15 und 15:13 Uhr besetzt. Wer vorher oder nachher anruft, landet bei einem sehr müden Wichtel, der gar nichts verrät.",
      "Nummer vergessen? Telefonverzeichnis, Kollegen oder Nachbarn fragen. ☎️"
    ],
    frage: "Wie lautet das Codewort?"
  },
  // Mi 23.12.
  23: {
    titel: "Doppelt hält besser",
    typ: "doppel",
    text: [
      "Kurz vor Weihnachten gibt's die doppelte Portion: zwei Rätsel, zwei Antworten und dafür auch bis zu ZWEI Punkte. Jede richtige Antwort bringt einen Punkt."
    ],
    teile: [
      {
        titel: "☕ Teil 1: Der Kaffeedieb",
        typ: "text",
        text: [
          "Skandal! Die letzte Packung Kaffeebohnen ist weg, und Raum 410 steht kurz vor dem Koffeinentzug. Vier Verdächtige wurden verhört. Genau EINER von ihnen lügt, alle anderen sagen die Wahrheit:",
          "JJ: „Andy war's.“",
          "Andy: „JJ lügt.“",
          "Joni: „Ich war's nicht.“",
          "JED: „JJ war's nicht, und ich auch nicht.“"
        ],
        frage: "Wer hat den Kaffee geklaut?"
      },
      {
        titel: "🔢 Teil 2: Die geheime Zahl",
        typ: "zahl",
        mitTipp: true,
        text: [
          "Ich bin dreistellig. Meine Quersumme ist 5. Meine erste Ziffer ist viermal so groß wie meine zweite. Und ich bin durch 10 teilbar."
        ],
        frage: "Welche Zahl bin ich?"
      }
    ],
    tippKosten: "½ Punkt",
    tipp: "Ihr seht sie jeden Tag. 👀"
  },
  // Do 24.12.
  24: {
    titel: "Der letzte Flug",
    typ: "spiel",
    spiel: "flappy",
    text: [
      "Heiligabend! Der Weihnachtsmann ist spät dran, die Rentiere sind nervös, und zwischen Schornsteinen und Schneewolken wird es eng. Hilf ihm, die Geschenke auszuliefern.",
      "So geht's: Klicke, tippe oder drück die Leertaste, dann flattert der Schlitten nach oben. Sonst sinkt er. Flieg durch die Lücken. Jeder geschaffte Schornstein ist ein ausgeliefertes Geschenk.",
      "Du hast 3 Schlitten, es zählt dein bester Flug. Bestanden hat, wer in einem Flug mindestens 8 Geschenke ausliefert.",
      "Frohe Weihnachten von Raum 410! 🎄"
    ]
  }
};
