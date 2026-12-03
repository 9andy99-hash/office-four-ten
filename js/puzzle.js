// Mini Game Puzzle: ein Foto wird in spalten x zeilen Teile zerschnitten, die man
// unter Zeitdruck in den Rahmen zieht. Teile rasten im Raster ein. Liegen alle an der
// richtigen Stelle, ist das Puzzle geschafft.
// Nutzung: Puzzle.spiel(behaelter, { bild, spalten, zeilen, zeit, probe }, function (ergebnis) { ... })
//          ergebnis "geschafft (23,4 s)" oder "Zeit abgelaufen"
(function () {
  function el(tag, klasse, text) {
    var x = document.createElement(tag);
    if (klasse) x.className = klasse;
    if (text !== undefined) x.textContent = text;
    return x;
  }

  function spiel(behaelter, optionen, fertig) {
    var sp = optionen.spalten || 4, ze = optionen.zeilen || 4, zeit = (optionen.zeit || 45) * 1000;
    var teile = [], belegt = {}, start = 0, laeuft = false, aus = false, rahmen = null;
    var B, H, pw, ph, brett = { x: 0, y: 0 }, ablage = { x: 0, y: 0, w: 0, h: 0 };

    behaelter.innerHTML = "";
    var intro = el("div", "kr-intro");
    intro.appendChild(el("p", "kr-gross", "Mach dich bereit!"));
    intro.appendChild(el("p", "", "Sobald du startest, liegen " + (sp * ze) + " Teile durcheinander und die Uhr läuft. Zieh sie mit der Maus (oder dem Finger) in den Rahmen. Du hast " + Math.round(zeit / 1000) + " Sekunden."));
    intro.appendChild(el("p", "kr-klein", optionen.probe ? "Probelauf: Es wird nichts gespeichert." : "Du hast genau einen Versuch."));
    var los = el("button", "rate-knopf", "Start 🧩");
    los.type = "button";
    los.disabled = true;
    intro.appendChild(los);
    behaelter.appendChild(intro);

    var oben = el("div", "pz-kopf");
    var vorschau = el("img", "pz-vorschau"); vorschau.alt = "Vorlage";
    var uhr = el("span", "kr-uhr", "");
    var info = el("span", "kr-zaehler", "");
    oben.appendChild(vorschau); oben.appendChild(info); oben.appendChild(uhr);
    var balken = el("div", "kr-balken"); var fuell = el("i"); balken.appendChild(fuell);
    var feld = el("div", "pz-feld");
    var rahmenEl = el("div", "pz-brett");
    feld.appendChild(rahmenEl);
    var meldung = el("p", "keks-status", "");
    var spielbereich = el("div", "pz-spiel");
    spielbereich.appendChild(oben); spielbereich.appendChild(balken); spielbereich.appendChild(feld); spielbereich.appendChild(meldung);
    spielbereich.hidden = true;
    behaelter.appendChild(spielbereich);

    var bild = new Image();
    bild.onload = function () { los.disabled = false; };
    bild.onerror = function () { intro.appendChild(el("p", "rate-meldung fehler", "Das Bild ließ sich nicht laden.")); };
    bild.src = optionen.bild;
    vorschau.src = optionen.bild;

    los.addEventListener("click", function () {
      intro.hidden = true;
      spielbereich.hidden = false;
      aufbauen();
      spielbereich.scrollIntoView({ block: "start" });
      start = performance.now();
      laeuft = true;
      rahmen = requestAnimationFrame(ticken);
    });

    function aufbauen() {
      var W = behaelter.clientWidth || 600;
      var verhaeltnis = bild.naturalHeight / bild.naturalWidth;
      var nebeneinander = W >= 560;
      B = Math.floor(Math.min(nebeneinander ? W * 0.5 : W * 0.75, 380, (nebeneinander ? 420 : 250) / verhaeltnis));
      B -= B % sp;
      H = Math.round(B * verhaeltnis);
      H -= H % ze;
      pw = B / sp; ph = H / ze;
      if (nebeneinander) {
        brett = { x: 0, y: 0 };
        ablage = { x: B + 16, y: 0, w: W - B - 16, h: H };
        feld.style.height = H + "px";
      } else {
        brett = { x: Math.round((W - B) / 2), y: 0 };
        ablage = { x: 0, y: H + 14, w: W, h: ph * 3 };
        feld.style.height = (ablage.y + ablage.h) + "px";
      }
      rahmenEl.style.cssText = "left:" + brett.x + "px;top:" + brett.y + "px;width:" + B + "px;height:" + H + "px;background-size:" + pw + "px " + ph + "px";
      for (var i = 0; i < sp * ze; i++) {
        var t = el("div", "pz-teil");
        t.style.width = pw + "px"; t.style.height = ph + "px";
        t.style.backgroundImage = "url('" + optionen.bild + "')";
        t.style.backgroundSize = B + "px " + H + "px";
        t.style.backgroundPosition = (-(i % sp) * pw) + "px " + (-Math.floor(i / sp) * ph) + "px";
        var teil = { el: t, nr: i, zelle: null, x: 0, y: 0 };
        teile.push(teil);
        inAblage(teil);
        t.addEventListener("pointerdown", greifen.bind(null, teil));
        feld.appendChild(t);
      }
      fortschritt();
    }

    function setze(teil, x, y) {
      teil.x = x; teil.y = y;
      teil.el.style.left = x + "px"; teil.el.style.top = y + "px";
    }
    function inAblage(teil) {
      if (teil.zelle !== null) { delete belegt[teil.zelle]; teil.zelle = null; }
      setze(teil, ablage.x + Math.random() * Math.max(0, ablage.w - pw), ablage.y + Math.random() * Math.max(0, ablage.h - ph));
    }

    var zIndex = 10;
    function greifen(teil, e) {
      if (!laeuft) return;
      e.preventDefault();
      var r = feld.getBoundingClientRect();
      var dx = e.clientX - r.left - teil.x, dy = e.clientY - r.top - teil.y;
      teil.el.style.zIndex = ++zIndex;
      teil.el.classList.add("zieht");
      if (teil.zelle !== null) { delete belegt[teil.zelle]; teil.zelle = null; }
      try { teil.el.setPointerCapture(e.pointerId); } catch (x) {}
      function bewegen(ev) {
        var x = ev.clientX - r.left - dx, y = ev.clientY - r.top - dy;
        x = Math.max(0, Math.min(feld.clientWidth - pw, x));
        y = Math.max(0, Math.min(feld.clientHeight - ph, y));
        setze(teil, x, y);
      }
      function loslassen() {
        teil.el.removeEventListener("pointermove", bewegen);
        teil.el.removeEventListener("pointerup", loslassen);
        teil.el.removeEventListener("pointercancel", loslassen);
        teil.el.classList.remove("zieht");
        ablegen(teil);
      }
      teil.el.addEventListener("pointermove", bewegen);
      teil.el.addEventListener("pointerup", loslassen);
      teil.el.addEventListener("pointercancel", loslassen);
    }

    function ablegen(teil) {
      if (!laeuft) return;
      var mx = teil.x + pw / 2 - brett.x, my = teil.y + ph / 2 - brett.y;
      if (mx >= 0 && my >= 0 && mx < B && my < H) {
        var c = Math.floor(mx / pw), z = Math.floor(my / ph), zelle = z * sp + c;
        var anderes = belegt[zelle];
        if (anderes) inAblage(anderes);
        belegt[zelle] = teil;
        teil.zelle = zelle;
        setze(teil, brett.x + c * pw, brett.y + z * ph);
      }
      fortschritt();
      if (teile.every(function (t) { return t.zelle === t.nr; })) gewonnen();
    }

    function fortschritt() {
      var drin = teile.filter(function (t) { return t.zelle !== null; }).length;
      info.textContent = drin + " / " + teile.length + " im Rahmen";
    }

    function ticken(t) {
      if (!laeuft || aus) return;
      var rest = Math.max(0, zeit - (t - start));
      uhr.textContent = (rest / 1000).toFixed(1).replace(".", ",");
      fuell.style.width = (rest / zeit * 100) + "%";
      spielbereich.classList.toggle("kr-knapp", rest < 10000);
      if (rest <= 0) return verloren();
      rahmen = requestAnimationFrame(ticken);
    }

    function gewonnen() {
      laeuft = false;
      cancelAnimationFrame(rahmen);
      var sek = ((performance.now() - start) / 1000).toFixed(1).replace(".", ",");
      spielbereich.classList.remove("kr-knapp");
      feld.classList.add("pz-fertig");
      meldung.className = "keks-status ok";
      meldung.textContent = "🎉 Geschafft in " + sek + " Sekunden! JJ ist wieder ganz.";
      if (fertig) fertig("geschafft (" + sek + " s)");
    }
    function verloren() {
      laeuft = false;
      cancelAnimationFrame(rahmen);
      uhr.textContent = "0,0";
      feld.classList.add("pz-vorbei");
      meldung.className = "keks-status fehler";
      meldung.textContent = "⏰ Zeit abgelaufen! JJ bleibt vorerst in Einzelteilen.";
      if (fertig) fertig("Zeit abgelaufen");
    }

    return { stopp: function () { aus = true; laeuft = false; cancelAnimationFrame(rahmen); } };
  }

  window.Puzzle = { spiel: spiel };
})();
