/* Papermorph Values Garden — Shared Paper-Cut Stop-Motion & Cinematic Story Engine */
'use strict';

window.VG = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const STORAGE_KEY = 'values_garden_progress_v1';

  function jit(f, k) {
    let h = Math.imul(f * 374761393 + k * 668265263, 1274126177);
    h ^= h >>> 13;
    h = Math.imul(h, 1103515245);
    return ((h ^ (h >>> 16)) >>> 0) / 2147483648 - 1;
  }

  function mk(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (parent) parent.appendChild(el);
    return el;
  }

  function injectPaperDefs(svg) {
    const defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = `
      <filter id="paper" x="-12%" y="-12%" width="124%" height="128%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="3" result="warp"/>
        <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.0" xChannelSelector="R" yChannelSelector="G" result="cut"/>
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="7" result="fib"/>
        <feColorMatrix in="fib" type="matrix" values="0 0 0 0 .26  0 0 0 0 .18  0 0 0 0 .09  .35 0 0 0 -.1" result="grain"/>
        <feComposite in="grain" in2="cut" operator="in" result="g1"/>
        <feMerge result="tex"><feMergeNode in="cut"/><feMergeNode in="g1"/></feMerge>
        <feDropShadow in="tex" dx="2.4" dy="3.4" stdDeviation="2.2" flood-color="#2a1608" flood-opacity=".34"/>
      </filter>
      <filter id="paperSoft" x="-10%" y="-10%" width="120%" height="124%">
        <feDropShadow dx="2" dy="3" stdDeviation="2" flood-color="#2a1608" flood-opacity=".28"/>
      </filter>
      <radialGradient id="vgVignette" cx="50%" cy="46%" r="76%">
        <stop offset="64%" stop-color="#1e0f05" stop-opacity="0"/>
        <stop offset="100%" stop-color="#1e0f05" stop-opacity=".32"/>
      </radialGradient>
    `;
    svg.insertBefore(defs, svg.firstChild);
    svg.querySelectorAll('[filter="url(#paper)"]').forEach(g => {
      if (g.querySelector('text')) g.setAttribute('filter', 'url(#paperSoft)');
    });
  }

  function startLoop(svg, onFrame) {
    injectPaperDefs(svg);
    let t0 = performance.now();
    let lastFrame = -1;
    function tick(now) {
      const t = (now - t0) / 1000;
      const f = Math.floor(t * 12);
      if (f !== lastFrame) {
        lastFrame = f;
        onFrame(t, f);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ---------- Audio: Edge TTS Voice + Warm Foley SFX + Music-Box BGM ----------
  let actx = null;
  let currentVoice = null;
  let muted = false;
  let bgmTimer = null;
  let bgmOn = false;

  function ensureAudio() {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    return actx;
  }

  function playTone(freq, dur = 0.18, type = 'sine', gain = 0.14, delay = 0, slideTo = null) {
    if (muted) return;
    const ctx = ensureAudio();
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }

  function sfx(name) {
    if (muted) return;
    if (name === 'pop') playTone(420, 0.09, 'sine', 0.16, 0, 720);
    else if (name === 'chime') {
      playTone(523.25, 0.25, 'triangle', 0.15, 0);
      playTone(659.25, 0.28, 'triangle', 0.15, 0.09);
      playTone(783.99, 0.36, 'triangle', 0.15, 0.18);
    } else if (name === 'sparkle') {
      [587, 740, 880, 1175].forEach((f, i) => playTone(f, 0.22, 'sine', 0.11, i * 0.06));
    } else if (name === 'fanfare') {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.35, 'triangle', 0.15, i * 0.1));
    } else if (name === 'shatter') {
      [980, 740, 520, 310].forEach((f, i) => playTone(f, 0.12, 'sawtooth', 0.09, i * 0.03, f * 0.6));
      playTone(130, 0.25, 'triangle', 0.2, 0.02, 55);
    } else if (name === 'boing') {
      playTone(210, 0.26, 'sine', 0.18, 0, 540);
      playTone(540, 0.18, 'sine', 0.12, 0.18, 280);
    } else if (name === 'sad') {
      playTone(392, 0.24, 'triangle', 0.13, 0);
      playTone(349, 0.26, 'triangle', 0.13, 0.18);
      playTone(293, 0.42, 'triangle', 0.13, 0.36);
    } else if (name === 'flip') {
      playTone(340, 0.12, 'sine', 0.13, 0, 680);
      playTone(680, 0.12, 'sine', 0.11, 0.08, 880);
    } else if (name === 'shush') playTone(620, 0.14, 'sine', 0.08, 0, 360);
    else if (name === 'tick') playTone(880, 0.04, 'square', 0.04, 0);
    else if (name === 'whoosh') playTone(240, 0.22, 'sine', 0.14, 0, 620);
    else if (name === 'drum') {
      playTone(120, 0.16, 'triangle', 0.22, 0, 65);
      playTone(120, 0.16, 'triangle', 0.22, 0.2, 65);
    } else if (name === 'bell') {
      playTone(1046, 0.35, 'sine', 0.14, 0);
      playTone(1318, 0.35, 'sine', 0.12, 0.14);
    } else if (name === 'horn') {
      playTone(330, 0.22, 'sawtooth', 0.08, 0, 392);
      playTone(392, 0.24, 'sawtooth', 0.08, 0.22, 440);
    } else if (name === 'step') {
      playTone(145, 0.12, 'triangle', 0.16, 0, 90);
      playTone(135, 0.12, 'triangle', 0.16, 0.35, 85);
      playTone(145, 0.12, 'triangle', 0.16, 0.7, 90);
    }
  }

  function startBgm() {
    if (bgmOn) return;
    bgmOn = true;
    const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392.0];
    let step = 0;
    bgmTimer = setInterval(() => {
      if (muted || !bgmOn) return;
      playTone(notes[step % notes.length], 0.45, 'sine', 0.025, 0);
      step++;
    }, 680);
  }

  function stopVoice() {
    if (currentVoice) {
      currentVoice.onended = null;
      currentVoice.onerror = null;
      currentVoice.pause();
      currentVoice.currentTime = 0;
      currentVoice = null;
    }
  }

  function playVoice(id) {
    stopVoice();
    if (muted || !id) return Promise.resolve();
    return new Promise(resolve => {
      const audio = new Audio(`../audio/zh/${id}.mp3`);
      audio.volume = 0.95;
      currentVoice = audio;
      let settled = false;
      const done = () => { if (!settled) { settled = true; resolve(); } };
      audio.onended = done;
      audio.onerror = done;
      audio.play().catch(done);
    });
  }

  function toggleMute(btn) {
    muted = !muted;
    if (muted) stopVoice();
    if (btn) btn.textContent = muted ? '🔇 已静音' : '🔊 声音开';
  }

  // ---------- Cinematic Story Beat Sequencer (Fox-and-Crow style!) ----------
  let seqToken = 0;
  let seqSkipper = null;

  function cancelSequence() {
    seqToken++;
    seqSkipper = null;
    stopVoice();
  }

  async function playBeats(beats, onComplete) {
    cancelSequence();
    const myToken = seqToken;
    setChoices([]); // Hide all choices while the animated film plays!

    // Show a subtle "继续 / 跳过演出" button ONLY as a gentle playback control, never prematurely showing story choices
    const row = document.getElementById('choicesRow');
    let nextResolver = null;
    let skipAll = false;

    const renderFilmBar = (idx, total) => {
      if (!row) return;
      row.innerHTML = '';
      const info = document.createElement('span');
      info.style.cssText = 'font:700 13px/1.2 var(--ui);color:#7a5636;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;';
      info.textContent = `🎬 故事放映中（${idx + 1} / ${total}）…`;
      row.appendChild(info);

      const nextBtn = document.createElement('button');
      nextBtn.className = 'choice-btn';
      nextBtn.style.padding = '4px 12px';
      nextBtn.style.fontSize = '12.5px';
      nextBtn.textContent = idx + 1 < total ? '▶ 下一幕' : '▶ 进入互动';
      nextBtn.onclick = () => { stopVoice(); nextResolver?.(); };
      row.appendChild(nextBtn);
    };

    seqSkipper = () => { skipAll = true; stopVoice(); nextResolver?.(); };

    for (let i = 0; i < beats.length; i++) {
      if (myToken !== seqToken || skipAll) break;
      const b = beats[i];
      if (b.sfx) sfx(b.sfx);
      if (b.enter) b.enter();
      if (b.text) say({ who: b.who || '旁白', color: b.color || '#d85738', text: b.text });
      renderFilmBar(i, beats.length);

      const waitMin = b.minMs ?? 2400;
      const voiceP = b.voice && !muted ? playVoice(b.voice) : new Promise(r => setTimeout(r, b.ms ?? 3200));
      const minP = new Promise(r => setTimeout(r, waitMin));
      const manualP = new Promise(r => { nextResolver = r; });

      await Promise.race([
        Promise.all([voiceP, minP]).then(() => new Promise(r => setTimeout(r, b.holdMs ?? 550))),
        manualP
      ]);
      nextResolver = null;
    }

    if (myToken !== seqToken) return;
    seqSkipper = null;
    onComplete?.();
  }

  // ---------- UI Helpers ----------
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('popToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 1900);
  }

  function say({ who = '旁白', color = '#d85738', text = '', voice = '' }) {
    const tag = document.getElementById('speakerTag');
    const body = document.getElementById('speechText');
    if (tag) { tag.textContent = who; tag.style.background = color; }
    if (body) body.textContent = text;
    if (voice) playVoice(voice);
  }

  function setChoices(items = []) {
    const row = document.getElementById('choicesRow');
    if (!row) return;
    row.innerHTML = '';
    for (const it of items) {
      const b = document.createElement('button');
      b.className = `choice-btn ${it.cls || ''}`;
      b.textContent = it.label;
      if (it.disabled) b.disabled = true;
      b.addEventListener('click', () => {
        ensureAudio();
        sfx(it.sfx || 'pop');
        it.onClick?.();
      });
      row.appendChild(b);
    }
  }

  function showModal({ emoji, title, body, parentTip, actions = [] }) {
    const mask = document.getElementById('modalMask');
    const card = document.getElementById('modalCard');
    if (!mask || !card) return;
    card.innerHTML = `
      <div class="modal-emoji">${emoji || '✨'}</div>
      <h2>${title}</h2>
      <p>${body}</p>
      ${parentTip ? `<details class="parent-note"><summary>👨‍👩‍👧 家长共读小提示（点击展开）</summary><div style="margin-top:6px">${parentTip}</div></details>` : ''}
      <div class="modal-actions" id="modalActs"></div>
    `;
    const acts = card.querySelector('#modalActs');
    for (const a of actions) {
      if (a.href) {
        const el = document.createElement('a');
        el.href = a.href;
        el.className = `choice-btn ${a.cls || ''}`;
        el.style.textDecoration = 'none';
        el.textContent = a.label;
        acts.appendChild(el);
      } else {
        const el = document.createElement('button');
        el.className = `choice-btn ${a.cls || ''}`;
        el.textContent = a.label;
        el.addEventListener('click', () => {
          ensureAudio();
          startBgm();
          sfx(a.sfx || 'chime');
          if (a.close !== false) mask.classList.add('hidden');
          a.onClick?.();
        });
        acts.appendChild(el);
      }
    }
    mask.classList.remove('hidden');
  }

  function hideModal() {
    document.getElementById('modalMask')?.classList.add('hidden');
  }

  function getProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }
  function markDone(storyId, badge) {
    const p = getProgress();
    p[storyId] = { done: true, badge, at: Date.now() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch {}
  }

  return {
    NS, jit, mk, startLoop, ensureAudio, startBgm, sfx, playVoice, stopVoice, toggleMute,
    playBeats, cancelSequence, toast, say, setChoices, showModal, hideModal, getProgress, markDone,
  };
})();
