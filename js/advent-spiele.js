// Mini Games für den Adventskalender (Rätsel Typ "spiel").
// Jedes Spiel: AdventSpiele[name](behaelter, { probe }, fertig) -> { stopp }
// fertig(wert) bekommt z. B. "geschafft (54 WPM)" oder "nicht geschafft (43 WPM)".
// Lösung in ADVENT_LOESUNGEN ist dann einfach "geschafft".
// Probelauf ohne Speichern: adventskalender.html?probe=tippen (giessen, kaffee, pong)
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
  //  1) 10 Finger Weihnachtsedition: 60 s, mehr als 50 WPM
  // ============================================================
  var WEIHNACHT = ("Advent Kerze Plätzchen Lebkuchen Glühwein Tanne Lametta Geschenk Schlitten Rentier Schnee Stern Engel Krippe Zimtstern Stollen Mistel Zuckerstange Christkind Nikolaus Stiefel Kamin Schneemann Glocke Kugel Punsch Mandarine Nuss Marzipan Bescherung Wunschzettel Wichtel Socken Pullover Mütze Schal Frost Winter Dezember Türchen Kalender Kaffee Büro Strich Pflanze Kekse Zimt Rute Sack Baum Fest Licht Gans Rotkohl Schlitten Elch Eis Ofen").split(" ");
  var KURZ = ("und der die das mit im am ist ein zu so wir ich es auf für nicht noch schon sehr gut viel heute warm kalt hell rot grün gold bald wo wer was mal nun oft ganz alle hier dort gern froh still süß klein groß neu alt ja nein du er sie uns oder aber wenn dann auch nur bis vor nach bei aus").split(" ");

  function tippen(behaelter, opt, fertig) {
    var DAUER = 60, ZIEL = 50;
    var timer = null, aus = false;
    behaelter.appendChild(neu("p", "as-hinweis", "Ziel: mehr als " + ZIEL + " WPM in 60 Sekunden. Die Zeit läuft ab dem ersten Buchstaben. Jedes Wort mit Leertaste abschließen."));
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
      var uhr = neu("div", "tipp-uhr", "1:00");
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
        var wpm = Math.round(anschlaege / 5);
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
  //  2) Pflanze gießen: einmal gedrückt halten, genau in den grünen Bereich
  // ============================================================
  function giessen(behaelter, opt, fertig) {
    var MIN = 62, MAX = 72;              // Zielbereich in Prozent
    var START_TEMPO = 8, BESCHL = 18;    // Prozent pro Sekunde, Prozent pro Sekunde²
    var NACHLAUF = 0.3;                  // Sekunden, in denen die Kanne nachtropft
    var rahmen = 0, aus = false;

    var spielfeld = neu("div", "as-giessen");
    var pflanze = neu("div", "as-pflanze", "🌱");
    var topf = neu("div", "as-topf");
    var ziel = neu("div", "as-ziel"); ziel.style.bottom = MIN + "%"; ziel.style.height = (MAX - MIN) + "%";
    var wasser = neu("div", "as-wasser");
    var anzeige = neu("div", "as-prozent", "0 %");
    topf.append(wasser, ziel);
    spielfeld.append(pflanze, topf, anzeige);
    behaelter.appendChild(spielfeld);
    var halten = knopf("💧 Gedrückt halten zum Gießen");
    halten.classList.add("as-halten");
    halten.disabled = true;
    behaelter.appendChild(halten);
    startKnopf(behaelter, "🪴 Gießkanne aufnehmen", function () { halten.disabled = false; halten.focus(); }, opt);

    var stand = 0, tempo = 0, phase = "bereit", tStart = 0, tLos = 0, tempoLos = 0, letzte = 0;
    function zeichne() {
      wasser.style.height = Math.min(100, stand) + "%";
      anzeige.textContent = Math.round(stand) + " %";
    }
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
        tempo = START_TEMPO + BESCHL * (jetzt - tStart) / 1000;
      } else if (phase === "nachlauf") {
        var t = (jetzt - tLos) / 1000;
        tempo = Math.max(0, tempoLos * (1 - t / NACHLAUF));
        if (t >= NACHLAUF) { zeichne(); return auswerten(); }
      }
      stand += tempo * dt;
      zeichne();
      if (stand >= 100) { stand = 100; zeichne(); return auswerten(); }
      rahmen = requestAnimationFrame(schritt);
    }
    function auswerten() {
      phase = "fertig"; halten.disabled = true;
      spielfeld.classList.remove("laeuft");
      var p = Math.round(stand), ok = stand >= MIN && stand <= MAX;
      var grund = ok ? "" : stand < MIN ? "verdurstet" : "ertrunken";
      pflanze.textContent = ok ? "🌿" : stand < MIN ? "🥀" : "🫧";
      spielfeld.classList.add(ok ? "ok" : "falsch");
      ergebnisZeigen(behaelter, ok, p + " %",
        ok ? "🌿 Perfekt gegossen! Die Sauerstoffproduktion in Raum 410 ist gesichert."
          : stand < MIN ? "🥀 Zu wenig Wasser. Die Pflanze reicht eine Beschwerde bei der Geschäftsleitung ein."
            : "🫧 Zu viel Wasser. Die Pflanze lernt jetzt schwimmen.");
      fertig(ok ? "geschafft (" + p + " %)" : "nicht geschafft (" + grund + ", " + p + " %)");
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
    zeichne();
    return { stopp: function () { aus = true; cancelAnimationFrame(rahmen); } };
  }

  // ============================================================
  //  3) Kaffeestrich Reaktionstest: bei Kaffee sofort Strich, bei Mate nicht
  // ============================================================
  function kaffee(behaelter, opt, fertig) {
    var GRENZE = 400;        // Durchschnitt in ms, der höchstens erreicht werden darf
    var MATE_ZEIT = 1100;    // so lange bleibt eine Mate stehen
    var KAFFEE_MAX = 1500;   // so lange wartet ein Kaffee höchstens
    var signale = ["kaffee", "kaffee", "kaffee", "mate", "mate"];
    for (var i = signale.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = signale[i]; signale[i] = signale[j]; signale[j] = x; }
    if (signale[0] === "mate") { var k = signale.indexOf("kaffee"); signale[k] = "mate"; signale[0] = "kaffee"; }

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
        bild.textContent = "☕"; text.textContent = "KAFFEE! STRICH!"; feld.className = "as-kaffee kaffee";
        t = setTimeout(function () { zeiten.push(KAFFEE_MAX); striche.textContent += "|"; weiter(); }, KAFFEE_MAX);
      } else {
        bild.textContent = "🧉"; text.textContent = "Mate …"; feld.className = "as-kaffee mate";
        t = setTimeout(weiter, MATE_ZEIT);
      }
    }
    function klick(e) {
      if (e) e.preventDefault();
      if (aus || feld.disabled || nr < 0 || zustand === "pause") return;
      clearTimeout(t);
      if (zustand === "warten") return schluss(false, "Fehlstrich! Strich gesetzt, bevor überhaupt ein Kaffee da war. Das gilt als Betrugsversuch.");
      if (zustand === "mate") return schluss(false, "Das war eine Mate! Kaltgetränke kommen auf die andere Liste.");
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
      feld.className = "as-kaffee " + (ok ? "kaffee" : "mate");
      bild.textContent = ok ? "🏆" : "🚫";
      text.textContent = ok ? "Vorbildliche Strichführung!" : "Kaffeeliste gesperrt";
      if (!sauber) {
        ergebnisZeigen(behaelter, false, "Disqualifiziert", warum);
        fertig("nicht geschafft (" + (zustand === "mate" ? "Mate gestrichen" : "Fehlstrich") + ")");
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

  window.AdventSpiele = { tippen: tippen, giessen: giessen, kaffee: kaffee, pong: pong };
})();
