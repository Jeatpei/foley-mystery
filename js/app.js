// 盲聽擬音劇場 v2（Foley Mystery）主控程式 — 36 種正版 foleykit 擬音 × 40 題庫 ＋ 無限隨機混音出題

import { FOLEY_CATEGORIES, FOLEY_CATALOG, FOLEY_BY_ID, foleyEngine } from './foleyEngine.js';
import { CATEGORIES, SCENARIOS, generateRandomScenario } from '../data/scenarios.js';

const STORAGE_KEY = 'foley_mystery_v2';

function loadSaved() {
  const defaults = {
    score: 0,
    streak: 0,
    teams: [
      { name: '🔴 紅隊', score: 0 },
      { name: '🔵 藍隊', score: 0 },
      { name: '🟡 黃隊', score: 0 }
    ],
    customScenarios: []
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      teams: Array.isArray(parsed.teams) && parsed.teams.length === 3 ? parsed.teams : defaults.teams,
      customScenarios: Array.isArray(parsed.customScenarios) ? parsed.customScenarios : []
    };
  } catch {
    return defaults;
  }
}

const saved = loadSaved();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {}
}

const ui = {
  activeTab: 'guess',
  category: 'all',
  playStyle: 'quiz',
  scenarioIdx: 0,
  adHocScenario: null, // 若使用者按「🎲 無限隨機混音題」，存放即時生成的隨機劇本
  shuffledOrder: [0, 1, 2, 3],
  wrongPicked: new Set(),
  revealed: false,
  solved: false,
  playingStepIdx: -1,
  isPlaying: false,

  // 導演台＆擬音墊分類篩選
  dirSoundCat: 'all',
  padSoundCat: 'all',
  directorBg: 'rain',
  directorEvents: [
    { id: 'alarm_clock', gapBefore: 0.1 },
    { id: 'step_stairs', gapBefore: 0.15 },
    { id: 'door_slam', gapBefore: 0.15 }
  ]
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const els = {
  headerScorePill: $('#header-score-pill'),
  btnStopAll: $('#btn-stop-all'),
  modeTabs: $$('.mode-tab'),
  panels: {
    guess: $('#panel-guess'),
    director: $('#panel-director'),
    pads: $('#panel-pads')
  },
  categoryPills: $('#category-pills'),
  styleBtns: $$('.style-opt'),
  stageCounter: $('#stage-counter'),
  stageTitle: $('#stage-title'),
  onAirBadge: $('#on-air-badge'),
  onAirText: $('#on-air-text'),
  waveCanvas: $('#wave-canvas'),
  btnPlayScene: $('#btn-play-scene'),
  btnStopScene: $('#btn-stop-scene'),
  btnInfiniteRandom: $('#btn-infinite-random'),
  btnRandomScene: $('#btn-random-scene'),
  btnNextScene: $('#btn-next-scene'),
  clueStrip: $('#clue-strip'),
  feedbackBox: $('#feedback-box'),
  quizArea: $('#quiz-area'),
  choiceGrid: $('#choice-grid'),
  hostArea: $('#host-area'),
  hostPromptText: $('#host-prompt-text'),
  btnHostReveal: $('#btn-host-reveal'),
  scoreboardBar: $('#scoreboard-bar'),

  // Director
  dirCatPills: $('#dir-cat-pills'),
  dirPalette: $('#director-sound-palette'),
  dirTimeline: $('#director-timeline'),
  dirBgSelect: $('#dir-bg-select'),
  dirAnswerInput: $('#dir-answer-input'),
  btnDirClear: $('#btn-dir-clear'),
  btnDirPreview: $('#btn-dir-preview'),
  btnDirBlindPlay: $('#btn-dir-blind-play'),
  btnDirSave: $('#btn-dir-save'),

  // Pads
  padWaveCanvas: $('#pad-wave-canvas'),
  padCatPills: $('#pad-cat-pills'),
  sliderReverb: $('#slider-reverb'),
  sliderPitch: $('#slider-pitch'),
  valReverb: $('#val-reverb'),
  valPitch: $('#val-pitch'),
  padGrid: $('#foley-pad-grid'),

  // Blind Modal
  blindModal: $('#blind-modal'),
  btnModalPlay: $('#btn-modal-play'),
  btnModalReveal: $('#btn-modal-reveal'),
  modalRevealBox: $('#modal-reveal-box'),
  btnModalClose: $('#btn-modal-close'),

  toast: $('#toast')
};

let toastTimer = null;
function showToast(msg) {
  if (!els.toast) return;
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function getAllScenarios() {
  return [...SCENARIOS, ...saved.customScenarios];
}

function getFilteredScenarios() {
  const all = getAllScenarios();
  if (ui.category === 'all') return all;
  return all.filter((s) => s.cat === ui.category);
}

function getCurrentScenario() {
  if (ui.adHocScenario) return ui.adHocScenario;
  const list = getFilteredScenarios();
  if (!list.length) return SCENARIOS[0];
  if (ui.scenarioIdx >= list.length) ui.scenarioIdx = 0;
  return list[ui.scenarioIdx];
}

function shuffleOrder(len) {
  const arr = Array.from({ length: len }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function preloadCurrentScenario() {
  const sc = getCurrentScenario();
  const ids = sc.events.map((e) => e.id);
  if (sc.bg && sc.bg !== 'none') ids.push(sc.bg);
  foleyEngine.preloadIds(ids);
}

function resetQuestionState() {
  foleyEngine.stopAll();
  const sc = getCurrentScenario();
  ui.shuffledOrder = shuffleOrder((sc.options || []).length || 4);
  ui.wrongPicked = new Set();
  ui.revealed = false;
  ui.solved = false;
  ui.playingStepIdx = -1;
  ui.isPlaying = false;
  setOnAir(false, 'STANDBY 待命');
}

function setOnAir(isLive, label) {
  ui.isPlaying = isLive;
  if (els.onAirBadge) els.onAirBadge.classList.toggle('live', isLive);
  if (els.onAirText) els.onAirText.textContent = label;
}

// =========================================================
// Header, Tabs & Categories
// =========================================================
function renderHeader() {
  if (els.headerScorePill) {
    els.headerScorePill.textContent = `🏆 ${saved.score} 分・🔥 ${saved.streak} 連勝`;
  }
}

function switchTab(tabId) {
  foleyEngine.stopAll();
  setOnAir(false, 'STANDBY 待命');
  ui.activeTab = tabId;
  els.modeTabs.forEach((btn) => {
    const active = btn.dataset.tab === tabId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  Object.entries(els.panels).forEach(([id, panel]) => {
    panel.classList.toggle('active', id === tabId);
  });

  if (tabId === 'guess') renderGuessPanel();
  if (tabId === 'director') renderDirectorPanel();
  if (tabId === 'pads') renderPadsPanel();
}

function renderCategories() {
  const totalCount = getAllScenarios().length;
  const cats = CATEGORIES.map((c) => (c.id === 'all' ? { ...c, label: `🎭 全部劇本 (${totalCount})` } : c));
  if (saved.customScenarios.length > 0) {
    cats.push({ id: 'custom', label: `✨ 我的自訂 (${saved.customScenarios.length})` });
  }
  els.categoryPills.innerHTML = '';
  cats.forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill${!ui.adHocScenario && ui.category === c.id ? ' active' : ''}`;
    btn.textContent = c.label;
    btn.addEventListener('click', () => {
      ui.adHocScenario = null;
      ui.category = c.id;
      ui.scenarioIdx = 0;
      resetQuestionState();
      renderCategories();
      renderGuessPanel();
    });
    els.categoryPills.appendChild(btn);
  });
}

// =========================================================
// TAB 1: Blind-Listening Mystery Stage
// =========================================================
function renderGuessPanel() {
  const list = getFilteredScenarios();
  const sc = getCurrentScenario();
  const isRandomMode = Boolean(ui.adHocScenario);
  const idxNum = ui.scenarioIdx + 1;

  els.stageCounter.textContent = isRandomMode
    ? '🎲 無限隨機混音模式（36 種正版擬音即時亂數組合）'
    : `第 ${idxNum} / ${list.length} 題・${sc.difficulty || '⭐ 自訂'}`;

  els.stageTitle.textContent = ui.revealed
    ? `🎬 謎底揭曉：${sc.title}`
    : isRandomMode
      ? '🎲 無限隨機盲聽劇本（大家聽完自由腦洞大開！）'
      : `🕶️ 盲聽劇本 #${idxNum}（先按播放，再猜發生什麼事！）`;

  // 逐軌線索區
  els.clueStrip.innerHTML = '';
  const lead = document.createElement('span');
  lead.style.cssText = 'font-size:0.78rem;font-weight:800;color:var(--ink-muted);';
  lead.textContent = ui.revealed ? '🎵 聲軌拆解（點按重播）：' : '🔍 逐段單聽線索（點按可偷聽單一聲音）：';
  els.clueStrip.appendChild(lead);

  if (sc.bg && sc.bg !== 'none') {
    const bgMeta = FOLEY_BY_ID.get(sc.bg);
    const bgBtn = document.createElement('button');
    bgBtn.type = 'button';
    bgBtn.className = 'clue-chip bg-chip';
    bgBtn.textContent = ui.revealed && bgMeta ? `背景：${bgMeta.emoji} ${bgMeta.name}` : '🔊 背景環境音';
    bgBtn.addEventListener('click', async () => {
      foleyEngine.stopAll();
      setOnAir(true, 'PLAYING 單聽背景音');
      const d = await foleyEngine.play(sc.bg, { durationOverride: 2.5, volume: 0.72, loop: true });
      setTimeout(() => {
        if (!foleyEngine.isSequencePlaying) setOnAir(false, 'STANDBY 待命');
      }, Math.round((d || 2.5) * 1000));
    });
    els.clueStrip.appendChild(bgBtn);
  }

  sc.events.forEach((ev, idx) => {
    const meta = FOLEY_BY_ID.get(ev.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `clue-chip${ui.playingStepIdx === idx ? ' playing' : ''}`;
    btn.dataset.clueIdx = String(idx);
    btn.textContent = ui.revealed && meta
      ? `${idx + 1}. ${meta.emoji} ${meta.name}`
      : `🔊 線索 #${idx + 1}`;
    btn.addEventListener('click', async () => {
      foleyEngine.stopAll();
      ui.playingStepIdx = idx;
      renderClueHighlight();
      setOnAir(true, `PLAYING 單聽線索 #${idx + 1}`);
      const d = await foleyEngine.play(ev.id);
      setTimeout(() => {
        if (!foleyEngine.isSequencePlaying) {
          ui.playingStepIdx = -1;
          renderClueHighlight();
          setOnAir(false, 'STANDBY 待命');
        }
      }, Math.round((d || 1.8) * 1000));
    });
    els.clueStrip.appendChild(btn);
  });

  // 回饋／揭曉區
  if (ui.revealed) {
    els.feedbackBox.hidden = false;
    els.feedbackBox.className = `feedback-box ${ui.solved ? 'correct' : 'reveal'}`;
    const answerLine = sc.options ? sc.options[sc.ans] : sc.title;
    els.feedbackBox.innerHTML = `
      <div style="font-size:1.02rem;margin-bottom:4px;">${ui.solved ? '🎉 太神啦！金耳朵聽力滿分猜中了！' : '🎬 謎底與真實聲軌正式揭曉！'}</div>
      <div style="color:#FFFDF9;margin-bottom:4px;">👉 <strong>${escapeHtml(answerLine)}</strong></div>
      <div style="font-size:0.86rem;opacity:0.92;">${escapeHtml(sc.revealText || '')}</div>
    `;
  } else if (ui.wrongPicked.size > 0) {
    els.feedbackBox.hidden = false;
    els.feedbackBox.className = 'feedback-box wrong';
    els.feedbackBox.innerHTML = `
      <div>🤣 哈哈猜錯第 ${ui.wrongPicked.size} 次！越歪樓越好笑，再聽一次線索：</div>
      <div style="margin-top:4px;font-weight:700;">💡 ${escapeHtml(sc.wrongHint || '點上方「🔊 線索 #1 / #2」單獨偷聽看看！')}</div>
    `;
  } else {
    els.feedbackBox.hidden = true;
  }

  const hasQuizOptions = Array.isArray(sc.options) && sc.options.length >= 2;
  const showQuiz = ui.playStyle === 'quiz' && hasQuizOptions;

  els.quizArea.hidden = !showQuiz;
  els.hostArea.hidden = showQuiz || ui.revealed;
  if (els.hostPromptText) {
    els.hostPromptText.textContent = isRandomMode
      ? '🎲 隨機抽出 4 段正版擬音！聽完請大家輪流編出最爆笑合理的故事，最後揭曉到底是哪 4 個聲音！'
      : '答案已鎖在黑幕後面！先播聲音讓大家自由喊出「剛才發生什麼事？」';
  }

  if (showQuiz) {
    const letters = ['A', 'B', 'C', 'D'];
    els.choiceGrid.innerHTML = '';
    ui.shuffledOrder.forEach((origIdx, dispIdx) => {
      const text = sc.options[origIdx];
      if (!text) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      if (ui.wrongPicked.has(origIdx)) {
        btn.classList.add('wrong');
        btn.disabled = true;
      }
      if (ui.revealed && origIdx === sc.ans) {
        btn.classList.add('correct');
      }
      if (ui.revealed) btn.disabled = true;

      btn.textContent = `${letters[dispIdx]}. ${text}`;
      btn.addEventListener('click', () => handleQuizPick(sc, origIdx));
      els.choiceGrid.appendChild(btn);
    });
  }

  renderScoreboard();
}

function renderClueHighlight() {
  els.clueStrip.querySelectorAll('[data-clue-idx]').forEach((el) => {
    el.classList.toggle('playing', Number(el.dataset.clueIdx) === ui.playingStepIdx);
  });
}

async function playCurrentScenario() {
  const sc = getCurrentScenario();
  ui.playingStepIdx = -1;
  setOnAir(true, 'ON AIR 載入正版擬音並播放中…');
  await foleyEngine.playSequence(
    { bg: sc.bg, events: sc.events },
    {
      onStepStart: (stepIdx) => {
        ui.playingStepIdx = stepIdx;
        renderClueHighlight();
        setOnAir(true, `ON AIR 正在播放第 ${stepIdx + 1} 段聲音…`);
      },
      onComplete: () => {
        ui.playingStepIdx = -1;
        renderClueHighlight();
        setOnAir(false, '播放完畢・換你猜！');
      }
    }
  );
}

function handleQuizPick(sc, origIdx) {
  if (ui.revealed) return;
  if (origIdx === sc.ans) {
    ui.solved = true;
    ui.revealed = true;
    const pts = ui.wrongPicked.size === 0 ? 10 : Math.max(3, 10 - ui.wrongPicked.size * 3);
    saved.score += pts;
    saved.streak += 1;
    persist();
    foleyEngine.playUiCue('correct');
    renderHeader();
    renderGuessPanel();
    showToast(`🎉 猜對了！+${pts} 分（連勝 ${saved.streak} 題）`);
  } else {
    ui.wrongPicked.add(origIdx);
    saved.streak = 0;
    persist();
    foleyEngine.playUiCue('wrong');
    renderHeader();
    renderGuessPanel();
    showToast('🤣 哈哈猜錯啦！聽聽單段線索再猜一次！');
  }
}

function renderScoreboard() {
  els.scoreboardBar.innerHTML = '';
  saved.teams.forEach((team, idx) => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.innerHTML = `
      <div>
        <div style="font-size:0.84rem;font-weight:900;">${team.name}</div>
        <div class="team-score">${team.score}</div>
      </div>
      <div style="display:flex;gap:5px;">
        <button type="button" class="btn btn-sm" data-team-dec="${idx}" aria-label="${team.name}減1分">－</button>
        <button type="button" class="btn btn-amber btn-sm" data-team-inc="${idx}" aria-label="${team.name}加1分">＋1</button>
      </div>
    `;
    els.scoreboardBar.appendChild(card);
  });

  els.scoreboardBar.querySelectorAll('[data-team-inc]').forEach((b) => {
    b.addEventListener('click', () => {
      saved.teams[Number(b.dataset.teamInc)].score += 1;
      persist();
      foleyEngine.playUiCue('correct');
      renderScoreboard();
    });
  });
  els.scoreboardBar.querySelectorAll('[data-team-dec]').forEach((b) => {
    b.addEventListener('click', () => {
      const t = saved.teams[Number(b.dataset.teamDec)];
      t.score = Math.max(0, t.score - 1);
      persist();
      renderScoreboard();
    });
  });
}

// =========================================================
// TAB 2: Foley Director Studio (36 種擬音自編劇本)
// =========================================================
function renderSoundCatPills(container, activeCat, onPick) {
  if (!container) return;
  container.innerHTML = '';
  FOLEY_CATEGORIES.forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill${activeCat === c.id ? ' active' : ''}`;
    btn.textContent = c.label;
    btn.addEventListener('click', () => onPick(c.id));
    container.appendChild(btn);
  });
}

function renderDirectorPanel() {
  els.dirBgSelect.value = ui.directorBg;

  renderSoundCatPills(els.dirCatPills, ui.dirSoundCat, (cat) => {
    ui.dirSoundCat = cat;
    renderDirectorPanel();
  });

  const filtered = ui.dirSoundCat === 'all'
    ? FOLEY_CATALOG
    : FOLEY_CATALOG.filter((f) => f.cat === ui.dirSoundCat);

  els.dirPalette.innerHTML = '';
  filtered.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mini-sound-btn';
    btn.dataset.addSound = item.id;
    btn.innerHTML = `
      <div style="font-size:1.25rem;">${item.emoji}</div>
      <div style="margin-top:3px;">${item.name}</div>
      <div style="font-size:0.71rem;color:var(--ink-muted);font-weight:600;">${item.cat}</div>
    `;
    btn.addEventListener('click', () => {
      foleyEngine.play(item.id);
      if (ui.directorEvents.length >= 6) {
        showToast('每段劇本最多 6 個聲音線索喔（可先刪除再新增）');
        return;
      }
      ui.directorEvents.push({ id: item.id, gapBefore: 0.16 });
      renderDirectorTimeline();
      showToast(`已加入「${item.emoji} ${item.name}」到劇本！`);
    });
    els.dirPalette.appendChild(btn);
  });

  renderDirectorTimeline();
}

function renderDirectorTimeline() {
  els.dirTimeline.innerHTML = '';
  if (ui.directorEvents.length === 0) {
    els.dirTimeline.innerHTML = '<div style="text-align:center;color:var(--ink-muted);font-size:0.84rem;padding:24px 8px;">點左側任意聲音按鈕，把 2～6 個正版擬音排成一段爆笑故事！</div>';
    return;
  }

  ui.directorEvents.forEach((ev, idx) => {
    const meta = FOLEY_BY_ID.get(ev.id) || { emoji: '🔊', name: ev.id };
    const row = document.createElement('div');
    row.className = 'timeline-item';
    row.innerHTML = `
      <span>#${idx + 1}　${meta.emoji} ${meta.name}</span>
      <div style="display:flex;gap:5px;">
        <button type="button" class="btn btn-sm" data-tl-play="${idx}" title="單獨試聽">▶️</button>
        <button type="button" class="btn btn-sm" data-tl-del="${idx}" title="移除">✕</button>
      </div>
    `;
    els.dirTimeline.appendChild(row);
  });

  els.dirTimeline.querySelectorAll('[data-tl-play]').forEach((b) => {
    b.addEventListener('click', () => {
      const ev = ui.directorEvents[Number(b.dataset.tlPlay)];
      if (ev) foleyEngine.play(ev.id);
    });
  });
  els.dirTimeline.querySelectorAll('[data-tl-del]').forEach((b) => {
    b.addEventListener('click', () => {
      ui.directorEvents.splice(Number(b.dataset.tlDel), 1);
      renderDirectorTimeline();
    });
  });
}

function openDirectorBlindModal() {
  if (ui.directorEvents.length === 0) {
    showToast('請先至少加入 1 個聲音到時間軸喔！');
    return;
  }
  els.modalRevealBox.hidden = true;
  els.blindModal.classList.add('open');
  foleyEngine.playSequence({ bg: ui.directorBg, events: ui.directorEvents });
}

function saveDirectorScenario() {
  if (ui.directorEvents.length < 2) {
    showToast('至少串接 2 個聲音，故事才更有推理感喔！');
    return;
  }
  const ans = els.dirAnswerInput.value.trim();
  if (!ans) {
    showToast('請先填寫這段聲音的「神祕謎底」再儲存！');
    els.dirAnswerInput.focus();
    return;
  }
  const newSc = {
    id: `custom_${Date.now()}`,
    cat: 'custom',
    title: ans.slice(0, 18) + (ans.length > 18 ? '…' : ''),
    difficulty: '✨ 自訂劇本',
    bg: ui.directorBg,
    events: ui.directorEvents.map((e) => ({ ...e })),
    options: null,
    ans: 0,
    wrongHint: '這題是主持人原創神祕劇本！多聽幾次線索猜猜看！',
    revealText: ans
  };
  saved.customScenarios.unshift(newSc);
  persist();
  els.dirAnswerInput.value = '';
  renderCategories();
  showToast('💾 已存入「✨ 我的自訂」題庫，可在盲聽猜劇情隨時播放！');
}

// =========================================================
// TAB 3: 36-Pad Live Foley Studio
// =========================================================
function renderPadsPanel() {
  renderSoundCatPills(els.padCatPills, ui.padSoundCat, (cat) => {
    ui.padSoundCat = cat;
    renderPadsPanel();
  });

  const filtered = ui.padSoundCat === 'all'
    ? FOLEY_CATALOG
    : FOLEY_CATALOG.filter((f) => f.cat === ui.padSoundCat);

  els.padGrid.innerHTML = '';
  filtered.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'foley-pad';
    btn.dataset.padId = item.id;
    btn.innerHTML = `
      <div style="display:flex;justify-content:space-between;width:100%;align-items:center;">
        <span class="pad-emoji">${item.emoji}</span>
        <span style="font-size:0.7rem;color:var(--amber);font-weight:800;">${item.cat}</span>
      </div>
      <div>
        <div class="pad-name">${item.name}</div>
        <div class="pad-desc">${item.desc}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      foleyEngine.play(item.id);
      btn.classList.add('hit');
      setTimeout(() => btn.classList.remove('hit'), 260);
    });
    els.padGrid.appendChild(btn);
  });
}

// =========================================================
// Live Real-Time Oscilloscope Waveform Visualizer (Canvas 2D)
// =========================================================
const waveBuf = new Uint8Array(512);
let idlePhase = 0;

function drawOscilloscope(canvas, accentColor) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(rect.width);
  const h = Math.round(rect.height);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(244, 185, 66, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  const hasAudio = foleyEngine.getWaveform(waveBuf);
  let maxAmp = 0;
  if (hasAudio) {
    for (let i = 0; i < waveBuf.length; i += 1) {
      const diff = Math.abs(waveBuf[i] - 128);
      if (diff > maxAmp) maxAmp = diff;
    }
  }

  ctx.beginPath();
  if (hasAudio && maxAmp > 2) {
    const slice = w / (waveBuf.length - 1);
    for (let i = 0; i < waveBuf.length; i += 1) {
      const norm = (waveBuf[i] - 128) / 128;
      const x = i * slice;
      const y = h / 2 + norm * (h * 0.44);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else {
    for (let x = 0; x <= w; x += 6) {
      const y = h / 2 + Math.sin(x * 0.025 + idlePhase) * 4.5 * Math.sin((x / w) * Math.PI);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(56, 217, 192, 0.45)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
}

function animateWaveforms() {
  idlePhase += 0.045;
  if (ui.activeTab === 'guess') {
    drawOscilloscope(els.waveCanvas, ui.isPlaying ? '#F4B942' : '#38D9C0');
  } else if (ui.activeTab === 'pads') {
    drawOscilloscope(els.padWaveCanvas, '#38D9C0');
  }
  requestAnimationFrame(animateWaveforms);
}

// =========================================================
// Event Wiring
// =========================================================
function bindEvents() {
  els.modeTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  els.btnStopAll.addEventListener('click', () => {
    foleyEngine.stopAll();
    ui.playingStepIdx = -1;
    renderClueHighlight();
    setOnAir(false, 'STANDBY 待命');
    showToast('⏹️ 已停止全部音效');
  });

  els.styleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.playStyle = btn.dataset.playStyle;
      els.styleBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderGuessPanel();
    });
  });

  els.btnPlayScene.addEventListener('click', playCurrentScenario);
  els.btnStopScene.addEventListener('click', () => {
    foleyEngine.stopAll();
    ui.playingStepIdx = -1;
    renderClueHighlight();
    setOnAir(false, 'STANDBY 待命');
  });

  els.btnNextScene.addEventListener('click', () => {
    ui.adHocScenario = null;
    const list = getFilteredScenarios();
    ui.scenarioIdx = (ui.scenarioIdx + 1) % Math.max(list.length, 1);
    resetQuestionState();
    renderCategories();
    renderGuessPanel();
    preloadCurrentScenario();
  });

  els.btnRandomScene.addEventListener('click', () => {
    ui.adHocScenario = null;
    const list = getFilteredScenarios();
    if (list.length > 1) {
      let next = ui.scenarioIdx;
      while (next === ui.scenarioIdx) {
        next = Math.floor(Math.random() * list.length);
      }
      ui.scenarioIdx = next;
    }
    resetQuestionState();
    renderCategories();
    renderGuessPanel();
    playCurrentScenario();
  });

  els.btnInfiniteRandom.addEventListener('click', () => {
    ui.adHocScenario = generateRandomScenario(FOLEY_CATALOG, 4);
    resetQuestionState();
    renderCategories();
    renderGuessPanel();
    showToast('🎲 已從 36 種正版擬音即時混出全新盲聽題！');
    playCurrentScenario();
  });

  els.btnHostReveal.addEventListener('click', () => {
    ui.revealed = true;
    foleyEngine.playUiCue('correct');
    renderGuessPanel();
  });

  // Director events
  els.dirBgSelect.addEventListener('change', (e) => {
    ui.directorBg = e.target.value;
  });

  els.btnDirClear.addEventListener('click', () => {
    ui.directorEvents = [];
    renderDirectorTimeline();
    showToast('已清空時間軸');
  });

  els.btnDirPreview.addEventListener('click', () => {
    if (!ui.directorEvents.length) {
      showToast('請先加入聲音到時間軸！');
      return;
    }
    foleyEngine.playSequence({ bg: ui.directorBg, events: ui.directorEvents });
    showToast('▶️ 正在試聽自編正版擬音劇本…');
  });

  els.btnDirBlindPlay.addEventListener('click', openDirectorBlindModal);
  els.btnDirSave.addEventListener('click', saveDirectorScenario);

  els.btnModalPlay.addEventListener('click', () => {
    foleyEngine.playSequence({ bg: ui.directorBg, events: ui.directorEvents });
  });

  els.btnModalReveal.addEventListener('click', () => {
    const ans = els.dirAnswerInput.value.trim() || '（導演沒寫文字謎底，請由導演口頭揭曉爆笑真相！）';
    const trackNames = ui.directorEvents
      .map((e, i) => {
        const m = FOLEY_BY_ID.get(e.id);
        return `${i + 1}. ${m ? `${m.emoji}${m.name}` : e.id}`;
      })
      .join(' → ');
    const bgName = ui.directorBg !== 'none' && FOLEY_BY_ID.get(ui.directorBg)
      ? `（背景：${FOLEY_BY_ID.get(ui.directorBg).emoji}${FOLEY_BY_ID.get(ui.directorBg).name}）`
      : '';
    els.modalRevealBox.innerHTML = `
      <div style="font-size:1.05rem;margin-bottom:6px;">🎬 <strong>謎底：${escapeHtml(ans)}</strong></div>
      <div style="font-size:0.84rem;opacity:0.9;">🎵 聲音順序：${escapeHtml(trackNames)} ${escapeHtml(bgName)}</div>
    `;
    els.modalRevealBox.hidden = false;
    foleyEngine.playUiCue('correct');
  });

  els.btnModalClose.addEventListener('click', () => {
    foleyEngine.stopAll();
    els.blindModal.classList.remove('open');
  });
  els.blindModal.addEventListener('click', (e) => {
    if (e.target === els.blindModal) {
      foleyEngine.stopAll();
      els.blindModal.classList.remove('open');
    }
  });

  // Pads DSP sliders
  els.sliderReverb.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    els.valReverb.textContent = `${pct}%`;
    foleyEngine.setReverb(pct / 100);
  });

  els.sliderPitch.addEventListener('input', (e) => {
    const scale = Number(e.target.value) / 100;
    els.valPitch.textContent = `${scale.toFixed(2)}x`;
    foleyEngine.setPitchScale(scale);
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Boot
bindEvents();
renderHeader();
renderCategories();
resetQuestionState();
renderGuessPanel();
renderDirectorPanel();
renderPadsPanel();
animateWaveforms();
