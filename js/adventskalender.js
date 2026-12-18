// Adventskalender: 24 Türchen auf dem Bürobild. Daten kommen von /api/advent
// (netlify/functions/advent.mjs). Welche Türchen offen sind, entscheidet der Server.
// Testmodus ohne Speichern, alle Türchen offen: adventskalender.html?kalendertest
(function () {
  var API = "/api/advent";
  var TEST = /[?&]kalendertest/.test(location.search);
  // Mitte jedes Türchens in Pixeln auf dem 1600 x 1200 Bild
  var POS = {
    1: [350, 225], 2: [1100, 860], 3: [638, 965], 4: [420, 720], 5: [1000, 330], 6: [90, 250],
    7: [1290, 880], 8: [905, 640], 9: [178, 1135], 10: [1455, 560], 11: [265, 540], 12: [1300, 255],
    13: [700, 730], 14: [1095, 565], 15: [455, 330], 16: [1500, 1010], 17: [760, 1080], 18: [60, 640],
    19: [860, 175], 20: [1240, 1035], 21: [380, 905], 22: [950, 1090], 23: [1400, 720], 24: [672, 190]
  };
  var SPIEL_TYPEN = { keks: 1, kopfrechnen: 1, puzzle: 1, spiel: 1 };  // "spiel" = JJs Spiele aus js/advent-spiele.js

  var el = function (id) { return document.getElementById(id); };
  var bild = el("ak-bild"), liste = el("ak-liste"), hinweis = el("ak-hinweis");
  var fenster = el("ak-fenster"), karte = fenster.querySelector(".ak-karte"), kopf = el("ak-kopf"), inhalt = el("ak-inhalt");
  var stand = { offen: 0, vorbei: false, teilnehmer: [] };
  var tueren = {};
  var aktivesSpiel = null;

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
  function holeJson(url, opt) {
    return fetch(url, opt).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
  }
  function senden(url, daten) {
    return holeJson(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(daten) });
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
    var meine = TEST ? [] : erledigt()[ladeName().toLocaleLowerCase("de")] || [];
    for (var n = 1; n <= 24; n++) {
      tueren[n].classList.toggle("bereit", TEST || n <= stand.offen);
      tueren[n].classList.toggle("heute", !TEST && n === stand.offen && !stand.vorbei);
      tueren[n].classList.toggle("auf", meine.indexOf(n) >= 0);
    }
  }

  // ---------- Rangliste ----------
  function laden() {
    return holeJson(API).then(function (x) {
      if (x.j.fehler) throw new Error(x.j.fehler);
      stand = x.j;
      tuerenMalen();
      listeMalen();
      bestenlistenMalen();
    }).catch(function () {
      liste.innerHTML = "";
      var tr = neu("tr"); tr.appendChild(neu("td", "", "Die Rangliste ist gerade nicht erreichbar."));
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
    var platz = 0, vorher = null;
    t.forEach(function (x, i) {
      if (x.punkte !== vorher) { platz = i + 1; vorher = x.punkte; }
      var tr = neu("tr");
      var medaille = x.punkte > 0 ? (["🥇 ", "🥈 ", "🥉 "][platz - 1] || platz + ". ") : "🎄 ";
      tr.appendChild(neu("td", "", medaille + x.name));
      tr.appendChild(neu("td", "", x.tuerchen + (x.tuerchen === 1 ? " Türchen" : " Türchen")));
      tr.appendChild(neu("td", "", zahlText(x.punkte) + (x.punkte === 1 ? " Punkt" : " Punkte")));
      liste.appendChild(tr);
    });
    hinweis.textContent = stand.vorbei
      ? "Endstand! Ein Punkt pro richtig gelöstem Türchen, beim Doppelrätsel (Türchen 23) bis zu zwei."
      : "Ein Türchen zählt ab dem nächsten Tag, dann gibt es auch die Lösung. Endstand am 24.12. um 24 Uhr.";
    hinweis.textContent += " JJ und Andy spielen außer Konkurrenz (sie haben die Rätsel gebaut) und tauchen nur in den Bestenlisten der Mini Games auf.";
  }

  function zahlText(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }

  // ---------- Bestenlisten der Mini Games ----------
  var SYMBOL = { keks: "🍪", kopfrechnen: "🦌", puzzle: "🧩", tippen: "⌨️", giessen: "🪴", kaffee: "☕", pong: "🏓", fehler: "🔍", schneeball: "❄️", memory: "🃏", zutaten: "🥣", kater: "🐈", wordle: "🔤", flappy: "🛷" };
  // Höher ist besser. Abgebrochen ganz unten.
  function wertung(typ, spiel, a) {
    var m;
    if (/abgebrochen/.test(a)) return -1e6;
    if (typ === "keks") return /^geschafft/.test(a) ? 1 : 0;
    if (typ === "kopfrechnen") return parseInt(a, 10) || 0;
    if (typ === "puzzle") return (m = /\((\d+),(\d) s\)/.exec(a)) ? 1000 - (+m[1] + m[2] / 10) : -1;
    if (spiel === "tippen") return (m = /\((\d+) WPM\)/.exec(a)) ? +m[1] : -1;
    if (spiel === "giessen") return (m = /\((\d)\/\d\)/.exec(a)) ? +m[1] : -1;
    if (spiel === "fehler") return (m = /\((\d)\/\d\)/.exec(a)) ? +m[1] : -1;
    if (spiel === "schneeball") return (m = /\((\d+) Treffer\)/.exec(a)) ? +m[1] : -1;
    if (spiel === "zutaten") return (m = /\((-?\d+) Punkte\)/.exec(a)) ? +m[1] : -1e5;
    if (spiel === "memory") return (m = /\((\d+),(\d) s/.exec(a)) ? 1000 - (+m[1] + m[2] / 10) : (m = /\((\d) von 8/.exec(a)) ? +m[1] - 1000 : -1;
    if (spiel === "kater") return (m = /\((\d+),(\d) s\)/.exec(a)) ? 1000 - (+m[1] + m[2] / 10) : (m = /\((\d)\/5/.exec(a)) ? +m[1] - 1000 : -1e4;
    if (spiel === "wordle") return (m = /^geschafft \((\d)\/6/.exec(a)) ? 10 - m[1] : 0;
    if (spiel === "flappy") return (m = /\((\d+) Geschenk/.exec(a)) ? +m[1] : -1;
    if (spiel === "kaffee") return (m = /(\d+) ms/.exec(a)) ? 1e5 - m[1] : -1;
    if (spiel === "pong") return (m = /\((\d+):(\d+)\)/.exec(a)) ? m[1] * 100 - m[2] : -1;
    return /^geschafft/.test(a) ? 1 : 0;
  }
  function anzeigeText(typ, a) {
    var m = /^(?:geschafft|nicht geschafft|zerbrochen) \((.*)\)$/.exec(a);
    if (typ === "spiel" && m) return m[1].replace(/^Ø /, "Ø ");
    return a;
  }
  function urteil(a) {
    if (/^geschafft/.test(a)) return "✅ ";
    if (/^(nicht geschafft|zerbrochen|Zeit abgelaufen)/.test(a)) return "❌ ";
    return "";
  }
  function bestenliste(tuer, l, markiert) {
    var box = neu("div", "ak-bl");
    box.appendChild(neu("h3", "", (SYMBOL[l.spiel || l.typ] || "🎮") + " Türchen " + tuer + ": " + l.titel));
    var tab = neu("table");
    var e = l.eintraege.slice().sort(function (x, y) {
      return wertung(l.typ, l.spiel, y.antwort) - wertung(l.typ, l.spiel, x.antwort) || x.name.localeCompare(y.name, "de");
    });
    if (!e.length) { var tr0 = neu("tr"); tr0.appendChild(neu("td", "", "Noch niemand gespielt.")); tab.appendChild(tr0); }
    var platz = 0, vorher = null;
    e.forEach(function (x, i) {
      var w = wertung(l.typ, l.spiel, x.antwort);
      if (w !== vorher) { platz = i + 1; vorher = w; }
      var tr = neu("tr");
      if (markiert && x.name.toLocaleLowerCase("de") === markiert.toLocaleLowerCase("de")) tr.className = "markiert";
      tr.appendChild(neu("td", "", (["🥇 ", "🥈 ", "🥉 "][platz - 1] || platz + ". ") + x.name));
      tr.appendChild(neu("td", "", urteil(x.antwort) + anzeigeText(l.typ, x.antwort)));
      tab.appendChild(tr);
    });
    box.appendChild(tab);
    return box;
  }
  function holeBestenlisten() {
    return holeJson(API + "?bestenlisten=1").then(function (x) { if (!x.ok) throw new Error(); return x.j.listen || {}; });
  }
  function bestenlistenMalen() {
    var ziel = el("ak-bestenlisten");
    if (!ziel || TEST) return;
    holeBestenlisten().then(function (listen) {
      ziel.innerHTML = "";
      var nummern = Object.keys(listen).map(Number).sort(function (a, b) { return b - a; });
      if (!nummern.length) { ziel.appendChild(neu("p", "rate-hinweis", "Noch kein Mini Game offen.")); return; }
      nummern.forEach(function (t) { ziel.appendChild(bestenliste(t, listen[t], ladeName())); });
    }).catch(function () { ziel.innerHTML = ""; ziel.appendChild(neu("p", "rate-hinweis", "Die Bestenlisten sind gerade nicht erreichbar.")); });
  }
  // Im Türchen Fenster unter dem eigenen Ergebnis
  function bestenlisteAnhaengen(tuer, name) {
    if (TEST || !tuer) return;
    var platz = neu("div", "ak-bl-fenster");
    inhalt.appendChild(platz);
    holeBestenlisten().then(function (listen) {
      if (listen[tuer]) platz.appendChild(bestenliste(tuer, listen[tuer], name));
    }).catch(function () {});
  }

  // ---------- Fenster ----------
  function spielStopp() { if (aktivesSpiel) { aktivesSpiel.stopp(); aktivesSpiel = null; } }
  function zeige(titel, breit) {
    spielStopp();
    kopf.textContent = titel;
    inhalt.innerHTML = "";
    karte.classList.toggle("breit", !!breit);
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
    if (TEST) return testOeffnen({ tuer: n });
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
    var feld = neu("input");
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
    feld.type = "text"; feld.maxLength = 20; feld.required = true;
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
    holeJson(API + "?tuer=" + n + "&name=" + encodeURIComponent(name))
      .then(function (x) {
        var d = x.j;
        if (d.zuFrueh) return klick(n);
        if (d.fehler) return nameFragen(n, d.fehler);
        zeigeRaetsel({ tuer: n }, name, d);
      })
      .catch(function () { nameFragen(n, "Verbindung klappt gerade nicht. Bitte nochmal versuchen."); });
  }

  // ---------- Rätsel anzeigen ----------
  // ziel: { tuer: n } oder { sammlung: "id" } (nur im Test)
  // d: { raetsel, antwort, vorbei, aufgedeckt, aufloesung, richtig }
  function zeigeRaetsel(ziel, name, d) {
    var r = d.raetsel;
    var vorsilbe = (TEST ? "🧪 " : "") + (ziel.tuer ? "Türchen " + ziel.tuer : "Sammlung");
    if (!r) {
      zeige(vorsilbe);
      inhalt.appendChild(neu("p", "ak-gross", "🛠️ Hier wird noch gebastelt"));
      inhalt.appendChild(neu("p", "", "Die Wichtel sind mit diesem Türchen noch nicht fertig. Schau später nochmal vorbei!"));
      return;
    }
    zeige(vorsilbe + ": " + r.titel, r.typ === "puzzle" || !!r.tafel);
    var text = Array.isArray(r.text) ? r.text : [r.text];
    text.forEach(function (absatz) { if (absatz) inhalt.appendChild(neu("p", "", absatz)); });
    if (r.tafel) inhalt.appendChild(tafelBauen(r.tafel, r.durchsagen));
    var tippBox = null;
    if (r.teile) {
      r.teile.forEach(function (teil) {
        var box = neu("div", "ak-teil");
        box.appendChild(neu("h3", "", teil.titel));
        (teil.text || []).forEach(function (absatz) { box.appendChild(neu("p", "", absatz)); });
        if (teil.frage) box.appendChild(neu("p", "ak-frage", teil.frage));
        if (teil.mitTipp && r.hatTipp) { tippBox = neu("div", "ak-tipp"); box.appendChild(tippBox); }
        teil.box = box;
        inhalt.appendChild(box);
      });
    }
    if (tippBox) tippZeigen(tippBox, ziel, name, r, d);
    if (r.frage) inhalt.appendChild(neu("p", "ak-frage", r.frage));
    if (r.link) {
      var a = neu("a", "rate-knopf ak-link", "Zum Rätsel ▶"); a.href = r.link;
      inhalt.appendChild(a);
    }

    if (d.antwort !== null && d.antwort !== undefined) {
      if (ziel.tuer && !TEST) { merkeErledigt(name, ziel.tuer); tuerenMalen(); }
      var kasten = ergebnisKasten(name, d.antwort, d);
      inhalt.appendChild(kasten);
      if (SPIEL_TYPEN[r.typ] && !TEST) inhalt.appendChild(uebungKnopf(ziel, name, r, d.antwort));
      if (SPIEL_TYPEN[r.typ]) bestenlisteAnhaengen(ziel.tuer, name);
      if (d.aufgedeckt) setTimeout(function () { kasten.scrollIntoView({ block: "start", behavior: "smooth" }); }, 50);
      return;
    }
    if (d.vorbei) {
      inhalt.appendChild(neu("p", "rate-meldung fehler", "Der Kalender ist vorbei, Antworten sind geschlossen."));
      return;
    }
    if (SPIEL_TYPEN[r.typ]) return miniSpiel(ziel, name, r);
    if (r.typ === "doppel") return doppelForm(ziel, name, r, d);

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
    inhalt.appendChild(neu("p", "rate-hinweis", TEST ? "Testmodus: Die Antwort wird nur geprüft, nicht gespeichert." : "Du antwortest als " + name + ". Nur ein Versuch, danach ist die Antwort versiegelt."));
    var meldung = neu("p", "rate-meldung fehler", "");
    inhalt.appendChild(meldung);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var wert = feld.value.trim();
      if (!wert) return;
      if (r.typ === "zahl" && !/^-?\d+([.,]\d+)?$/.test(wert.replace(/\s/g, ""))) { meldung.textContent = "Bitte nur eine Zahl eingeben."; return; }
      knopf.disabled = true;
      abgeben(ziel, name, wert, function (fehler, ergebnis) {
        if (fehler) { knopf.disabled = false; meldung.textContent = fehler; return; }
        form.remove();
        meldung.remove();
        inhalt.appendChild(ergebnisKasten(name, ergebnis.antwort, ergebnis));
        if (TEST) inhalt.appendChild(nochmalKnopf(ziel));
      });
    });
    feld.focus();
  }

  // ---------- Abfahrtstafel (z. B. Türchen 21) ----------
  function tafelBauen(t, durchsagen) {
    var box = neu("div", "ak-tafel");
    if (t.titel) box.appendChild(neu("div", "ak-tafel-titel", "🚆 " + t.titel));
    var huelle = neu("div", "ak-tafel-scroll");
    var tab = neu("table");
    var kr = neu("tr");
    (t.kopf || []).forEach(function (k) { kr.appendChild(neu("th", "", k)); });
    tab.appendChild(kr);
    (t.zeilen || []).forEach(function (z) {
      var tr = neu("tr");
      z.forEach(function (zelle) { tr.appendChild(neu("td", "", zelle)); });
      tab.appendChild(tr);
    });
    huelle.appendChild(tab);
    box.appendChild(huelle);
    if (durchsagen && durchsagen.length) {
      var ds = neu("div", "ak-durchsagen");
      ds.appendChild(neu("div", "ak-durchsagen-titel", "📢 Aktuelle Durchsagen"));
      durchsagen.forEach(function (x) { ds.appendChild(neu("p", "", x)); });
      box.appendChild(ds);
    }
    return box;
  }

  // ---------- Doppelrätsel (Typ "doppel") mit Tipp gegen Punktabzug ----------
  function tippZeigen(box, ziel, name, r, d) {
    box.innerHTML = "";
    if (d.tipp) {
      box.classList.add("offen");
      box.appendChild(neu("b", "", "💡 Tipp: "));
      box.appendChild(document.createTextNode(d.tipp));
      if (!TEST) box.appendChild(neu("small", "", " (aufgedeckt, kostet " + (r.tippKosten || "Punkte") + ")"));
      return;
    }
    if (d.antwort !== null && d.antwort !== undefined) return;   // schon beantwortet, ohne Tipp: nichts zeigen
    var b = neu("button", "ak-tipp-knopf", "💡 Tipp aufdecken (kostet " + (r.tippKosten || "Punkte") + ")"); b.type = "button";
    var sicher = false;
    b.addEventListener("click", function () {
      if (!sicher) { sicher = true; b.textContent = "Wirklich? Das kostet " + (r.tippKosten || "Punkte") + ". Nochmal klicken zum Aufdecken."; b.classList.add("warnung"); return; }
      b.disabled = true;
      var url = TEST ? API + "?test=1&tuer=" + ziel.tuer + "&tipp=1" : API + "?tuer=" + ziel.tuer + "&name=" + encodeURIComponent(name) + "&tipp=1";
      holeJson(url).then(function (x) {
        if (!x.ok || !x.j.tipp) { b.disabled = false; b.textContent = (x.j && x.j.fehler) || "Tipp gerade nicht erreichbar."; return; }
        d.tipp = x.j.tipp; d.tippGenutzt = true;
        tippZeigen(box, ziel, name, r, d);
      }).catch(function () { b.disabled = false; b.textContent = "Verbindung klappt gerade nicht. Nochmal versuchen."; });
    });
    box.appendChild(b);
  }

  function doppelForm(ziel, name, r, d) {
    var felder = r.teile.map(function (teil) {
      var feld = neu("input"); feld.type = "text"; feld.required = true;
      feld.maxLength = teil.typ === "zahl" ? 15 : 80;
      if (teil.typ === "zahl") { feld.inputMode = "decimal"; feld.placeholder = "Zahl eingeben"; } else feld.placeholder = "Deine Antwort";
      feld.setAttribute("aria-label", teil.frage || teil.titel);
      var zeile = neu("div", "ak-antwort ak-teil-antwort");
      zeile.appendChild(feld);
      teil.box.appendChild(zeile);
      return feld;
    });
    var knopf = neu("button", "rate-knopf", "Beide Antworten versiegeln ✉️"); knopf.type = "button";
    inhalt.appendChild(knopf);
    inhalt.appendChild(neu("p", "rate-hinweis", TEST ? "Testmodus: Die Antworten werden nur geprüft, nicht gespeichert." : "Du antwortest als " + name + ". Nur ein Versuch, beide Antworten werden zusammen versiegelt."));
    var meldung = neu("p", "rate-meldung fehler", "");
    inhalt.appendChild(meldung);
    knopf.addEventListener("click", function () {
      var werte = felder.map(function (f) { return f.value.replace(/\|/g, "/").trim(); });
      if (werte.some(function (w) { return !w; })) { meldung.textContent = "Bitte beide Teile beantworten."; return; }
      for (var i = 0; i < werte.length; i++) {
        if (r.teile[i].typ === "zahl" && !/^-?\d+([.,]\d+)?$/.test(werte[i].replace(/\s/g, ""))) { meldung.textContent = "Bei „" + r.teile[i].titel + "“ bitte nur eine Zahl eingeben."; return; }
      }
      knopf.disabled = true;
      abgeben(ziel, name, werte.join(" | "), function (fehler, ergebnis) {
        if (fehler) { knopf.disabled = false; meldung.textContent = fehler; return; }
        felder.forEach(function (f) { f.disabled = true; });
        knopf.remove(); meldung.remove();
        inhalt.appendChild(ergebnisKasten(name, ergebnis.antwort, ergebnis));
        if (TEST) inhalt.appendChild(nochmalKnopf(ziel));
      }, { tipp: !!d.tippGenutzt });
    });
    felder[0].focus();
  }

  // Antwort speichern (oder im Test nur prüfen). fertig(fehler, ergebnis)
  function abgeben(ziel, name, wert, fertig, extra) {
    var url = TEST ? API + "?test=1" : API;
    var daten = TEST ? { tuer: ziel.tuer, sammlung: ziel.sammlung, antwort: wert, tipp: !!(extra && extra.tipp) } : { name: name, tuer: ziel.tuer, antwort: wert };
    senden(url, daten)
      .then(function (x) {
        if (!x.ok) return fertig(x.j.fehler || "Das hat nicht geklappt.");
        var ergebnis = x.j;
        if (TEST) ergebnis.aufgedeckt = true;
        else { merkeErledigt(name, ziel.tuer); tuerenMalen(); laden(); }
        fertig(null, ergebnis);
      })
      .catch(function () { fertig("Verbindung klappt gerade nicht. Bitte nochmal versuchen."); });
  }

  function ergebnisKasten(name, antwort, d) {
    var box = neu("div", "ak-fertig");
    box.appendChild(neu("span", "", TEST ? "Deine Antwort:" : "Deine Antwort, " + name + ":"));
    box.appendChild(neu("b", "", antwort));
    if (d.aufgedeckt && d.aufloesung && d.maxPunkte) {
      var p = d.punkte || 0;
      box.appendChild(neu("p", "ak-urteil " + (p > 0 ? "gut" : "schlecht"),
        (p >= d.maxPunkte ? "✅ " : p > 0 ? "🎯 " : "❌ ") + zahlText(p) + " von " + d.maxPunkte + " Punkten" + (d.tippGenutzt ? " (½ Punkt Abzug für den Tipp)" : "") + "."));
      var loes2 = neu("div", "ak-loesung");
      loes2.appendChild(neu("p", "ak-loesung-titel", "Lösung: " + d.aufloesung.loesung));
      (d.aufloesung.erklaerung || []).forEach(function (absatz) { loes2.appendChild(neu("p", "", absatz)); });
      box.appendChild(loes2);
    } else if (d.aufgedeckt && d.aufloesung) {
      if (d.richtig === true) box.appendChild(neu("p", "ak-urteil gut", "✅ Richtig! Ein Punkt für dich."));
      else if (d.richtig === false) box.appendChild(neu("p", "ak-urteil schlecht", "❌ Leider nicht richtig."));
      var loes = neu("div", "ak-loesung");
      loes.appendChild(neu("p", "ak-loesung-titel", "Lösung: " + d.aufloesung.loesung));
      (d.aufloesung.erklaerung || []).forEach(function (absatz) { loes.appendChild(neu("p", "", absatz)); });
      box.appendChild(loes);
    } else if (d.aufgedeckt) {
      box.appendChild(neu("small", "", "Für dieses Türchen ist noch keine Lösung hinterlegt."));
    } else {
      box.appendChild(neu("small", "", "Abgegeben und versiegelt. Die Lösung gibt es ab morgen."));
    }
    return box;
  }

  // ---------- Mini Games ----------
  function miniSpiel(ziel, name, r, uebung) {
    var platz = neu("div", r.typ === "keks" ? "keks" : "kr");
    inhalt.appendChild(platz);
    var meldung = neu("p", "rate-meldung fehler", "");
    inhalt.appendChild(meldung);
    var probe = TEST || !!uebung;

    function fertig(wert) {
      if (uebung) {
        var info = neu("div", "ak-fertig ak-uebung");
        info.appendChild(neu("span", "", "Übungsrunde:"));
        info.appendChild(neu("b", "", wert));
        info.appendChild(neu("small", "", "Zählt nicht. In die Wertung geht dein erster Versuch: " + uebung.erste));
        inhalt.appendChild(info);
        inhalt.appendChild(uebungKnopf(ziel, name, r, uebung.erste, uebung.form));
        karte.scrollTop = karte.scrollHeight;
        return;
      }
      var los = function () {
        meldung.textContent = "";
        abgeben(ziel, name, wert, function (fehler, ergebnis) {
          if (fehler) {
            meldung.textContent = fehler + " ";
            var nochmal = neu("button", "rate-knopf", "Ergebnis nochmal senden"); nochmal.type = "button";
            nochmal.addEventListener("click", los);
            meldung.appendChild(nochmal);
            return;
          }
          inhalt.appendChild(ergebnisKasten(name, ergebnis.antwort, ergebnis));
          if (TEST) inhalt.appendChild(nochmalKnopf(ziel));
          else { inhalt.appendChild(uebungKnopf(ziel, name, r, ergebnis.antwort)); bestenlisteAnhaengen(ziel.tuer, name); }
          karte.scrollTop = karte.scrollHeight;
        });
      };
      los();
    }

    if (r.typ === "keks") {
      var form = uebung && uebung.form ? uebung.form
        : TEST ? window.Keks.FORMEN[Math.floor(Math.random() * window.Keks.FORMEN.length)] : window.Keks.formFuerName(name);
      if (uebung) {
        var wahl = neu("div", "pong-chips ak-formwahl");
        window.Keks.FORMEN.forEach(function (f) {
          var c = neu("button", "pong-chip" + (f === form ? " aktiv" : ""), f); c.type = "button";
          c.addEventListener("click", function () { uebungStarten(ziel, name, r, uebung.erste, f); });
          wahl.appendChild(c);
        });
        inhalt.insertBefore(wahl, platz);
      }
      aktivesSpiel = window.Keks.spiel(platz, { form: form, probe: probe }, function (ergebnis, keksForm) { fertig(ergebnis + " (" + keksForm + ")"); });
    } else if (r.typ === "kopfrechnen") {
      aktivesSpiel = window.Kopfrechnen.spiel(platz, { zeitAufgabe: r.zeitAufgabe, probe: probe }, fertig);
    } else if (r.typ === "puzzle") {
      aktivesSpiel = window.Puzzle.spiel(platz, { bild: r.bild, spalten: r.spalten, zeilen: r.zeilen, zeit: r.zeit, probe: probe }, fertig);
    } else if (r.typ === "spiel" && window.AdventSpiele && window.AdventSpiele[r.spiel]) {
      platz.className = "as-platz";
      if (!probe) inhalt.insertBefore(neu("p", "rate-hinweis", "Du spielst als " + name + ". Nur ein Versuch, das Ergebnis wird automatisch versiegelt."), platz);
      // Wer ein gestartetes Spiel abbricht (Fenster zu, Seite verlassen), hat seinen Versuch verbraucht.
      var gestartet = false, abgegeben = false, abbruchWert = "nicht geschafft (abgebrochen)";
      var beiVerlassen = function () {
        if (probe || !gestartet || abgegeben) return;
        abgegeben = true;
        fetch(API, { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name, tuer: ziel.tuer, antwort: abbruchWert }) }).catch(function () {});
      };
      window.addEventListener("pagehide", beiVerlassen);
      var spiel = window.AdventSpiele[r.spiel](platz, { probe: probe, gestartet: function () { gestartet = true; } }, function (wert) {
        abgegeben = true;
        window.removeEventListener("pagehide", beiVerlassen);
        fertig(wert);
      });
      aktivesSpiel = { stopp: function () {
        spiel.stopp();
        window.removeEventListener("pagehide", beiVerlassen);
        if (!probe && gestartet && !abgegeben) { abgegeben = true; abgeben(ziel, name, abbruchWert, function () {}); }
      } };
    } else {
      platz.appendChild(neu("p", "rate-meldung fehler", "Dieses Spiel gibt es (noch) nicht."));
    }
  }

  // ---------- Übungsrunden (nach dem ersten, gewerteten Versuch) ----------
  function uebungKnopf(ziel, name, r, erste, form) {
    var b = neu("button", "rate-knopf ak-nochmal", "🔁 Nochmal spielen (zählt nicht)"); b.type = "button";
    b.addEventListener("click", function () { uebungStarten(ziel, name, r, erste, form); });
    return b;
  }
  function uebungStarten(ziel, name, r, erste, form) {
    zeige("Türchen " + ziel.tuer + ": " + r.titel + " (Übung)", r.typ === "puzzle");
    var hinweis = neu("p", "ak-uebung-hinweis", "🔁 Übungsrunde: Du kannst so oft spielen, wie du willst, aber nichts davon zählt. In die Wertung geht dein erster Versuch: " + erste + ".");
    inhalt.appendChild(hinweis);
    if (r.typ === "keks") inhalt.appendChild(neu("p", "", "Such dir eine Form aus:"));
    miniSpiel(ziel, name, r, { erste: erste, form: form });
  }

  // ---------- Testmodus ----------
  function nochmalKnopf(ziel) {
    var b = neu("button", "rate-knopf ak-nochmal", "Nochmal testen ↻"); b.type = "button";
    b.addEventListener("click", function () { testOeffnen(ziel); });
    return b;
  }

  function testOeffnen(ziel) {
    var url = API + "?test=1&" + (ziel.sammlung ? "sammlung=" + encodeURIComponent(ziel.sammlung) : "tuer=" + ziel.tuer);
    holeJson(url).then(function (x) {
      zeigeRaetsel(ziel, "", { raetsel: x.j.raetsel, antwort: null });
    }).catch(function () {
      zeige("🧪 Test");
      inhalt.appendChild(neu("p", "rate-meldung fehler", "Der Server ist nicht erreichbar. Der Test geht nur auf der echten Seite."));
    });
  }

  // Probelauf ohne Speichern: adventskalender.html?probe=tippen (giessen, kaffee, pong, fehler, schneeball, memory, zutaten)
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

  function testLeiste() {
    var leiste = neu("section", "ak-test");
    leiste.appendChild(neu("p", "ak-test-titel", "🧪 Testmodus: Alle Türchen sind offen, nichts wird gespeichert."));
    var info = neu("p", "", "Lade Übersicht …");
    leiste.appendChild(info);
    bild.parentNode.insertBefore(leiste, bild);
    holeJson(API + "?test=1&liste=1").then(function (x) {
      var mit = x.j.tuerchen.filter(function (t) { return t.titel; }).map(function (t) { return t.tuer; });
      info.textContent = "Türchen mit Rätsel: " + (mit.join(", ") || "keine") + ". Noch nicht verteilt (Sammlung):";
      var chips = neu("div", "pong-chips");
      x.j.sammlung.forEach(function (s) {
        var c = neu("button", "pong-chip", s.titel + " (" + s.typ + ")"); c.type = "button";
        c.addEventListener("click", function () { testOeffnen({ sammlung: s.id }); });
        chips.appendChild(c);
      });
      if (!x.j.sammlung.length) chips.appendChild(neu("span", "", "leer"));
      leiste.appendChild(chips);
    }).catch(function () { info.textContent = "Übersicht nicht erreichbar (geht nur auf der echten Seite)."; });
  }

  if (TEST) testLeiste();
  laden();
})();
