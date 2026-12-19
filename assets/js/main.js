/* SC Real Wien – Verhalten der Seite. Läuft ohne Bibliotheken. */
(function () {
  'use strict';

  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)');
  var schmal = window.matchMedia('(max-width: 860px)');
  var klemm = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------- Menüband ---------- */
  var band = document.getElementById('band');
  var menue = document.getElementById('menue');
  var schalter = document.querySelector('.band__schalter');
  var gruppen = Array.prototype.slice.call(document.querySelectorAll('.menue__gruppe'));

  function schliesseGruppen(ausser) {
    gruppen.forEach(function (g) {
      if (g === ausser) return;
      g.classList.remove('offen');
      g.querySelector('button').setAttribute('aria-expanded', 'false');
    });
    merkeOffen();
  }
  function setzeGruppe(g, offen) {
    if (offen) schliesseGruppen(g);
    g.classList.toggle('offen', offen);
    g.querySelector('button').setAttribute('aria-expanded', String(offen));
    merkeOffen();
  }
  // Solange ein Paneel offen ist, liegt das fliegende Wappen der Startseite darunter.
  function merkeOffen() {
    document.body.classList.toggle('paneel-offen', gruppen.some(function (x) { return x.classList.contains('offen'); }));
  }

  gruppen.forEach(function (g) {
    var knopf = g.querySelector('button');
    var timer;
    knopf.addEventListener('click', function () {
      setzeGruppe(g, knopf.getAttribute('aria-expanded') !== 'true');
    });
    // Am Desktop öffnet das Paneel auch beim Darüberfahren, wie bei großen Vereinsseiten.
    g.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || schmal.matches) return;
      clearTimeout(timer);
      timer = setTimeout(function () { setzeGruppe(g, true); }, 120);
    });
    g.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse' || schmal.matches) return;
      clearTimeout(timer);
      timer = setTimeout(function () { setzeGruppe(g, false); }, 200);
    });
  });

  function setzeMobil(offen) {
    if (!schalter) return;
    schalter.setAttribute('aria-expanded', String(offen));
    schalter.querySelector('.sr').textContent = offen ? 'Menü schließen' : 'Menü';
    menue.classList.toggle('offen', offen);
    document.body.classList.toggle('menue-offen', offen);
  }
  if (schalter) {
    schalter.addEventListener('click', function () {
      setzeMobil(schalter.getAttribute('aria-expanded') !== 'true');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var offen = gruppen.filter(function (g) { return g.classList.contains('offen'); })[0];
    if (offen) { setzeGruppe(offen, false); offen.querySelector('button').focus(); return; }
    if (schalter && schalter.getAttribute('aria-expanded') === 'true') { setzeMobil(false); schalter.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (band.contains(e.target)) return;
    schliesseGruppen(null);
    // Klick neben das Menü schließt es.
    if (schalter && schalter.getAttribute('aria-expanded') === 'true') setzeMobil(false);
  });
  schmal.addEventListener('change', function () { setzeMobil(false); schliesseGruppen(null); });

  /* ---------- Hell / Dunkel ---------- */
  var themaKnopf = document.querySelector('[data-thema-schalter]');
  var geraetDunkel = window.matchMedia('(prefers-color-scheme: dark)');
  var istDunkel = function () {
    var t = document.documentElement.getAttribute('data-thema');
    return t ? t === 'dunkel' : geraetDunkel.matches;
  };
  var zeigeThema = function () {
    var d = istDunkel();
    themaKnopf.setAttribute('aria-pressed', String(d));
    themaKnopf.querySelector('.sr').textContent = d ? 'Helles Design' : 'Dunkles Design';
    themaKnopf.title = d ? 'Helles Design' : 'Dunkles Design';
  };
  if (themaKnopf) {
    themaKnopf.hidden = false;
    themaKnopf.addEventListener('click', function () {
      var neu = istDunkel() ? 'hell' : 'dunkel';
      document.documentElement.setAttribute('data-thema', neu);
      try { localStorage.setItem('thema', neu); } catch (e) { /* Speichern nicht erlaubt: gilt nur für diese Seite */ }
      zeigeThema();
    });
    geraetDunkel.addEventListener('change', zeigeThema);
    zeigeThema();
  }

  /* ---------- Nächstes Spiel ---------- */
  var tage = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var monate = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var daten = {};
  try { daten = JSON.parse(document.getElementById('spieldaten').textContent); } catch (e) { /* ohne Daten kein Hinweis */ }

  function anpfiff(g) { return new Date(g.datum + 'T' + (g.zeit || '23:59') + ':00'); }
  var jetzt = new Date();
  var naechstes = (daten.km || []).filter(function (g) { return g.heim && anpfiff(g) > jetzt; })
    .sort(function (a, b) { return anpfiff(a) - anpfiff(b); })[0];
  var leiste = document.querySelector('[data-naechstes-spiel]');
  if (naechstes && leiste) {
    var d = anpfiff(naechstes);
    var gegner = naechstes.heim === 'SC Real Wien' ? naechstes.gast : naechstes.heim;
    var wo = naechstes.heim === 'SC Real Wien' ? 'Heimspiel' : 'Auswärts';
    leiste.innerHTML = '<strong>Nächstes Spiel</strong> ' + tage[d.getDay()] + ', ' + d.getDate() + '. ' + monate[d.getMonth()] +
      ', ' + (naechstes.zeit ? naechstes.zeit + ' Uhr' : 'Uhrzeit folgt') + ': <a href="' + (daten.basis || '') + '/mannschaften/kampfmannschaft/#spiele">' + wo + ' gegen ' + gegner + '</a>';
    leiste.hidden = false;
  }
  var countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    var ziel = new Date(countdown.getAttribute('data-countdown'));
    var rest = Math.ceil((ziel - jetzt) / 864e5);
    if (rest > 1) { countdown.textContent = 'Noch ' + rest + ' Tage bis zum Anpfiff'; countdown.hidden = false; }
    else if (rest === 1) { countdown.textContent = 'Morgen ist Spieltag'; countdown.hidden = false; }
  }

  /* ---------- Bühne: Wappen schrumpft und wandert ins Menüband, das Band wird deckend ----------
     Wo der Browser scroll-gesteuerte Animationen kann (Safari 26, Chrome), läuft der Flug als CSS-Animation
     direkt mit dem Scrollen, ohne Skript pro Bild. Sonst rechnet das Skript, aber nur noch das Nötigste:
     die Maße werden einmal gemessen, pro Bild ändert sich nur die Verschiebung. */
  var buehne = document.querySelector('[data-buehne]');
  var wappen = document.querySelector('[data-wappen]');
  var ziel = document.querySelector('[data-band-wappen]');
  if (buehne && wappen && ziel) {
    var buehneBild = buehne.querySelector('.buehne__bild');
    var hinweisScroll = buehne.querySelector('.buehne__scroll');
    var platz = wappen.parentNode;
    var scrollzeit = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()') && CSS.supports('animation-range: 0px 10px');
    var laeuft = false;
    var m = null;
    var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
    var sanft = function (t) { return t * t * (3 - 2 * t); };

    // Maße für den Flug: Start in der Bühnenmitte, Ziel im Menüband, E = Scrollweg bis zur Landung.
    var miss = function () {
      var sy = window.scrollY;
      var oben = buehne.getBoundingClientRect().top + sy;
      var weg = Math.max(buehne.offsetHeight - buehneBild.offsetHeight, 1);
      var r = buehneBild.getBoundingClientRect();
      var hoehe = Math.min(r.height * 0.56, r.width * 0.7);
      var breite = hoehe * (829 / 1024);
      var z = ziel.getBoundingClientRect();
      var b = band.getBoundingClientRect();
      m = {
        oben: oben, weg: weg, E: Math.max(oben + weg * 0.5, 1), breite: breite,
        x0: r.left + (r.width - breite) / 2, y0: oben + (r.height - hoehe) / 2,
        x1: z.left, y1: z.top - b.top, s1: z.width / breite
      };
      wappen.style.width = breite + 'px';
      if (scrollzeit) {
        wappen.style.setProperty('--x0', m.x0.toFixed(2) + 'px');
        wappen.style.setProperty('--y0', m.y0.toFixed(2) + 'px');
        wappen.style.setProperty('--x1', m.x1.toFixed(2) + 'px');
        wappen.style.setProperty('--y1', m.y1.toFixed(2) + 'px');
        wappen.style.setProperty('--s1', m.s1.toFixed(4));
        wappen.style.animationRange = '0px ' + m.E + 'px';
        band.style.animationRange = (m.E * 0.55) + 'px ' + m.E + 'px';
        buehne.style.animationRange = (m.oben + m.weg * 0.5) + 'px ' + (m.oben + m.weg * 0.8) + 'px';
        if (hinweisScroll) hinweisScroll.style.animationRange = '0px ' + (m.E * 0.25) + 'px';
      }
    };

    var gelandet = function () {
      document.body.classList.toggle('wappen-gelandet', window.scrollY >= m.E - 0.5);
    };

    var zeichne = function () {
      laeuft = false;
      var sy = window.scrollY;
      var roh = klemm(sy / m.E, 0, 1);
      var flug = sanft(roh);
      buehne.style.setProperty('--flug', roh.toFixed(3));
      buehne.style.setProperty('--textein', ease(klemm((sy - m.oben - m.weg * 0.5) / (m.weg * 0.3), 0, 1)).toFixed(3));
      band.style.setProperty('--deck', klemm((roh - 0.55) / 0.45, 0, 1).toFixed(3));
      var x = m.x0 + (m.x1 - m.x0) * flug;
      var y = m.y0 + (m.y1 - m.y0) * flug;
      var s = 1 + (m.s1 - 1) * flug;
      wappen.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(4) + ')';
      gelandet();
    };
    var anfordern = function () {
      if (scrollzeit) { gelandet(); return; }
      if (!laeuft) { laeuft = true; requestAnimationFrame(zeichne); }
    };
    var neuMessen = function () { miss(); if (scrollzeit) gelandet(); else zeichne(); };

    var aktiviere = function () {
      var an = !ruhig.matches;
      document.body.classList.toggle('inszeniert', an);
      document.body.classList.toggle('scrollzeit', an && scrollzeit);
      if (an) {
        // Ins body, damit das Wappen über dem Menüband fliegen kann.
        document.body.appendChild(wappen);
        window.addEventListener('scroll', anfordern, { passive: true });
        window.addEventListener('resize', neuMessen);
        window.addEventListener('load', neuMessen);
        neuMessen();
      } else {
        platz.insertBefore(wappen, platz.firstChild);
        wappen.removeAttribute('style');
        [band, buehne, hinweisScroll].forEach(function (el) {
          if (!el) return;
          el.style.removeProperty('animation-range');
          el.style.removeProperty('--deck');
        });
        window.removeEventListener('scroll', anfordern);
        window.removeEventListener('resize', neuMessen);
        window.removeEventListener('load', neuMessen);
        document.body.classList.remove('wappen-gelandet');
      }
    };
    ruhig.addEventListener('change', aktiviere);
    aktiviere();
  }

  /* ---------- Pfeile für Querleisten ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-pfeile-fuer]'), function (pfeile) {
    var leiste = document.getElementById(pfeile.getAttribute('data-pfeile-fuer'));
    var knoepfe = pfeile.querySelectorAll('button');
    var pruefe = function () {
      knoepfe[0].disabled = leiste.scrollLeft <= 2;
      knoepfe[1].disabled = leiste.scrollLeft + leiste.clientWidth >= leiste.scrollWidth - 2;
    };
    pfeile.addEventListener('click', function (e) {
      var k = e.target.closest('[data-schritt]');
      if (!k) return;
      // Immer genau eine Karte weiter (Kartenbreite plus Abstand).
      var karte = Array.prototype.find.call(leiste.children, function (li) { return li.offsetWidth > 0; });
      var schritt = karte ? karte.getBoundingClientRect().width + (parseFloat(getComputedStyle(leiste).columnGap) || 0) : leiste.clientWidth * 0.8;
      leiste.scrollBy({ left: schritt * Number(k.getAttribute('data-schritt')), behavior: ruhig.matches ? 'auto' : 'smooth' });
    });
    leiste.addEventListener('scroll', function () { requestAnimationFrame(pruefe); }, { passive: true });
    window.addEventListener('resize', pruefe);
    leiste.pruefePfeile = pruefe;
    pfeile.hidden = false;
    pruefe();
  });

  /* ---------- Nächste Spiele: sortieren, filtern, weitere einblenden ---------- */
  var termine = document.querySelector('[data-termine]');
  if (termine) {
    var liste = termine.querySelector('.termine__leiste');
    var mehr = termine.querySelector('[data-termine-mehr]');
    var mehrKnopf = mehr.querySelector('button');
    var filterBox = termine.querySelector('[data-termine-filter]');
    var leer = termine.querySelector('[data-termine-leer]');
    var ZUERST = 10;
    var beginn = function (li) { return new Date(li.getAttribute('data-beginn') + ':00'); };
    var karten = Array.prototype.slice.call(liste.querySelectorAll('.termin'))
      .filter(function (li) { if (beginn(li) > jetzt) return true; li.remove(); return false; })
      .sort(function (a, b) { return beginn(a) - beginn(b); });
    karten.forEach(function (li) { liste.insertBefore(li, mehr); });

    var team = 'alle';
    var offenAlle = false;
    var zeige = function () {
      var passend = karten.filter(function (li) { return team === 'alle' || li.getAttribute('data-team') === team; });
      karten.forEach(function (li) { li.hidden = true; });
      passend.forEach(function (li, i) { li.hidden = !offenAlle && i >= ZUERST; });
      var rest = passend.length - ZUERST;
      mehr.hidden = rest <= 0;
      mehrKnopf.setAttribute('aria-expanded', String(offenAlle));
      mehrKnopf.querySelector('.termin-mehr__titel').textContent = offenAlle ? 'Weniger anzeigen' : 'Alle Spiele anzeigen';
      mehrKnopf.querySelector('.termin-mehr__zahl').textContent = offenAlle ? 'Zurück zu den nächsten ' + ZUERST : 'Noch ' + rest + ' weitere';
      liste.hidden = !passend.length;
      leer.hidden = passend.length > 0;
      if (liste.pruefePfeile) liste.pruefePfeile();
    };
    mehrKnopf.addEventListener('click', function () {
      offenAlle = !offenAlle;
      zeige();
      if (offenAlle) {
        // Weiter in derselben Zeile: zum ersten neu eingeblendeten Spiel scrollen.
        var neu = karten.filter(function (li) { return !li.hidden; })[ZUERST];
        if (neu) { liste.scrollTo({ left: neu.offsetLeft - liste.offsetLeft - parseFloat(getComputedStyle(liste).paddingLeft), behavior: ruhig.matches ? 'auto' : 'smooth' }); }
      } else {
        liste.scrollTo({ left: 0, behavior: ruhig.matches ? 'auto' : 'smooth' });
      }
    });
    filterBox.hidden = false;
    filterBox.addEventListener('click', function (e) {
      var knopf = e.target.closest('button');
      if (!knopf) return;
      Array.prototype.forEach.call(filterBox.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', String(b === knopf));
      });
      team = knopf.getAttribute('data-wert');
      offenAlle = false;
      zeige();
      anfang();
    });
    // Nach dem Umsortieren rastet der Browser sonst an der alten Karte ein: an den Anfang springen.
    var anfang = function () { liste.scrollLeft = 0; requestAnimationFrame(function () { liste.scrollLeft = 0; }); };
    zeige();
    anfang();
  }

  /* ---------- Aktuelles: erst wenige Beiträge, auf Wunsch mehr in derselben Zeile ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-mehr-leiste]'), function (box) {
    var zuerst = Number(box.getAttribute('data-mehr-leiste')) || 3;
    var leiste = box.querySelector('.querleiste');
    var eintraege = Array.prototype.slice.call(leiste.querySelectorAll('.news-leiste__eintrag'));
    var kachel = box.querySelector('[data-mehr-kachel]');
    var archiv = box.querySelector('[data-archiv]');
    if (eintraege.length <= zuerst) return;
    eintraege.forEach(function (li, i) { li.hidden = i >= zuerst; });
    archiv.hidden = true;
    kachel.hidden = false;
    kachel.querySelector('.termin-mehr__zahl').textContent = 'Noch ' + (eintraege.length - zuerst) + ' weitere';
    kachel.querySelector('button').addEventListener('click', function () {
      eintraege.forEach(function (li) { li.hidden = false; });
      kachel.hidden = true;
      archiv.hidden = false;
      var neu = eintraege[zuerst];
      leiste.scrollTo({ left: neu.offsetLeft - parseFloat(getComputedStyle(leiste).paddingLeft), behavior: ruhig.matches ? 'auto' : 'smooth' });
      neu.querySelector('a').focus({ preventScroll: true });
      if (leiste.pruefePfeile) leiste.pruefePfeile();
    });
    if (leiste.pruefePfeile) leiste.pruefePfeile();
  });

  /* ---------- Satz füllt sich Wort für Wort ---------- */
  var satz = document.querySelector('.satz__text');
  if (satz && !ruhig.matches) {
    var woerter = satz.textContent.trim().split(/\s+/);
    satz.setAttribute('aria-label', satz.textContent.trim());
    satz.innerHTML = woerter.map(function (w) { return '<span class="w" aria-hidden="true">' + w + '</span>'; }).join(' ');
    var spans = satz.querySelectorAll('.w');
    var fuelle = function () {
      var r = satz.getBoundingClientRect();
      var h = window.innerHeight;
      var p = klemm((h * 0.85 - r.top) / (r.height + h * 0.35), 0, 1);
      var n = Math.round(p * spans.length);
      for (var i = 0; i < spans.length; i++) spans[i].classList.toggle('an', i < n);
    };
    window.addEventListener('scroll', function () { requestAnimationFrame(fuelle); }, { passive: true });
    fuelle();
  }

  /* ---------- Reiter (Kampfmannschaft / Reserve) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-reiter]'), function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    function waehle(tab, fokus) {
      tabs.forEach(function (t) {
        var an = t === tab;
        t.setAttribute('aria-selected', String(an));
        t.tabIndex = an ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (an) panel.removeAttribute('data-versteckt'); else panel.setAttribute('data-versteckt', '');
      });
      if (fokus) tab.focus();
      if (history.replaceState) history.replaceState(null, '', '#' + tab.id.replace('tab-', ''));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { waehle(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { e.preventDefault(); waehle(tabs[(i + n + tabs.length) % tabs.length], true); }
      });
    });
    var start = document.getElementById('tab-' + location.hash.slice(1));
    if (start && tabs.indexOf(start) > -1) waehle(start);
  });

  /* ---------- News-Filter ---------- */
  var filter = document.querySelector('[data-filter]');
  if (filter) {
    var karten = document.querySelectorAll('[data-filter-ziel] .karte');
    filter.hidden = false;
    filter.addEventListener('click', function (e) {
      var knopf = e.target.closest('button');
      if (!knopf) return;
      Array.prototype.forEach.call(filter.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', String(b === knopf));
      });
      var wert = knopf.getAttribute('data-wert');
      Array.prototype.forEach.call(karten, function (k) {
        k.hidden = wert !== 'alle' && k.getAttribute('data-kategorie') !== wert;
      });
    });
  }
})();

/* ---------- Torschützen: erst die besten 5, Rest per Knopf ---------- */
document.querySelectorAll('[data-tore-mehr]').forEach(function (knopf) {
  var weitere = knopf.parentNode.querySelectorAll('[data-tore-weitere]');
  if (!weitere.length) return;
  var text = knopf.textContent;
  function zeige(alle) {
    weitere.forEach(function (z) { z.hidden = !alle; });
    knopf.setAttribute('aria-expanded', alle ? 'true' : 'false');
    knopf.textContent = alle ? 'Weniger anzeigen' : text;
  }
  zeige(false);
  knopf.hidden = false;
  knopf.addEventListener('click', function () { zeige(knopf.getAttribute('aria-expanded') !== 'true'); });
});

/* Formulare (Mitgliedschaft, Saisonkarte): aufklappen und als fertige E-Mail ans Mailprogramm übergeben */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('[data-formular-oeffnen]'), function (knopf) {
    var form = document.getElementById(knopf.getAttribute('aria-controls'));
    if (!form) return;
    form.hidden = true;
    knopf.addEventListener('click', function () {
      var auf = knopf.getAttribute('aria-expanded') !== 'true';
      knopf.setAttribute('aria-expanded', String(auf));
      form.hidden = !auf;
      if (auf) {
        var erstes = form.querySelector('input:not([type="radio"]), textarea');
        if (erstes) erstes.focus({ preventScroll: true });
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-formular]'), function (form) {
    var status = form.querySelector('[data-formular-status]');
    var karten = form.querySelector('[data-karten]');
    var summeFeld = form.querySelector('[data-summe]');
    form.noValidate = true;

    var summe = function () {
      if (!karten) return 0;
      var s = 0, n = 0;
      Array.prototype.forEach.call(karten.querySelectorAll('input[data-preis]'), function (f) {
        var a = Math.max(0, parseInt(f.value, 10) || 0);
        n += a; s += a * Number(f.getAttribute('data-preis'));
      });
      if (summeFeld) summeFeld.textContent = n + (n === 1 ? ' Karte, ' : ' Karten, ') + s + ' €';
      return n;
    };
    if (karten) { karten.addEventListener('input', summe); summe(); }

    form.addEventListener('input', function (e) {
      if (e.target.classList.contains('feld-fehler') && e.target.checkValidity()) {
        e.target.classList.remove('feld-fehler');
        e.target.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'formular__status';
      var fehler = Array.prototype.filter.call(form.elements, function (f) {
        var falsch = f.willValidate && !f.checkValidity();
        f.classList.toggle('feld-fehler', falsch && f.type !== 'checkbox' && f.type !== 'radio');
        if (falsch) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
        return falsch;
      });
      if (karten && summe() < 1) {
        status.textContent = 'Bitte gib mindestens eine Karte an.';
        status.classList.add('formular__status--fehler');
        karten.querySelector('input').focus();
        return;
      }
      if (fehler.length) {
        status.textContent = 'Bitte fülle die markierten Pflichtfelder aus' + (fehler.some(function (f) { return f.type === 'checkbox'; }) ? ' und bestätige das Einverständnis.' : '.');
        status.classList.add('formular__status--fehler');
        fehler[0].focus();
        return;
      }

      var daten = {}, zeilen = [];
      Array.prototype.forEach.call(form.elements, function (f) {
        if (!f.name || f.type === 'submit' || f.name.charAt(0) === '_') return;
        if ((f.type === 'radio' || f.type === 'checkbox') && !f.checked) return;
        if (f.value.trim() === '') return;
        var wert = f.value.trim();
        if (f.type === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(wert)) wert = wert.split('-').reverse().join('.');
        daten[f.name] = wert;
        zeilen.push(f.name + ': ' + wert);
      });
      if (summeFeld) { daten.Summe = summeFeld.textContent; zeilen.push('Summe: ' + summeFeld.textContent); }
      var an = form.getAttribute('data-an');
      var betreff = form.getAttribute('data-betreff');
      var falle = form.querySelector('[name="_honey"]');
      if (falle && falle.value) return; // Spam-Bot

      var knopfSenden = form.querySelector('[type="submit"]');
      var knopfText = knopfSenden.textContent;
      knopfSenden.disabled = true;
      knopfSenden.textContent = 'Wird gesendet …';
      status.textContent = '';

      daten._subject = betreff;
      daten._template = 'table';
      if (daten['E-Mail']) daten._replyto = daten['E-Mail'];

      fetch('https://formsubmit.co/ajax/' + an, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(daten)
      }).then(function (r) {
        return r.json().then(function (j) { if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'Fehler'); });
      }).then(function () {
        form.reset();
        summe();
        status.textContent = form.getAttribute('data-danke');
        status.classList.add('formular__status--ok');
        status.focus();
      }).catch(function () {
        // Kein Versand möglich (z. B. offline): Mailprogramm als Ausweg anbieten.
        status.innerHTML = '';
        status.appendChild(document.createTextNode('Das Senden hat nicht geklappt. Deine Angaben sind noch da, versuch es gleich noch einmal oder '));
        var a = document.createElement('a');
        a.href = 'mailto:' + an + '?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(zeilen.join('\n') + '\n');
        a.textContent = 'schick sie per E-Mail';
        status.appendChild(a);
        status.appendChild(document.createTextNode('.'));
        status.classList.add('formular__status--fehler');
      }).then(function () {
        knopfSenden.disabled = false;
        knopfSenden.textContent = knopfText;
      });
    });
  });
})();

/* Nächstes Spiel: vergangene Spieltage überspringen */
Array.prototype.forEach.call(document.querySelectorAll('[data-naechste]'), function (box) {
  var gefunden = false;
  Array.prototype.forEach.call(box.children, function (karte) {
    var kommt = !gefunden && new Date(karte.getAttribute('data-tag') + 'T23:59:59') >= new Date();
    karte.hidden = !kommt;
    gefunden = gefunden || kommt;
  });
});

/* Countdown bis zum nächsten Spiel */
Array.prototype.forEach.call(document.querySelectorAll('[data-spieluhr]'), function (uhr) {
  var ziel = new Date(uhr.getAttribute('data-spieluhr'));
  var teil = function (n) { return uhr.querySelector('[data-' + n + ']'); };
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var takt;
  var zeige = function () {
    var s = Math.floor((ziel - new Date()) / 1000);
    if (s <= 0) {
      clearInterval(takt);
      uhr.hidden = false;
      uhr.querySelector('.anstoss__bis').textContent = 'Heute ist Spieltag';
      uhr.querySelector('.anstoss__zahlen').hidden = true;
      return;
    }
    var tage = Math.floor(s / 86400);
    teil('tage').textContent = tage;
    teil('tage-wort').textContent = tage === 1 ? 'Tag' : 'Tage';
    teil('stunden').textContent = zwei(Math.floor(s / 3600) % 24);
    teil('minuten').textContent = zwei(Math.floor(s / 60) % 60);
    teil('sekunden').textContent = zwei(s % 60);
    uhr.hidden = false;
  };
  takt = setInterval(zeige, 1000);
  zeige();
});

/* Spielegrafik: Maus über einem Spiel markiert es im Zeitstreifen und in der Tabelle uns und den Gegner.
   Maus über dem Gegnernamen markiert beide Spiele gegen ihn. */
Array.prototype.forEach.call(document.querySelectorAll('.saison'), function (saison) {
  var rahmen = saison.closest('.spiele-tabelle') || document;
  var tabelle = rahmen.querySelector('.tabelle');
  var waehle = function (tage) {
    var gegner = [];
    saison.classList.toggle('waehlt', tage.length > 0);
    Array.prototype.forEach.call(saison.querySelectorAll('.saison__streifen i'), function (i) {
      var an = tage.indexOf(i.getAttribute('data-spiel')) > -1;
      i.classList.toggle('an', an);
      if (an) gegner.push(i.getAttribute('data-gegner'));
    });
    if (!tabelle) return;
    tabelle.classList.toggle('waehlt', tage.length > 0);
    Array.prototype.forEach.call(tabelle.querySelectorAll('tbody tr'), function (tr) {
      tr.classList.toggle('an', gegner.indexOf(tr.getAttribute('data-verein')) > -1);
    });
  };
  saison.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (e.target.classList.contains('saison__streifen')) return; // Lücke zwischen zwei Strichen
    var feld = e.target.closest('i[data-spiel], tbody td, tbody th');
    if (!feld) { waehle([]); return; }
    var spiele = feld.hasAttribute('data-spiel') ? [feld]
      : Array.prototype.slice.call((feld.tagName === 'TH' ? feld.parentNode : feld).querySelectorAll('[data-spiel]'));
    waehle(spiele.map(function (s) { return s.getAttribute('data-spiel'); }));
  });
  saison.addEventListener('pointerleave', function () { waehle([]); });
});

/* Kalender: Monate blättern, Spieltage zeigen das Spiel bei Maus, Tippen oder Tastatur */
Array.prototype.forEach.call(document.querySelectorAll('[data-kalender]'), function (kal) {
  var WIR = 'SC Real Wien';
  var MONATE = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var spiele = {};
  JSON.parse(kal.querySelector('script').textContent).forEach(function (g) { (spiele[g.datum] = spiele[g.datum] || []).push(g); });
  var feld = kal.querySelector('[data-tage-feld]');
  var info = kal.querySelector('[data-info]');
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var alsText = function (d) { return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()); };
  var heute = alsText(new Date());
  var offen = function (g) { return g.tore_heim === null || g.tore_heim === undefined; };

  // Start beim Monat des nächsten Spiels, sonst beim aktuellen Monat.
  var naechstes = Object.keys(spiele).sort().filter(function (t) { return t >= heute && spiele[t].some(offen); })[0] || heute;
  var zeigt = new Date(Number(naechstes.slice(0, 4)), Number(naechstes.slice(5, 7)) - 1, 1);

  var zeilen = function (tag) {
    var d = new Date(tag + 'T12:00:00');
    var aus = [['span', TAGE[d.getDay()] + ', ' + d.getDate() + '. ' + MONATE[d.getMonth()]]];
    spiele[tag].forEach(function (g) {
      aus.push(['strong', g.turnier || (g.heim + ' – ' + g.gast)]);
      var teile = [g.turnier ? g.bewerb : (g.heim === WIR ? 'Heimspiel' : 'Auswärts') + (g.bewerb ? ', ' + g.bewerb : '')];
      teile.push(offen(g) ? (g.zeit ? g.zeit + ' Uhr' : 'Uhrzeit folgt') : 'Endstand ' + g.tore_heim + ':' + g.tore_gast);
      aus.push(['span', teile.join(', ')]);
    });
    return aus;
  };
  var zeigeInfo = function (knopf) {
    info.textContent = '';
    zeilen(knopf.getAttribute('data-tag')).forEach(function (z) {
      var el = document.createElement(z[0]); el.textContent = z[1]; info.appendChild(el);
    });
    info.hidden = false;
    var k = knopf.getBoundingClientRect(), r = kal.getBoundingClientRect();
    var links = k.left - r.left + k.width / 2 - info.offsetWidth / 2;
    info.style.left = Math.max(0, Math.min(links, r.width - info.offsetWidth)) + 'px';
    info.style.top = (k.top - r.top - info.offsetHeight - 8) + 'px';
  };
  var zu = function () { info.hidden = true; };

  var zeichne = function () {
    zu();
    kal.querySelector('[data-monatsname]').textContent = MONATE[zeigt.getMonth()];
    kal.querySelector('[data-jahr]').textContent = zeigt.getFullYear();
    feld.textContent = '';
    var leer = (zeigt.getDay() + 6) % 7; // Woche beginnt am Montag
    var anzahl = new Date(zeigt.getFullYear(), zeigt.getMonth() + 1, 0).getDate();
    for (var i = 0; i < 42; i++) { // immer sechs Wochen, damit beim Blättern nichts springt
      var n = i - leer + 1, el;
      if (n < 1 || n > anzahl) { feld.appendChild(document.createElement('span')); continue; }
      var tag = zeigt.getFullYear() + '-' + zwei(zeigt.getMonth() + 1) + '-' + zwei(n);
      if (spiele[tag]) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'spieltag-feld' + (spiele[tag].some(offen) ? ' spieltag-feld--offen' : '') +
          (spiele[tag][0].heim && spiele[tag][0].heim !== WIR ? ' spieltag-feld--auswaerts' : '');
        el.setAttribute('data-tag', tag);
        el.setAttribute('aria-label', zeilen(tag).map(function (z) { return z[1]; }).join(', '));
      } else {
        el = document.createElement('span');
      }
      el.textContent = n;
      if (tag === heute) el.classList.add('heute');
      feld.appendChild(el);
    }
  };

  kal.addEventListener('click', function (e) {
    var schritt = e.target.closest('[data-monat]');
    if (schritt) { zeigt.setMonth(zeigt.getMonth() + Number(schritt.getAttribute('data-monat'))); zeichne(); return; }
    var tag = e.target.closest('[data-tag]');
    if (tag) zeigeInfo(tag); else klappe(false); // Klick auf den Kalender selbst blendet ihn aus
  });
  feld.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var tag = e.target.closest('[data-tag]');
    if (tag) zeigeInfo(tag); else zu();
  });
  feld.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') zu(); });
  feld.addEventListener('focusin', function (e) { if (e.target.hasAttribute('data-tag')) zeigeInfo(e.target); });
  feld.addEventListener('focusout', zu);
  zeichne();

  // Ausblenden und wieder einblenden. Breite Fenster starten offen.
  var halter = kal.closest('[data-kalender-halter]');
  var knopf = halter.querySelector('.kalender-knopf');
  var breit = window.matchMedia('(min-width: 1180px)');
  function klappe(auf) {
    var fokus = halter.contains(document.activeElement);
    halter.classList.toggle('offen', auf);
    knopf.setAttribute('aria-expanded', String(auf));
    zu();
    if (fokus) (auf ? kal.querySelector('[data-kalender-zu]') : knopf).focus({ preventScroll: true });
  }
  knopf.addEventListener('click', function (e) { e.stopPropagation(); klappe(true); });
  // Am Handy schließt auch ein Tippen daneben.
  document.addEventListener('click', function (e) {
    if (!breit.matches && e.target.isConnected && !halter.contains(e.target)) klappe(false);
  });
  halter.addEventListener('keydown', function (e) { if (e.key === 'Escape') klappe(false); });
  halter.hidden = false;
  klappe(breit.matches);
});
