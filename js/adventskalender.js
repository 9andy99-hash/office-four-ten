// Adventskalender: 24 Türchen auf dem Bürobild. Daten kommen von /api/advent
// (netlify/functions/advent.mjs). Welche Türchen offen sind, entscheidet der Server.
(function () {
  var API = "/api/advent";
  // Mitte jedes Türchens in Pixeln auf dem 1600 x 1200 Bild
  var POS = {
    1: [350, 225], 2: [1100, 860], 3: [638, 965], 4: [420, 720], 5: [1000, 330], 6: [90, 250],
    7: [1290, 880], 8: [905, 640], 9: [178, 1135], 10: [1455, 560], 11: [265, 540], 12: [1300, 255],
    13: [700, 730], 14: [1095, 565], 15: [455, 330], 16: [1500, 1010], 17: [760, 1080], 18: [60, 640],
    19: [860, 175], 20: [1240, 1035], 21: [380, 905], 22: [950, 1090], 23: [1400, 720], 24: [672, 190]
  };

  var el = function (id) { return document.getElementById(id); };
  var bild = el("ak-bild"), liste = el("ak-liste"), hinweis = el("ak-hinweis");
  var fenster = el("ak-fenster"), kopf = el("ak-kopf"), inhalt = el("ak-inhalt");
  var stand = { offen: 0, vorbei: false, teilnehmer: [] };
  var tueren = {};

  function ladeName() { try { return localStorage.getItem("office410-name") || ""; } catch (e) { return ""; } }
  function merkeName(n) { try { localStorage.setItem("office410-name", n); } catch (e) {} }
  function erledigt() {
    try { return JSON.parse(localStorage.getItem("office410-advent") || "{}"); } catch (e) { return {}; }
  }
  function merkeErledigt(name, tuer) {
    var e = erledigt(), k = name.toLocaleLowerCase("de");
    e[k] = e[k] || [];
    if (e[k].indexOf(tuer) < 0) e[k].push(tuer);
    try { localStorage.setItem("office410-advent", JSON.stringify(e)); } catch (x) {}
  }

  function neu(tag, klasse, text) {
    var x = document.createElement(tag);
    if (klasse) x.className = klasse;
    if (text !== undefined) x.textContent = text;
    return x;
  }

  // ---------- Türchen ----------
  for (var n = 1; n <= 24; n++) {
    var b = neu("button", "ak-tuer", String(n));
    b.type = "button";
    b.style.left = (POS[n][0] / 16) + "%";
    b.style.top = (POS[n][1] / 12) + "%";
    if (n === 24) b.classList.add("gross");
    b.setAttribute("aria-label", "Türchen " + n);
    b.addEventListener("click", klick.bind(null, n));
    bild.appendChild(b);
    tueren[n] = b;
  }

  function tuerenMalen() {
    var meine = erledigt()[ladeName().toLocaleLowerCase("de")] || [];
    for (var n = 1; n <= 24; n++) {
      tueren[n].classList.toggle("bereit", n <= stand.offen);
      tueren[n].classList.toggle("heute", n === stand.offen && !stand.vorbei);
      tueren[n].classList.toggle("auf", meine.indexOf(n) >= 0);
    }
  }

  // ---------- Übersicht ----------
  function laden() {
    return fetch(API).then(function (r) { return r.json(); }).then(function (d) {
      if (d.fehler) throw new Error(d.fehler);
      stand = d;
      tuerenMalen();
      listeMalen();
    }).catch(function () {
      liste.innerHTML = "";
      var tr = neu("tr"); tr.appendChild(neu("td", "", "Die Liste ist gerade nicht erreichbar."));
      liste.appendChild(tr);
    });
  }

  function listeMalen() {
    liste.innerHTML = "";
    var t = stand.teilnehmer || [];
    if (!t.length) {
      var tr0 = neu("tr"); tr0.appendChild(neu("td", "", "Noch niemand. Sei die erste Person!"));
      liste.appendChild(tr0);
      return;
    }
    var mitPunkten = t.some(function (x) { return x.punkte !== undefined; });
    t.forEach(function (x, i) {
      var tr = neu("tr");
      tr.appendChild(neu("td", "", (mitPunkten ? (["🥇 ", "🥈 ", "🥉 "][i] || (i + 1) + ". ") : "🎄 ") + x.name));
      if (mitPunkten) tr.appendChild(neu("td", "", x.tuerchen + " Türchen"));
      tr.appendChild(neu("td", "", mitPunkten ? x.punkte + (x.punkte === 1 ? " Punkt" : " Punkte")
        : x.tuerchen + (x.tuerchen === 1 ? " Türchen geöffnet" : " Türchen geöffnet")));
      liste.appendChild(tr);
    });
    if (mitPunkten) hinweis.textContent = "Die Würfel sind gefallen! Ein Punkt pro richtig gelöstem Türchen.";
    else if (stand.vorbei) hinweis.textContent = "Der Kalender ist zu. Die Auswertung kommt gleich!";
  }

  // ---------- Fenster ----------
  var aktivesSpiel = null;
  function spielStopp() { if (aktivesSpiel) { aktivesSpiel.stopp(); aktivesSpiel = null; } }
  function zeige(titel) {
    spielStopp();
    kopf.textContent = titel;
    inhalt.innerHTML = "";
    fenster.hidden = false;
    document.body.classList.add("ak-offen");
  }
  function schliessen() {
    spielStopp();
    fenster.hidden = true;
    document.body.classList.remove("ak-offen");
  }
  el("ak-zu").addEventListener("click", schliessen);
  fenster.addEventListener("click", function (e) { if (e.target === fenster) schliessen(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !fenster.hidden) schliessen(); });

  function klick(n) {
    if (n > stand.offen) {
      zeige("Türchen " + n);
      inhalt.appendChild(neu("p", "ak-gross", "🔒 Zu früh!"));
      inhalt.appendChild(neu("p", "", "Dieses Türchen geht erst am " + n + ". Dezember auf. Der Weihnachtsmann hat dich gesehen."));
      return;
    }
    nameFragen(n);
  }

  function nameFragen(n, fehler) {
    zeige("Türchen " + n);
    var form = neu("form", "ak-name");
    form.setAttribute("autocomplete", "off");
    form.appendChild(neu("p", "", "Gib bitte deinen Namen ein, um das Türchen zu öffnen."));
    var namen = (stand.teilnehmer || []).map(function (t) { return t.name; });
    if (namen.length) {
      var chips = neu("div", "pong-chips");
      namen.forEach(function (nm) {
        var c = neu("button", "pong-chip", nm); c.type = "button";
        c.addEventListener("click", function () { feld.value = nm; feld.focus(); });
        chips.appendChild(c);
      });
      form.appendChild(chips);
    }
    var feld = neu("input"); feld.type = "text"; feld.maxLength = 20; feld.required = true;
    feld.placeholder = "Dein Name"; feld.value = ladeName(); feld.setAttribute("aria-label", "Dein Name");
    form.appendChild(feld);
    var knopf = neu("button", "rate-knopf", "Türchen öffnen 🔑"); knopf.type = "submit";
    form.appendChild(knopf);
    var meldung = neu("p", "rate-meldung fehler", fehler || "");
    form.appendChild(meldung);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = feld.value.trim();
      if (name.length < 2) { meldung.textContent = "Bitte mindestens 2 Zeichen."; return; }
      knopf.disabled = true;
      merkeName(name);
      oeffnen(n, name);
    });
    inhalt.appendChild(form);
    feld.focus();
  }

  function oeffnen(n, name) {
    fetch(API + "?tuer=" + n + "&name=" + encodeURIComponent(name))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.zuFrueh) return klick(n);
        if (d.fehler) return nameFragen(n, d.fehler);
        zeigeRaetsel(n, name, d);
      })
      .catch(function () { nameFragen(n, "Verbindung klappt gerade nicht. Bitte nochmal versuchen."); });
  }

  function zeigeRaetsel(n, name, d) {
    var r = d.raetsel;
    if (!r) {
      zeige("Türchen " + n);
      inhalt.appendChild(neu("p", "ak-gross", "🛠️ Hier wird noch gebastelt"));
      inhalt.appendChild(neu("p", "", "Die Wichtel sind mit diesem Türchen noch nicht fertig. Schau später nochmal vorbei!"));
      return;
    }
    zeige("Türchen " + n + ": " + r.titel);
    var text = Array.isArray(r.text) ? r.text : [r.text];
    text.forEach(function (absatz) { if (absatz) inhalt.appendChild(neu("p", "", absatz)); });
    if (r.frage) inhalt.appendChild(neu("p", "ak-frage", r.frage));
    if (r.link) {
      var a = neu("a", "rate-knopf ak-link", "Zum Rätsel ▶"); a.href = r.link;
      inhalt.appendChild(a);
    }

    if (d.antwort !== null && d.antwort !== undefined) {
      merkeErledigt(name, n);
      tuerenMalen();
      var box = neu("div", "ak-fertig");
      box.appendChild(neu("span", "", "Deine Antwort, " + name + ":"));
      box.appendChild(neu("b", "", d.antwort));
      box.appendChild(neu("small", "", "Abgegeben und versiegelt. Die Auflösung gibt es am 24.12. um 24 Uhr."));
      inhalt.appendChild(box);
      return;
    }
    if (d.vorbei) {
      inhalt.appendChild(neu("p", "rate-meldung fehler", "Der Kalender ist vorbei, Antworten sind geschlossen."));
      return;
    }

    if (r.typ === "keks") return keksSpielen(n, name, r);
    if (r.typ === "spiel" && window.AdventSpiele && window.AdventSpiele[r.spiel]) return miniSpielen(n, name, r);

    var form = neu("form", "ak-antwort");
    form.setAttribute("autocomplete", "off");
    var feld = neu("input"); feld.type = "text"; feld.required = true; feld.maxLength = r.typ === "zahl" ? 15 : 200;
    if (r.typ === "zahl") { feld.inputMode = "decimal"; feld.placeholder = "Zahl eingeben"; }
    else feld.placeholder = "Deine Antwort";
    feld.setAttribute("aria-label", "Deine Antwort");
    form.appendChild(feld);
    var knopf = neu("button", "rate-knopf", "Antwort versiegeln ✉️"); knopf.type = "submit";
    form.appendChild(knopf);
    inhalt.appendChild(form);
    inhalt.appendChild(neu("p", "rate-hinweis", "Du antwortest als " + name + ". Nur ein Versuch, danach ist die Antwort versiegelt."));
    var meldung = neu("p", "rate-meldung fehler", "");
    inhalt.appendChild(meldung);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var wert = feld.value.trim();
      if (!wert) return;
      if (r.typ === "zahl" && !/^-?\d+([.,]\d+)?$/.test(wert.replace(/\s/g, ""))) { meldung.textContent = "Bitte nur eine Zahl eingeben."; return; }
      knopf.disabled = true;
      fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name, tuer: n, antwort: wert }) })
        .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, j: j }; }); })
        .then(function (x) {
          if (!x.ok) { knopf.disabled = false; meldung.textContent = x.j.fehler || "Das hat nicht geklappt."; return; }
          zeigeRaetsel(n, name, { raetsel: r, antwort: x.j.antwort });
          laden();
        })
        .catch(function () { knopf.disabled = false; meldung.textContent = "Verbindung klappt gerade nicht. Bitte nochmal versuchen."; });
    });
    feld.focus();
  }

  function keksSpielen(n, name, r) {
    var platz = neu("div", "keks");
    inhalt.appendChild(platz);
    var meldung = neu("p", "rate-meldung fehler", "");
    inhalt.appendChild(meldung);
    aktivesSpiel = window.Keks.spiel(platz, { form: window.Keks.formFuerName(name) }, function (ergebnis, keksForm) {
      var wert = ergebnis + " (" + keksForm + ")";
      var senden = function () {
        meldung.textContent = "";
        fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name, tuer: n, antwort: wert }) })
          .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, j: j }; }); })
          .then(function (x) {
            if (!x.ok) { meldung.textContent = x.j.fehler || "Das hat nicht geklappt."; return; }
            merkeErledigt(name, n);
            tuerenMalen();
            meldung.className = "rate-meldung ok";
            meldung.textContent = "Ergebnis versiegelt. Die Auflösung gibt es am 24.12. um 24 Uhr.";
            laden();
          })
          .catch(function () {
            meldung.textContent = "Verbindung klappt gerade nicht. ";
            var nochmal = neu("button", "rate-knopf", "Ergebnis nochmal senden"); nochmal.type = "button";
            nochmal.addEventListener("click", senden);
            meldung.appendChild(nochmal);
          });
      };
      senden();
    });
  }

  // Ergebnis eines Spiels senden (mit Knopf zum erneuten Senden, falls die Verbindung hakt)
  function ergebnisSenden(n, name, wert, meldung) {
    meldung.className = "rate-meldung fehler";
    meldung.textContent = "";
    fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name, tuer: n, antwort: wert }) })
      .then(function (res) { return res.json().then(function (j) { return { ok: res.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) { meldung.textContent = x.j.fehler || "Das hat nicht geklappt."; return; }
        merkeErledigt(name, n);
        tuerenMalen();
        meldung.className = "rate-meldung ok";
        meldung.textContent = "Ergebnis versiegelt. Die Auflösung gibt es am 24.12. um 24 Uhr.";
        laden();
      })
      .catch(function () {
        meldung.textContent = "Verbindung klappt gerade nicht. ";
        var nochmal = neu("button", "rate-knopf", "Ergebnis nochmal senden"); nochmal.type = "button";
        nochmal.addEventListener("click", function () { ergebnisSenden(n, name, wert, meldung); });
        meldung.appendChild(nochmal);
      });
  }

  function miniSpielen(n, name, r) {
    inhalt.appendChild(neu("p", "rate-hinweis", "Du spielst als " + name + ". Nur ein Versuch, das Ergebnis wird automatisch versiegelt."));
    var platz = neu("div", "as-platz");
    inhalt.appendChild(platz);
    var meldung = neu("p", "rate-meldung", "");
    inhalt.appendChild(meldung);
    // Wer ein gestartetes Spiel abbricht (Fenster zu, Seite verlassen), hat seinen Versuch verbraucht.
    var gestartet = false, abgegeben = false;
    var abbruchWert = "nicht geschafft (abgebrochen)";
    var beiVerlassen = function () {
      if (!gestartet || abgegeben) return;
      abgegeben = true;
      fetch(API, { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name, tuer: n, antwort: abbruchWert }) }).catch(function () {});
    };
    window.addEventListener("pagehide", beiVerlassen);
    var spiel = window.AdventSpiele[r.spiel](platz, { gestartet: function () { gestartet = true; } }, function (wert) {
      abgegeben = true;
      window.removeEventListener("pagehide", beiVerlassen);
      ergebnisSenden(n, name, wert, meldung);
    });
    aktivesSpiel = { stopp: function () {
      spiel.stopp();
      window.removeEventListener("pagehide", beiVerlassen);
      if (gestartet && !abgegeben) { abgegeben = true; ergebnisSenden(n, name, abbruchWert, neu("p")); merkeErledigt(name, n); tuerenMalen(); }
    } };
  }

  // Probelauf ohne Speichern: adventskalender.html?probe=tippen (giessen, kaffee, pong)
  var probe = (location.search.match(/[?&]probe=(\w+)/) || [])[1];
  function spielProbe(art) {
    spielStopp();
    zeige("Probelauf: " + art + " (wird nicht gespeichert)");
    var platz = neu("div", "as-platz");
    inhalt.appendChild(platz);
    aktivesSpiel = window.AdventSpiele[art](platz, { probe: true }, function () {
      var b = neu("button", "rate-knopf", "Nochmal ↻"); b.type = "button";
      b.addEventListener("click", function () { spielProbe(art); });
      inhalt.appendChild(b);
    });
  }
  if (probe && window.AdventSpiele && window.AdventSpiele[probe]) spielProbe(probe);

  // Probelauf ohne Speichern: adventskalender.html?keksprobe
  function keksProbe(keksForm) {
    zeige("Plätzchen Probe");
    var knoepfe = neu("div", "pong-chips");
    window.Keks.FORMEN.forEach(function (f) {
      var b = neu("button", "pong-chip", f); b.type = "button";
      b.addEventListener("click", function () { keksProbe(f); });
      knoepfe.appendChild(b);
    });
    inhalt.appendChild(knoepfe);
    var platz = neu("div", "keks");
    inhalt.appendChild(platz);
    aktivesSpiel = window.Keks.spiel(platz, { form: keksForm, probe: true }, function () {
      var b = neu("button", "rate-knopf", "Nochmal ↻"); b.type = "button";
      b.addEventListener("click", function () { keksProbe(keksForm); });
      inhalt.appendChild(b);
    });
  }
  if (/[?&]keksprobe/.test(location.search)) keksProbe("Stern");

  laden();
})();
