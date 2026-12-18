// Mini Games für den Adventskalender (Rätsel Typ "spiel").
// Jedes Spiel: AdventSpiele[name](behaelter, { probe }, fertig) -> { stopp }
// fertig(wert) bekommt z. B. "geschafft (54 WPM)" oder "nicht geschafft (43 WPM)".
// Lösung in ADVENT_LOESUNGEN ist dann einfach "geschafft".
// Probelauf ohne Speichern: adventskalender.html?probe=tippen (giessen, kaffee, pong, fehler, schneeball, memory, zutaten, kater, wordle, flappy)
(function () {
  var ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function neu(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function knopf(text) { var b = neu("button", "rate-knopf", text); b.type = "button"; return b; }
  function startKnopf(behaelter, text, los, opt) {
    var b = knopf(text);
    b.classList.add("as-start");
    b.addEventListener("click", function () { b.remove(); if (opt && opt.gestartet) opt.gestartet(); los(); });
    behaelter.appendChild(b);
    return b;
  }
  function ergebnisZeigen(behaelter, geschafft, gross, klein) {
    var box = neu("div", "as-ergebnis " + (geschafft ? "ok" : "falsch"));
    box.appendChild(neu("b", "", gross));
    if (klein) box.appendChild(neu("span", "", klein));
    behaelter.appendChild(box);
  }

  // ============================================================
  //  1) 10 Finger Weihnachtsedition: 30 s, mehr als 50 WPM (auf eine Minute hochgerechnet)
  // ============================================================
  var WEIHNACHT = ("Advent Kerze Plätzchen Lebkuchen Glühwein Tanne Lametta Geschenk Schlitten Rentier Schnee Stern Engel Krippe Zimtstern Stollen Mistel Zuckerstange Christkind Nikolaus Stiefel Kamin Schneemann Glocke Kugel Punsch Mandarine Nuss Marzipan Bescherung Wunschzettel Wichtel Socken Pullover Mütze Schal Frost Winter Dezember Türchen Kalender Kaffee Büro Strich Pflanze Kekse Zimt Rute Sack Baum Fest Licht Gans Rotkohl Schlitten Elch Eis Ofen").split(" ");
  var KURZ = ("und der die das mit im am ist ein zu so wir ich es auf für nicht noch schon sehr gut viel heute warm kalt hell rot grün gold bald wo wer was mal nun oft ganz alle hier dort gern froh still süß klein groß neu alt ja nein du er sie uns oder aber wenn dann auch nur bis vor nach bei aus").split(" ");

  function tippen(behaelter, opt, fertig) {
    var DAUER = 30, ZIEL = 50;   // WPM = richtige Anschläge / 5 * (60 / DAUER)
    var timer = null, aus = false;
    behaelter.appendChild(neu("p", "as-hinweis", "Ziel: mehr als " + ZIEL + " WPM, also mehr als " + (ZIEL * 5 * DAUER / 60) + " richtige Anschläge in " + DAUER + " Sekunden. Die Zeit läuft ab dem ersten Buchstaben. Jedes Wort mit Leertaste abschließen."));
    startKnopf(behaelter, "⌨️ Ich bin bereit", los, opt);

    function los() {
      var feld = neu("div", "tipp-woerter notranslate");
      feld.setAttribute("translate", "no");
      var zeilen = neu("div", "as-zeilen");
      feld.appendChild(zeilen);
      var leiste = neu("div", "tipp-leiste");
      var eingabe = neu("input", "tipp-eingabe");
      eingabe.type = "text"; eingabe.autocomplete = "off"; eingabe.spellcheck = false;
      eingabe.setAttribute("autocapitalize", "off"); eingabe.setAttribute("autocorrect", "off");
      eingabe.setAttribute("aria-label", "Hier tippen");
      var uhr = neu("div", "tipp-uhr", Math.floor(DAUER / 60) + ":" + ("0" + (DAUER % 60)).slice(-2));
      leiste.append(eingabe, uhr);
      var rahmen = neu("div", "tipp-feld as-tipp");
      rahmen.append(feld, leiste);
      behaelter.appendChild(rahmen);

      var woerter = [], letztes = "";
      while (woerter.length < 400) {
        var liste = Math.random() < 0.55 ? KURZ : WEIHNACHT;
        var w = liste[Math.floor(Math.random() * liste.length)];
        if (w !== letztes) { woerter.push(w); letztes = w; }
      }
      var spans = woerter.map(function (w) {
        var s = neu("span", "", w);
        zeilen.appendChild(s); zeilen.appendChild(document.createTextNode(" "));
        return s;
      });
      var index = 0, anschlaege = 0, richtig = 0, falsch = 0, ende = 0, laeuft = false;
      spans[0].className = "aktuell";
      feld.addEventListener("click", function () { eingabe.focus(); });
      eingabe.addEventListener("paste", function (e) { e.preventDefault(); });
      eingabe.focus();

      function wortFertig() {
        var getippt = eingabe.value.trim();
        if (!getippt) { eingabe.value = ""; return; }
        if (getippt === woerter[index]) { richtig++; anschlaege += woerter[index].length + 1; spans[index].className = "ok"; }
        else { falsch++; spans[index].className = "falsch"; }
        index++;
        eingabe.value = "";
        spans[index].className = "aktuell";
        if (spans[index].offsetTop !== spans[index - 1].offsetTop)
          zeilen.style.transform = "translateY(" + (-(spans[index].offsetTop - spans[0].offsetTop)) + "px)";
      }
      eingabe.addEventListener("input", function () {
        if (aus) return;
        if (!laeuft && eingabe.value.trim()) { laeuft = true; ende = Date.now() + DAUER * 1000; timer = setInterval(tick, 200); }
        if (/\s/.test(eingabe.value)) {
          var teile = eingabe.value.split(/\s+/), rest = teile.pop();
          teile.forEach(function (t) { eingabe.value = t; wortFertig(); });
          eingabe.value = rest;
        }
        var ist = eingabe.value;
        spans[index].className = "aktuell" + (ist && woerter[index].indexOf(ist) !== 0 ? " fehler" : "");
      });
      function tick() {
        var rest = Math.max(0, Math.ceil((ende - Date.now()) / 1000));
        uhr.textContent = Math.floor(rest / 60) + ":" + ("0" + (rest % 60)).slice(-2);
        uhr.classList.toggle("knapp", rest <= 10);
        if (rest <= 0) schluss();
      }
      function schluss() {
        clearInterval(timer); aus = true;
        eingabe.disabled = true; feld.classList.add("vorbei");
        var wpm = Math.round(anschlaege / 5 * 60 / DAUER);
        var ok = wpm > ZIEL;
        ergebnisZeigen(behaelter, ok, wpm + " WPM",
          (ok ? "🎄 Geschafft! Der Weihnachtsmann stellt dich als Wunschzettel Sekretär ein." : "❄️ Leider nicht über " + ZIEL + " WPM. Die Elfen tippen schneller.") +
          " (" + richtig + " richtig, " + falsch + " falsch)");
        fertig((ok ? "geschafft" : "nicht geschafft") + " (" + wpm + " WPM)");
      }
    }
    return { stopp: function () { clearInterval(timer); aus = true; } };
  }

  // ============================================================
  //  2) Pflanze gießen: 4 Gefäße, je einmal gedrückt halten, 3 von 4 müssen passen
  // ============================================================
  var GEFAESSE = [
    // breite/hoehe in px, faktor = wie schnell es sich füllt, min/max = Zielbereich in %
    { name: "Blumentopf", pflanze: "🌱", breite: 90, hoehe: 200, form: "polygon(0 0, 100% 0, 86% 100%, 14% 100%)", faktor: 1, min: 62, max: 72 },
    { name: "Schnapsglas", pflanze: "🌵", breite: 48, hoehe: 100, form: "polygon(0 0, 100% 0, 82% 100%, 18% 100%)", faktor: 1.7, min: 50, max: 65 },
    { name: "Vase", pflanze: "🌷", breite: 56, hoehe: 250, form: "polygon(30% 0, 70% 0, 70% 12%, 100% 40%, 100% 100%, 0 100%, 0 40%, 30% 12%)", faktor: 1.35, min: 74, max: 84 },
    { name: "Kübel", pflanze: "🌳", breite: 150, hoehe: 140, form: "polygon(0 0, 100% 0, 92% 100%, 8% 100%)", faktor: 0.65, min: 36, max: 48 }
  ];
  function giessen(behaelter, opt, fertig) {
    var START_TEMPO = 8, BESCHL = 18;    // Prozent pro Sekunde, Prozent pro Sekunde² (mal faktor)
    var NACHLAUF = 0.3;                  // Sekunden, in denen die Kanne nachtropft
    var NOETIG = 3;                      // so viele Gefäße müssen passen
    var rahmen = 0, warten = 0, aus = false;

    var titel = neu("p", "as-gefaess-titel", "");
    var spielfeld = neu("div", "as-giessen");
    var pflanze = neu("div", "as-pflanze", "🌱");
    var topf = neu("div", "as-topf");
    var innen = neu("div", "as-topf-innen");
    var ziel = neu("div", "as-ziel");
    var wasser = neu("div", "as-wasser");
    innen.append(wasser, ziel);
    topf.appendChild(innen);
    var anzeige = neu("div", "as-prozent", "0 %");
    spielfeld.append(pflanze, topf, anzeige);
    var chips = neu("div", "as-chips");
    behaelter.append(titel, spielfeld, chips);
    var halten = knopf("💧 Gedrückt halten zum Gießen");
    halten.classList.add("as-halten");
    halten.disabled = true;
    behaelter.appendChild(halten);

    var nr = -1, g = null, treffer = 0, stand = 0, tempo = 0, phase = "aus", tStart = 0, tLos = 0, tempoLos = 0, letzte = 0;
    function zeichne() {
      wasser.style.height = Math.min(100, stand) + "%";
      anzeige.textContent = Math.round(stand) + " %";
    }
    function naechstes() {
      nr++;
      if (nr >= GEFAESSE.length) return schluss();
      g = GEFAESSE[nr];
      stand = 0; tempo = 0; phase = "bereit";
      titel.textContent = "Gefäß " + (nr + 1) + " von " + GEFAESSE.length + ": " + g.name;
      pflanze.textContent = g.pflanze;
      spielfeld.className = "as-giessen";
      topf.style.width = g.breite + "px";
      topf.style.height = g.hoehe + "px";
      topf.style.clipPath = innen.style.clipPath = g.form;
      ziel.style.bottom = g.min + "%"; ziel.style.height = (g.max - g.min) + "%";
      zeichne();
      halten.disabled = false;
      halten.focus();
    }
    startKnopf(behaelter, "🪴 Gießkanne aufnehmen", naechstes, opt);
    titel.textContent = "4 Gefäße, je ein Versuch. Mindestens " + NOETIG + " müssen im grünen Bereich landen.";

    function an(e) {
      if (phase !== "bereit" || halten.disabled) return;
      if (e) e.preventDefault();
      phase = "giessen"; tStart = letzte = performance.now();
      spielfeld.classList.add("laeuft");
      rahmen = requestAnimationFrame(schritt);
    }
    function los(e) {
      if (phase !== "giessen") return;
      if (e) e.preventDefault();
      phase = "nachlauf"; tLos = performance.now(); tempoLos = tempo;
      halten.disabled = true;
    }
    function schritt(jetzt) {
      if (aus) return;
      var dt = Math.min(0.05, (jetzt - letzte) / 1000); letzte = jetzt;
      if (phase === "giessen") {
        tempo = (START_TEMPO + BESCHL * (jetzt - tStart) / 1000) * g.faktor;
      } else if (phase === "nachlauf") {
        var t = (jetzt - tLos) / 1000;
        tempo = Math.max(0, tempoLos * (1 - t / NACHLAUF));
        if (t >= NACHLAUF) { zeichne(); return auswerten(); }
      }
      stand += tempo * dt;
      if (stand >= 100) { stand = 100; zeichne(); return auswerten(); }
      zeichne();
      rahmen = requestAnimationFrame(schritt);
    }
    function auswerten() {
      phase = "fertig"; halten.disabled = true;
      spielfeld.classList.remove("laeuft");
      var p = Math.round(stand), ok = stand >= g.min && stand <= g.max;
      if (ok) treffer++;
      pflanze.textContent = ok ? "🌿" : stand < g.min ? "🥀" : "🫧";
      spielfeld.classList.add(ok ? "ok" : "falsch");
      chips.appendChild(neu("span", "as-chip " + (ok ? "ok" : "falsch"), (ok ? "✅ " : stand < g.min ? "🥀 " : "🫧 ") + g.name + " " + p + " %"));
      warten = setTimeout(naechstes, 1400);
    }
    function schluss() {
      phase = "aus"; halten.disabled = true;
      titel.textContent = "Alle Gefäße gegossen.";
      var ok = treffer >= NOETIG;
      ergebnisZeigen(behaelter, ok, treffer + " von " + GEFAESSE.length,
        ok ? "🌿 Grüner Daumen bestätigt! Die Sauerstoffproduktion in Raum 410 ist gesichert."
          : "🥀 Leider nur " + treffer + " von " + GEFAESSE.length + ". Nötig waren " + NOETIG + ". Die Pflanzen reichen eine Beschwerde bei der Geschäftsleitung ein.");
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + treffer + "/" + GEFAESSE.length + ")");
    }
    halten.addEventListener("pointerdown", an);
    halten.addEventListener("pointerup", los);
    halten.addEventListener("pointercancel", los);
    halten.addEventListener("pointerleave", los);
    halten.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    function taste(e) {
      if (e.code !== "Space" || halten.disabled) return;
      if (e.type === "keydown" && !e.repeat) an(e);
      else if (e.type === "keyup") los(e);
      else e.preventDefault();
    }
    halten.addEventListener("keydown", taste);
    halten.addEventListener("keyup", taste);
    return { stopp: function () { aus = true; cancelAnimationFrame(rahmen); clearTimeout(warten); } };
  }

  // ============================================================
  //  3) Kaffeestrich Reaktionstest: bei Kaffee sofort Strich, bei Tee nicht
  // ============================================================
  function kaffee(behaelter, opt, fertig) {
    var GRENZE = 600;        // Durchschnitt in ms, der höchstens erreicht werden darf
    var TEE_ZEIT = 1100;     // so lange bleibt ein Tee stehen
    var KAFFEE_MAX = 1500;   // so lange wartet ein Kaffee höchstens
    var signale = ["kaffee", "kaffee", "kaffee", "tee", "tee"];
    for (var i = signale.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = signale[i]; signale[i] = signale[j]; signale[j] = x; }
    if (signale[0] === "tee") { var k = signale.indexOf("kaffee"); signale[k] = "tee"; signale[0] = "kaffee"; }

    var feld = neu("button", "as-kaffee");
    feld.type = "button";
    feld.disabled = true;
    var bild = neu("span", "as-kaffee-bild", "☕❓");
    var text = neu("span", "as-kaffee-text", "Warte auf die Maschine …");
    var striche = neu("span", "as-striche", "");
    feld.append(bild, text, striche);
    behaelter.appendChild(feld);
    var t = null, aus = false, nr = -1, zustand = "warten", gezeigt = 0, zeiten = [];

    startKnopf(behaelter, "☕ Kaffeeliste aufschlagen", function () { feld.disabled = false; feld.focus(); weiter(); }, opt);

    function weiter() {
      nr++;
      if (nr >= signale.length) return schluss(true);
      zustand = "warten";
      bild.textContent = "⏳"; text.textContent = "Die Maschine brummt …";
      feld.className = "as-kaffee";
      t = setTimeout(zeigen, 1200 + Math.random() * 2300);
    }
    function zeigen() {
      if (aus) return;
      zustand = signale[nr]; gezeigt = performance.now();
      if (zustand === "kaffee") {
        bild.textContent = "☕"; text.textContent = "KAFFEE"; feld.className = "as-kaffee kaffee";
        t = setTimeout(function () { zeiten.push(KAFFEE_MAX); striche.textContent += "|"; weiter(); }, KAFFEE_MAX);
      } else {
        bild.textContent = "🫖"; text.textContent = "TEE"; feld.className = "as-kaffee tee";
        t = setTimeout(weiter, TEE_ZEIT);
      }
    }
    function klick(e) {
      if (e) e.preventDefault();
      if (aus || feld.disabled || nr < 0 || zustand === "pause") return;
      clearTimeout(t);
      if (zustand === "warten") return schluss(false, "Fehlstrich! Strich gesetzt, bevor überhaupt ein Kaffee da war. Das gilt als Betrugsversuch.");
      if (zustand === "tee") return schluss(false, "Das war ein Tee! Tee kommt nicht auf die Kaffeeliste.");
      if (zustand === "kaffee") {
        zeiten.push(Math.round(performance.now() - gezeigt));
        striche.textContent += "|";
        bild.textContent = "✏️"; text.textContent = zeiten[zeiten.length - 1] + " ms";
        zustand = "pause";
        t = setTimeout(weiter, 700);
      }
    }
    function schluss(sauber, warum) {
      aus = true; clearTimeout(t); feld.disabled = true;
      var schnitt = zeiten.length ? Math.round(zeiten.reduce(function (a, b) { return a + b; }, 0) / zeiten.length) : 0;
      var ok = sauber && schnitt <= GRENZE;
      feld.className = "as-kaffee " + (ok ? "kaffee" : "tee");
      bild.textContent = ok ? "🏆" : "🚫";
      text.textContent = ok ? "Vorbildliche Strichführung!" : "Kaffeeliste gesperrt";
      if (!sauber) {
        ergebnisZeigen(behaelter, false, "Disqualifiziert", warum);
        fertig("nicht geschafft (" + (zustand === "tee" ? "Tee gestrichen" : "Fehlstrich") + ")");
      } else {
        ergebnisZeigen(behaelter, ok, "Ø " + schnitt + " ms",
          ok ? "☕ Geschafft! Schneller und ehrlicher hat noch niemand Striche gesetzt." : "🐌 Zu langsam. Erlaubt sind höchstens " + GRENZE + " ms im Schnitt. Einzelzeiten: " + zeiten.join(", ") + " ms");
        fertig((ok ? "geschafft" : "nicht geschafft") + " (Ø " + schnitt + " ms)");
      }
    }
    feld.addEventListener("pointerdown", klick);
    feld.addEventListener("keydown", function (e) { if ((e.code === "Space" || e.code === "Enter") && !e.repeat) klick(e); });
    feld.addEventListener("click", function (e) { e.preventDefault(); });
    return { stopp: function () { aus = true; clearTimeout(t); } };
  }

  // ============================================================
  //  4) Pingpong gegen den Weihnachtsmann: ein Punkt genügt
  // ============================================================
  function pong(behaelter, opt, fertig) {
    var W = 600, H = 400, PB = 10, PH = 70, RAND = 18, R = 7;
    var SANTA_TEMPO = 290, SPIELER_TEMPO = 520, BALL_START = 300, BALL_MAX = 950, FAKTOR = 1.08, SIEG = 5;
    var canvas = neu("canvas", "as-pong");
    canvas.width = W; canvas.height = H;
    behaelter.appendChild(canvas);
    var stand = neu("p", "as-hinweis", "Du: 0  ·  🎅: 0");
    behaelter.appendChild(stand);
    var ctx = canvas.getContext("2d");
    var spielerY = H / 2, santaY = H / 2, ball = null, punkte = { du: 0, santa: 0 }, fehler = 0;
    var tasten = {}, ziel = null, rahmen = 0, letzte = 0, pause = 0, aus = false;
    var flocken = [];
    for (var i = 0; i < 40; i++) flocken.push({ x: Math.random() * W, y: Math.random() * H, v: 15 + Math.random() * 30 });

    function aufschlag(richtung) {
      var a = (Math.random() * 0.8 - 0.4);
      ball = { x: W / 2, y: H / 2, vx: Math.cos(a) * BALL_START * richtung, vy: Math.sin(a) * BALL_START };
      pause = 0.9;
      fehler = (Math.random() - 0.5) * 50;
    }
    function zeichne() {
      ctx.fillStyle = "#0b1a33"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.7)";
      flocken.forEach(function (f) { ctx.fillRect(f.x, f.y, 2, 2); });
      ctx.setLineDash([8, 10]); ctx.strokeStyle = "rgba(255,215,0,.5)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#1f7a3a"; ctx.fillRect(RAND, spielerY - PH / 2, PB, PH);
      ctx.fillStyle = "#c1121f"; ctx.fillRect(W - RAND - PB, santaY - PH / 2, PB, PH);
      ctx.fillStyle = "#fff"; ctx.fillRect(W - RAND - PB, santaY - PH / 2, PB, 8);
      ctx.font = "28px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("🎅", W - RAND - PB - 26, santaY);
      ctx.font = "bold 44px Impact, sans-serif"; ctx.fillStyle = "rgba(255,255,255,.25)";
      ctx.fillText(punkte.du, W / 2 - 50, 40); ctx.fillText(punkte.santa, W / 2 + 50, 40);
      if (ball) { ctx.fillStyle = "#ffd700"; ctx.beginPath(); ctx.arc(ball.x, ball.y, R, 0, Math.PI * 2); ctx.fill(); }
    }
    function schritt(jetzt) {
      if (aus) return;
      var dt = Math.min(0.033, (jetzt - letzte) / 1000); letzte = jetzt;
      if (!ruhig) flocken.forEach(function (f) { f.y += f.v * dt; if (f.y > H) { f.y = 0; f.x = Math.random() * W; } });
      // Spieler
      if (tasten.hoch) spielerY -= SPIELER_TEMPO * dt;
      if (tasten.runter) spielerY += SPIELER_TEMPO * dt;
      if (ziel !== null) spielerY += Math.max(-SPIELER_TEMPO * 1.6 * dt, Math.min(SPIELER_TEMPO * 1.6 * dt, ziel - spielerY));
      spielerY = Math.max(PH / 2, Math.min(H - PH / 2, spielerY));
      // Weihnachtsmann: folgt dem Ball nur, wenn er auf ihn zukommt
      var soll = ball && ball.vx > 0 ? ball.y + fehler : H / 2;
      santaY += Math.max(-SANTA_TEMPO * dt, Math.min(SANTA_TEMPO * dt, soll - santaY));
      santaY = Math.max(PH / 2, Math.min(H - PH / 2, santaY));
      // Ball
      if (pause > 0) pause -= dt;
      else if (ball) {
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        if (ball.y < R) { ball.y = R; ball.vy = Math.abs(ball.vy); }
        if (ball.y > H - R) { ball.y = H - R; ball.vy = -Math.abs(ball.vy); }
        if (ball.vx < 0 && ball.x - R <= RAND + PB && ball.x > RAND && Math.abs(ball.y - spielerY) <= PH / 2 + R) abprallen(spielerY, 1);
        if (ball.vx > 0 && ball.x + R >= W - RAND - PB && ball.x < W - RAND && Math.abs(ball.y - santaY) <= PH / 2 + R) { abprallen(santaY, -1); fehler = (Math.random() - 0.5) * 50; }
        if (ball.x < -R) { punkte.santa++; return punkt(-1); }
        if (ball.x > W + R) { punkte.du++; return punkt(1); }
      }
      zeichne();
      rahmen = requestAnimationFrame(schritt);
    }
    function abprallen(schlaegerY, richtung) {
      var tempo = Math.min(BALL_MAX, Math.hypot(ball.vx, ball.vy) * FAKTOR);
      var winkel = Math.max(-1, Math.min(1, (ball.y - schlaegerY) / (PH / 2))) * 1.0;
      ball.vx = Math.cos(winkel) * tempo * richtung;
      ball.vy = Math.sin(winkel) * tempo;
      ball.x = richtung > 0 ? RAND + PB + R : W - RAND - PB - R;
    }
    function punkt(wer) {
      stand.textContent = "Du: " + punkte.du + "  ·  🎅: " + punkte.santa;
      if (punkte.santa >= SIEG || punkte.du >= SIEG) return schluss();
      aufschlag(wer > 0 ? -1 : 1);
      zeichne();
      rahmen = requestAnimationFrame(schritt);
    }
    function schluss() {
      aus = true; ball = null; zeichne();
      var ok = punkte.du >= 1;
      var st = punkte.du + ":" + punkte.santa;
      ergebnisZeigen(behaelter, ok, st,
        punkte.du >= SIEG ? "🏆 Unglaublich! Du hast den Weihnachtsmann besiegt. Er überlegt, in Rente zu gehen."
          : ok ? "🎄 Geschafft! Du hast dem Weihnachtsmann mindestens einen Punkt abgenommen. Ho ho … oh."
            : "🎅 Ho ho ho! Der Weihnachtsmann gewinnt zu null. Vielleicht nächstes Jahr.");
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + st + ")");
    }
    function position(e) {
      var r = canvas.getBoundingClientRect();
      ziel = (e.clientY - r.top) / r.height * H;
    }
    canvas.addEventListener("pointermove", position);
    canvas.addEventListener("pointerdown", function (e) { position(e); e.preventDefault(); });
    canvas.addEventListener("pointerleave", function () { ziel = null; });
    canvas.style.touchAction = "none";
    function taste(e) {
      var an = e.type === "keydown";
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") { tasten.hoch = an; ziel = null; e.preventDefault(); }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { tasten.runter = an; ziel = null; e.preventDefault(); }
    }
    zeichne();
    startKnopf(behaelter, "🏓 Gegen den Weihnachtsmann antreten", function () {
      document.addEventListener("keydown", taste);
      document.addEventListener("keyup", taste);
      aufschlag(-1);
      letzte = performance.now();
      rahmen = requestAnimationFrame(schritt);
    }, opt);
    return { stopp: function () {
      aus = true; cancelAnimationFrame(rahmen);
      document.removeEventListener("keydown", taste);
      document.removeEventListener("keyup", taste);
    } };
  }

  // ============================================================
  //  5) Fehlersuche: Bürobild links Original, rechts verändert. 8 Fehler, 90 s, mindestens 6
  // ============================================================
  // Fehler in Pixeln auf dem 1600 x 1200 Bild (img/fehlersuche.webp ist die veränderte Fassung)
  var FEHLER = [
    { x: 267, y: 132, r: 50 },   // Mond fehlt
    { x: 1112, y: 478, r: 60 },  // Mütze auf dem Monitor grün
    { x: 423, y: 590, r: 55 },   // Geschenk auf dem Tisch grün
    { x: 1477, y: 503, r: 42 },  // Steckdose rechts an der Wand fehlt
    { x: 1067, y: 636, r: 40 },  // Computermaus fehlt
    { x: 456, y: 107, r: 32 },   // gelbe Lampe der Lichterkette ist rosa
    { x: 476, y: 498, r: 42 },   // Gegenstand auf der Fensterbank fehlt
    { x: 350, y: 395, r: 44 }    // kleiner Tannenbaum im linken Fenster fehlt
  ];
  function fehler(behaelter, opt, fertig) {
    var DAUER = 120, NOETIG = 4, STRAFE = 3;
    var timer = null, aus = false, ende = 0, gefunden = {};
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "0 von " + FEHLER.length + " gefunden");
    var uhr = neu("span", "as-uhr", "2:00");
    kopf.append(info, uhr);
    var bilder = neu("div", "as-fehler");
    var rahmen = [["img/adventskalender.webp", "Original"], ["img/fehlersuche.webp", "Fälschung"]].map(function (b) {
      var r = neu("div", "as-fehler-bild");
      var img = neu("img"); img.src = b[0]; img.alt = b[1]; img.draggable = false;
      r.append(img, neu("span", "as-fehler-label", b[1]));
      bilder.appendChild(r);
      return r;
    });
    behaelter.appendChild(neu("p", "as-hinweis", "Tippe auf die Stellen, an denen sich die beiden Bilder unterscheiden. Falsche Klicks kosten " + STRAFE + " Sekunden."));
    startKnopf(behaelter, "🔍 Lupe auspacken", function () {
      behaelter.append(kopf, bilder);
      ende = Date.now() + DAUER * 1000;
      timer = setInterval(tick, 200);
      rahmen.forEach(function (r) { r.addEventListener("pointerdown", klick); });
    }, opt);
    function tick() {
      var rest = Math.max(0, Math.ceil((ende - Date.now()) / 1000));
      uhr.textContent = Math.floor(rest / 60) + ":" + ("0" + (rest % 60)).slice(-2);
      uhr.classList.toggle("knapp", rest <= 10);
      if (rest <= 0) schluss();
    }
    function markieren(f, klasse) {
      rahmen.forEach(function (r) {
        var k = neu("span", "as-kringel " + klasse);
        k.style.left = (f.x / 16) + "%"; k.style.top = (f.y / 12) + "%";
        k.style.width = k.style.height = (f.r * 2 / 16) + "%";
        r.appendChild(k);
      });
    }
    function klick(e) {
      if (aus) return;
      e.preventDefault();
      var b = e.currentTarget.getBoundingClientRect();
      var x = (e.clientX - b.left) / b.width * 1600, y = (e.clientY - b.top) / b.height * 1200;
      for (var i = 0; i < FEHLER.length; i++) {
        var f = FEHLER[i];
        if (!gefunden[i] && Math.hypot(x - f.x, y - f.y) <= f.r) {
          gefunden[i] = true;
          markieren(f, "ok");
          var n = Object.keys(gefunden).length;
          info.textContent = n + " von " + FEHLER.length + " gefunden";
          if (n === FEHLER.length) schluss();
          return;
        }
        if (gefunden[i] && Math.hypot(x - f.x, y - f.y) <= f.r) return; // schon gefunden, keine Strafe
      }
      ende -= STRAFE * 1000;
      var m = neu("span", "as-daneben", "−" + STRAFE + " s");
      m.style.left = (x / 16) + "%"; m.style.top = (y / 12) + "%";
      e.currentTarget.appendChild(m);
      setTimeout(function () { m.remove(); }, 900);
      tick();
    }
    function schluss() {
      if (aus) return;
      aus = true; clearInterval(timer);
      FEHLER.forEach(function (f, i) { if (!gefunden[i]) markieren(f, "fehlt"); });
      var n = Object.keys(gefunden).length, ok = n >= NOETIG;
      ergebnisZeigen(behaelter, ok, n + " von " + FEHLER.length,
        (ok ? "🔍 Adlerauge! Dir entgeht in Raum 410 nichts." : "🙈 Nötig waren " + NOETIG + ". Die fehlenden Stellen sind jetzt rot markiert."));
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + n + "/" + FEHLER.length + ")");
    }
    return { stopp: function () { aus = true; clearInterval(timer); } };
  }

  // ============================================================
  //  6) Schneeballschlacht: 30 s, Figuren tauchen hinter Schreibtischen auf, mindestens 15 Treffer
  // ============================================================
  function schneeball(behaelter, opt, fertig) {
    var DAUER = 30, NOETIG = 10, FIGUREN = [["img/kopf-jj.webp", "JJ"], ["img/kopf-andy.webp", "Andy"]];
    var timer = null, spawn = null, aus = false, ende = 0, treffer = 0, wuerfe = 0;
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "0 Treffer");
    var uhr = neu("span", "as-uhr", "0:30");
    kopf.append(info, uhr);
    var feld = neu("div", "as-schnee");
    var loecher = [];
    for (var i = 0; i < 6; i++) {
      var l = neu("div", "as-loch");
      var fig = neu("button", "as-figur", ""); fig.type = "button"; fig.tabIndex = -1;
      l.append(fig, neu("div", "as-tisch"));
      feld.appendChild(l);
      loecher.push({ el: l, fig: fig, oben: false, t: null });
    }
    FIGUREN.forEach(function (f) { var v = new Image(); v.src = f[0]; });  // vorladen
    behaelter.appendChild(neu("p", "as-hinweis", "Triff in " + DAUER + " Sekunden mindestens " + NOETIG + "-mal JJ oder Andy, wenn sie hinter den Schreibtischen auftauchen."));
    startKnopf(behaelter, "❄️ Schneebälle formen", function () {
      behaelter.append(kopf, feld);
      ende = Date.now() + DAUER * 1000;
      timer = setInterval(tick, 200);
      naechste();
    }, opt);
    feld.addEventListener("pointerdown", function (e) {
      if (aus) return;
      e.preventDefault();
      wuerfe++;
      var b = feld.getBoundingClientRect();
      var zx = e.clientX - b.left, zy = e.clientY - b.top;
      // Schneeball fliegt von unten in der Mitte zum Ziel und zerstäubt dort zu Flocken
      var ball = neu("span", "as-ball");
      ball.style.left = (b.width / 2) + "px"; ball.style.top = (b.height + 10) + "px";
      feld.appendChild(ball);
      requestAnimationFrame(function () { ball.style.left = zx + "px"; ball.style.top = zy + "px"; ball.classList.add("fliegt"); });
      setTimeout(function () {
        ball.remove();
        var puff = neu("span", "as-puff");
        puff.style.left = zx + "px"; puff.style.top = zy + "px";
        for (var k = 0; k < 6; k++) { var f = neu("i", "", "❄"); f.style.setProperty("--w", (k * 60) + "deg"); puff.appendChild(f); }
        feld.appendChild(puff);
        setTimeout(function () { puff.remove(); }, 650);
      }, ruhig ? 0 : 140);
      var ziel = loecher.filter(function (h) { return h.oben && (h.fig === e.target || h.fig.contains(e.target)); })[0];
      if (!ziel) return;
      treffer++;
      info.textContent = treffer + " Treffer";
      ziel.el.classList.add("verschneit");
      var plus = neu("span", "as-plus", "+1");
      ziel.el.appendChild(plus);
      setTimeout(function () { plus.remove(); ziel.el.classList.remove("verschneit"); }, 700);
      runter(ziel, 450);
    });
    function runter(h, verz) {
      clearTimeout(h.t);
      h.oben = false;
      h.t = setTimeout(function () { h.el.classList.remove("oben"); }, verz || 0);
    }
    function naechste() {
      if (aus) return;
      var frei = loecher.filter(function (h) { return !h.oben && !h.el.classList.contains("oben"); });
      if (frei.length) {
        var h = frei[Math.floor(Math.random() * frei.length)];
        var f = FIGUREN[Math.floor(Math.random() * FIGUREN.length)];
        h.fig.innerHTML = "";
        var bild = neu("img"); bild.src = f[0]; bild.alt = f[1]; bild.draggable = false;
        h.fig.appendChild(bild);
        h.oben = true; h.el.classList.add("oben");
        h.t = setTimeout(function () { runter(h); }, 750 + Math.random() * 650);
      }
      spawn = setTimeout(naechste, 380 + Math.random() * 420);
    }
    function tick() {
      var rest = Math.max(0, Math.ceil((ende - Date.now()) / 1000));
      uhr.textContent = "0:" + ("0" + rest).slice(-2);
      uhr.classList.toggle("knapp", rest <= 5);
      if (rest <= 0) schluss();
    }
    function schluss() {
      aus = true; clearInterval(timer); clearTimeout(spawn);
      loecher.forEach(function (h) { runter(h); });
      var ok = treffer >= NOETIG;
      ergebnisZeigen(behaelter, ok, treffer + " Treffer",
        (ok ? "☃️ Volltreffer! JJ und Andy ergeben sich und kündigen eine Revanche an." : "🌨️ Nötig waren " + NOETIG + ". JJ und Andy lachen sich ins Fäustchen.") +
        " (" + wuerfe + " Würfe)");
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + treffer + " Treffer)");
    }
    return { stopp: function () { aus = true; clearInterval(timer); clearTimeout(spawn); loecher.forEach(function (h) { clearTimeout(h.t); }); } };
  }

  // ============================================================
  //  7) Memory: 8 Paare in 75 s finden
  // ============================================================
  function memory(behaelter, opt, fertig) {
    var DAUER = 75, MOTIVE = ["☕", "🪴", "🎅", "🎄", "🍪", "🎁", "⌨️", "🦌"];
    var timer = null, aus = false, start = 0, ende = 0, offen = [], paare = 0, zuege = 0, sperre = false;
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "0 von 8 Paaren · 0 Züge");
    var uhr = neu("span", "as-uhr", "1:15");
    kopf.append(info, uhr);
    var feld = neu("div", "as-memory");
    var karten = MOTIVE.concat(MOTIVE);
    for (var i = karten.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = karten[i]; karten[i] = karten[j]; karten[j] = x; }
    karten = karten.map(function (m) {
      var k = neu("button", "as-karte"); k.type = "button";
      k.appendChild(neu("span", "as-karte-vorne", m));
      k.appendChild(neu("span", "as-karte-hinten", "410"));
      k.disabled = true;
      var o = { el: k, motiv: m, fertig: false };
      k.addEventListener("click", function () { umdrehen(o); });
      feld.appendChild(k);
      return o;
    });
    behaelter.appendChild(neu("p", "as-hinweis", "Finde alle 8 Paare in " + DAUER + " Sekunden. Gewertet wird die Zeit."));
    startKnopf(behaelter, "🃏 Karten mischen", function () {
      behaelter.append(kopf, feld);
      karten.forEach(function (k) { k.el.disabled = false; });
      start = Date.now(); ende = start + DAUER * 1000;
      timer = setInterval(tick, 200);
    }, opt);
    function umdrehen(k) {
      if (aus || sperre || k.fertig || offen.indexOf(k) >= 0) return;
      k.el.classList.add("offen");
      offen.push(k);
      if (offen.length < 2) return;
      zuege++;
      var a = offen[0], b = offen[1];
      if (a.motiv === b.motiv) {
        a.fertig = b.fertig = true;
        a.el.classList.add("paar"); b.el.classList.add("paar");
        offen = []; paare++;
        if (paare === MOTIVE.length) return schluss(true);
      } else {
        sperre = true;
        setTimeout(function () { a.el.classList.remove("offen"); b.el.classList.remove("offen"); offen = []; sperre = false; }, 700);
      }
      info.textContent = paare + " von 8 Paaren · " + zuege + (zuege === 1 ? " Zug" : " Züge");
    }
    function tick() {
      var rest = Math.max(0, Math.ceil((ende - Date.now()) / 1000));
      uhr.textContent = Math.floor(rest / 60) + ":" + ("0" + (rest % 60)).slice(-2);
      uhr.classList.toggle("knapp", rest <= 10);
      if (rest <= 0) schluss(false);
    }
    function schluss(ok) {
      if (aus) return;
      aus = true; clearInterval(timer);
      karten.forEach(function (k) { k.el.disabled = true; });
      var sek = ((Date.now() - start) / 1000).toFixed(1).replace(".", ",");
      info.textContent = paare + " von 8 Paaren · " + zuege + (zuege === 1 ? " Zug" : " Züge");
      if (ok) {
        ergebnisZeigen(behaelter, true, sek + " s", "🧠 Alle Paare gefunden, in " + zuege + " Zügen. Gedächtnis wie ein Elefant (oder ein Rentier).");
        fertig("geschafft (" + sek + " s, " + zuege + " Züge)");
      } else {
        ergebnisZeigen(behaelter, false, paare + " von 8", "⏰ Zeit abgelaufen. Vielleicht hilft mehr Kaffee.");
        fertig("nicht geschafft (" + paare + " von 8 Paaren)");
      }
    }
    return { stopp: function () { aus = true; clearInterval(timer); } };
  }

  // ============================================================
  //  8) Plätzchen Zutaten fangen: 40 s, Schüssel unten, mindestens 25 Punkte
  // ============================================================
  function zutaten(behaelter, opt, fertig) {
    var W = 600, H = 420, DAUER = 40, NOETIG = 25, STRAFE = 3, SCHUESSEL = 90;
    var GUT = ["🥚", "🧈", "🍫", "🥜", "🍯", "🥛", "🍋"], SCHLECHT = ["🐟", "🧦", "🪳"];
    var canvas = neu("canvas", "as-zutaten");
    canvas.width = W; canvas.height = H;
    canvas.style.touchAction = "none";
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "0 Punkte");
    var uhr = neu("span", "as-uhr", "0:40");
    kopf.append(info, uhr);
    var ctx = canvas.getContext("2d");
    var x = W / 2, ziel = null, tasten = {}, teile = [], effekte = [], punkte = 0, gefangen = 0, fehlgriffe = 0;
    var rahmen = 0, aus = false, start = 0, letzte = 0, naechstes = 0;
    var legende = neu("div", "as-legende");
    var rein = neu("div", "as-leg ja");
    rein.appendChild(neu("b", "", "✅ Rein in den Teig (+1)"));
    rein.appendChild(neu("div", "as-leg-emoji", GUT.join(" ")));
    var raus = neu("div", "as-leg nein");
    raus.appendChild(neu("b", "", "🚫 Bloß nicht fangen (−" + STRAFE + ")"));
    var verboten = neu("div", "as-leg-emoji");
    SCHLECHT.forEach(function (e) { verboten.appendChild(neu("span", "as-verboten", e)); });
    raus.appendChild(verboten);
    legende.append(rein, raus);
    behaelter.appendChild(legende);
    behaelter.appendChild(neu("p", "as-hinweis", "Kein Fisch, keine Socke, kein Krabbeltier! " + DAUER + " Sekunden, bestanden ab " + NOETIG + " Punkten."));
    function zeichne() {
      ctx.fillStyle = "#3b2412"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.06)";
      for (var i = 0; i < W; i += 40) ctx.fillRect(i, 0, 20, H);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff";
      ctx.font = "34px serif";
      teile.forEach(function (t) { ctx.fillText(t.e, t.x, t.y); });
      ctx.font = "64px serif"; ctx.fillText("🥣", x, H - 34);
      ctx.font = "bold 26px Impact, sans-serif";
      effekte.forEach(function (f) { ctx.fillStyle = f.gut ? "rgba(0,255,0," + f.a + ")" : "rgba(255,45,85," + f.a + ")"; ctx.fillText(f.t, f.x, f.y); });
    }
    function schritt(jetzt) {
      if (aus) return;
      var dt = Math.min(0.033, (jetzt - letzte) / 1000); letzte = jetzt;
      var vergangen = (jetzt - start) / 1000, rest = DAUER - vergangen;
      uhr.textContent = "0:" + ("0" + Math.max(0, Math.ceil(rest))).slice(-2);
      uhr.classList.toggle("knapp", rest <= 5);
      if (rest <= 0) return schluss();
      // Schüssel
      var tempo = 620;
      if (tasten.links) x -= tempo * dt;
      if (tasten.rechts) x += tempo * dt;
      if (ziel !== null) x += Math.max(-tempo * 1.6 * dt, Math.min(tempo * 1.6 * dt, ziel - x));
      x = Math.max(SCHUESSEL / 2, Math.min(W - SCHUESSEL / 2, x));
      // Neue Teile, wird mit der Zeit schneller
      var stufe = vergangen / DAUER;
      if (jetzt >= naechstes) {
        var schlecht = Math.random() < 0.22 + 0.1 * stufe;
        var liste = schlecht ? SCHLECHT : GUT;
        teile.push({ e: liste[Math.floor(Math.random() * liste.length)], gut: !schlecht, x: 25 + Math.random() * (W - 50), y: -20, v: 135 + 150 * stufe + Math.random() * 55 });
        naechstes = jetzt + (720 - 380 * stufe) * (0.6 + Math.random() * 0.8);
      }
      teile.forEach(function (t) { t.y += t.v * dt; });
      teile = teile.filter(function (t) {
        if (t.y >= H - 62 && t.y <= H - 20 && Math.abs(t.x - x) <= SCHUESSEL / 2) {
          if (t.gut) { punkte++; gefangen++; } else { punkte -= STRAFE; fehlgriffe++; }
          effekte.push({ t: t.gut ? "+1" : "−" + STRAFE, gut: t.gut, x: x, y: H - 80, a: 1 });
          info.textContent = punkte + " Punkte";
          return false;
        }
        return t.y < H + 30;
      });
      effekte.forEach(function (f) { f.y -= 50 * dt; f.a -= 1.6 * dt; });
      effekte = effekte.filter(function (f) { return f.a > 0; });
      zeichne();
      rahmen = requestAnimationFrame(schritt);
    }
    function schluss() {
      aus = true; cancelAnimationFrame(rahmen); teile = []; zeichne();
      loesen();
      var ok = punkte >= NOETIG;
      ergebnisZeigen(behaelter, ok, punkte + " Punkte",
        (ok ? "🍪 Teig ist fertig! Die Plätzchen sind gerettet." : "🐟 Nötig waren " + NOETIG + ". Der Teig schmeckt leicht nach Barsch.") +
        " (" + gefangen + " Zutaten, " + fehlgriffe + "× Unsinn gefangen)");
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + punkte + " Punkte)");
    }
    function position(e) { var r = canvas.getBoundingClientRect(); ziel = (e.clientX - r.left) / r.width * W; }
    function taste(e) {
      var an = e.type === "keydown";
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { tasten.links = an; ziel = null; e.preventDefault(); }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { tasten.rechts = an; ziel = null; e.preventDefault(); }
    }
    function loesen() { document.removeEventListener("keydown", taste); document.removeEventListener("keyup", taste); }
    canvas.addEventListener("pointermove", position);
    canvas.addEventListener("pointerdown", function (e) { position(e); e.preventDefault(); });
    zeichne();
    startKnopf(behaelter, "🥣 Schüssel schnappen", function () {
      behaelter.append(kopf, canvas);
      document.addEventListener("keydown", taste);
      document.addEventListener("keyup", taste);
      start = letzte = naechstes = performance.now();
      rahmen = requestAnimationFrame(schritt);
    }, opt);
    return { stopp: function () { aus = true; cancelAnimationFrame(rahmen); loesen(); } };
  }


  // ============================================================
  //  Kater beruhigen (Türchen 19): 30 s, 5 Wünsche erfüllen, bevor die Wut 100 erreicht
  //  Wünsche: Milch (Regal), Fisch (Schrank), Streicheln (gedrückt halten, nicht zu lange)
  // ============================================================
  function kater(behaelter, opt, fertig) {
    var DAUER = 30, ZIEL = 5, START_WUT = 50;
    var STREICHEL_MIN = 1.0, STREICHEL_MAX = 2.6;   // Sekunden: ab wann es reicht, ab wann er kratzt
    var REGAL = [["☕", "Kaffee"], ["🍷", "Glühwein"], ["🥛", "Milch"], ["🧃", "Saft"], ["🧉", "Mate"], ["🍺", "Bier"]];
    var SCHRANK = [["🥦", "Brokkoli"], ["🐟", "Fisch"], ["🧦", "Socke"], ["🍪", "Plätzchen"]];
    var WUNSCH = { milch: "🥛", fisch: "🐟", streicheln: "✋" };
    var wuensche = ["milch", "fisch", "streicheln"];
    var extra = ["milch", "fisch", "streicheln"];
    wuensche.push(extra[Math.floor(Math.random() * 3)], extra[Math.floor(Math.random() * 3)]);
    for (var i = wuensche.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = wuensche[i]; wuensche[i] = wuensche[j]; wuensche[j] = t; }

    var wut = START_WUT, erfuellt = 0, wunsch = null, wunschSeit = 0, aus = false, start = 0, letzte = 0, rahmen = 0, pause = 0;
    var streichelStart = 0, gekratzt = false, gesichtBis = 0;

    behaelter.appendChild(neu("p", "as-hinweis", "Gib ihm, was in der Sprechblase steht. Falsches Zeug macht ihn wütender."));

    var buehne = neu("div", "as-kater");
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "😴 0 / " + ZIEL);
    var uhr = neu("span", "as-uhr", "0:" + DAUER);
    kopf.append(info, uhr);

    function moebel(titel, liste, klasse) {
      var box = neu("div", "as-kater-moebel " + klasse);
      box.appendChild(neu("div", "as-kater-schild", titel));
      var reihe = neu("div", "as-kater-reihe");
      liste.forEach(function (x) {
        var b = neu("button", "as-kater-ding", x[0]); b.type = "button";
        b.title = x[1]; b.setAttribute("aria-label", x[1]);
        b.addEventListener("click", function () { geben(x[0], b); });
        reihe.appendChild(b);
      });
      box.appendChild(reihe);
      return box;
    }
    var oben = neu("div", "as-kater-wand");
    oben.append(moebel("🍹 Getränke", REGAL, "regal"), moebel("🗄️ Schrank", SCHRANK, "schrank"));

    var mitte = neu("div", "as-kater-mitte");
    var blase = neu("div", "as-kater-blase", "…");
    var tier = neu("button", "as-kater-tier", "😾"); tier.type = "button";
    tier.setAttribute("aria-label", "Kater (zum Streicheln gedrückt halten)");
    var schuessel = neu("div", "as-kater-schuessel");
    var napf = neu("span", "as-kater-napf", "");
    schuessel.append(napf, neu("span", "", "🥣"));
    var streichel = neu("div", "as-kater-streichel");
    var sZiel = neu("div", "as-kater-streichel-ziel");
    sZiel.style.left = (STREICHEL_MIN / (STREICHEL_MAX + 0.4) * 100) + "%";
    sZiel.style.width = ((STREICHEL_MAX - STREICHEL_MIN) / (STREICHEL_MAX + 0.4) * 100) + "%";
    var sBalken = neu("div", "as-kater-streichel-balken");
    streichel.append(sZiel, sBalken);
    var spruch = neu("div", "as-kater-spruch", "");
    mitte.append(blase, tier, streichel, schuessel, spruch);

    var wutBox = neu("div", "as-kater-wut");
    var wutLeiste = neu("div", "as-kater-wut-leiste");
    var wutBalken = neu("div", "as-kater-wut-balken");
    wutLeiste.appendChild(wutBalken);
    wutBox.append(neu("span", "as-kater-wut-text", "😡 Wut"), wutLeiste);

    buehne.append(oben, mitte, wutBox);

    function sag(text, gut) {
      spruch.textContent = text;
      spruch.className = "as-kater-spruch " + (gut ? "gut" : "schlecht");
      clearTimeout(sag.t);
      sag.t = setTimeout(function () { spruch.textContent = ""; }, 1100);
    }
    function gesicht() {
      if (aus) return;
      tier.textContent = wut > 70 ? "😾" : wut > 40 ? "😼" : "😺";
    }
    function neuerWunsch() {
      wunsch = wuensche[erfuellt];
      wunschSeit = performance.now();
      blase.textContent = WUNSCH[wunsch];
      blase.className = "as-kater-blase neu";
      setTimeout(function () { blase.classList.remove("neu"); }, 300);
      streichel.classList.toggle("an", wunsch === "streicheln");
    }
    function zufrieden(text) {
      erfuellt++;
      wut = Math.max(0, wut - 24);
      info.textContent = "😴 " + erfuellt + " / " + ZIEL;
      tier.textContent = "😻"; gesichtBis = performance.now() + 900;
      sag(text, true);
      wunsch = null;
      blase.textContent = "💖";
      streichel.classList.remove("an");
      if (erfuellt >= ZIEL) return schluss(true);
      pause = performance.now() + 650;
    }
    function aergern(menge, text) {
      wut += menge;
      tier.textContent = "🙀"; gesichtBis = performance.now() + 700;
      tier.classList.remove("faucht"); void tier.offsetWidth; tier.classList.add("faucht");
      sag(text, false);
      if (wut >= 100) schluss(false);
    }
    function geben(ding, knopfEl) {
      if (aus || !start) return;
      napf.textContent = ding;
      napf.className = "as-kater-napf rein";
      clearTimeout(geben.t);
      geben.t = setTimeout(function () { napf.textContent = ""; napf.className = "as-kater-napf"; }, 700);
      if (knopfEl) { knopfEl.classList.remove("wackel"); void knopfEl.offsetWidth; knopfEl.classList.add("wackel"); }
      if (wunsch && ding === WUNSCH[wunsch]) zufrieden(ding === "🥛" ? "Schlabber schlabber! 🥛" : "Mampf! 🐟");
      else if (!wunsch) sag("Moment, er kaut noch.", false);
      else aergern(14, ding === "🧦" ? "Eine SOCKE?! 🧦" : "Fauch! Das will er nicht.");
    }
    function streichelnStart(e) {
      if (aus || !start) return;
      e.preventDefault();
      if (wunsch !== "streicheln") { aergern(10, wunsch ? "Fauch! Erst " + WUNSCH[wunsch] + "!" : "Moment, er kaut noch."); return; }
      streichelStart = performance.now(); gekratzt = false;
      tier.classList.add("gestreichelt");
    }
    function streichelnEnde() {
      if (!streichelStart) return;
      var dauer = (performance.now() - streichelStart) / 1000;
      streichelStart = 0;
      tier.classList.remove("gestreichelt");
      sBalken.style.width = "0";
      if (aus || gekratzt) return;
      if (dauer >= STREICHEL_MIN) zufrieden("Schnurrrr… 💕");
      else sag("Etwas länger streicheln!", false);
    }
    tier.addEventListener("pointerdown", streichelnStart);
    tier.addEventListener("pointerup", streichelnEnde);
    tier.addEventListener("pointerleave", streichelnEnde);
    tier.addEventListener("pointercancel", streichelnEnde);
    tier.addEventListener("contextmenu", function (e) { e.preventDefault(); });

    function schritt(jetzt) {
      if (aus) return;
      var dt = Math.min(0.05, (jetzt - letzte) / 1000); letzte = jetzt;
      var rest = DAUER - (jetzt - start) / 1000;
      uhr.textContent = "0:" + ("0" + Math.max(0, Math.ceil(rest))).slice(-2);
      uhr.classList.toggle("knapp", rest <= 5);
      if (rest <= 0) return schluss(false);
      if (!wunsch && jetzt >= pause && erfuellt < ZIEL) neuerWunsch();
      // Wut steigt langsam, schneller wenn ein Wunsch lange offen ist
      var offen = wunsch ? (jetzt - wunschSeit) / 1000 : 0;
      wut += dt * (3 + (offen > 4 ? 4 : 0));
      if (streichelStart) {
        var s = (jetzt - streichelStart) / 1000;
        sBalken.style.width = Math.min(100, s / (STREICHEL_MAX + 0.4) * 100) + "%";
        sBalken.classList.toggle("genug", s >= STREICHEL_MIN && s < STREICHEL_MAX);
        if (s >= STREICHEL_MAX && !gekratzt) {
          gekratzt = true; streichelStart = 0; tier.classList.remove("gestreichelt"); sBalken.style.width = "0";
          aergern(22, "Zu lange! Kratz! 😾");
          if (aus) return;
        }
      }
      if (wut >= 100) return schluss(false);
      wutBalken.style.width = Math.min(100, wut) + "%";
      wutBalken.classList.toggle("heiss", wut > 75);
      if (jetzt > gesichtBis) gesicht();
      rahmen = requestAnimationFrame(schritt);
    }
    function schluss(ok) {
      if (aus) return;
      aus = true; cancelAnimationFrame(rahmen);
      var zeit = (performance.now() - start) / 1000;
      wutBalken.style.width = Math.min(100, wut) + "%";
      streichel.classList.remove("an");
      buehne.classList.add(ok ? "geschafft" : "verloren");
      if (ok) {
        tier.textContent = "😽"; blase.textContent = "💤";
        ergebnisZeigen(behaelter, true, "Zzzz… 😴", "Der Kater schläft zufrieden ein. Geschafft in " + zeit.toFixed(1).replace(".", ",") + " Sekunden!");
        fertig("geschafft (" + zeit.toFixed(1).replace(".", ",") + " s)");
      } else {
        tier.textContent = "😾"; blase.textContent = wut >= 100 ? "💢" : "⏰";
        ergebnisZeigen(behaelter, false, wut >= 100 ? "MIAU!! 💢" : "Zeit um!", (wut >= 100 ? "Der Kater ist beleidigt abgerauscht. " : "") + erfuellt + " von " + ZIEL + " Wünschen erfüllt.");
        fertig("nicht geschafft (" + erfuellt + "/" + ZIEL + (wut >= 100 ? ", zu wütend" : "") + ")");
      }
    }

    startKnopf(behaelter, "🐈 Kater beruhigen", function () {
      behaelter.append(kopf, buehne);
      start = letzte = performance.now();
      pause = start + 400;
      gesicht();
      wutBalken.style.width = wut + "%";
      rahmen = requestAnimationFrame(schritt);
    }, opt);
    return { stopp: function () { aus = true; cancelAnimationFrame(rahmen); clearTimeout(sag.t); clearTimeout(geben.t); } };
  }

  // ============================================================
  //  Wordle (Türchen 20): 5 Buchstaben, 6 Versuche, Deutsch oder Englisch
  //  Jede Buchstabenkombination ist als Versuch erlaubt.
  // ============================================================
  function wordle(behaelter, opt, fertig) {
    var VERSUCHE = 6, LAENGE = 5;
    var SPRACHEN = {
      de: { name: "Deutsch", wort: "OPTIK", tasten: ["QWERTZUIOPÜ", "ASDFGHJKLÖÄ", "↵YXCVBNM⌫"] },
      en: { name: "English", wort: "OPTIC", tasten: ["QWERTYUIOP", "ASDFGHJKL", "↵ZXCVBNM⌫"] }
    };
    var aus = false, sprache = null, zeile = 0, eingabe = "", zellen = [], tastenEl = {}, gestartet = false, reihen = [];
    behaelter.appendChild(neu("p", "as-hinweis", "In welcher Sprache möchtest du spielen?"));
    var wahl = neu("div", "as-wd-wahl");
    ["de", "en"].forEach(function (k) {
      var b = knopf(k === "de" ? "🇩🇪 Deutsch" : "🇬🇧 English");
      b.addEventListener("click", function () { wahl.remove(); hinweisEl.remove(); los(k); });
      wahl.appendChild(b);
    });
    var hinweisEl = behaelter.lastChild;
    behaelter.appendChild(wahl);

    function los(k) {
      sprache = SPRACHEN[k];
      behaelter.appendChild(neu("p", "as-hinweis", "Sprache: " + sprache.name + ". Tippe los, Enter schickt den Versuch ab."));
      var gitter = neu("div", "as-wd-gitter notranslate");
      gitter.setAttribute("translate", "no");
      for (var r = 0; r < VERSUCHE; r++) {
        var reihe = neu("div", "as-wd-reihe");
        zellen[r] = [];
        for (var c = 0; c < LAENGE; c++) { var z = neu("div", "as-wd-zelle", ""); reihe.appendChild(z); zellen[r].push(z); }
        reihen.push(reihe);
        gitter.appendChild(reihe);
      }
      behaelter.appendChild(gitter);
      var tastatur = neu("div", "as-wd-tastatur notranslate");
      tastatur.setAttribute("translate", "no");
      sprache.tasten.forEach(function (zeileText) {
        var reihe = neu("div", "as-wd-treihe");
        Array.from(zeileText).forEach(function (t) {
          var b = neu("button", "as-wd-taste" + (t === "↵" || t === "⌫" ? " breit" : ""), t === "↵" ? "Enter" : t); b.type = "button";
          b.addEventListener("click", function () { druck(t === "↵" ? "Enter" : t === "⌫" ? "Backspace" : t); });
          reihe.appendChild(b);
          tastenEl[t] = b;
        });
        tastatur.appendChild(reihe);
      });
      behaelter.appendChild(tastatur);
      document.addEventListener("keydown", taste);
    }
    function taste(e) {
      if (aus || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter" || e.key === "Backspace" || /^[a-zäöü]$/i.test(e.key)) { e.preventDefault(); druck(e.key); }
    }
    function malen() {
      for (var c = 0; c < LAENGE; c++) {
        zellen[zeile][c].textContent = eingabe[c] || "";
        zellen[zeile][c].classList.toggle("voll", !!eingabe[c]);
      }
    }
    function druck(k) {
      if (aus || !sprache) return;
      if (k === "Backspace") { eingabe = eingabe.slice(0, -1); return malen(); }
      if (k === "Enter") {
        if (eingabe.length < LAENGE) {
          var r = reihen[zeile]; r.classList.remove("wackel"); void r.offsetWidth; r.classList.add("wackel");
          return;
        }
        return pruefen();
      }
      if (eingabe.length < LAENGE) { eingabe += k.toLocaleUpperCase("de"); malen(); }
    }
    function pruefen() {
      if (!gestartet) { gestartet = true; if (opt && opt.gestartet) opt.gestartet(); }
      var wort = sprache.wort, ergebnis = [], rest = {};
      for (var i = 0; i < LAENGE; i++) {
        if (eingabe[i] === wort[i]) ergebnis[i] = "gruen";
        else rest[wort[i]] = (rest[wort[i]] || 0) + 1;
      }
      for (i = 0; i < LAENGE; i++) {
        if (ergebnis[i]) continue;
        if (rest[eingabe[i]]) { ergebnis[i] = "gelb"; rest[eingabe[i]]--; } else ergebnis[i] = "grau";
      }
      var RANG = { grau: 1, gelb: 2, gruen: 3 };
      ergebnis.forEach(function (farbe, i) {
        var z = zellen[zeile][i];
        z.style.animationDelay = (i * 0.12) + "s";
        z.classList.add("dreh", farbe);
        var t = tastenEl[eingabe[i]];
        if (t) {
          var alt = t.dataset.farbe;
          if (!alt || RANG[farbe] > RANG[alt]) { t.dataset.farbe = farbe; t.className = t.className.replace(/ (gruen|gelb|grau)/g, "") + " " + farbe; }
        }
      });
      var geloest = eingabe === wort;
      zeile++;
      eingabe = "";
      if (geloest || zeile >= VERSUCHE) {
        aus = true;
        document.removeEventListener("keydown", taste);
        setTimeout(function () {
          if (geloest) {
            ergebnisZeigen(behaelter, true, wort + " 🎉", "Gelöst im " + zeile + ". Versuch!");
            fertig("geschafft (" + zeile + "/" + VERSUCHE + ", " + sprache.name + ")");
          } else {
            ergebnisZeigen(behaelter, false, "Schade!", "Gesucht war: " + wort);
            fertig("nicht geschafft (X/" + VERSUCHE + ", " + sprache.name + ")");
          }
        }, 800);
      }
    }
    return { stopp: function () { aus = true; document.removeEventListener("keydown", taste); } };
  }

  // ============================================================
  //  Flappy Schlitten (Türchen 24): Klick = hoch, 3 Schlitten, bester Flug zählt,
  //  mindestens 8 Geschenke (geschaffte Schornsteine) in einem Flug
  // ============================================================
  function flappy(behaelter, opt, fertig) {
    var W = 600, H = 420, LEBEN = 3, NOETIG = 8;
    var SCHWERKRAFT = 1250, SPRUNG = -370, LUECKE = 165, BREITE = 64, ABSTAND = 1.55, SPIELER_X = 150;
    var canvas = neu("canvas", "as-flappy");
    canvas.width = W; canvas.height = H;
    canvas.style.touchAction = "none";
    var ctx = canvas.getContext("2d");
    var kopf = neu("div", "as-kopf");
    var info = neu("span", "", "🎁 0");
    var lebenEl = neu("span", "as-uhr", "");
    kopf.append(info, lebenEl);
    var steuer = neu("div", "as-flappy-steuer");

    var sterne = [];
    for (var i = 0; i < 60; i++) sterne.push({ x: Math.random() * W, y: Math.random() * H * 0.75, r: Math.random() * 1.6 + 0.3 });
    var flocken = [];
    for (i = 0; i < 45; i++) flocken.push({ x: Math.random() * W, y: Math.random() * H, v: 20 + Math.random() * 40, r: Math.random() * 2 + 1 });

    var leben = LEBEN, bester = 0, punkte = 0, y, v, hindernisse, geschenke, laeuft = false, wartet = true, aus = false, rahmen = 0, letzte = 0, bisNaechstes = 0, tempo = 0, zeit = 0;

    function reset() {
      y = H / 2 - 30; v = 0; hindernisse = []; geschenke = []; punkte = 0; bisNaechstes = 0.6; tempo = 175; zeit = 0;
      info.textContent = "🎁 0";
      lebenEl.textContent = "🛷".repeat(leben) + (bester ? "  Bestes: " + bester : "");
    }
    function neuesHindernis() {
      var mitte = 100 + Math.random() * (H - 260);
      hindernisse.push({ x: W + 10, oben: mitte - LUECKE / 2, unten: mitte + LUECKE / 2, geschafft: false, haus: Math.random() < 0.5 ? "#7a2e1e" : "#3d5a80" });
    }
    function flattern() {
      if (aus) return;
      if (wartet) { wartet = false; laeuft = true; }
      if (laeuft) v = SPRUNG;
    }

    function emoji(e, x, yy, groesse, spiegeln) {
      ctx.save();
      ctx.translate(x, yy);
      if (spiegeln) ctx.scale(-1, 1);
      ctx.font = groesse + "px serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(e, 0, 0);
      ctx.restore();
    }
    function zeichne() {
      var g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#050b1f"); g.addColorStop(1, "#1b3a6b");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      sterne.forEach(function (s) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(zeit * 2 + s.x); ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff8d0"; ctx.beginPath(); ctx.arc(W - 70, 60, 28, 0, 7); ctx.fill();
      ctx.fillStyle = "#050b1f"; ctx.beginPath(); ctx.arc(W - 58, 52, 24, 0, 7); ctx.fill();
      hindernisse.forEach(function (h) {
        // oben: Schneewolke mit Eiszapfen
        ctx.fillStyle = "#cfd8e6";
        ctx.fillRect(h.x, 0, BREITE, h.oben - 14);
        ctx.beginPath();
        for (var k = 0; k < 4; k++) ctx.arc(h.x + 8 + k * 16, h.oben - 16, 14, 0, 7);
        ctx.fill();
        ctx.fillStyle = "#a9d6ff";
        for (k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(h.x + 4 + k * 14, h.oben - 6); ctx.lineTo(h.x + 11 + k * 14, h.oben - 6); ctx.lineTo(h.x + 7.5 + k * 14, h.oben + 8); ctx.fill(); }
        // unten: Haus mit Schornstein
        var dachY = Math.min(h.unten + 45, H - 55);
        ctx.fillStyle = h.haus;
        ctx.fillRect(h.x - 30, dachY + 30, BREITE + 60, H - dachY);
        ctx.fillStyle = "#ffd76a";
        ctx.fillRect(h.x - 14, dachY + 52, 18, 18); ctx.fillRect(h.x + BREITE - 4, dachY + 52, 18, 18);
        ctx.fillStyle = "#2b1d14";
        ctx.beginPath(); ctx.moveTo(h.x - 40, dachY + 32); ctx.lineTo(h.x + BREITE / 2, dachY - 12); ctx.lineTo(h.x + BREITE + 40, dachY + 32); ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.moveTo(h.x - 40, dachY + 32); ctx.lineTo(h.x + BREITE / 2, dachY - 12); ctx.lineTo(h.x + BREITE + 40, dachY + 32); ctx.lineTo(h.x + BREITE + 30, dachY + 26); ctx.lineTo(h.x + BREITE / 2, dachY - 4); ctx.lineTo(h.x - 30, dachY + 26); ctx.fill();
        ctx.fillStyle = "#9c3b24";
        ctx.fillRect(h.x, h.unten, BREITE, dachY - h.unten + 20);
        ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1;
        for (var yy = h.unten + 12; yy < dachY + 10; yy += 12) { ctx.beginPath(); ctx.moveTo(h.x, yy); ctx.lineTo(h.x + BREITE, yy); ctx.stroke(); }
        ctx.fillStyle = "#fff"; ctx.fillRect(h.x - 5, h.unten - 6, BREITE + 10, 12);
      });
      geschenke.forEach(function (p) { emoji("🎁", p.x, p.y, 22); });
      ctx.fillStyle = "#fff";
      flocken.forEach(function (f) { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); });
      // Schlitten: Rentier vorne, Weihnachtsmann im Schlitten
      var neigung = Math.max(-0.4, Math.min(0.5, v / 900));
      ctx.save();
      ctx.translate(SPIELER_X, y);
      ctx.rotate(neigung);
      emoji("🦌", 44, -6, 34, true);
      ctx.strokeStyle = "#c8a24a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(30, 4); ctx.stroke();
      emoji("🎅", -4, -16, 28);
      emoji("🛷", -2, 6, 38);
      ctx.restore();
      if (wartet && !aus) {
        ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fillRect(0, H / 2 + 40, W, 56);
        ctx.fillStyle = "#ffd700"; ctx.font = "28px Bangers, Impact, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("Klicken, tippen oder Leertaste zum Losfliegen!", W / 2, H / 2 + 68);
      }
    }
    function schritt(jetzt) {
      if (aus) return;
      var dt = Math.min(0.033, (jetzt - letzte) / 1000); letzte = jetzt;
      zeit += dt;
      flocken.forEach(function (f) { f.y += f.v * dt; f.x -= (laeuft ? tempo * 0.3 : 10) * dt; if (f.y > H) f.y = -5; if (f.x < 0) f.x = W; });
      if (laeuft) {
        tempo += 3 * dt;
        v += SCHWERKRAFT * dt; y += v * dt;
        if (y < 18) { y = 18; v = 0; }
        bisNaechstes -= dt;
        if (bisNaechstes <= 0) { neuesHindernis(); bisNaechstes = ABSTAND; }
        hindernisse.forEach(function (h) {
          h.x -= tempo * dt;
          if (!h.geschafft && h.x + BREITE < SPIELER_X - 10) {
            h.geschafft = true; punkte++;
            info.textContent = "🎁 " + punkte;
            geschenke.push({ x: SPIELER_X - 10, y: y + 10, ziel: h });
          }
        });
        hindernisse = hindernisse.filter(function (h) { return h.x > -BREITE - 60; });
        geschenke.forEach(function (p) { p.x += ((p.ziel.x + BREITE / 2) - p.x) * Math.min(1, dt * 6); p.y += 260 * dt; });
        geschenke = geschenke.filter(function (p) { return p.y < p.ziel.unten; });
        // Kollision: zwei Kreise (Schlitten und Rentier)
        var treffer = y > H - 14;
        [[SPIELER_X - 2, y, 17], [SPIELER_X + 44, y - 6, 12]].forEach(function (k) {
          hindernisse.forEach(function (h) {
            var nx = Math.max(h.x, Math.min(k[0], h.x + BREITE));
            if (Math.abs(nx - k[0]) < k[2] && (k[1] - k[2] + 4 < h.oben || k[1] + k[2] - 4 > h.unten)) treffer = true;
          });
        });
        if (treffer) return absturz();
      } else if (wartet) {
        y = H / 2 - 30 + Math.sin(zeit * 3) * 8;
      }
      zeichne();
      rahmen = requestAnimationFrame(schritt);
    }
    function absturz() {
      laeuft = false;
      leben--;
      bester = Math.max(bester, punkte);
      zeichne();
      ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#ff2d55"; ctx.font = "54px Bangers, Impact, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("BUMMS! 💥", W / 2, H / 2 - 30);
      ctx.fillStyle = "#fff"; ctx.font = "26px Bangers, Impact, sans-serif";
      ctx.fillText(punkte + " Geschenke ausgeliefert", W / 2, H / 2 + 20);
      lebenEl.textContent = "🛷".repeat(leben) + "  Bestes: " + bester;
      steuer.innerHTML = "";
      if (leben <= 0) return schluss();
      var weiter = knopf("🛷 Nächster Schlitten (noch " + leben + ")");
      weiter.addEventListener("click", function () { steuer.innerHTML = ""; neuerFlug(); });
      steuer.appendChild(weiter);
      if (bester >= NOETIG) {
        var fertigKnopf = knopf("✅ Ergebnis abgeben (" + bester + " Geschenke)");
        fertigKnopf.addEventListener("click", function () { steuer.innerHTML = ""; schluss(); });
        steuer.appendChild(fertigKnopf);
      }
    }
    function neuerFlug() {
      reset(); wartet = true; laeuft = false;
      letzte = performance.now();
      rahmen = requestAnimationFrame(schritt);
    }
    function schluss() {
      aus = true; cancelAnimationFrame(rahmen);
      document.removeEventListener("keydown", taste);
      var ok = bester >= NOETIG;
      ergebnisZeigen(behaelter, ok, bester + " 🎁",
        ok ? "Ho ho ho! Alle Kinder bekommen ihre Geschenke. Frohe Weihnachten!" : "Nötig waren " + NOETIG + ". Ein paar Kinder bekommen dieses Jahr Socken.");
      fertig((ok ? "geschafft" : "nicht geschafft") + " (" + bester + " Geschenke)");
    }
    function taste(e) {
      if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        if (e.target && /^(INPUT|TEXTAREA|BUTTON)$/.test(e.target.tagName) && e.key !== " ") return;
        e.preventDefault();
        if (!e.repeat) flattern();
      }
    }
    canvas.addEventListener("pointerdown", function (e) { e.preventDefault(); flattern(); });

    behaelter.appendChild(neu("p", "as-hinweis", "Klick = Schlitten flattert hoch. 3 Schlitten, bester Flug zählt, mindestens " + NOETIG + " Geschenke."));
    startKnopf(behaelter, "🎅 Los geht's!", function () {
      behaelter.append(kopf, canvas, steuer);
      document.addEventListener("keydown", taste);
      neuerFlug();
    }, opt);
    return { stopp: function () { aus = true; cancelAnimationFrame(rahmen); document.removeEventListener("keydown", taste); } };
  }

  window.AdventSpiele = { tippen: tippen, giessen: giessen, kaffee: kaffee, pong: pong, fehler: fehler, schneeball: schneeball, memory: memory, zutaten: zutaten, kater: kater, wordle: wordle, flappy: flappy };
})();
