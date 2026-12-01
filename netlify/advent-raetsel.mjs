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
  }
};
