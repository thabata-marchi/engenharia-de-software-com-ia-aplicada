(() => {
  'use strict';

  const app = document.getElementById('app');
  const starsEl = document.getElementById('stars');
  const toastEl = document.getElementById('toast');
  const installBtn = document.getElementById('installBtn');

  const byId = Object.fromEntries(TUTORIALS.map(t => [t.id, t]));
  const catById = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

  // ---------------------------------------------------------------- progresso
  const STORE_KEY = 'desenha-e-dobra:feitos';
  const loadDone = () => { try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY)) || []); } catch { return new Set(); } };
  let done = loadDone();
  const saveDone = () => { localStorage.setItem(STORE_KEY, JSON.stringify([...done])); updateStars(); };
  const updateStars = () => { starsEl.textContent = `⭐ ${done.size}`; };
  updateStars();

  // ---------------------------------------------------------------- utilidades
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let markerSeq = 0;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Monta o SVG de um passo. `step` = índice do passo; steps.length = passo de colorir.
  function artSVG(t, step, { thumb = false } = {}) {
    const cls = `art${thumb ? ' thumb' : ''}`;
    if (t.type === 'image') {
      const s = t.steps[Math.min(step, t.steps.length - 1)];
      return `<img class="${cls}" src="${esc(s.img)}" alt="${esc(t.title)}: ${esc(s.text)}" ${thumb ? 'loading="lazy"' : ''} width="1024" height="1024">`;
    }
    if (t.type === 'origami') {
      const id = `ah${++markerSeq}`;
      const s = t.steps[Math.min(step, t.steps.length - 1)];
      const body = s.svg.replace(/class="arrow"/g, `class="arrow" marker-end="url(#${id})"`);
      return `<svg class="${cls}" viewBox="0 0 200 200" role="img" aria-label="${esc(t.title)}">
        <defs><marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#E63946"/></marker></defs>${body}</svg>`;
    }
    const isFinal = step >= t.steps.length;
    const shown = isFinal ? t.steps.length : step + 1;
    const old = t.steps.slice(0, isFinal ? shown : step).map(s => s.add).join('');
    const neu = isFinal ? '' : t.steps[step].add;
    return `<svg class="${cls}${isFinal ? ' final' : ''}" viewBox="0 0 200 200" role="img" aria-label="${esc(t.title)}">
      ${isFinal ? `<g class="colors">${t.color}</g>` : ''}
      <g class="lines old">${old}</g>
      <g class="lines new">${neu}</g></svg>`;
  }

  function prepareAnimation(svg) {
    svg.querySelectorAll('.new > *:not(.f):not(.w), .arrow').forEach(el => el.setAttribute('pathLength', '1'));
  }

  // ---------------------------------------------------------------- voz
  const canSpeak = 'speechSynthesis' in window;
  let voice = null;
  function pickVoice() {
    const voices = speechSynthesis.getVoices();
    voice = voices.find(v => /pt-BR/i.test(v.lang)) || voices.find(v => /^pt/i.test(v.lang)) || null;
  }
  if (canSpeak) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!canSpeak) return toast('Seu aparelho não tem leitura em voz alta 😕');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR'; u.rate = 0.9; u.pitch = 1.1;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  const stopSpeaking = () => canSpeak && speechSynthesis.cancel();

  // ---------------------------------------------------------------- telas
  function cardHTML(t) {
    const last = t.type === 'draw' ? t.steps.length : t.steps.length - 1; // em 'image' e 'origami', a última imagem
    return `<a class="card" href="#/t/${t.id}">
      ${done.has(t.id) ? '<span class="done" title="Feito!">⭐</span>' : ''}
      ${artSVG(t, last, { thumb: true })}
      <span>${esc(t.title)}</span>
      <span class="lvl">${t.level === 1 ? '🟢 Bem fácil' : '🟡 Fácil'} · ${t.steps.length} passos</span>
    </a>`;
  }

  function renderHome() {
    app.innerHTML = `
      <section class="hero">
        <h1>O que vamos criar hoje? 🎨</h1>
        <p>Escolha uma brincadeira e siga os passos com calma.</p>
      </section>
      <section class="cats">
        ${CATEGORIES.map(c => `<a class="cat" data-cat="${c.id}" href="#/c/${c.id}">
          <span class="emoji">${c.emoji}</span><h2>${esc(c.name)}</h2><p>${esc(c.desc)}</p></a>`).join('')}
      </section>
      ${CATEGORIES.map(c => `
        <h2 class="section-title">${c.emoji} ${esc(c.name)}</h2>
        <div class="grid">${TUTORIALS.filter(t => t.cat === c.id).map(cardHTML).join('')}</div>`).join('')}
    `;
  }

  function renderCategory(id) {
    const c = catById[id];
    if (!c) return renderHome();
    app.innerHTML = `
      <div class="tut-head"><a class="btn ghost round" href="#/" aria-label="Voltar">⬅</a><h1>${c.emoji} ${esc(c.name)}</h1></div>
      <p class="tut-intro">${esc(c.desc)}</p>
      <div class="grid">${TUTORIALS.filter(t => t.cat === id).map(cardHTML).join('')}</div>`;
  }

  // Estado do tutorial aberto
  let cur = null;

  function renderTutorial(id, stepParam) {
    const t = byId[id];
    if (!t) return renderHome();
    const total = t.type === 'draw' ? t.steps.length + 1 : t.steps.length; // desenhos em SVG ganham o passo de colorir
    const canPractice = t.type === 'draw' || t.kind === 'draw';
    const step = Math.max(0, Math.min(total - 1, Number(stepParam) || 0));
    const isLast = step === total - 1;
    const text = t.type === 'draw' && isLast
      ? 'Muito bem! Agora pinte com as cores que você quiser. Essas são só uma ideia!'
      : t.steps[step].text;

    const keepPractice = cur && cur.id === id && cur.practice;
    cur = { id, step, total, practice: keepPractice && canPractice };

    app.innerHTML = `
      <div class="tut-head">
        <a class="btn ghost round" href="#/c/${t.cat}" aria-label="Voltar">⬅</a>
        <h1>${esc(t.title)}</h1>
      </div>
      <p class="tut-intro">${esc(t.intro)}</p>
      <div class="stage${cur.practice ? ' practice' : ''}" id="stage">${artSVG(t, step)}</div>
      <div class="step-text">
        <span class="step-badge">${isLast ? '🎉' : step + 1}</span>
        <p>${esc(text)}</p>
        <button class="btn blue round" id="speak" aria-label="Ouvir">🔊</button>
      </div>
      <div class="dots">${Array.from({ length: total }, (_, i) =>
        `<button class="${i === step ? 'on' : i < step ? 'seen' : ''}" data-step="${i}" aria-label="Passo ${i + 1}"></button>`).join('')}</div>
      <div class="nav">
        <button class="btn ghost" id="prev" ${step === 0 ? 'disabled' : ''}>⬅ Voltar</button>
        ${isLast
          ? `<button class="btn green" id="finish">${done.has(id) ? '⭐ Fiz de novo!' : '⭐ Terminei!'}</button>`
          : `<button class="btn" id="next">Próximo ➡</button>`}
      </div>
      <div class="tools">
        ${canPractice ? `<button class="btn ghost small" id="practice">${cur.practice ? '📄 Ver desenho' : '✍️ Treinar na tela'}</button>` : ''}
        <button class="btn ghost small" id="restart">🔁 Começar de novo</button>
      </div>`;

    const svg = app.querySelector('svg.art');
    if (svg) prepareAnimation(svg);
    if (cur.practice) attachCanvas();

    const go = s => { stopSpeaking(); location.hash = `#/t/${id}/${s}`; };
    app.querySelector('#speak').onclick = () => speak(text);
    app.querySelector('#prev').onclick = () => go(step - 1);
    app.querySelector('#restart').onclick = () => go(0);
    app.querySelectorAll('.dots button').forEach(b => b.onclick = () => go(b.dataset.step));
    const next = app.querySelector('#next');
    if (next) next.onclick = () => go(step + 1);
    const finish = app.querySelector('#finish');
    if (finish) finish.onclick = () => {
      const first = !done.has(id);
      done.add(id); saveDone();
      confetti();
      speak(first ? `Parabéns! Você ganhou uma estrelinha!` : 'Parabéns! Ficou lindo!');
      toast(first ? '⭐ Você ganhou uma estrelinha!' : '🎉 Ficou lindo!');
      finish.textContent = '⭐ Fiz de novo!';
    };
    const practice = app.querySelector('#practice');
    if (practice) practice.onclick = () => {
      cur.practice = !cur.practice;
      renderTutorial(id, step);
    };
  }

  // ---------------------------------------------------------------- treinar na tela
  function attachCanvas() {
    const stage = document.getElementById('stage');
    const canvas = document.createElement('canvas');
    stage.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const fit = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = r.width * dpr; canvas.height = r.height * dpr;
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = 6; ctx.strokeStyle = '#4D96FF';
    };
    fit();
    let drawing = false;
    const pos = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('pointerdown', e => {
      drawing = true; canvas.setPointerCapture(e.pointerId);
      const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke();
    });
    canvas.addEventListener('pointermove', e => { if (!drawing) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); });
    const end = () => { drawing = false; };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    const tools = app.querySelector('.tools');
    const clear = document.createElement('button');
    clear.className = 'btn ghost small'; clear.textContent = '🧽 Apagar';
    clear.onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
    tools.prepend(clear);
  }

  // ---------------------------------------------------------------- confete
  function confetti() {
    const box = document.createElement('div');
    box.className = 'confetti';
    const bits = ['⭐', '🎉', '✨', '🌈', '💖', '🎨'];
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('span');
      s.textContent = bits[i % bits.length];
      s.style.left = `${Math.random() * 100}%`;
      s.style.animationDuration = `${2 + Math.random() * 2}s`;
      s.style.animationDelay = `${Math.random() * .6}s`;
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 5000);
  }

  // ---------------------------------------------------------------- rotas
  function route() {
    stopSpeaking();
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    if (parts[0] === 't') renderTutorial(parts[1], parts[2]);
    else if (parts[0] === 'c') renderCategory(parts[1]);
    else { cur = null; renderHome(); }
    window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', route);
  route();

  // Setas do teclado no tutorial
  document.addEventListener('keydown', e => {
    if (!cur) return;
    if (e.key === 'ArrowRight' && cur.step < cur.total - 1) location.hash = `#/t/${cur.id}/${cur.step + 1}`;
    if (e.key === 'ArrowLeft' && cur.step > 0) location.hash = `#/t/${cur.id}/${cur.step - 1}`;
  });

  // ---------------------------------------------------------------- PWA
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  // Baixa todas as imagens uma vez para ficarem guardadas no aparelho (o service worker as guarda).
  window.addEventListener('load', () => {
    if (!navigator.onLine) return;
    const urls = TUTORIALS.flatMap(t => t.steps.map(s => s.img).filter(Boolean));
    const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1500));
    idle(() => urls.forEach(u => fetch(u).catch(() => {})));
  });

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferredPrompt = e; installBtn.hidden = false;
  });
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null; installBtn.hidden = true;
  });
  window.addEventListener('appinstalled', () => { installBtn.hidden = true; toast('App instalado! 🎉'); });
})();
