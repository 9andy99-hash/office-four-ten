// Sammlung: fertige Rätsel, die noch keinem Türchen zugeordnet sind.
// Hier neue Rätsel mit einer eigenen Kennung eintragen (Aufbau wie in advent-raetsel.mjs),
// Lösung unter derselben Kennung in advent-loesungen.mjs. Später auf die Türchen verteilen.
// Testen geht vorher schon über adventskalender.html?kalendertest

export const SAMMLUNG = {
  fehlersuche: {
    titel: "Fälschung im Büro",
    typ: "spiel",
    spiel: "fehler",
    text: [
      "Skandal in Raum 410! Über Nacht ist eine Fälschung unseres Adventskalenderbilds aufgetaucht. Auf den ersten Blick sieht sie aus wie das Original, doch der Fälscher hat sich an ganz alltäglichen Dingen im Büro vergriffen. Die Weihnachtsdeko ist übrigens unverändert, die Fehler stecken im Büro selbst.",
      "So geht's: Du siehst das Original und die Fälschung. Insgesamt sind 8 Stellen verändert. Tippe oder klicke auf eine veränderte Stelle, egal in welchem der beiden Bilder. Gefundene Fehler werden grün eingekreist.",
      "Du hast 2 Minuten. Jeder Klick daneben kostet 3 Sekunden, also nicht wild herumklicken! Bestanden hat, wer mindestens 6 der 8 Fehler findet.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht. Am größeren Bildschirm geht's leichter."
    ]
  },
  schneeball: {
    titel: "Schneeballschlacht",
    typ: "spiel",
    spiel: "schneeball",
    text: [
      "Die Belegschaft des Nordpols hat sich hinter den Schreibtischen von Raum 410 verschanzt. Zeit für eine Schneeballschlacht!",
      "So geht's: Hinter sechs Schreibtischen tauchen nacheinander Weihnachtsmann, Rentiere, Schneemänner und Elfen auf und verschwinden schnell wieder. Tippe oder klicke sie an, solange sie zu sehen sind.",
      "Du hast 30 Sekunden. Bestanden hat, wer mindestens 15 Treffer landet. Daneben werfen kostet nichts.",
      "Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  },
  memory: {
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
  zutaten: {
    titel: "Die Backstube",
    typ: "spiel",
    spiel: "zutaten",
    text: [
      "Für die Weihnachtsplätzchen von Raum 410 fehlen noch die Zutaten. Zum Glück regnet es gerade welche vom Himmel. Leider nicht nur.",
      "So geht's: Unten steht eine Rührschüssel. Bewege sie mit der Maus oder dem Finger auf dem Spielfeld (oder mit den Pfeiltasten bzw. A und D) und fange die herabfallenden Zutaten auf: 🥚 🧈 🍫 🥜 🍯 🥛 🍋. Jede Zutat gibt einen Punkt.",
      "Vorsicht: Es fallen auch Dinge herunter, die nicht in Plätzchen gehören: 🐟 Barsch, 🧦 Socke und 🪳 Kakerlake. Wer die auffängt, verliert 3 Punkte. Mit der Zeit fällt alles schneller.",
      "Du hast 40 Sekunden. Bestanden hat, wer mindestens 25 Punkte sammelt. Nur ein Versuch, wer abbricht, hat ihn verbraucht."
    ]
  }
};
