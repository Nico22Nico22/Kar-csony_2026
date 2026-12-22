/* ==========================================================================
   BOGIM ADVENTI NAPTÁRA – működés
   A tartalmat NE itt írd át, hanem a tartalom.js fájlban.
   ========================================================================== */
(() => {
  'use strict';

  const A = window.ADVENT;
  const W = window.WRAPPED || null;
  const $ = (s, el = document) => el.querySelector(s);

  /* ------------------------------------------------------------------------
     Elrendezés: az ajtók sorrendje a rácsban és a nagyobb ajtók
     ------------------------------------------------------------------------ */
  const SORREND = [7, 15, 3, 22, 11, 1, 18, 9, 24, 5, 13, 20, 2, 16, 8, 12, 6, 19, 23, 10, 4, 21, 14, 17];
  const MERET = { 24: 'nagy', 6: 'szeles', 21: 'szeles', 13: 'szeles', 3: 'szeles', 12: 'magas' };
  const HONAPOK = ['jan', 'feb', 'márc', 'ápr', 'máj', 'jún', 'júl', 'aug', 'szept', 'okt', 'nov', 'dec'];

  /* ------------------------------------------------------------------------
     Tárolás (melyik ajtó volt már nyitva, beváltott kuponok, pipák)
     ------------------------------------------------------------------------ */
  const tar = {
    get(k, alap) {
      try {
        const v = localStorage.getItem('advent2026:' + k);
        return v === null ? alap : JSON.parse(v);
      } catch (e) { return alap; }
    },
    set(k, v) {
      try { localStorage.setItem('advent2026:' + k, JSON.stringify(v)); } catch (e) { /* privát mód */ }
    },
    torol() {
      try {
        Object.keys(localStorage).filter(k => k.startsWith('advent2026:')).forEach(k => localStorage.removeItem(k));
      } catch (e) { /* nincs mit tenni */ }
    }
  };

  /* ------------------------------------------------------------------------
     Idő és előnézet
     ?nico=KULCS              -> minden ajtó nyitva
     ?nico=KULCS&datum=2026-12-07 -> úgy viselkedik, mintha aznap lenne
     ------------------------------------------------------------------------ */
  const param = new URLSearchParams(location.search);
  const elonezet = !!A.elonezetKulcs && param.get('nico') === A.elonezetKulcs;
  const szimulaltNap = elonezet && param.get('datum') ? new Date(param.get('datum') + 'T12:00:00') : null;
  const mindenNyitva = elonezet && !szimulaltNap;

  function most() {
    return szimulaltNap && !isNaN(szimulaltNap) ? szimulaltNap : new Date();
  }
  function nyitasIdeje(nap) {
    return new Date(A.ev, 11, nap, A.nyitasOra || 0, 0, 0);
  }
  function nyithato(nap) {
    return mindenNyitva || most() >= nyitasIdeje(nap);
  }
  function ajtoAdat(nap) {
    return A.ajtok.find(a => a.nap === nap);
  }
  function nevelo(n) {
    return n === 1 || n === 5 ? 'az' : 'a';
  }
  function szam(n) {
    return Number(n).toLocaleString('hu-HU');
  }

  /* ------------------------------------------------------------------------
     Kis segédek: toast, elem-készítő
     ------------------------------------------------------------------------ */
  let toastIdo;
  function toast(szoveg) {
    const t = $('#toast');
    t.textContent = szoveg;
    t.classList.add('lathato');
    clearTimeout(toastIdo);
    toastIdo = setTimeout(() => t.classList.remove('lathato'), 3200);
  }

  function elem(tag, osztaly, html) {
    const e = document.createElement(tag);
    if (osztaly) e.className = osztaly;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function bekezdesek(lista) {
    return (lista || []).map(p => `<p>${p}</p>`).join('');
  }

  function veletlen(lista, kiveve) {
    if (lista.length < 2) return 0;
    let i;
    do { i = Math.floor(Math.random() * lista.length); } while (i === kiveve);
    return i;
  }

  /* ------------------------------------------------------------------------
     Háttérzene
     ------------------------------------------------------------------------ */
  const zene = $('#hatterzene');
  const zeneGomb = $('#zeneGomb');
  zene.volume = 0.45;

  function zeneAllapot() {
    zeneGomb.setAttribute('aria-pressed', String(!zene.paused));
  }
  zeneGomb.addEventListener('click', () => {
    if (zene.paused) zene.play().catch(() => toast('A zenét most nem sikerült elindítani. 🙈'));
    else zene.pause();
  });
  zene.addEventListener('play', zeneAllapot);
  zene.addEventListener('pause', zeneAllapot);

  /* ------------------------------------------------------------------------
     Fejléc, fényfüzér, előnézet sáv
     ------------------------------------------------------------------------ */
  function fejlecBeallit() {
    $('#focim').textContent = A.focim;
    $('#alcim').textContent = A.alcim;
    $('#lablecAlairas').textContent = A.alairas;
    document.title = A.focim + ' 🎄';

    const szinek = ['#ffd56b', '#ff6b7f', '#7fe0a8', '#8fb8ff', '#ff9fd6'];
    const fuzer = $('#fenyfuzer');
    const db = window.innerWidth < 600 ? 14 : 26;
    for (let i = 0; i < db; i++) {
      const li = document.createElement('li');
      li.style.setProperty('--szin', szinek[i % szinek.length]);
      li.style.setProperty('--kesleltetes', (Math.random() * 2.4).toFixed(2) + 's');
      fuzer.appendChild(li);
    }

    if (elonezet) {
      $('#elonezetSav').hidden = false;
      $('#torlesGomb').addEventListener('click', () => {
        tar.torol();
        location.reload();
      });
    }
  }

  function hatraVan(cel) {
    let mp = Math.max(0, Math.floor((cel - most()) / 1000));
    const nap = Math.floor(mp / 86400); mp -= nap * 86400;
    const ora = Math.floor(mp / 3600);  mp -= ora * 3600;
    const perc = Math.floor(mp / 60);   mp -= perc * 60;
    const k = n => String(n).padStart(2, '0');
    return (nap ? nap + ' nap ' : '') + `${k(ora)}:${k(perc)}:${k(mp)}`;
  }

  function allapotFrissit() {
    const most_ = most();
    const elso = nyitasIdeje(1);
    const utolso = nyitasIdeje(24);
    const doboz = $('#allapot');

    if (mindenNyitva) {
      doboz.innerHTML = '<span>Előnézet: <strong>minden ajtó nyitva</strong></span>';
      return;
    }
    if (most_ < elso) {
      doboz.innerHTML = `<span>Az első ajtó ennyi idő múlva nyílik:</span><span class="visszaszamlalo">${hatraVan(elso)}</span>`;
      return;
    }
    if (most_ >= utolso && most_ < nyitasIdeje(25)) {
      doboz.innerHTML = '<span>Ma <strong>szenteste</strong> van. Az utolsó ajtó vár rád. 🎄</span>';
      return;
    }
    if (most_ >= utolso) {
      doboz.innerHTML = '<span><strong>Minden ajtó nyitva.</strong> Boldog karácsonyt! 🎄</span>';
      return;
    }
    const ma = Math.min(24, most_.getDate());
    const kovetkezo = nyitasIdeje(ma + 1);
    doboz.innerHTML =
      `<span>Ma ${nevelo(ma)} <strong>${ma}.</strong> ajtó vár rád</span>` +
      `<span>A következő ennyi múlva nyílik: <span class="visszaszamlalo">${hatraVan(kovetkezo)}</span></span>`;
  }

  /* ------------------------------------------------------------------------
     Ajtók
     ------------------------------------------------------------------------ */
  const megnyitott = new Set(tar.get('megnyitott', []));

  function naptarEpit() {
    const naptar = $('#naptar');
    naptar.innerHTML = '';
    SORREND.forEach((nap, i) => {
      const adat = ajtoAdat(nap);
      if (!adat) return;
      const gomb = elem('button', `ajto szin-${i % 5} ${MERET[nap] || ''}`);
      gomb.type = 'button';
      gomb.dataset.nap = nap;
      gomb.innerHTML =
        `<span class="ajto-belso"><span class="ajto-emoji">${adat.emoji || '🎁'}</span></span>` +
        `<span class="ajto-lap">` +
          `<span class="ajto-szam">${nap}</span>` +
          (MERET[nap] ? `<span class="ajto-felirat">${nap === 24 ? 'Szenteste' : nap === 6 ? 'Mikulás' : nap === 21 ? 'a leghosszabb éj' : ''}</span>` : '') +
          `<span class="ajto-lakat" aria-hidden="true"></span>` +
        `</span>`;
      gomb.addEventListener('click', () => ajtoKattintas(nap, gomb));
      naptar.appendChild(gomb);
    });
    ajtokFrissit();
  }

  function ajtokFrissit() {
    const maiNap = most().getMonth() === 11 && most().getFullYear() === A.ev ? most().getDate() : 0;
    document.querySelectorAll('.ajto').forEach(g => {
      const nap = Number(g.dataset.nap);
      const nyitva = nyithato(nap);
      g.classList.toggle('zarva', !nyitva);
      g.classList.toggle('nyitott', megnyitott.has(nap));
      g.classList.toggle('ma', !mindenNyitva && nap === maiNap && !megnyitott.has(nap));
      $('.ajto-lakat', g).textContent = nyitva ? '' : '🔒';
      g.setAttribute('aria-label', `December ${nap}. ${nyitva ? (megnyitott.has(nap) ? 'kinyitva' : 'kinyitható') : 'még zárva'}`);
    });
  }

  const TURELEM = [
    'Ez még {n} nap múlva nyílik. Türelem, Kicsim. 😌',
    'Nem ér előre kukucskálni! Még {n} nap. 🙈',
    'Ügyes próbálkozás. Még {n} nap. 😏',
    'Ez az ajtó még alszik. Gyere vissza {n} nap múlva. 💤'
  ];
  let turelemUtolso = -1;

  function ajtoKattintas(nap, gomb) {
    if (!nyithato(nap)) {
      const nap_ = Math.ceil((nyitasIdeje(nap) - most()) / 86400000);
      turelemUtolso = veletlen(TURELEM, turelemUtolso);
      toast(TURELEM[turelemUtolso].replace('{n}', nap_));
      gomb.classList.remove('razkodik');
      void gomb.offsetWidth;
      gomb.classList.add('razkodik');
      return;
    }
    if (!megnyitott.has(nap)) {
      megnyitott.add(nap);
      tar.set('megnyitott', [...megnyitott]);
      ajtokFrissit();
      setTimeout(() => modalNyit(nap), 750);
    } else {
      modalNyit(nap);
    }
  }

  /* ------------------------------------------------------------------------
     Felugró ablak
     ------------------------------------------------------------------------ */
  const hatter = $('#modalHatter');
  const modal = $('.modal', hatter);
  let aktualis = 0;
  let utolsoFokusz = null;
  let takaritas = [];

  function modalNyit(nap) {
    const adat = ajtoAdat(nap);
    if (!adat) return;
    takaritasFuttat();
    aktualis = nap;

    $('#modalDatum').textContent = `December ${nap}.`;
    $('#modalCim').textContent = adat.cim;
    const doboz = $('#modalTartalom');
    doboz.innerHTML = '';
    const renderelo = RENDERELOK[adat.tipus] || RENDERELOK.level;
    doboz.appendChild(renderelo(adat));

    $('#elozoGomb').disabled = !(nap > 1 && nyithato(nap - 1));
    $('#kovetkezoGomb').disabled = !(nap < 24 && nyithato(nap + 1));

    if (hatter.hidden) {
      utolsoFokusz = document.activeElement;
      hatter.hidden = false;
      document.body.classList.add('zarolt');
      requestAnimationFrame(() => hatter.classList.add('lathato'));
    }
    modal.scrollTop = 0;
    modal.focus({ preventScroll: true });
  }

  function modalZar() {
    takaritasFuttat();
    hatter.classList.remove('lathato');
    document.body.classList.remove('zarolt');
    setTimeout(() => {
      hatter.hidden = true;
      $('#modalTartalom').innerHTML = '';
    }, 300);
    if (utolsoFokusz) utolsoFokusz.focus({ preventScroll: true });
  }

  function takaritasFuttat() {
    takaritas.forEach(fn => fn());
    takaritas = [];
  }

  function lapoz(irany) {
    const cel = aktualis + irany;
    if (cel < 1 || cel > 24 || !nyithato(cel)) return;
    if (!megnyitott.has(cel)) {
      megnyitott.add(cel);
      tar.set('megnyitott', [...megnyitott]);
      ajtokFrissit();
    }
    modalNyit(cel);
  }

  $('#modalBezar').addEventListener('click', modalZar);
  $('#elozoGomb').addEventListener('click', () => lapoz(-1));
  $('#kovetkezoGomb').addEventListener('click', () => lapoz(1));
  hatter.addEventListener('click', e => { if (e.target === hatter) modalZar(); });
  document.addEventListener('keydown', e => {
    if (hatter.hidden) return;
    if (e.key === 'Escape') modalZar();
    if (e.key === 'ArrowLeft' && !e.target.closest('input')) lapoz(-1);
    if (e.key === 'ArrowRight' && !e.target.closest('input')) lapoz(1);
  });

  /* ------------------------------------------------------------------------
     Média: hang, videó, kép, Google Drive, YouTube.
     Ha a fájl nem létezik, egyszerűen eltűnik, és csak a szöveg marad.
     ------------------------------------------------------------------------ */
  function mediaEpit(m, hely) {
    if (!m) return null;
    const fig = elem('figure', 'media' + (hely === 'utana' ? ' utana' : ''));
    let fo;

    if (m.tipus === 'audio') {
      fo = elem('audio');
      fo.controls = true;
      fo.preload = 'metadata';
      fo.src = m.src;
    } else if (m.tipus === 'video') {
      fo = elem('video');
      fo.controls = true;
      fo.playsInline = true;
      fo.preload = 'metadata';
      if (m.poszter) fo.poster = m.poszter;
      fo.src = m.src;
    } else if (m.tipus === 'kep') {
      fo = elem('img');
      fo.alt = m.felirat || '';
      fo.loading = 'lazy';
      fo.src = m.src;
    } else if (m.tipus === 'drive' || m.tipus === 'youtube') {
      if (!m.id) return null;
      const keret = elem('div', 'keret-16-9');
      const ifr = elem('iframe');
      ifr.src = m.tipus === 'drive'
        ? `https://drive.google.com/file/d/${m.id}/preview`
        : `https://www.youtube-nocookie.com/embed/${m.id}`;
      ifr.allow = 'autoplay; fullscreen';
      ifr.allowFullscreen = true;
      ifr.loading = 'lazy';
      keret.appendChild(ifr);
      fig.appendChild(keret);
    } else {
      return null;
    }

    if (fo) {
      if (!m.src) return null;
      fo.addEventListener('error', () => fig.remove());
      fo.addEventListener('play', () => zene.pause());
      fig.appendChild(fo);
      takaritas.push(() => { if (fo.pause) fo.pause(); });
    }
    if (m.felirat) fig.appendChild(elem('figcaption', '', m.felirat));
    return fig;
  }

  function alairasHtml(adat) {
    return adat.alairasNelkul ? '' : `<p class="alairas">${adat.alairas || A.alairas}</p>`;
  }

  function bevezetoHtml(adat) {
    return adat.bevezeto ? `<div class="bevezeto">${bekezdesek(adat.bevezeto)}</div>` : '';
  }

  /* ------------------------------------------------------------------------
     A tartalomtípusok
     ------------------------------------------------------------------------ */
  const RENDERELOK = {

    /* Levél (opcionális hanggal / videóval / képpel) */
    level(adat, extraOsztaly = '') {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat);
      const elotte = adat.mediaHelye !== 'utana';
      const m = mediaEpit(adat.media, elotte ? 'elotte' : 'utana');
      if (m && elotte) wrap.appendChild(m);
      wrap.appendChild(elem('article', 'papir ' + extraOsztaly, bekezdesek(adat.szoveg) + alairasHtml(adat)));
      if (m && !elotte) wrap.appendChild(m);
      return wrap;
    },

    /* Hosszabb álom-történet, iniciáléval */
    tortenet(adat) {
      return RENDERELOK.level(adat, 'tortenet');
    },

    /* Beváltható kupon */
    kupon(adat) {
      const kulcs = 'kupon-' + adat.nap;
      const wrap = elem('div');
      wrap.innerHTML =
        bevezetoHtml(adat) +
        `<div class="kupon">
           <div class="kupon-fej">Kupon · Nº ${adat.nap}</div>
           <div class="kupon-cim">${adat.kupon}</div>
           <div class="kupon-apro">${adat.apro || ''}</div>
           <div class="kupon-lab">Kiállította: ${A.alairas} · Lejárat: soha</div>
           <div class="pecset">BEVÁLTVA</div>
         </div>
         <div class="kozepen"><button type="button" class="gomb">Beváltom 🎟️</button></div>
         <p class="kupon-uzenet"></p>`;
      const kupon = $('.kupon', wrap);
      const gomb = $('.gomb', wrap);
      const uzenet = $('.kupon-uzenet', wrap);
      const beallit = () => {
        kupon.classList.add('bevaltva');
        gomb.textContent = 'Beváltva ✓';
        gomb.classList.add('halk');
        uzenet.textContent = A.kuponBevaltas;
      };
      if (tar.get(kulcs, false)) beallit();
      gomb.addEventListener('click', () => {
        if (tar.get(kulcs, false)) return;
        tar.set(kulcs, true);
        beallit();
        konfetti(60);
      });
      return wrap;
    },

    /* Kvíz */
    kviz(adat) {
      const wrap = elem('div');
      let lepes = 0;
      let pont = 0;

      const rajzol = () => {
        if (lepes >= adat.kerdesek.length) {
          wrap.innerHTML =
            `<div class="kviz-eredmeny">
               <p class="kviz-lepes">Eredmény</p>
               <p class="nagy-szam">${pont}/${adat.kerdesek.length}</p>
               <article class="papir" style="margin-top:16px">${bekezdesek(adat.vege)}${alairasHtml(adat)}</article>
               <div class="kozepen"><button type="button" class="gomb halk">Újra</button></div>
             </div>`;
          $('.gomb', wrap).addEventListener('click', () => { lepes = 0; pont = 0; rajzol(); });
          konfetti(80);
          return;
        }
        const k = adat.kerdesek[lepes];
        wrap.innerHTML =
          (lepes === 0 ? bevezetoHtml(adat) : '') +
          `<p class="kviz-lepes">${lepes + 1}. kérdés / ${adat.kerdesek.length}</p>
           <p class="kviz-kerdes">${k.kerdes}</p>
           <div class="kviz-valaszok">${k.valaszok.map((v, i) =>
             `<button type="button" class="kviz-valasz" data-i="${i}">${v}</button>`).join('')}</div>
           <p class="kviz-reakcio"></p>
           <div class="kozepen"><button type="button" class="gomb" hidden>Tovább ›</button></div>`;
        const tovabb = $('.gomb', wrap);
        wrap.querySelectorAll('.kviz-valasz').forEach(g => g.addEventListener('click', () => {
          const i = Number(g.dataset.i);
          const jo = k.jo === undefined || k.jo === null || k.jo === i;
          if (jo) pont++;
          wrap.querySelectorAll('.kviz-valasz').forEach(x => { x.disabled = true; });
          g.classList.add('valasztott');
          if (k.jo !== undefined && k.jo !== null) wrap.querySelectorAll('.kviz-valasz')[k.jo].classList.add('jo');
          $('.kviz-reakcio', wrap).textContent = (k.reakciok && k.reakciok[i]) || (jo ? 'Így van! 🤍' : 'Hmm, nem egészen. 😌');
          tovabb.hidden = false;
          tovabb.textContent = lepes === adat.kerdesek.length - 1 ? 'Eredmény ›' : 'Tovább ›';
        }));
        tovabb.addEventListener('click', () => { lepes++; rajzol(); });
      };
      rajzol();
      return wrap;
    },

    /* Egyenként kibontható lista (Mikulás-csomag) */
    lista(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<ul class="kibonto"></ul>
         <div class="kozepen"><button type="button" class="gomb">Kibontom a következőt 🎁</button></div>`;
      const ul = $('.kibonto', wrap);
      const gomb = $('.gomb', wrap);
      let i = 0;
      gomb.addEventListener('click', () => {
        const t = adat.elemek[i++];
        ul.appendChild(elem('li', '', `<span class="li-emoji">${t.emoji}</span><span>${t.szoveg}</span>`));
        if (i >= adat.elemek.length) {
          gomb.hidden = true;
          if (adat.vege) wrap.appendChild(elem('article', 'papir', bekezdesek(adat.vege) + alairasHtml(adat))).style.marginTop = '20px';
          konfetti(70);
        } else {
          gomb.textContent = i === adat.elemek.length - 1 ? 'És az utolsó… 🎁' : 'Kibontom a következőt 🎁';
        }
        ul.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
      return wrap;
    },

    /* Memóriajáték */
    memoria(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) + '<div class="memoria"></div><p class="memoria-info"></p>';
      const racs = $('.memoria', wrap);
      const info = $('.memoria-info', wrap);

      const uj = () => {
        const lapok = [...adat.parok, ...adat.parok]
          .map(v => ({ v, r: Math.random() }))
          .sort((a, b) => a.r - b.r)
          .map(x => x.v);
        let elso = null, zar = false, lepes = 0, talalt = 0;
        racs.innerHTML = '';
        info.textContent = 'Lépések: 0';
        lapok.forEach(v => {
          const g = elem('button', 'memoria-lap', `<span class="hata">✦</span><span class="eleje">${v}</span>`);
          g.type = 'button';
          g.setAttribute('aria-label', 'Kártya');
          g.addEventListener('click', () => {
            if (zar || g.classList.contains('fel')) return;
            g.classList.add('fel');
            if (!elso) { elso = g; return; }
            lepes++;
            info.textContent = 'Lépések: ' + lepes;
            if ($('.eleje', elso).textContent === v) {
              elso.classList.add('megvan');
              g.classList.add('megvan');
              elso = null;
              talalt++;
              if (talalt === adat.parok.length) {
                setTimeout(() => {
                  info.innerHTML = '';
                  const vege = elem('article', 'papir', `<p><strong>${lepes} lépésből megvolt! 🎉</strong></p>` + bekezdesek(adat.nyeremeny) + alairasHtml(adat));
                  vege.style.marginTop = '20px';
                  info.after(vege);
                  const ujra = elem('div', 'kozepen', '<button type="button" class="gomb halk">Még egy kör</button>');
                  vege.after(ujra);
                  $('.gomb', ujra).addEventListener('click', () => { vege.remove(); ujra.remove(); uj(); });
                  konfetti(100);
                }, 500);
              }
            } else {
              zar = true;
              const a = elso;
              elso = null;
              setTimeout(() => { a.classList.remove('fel'); g.classList.remove('fel'); zar = false; }, 850);
            }
          });
          racs.appendChild(g);
        });
      };
      uj();
      return wrap;
    },

    /* Élő számláló a kapcsolat kezdete óta */
    szamlalo(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<div class="szamlalo">
           <div><b data-k="ev">0</b><small>év</small></div>
           <div><b data-k="ho">0</b><small>hónap</small></div>
           <div><b data-k="nap">0</b><small>nap</small></div>
           <div><b data-k="ora">0</b><small>óra</small></div>
           <div><b data-k="perc">0</b><small>perc</small></div>
           <div><b data-k="mp">0</b><small>másodperc</small></div>
         </div>
         <p class="szamlalo-ossz"></p>
         <article class="papir">${bekezdesek(adat.szoveg)}${alairasHtml(adat)}</article>`;
      const [ev, ho, nap] = A.kapcsolatKezdete.split('-').map(Number);
      const kezdet = new Date(ev, ho - 1, nap, 0, 0, 0);

      const frissit = () => {
        const n = new Date();
        let e = n.getFullYear() - kezdet.getFullYear();
        let h = n.getMonth() - kezdet.getMonth();
        let d = n.getDate() - kezdet.getDate();
        if (d < 0) { h--; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); }
        if (h < 0) { e--; h += 12; }
        const ertek = { ev: e, ho: h, nap: d, ora: n.getHours(), perc: n.getMinutes(), mp: n.getSeconds() };
        wrap.querySelectorAll('[data-k]').forEach(b => { b.textContent = ertek[b.dataset.k]; });
        const osszNap = Math.floor((n - kezdet) / 86400000);
        $('.szamlalo-ossz', wrap).innerHTML =
          `Ez összesen <strong>${szam(osszNap)}</strong> nap, vagyis <strong>${szam(osszNap * 24 + n.getHours())}</strong> óra.`;
      };
      frissit();
      const id = setInterval(frissit, 1000);
      takaritas.push(() => clearInterval(id));
      return wrap;
    },

    /* Kipipálható bakancslista */
    bakancslista(adat) {
      const kulcs = 'bakancs-' + adat.nap;
      const pipak = new Set(tar.get(kulcs, []));
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<ul class="bakancs">${adat.elemek.map((t, i) =>
          `<li><label><input type="checkbox" data-i="${i}" ${pipak.has(i) ? 'checked' : ''}><span>${t}</span></label></li>`).join('')}</ul>` +
        (adat.vege ? `<article class="papir" style="margin-top:20px">${bekezdesek(adat.vege)}${alairasHtml(adat)}</article>` : '');
      wrap.querySelectorAll('input').forEach(inp => inp.addEventListener('change', () => {
        const i = Number(inp.dataset.i);
        if (inp.checked) { pipak.add(i); konfetti(40); } else pipak.delete(i);
        tar.set(kulcs, [...pipak]);
      }));
      return wrap;
    },

    /* Véletlen üzenet gombnyomásra */
    veletlen(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<div class="veletlen-doboz">${adat.kezdo || '☁️'}</div>
         <div class="kozepen"><button type="button" class="gomb">${adat.gomb || 'Kérek egyet'}</button></div>`;
      const doboz = $('.veletlen-doboz', wrap);
      let utolso = -1;
      $('.gomb', wrap).addEventListener('click', () => {
        utolso = veletlen(adat.uzenetek, utolso);
        doboz.textContent = adat.uzenetek[utolso];
        doboz.classList.remove('uj');
        void doboz.offsetWidth;
        doboz.classList.add('uj');
      });
      return wrap;
    },

    /* Megfordítható képeslap */
    kepeslap(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<div class="kepeslap" role="button" tabindex="0" aria-label="Képeslap, koppints a megfordításhoz">
           <div class="kepeslap-eleje">
             <span class="kepeslap-cim">${adat.elolap}</span>
             <span class="kepeslap-datum">${adat.datum || ''}</span>
           </div>
           <div class="kepeslap-hata">
             <div class="kepeslap-szoveg">${bekezdesek(adat.hatlap)}</div>
             <div class="kepeslap-cimzett">${(adat.cimzett || []).map(s => `<span>${s}</span>`).join('')}</div>
             <div class="belyeg">${adat.belyeg || '🌅'}</div>
           </div>
         </div>
         <p class="kepeslap-tipp">Koppints a lapra, hogy megfordítsd ↻</p>`;
      const lap = $('.kepeslap', wrap);
      lap.addEventListener('click', () => lap.classList.toggle('fordit'));
      lap.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lap.classList.toggle('fordit'); }
      });
      return wrap;
    },

    /* Csillagos ég, rejtett üzenetekkel */
    csillagok(adat) {
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<div class="egbolt"></div>
         <p class="egbolt-uzenet">&nbsp;</p>
         <p class="egbolt-szamlalo"></p>`;
      const eg = $('.egbolt', wrap);
      const uzenet = $('.egbolt-uzenet', wrap);
      const szamlalo = $('.egbolt-szamlalo', wrap);

      // mindig ugyanoda kerüljenek a csillagok
      let mag = 2026;
      const rnd = () => { mag = (mag * 9301 + 49297) % 233280; return mag / 233280; };
      for (let i = 0; i < 70; i++) {
        const s = elem('span', 'apro-csillag');
        s.style.left = (rnd() * 100) + '%';
        s.style.top = (rnd() * 100) + '%';
        s.style.opacity = (0.3 + rnd() * 0.7).toFixed(2);
        s.style.animationDelay = (rnd() * 3).toFixed(2) + 's';
        eg.appendChild(s);
      }
      const talalt = new Set();
      const frissit = () => {
        szamlalo.textContent = `${talalt.size} / ${adat.uzenetek.length} csillag`;
      };
      adat.uzenetek.forEach((u, i) => {
        const c = elem('button', 'csillag', '✦');
        c.type = 'button';
        c.setAttribute('aria-label', `${i + 1}. csillag`);
        c.style.left = (8 + rnd() * 84) + '%';
        c.style.top = (10 + rnd() * 78) + '%';
        c.style.animationDelay = (rnd() * 2.6).toFixed(2) + 's';
        c.addEventListener('click', () => {
          talalt.add(i);
          c.classList.add('megtalalt');
          uzenet.textContent = u;
          frissit();
          if (talalt.size === adat.uzenetek.length && adat.vege) {
            setTimeout(() => { uzenet.textContent = adat.vege; konfetti(90); }, 2600);
          }
        });
        eg.appendChild(c);
      });
      frissit();
      return wrap;
    },

    /* A mi évünk számokban (wrapped-adat.js) */
    wrapped(adat) {
      if (!W) return RENDERELOK.level({ ...adat, szoveg: adat.tartalek, bevezeto: null });
      const diak = wrappedDiak(adat);
      const wrap = elem('div');
      wrap.innerHTML = bevezetoHtml(adat) +
        `<div class="wrapped" role="button" tabindex="0" aria-label="Következő dia">
           <div class="wrapped-csikok">${diak.map(() => '<i></i>').join('')}</div>
           <div class="wrapped-hely"></div>
         </div>
         <p class="wrapped-tipp">Koppints jobbra a következőhöz, balra a visszalépéshez</p>`;
      const doboz = $('.wrapped', wrap);
      const hely = $('.wrapped-hely', wrap);
      const csikok = wrap.querySelectorAll('.wrapped-csikok i');
      const szinparok = [['#7a1f35', '#1c0f18'], ['#1f5240', '#0d1f19'], ['#b0485f', '#3a0f20'], ['#2c3a5c', '#0e1222'], ['#8a5a1f', '#24140a']];
      let i = 0;

      const mutat = () => {
        const d = diak[i];
        const [a, b] = szinparok[i % szinparok.length];
        doboz.style.setProperty('--wr-a', a);
        doboz.style.setProperty('--wr-b', b);
        hely.innerHTML = `<div class="wrapped-dia">${d}</div>`;
        csikok.forEach((c, j) => c.classList.toggle('kesz', j <= i));
        hely.querySelectorAll('[data-szamol]').forEach(felporog);
        if (i === diak.length - 1) konfetti(120);
      };
      const lep = irany => {
        const uj = i + irany;
        if (uj < 0 || uj >= diak.length) return;
        i = uj;
        mutat();
      };
      doboz.addEventListener('click', e => {
        const r = doboz.getBoundingClientRect();
        lep(e.clientX - r.left < r.width * 0.33 ? -1 : 1);
      });
      doboz.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lep(1); }
      });
      mutat();
      return wrap;
    },

    /* Szenteste: levél + videó + konfetti */
    finale(adat) {
      const wrap = RENDERELOK.level(adat);
      setTimeout(() => konfetti(220), 400);
      return wrap;
    }
  };

  /* ------------------------------------------------------------------------
     Wrapped diák összerakása a számokból
     ------------------------------------------------------------------------ */
  function felporog(el) {
    const cel = Number(el.dataset.szamol);
    const kezd = performance.now();
    const hossz = 1200;
    const lepes = t => {
      const p = Math.min(1, (t - kezd) / hossz);
      el.textContent = szam(Math.round(cel * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(lepes);
    };
    requestAnimationFrame(lepes);
  }

  function datumSzoveg(iso) {
    const [e, h, n] = iso.split('-').map(Number);
    return `${e}. ${HONAPOK[h - 1]}. ${n}.`;
  }

  function wrappedDiak(adat) {
    const d = [];
    const nagy = n => `<p class="wrapped-nagy" data-szamol="${n}">0</p>`;
    const cim = W.ev ? `${W.ev}, ahogy mi láttuk` : 'Mi, számokban';

    d.push(`<p class="wrapped-kicsi">${A.nev} & ${A.alairas}</p>
            <p class="wrapped-kozepes" style="margin:14px 0">${cim}</p>
            <p class="wrapped-szoveg">${adat.wrappedNyito || 'Összeszámoltam pár dolgot. Koppints, és nézzük.'}</p>`);

    if (W.osszesUzenet) {
      const atlag = W.osszesNap ? Math.round(W.osszesUzenet / W.osszesNap) : 0;
      d.push(`<p class="wrapped-kicsi">Összesen</p>${nagy(W.osszesUzenet)}
              <p class="wrapped-szoveg">üzenetet írtunk egymásnak.${atlag ? ` Ez napi átlag <b>${szam(atlag)}</b>.` : ''}</p>`);
    }
    if (A.wrappedSzemelyenkent && W.szemelyek) {
      d.push(`<p class="wrapped-kicsi">Ki mennyit</p>
              <ul class="wrapped-lista">${Object.entries(W.szemelyek).map(([k, v]) => `<li><span>${k}</span><small>${szam(v)}</small></li>`).join('')}</ul>`);
    }
    if (W.beszeltNapok) {
      d.push(`<p class="wrapped-kicsi">Ennyi napon beszéltünk</p>${nagy(W.beszeltNapok)}
              <p class="wrapped-szoveg">${W.leghosszabbSorozat ? `A leghosszabb sorozatunk <b>${szam(W.leghosszabbSorozat)}</b> nap volt egymás után, egyetlen kihagyás nélkül.` : ''}</p>`);
    }
    if (W.legaktivabbNap) {
      d.push(`<p class="wrapped-kicsi">A legbeszélgetősebb napunk</p>
              <p class="wrapped-kozepes" style="margin:12px 0">${datumSzoveg(W.legaktivabbNap.datum)}</p>
              <p class="wrapped-szoveg">Aznap <b>${szam(W.legaktivabbNap.db)}</b> üzenetet váltottunk. Emlékszel, miről beszéltünk?</p>`);
    }
    if (W.legaktivabbOra !== undefined && W.legaktivabbOra !== null) {
      d.push(`<p class="wrapped-kicsi">A kedvenc időpontunk</p>
              <p class="wrapped-nagy">${String(W.legaktivabbOra).padStart(2, '0')}:00</p>
              <p class="wrapped-szoveg">Ilyenkor írtunk a legtöbbet.${W.ejszakai ? ` És <b>${szam(W.ejszakai)}</b> üzenet ment el éjfél és hajnali öt között. Aludni ki szokott? 😴` : ''}</p>`);
    }
    if (W.hivasok && W.hivasok.osszPerc) {
      const orában = W.hivasok.osszPerc >= 120;
      d.push(`<p class="wrapped-kicsi">Hívásban</p>${nagy(orában ? Math.round(W.hivasok.osszPerc / 60) : W.hivasok.osszPerc)}
              <p class="wrapped-szoveg">${orában ? 'órát' : 'percet'} beszéltünk, <b>${szam(W.hivasok.db)}</b> hívásban.${W.hivasok.leghosszabbPerc ? ` A leghosszabb <b>${szam(W.hivasok.leghosszabbPerc)}</b> perces volt.` : ''}</p>`);
    }
    if (W.szeretlek) {
      d.push(`<p class="wrapped-kicsi">A legfontosabb szó</p>${nagy(W.szeretlek)}
              <p class="wrapped-szoveg">alkalommal írtuk le, hogy szeretlek. És egyszer se volt túl sok.</p>`);
    }
    if (W.topEmojik && W.topEmojik.length) {
      d.push(`<p class="wrapped-kicsi">A kedvenc emojijaink</p>
              <p class="wrapped-emojik">${W.topEmojik.slice(0, 5).map(e => e[0]).join('')}</p>
              <ul class="wrapped-lista">${W.topEmojik.slice(0, 5).map((e, i) => `<li><b>${i + 1}</b><span>${e[0]}</span><small>${szam(e[1])}×</small></li>`).join('')}</ul>`);
    }
    if (W.topSzavak && W.topSzavak.length) {
      d.push(`<p class="wrapped-kicsi">A mi szavaink</p>
              <ul class="wrapped-lista">${W.topSzavak.slice(0, 7).map((s, i) => `<li><b>${i + 1}</b><span>${s[0]}</span><small>${szam(s[1])}×</small></li>`).join('')}</ul>`);
    }
    if (W.havi && W.havi.length > 1) {
      const max = Math.max(...W.havi.map(h => h.db));
      d.push(`<p class="wrapped-kicsi">Hónapról hónapra</p>
              <div class="wrapped-oszlopok">${W.havi.map((h, i) => `<div style="height:${Math.max(2, h.db / max * 100)}%;animation-delay:${i * 60}ms" title="${h.honap}: ${h.db}"></div>`).join('')}</div>
              <div class="wrapped-honapok">${W.havi.map(h => `<span>${HONAPOK[Number(h.honap.slice(5, 7)) - 1].slice(0, 1)}</span>`).join('')}</div>`);
    }
    const apro = [];
    if (W.megosztottVideok) apro.push(`<li><b>🎬</b><span>megosztott videó</span><small>${szam(W.megosztottVideok)}</small></li>`);
    if (W.hangUzenetek) apro.push(`<li><b>🎧</b><span>hangüzenet</span><small>${szam(W.hangUzenetek)}</small></li>`);
    if (W.kepek) apro.push(`<li><b>📸</b><span>kép</span><small>${szam(W.kepek)}</small></li>`);
    if (apro.length) {
      d.push(`<p class="wrapped-kicsi">És még</p><ul class="wrapped-lista">${apro.join('')}</ul>`);
    }
    if (W.elsoUzenet) {
      d.push(`<p class="wrapped-kicsi">Ahol minden kezdődött</p>
              <p class="wrapped-kozepes" style="margin:12px 0">${datumSzoveg(W.elsoUzenet)}</p>
              <p class="wrapped-szoveg">Ezen a napon írtunk először egymásnak.</p>`);
    }
    d.push(`<p class="wrapped-kozepes">${adat.wrappedZaro || 'És ez még csak a kezdet.'}</p>
            <p class="alairas" style="color:#fff">${A.alairas} 🤍</p>`);
    return d;
  }

  /* ------------------------------------------------------------------------
     Hóesés
     ------------------------------------------------------------------------ */
  const kevesMozgas = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hoeses() {
    const c = $('#ho');
    const ctx = c.getContext('2d');
    let pelyhek = [];
    const meretez = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const db = kevesMozgas ? 0 : Math.round(Math.min(110, innerWidth / 10));
      pelyhek = Array.from({ length: db }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 0.8 + Math.random() * 2.4,
        v: 0.3 + Math.random() * 0.9,
        f: Math.random() * Math.PI * 2,
        o: 0.35 + Math.random() * 0.5
      }));
    };
    meretez();
    addEventListener('resize', meretez);
    const rajzol = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of pelyhek) {
        p.y += p.v;
        p.f += 0.01;
        p.x += Math.sin(p.f) * 0.4;
        if (p.y > innerHeight + 5) { p.y = -5; p.x = Math.random() * innerWidth; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,250,245,${p.o})`;
        ctx.fill();
      }
      requestAnimationFrame(rajzol);
    };
    if (!kevesMozgas) rajzol();
  }

  /* ------------------------------------------------------------------------
     Konfetti (kupon, játék vége, szenteste)
     ------------------------------------------------------------------------ */
  const konfettiVaszon = $('#konfetti');
  const kctx = konfettiVaszon.getContext('2d');
  let reszecskek = [];
  let konfettiFut = false;

  function konfetti(db = 100) {
    if (kevesMozgas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    konfettiVaszon.width = innerWidth * dpr;
    konfettiVaszon.height = innerHeight * dpr;
    kctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const szinek = ['#e8c07d', '#ff9fb8', '#e0607f', '#fbf3e6', '#7fe0a8', '#ffd56b'];
    for (let i = 0; i < db; i++) {
      reszecskek.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.4,
        y: innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 12,
        vy: -4 - Math.random() * 9,
        s: 5 + Math.random() * 6,
        f: Math.random() * Math.PI,
        vf: (Math.random() - 0.5) * 0.3,
        sz: szinek[i % szinek.length],
        sziv: Math.random() < 0.25,
        elet: 0
      });
    }
    if (!konfettiFut) { konfettiFut = true; requestAnimationFrame(konfettiLepes); }
  }

  function konfettiLepes() {
    kctx.clearRect(0, 0, innerWidth, innerHeight);
    reszecskek = reszecskek.filter(p => p.y < innerHeight + 30 && p.elet < 400);
    for (const p of reszecskek) {
      p.elet++;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.f += p.vf;
      kctx.save();
      kctx.translate(p.x, p.y);
      kctx.rotate(p.f);
      kctx.fillStyle = p.sz;
      if (p.sziv) {
        kctx.font = `${p.s * 2}px sans-serif`;
        kctx.fillText('♥', -p.s / 2, p.s / 2);
      } else {
        kctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      }
      kctx.restore();
    }
    if (reszecskek.length) requestAnimationFrame(konfettiLepes);
    else { konfettiFut = false; kctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* ------------------------------------------------------------------------
     Indulás
     ------------------------------------------------------------------------ */
  fejlecBeallit();
  naptarEpit();
  allapotFrissit();
  hoeses();
  setInterval(() => {
    allapotFrissit();
    if (most().getSeconds() === 0) ajtokFrissit();
  }, 1000);
})();
