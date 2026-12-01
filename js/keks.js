// Plätzchen Spiel (Türchen 2): eine Form ist ins Plätzchen geprägt. Man setzt am roten
// Punkt an, hält die Maus (oder den Finger) gedrückt und fährt die Linie einmal komplett ab.
// Verlässt man die Linie oder lässt los, zerbricht das Plätzchen.
// Nutzung: Keks.spiel(behaelter, { form, probe }, function (ergebnis) { ... })
//          ergebnis ist "geschafft" oder "zerbrochen"
// Probe ohne Speichern: adventskalender.html?keksprobe
(function () {
  var G = 400;            // Zeichenfläche in logischen Pixeln
  var TOLERANZ = 7;       // so weit darf man neben der Linie sein
  var START_RADIUS = 20;
  var FORMEN = ["Kreis", "Viereck", "Stern", "Regenschirm"];
  var SYMBOL = { Kreis: "⭕", Viereck: "🟧", Stern: "⭐", Regenschirm: "☂️" };

  function formFuerName(name) {
    var k = String(name).toLocaleLowerCase("de").trim(), h = 7;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 100003;
    return FORMEN[h % FORMEN.length];
  }

  // ---------- Formen als Punktlisten ----------
  function bogen(cx, cy, r, a0, a1, liste) {
    var n = Math.max(8, Math.round(Math.abs(a1 - a0) * r / 180 * Math.PI / 3));
    for (var i = 0; i <= n; i++) {
      var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      liste.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return liste;
  }
  function eckig(ecken) { var l = ecken.slice(); l.push(ecken[0]); return l; }

  function eckpunkte(form) {
    var c = G / 2, l = [];
    if (form === "Kreis") return bogen(c, c, 100, -90, 270, l);
    if (form === "Viereck") return [[c, 115], [285, 115], [285, 285], [115, 285], [115, 115], [c, 115]];
    if (form === "Stern") {
      for (var i = 0; i < 10; i++) {
        var a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 50 : 118;
        l.push([c + r * Math.cos(a), c + 10 + r * Math.sin(a)]);
      }
      return eckig(l);
    }
    // Regenschirm: Dach, Wellenkante, Griff (hin und zurück), Wellenkante
    bogen(200, 190, 120, 180, 360, l);
    bogen(290, 190, 30, 0, -180, l);
    bogen(230, 190, 30, 0, -180, l);
    var griff = [[200, 190], [200, 290]];
    bogen(180, 290, 20, 0, 180, griff);
    griff.push([160, 276]);
    l = l.concat(griff, griff.slice().reverse());
    bogen(170, 190, 30, 0, -180, l);
    bogen(110, 190, 30, 0, -180, l);
    return l;
  }

  // gleichmäßig alle 2 Pixel ein Punkt
  function verdichten(ecken) {
    var p = [ecken[0].slice()];
    for (var i = 1; i < ecken.length; i++) {
      var a = ecken[i - 1], b = ecken[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 2);
      for (var k = 1; k <= n; k++) p.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    return p;
  }

  function spiel(behaelter, optionen, fertig) {
    var form = optionen.form;
    var ecken = eckpunkte(form), punkte = verdichten(ecken);
    var besucht = new Uint8Array(punkte.length), anzahl = 0;
    var start = punkte[0];
    var zustand = "bereit", letzte = null, riss = null, puls = 0, rahmen;

    behaelter.innerHTML = "";
    var anleitung = document.createElement("ol");
    anleitung.className = "keks-anleitung";
    [
      "Setze die Maus auf den leuchtenden roten Punkt und drücke die Maustaste. Nicht loslassen! (Am Handy: Finger drauf)",
      "Fahre jetzt ohne loszulassen einmal die ganze Form nach, bis du wieder am Start bist.",
      "Aber vorsichtig: Verlässt du die Linie oder lässt du los, zerbricht dein Plätzchen und du enttäuschst den Weihnachtsmann."
    ].forEach(function (t) { var li = document.createElement("li"); li.textContent = t; anleitung.appendChild(li); });
    var kopf = document.createElement("p");
    kopf.className = "keks-form";
    kopf.textContent = "Dein Plätzchen: " + form + " " + SYMBOL[form];
    var leinwand = document.createElement("canvas");
    leinwand.className = "keks-leinwand";
    var dpr = Math.min(window.devicePixelRatio || 1, 3);
    leinwand.width = G * dpr; leinwand.height = G * dpr;
    var ctx = leinwand.getContext("2d");
    ctx.scale(dpr, dpr);
    var status = document.createElement("p");
    status.className = "keks-status";
    status.setAttribute("role", "status");
    behaelter.appendChild(kopf);
    behaelter.appendChild(anleitung);
    behaelter.appendChild(leinwand);
    behaelter.appendChild(status);
    sag(optionen.probe ? "Probelauf: Es wird nichts gespeichert." : "Du hast genau einen Versuch. Viel Glück!");

    function sag(t, klasse) { status.textContent = t; status.className = "keks-status" + (klasse ? " " + klasse : ""); }

    // Krümel bleiben bei jedem Neuzeichnen gleich
    var kruemel = [];
    for (var i = 0, s = 41; i < 90; i++) {
      s = (s * 9301 + 49297) % 233280; var a = s / 233280 * Math.PI * 2;
      s = (s * 9301 + 49297) % 233280; var r = Math.sqrt(s / 233280) * 165;
      s = (s * 9301 + 49297) % 233280;
      kruemel.push([G / 2 + r * Math.cos(a), G / 2 + r * Math.sin(a), 1 + s / 233280 * 2.5]);
    }

    function linie(liste, breite, farbe) {
      ctx.beginPath();
      ctx.moveTo(liste[0][0], liste[0][1]);
      for (var i = 1; i < liste.length; i++) ctx.lineTo(liste[i][0], liste[i][1]);
      ctx.lineWidth = breite; ctx.strokeStyle = farbe; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.stroke();
    }

    function malen() {
      ctx.clearRect(0, 0, G, G);
      ctx.save();
      if (riss) ctx.translate((Math.random() - .5) * 4, (Math.random() - .5) * 4);
      var g = ctx.createRadialGradient(G / 2 - 40, G / 2 - 50, 20, G / 2, G / 2, 185);
      g.addColorStop(0, "#f2c27a"); g.addColorStop(1, "#c98a3c");
      ctx.beginPath(); ctx.arc(G / 2, G / 2, 180, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = "#9a5f20"; ctx.stroke();
      kruemel.forEach(function (k) { ctx.beginPath(); ctx.arc(k[0], k[1], k[2], 0, Math.PI * 2); ctx.fillStyle = "rgba(120,70,20,.35)"; ctx.fill(); });
      if (zustand === "geschafft") {
        ctx.beginPath(); ecken.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
        ctx.fillStyle = "rgba(255,240,180,.7)"; ctx.fill();
      }
      linie(ecken, 9, "rgba(255,230,180,.55)");
      linie(ecken, 5, "#7a4512");
      // schon geschnittener Teil
      ctx.fillStyle = "#fff";
      for (var i = 0; i < punkte.length; i++) if (besucht[i]) { ctx.beginPath(); ctx.arc(punkte[i][0], punkte[i][1], 3.2, 0, Math.PI * 2); ctx.fill(); }
      if (zustand === "bereit") {
        var r = 9 + Math.sin(puls) * 3;
        ctx.beginPath(); ctx.arc(start[0], start[1], r + 8, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,40,60,.3)"; ctx.fill();
        ctx.beginPath(); ctx.arc(start[0], start[1], r, 0, Math.PI * 2); ctx.fillStyle = "#ff2840"; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
      }
      if (zustand === "laeuft" && letzte) {
        ctx.beginPath(); ctx.arc(start[0], start[1], 6, 0, Math.PI * 2); ctx.strokeStyle = "#ff2840"; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.arc(letzte[0], letzte[1], TOLERANZ, 0, Math.PI * 2); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; ctx.stroke();
      }
      if (riss) riss.forEach(function (r) { linie(r, 4, "#3a1d05"); });
      ctx.restore();
      if (zustand === "laeuft") {
        var prozent = Math.floor(anzahl / punkte.length * 100);
        sag("Geschnitten: " + prozent + " %. Weiter so, nicht loslassen!");
      }
    }

    function animieren() {
      puls += .12;
      malen();
      if (zustand === "bereit" || zustand === "laeuft" || (riss && rissZeit-- > 0)) rahmen = requestAnimationFrame(animieren);
      else malen();
    }
    var rissZeit = 0;

    function pos(e) {
      var r = leinwand.getBoundingClientRect();
      return [(e.clientX - r.left) * G / r.width, (e.clientY - r.top) * G / r.height];
    }
    function abstand(p) {
      var min = Infinity, idx = -1;
      for (var i = 0; i < punkte.length; i++) {
        var d = (punkte[i][0] - p[0]) * (punkte[i][0] - p[0]) + (punkte[i][1] - p[1]) * (punkte[i][1] - p[1]);
        if (d < min) { min = d; idx = i; }
      }
      return [Math.sqrt(min), idx];
    }
    function markieren(p) {
      for (var i = 0; i < punkte.length; i++) {
        if (!besucht[i] && Math.hypot(punkte[i][0] - p[0], punkte[i][1] - p[1]) <= TOLERANZ) { besucht[i] = 1; anzahl++; }
      }
    }

    function zerbrechen(p, grund) {
      zustand = "zerbrochen";
      riss = [];
      for (var k = 0; k < 4; k++) {
        var a = Math.random() * Math.PI * 2, x = p[0], y = p[1], r = [[x, y]];
        for (var j = 0; j < 7; j++) { a += (Math.random() - .5) * 1.2; x += Math.cos(a) * 28; y += Math.sin(a) * 28; r.push([x, y]); }
        riss.push(r);
      }
      rissZeit = 25;
      behaelter.classList.add("keks-kaputt");
      sag("💔 " + grund + " Dein Plätzchen ist zerbrochen. Der Weihnachtsmann ist enttäuscht.", "fehler");
      ende("zerbrochen");
    }
    function geschafft() {
      zustand = "geschafft";
      behaelter.classList.add("keks-heil");
      sag("🌟 Geschafft! Perfekt ausgeschnitten. Der Weihnachtsmann ist stolz auf dich.", "ok");
      ende("geschafft");
    }
    function ende(ergebnis) {
      leinwand.removeEventListener("pointerdown", runter);
      leinwand.removeEventListener("pointermove", bewegen);
      leinwand.removeEventListener("pointerup", hoch);
      leinwand.removeEventListener("pointercancel", hoch);
      malen();
      if (fertig) fertig(ergebnis, form);
    }

    function runter(e) {
      if (zustand !== "bereit") return;
      e.preventDefault();
      var p = pos(e);
      if (Math.hypot(p[0] - start[0], p[1] - start[1]) > START_RADIUS) { sag("Genau auf den roten Punkt setzen!", "fehler"); return; }
      try { leinwand.setPointerCapture(e.pointerId); } catch (x) {}
      zustand = "laeuft";
      letzte = p;
      markieren(p);
      anleitung.classList.add("leise");
    }
    function bewegen(e) {
      if (zustand !== "laeuft") return;
      e.preventDefault();
      var p = pos(e);
      // Zwischenschritte prüfen, damit schnelle Bewegungen nicht über Lücken springen
      var d = Math.hypot(p[0] - letzte[0], p[1] - letzte[1]), n = Math.max(1, Math.ceil(d / 3));
      for (var k = 1; k <= n; k++) {
        var q = [letzte[0] + (p[0] - letzte[0]) * k / n, letzte[1] + (p[1] - letzte[1]) * k / n];
        if (abstand(q)[0] > TOLERANZ) { letzte = q; return zerbrechen(q, "Von der Linie abgekommen!"); }
        markieren(q);
      }
      letzte = p;
      if (anzahl >= punkte.length * 0.97 && Math.hypot(p[0] - start[0], p[1] - start[1]) <= START_RADIUS) geschafft();
    }
    function hoch() {
      if (zustand === "laeuft") zerbrechen(letzte || start, "Losgelassen!");
    }

    leinwand.addEventListener("pointerdown", runter);
    leinwand.addEventListener("pointermove", bewegen);
    leinwand.addEventListener("pointerup", hoch);
    leinwand.addEventListener("pointercancel", hoch);
    animieren();

    return { stopp: function () { cancelAnimationFrame(rahmen); zustand = "aus"; } };
  }

  window.Keks = { spiel: spiel, formFuerName: formFuerName, FORMEN: FORMEN, _punkte: function (f) { return verdichten(eckpunkte(f)); } };
})();
