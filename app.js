/* Arabe Médine — application monopage, sans dépendance ni build.
 * Routes (hash) : #/  #/alphabet  #/tome/1  #/lesson/1/3[/vocab|/exercices]  #/quiz/1/3  #/quiz/alpha  #/review  #/lexique  #/settings
 */
(() => {
  'use strict';

  const D = window.MEDINE;
  const app = document.getElementById('app');
  const KEY = 'arabe-medine-progress-v1';
  const DAY = 864e5;
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 64]; // jours, par boîte de Leitner
  const TOME_AR = { 1: 'الْجُزْءُ الْأَوَّلُ', 2: 'الْجُزْءُ الثَّانِي', 3: 'الْجُزْءُ الثَّالِثُ' };
  const TOME_NUM = { 1: '١', 2: '٢', 3: '٣' };

  /* ---------------- État & stockage ---------------- */
  const defaults = () => ({
    xp: 0, streak: 0, lastDay: null, lessons: {}, srs: {}, alphaBest: 0, games: {}, gameSrc: 'tout',
    settings: { harakat: true, theme: 'auto', rate: 0.8, hideFr: false }
  });
  let S = load();
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && typeof raw === 'object') {
        const d = defaults();
        return { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
      }
    } catch (e) { /* stockage indisponible */ }
    return defaults();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  /* ---------------- Outils ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const HARAKAT = /[ؐ-ًؚ-ٰٟۖ-ۭ]/g;
  const AR_CH = '\\u0600-\\u06FF\\u0750-\\u077F\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
  const AR_RUN = new RegExp(`[${AR_CH}]+(?:\\s+[${AR_CH}]+)*`, 'g');
  const isAr = s => /[؀-ۿ]/.test(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const A = s => (S.settings.harakat ? s : s.replace(HARAKAT, ''));
  const arSpan = (s, cls = 'ar') => `<span class="${cls}" lang="ar" dir="rtl">${esc(A(s))}</span>`;
  function rich(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(AR_RUN, m => `<span class="ar-in" lang="ar" dir="rtl">${A(m)}</span>`);
  }
  const norm = s => s.replace(HARAKAT, '').replace(/ـ/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const tokens = s => s.replace(/[.!،؟:]/g, '').trim().split(/\s+/);
  const starsHtml = n => `<span class="stars" aria-label="${n} étoile(s) sur 3">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span>`;

  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    flip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M20 4v4h-4M4 20v-4h4"/></svg>'
  };

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------------- Synthèse vocale ---------------- */
  const TTS = 'speechSynthesis' in window;
  let arVoice = null, voiceWarned = false;
  function pickVoice() {
    if (!TTS) return;
    const vs = speechSynthesis.getVoices();
    arVoice = vs.find(v => /^ar[-_]SA/i.test(v.lang)) || vs.find(v => /^ar/i.test(v.lang)) || null;
  }
  if (TTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!TTS) { toast("La synthèse vocale n'est pas disponible sur ce navigateur."); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = arVoice ? arVoice.lang : 'ar-SA';
    if (arVoice) u.voice = arVoice;
    u.rate = S.settings.rate;
    speechSynthesis.speak(u);
    if (!arVoice && !voiceWarned) {
      voiceWarned = true;
      toast("Aucune voix arabe détectée : ajoute-la dans les réglages de synthèse vocale de ton appareil.");
    }
  }

  /* ---------------- Données ---------------- */
  const tomes = D.tomes.slice().sort((a, b) => a.id - b.id);
  const getTome = id => tomes.find(t => t.id === id);
  const getLesson = (t, l) => { const T = getTome(t); return T ? T.lessons[l - 1] : undefined; };
  const lkey = (t, l) => `${t}-${l}`;
  const lessonState = (t, l) => S.lessons[lkey(t, l)] || {};
  const totalLessons = tomes.reduce((n, t) => n + t.lessons.length, 0);
  const doneCount = () => Object.values(S.lessons).filter(x => x.done).length;
  const tomeDone = T => T.lessons.filter((_, i) => lessonState(T.id, i + 1).done).length;
  function nextLesson() {
    for (const T of tomes) for (let i = 0; i < T.lessons.length; i++) if (!lessonState(T.id, i + 1).done) return [T.id, i + 1];
    return null;
  }
  function adjacent(t, l, dir) {
    const T = getTome(t);
    if (dir > 0) {
      if (l < T.lessons.length) return [t, l + 1];
      const N = getTome(t + 1); return N ? [N.id, 1] : null;
    }
    if (l > 1) return [t, l - 1];
    const P = getTome(t - 1); return P ? [P.id, P.lessons.length] : null;
  }
  let ALL_WORDS = null;
  function allWords() {
    if (!ALL_WORDS) ALL_WORDS = tomes.flatMap(T => T.lessons.flatMap((L, li) =>
      L.v.map(v => ({ ar: v[0], fr: v[1], t: T.id, l: li + 1, n: norm(v[0] + ' ' + v[1]) }))));
    return ALL_WORDS;
  }

  /* ---------------- XP & série ---------------- */
  function currentStreak() {
    if (!S.lastDay) return 0;
    const y = localDay(new Date(Date.now() - DAY));
    return (S.lastDay === localDay() || S.lastDay === y) ? S.streak : 0;
  }
  function addXP(n) {
    S.xp += n;
    const t = localDay();
    if (S.lastDay !== t) {
      const y = localDay(new Date(Date.now() - DAY));
      S.streak = S.lastDay === y ? S.streak + 1 : 1;
      S.lastDay = t;
    }
    save(); renderStats();
  }
  function renderStats() {
    $('#stat-xp').textContent = S.xp;
    $('#stat-streak').textContent = currentStreak();
  }

  /* ---------------- Répétition espacée ---------------- */
  function addLessonToSRS(t, l) {
    const L = getLesson(t, l);
    L.v.forEach((_, i) => { const k = `${t}-${l}-${i}`; if (!S.srs[k]) S.srs[k] = { box: 1, due: Date.now() + DAY }; });
  }
  function srsWord(k) {
    if (k.startsWith('d:')) { const e = dictIndex().get(k.slice(2)); return e ? { k, t: 0, l: 0, ar: e.ar, fr: e.fr } : null; }
    const [t, l, i] = k.split('-').map(Number);
    const L = getLesson(t, l);
    return L && L.v[i] ? { k, t, l, ar: L.v[i][0], fr: L.v[i][1] } : null;
  }
  const dueKeys = () => Object.keys(S.srs).filter(k => S.srs[k].due <= Date.now() && srsWord(k));

  /* ---------------- Thème ---------------- */
  function applyTheme() {
    document.documentElement.dataset.theme = S.settings.theme;
    const dark = S.settings.theme === 'dark' || (S.settings.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    $('meta[name="theme-color"]').setAttribute('content', dark ? '#0f1513' : '#0e6b4f');
  }

  /* ---------------- Routeur ---------------- */
  let gameTimer = null, gameKeys = null;
  const stopTimers = () => { clearInterval(gameTimer); gameTimer = null; gameKeys = null; };
  let Q = null; // quiz en cours
  let R = null; // révision en cours
  function setNav(key) { $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key)); }
  function route() {
    if (TTS) speechSynthesis.cancel();
    Q = null; R = null; stopTimers();
    const [view, a, b, c] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const navKey = { alphabet: 'alphabet', review: 'review', lexique: 'dico', dico: 'dico', jeux: 'jeux', jeu: 'jeux', settings: 'settings' }[view] || 'home';
    setNav(navKey);
    document.body.classList.toggle('in-quiz', view === 'quiz' || view === 'jeu');
    window.scrollTo(0, 0);
    switch (view) {
      case undefined: case 'home': return viewHome();
      case 'alphabet': return viewAlphabet();
      case 'tome': return viewTome(+a);
      case 'lesson': return viewLesson(+a, +b, c || 'cours');
      case 'quiz': return a === 'alpha' ? startQuiz(buildAlphaQuiz(), { alpha: true }) : startQuiz(buildQuiz(+a, +b), { t: +a, l: +b });
      case 'review': return viewReview(false);
      case 'lexique': case 'dico': return viewDico(a ? decodeURIComponent(a) : '');
      case 'jeux': return viewJeux();
      case 'jeu': return playGame(a);
      case 'settings': return viewSettings();
      default: return notFound();
    }
  }
  function notFound() {
    app.innerHTML = `<div class="empty card"><p class="ar-big">${arSpan('عُذْرًا')}</p><h1>Page introuvable</h1><a class="btn primary" href="#/">Retour à l'accueil</a></div>`;
  }

  /* ---------------- Accueil ---------------- */
  function viewHome() {
    const nx = nextLesson();
    const done = doneCount();
    const due = dueKeys().length;
    const words = Object.keys(S.srs).length;
    const alphaPct = S.alphaBest || 0;
    app.innerHTML = `
      <section class="hero">
        <div class="hero-text">
          <p class="hero-ar">${arSpan('أَهْلًا وَسَهْلًا')}</p>
          <h1>Apprends l'arabe, pas à pas</h1>
          <p class="muted">Un parcours complet qui suit la progression des trois tomes de Médine : grammaire expliquée en français, vocabulaire, audio et exercices interactifs.</p>
          <div class="hero-actions">
            ${nx ? `<a class="btn primary" href="#/lesson/${nx[0]}/${nx[1]}">${done ? 'Continuer' : 'Commencer'} · Tome ${nx[0]}, leçon ${nx[1]}</a>`
                 : `<span class="pill ok">Parcours terminé ! ${arSpan('مَا شَاءَ اللّٰهُ')}</span>`}
            ${due ? `<a class="btn" href="#/review">Réviser ${due} mot${due > 1 ? 's' : ''}</a>` : ''}
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat"><b>${done}<small>/${totalLessons}</small></b><span>leçons validées</span></div>
          <div class="stat"><b>${words}</b><span>mots en révision</span></div>
          <div class="stat"><b>${S.xp}</b><span>points d'XP</span></div>
          <div class="stat"><b>${currentStreak()}</b><span>jour${currentStreak() > 1 ? 's' : ''} de suite</span></div>
        </div>
      </section>

      <h2 class="section-title">Ton parcours</h2>
      <div class="tome-grid">
        <a class="tome-card" href="#/alphabet" style="--tc:#8a6d1f">
          <div class="tome-band"><span class="tome-num">${arSpan('أ ب ت')}</span><span class="tome-ar">${arSpan('الْحُرُوفُ')}</span></div>
          <div class="tome-body">
            <h3>Niveau 0 · Alphabet</h3>
            <p class="muted">Les 28 lettres, leurs formes, les voyelles et la prononciation.</p>
            <div class="bar"><span style="width:${alphaPct}%"></span></div>
            <p class="small muted">${alphaPct ? `Meilleur score au quiz : ${alphaPct} %` : 'Idéal si tu débutes complètement'}</p>
          </div>
        </a>
        ${tomes.map(T => {
          const d = tomeDone(T), n = T.lessons.length;
          return `<a class="tome-card" href="#/tome/${T.id}" style="--tc:${T.color}">
            <div class="tome-band"><span class="tome-num">${arSpan(TOME_NUM[T.id] || String(T.id))}</span><span class="tome-ar">${arSpan(TOME_AR[T.id] || '')}</span></div>
            <div class="tome-body">
              <h3>${esc(T.title)} · ${esc(T.subtitle)}</h3>
              <p class="muted">${rich(T.desc)}</p>
              <div class="bar"><span style="width:${Math.round(d / n * 100)}%"></span></div>
              <p class="small muted">${d} / ${n} leçons validées</p>
            </div>
          </a>`;
        }).join('')}
      </div>

      <div class="quick-grid">
        <a class="quick card" href="#/jeux"><span class="q-ico">${arSpan('أَلْعَابٌ')}</span><span><b>Jeux</b><span class="muted small">Memory, chrono, lettres mélangées, vrai ou faux</span></span></a>
        <a class="quick card" href="#/dico"><span class="q-ico">${arSpan('قَامُوسٌ')}</span><span><b>Dictionnaire</b><span class="muted small">${dict().length} mots hors ligne + recherche en ligne</span></span></a>
      </div>

      <div class="tips card">
        <h3>Comment progresser</h3>
        <ol>
          <li><b>Cours</b> : lis la règle et écoute chaque exemple à voix haute.</li>
          <li><b>Vocabulaire</b> : retourne les cartes jusqu'à les connaître.</li>
          <li><b>Exercices</b> : 60 % de bonnes réponses valident la leçon et ajoutent ses mots à ta révision.</li>
          <li><b>Révision</b> : reviens chaque jour, l'appli te repropose les mots au bon moment.</li>
        </ol>
      </div>`;
  }

  /* ---------------- Tome ---------------- */
  function viewTome(id) {
    const T = getTome(id);
    if (!T) return notFound();
    const d = tomeDone(T), n = T.lessons.length;
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Accueil</a><span>›</span><span>${esc(T.title)}</span></nav>
      <header class="page-head" style="--tc:${T.color}">
        <div>
          <p class="kicker">${arSpan(TOME_AR[T.id] || '')}</p>
          <h1>${esc(T.title)} · ${esc(T.subtitle)}</h1>
          <p class="muted">${rich(T.desc)}</p>
        </div>
        <div class="ring" style="--p:${Math.round(d / n * 100)}"><span>${d}/${n}</span></div>
      </header>
      <ol class="lesson-list">
        ${T.lessons.map((L, i) => {
          const st = lessonState(T.id, i + 1);
          return `<li><a class="lesson-row ${st.done ? 'done' : ''}" href="#/lesson/${T.id}/${i + 1}" style="--tc:${T.color}">
            <span class="num">${st.done ? ICON.check : i + 1}</span>
            <span class="titles"><span class="t">${rich(L.t)}</span>${arSpan(L.ar, 'ar sub')}</span>
            <span class="meta">${st.stars ? starsHtml(st.stars) : (st.seen ? '<span class="pill">en cours</span>' : '')}</span>
          </a></li>`;
        }).join('')}
      </ol>`;
  }

  /* ---------------- Leçon ---------------- */
  function viewLesson(t, l, tab) {
    const T = getTome(t), L = getLesson(t, l);
    if (!L) return notFound();
    const k = lkey(t, l);
    S.lessons[k] = { ...(S.lessons[k] || {}), seen: true }; save();
    const st = lessonState(t, l);
    const prev = adjacent(t, l, -1), next = adjacent(t, l, 1);
    const tabs = [['cours', 'Cours'], ['vocab', `Vocabulaire · ${L.v.length}`], ['exercices', 'Exercices']];
    let body = '';
    if (tab === 'vocab') body = lessonVocab(t, l, L);
    else if (tab === 'exercices') body = lessonExercises(t, l, L, st);
    else body = lessonCourse(t, l, L);

    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Accueil</a><span>›</span><a href="#/tome/${t}">${esc(T.title)}</a><span>›</span><span>Leçon ${l}</span></nav>
      <header class="lesson-head" style="--tc:${T.color}">
        <p class="kicker">${esc(T.title)} · Leçon ${l} / ${T.lessons.length} ${st.stars ? starsHtml(st.stars) : ''}</p>
        <h1>${rich(L.t)}</h1>
        <p class="lesson-ar">${arSpan(L.ar)}</p>
      </header>
      <div class="tabs" role="tablist">
        ${tabs.map(([id, label]) => `<a role="tab" aria-selected="${tab === id}" class="${tab === id ? 'active' : ''}" href="#/lesson/${t}/${l}/${id}">${label}</a>`).join('')}
      </div>
      <div class="tab-body">${body}</div>
      <nav class="pager">
        ${prev ? `<a class="btn ghost" href="#/lesson/${prev[0]}/${prev[1]}">${ICON.left}<span>Précédente</span></a>` : '<span></span>'}
        ${next ? `<a class="btn ghost" href="#/lesson/${next[0]}/${next[1]}"><span>Suivante</span>${ICON.right}</a>` : '<span></span>'}
      </nav>`;

    if (tab === 'vocab') bindFlashcards(L.v);
    if (tab === 'cours') {
      const toggle = $('[data-action="toggle-fr"]');
      toggle.onclick = () => {
        S.settings.hideFr = !S.settings.hideFr; save();
        $('.examples').classList.toggle('hide-fr', S.settings.hideFr);
        toggle.textContent = S.settings.hideFr ? 'Afficher les traductions' : 'Masquer les traductions';
        $$('.examples li').forEach(li => li.classList.remove('reveal'));
      };
      $('.examples').onclick = e => {
        if (e.target.closest('[data-say]')) return;
        const li = e.target.closest('li'); if (li) li.classList.toggle('reveal');
      };
    }
  }

  function lessonCourse(t, l, L) {
    return `
      <section class="card">
        <h2 class="card-title">Grammaire</h2>
        <ul class="points">${L.g.map(p => `<li>${rich(p)}</li>`).join('')}</ul>
      </section>
      <section class="card">
        <div class="card-head">
          <h2 class="card-title">Exemples</h2>
          <button class="chip-btn" data-action="toggle-fr">${S.settings.hideFr ? 'Afficher les traductions' : 'Masquer les traductions'}</button>
        </div>
        <ul class="examples ${S.settings.hideFr ? 'hide-fr' : ''}">
          ${L.ex.map(e => `<li>
            <button class="say" data-say="${esc(e[0])}" aria-label="Écouter">${ICON.speaker}</button>
            <div class="ex-text"><p class="ar ex-ar" lang="ar" dir="rtl">${esc(A(e[0]))}</p><p class="fr">${esc(e[1])}</p></div>
          </li>`).join('')}
        </ul>
        ${S.settings.hideFr ? '<p class="small muted">Astuce : touche une phrase pour voir sa traduction.</p>' : ''}
      </section>
      <a class="btn primary block" href="#/lesson/${t}/${l}/vocab">Étape suivante : le vocabulaire ${ICON.right}</a>`;
  }

  function lessonVocab(t, l, L) {
    return `
      <section class="card fc-wrap">
        <div class="flashcard" id="fc" tabindex="0" role="button" aria-label="Carte : touche pour retourner">
          <div class="fc-inner">
            <div class="fc-face fc-front"><p class="ar fc-ar" id="fc-front" lang="ar" dir="rtl"></p><span class="hint">${ICON.flip} touche pour retourner</span></div>
            <div class="fc-face fc-back"><p class="fc-fr" id="fc-back"></p></div>
          </div>
        </div>
        <div class="fc-controls">
          <button class="icon-btn" id="fc-prev" aria-label="Précédente">${ICON.left}</button>
          <button class="icon-btn big" id="fc-say" data-say="" aria-label="Écouter">${ICON.speaker}</button>
          <span class="fc-count" id="fc-count"></span>
          <button class="icon-btn" id="fc-next" aria-label="Suivante">${ICON.right}</button>
        </div>
      </section>
      <section class="card">
        <h2 class="card-title">Liste des mots</h2>
        <ul class="word-grid">
          ${L.v.map(w => `<li><button class="say sm" data-say="${esc(w[0])}" aria-label="Écouter">${ICON.speaker}</button>${arSpan(w[0], 'ar w-ar')}<span class="w-fr">${esc(w[1])}</span></li>`).join('')}
        </ul>
      </section>
      <a class="btn primary block" href="#/lesson/${t}/${l}/exercices">Étape suivante : les exercices ${ICON.right}</a>`;
  }

  function lessonExercises(t, l, L, st) {
    return `
      <section class="card ex-intro">
        ${st.best ? `<p class="best">Meilleur score : <b>${st.best} %</b> ${starsHtml(st.stars || 0)}</p>` : ''}
        <h2 class="card-title">Exercices de la leçon</h2>
        <ul class="ex-types">
          <li><b>Grammaire</b> : questions sur la règle du jour</li>
          <li><b>Vocabulaire</b> : de l'arabe au français et inversement</li>
          <li><b>Écoute</b> : reconnais le mot prononcé${TTS ? '' : ' (indisponible sur ce navigateur)'}</li>
          <li><b>Construction</b> : remets les mots d'une phrase dans l'ordre</li>
        </ul>
        <p class="small muted">60 % de bonnes réponses valident la leçon. Les mots sont alors ajoutés à ta révision quotidienne.</p>
        <a class="btn primary block" href="#/quiz/${t}/${l}">${st.best ? 'Refaire les exercices' : 'Commencer les exercices'}</a>
      </section>`;
  }

  function bindFlashcards(words) {
    let i = 0;
    const fc = $('#fc'), front = $('#fc-front'), back = $('#fc-back'), cnt = $('#fc-count'), sayBtn = $('#fc-say');
    const show = () => {
      const w = words[i];
      front.textContent = A(w[0]); back.textContent = w[1];
      cnt.textContent = `${i + 1} / ${words.length}`;
      fc.classList.remove('flipped'); sayBtn.dataset.say = w[0];
    };
    const go = d => { i = (i + d + words.length) % words.length; show(); };
    fc.onclick = () => fc.classList.toggle('flipped');
    fc.onkeydown = e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fc.classList.toggle('flipped'); }
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    $('#fc-prev').onclick = () => go(-1);
    $('#fc-next').onclick = () => go(1);
    let x0 = null;
    fc.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    fc.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { go(dx < 0 ? 1 : -1); }
    });
    show();
  }

  /* ---------------- Construction des quiz ---------------- */
  function distractors(w, idx, local, pool) {
    const seen = new Set([norm(w[idx])]); const out = [];
    for (const src of [shuffle(local), shuffle(pool)]) {
      for (const x of src) {
        const k = norm(x[idx]);
        if (!seen.has(k)) { seen.add(k); out.push(x[idx]); if (out.length === 3) return out; }
      }
    }
    return out;
  }
  function buildQuiz(t, l) {
    const T = getTome(t), L = getLesson(t, l);
    if (!L) return null;
    const items = [];
    L.q.forEach(([p, opts]) => items.push({ type: 'mcq', kind: 'Grammaire', prompt: p, options: opts, answer: opts[0] }));
    const pool = T.lessons.flatMap(x => x.v);
    const canListen = TTS && !!arVoice;
    shuffle(L.v).slice(0, 6).forEach((w, i) => {
      const m = i % 3;
      if (m === 1) items.push({ type: 'mcq', kind: 'Vocabulaire', prompt: `Comment dit-on « ${w[1]} » ?`, options: [w[0], ...distractors(w, 0, L.v, pool)], answer: w[0] });
      else if (m === 2 && canListen) items.push({ type: 'mcq', kind: 'Écoute', prompt: 'Écoute et choisis le mot entendu', listen: w[0], options: [w[0], ...distractors(w, 0, L.v, pool)], answer: w[0] });
      else items.push({ type: 'mcq', kind: 'Vocabulaire', prompt: 'Que signifie ce mot ?', big: w[0], say: w[0], options: [w[1], ...distractors(w, 1, L.v, pool)], answer: w[1] });
    });
    shuffle(L.ex.filter(e => { const n = tokens(e[0]).length; return n >= 3 && n <= 9; })).slice(0, 2)
      .forEach(e => items.push({ type: 'order', kind: 'Construction', prompt: `Remets les mots dans l'ordre : « ${e[1]} »`, tokens: tokens(e[0]), full: e[0] }));
    return shuffle(items);
  }
  function buildAlphaQuiz() {
    const L = D.alphabet;
    const label = x => `${x[2]} (${x[3]})`;
    return shuffle(L).slice(0, 12).map((x, i) => {
      const others = shuffle(L.filter(y => y !== x)).slice(0, 3);
      return i % 2 === 0
        ? { type: 'mcq', kind: 'Alphabet', prompt: 'Quel est le nom de cette lettre ?', big: x[0], say: x[1], options: [label(x), ...others.map(label)], answer: label(x) }
        : { type: 'mcq', kind: 'Alphabet', prompt: `Quelle lettre se nomme « ${x[2]} » ?`, options: [x[0], ...others.map(y => y[0])], answer: x[0] };
    });
  }

  /* ---------------- Moteur de quiz ---------------- */
  function startQuiz(items, meta) {
    if (!items || !items.length) return notFound();
    Q = { items, i: 0, correct: 0, meta, mistakes: [], answered: false };
    document.body.classList.add('in-quiz');
    renderQ();
  }
  const quizBack = () => (Q.meta.alpha ? '#/alphabet' : `#/lesson/${Q.meta.t}/${Q.meta.l}/exercices`);
  function renderQ() {
    const it = Q.items[Q.i];
    Q.answered = false;
    let body = '';
    if (it.type === 'mcq') {
      it.shuffled = it.shuffled || shuffle(it.options);
      body = `
        <p class="q-kind">${esc(it.kind)}</p>
        <h2 class="q-prompt">${rich(it.prompt)}</h2>
        ${it.big ? `<div class="q-big">${arSpan(it.big, 'ar q-big-ar')}${it.say ? `<button class="say" data-say="${esc(it.say)}" aria-label="Écouter">${ICON.speaker}</button>` : ''}</div>` : ''}
        ${it.listen ? `<button class="listen-btn" data-say="${esc(it.listen)}">${ICON.speaker}<span>Réécouter</span></button>` : ''}
        <div class="options">
          ${it.shuffled.map((o, j) => `<button class="opt" data-opt="${j}"><span class="key">${j + 1}</span>${isAr(o) ? arSpan(o, 'ar opt-ar') : `<span>${esc(o)}</span>`}</button>`).join('')}
        </div>`;
    } else {
      body = `
        <p class="q-kind">${esc(it.kind)}</p>
        <h2 class="q-prompt">${rich(it.prompt)}</h2>
        <div class="order-answer" id="oa" dir="rtl"></div>
        <div class="order-bank" id="ob" dir="rtl"></div>
        <button class="btn primary block" id="check" disabled>Vérifier</button>`;
    }
    app.innerHTML = `
      <div class="quiz">
        <div class="quiz-top">
          <a href="${quizBack()}" class="icon-btn" aria-label="Quitter">${ICON.close}</a>
          <div class="progress"><span style="width:${Q.i / Q.items.length * 100}%"></span></div>
          <span class="q-count">${Q.i + 1}/${Q.items.length}</span>
        </div>
        <div class="quiz-body">${body}</div>
      </div>
      <div class="feedback" id="fb" hidden></div>`;
    if (it.type === 'mcq') {
      $('.options').onclick = e => { const b = e.target.closest('[data-opt]'); if (b) answerMcq(+b.dataset.opt); };
      if (it.listen) setTimeout(() => speak(it.listen), 350);
    } else setupOrder(it);
  }
  function answerMcq(j) {
    if (Q.answered) return;
    Q.answered = true;
    const it = Q.items[Q.i];
    const ok = it.shuffled[j] === it.answer;
    $$('.opt').forEach((b, k) => {
      b.disabled = true;
      if (it.shuffled[k] === it.answer) b.classList.add('correct');
      else if (k === j) b.classList.add('wrong');
    });
    feedback(ok, it);
  }
  function setupOrder(it) {
    const oa = $('#oa'), ob = $('#ob'), check = $('#check');
    let bank = shuffle(it.tokens.map(w => ({ w })));
    for (let n = 0; n < 6 && bank.map(x => x.w).join(' ') === it.tokens.join(' '); n++) bank = shuffle(bank);
    const picked = [];
    const draw = () => {
      oa.innerHTML = picked.length
        ? picked.map((x, j) => `<button class="tok" data-p="${j}" lang="ar">${esc(A(x.w))}</button>`).join('')
        : '<span class="placeholder">Touche les mots ci-dessous dans l\'ordre (de droite à gauche)</span>';
      ob.innerHTML = bank.map((x, j) => `<button class="tok" data-b="${j}" lang="ar" ${picked.includes(x) ? 'disabled' : ''}>${esc(A(x.w))}</button>`).join('');
      check.disabled = picked.length !== it.tokens.length;
    };
    oa.onclick = e => { const b = e.target.closest('[data-p]'); if (!b || Q.answered) return; picked.splice(+b.dataset.p, 1); draw(); };
    ob.onclick = e => { const b = e.target.closest('[data-b]'); if (!b || Q.answered) return; const x = bank[+b.dataset.b]; if (!picked.includes(x)) { picked.push(x); draw(); } };
    check.onclick = () => {
      if (Q.answered || check.disabled) return;
      Q.answered = true;
      const ok = picked.map(x => x.w).join(' ') === it.tokens.join(' ');
      oa.classList.add(ok ? 'ok' : 'ko'); check.hidden = true;
      feedback(ok, it);
    };
    draw();
  }
  function feedback(ok, it) {
    if (ok) Q.correct++; else Q.mistakes.push(it);
    const ans = it.type === 'order' ? it.full : it.answer;
    const fb = $('#fb');
    const praise = ['Excellent !', 'Bravo !', 'Parfait !', 'Très bien !', 'Exact !'];
    fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `
      <div class="fb-inner">
        <div class="fb-text">
          <p class="fb-title">${ok ? praise[Math.floor(Math.random() * praise.length)] : 'Pas tout à fait…'}</p>
          ${!ok || it.type === 'order' ? `<p class="fb-answer">${ok ? '' : 'Bonne réponse : '}${isAr(ans) ? arSpan(ans) : esc(ans)}
            ${isAr(ans) ? `<button class="say sm" data-say="${esc(ans)}" aria-label="Écouter">${ICON.speaker}</button>` : ''}</p>` : ''}
        </div>
        <button class="btn ${ok ? 'primary' : 'danger'}" id="next">Continuer</button>
      </div>`;
    fb.hidden = false;
    if (!ok && navigator.vibrate) navigator.vibrate(40);
    const nextBtn = $('#next');
    nextBtn.onclick = nextQ;
    nextBtn.focus({ preventScroll: true });
  }
  function nextQ() {
    if (!Q) return;
    Q.i++;
    if (Q.i >= Q.items.length) finishQuiz(); else { renderQ(); window.scrollTo(0, 0); }
  }
  function finishQuiz() {
    const n = Q.items.length, c = Q.correct, pct = Math.round(c / n * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    let xp = c * 10, firstPass = false, passed = pct >= 60;
    if (!Q.meta.alpha) {
      const k = lkey(Q.meta.t, Q.meta.l), st = S.lessons[k] || {};
      if (passed && !st.done) { firstPass = true; xp += 30; }
      S.lessons[k] = { ...st, seen: true, done: !!(st.done || passed), best: Math.max(st.best || 0, pct), stars: Math.max(st.stars || 0, stars) };
      if (passed) addLessonToSRS(Q.meta.t, Q.meta.l);
    } else S.alphaBest = Math.max(S.alphaBest || 0, pct);
    addXP(xp);
    const msg = pct >= 90 ? ['مُمْتَازٌ', 'Excellent travail !'] : pct >= 70 ? ['أَحْسَنْتَ', 'Très bien !'] : pct >= 50 ? ['جَيِّدٌ', 'Pas mal, continue !'] : ['حَاوِلْ مَرَّةً أُخْرَى', 'Relis la leçon et réessaie.'];
    const nx = !Q.meta.alpha && adjacent(Q.meta.t, Q.meta.l, 1);
    const meta = Q.meta, mistakes = Q.mistakes;
    document.body.classList.remove('in-quiz');
    app.innerHTML = `
      <section class="result card">
        <div class="ring big ${pct >= 60 ? 'good' : ''}" style="--p:${pct}"><span>${pct}%</span></div>
        <p class="result-ar">${arSpan(msg[0])}</p>
        <h1>${msg[1]}</h1>
        <p class="stars-big">${starsHtml(stars)}</p>
        <p class="muted">${c} bonne${c > 1 ? 's' : ''} réponse${c > 1 ? 's' : ''} sur ${n} · <b>+${xp} XP</b>${firstPass ? ' · leçon validée, mots ajoutés à la révision' : ''}</p>
        <div class="result-actions">
          <button class="btn" id="retry">Recommencer</button>
          ${meta.alpha ? '<a class="btn primary" href="#/alphabet">Retour à l\'alphabet</a>'
            : passed && nx ? `<a class="btn primary" href="#/lesson/${nx[0]}/${nx[1]}">Leçon suivante ${ICON.right}</a>`
            : `<a class="btn primary" href="#/lesson/${meta.t}/${meta.l}">Revoir la leçon</a>`}
        </div>
      </section>
      ${mistakes.length ? `<section class="card">
        <h2 class="card-title">À revoir</h2>
        <ul class="mistakes">${mistakes.map(it => {
          const ans = it.type === 'order' ? it.full : it.answer;
          const q = it.type === 'order' ? it.prompt : it.big ? `${it.prompt} ${it.big}` : it.listen ? `Mot entendu` : it.prompt;
          return `<li><span class="m-q">${rich(q)}</span><span class="m-a">${isAr(ans) ? arSpan(ans) : esc(ans)}</span></li>`;
        }).join('')}</ul>
      </section>` : ''}`;
    Q = null;
    $('#retry').onclick = () => { window.scrollTo(0, 0); meta.alpha ? startQuiz(buildAlphaQuiz(), meta) : startQuiz(buildQuiz(meta.t, meta.l), meta); };
  }

  /* ---------------- Révision ---------------- */
  function viewReview(force) {
    let keys = dueKeys(), mode = 'due';
    if (!keys.length && force) { keys = Object.keys(S.srs).filter(srsWord); mode = 'free'; }
    if (!keys.length) {
      const all = Object.values(S.srs);
      const nextDue = all.length ? Math.min(...all.map(x => x.due)) : null;
      app.innerHTML = `
        <header class="page-head plain"><div><p class="kicker">${arSpan('الْمُرَاجَعَةُ')}</p><h1>Révision</h1></div></header>
        <div class="empty card">
          ${all.length
            ? `<p>Rien à réviser pour l'instant, bravo ! Prochaine révision : <b>${new Date(nextDue).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</b>.</p>
               <button class="btn primary" id="force">Réviser quand même (${all.length} mots)</button>`
            : `<p>Ta pile de révision est vide. Termine les exercices d'une leçon (60 % minimum) pour y ajouter son vocabulaire.</p>
               <a class="btn primary" href="#/">Choisir une leçon</a>`}
        </div>`;
      const f = $('#force'); if (f) f.onclick = () => viewReview(true);
      return;
    }
    R = { queue: shuffle(keys).slice(0, 30), mode, done: 0, ok: 0, total: 0 };
    R.total = R.queue.length;
    renderReviewCard();
  }
  function renderReviewCard() {
    if (!R) return;
    if (!R.queue.length) {
      app.innerHTML = `<section class="result card">
        <p class="result-ar">${arSpan('بَارَكَ اللّٰهُ فِيكَ')}</p>
        <h1>Révision terminée</h1>
        <p class="muted">${R.ok} mot${R.ok > 1 ? 's' : ''} retrouvé${R.ok > 1 ? 's' : ''} du premier coup sur ${R.total}.</p>
        <div class="result-actions"><a class="btn primary" href="#/">Retour à l'accueil</a></div>
      </section>`;
      R = null; return;
    }
    const w = srsWord(R.queue[0]);
    const box = S.srs[w.k].box;
    app.innerHTML = `
      <header class="page-head plain"><div><p class="kicker">${arSpan('الْمُرَاجَعَةُ')}</p><h1>Révision ${R.mode === 'free' ? 'libre' : 'du jour'}</h1></div>
        <span class="pill">${R.queue.length} restant${R.queue.length > 1 ? 's' : ''}</span></header>
      <section class="card fc-wrap">
        <div class="flashcard" id="rc" tabindex="0" role="button" aria-label="Carte : touche pour retourner">
          <div class="fc-inner">
            <div class="fc-face fc-front"><p class="ar fc-ar" lang="ar" dir="rtl">${esc(A(w.ar))}</p><span class="hint">${ICON.flip} touche pour retourner</span></div>
            <div class="fc-face fc-back"><p class="fc-fr">${esc(w.fr)}</p>${w.t ? `<a class="small" href="#/lesson/${w.t}/${w.l}">Tome ${w.t} · Leçon ${w.l}</a>` : '<span class="small">Dictionnaire</span>'}</div>
          </div>
        </div>
        <div class="fc-controls">
          <button class="icon-btn big" data-say="${esc(w.ar)}" aria-label="Écouter">${ICON.speaker}</button>
          <span class="fc-count">Niveau ${box}</span>
        </div>
      </section>
      <div class="review-actions" id="ra"><button class="btn primary block" id="reveal">Voir la réponse</button></div>`;
    const rc = $('#rc');
    const reveal = () => {
      rc.classList.add('flipped');
      $('#ra').innerHTML = `<button class="btn danger" id="ko">À revoir</button><button class="btn primary" id="ok">Je savais</button>`;
      $('#ko').onclick = () => grade(false);
      $('#ok').onclick = () => grade(true);
    };
    rc.onclick = () => { if (!rc.classList.contains('flipped')) reveal(); else rc.classList.remove('flipped'); };
    $('#reveal').onclick = reveal;
  }
  function grade(ok) {
    const k = R.queue.shift(), s = S.srs[k];
    if (R.mode === 'due') {
      if (ok) { s.box = Math.min(s.box + 1, INTERVALS.length - 1); s.due = Date.now() + INTERVALS[s.box] * DAY; }
      else { s.box = 1; s.due = Date.now() + DAY; R.queue.push(k); }
    } else if (!ok) { s.box = 1; s.due = Math.min(s.due, Date.now() + DAY); }
    if (ok) { R.ok++; addXP(2); } else save();
    R.done++;
    renderReviewCard();
  }

  /* ---------------- Dictionnaire ---------------- */
  let DICT = null, DICT_IDX = null;
  function dict() {
    if (DICT) return DICT;
    const map = new Map();
    const add = (ar, fr, cat, ref) => {
      ar = ar.trim(); fr = fr.trim();
      if (!ar || !fr) return;
      let e = map.get(ar);
      if (!e) { e = { ar, fr: [], cats: [], ref: null }; map.set(ar, e); }
      if (!e.fr.includes(fr)) e.fr.push(fr);
      if (!e.cats.includes(cat)) e.cats.push(cat);
      if (ref && !e.ref) e.ref = ref;
    };
    tomes.forEach(T => T.lessons.forEach((L, li) => L.v.forEach(v => add(v[0], v[1], `Cours · ${T.title}`, [T.id, li + 1]))));
    (D.dico || []).forEach(([cat, txt]) => txt.split('\n').forEach(line => {
      const i = line.indexOf('|');
      if (i > 0) add(line.slice(0, i), line.slice(i + 1), cat);
    }));
    DICT = [...map.values()].map(e => { const fr = e.fr.join(' ; '); return { ...e, fr, na: norm(e.ar), nf: norm(fr) }; });
    return DICT;
  }
  function dictIndex() { if (!DICT_IDX) DICT_IDX = new Map(dict().map(e => [e.ar, e])); return DICT_IDX; }
  const dictCats = () => [...new Set(dict().flatMap(e => e.cats))];
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function searchDict(q) {
    const n = norm(q.trim());
    if (!n) return [];
    const ar = isAr(q);
    const vs = ar ? [...new Set([n, n.replace(/^ال/, '')])].filter(Boolean) : [n];
    const out = [];
    for (const e of dict()) {
      let best = 99;
      if (ar) {
        const forms = e.na.split('/').map(x => x.trim()).flatMap(f => [f, f.replace(/^ال/, '')]);
        for (const v of vs) {
          if (forms.includes(v)) best = 0;
          else if (forms.some(f => f.startsWith(v))) best = Math.min(best, 1);
          else if (e.na.includes(v)) best = Math.min(best, 2);
        }
      } else {
        const parts = e.nf.split(/\s*[;,]\s*/).map(p => p.replace(/\s*\(.*?\)\s*/g, ' ').trim());
        if (parts.includes(n) || parts.some(p => p.replace(/^(le|la|les|l'|un|une) ?/, '') === n)) best = 0;
        else if (new RegExp(`(^|[\\s'(])${reEsc(n)}`).test(e.nf)) best = 1;
        else if (e.nf.includes(n)) best = 2;
      }
      if (best < 99) out.push([best, e]);
    }
    return out.sort((a, b) => a[0] - b[0] || a[1].ar.length - b[1].ar.length).map(x => x[1]);
  }
  function dictRow(e) {
    const on = !!S.srs['d:' + e.ar];
    return `<li class="dict-row">
      <button class="say sm" data-say="${esc(e.ar)}" aria-label="Écouter">${ICON.speaker}</button>
      <div class="d-main">${arSpan(e.ar, 'ar d-ar')}<span class="d-fr">${esc(e.fr)}</span>
        <span class="d-meta">${e.cats.map(c => `<span class="tag">${esc(c)}</span>`).join('')}${e.ref ? `<a class="tag link" href="#/lesson/${e.ref[0]}/${e.ref[1]}">Tome ${e.ref[0]}, leçon ${e.ref[1]}</a>` : ''}</span></div>
      ${e.ref ? '' : `<button class="add-btn ${on ? 'on' : ''}" data-add="${esc(e.ar)}" title="Ajouter à ma révision" aria-label="Ajouter à ma révision">${on ? ICON.check : '+'}</button>`}
    </li>`;
  }
  function extLinks(q) {
    const ar = isAr(q);
    const w = encodeURIComponent(ar ? q.replace(HARAKAT, '').trim() : q.trim().toLowerCase());
    const links = ar
      ? [['Wiktionnaire', `https://fr.wiktionary.org/wiki/${w}`], ['Almaany', `https://www.almaany.com/fr/dict/ar-fr/${w}/`], ['Reverso', `https://dictionnaire.reverso.net/arabe-francais/${w}`]]
      : [['Wiktionnaire', `https://fr.wiktionary.org/wiki/${w}`], ['Almaany', `https://www.almaany.com/fr/dict/fr-ar/${w}/`], ['Reverso', `https://dictionnaire.reverso.net/francais-arabe/${w}`]];
    return `<span class="small muted">Ouvrir aussi dans :</span> ${links.map(([n, u]) => `<a class="chip-btn" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join(' ')}`;
  }
  function viewDico(initial) {
    let cat = null;
    app.innerHTML = `
      <header class="page-head plain"><div><p class="kicker">${arSpan('الْقَامُوسُ')}</p><h1>Dictionnaire</h1>
        <p class="muted">${dict().length} mots d'arabe littéraire disponibles hors ligne. Pour tous les autres mots, la recherche en ligne interroge le Wiktionnaire.</p></div></header>
      <form class="search-bar" id="dform" role="search">
        <input type="search" id="q" placeholder="Un mot en arabe ou en français…" autocomplete="off" enterkeyhint="search" aria-label="Rechercher un mot">
        <button class="btn primary" type="submit">Chercher</button>
      </form>
      <div id="dres"></div>`;
    const input = $('#q'), out = $('#dres');
    const browse = () => {
      const all = dict(), cats = dictCats();
      const day = all[Math.floor(Date.now() / DAY) % all.length];
      out.innerHTML = `
        <section class="card word-day"><p class="kicker">Mot du jour</p>
          <div class="wd">${arSpan(day.ar, 'ar wd-ar')}<button class="say" data-say="${esc(day.ar)}" aria-label="Écouter">${ICON.speaker}</button></div>
          <p class="wd-fr">${esc(day.fr)}</p></section>
        <h2 class="section-title">Parcourir par thème</h2>
        <div class="filters" id="cats">${cats.map(c => `<button class="chip-btn ${c === cat ? 'active' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
        <ul class="dict-list" id="clist"></ul>`;
      const drawCat = () => {
        $('#clist').innerHTML = cat ? dict().filter(e => e.cats.includes(cat)).map(dictRow).join('') : '<li class="muted small">Choisis un thème pour afficher ses mots.</li>';
      };
      $('#cats').onclick = e => {
        const b = e.target.closest('[data-c]'); if (!b) return;
        cat = b.dataset.c; $$('#cats .chip-btn').forEach(x => x.classList.toggle('active', x === b)); drawCat();
      };
      drawCat();
    };
    const local = q => {
      const list = searchDict(q);
      out.innerHTML = `
        <p class="small muted">${list.length} résultat${list.length > 1 ? 's' : ''} dans le dictionnaire de l'appli</p>
        ${list.length ? `<ul class="dict-list">${list.slice(0, 80).map(dictRow).join('')}</ul>` : ''}
        <section class="card online">
          <h2 class="card-title">Recherche en ligne</h2>
          <div id="wkres"><button class="btn primary" id="wk">Chercher « ${esc(q)} » dans le Wiktionnaire</button></div>
          <div class="ext">${extLinks(q)}</div>
        </section>`;
      $('#wk').onclick = () => onlineSearch(q);
    };
    let timer;
    const run = q => { clearTimeout(timer); input.value = q; local(q); onlineSearch(q); };
    input.oninput = () => { clearTimeout(timer); timer = setTimeout(() => { const q = input.value.trim(); q ? local(q) : browse(); }, 160); };
    $('#dform').onsubmit = e => { e.preventDefault(); clearTimeout(timer); const q = input.value.trim(); if (q) { run(q); input.blur(); } };
    out.onclick = e => {
      const add = e.target.closest('[data-add]');
      if (add) {
        const k = 'd:' + add.dataset.add;
        if (S.srs[k]) { delete S.srs[k]; add.classList.remove('on'); add.innerHTML = '+'; toast('Retiré de ta révision.'); }
        else { S.srs[k] = { box: 0, due: Date.now() }; add.classList.add('on'); add.innerHTML = ICON.check; toast('Ajouté à ta révision.'); }
        save(); return;
      }
      const s = e.target.closest('[data-search]');
      if (s) { run(s.dataset.search); window.scrollTo(0, 0); }
    };
    if (initial) run(initial); else browse();
  }

  /* --- Recherche en ligne (Wiktionnaire, API publique) --- */
  const WK = 'https://fr.wiktionary.org/w/api.php?format=json&formatversion=2&origin=*';
  async function wiktParse(page) {
    const r = await fetch(`${WK}&action=parse&redirects=1&prop=text&page=${encodeURIComponent(page)}`);
    const j = await r.json();
    return j.error || !j.parse ? null : { title: j.parse.title, html: j.parse.text };
  }
  async function wiktSuggest(q) {
    const r = await fetch(`${WK}&action=opensearch&limit=10&namespace=0&search=${encodeURIComponent(q)}`);
    const j = await r.json();
    return (j[1] || []).slice(0, 10);
  }
  function langSection(doc, name) {
    const h2 = [...doc.querySelectorAll('h2')].find(h => h.textContent.replace(/\s+/g, ' ').trim().startsWith(name));
    if (!h2) return null;
    const head = h2.closest('.mw-heading') || h2;
    const sec = h2.closest('section');
    if (sec && head.parentElement === sec) return [...sec.children].filter(x => x !== head);
    const nodes = [];
    let n = head.nextElementSibling;
    while (n && !(n.matches('h2, .mw-heading2') || n.querySelector(':scope > h2'))) { nodes.push(n); n = n.nextElementSibling; }
    return nodes;
  }
  const wkCredit = t => `<p class="wk-credit small muted">Source : <a href="https://fr.wiktionary.org/wiki/${encodeURIComponent(t)}" target="_blank" rel="noopener">Wiktionnaire, « ${esc(t)} »</a> (licence CC BY-SA 4.0).</p>`;
  const SKIP = /^(Étymologie|Prononciation|Voir aussi|Références|Synonymes|Antonymes|Dérivés|Apparentés|Anagrammes|Variantes|Vocabulaire|Hyperonymes|Hyponymes|Traductions|Notes|Forme)/i;
  function renderArabicEntry(doc, title) {
    const nodes = langSection(doc, 'Arabe');
    if (!nodes) return `<p>La page « ${esc(title)} » existe mais ne contient pas d'entrée en arabe.</p>${wkCredit(title)}`;
    const blocks = [];
    let cur = null;
    nodes.flatMap(n => [n, ...n.querySelectorAll('h3, h4, ol, p')]).filter(el => el.matches('h3, h4, ol, p')).forEach(el => {
      if (el.matches('h3, h4')) {
        const t = el.textContent.replace(/\s+/g, ' ').trim();
        cur = SKIP.test(t) ? null : { type: t, head: '', defs: [] };
        if (cur) blocks.push(cur);
      } else if (cur && el.matches('p') && !cur.head && !cur.defs.length) {
        cur.head = el.textContent.replace(/\s+/g, ' ').trim();
      } else if (cur && el.matches('ol') && !el.parentElement.closest('ol')) {
        [...el.children].forEach(li => {
          const c = li.cloneNode(true);
          c.querySelectorAll('ul, dl, ol').forEach(x => x.remove());
          const t = c.textContent.replace(/\s+/g, ' ').trim();
          if (t) cur.defs.push(t);
        });
      }
    });
    const shown = blocks.filter(b => b.defs.length).slice(0, 5);
    if (!shown.length) return `<p>Entrée arabe trouvée, mais sans définition lisible ici.</p>${wkCredit(title)}`;
    return `<div class="wk">${shown.map(b => `<div class="wk-block"><p class="wk-type">${esc(b.type)}</p>
      ${b.head ? `<p class="wk-head">${rich(b.head)} <button class="say sm" data-say="${esc(title)}" aria-label="Écouter">${ICON.speaker}</button></p>` : ''}
      <ol>${b.defs.slice(0, 8).map(d => `<li>${rich(d)}</li>`).join('')}</ol></div>`).join('')}</div>${wkCredit(title)}`;
  }
  function renderFrenchEntry(doc, title) {
    const nodes = langSection(doc, 'Français') || [doc.body];
    const words = [];
    nodes.flatMap(n => [n, ...n.querySelectorAll('[lang="ar"]')]).forEach(el => {
      if (!el.matches('[lang="ar"]')) return;
      const t = el.textContent.trim();
      if (t && isAr(t) && t.length < 40 && !words.includes(t)) words.push(t);
    });
    if (!words.length) return `<p>Pas de traduction arabe trouvée pour « ${esc(title)} » dans le Wiktionnaire.</p>${wkCredit(title)}`;
    return `<p class="small muted">Traductions en arabe proposées par le Wiktionnaire. Touche un mot pour voir sa définition :</p>
      <div class="wk-trad">${words.slice(0, 16).map(w => `<button class="trad" data-search="${esc(w)}">${arSpan(w)}</button>`).join('')}</div>${wkCredit(title)}`;
  }
  async function onlineSearch(q) {
    const box = $('#wkres');
    if (!box) return;
    if (!navigator.onLine) { box.innerHTML = '<p>Tu es hors ligne : la recherche en ligne est indisponible.</p>'; return; }
    box.innerHTML = '<p class="small muted loading">Recherche dans le Wiktionnaire…</p>';
    const ar = isAr(q);
    const page = ar ? q.replace(HARAKAT, '').replace(/ـ/g, '').trim() : q.trim().toLowerCase();
    try {
      let data = await wiktParse(page);
      if (!data && !ar && page !== q.trim()) data = await wiktParse(q.trim());
      if (!$('#wkres')) return;
      if (!data) {
        const sug = await wiktSuggest(page);
        box.innerHTML = `<p>Aucune page « ${esc(page)} » dans le Wiktionnaire.</p>${sug.length ? `<p class="small muted">Suggestions :</p>
          <div class="filters">${sug.map(x => `<button class="chip-btn" data-search="${esc(x)}">${isAr(x) ? arSpan(x, 'ar-in') : esc(x)}</button>`).join('')}</div>` : ''}`;
        return;
      }
      const doc = new DOMParser().parseFromString(data.html, 'text/html');
      doc.querySelectorAll('.mw-editsection, sup.reference, style, script, .mw-empty-elt').forEach(n => n.remove());
      box.innerHTML = ar ? renderArabicEntry(doc, data.title) : renderFrenchEntry(doc, data.title);
    } catch (err) {
      if ($('#wkres')) box.innerHTML = "<p>La recherche en ligne n'a pas abouti. Vérifie ta connexion ou utilise les liens ci-dessous.</p>";
    }
  }

  /* ---------------- Jeux ---------------- */
  const GAME_SRC = [['tout', 'Tout le parcours'], ['t1', 'Tome 1'], ['t2', 'Tome 2'], ['t3', 'Tome 3'], ['appris', 'Mes mots en révision'], ['dico', 'Dictionnaire']];
  const GAMES = [
    { id: 'memory', name: 'Memory', ar: 'لُعْبَةُ الذَّاكِرَةِ', desc: 'Retourne les cartes et retrouve les paires arabe – français.', best: v => `Record : ${v} coups` },
    { id: 'chrono', name: 'Chrono 60 s', ar: 'سِبَاقُ الْوَقْتِ', desc: 'Un maximum de bonnes réponses en une minute.', best: v => `Record : ${v} points` },
    { id: 'lettres', name: 'Lettres mélangées', ar: 'الْحُرُوفُ الْمُبَعْثَرَةُ', desc: 'Reconstitue le mot arabe lettre par lettre.', best: v => `Record : ${v} / 8` },
    { id: 'vf', name: 'Vrai ou faux', ar: 'صَوَابٌ أَمْ خَطَأٌ', desc: 'La traduction est-elle juste ? 45 secondes, réponds vite !', best: v => `Record : ${v} points` }
  ];
  function gamePool() {
    const src = S.gameSrc || 'tout';
    let list;
    if (src === 'appris') list = Object.keys(S.srs).map(srsWord).filter(Boolean).map(w => [w.ar, w.fr]);
    else if (src === 'dico') list = dict().map(e => [e.ar, e.fr]);
    else if (/^t\d$/.test(src)) list = (getTome(+src[1]) || { lessons: [] }).lessons.flatMap(L => L.v);
    else list = tomes.flatMap(T => T.lessons.flatMap(L => L.v));
    const seen = new Set();
    return list.filter(([a, f]) => {
      const k = norm(f);
      if (seen.has(k) || f.length > 34 || a.length > 30) return false;
      seen.add(k); return true;
    });
  }
  function viewJeux() {
    const n = gamePool().length, few = n < 8, games = S.games || {};
    app.innerHTML = `
      <header class="page-head plain"><div><p class="kicker">${arSpan('الْأَلْعَابُ')}</p><h1>Jeux</h1>
        <p class="muted">Révise en t'amusant. Choisis d'abord les mots à utiliser.</p></div></header>
      <div class="filters" id="src">${GAME_SRC.map(([v, l]) => `<button class="chip-btn ${(S.gameSrc || 'tout') === v ? 'active' : ''}" data-v="${v}">${l}</button>`).join('')}</div>
      <p class="small muted">${n} mots disponibles${few ? '. Il en faut au moins 8 : valide des leçons ou choisis une autre source.' : '.'}</p>
      <div class="game-grid">
        ${GAMES.map(g => `<a class="game-card ${few ? 'disabled' : ''}" href="${few ? '#/jeux' : '#/jeu/' + g.id}">
          <span class="g-ar">${arSpan(g.ar)}</span><b>${g.name}</b><span class="muted small">${g.desc}</span>
          <span class="g-best">${games[g.id] != null ? g.best(games[g.id]) : 'Pas encore joué'}</span></a>`).join('')}
        <a class="game-card" href="#/quiz/alpha"><span class="g-ar">${arSpan('أ ب ت')}</span><b>Quiz alphabet</b>
          <span class="muted small">Reconnais les lettres et leurs noms.</span><span class="g-best">${S.alphaBest ? `Record : ${S.alphaBest} %` : 'Pas encore joué'}</span></a>
      </div>`;
    $('#src').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; S.gameSrc = b.dataset.v; save(); viewJeux(); };
  }
  function gameShell(title, inner) {
    app.innerHTML = `<div class="quiz game">
      <div class="quiz-top"><a href="#/jeux" class="icon-btn" aria-label="Quitter">${ICON.close}</a><h1 class="g-title">${title}</h1></div>
      <div id="gbody">${inner}</div></div>`;
  }
  function gameOver(id, title, line, score, lowerIsBetter, xp) {
    stopTimers();
    S.games = S.games || {};
    const old = S.games[id];
    const rec = old == null || (lowerIsBetter ? score < old : score > old);
    if (rec) S.games[id] = score;
    addXP(xp);
    document.body.classList.remove('in-quiz');
    app.innerHTML = `<section class="result card">
      <p class="result-ar">${arSpan(rec ? 'رَقْمٌ قِيَاسِيٌّ جَدِيدٌ' : 'أَحْسَنْتَ')}</p>
      <h1>${title}</h1>
      <p class="big-score">${line}</p>
      <p class="muted">${rec ? 'Nouveau record !' : `Ton record : ${S.games[id]}`} · <b>+${xp} XP</b></p>
      <div class="result-actions"><button class="btn primary" id="again">Rejouer</button><a class="btn" href="#/jeux">Autres jeux</a></div>
    </section>`;
    $('#again').onclick = () => playGame(id);
  }
  function playGame(id) {
    stopTimers();
    const pool = gamePool();
    const fn = { memory: gMemory, chrono: gChrono, lettres: gLettres, vf: gVF }[id];
    if (!fn || pool.length < 8) { location.hash = '#/jeux'; return; }
    document.body.classList.add('in-quiz');
    window.scrollTo(0, 0);
    fn(pool);
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function gMemory(pool) {
    const words = shuffle(pool).slice(0, 6);
    const cards = shuffle(words.flatMap((w, i) => [{ i, ar: true, t: w[0] }, { i, ar: false, t: w[1] }]));
    let open = [], found = 0, moves = 0, lock = false;
    const t0 = Date.now();
    gameShell('Memory', `<p class="g-stats"><span id="mv">0 coup</span> · <span id="pf">0 / 6 paires</span></p>
      <div class="mem-grid">${cards.map((c, k) => `<button class="mem" data-k="${k}" aria-label="Carte ${k + 1}">
        <span class="mem-in"><span class="mem-face mem-back"></span><span class="mem-face mem-front">${c.ar ? arSpan(c.t, 'ar mem-ar') : `<span class="mem-fr">${esc(c.t)}</span>`}</span></span></button>`).join('')}</div>`);
    $('.mem-grid').onclick = e => {
      const b = e.target.closest('.mem');
      if (!b || lock || b.classList.contains('up')) return;
      const c = cards[+b.dataset.k];
      b.classList.add('up'); open.push([b, c]);
      if (c.ar) speak(c.t);
      if (open.length < 2) return;
      moves++; $('#mv').textContent = `${moves} coup${moves > 1 ? 's' : ''}`;
      const [[b1, c1], [b2, c2]] = open; open = [];
      if (c1.i === c2.i && c1.ar !== c2.ar) {
        found++; b1.classList.add('ok'); b2.classList.add('ok');
        $('#pf').textContent = `${found} / 6 paires`;
        if (found === 6) setTimeout(() => gameOver('memory', 'Toutes les paires trouvées !', `${moves} coups · ${Math.round((Date.now() - t0) / 1000)} s`, moves, true, 30), 800);
      } else {
        lock = true;
        setTimeout(() => { b1.classList.remove('up'); b2.classList.remove('up'); lock = false; }, 950);
      }
    };
  }

  function gChrono(pool) {
    const DUR = 60;
    let left = DUR, score = 0, total = 0;
    gameShell('Chrono 60 s', `<div class="timer"><span id="tbar"></span></div>
      <p class="g-stats"><b id="sc">0</b> point(s) · <span id="tl">${DUR} s</span></p><div id="cq"></div>`);
    const next = () => {
      if (!$('#cq') || left <= 0) return;
      const w = pick(pool), toFr = Math.random() < 0.5;
      const opts = shuffle([w, ...shuffle(pool.filter(x => x !== w)).slice(0, 3)]);
      $('#cq').innerHTML = `<p class="q-kind">${toFr ? 'Que signifie…' : 'Comment dit-on…'}</p>
        <div class="q-big">${toFr ? arSpan(w[0], 'ar q-big-ar') : `<span class="fr-big">${esc(w[1])}</span>`}</div>
        <div class="options">${opts.map((o, j) => `<button class="opt" data-j="${j}"><span class="key">${j + 1}</span>${toFr ? `<span>${esc(o[1])}</span>` : arSpan(o[0], 'ar opt-ar')}</button>`).join('')}</div>`;
      $('#cq .options').onclick = e => {
        const b = e.target.closest('[data-j]');
        if (!b || b.disabled || left <= 0) return;
        const ok = opts[+b.dataset.j] === w;
        total++;
        if (ok) { score++; b.classList.add('correct'); }
        else { b.classList.add('wrong'); $$('#cq .opt')[opts.indexOf(w)].classList.add('correct'); if (navigator.vibrate) navigator.vibrate(40); }
        $('#sc').textContent = score;
        $$('#cq .opt').forEach(x => { x.disabled = true; });
        setTimeout(next, ok ? 250 : 900);
      };
    };
    gameKeys = e => { if (/^[1-4]$/.test(e.key)) { const o = $$('#cq .opt')[+e.key - 1]; if (o) o.click(); } };
    next();
    gameTimer = setInterval(() => {
      left--;
      if ($('#tl')) { $('#tl').textContent = `${left} s`; $('#tbar').style.width = `${left / DUR * 100}%`; }
      if (left <= 0) gameOver('chrono', 'Temps écoulé !', `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} sur ${total}`, score, false, score * 3);
    }, 1000);
  }

  function gLettres(pool) {
    const clean = s => s.replace(HARAKAT, '').replace(/ـ/g, '');
    let cand = shuffle(pool.filter(w => { const s = clean(w[0]); return !/[\s/؟!.]/.test(s) && s.length >= 3 && s.length <= 7; }));
    if (cand.length < 4) cand = shuffle(tomes.flatMap(T => T.lessons.flatMap(L => L.v)).filter(w => { const s = clean(w[0]); return !/[\s/]/.test(s) && s.length >= 3 && s.length <= 7; }));
    const rounds = cand.slice(0, 8);
    let r = 0, score = 0;
    gameShell('Lettres mélangées', `<p class="g-stats"><span id="rn"></span> · <b id="sc">0</b> point(s)</p><div id="lq"></div>`);
    const round = () => {
      if (!$('#lq')) return;
      if (r >= rounds.length) { gameOver('lettres', 'Partie terminée', `${score} mot${score > 1 ? 's' : ''} trouvé${score > 1 ? 's' : ''} sur ${rounds.length}`, score, false, score * 8); return; }
      const w = rounds[r], target = Array.from(clean(w[0]));
      let tiles = shuffle(target.map(ch => ({ ch })));
      for (let k = 0; k < 6 && tiles.map(t => t.ch).join('') === target.join(''); k++) tiles = shuffle(tiles);
      const picked = [];
      let done = false;
      $('#rn').textContent = `Mot ${r + 1} / ${rounds.length}`;
      $('#lq').innerHTML = `<p class="q-kind">Écris en arabe</p><h2 class="q-prompt">${esc(w[1])}</h2>
        <div class="l-answer" id="la" dir="rtl" lang="ar"></div>
        <div class="order-bank" id="lb" dir="rtl"></div>
        <div class="btn-row center">
          <button class="btn" id="lerase">⌫ Effacer</button>
          <button class="btn" id="lhint">💡 Indice</button>
          <button class="btn" data-say="${esc(w[0])}">${ICON.speaker}<span>Écouter</span></button>
        </div>
        <div id="lfb"></div>`;
      const draw = () => {
        $('#la').innerHTML = picked.length ? esc(picked.map(t => t.ch).join('')) : '<span class="placeholder">Touche les lettres dans l\'ordre</span>';
        $('#lb').innerHTML = tiles.map((t, j) => `<button class="tok l-tile" data-j="${j}" lang="ar" ${picked.includes(t) ? 'disabled' : ''}>${esc(t.ch)}</button>`).join('');
      };
      const finish = ok => {
        done = true;
        if (ok) score++;
        $('#sc').textContent = score;
        $('#la').classList.add(ok ? 'ok' : 'ko');
        $('#lfb').innerHTML = `<p class="fb-line ${ok ? 'good' : 'bad'}">${ok ? 'Bravo ! ' : 'La bonne réponse : '}${arSpan(w[0])}</p>
          <button class="btn primary block" id="lnext">${r + 1 < rounds.length ? 'Mot suivant' : 'Voir le résultat'}</button>`;
        speak(w[0]);
        $('#lnext').onclick = () => { r++; round(); };
      };
      $('#lb').onclick = e => {
        const b = e.target.closest('[data-j]');
        if (!b || done) return;
        picked.push(tiles[+b.dataset.j]); draw();
        if (picked.length === target.length) finish(picked.map(t => t.ch).join('') === target.join(''));
      };
      $('#lerase').onclick = () => { if (!done && picked.length) { picked.pop(); draw(); } };
      $('#lhint').onclick = () => {
        if (done) return;
        let k = 0;
        while (k < picked.length && picked[k].ch === target[k]) k++;
        picked.length = k;
        const t = tiles.find(x => !picked.includes(x) && x.ch === target[k]);
        if (t) picked.push(t);
        draw();
        if (picked.length === target.length) finish(true);
      };
      draw();
    };
    round();
  }

  function gVF(pool) {
    const DUR = 45;
    let left = DUR, score = 0, streak = 0, cur = null;
    gameShell('Vrai ou faux', `<div class="timer"><span id="tbar"></span></div>
      <p class="g-stats"><b id="sc">0</b> point(s) · <span id="combo">×1</span> · <span id="tl">${DUR} s</span></p>
      <div class="vf-card" id="vfc"></div>
      <div class="vf-btns"><button class="btn danger" id="vff">✗ Faux</button><button class="btn primary" id="vft">✓ Vrai</button></div>
      <p class="small muted center">5 bonnes réponses d'affilée = points doublés</p>`);
    const next = () => {
      if (!$('#vfc') || left <= 0) return;
      const w = pick(pool), truth = Math.random() < 0.5;
      let fr = w[1];
      if (!truth) { let o; do { o = pick(pool); } while (o === w || o[1] === w[1]); fr = o[1]; }
      cur = { truth, w };
      const c = $('#vfc');
      c.className = 'vf-card';
      c.innerHTML = `${arSpan(w[0], 'ar vf-ar')}<span class="vf-eq">=</span><span class="vf-fr">${esc(fr)}</span>`;
    };
    const answer = v => {
      if (!cur || left <= 0) return;
      const ok = v === cur.truth;
      if (ok) { streak++; score += streak >= 5 ? 2 : 1; }
      else { streak = 0; if (navigator.vibrate) navigator.vibrate(40); }
      $('#sc').textContent = score;
      $('#combo').textContent = streak >= 5 ? '×2 🔥' : '×1';
      const c = $('#vfc');
      c.classList.add(ok ? 'ok' : 'ko');
      if (!ok) c.insertAdjacentHTML('beforeend', `<span class="vf-sol">${cur.truth ? "C'était vrai !" : `Bonne traduction : ${esc(cur.w[1])}`}</span>`);
      cur = null;
      setTimeout(next, ok ? 300 : 1300);
    };
    $('#vft').onclick = () => answer(true);
    $('#vff').onclick = () => answer(false);
    gameKeys = e => {
      const k = e.key.toLowerCase();
      if (k === 'arrowright' || k === 'v') answer(true);
      if (k === 'arrowleft' || k === 'f') answer(false);
    };
    next();
    gameTimer = setInterval(() => {
      left--;
      if ($('#tl')) { $('#tl').textContent = `${left} s`; $('#tbar').style.width = `${left / DUR * 100}%`; }
      if (left <= 0) gameOver('vf', 'Temps écoulé !', `${score} point${score > 1 ? 's' : ''}`, score, false, score * 2);
    }, 1000);
  }

  /* ---------------- Alphabet ---------------- */
  function viewAlphabet() {
    const L = D.alphabet;
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Accueil</a><span>›</span><span>Alphabet</span></nav>
      <header class="page-head" style="--tc:#8a6d1f">
        <div><p class="kicker">${arSpan('الْحُرُوفُ الْهِجَائِيَّةُ')}</p><h1>Niveau 0 · L'alphabet</h1>
        <p class="muted">L'arabe s'écrit de droite à gauche. Les lettres changent de forme selon leur position dans le mot. Touche une lettre pour l'écouter et voir ses formes.</p></div>
        <a class="btn primary" href="#/quiz/alpha">Quiz alphabet</a>
      </header>
      <div class="letter-grid">
        ${L.map((x, i) => `<button class="letter" data-l="${i}"><span class="ar l-big" lang="ar">${x[0]}</span><span class="l-name">${esc(x[2])}</span></button>`).join('')}
      </div>
      <section class="card">
        <h2 class="card-title">Les voyelles et signes</h2>
        <p class="muted small">Les voyelles courtes s'écrivent au-dessus ou au-dessous de la lettre. Les manuels de Médine les notent toutes au début : tu peux les masquer dans les réglages pour t'entraîner.</p>
        <div class="vowel-grid">
          ${D.vowels.map(v => `<button class="vowel" data-say="${esc(v[0])}"><span class="ar v-big" lang="ar">${v[0]}</span><b>${esc(v[1])}</b><span class="small muted">${esc(v[2])}</span></button>`).join('')}
        </div>
      </section>
      <section class="card">
        <h2 class="card-title">Lettres solaires et lunaires</h2>
        <p>Devant les <b>lettres solaires</b>, le ل de l'article الـ ne se prononce pas et la lettre est doublée : ${arSpan('الشَّمْسُ', 'ar-in')} (ach-chams). Devant les <b>lettres lunaires</b>, il se prononce : ${arSpan('الْقَمَرُ', 'ar-in')} (al-qamar).</p>
        <p class="sun-letters">${arSpan('ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'ar-in big')}</p>
      </section>
      <dialog id="letter-dlg" class="dlg"></dialog>`;
    const dlg = $('#letter-dlg');
    $('.letter-grid').onclick = e => {
      const b = e.target.closest('[data-l]'); if (!b) return;
      const x = L[+b.dataset.l], c = x[0], ZWJ = '‍';
      const forms = x[4]
        ? [['Isolée', c], ['Début', c + ZWJ], ['Milieu', ZWJ + c + ZWJ], ['Fin', ZWJ + c]]
        : [['Isolée', c], ['Début', c], ['Milieu', ZWJ + c], ['Fin', ZWJ + c]];
      dlg.innerHTML = `
        <div class="dlg-head"><div><h2>${esc(x[2])} <span class="muted">· ${esc(x[3])}</span></h2>${arSpan(x[1], 'ar dlg-ar')}</div>
          <button class="icon-btn" id="dlg-close" aria-label="Fermer">${ICON.close}</button></div>
        <div class="forms" dir="rtl">${forms.map(f => `<div><span class="ar f-big" lang="ar">${f[1]}</span><span class="small muted">${f[0]}</span></div>`).join('')}</div>
        <p>${esc(x[5])}${x[4] ? '' : ' <b>Cette lettre ne se lie jamais à la lettre suivante.</b>'}</p>
        <div class="dlg-actions">
          <button class="btn" data-say="${esc(x[1])}">${ICON.speaker}<span>Nom</span></button>
          <button class="btn" data-say="${esc(c + 'َ ' + c + 'ِ ' + c + 'ُ')}">${ICON.speaker}<span>${arSpan(c + 'َ ' + c + 'ِ ' + c + 'ُ', 'ar-in')}</span></button>
        </div>`;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      $('#dlg-close').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute('open');
      speak(x[1]);
    };
    dlg.addEventListener('click', e => { if (e.target === dlg && dlg.close) dlg.close(); });
  }

  /* ---------------- Réglages ---------------- */
  function viewSettings() {
    const st = S.settings;
    const voiceTxt = !TTS ? 'Synthèse vocale non prise en charge par ce navigateur.'
      : arVoice ? `Voix utilisée : ${esc(arVoice.name)} (${esc(arVoice.lang)})`
      : "Aucune voix arabe installée. Sur Android : Paramètres › Synthèse vocale › installer l'arabe. Sur iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › Arabe.";
    app.innerHTML = `
      <header class="page-head plain"><div><p class="kicker">${arSpan('الْإِعْدَادَاتُ')}</p><h1>Réglages</h1></div></header>
      <section class="card settings">
        <div class="row"><div><b>Thème</b><p class="small muted">Clair, sombre ou selon ton appareil.</p></div>
          <div class="seg" id="theme">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<button data-v="${v}" class="${st.theme === v ? 'active' : ''}">${l}</button>`).join('')}</div></div>
        <div class="row"><div><b>Voyelles (ḥarakât)</b><p class="small muted">Masque-les pour t'entraîner à lire comme dans un vrai texte. ${arSpan('كِتَابٌ', 'ar-in')} → ${arSpan('كتاب', 'ar-in')}</p></div>
          <label class="switch"><input type="checkbox" id="harakat" ${st.harakat ? 'checked' : ''}><span></span></label></div>
        <div class="row"><div><b>Vitesse de la voix</b><p class="small muted" id="rate-val">${Math.round(st.rate * 100)} %</p></div>
          <div class="rate"><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${st.rate}"><button class="icon-btn" data-say="السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ" aria-label="Tester">${ICON.speaker}</button></div></div>
        <p class="small muted">${voiceTxt}</p>
      </section>
      <section class="card settings">
        <h2 class="card-title">Ta progression</h2>
        <p class="small muted">Elle est enregistrée uniquement sur cet appareil (dans le navigateur). Exporte-la pour la transférer sur un autre appareil.</p>
        <div class="btn-row">
          <button class="btn" id="export">Exporter</button>
          <label class="btn">Importer<input type="file" id="import" accept="application/json" hidden></label>
          <button class="btn danger" id="reset">Tout effacer</button>
        </div>
      </section>
      <section class="card about">
        <h2 class="card-title">À propos</h2>
        <p>Cette application suit la progression des trois tomes de la méthode de Médine (<i>Durûs al-lugha al-'arabiyya</i>, Dr V. Abdur Rahim). Les explications, exemples et exercices sont originaux : c'est un compagnon d'étude, pas une copie des manuels. Pour aller plus loin, travaille avec les livres et un enseignant.</p>
        <p class="small muted">${totalLessons} leçons · ${dict().length} mots dans le dictionnaire · fonctionne hors ligne après la première visite. Recherche en ligne : Wiktionnaire (licence CC BY-SA).</p>
      </section>`;
    $('#theme').onclick = e => {
      const b = e.target.closest('[data-v]'); if (!b) return;
      st.theme = b.dataset.v; save(); applyTheme();
      $$('#theme button').forEach(x => x.classList.toggle('active', x === b));
    };
    $('#harakat').onchange = e => { st.harakat = e.target.checked; save(); viewSettings(); };
    $('#rate').oninput = e => { st.rate = +e.target.value; $('#rate-val').textContent = `${Math.round(st.rate * 100)} %`; save(); };
    $('#export').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `progression-arabe-medine-${localDay()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('#import').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (!data || typeof data !== 'object' || !('lessons' in data)) throw new Error('format');
          const d = defaults();
          S = { ...d, ...data, settings: { ...d.settings, ...(data.settings || {}) } };
          save(); applyTheme(); renderStats(); toast('Progression importée.'); viewSettings();
        } catch (err) { toast("Fichier invalide : impossible d'importer."); }
      };
      r.readAsText(f);
    };
    $('#reset').onclick = () => {
      if (confirm('Effacer toute ta progression ? Cette action est définitive.')) {
        const keep = S.settings; S = defaults(); S.settings = keep; save(); renderStats(); toast('Progression effacée.'); viewSettings();
      }
    };
  }

  /* ---------------- Événements globaux ---------------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b && b.dataset.say) { e.preventDefault(); e.stopPropagation(); speak(b.dataset.say); }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (gameKeys) { gameKeys(e); return; }
    if (!Q) return;
    const fb = $('#fb');
    if (fb && !fb.hidden && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); nextQ(); return; }
    if (!Q.answered && /^[1-4]$/.test(e.key) && $('.options')) answerMcq(+e.key - 1);
    if (!Q.answered && e.key === 'Enter' && $('#check') && !$('#check').disabled) $('#check').click();
  });
  window.addEventListener('hashchange', route);
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

  applyTheme();
  renderStats();
  route();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
