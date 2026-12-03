// Mini Game „Rentier Rechnen“: 10 einfache Kopfrechenaufgaben unter Zeitdruck,
// während Rentiere, Schneemänner und Co. durchs Bild rennen.
// Nutzung: Kopfrechnen.spiel(behaelter, { zeitAufgabe, probe }, function (ergebnis) { ... })
//          ergebnis z. B. "8 von 10"
(function () {
  var ANZAHL = 10;
  var STOERER = ["🦌", "🦌", "🦌", "🦌", "⛄", "🎅", "🛷", "🎁", "🍪", "🔔", "🐧"];
  var ruhig = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function zufall(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  function aufgaben() {
    var arten = ["+", "+", "+", "−", "−", "−", "×", "×", "÷", "÷"], liste = [];
    arten.sort(function () { return Math.random() - .5; });
    arten.forEach(function (art) {
      var a, b, e;
      if (art === "+") { a = zufall(12, 58); b = zufall(3, 29); e = a + b; }
      else if (art === "−") { a = zufall(21, 89); b = zufall(3, 19); e = a - b; }
      else if (art === "×") { a = zufall(2, 9); b = zufall(2, 9); e = a * b; }
      else { b = zufall(2, 9); e = zufall(2, 9); a = b * e; }
      liste.push({ text: a + " " + art + " " + b, ergebnis: e });
    });
    return liste;
  }

  // kurzer Piepton für die letzten Sekunden
  var audio = null;
  function piep(hoch) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = hoch ? 1200 : 800; o.type = "square";
      g.gain.setValueAtTime(.06, audio.currentTime); g.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .12);
      o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + .13);
    } catch (e) {}
  }

  function el(tag, klasse, text) {
    var x = document.createElement(tag);
    if (klasse) x.className = klasse;
    if (text !== undefined) x.textContent = text;
    return x;
  }

  function spiel(behaelter, optionen, fertig) {
    var zeit = (optionen.zeitAufgabe || 8) * 1000;
    var liste = aufgaben(), nr = 0, richtig = 0, start = 0, laeuft = false, aus = false;
    var tick = null, stoerTimer = null, letzteSekunde = null;

    behaelter.innerHTML = "";
    var intro = el("div", "kr-intro");
    intro.appendChild(el("p", "kr-gross", "Mach dich bereit!"));
    intro.appendChild(el("p", "", "Gleich musst du ganz schnell die richtige Antwort eintippen. Lass dich von nichts ablenken."));
    intro.appendChild(el("p", "kr-klein", optionen.probe ? "Probelauf: Es wird nichts gespeichert." : "Du hast genau einen Versuch."));
    var los = el("button", "rate-knopf", "Ich bin bereit 🦌");
    los.type = "button";
    intro.appendChild(los);
    behaelter.appendChild(intro);

    var arena = el("div", "kr-arena");
    var kopf = el("div", "kr-kopf");
    var zaehler = el("span", "kr-zaehler", "");
    var uhr = el("span", "kr-uhr", "");
    kopf.appendChild(zaehler); kopf.appendChild(uhr);
    var balken = el("div", "kr-balken"); var fuell = el("i"); balken.appendChild(fuell);
    var aufgabe = el("div", "kr-aufgabe", "");
    var form = el("form", "kr-form");
    var feld = el("input"); feld.type = "text"; feld.inputMode = "numeric"; feld.autocomplete = "off"; feld.maxLength = 4;
    feld.setAttribute("aria-label", "Deine Antwort");
    var ok = el("button", "rate-knopf", "↵"); ok.type = "submit";
    form.appendChild(feld); form.appendChild(ok);
    var rueck = el("div", "kr-rueck", "");
    arena.appendChild(kopf); arena.appendChild(balken); arena.appendChild(aufgabe); arena.appendChild(form); arena.appendChild(rueck);
    arena.hidden = true;
    behaelter.appendChild(arena);

    los.addEventListener("click", function () {
      intro.hidden = true;
      arena.hidden = false;
      arena.scrollIntoView({ block: "center" });
      countdown(3);
    });

    function countdown(n) {
      if (aus) return;
      aufgabe.textContent = n > 0 ? String(n) : "LOS!";
      aufgabe.className = "kr-aufgabe kr-count";
      form.style.visibility = "hidden";
      if (n > 0) piep(false);
      if (n === 1) stoeren();
      setTimeout(function () { n > 0 ? countdown(n - 1) : naechste(); }, n > 0 ? 800 : 450);
    }

    function naechste() {
      if (aus) return;
      if (nr >= ANZAHL) return ende();
      aufgabe.className = "kr-aufgabe";
      aufgabe.textContent = liste[nr].text + " = ?";
      zaehler.textContent = "Aufgabe " + (nr + 1) + " / " + ANZAHL;
      form.style.visibility = "visible";
      feld.value = "";
      feld.focus();
      start = performance.now();
      laeuft = true;
      letzteSekunde = null;
      tick = requestAnimationFrame(ticken);
    }

    function ticken(t) {
      if (!laeuft || aus) return;
      var rest = Math.max(0, zeit - (t - start));
      var sek = Math.ceil(rest / 1000);
      uhr.textContent = (rest / 1000).toFixed(1).replace(".", ",");
      fuell.style.width = (rest / zeit * 100) + "%";
      arena.classList.toggle("kr-knapp", rest < 3000);
      if (rest < 3000 && sek !== letzteSekunde) { letzteSekunde = sek; piep(true); }
      if (rest <= 0) return werten(false);
      tick = requestAnimationFrame(ticken);
    }

    function werten(antwortGegeben) {
      if (!laeuft) return;
      laeuft = false;
      cancelAnimationFrame(tick);
      var wert = feld.value.trim();
      var korrekt = antwortGegeben && wert !== "" && Number(wert) === liste[nr].ergebnis;
      if (korrekt) richtig++;
      rueck.textContent = korrekt ? "✓" : (antwortGegeben ? "✗ " : "⏰ ") + liste[nr].ergebnis;
      rueck.className = "kr-rueck " + (korrekt ? "gut" : "schlecht");
      form.style.visibility = "hidden";
      nr++;
      setTimeout(function () { rueck.className = "kr-rueck"; naechste(); }, korrekt ? 350 : 900);
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); werten(true); });
    // richtige Antwort springt sofort weiter, Enter ist dann nicht nötig
    feld.addEventListener("input", function () {
      feld.value = feld.value.replace(/[^\d]/g, "");
      if (laeuft && feld.value !== "" && Number(feld.value) === liste[nr].ergebnis) werten(true);
    });

    function stoeren() {
      if (aus) return;
      var x = el("span", "kr-stoerer");
      var tier = STOERER[zufall(0, STOERER.length - 1)];
      x.textContent = tier;
      if (tier === "🦌" && Math.random() < .45) {
        var schild = el("b", "", String(zufall(2, 99)));
        x.appendChild(schild);
      }
      var links = Math.random() < .5, dauer = 1.6 + Math.random() * 2.2;
      x.style.top = zufall(0, 82) + "%";
      x.style.fontSize = zufall(28, 72) + "px";
      x.style.animationDuration = dauer + "s, " + (.25 + Math.random() * .3) + "s";
      x.classList.add(links ? "nach-rechts" : "nach-links");
      arena.appendChild(x);
      setTimeout(function () { x.remove(); }, dauer * 1000 + 100);
      stoerTimer = setTimeout(stoeren, ruhig ? 1800 : zufall(350, 1100));
    }

    function ende() {
      aus = true;
      clearTimeout(stoerTimer);
      arena.querySelectorAll(".kr-stoerer").forEach(function (s) { s.remove(); });
      aufgabe.className = "kr-aufgabe kr-ende";
      aufgabe.textContent = richtig + " von " + ANZAHL + " richtig";
      zaehler.textContent = "Fertig!";
      uhr.textContent = "";
      fuell.style.width = "0";
      arena.classList.remove("kr-knapp");
      rueck.className = "kr-rueck";
      if (fertig) fertig(richtig + " von " + ANZAHL);
    }

    return { stopp: function () { aus = true; laeuft = false; cancelAnimationFrame(tick); clearTimeout(stoerTimer); } };
  }

  window.Kopfrechnen = { spiel: spiel, _aufgaben: aufgaben };
})();
