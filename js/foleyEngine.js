// 盲聽擬音劇場｜100% 純程式即時運算擬音引擎（Web Audio API Procedural Foley DSP）
// 靈感源自 rudqlsdla/foleykit：零 MP3 檔案、全數學濾波與物理模型即時生成！

export const FOLEY_CATALOG = [
  // 自然與天氣
  { id: 'rain', cat: '自然天氣', emoji: '🌧️', name: '細雨滴答', desc: '綿密雨絲＋隨機水滴聲', duration: 2.8, isBgCapable: true },
  { id: 'thunder', cat: '自然天氣', emoji: '⛈️', name: '暴雨轟雷', desc: '低頻滾雷震撼裂空', duration: 3.0, isBgCapable: true },
  { id: 'wind', cat: '自然天氣', emoji: '🌬️', name: '強風呼嘯', desc: '共振風切高低起伏', duration: 2.8, isBgCapable: true },
  { id: 'water_splash', cat: '自然天氣', emoji: '💦', name: '踩水坑濺水', desc: '水花四濺與氣泡聲', duration: 1.3, isBgCapable: false },

  // 腳步與移動
  { id: 'step_hard', cat: '腳步移動', emoji: '👞', name: '硬地板腳步', desc: '走廊磁磚清脆走動', duration: 2.1, isBgCapable: false },
  { id: 'step_run', cat: '腳步移動', emoji: '🏃', name: '急促狂奔', desc: '球鞋加速奔跑＋急停', duration: 2.2, isBgCapable: false },
  { id: 'step_gravel', cat: '腳步移動', emoji: '🌿', name: '碎石草地步', desc: '沙沙踩踏碎石與落葉', duration: 2.1, isBgCapable: false },
  { id: 'door_creak', cat: '場景互動', emoji: '🚪', name: '木門吱呀開關', desc: '慢開門軸吱呀＋咔嚓鎖聲', duration: 2.0, isBgCapable: false },

  // 物理敲擊、掉落與彈跳
  { id: 'knock_wood', cat: '敲擊掉落', emoji: '✊', name: '敲木門叩叩', desc: '三下空心木門敲擊', duration: 1.4, isBgCapable: false },
  { id: 'drop_heavy', cat: '敲擊掉落', emoji: '💥', name: '重物摔落', desc: '沉重撞地悶響＋回彈', duration: 1.1, isBgCapable: false },
  { id: 'bounce_ball', cat: '敲擊掉落', emoji: '🏀', name: '球體物理彈跳', desc: '重力遞減越彈越快！', duration: 2.4, isBgCapable: false },
  { id: 'metal_clang', cat: '敲擊掉落', emoji: '🥄', name: '金屬清脆掉地', desc: '不鏽鋼便當盒／湯匙鏗鏘', duration: 1.5, isBgCapable: false },
  { id: 'glass_shatter', cat: '敲擊掉落', emoji: '🫧', name: '玻璃杯摔碎', desc: '爆裂撞擊＋碎玻璃散落', duration: 1.7, isBgCapable: false },

  // 校園＆張力特效
  { id: 'whistle', cat: '校園張力', emoji: '📣', name: '體育老師哨音', desc: '經典滾珠高頻顫音哨', duration: 1.3, isBgCapable: false },
  { id: 'school_bell', cat: '校園張力', emoji: '🔔', name: '上下課鐘聲', desc: '校園經典四音鐘響', duration: 2.6, isBgCapable: false },
  { id: 'heartbeat', cat: '校園張力', emoji: '💓', name: '緊張心跳加速', desc: '撲通撲通懸疑低頻心跳', duration: 2.3, isBgCapable: false }
];

export const FOLEY_BY_ID = new Map(FOLEY_CATALOG.map((f) => [f.id, f]));

class FoleyEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.convolver = null;
    this.analyser = null;
    this.noiseBuffer = null;
    this.pinkBuffer = null;

    this.reverbMix = 0.24;  // 0..0.75 (房間 → 體育館)
    this.pitchScale = 1.0;  // 0.72..1.35 (低沉軟 → 清脆硬)
    this.activeNodes = new Set();
    this.activeTimers = new Set();
    this.isSequencePlaying = false;
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.88;

      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();
      this.dryGain.gain.value = 1 - this.reverbMix * 0.45;
      this.wetGain.gain.value = this.reverbMix;

      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this._buildReverbIR(1.6, 2.8);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.78;

      this.dryGain.connect(this.masterGain);
      this.convolver.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.noiseBuffer = this._buildWhiteNoise(3.5);
      this.pinkBuffer = this._buildPinkNoise(3.5);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setReverb(amount) {
    this.reverbMix = Math.max(0, Math.min(0.8, Number(amount) || 0));
    if (this.wetGain && this.dryGain && this.ctx) {
      this.wetGain.gain.setTargetAtTime(this.reverbMix, this.ctx.currentTime, 0.03);
      this.dryGain.gain.setTargetAtTime(1 - this.reverbMix * 0.4, this.ctx.currentTime, 0.03);
    }
  }

  setPitchScale(scale) {
    this.pitchScale = Math.max(0.7, Math.min(1.4, Number(scale) || 1.0));
  }

  _buildWhiteNoise(seconds) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * seconds);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  _buildPinkNoise(seconds) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * seconds);
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.12;
      b6 = white * 0.115926;
    }
    return buf;
  }

  _buildReverbIR(duration, decay) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * duration);
    const buf = this.ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  _routeOut(node, sendWet = true) {
    node.connect(this.dryGain);
    if (sendWet && this.convolver) node.connect(this.convolver);
  }

  _track(node, stopAt) {
    this.activeNodes.add(node);
    node.onended = () => this.activeNodes.delete(node);
    if (stopAt !== undefined) {
      try { node.stop(stopAt); } catch {}
    }
  }

  stopAll() {
    this.isSequencePlaying = false;
    for (const id of this.activeTimers) clearTimeout(id);
    this.activeTimers.clear();
    for (const n of this.activeNodes) {
      try { n.stop(); } catch {}
      try { n.disconnect(); } catch {}
    }
    this.activeNodes.clear();
  }

  getWaveform(outArray) {
    if (!this.analyser) {
      outArray.fill(128);
      return false;
    }
    this.analyser.getByteTimeDomainData(outArray);
    return true;
  }

  /**
   * 播放單一程式運算擬音
   */
  play(id, { startOffset = 0, durationOverride = null, volume = 1.0, pitchMult = 1.0 } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return 0;
    const t0 = ctx.currentTime + Math.max(0, startOffset);
    const p = this.pitchScale * pitchMult;

    switch (id) {
      case 'rain': return this._playRain(t0, durationOverride || 2.8, volume, p);
      case 'thunder': return this._playThunder(t0, durationOverride || 3.0, volume, p);
      case 'wind': return this._playWind(t0, durationOverride || 2.8, volume, p);
      case 'water_splash': return this._playSplash(t0, volume, p);
      case 'step_hard': return this._playStepHard(t0, 5, 0.38, volume, p);
      case 'step_run': return this._playStepRun(t0, volume, p);
      case 'step_gravel': return this._playStepGravel(t0, 5, 0.36, volume, p);
      case 'knock_wood': return this._playKnockWood(t0, volume, p);
      case 'drop_heavy': return this._playDropHeavy(t0, volume, p);
      case 'bounce_ball': return this._playBounceBall(t0, volume, p);
      case 'metal_clang': return this._playMetalClang(t0, volume, p);
      case 'glass_shatter': return this._playGlassShatter(t0, volume, p);
      case 'door_creak': return this._playDoorCreak(t0, volume, p);
      case 'whistle': return this._playWhistle(t0, volume, p);
      case 'school_bell': return this._playSchoolBell(t0, volume, p);
      case 'heartbeat': return this._playHeartbeat(t0, volume, p);
      default: return this._playKnockWood(t0, volume, p);
    }
  }

  /**
   * 依時間軸連續播放一段多軌聲音故事（支援背景環境音疊加＋每軌回呼）
   */
  playSequence({ bg = 'none', events = [] }, { onStepStart, onComplete } = {}) {
    this.stopAll();
    const ctx = this.ensureContext();
    if (!ctx || !events.length) {
      if (onComplete) onComplete();
      return 0;
    }

    this.isSequencePlaying = true;

    // 計算總長度
    let cursor = 0.15;
    const schedule = events.map((ev, idx) => {
      const meta = FOLEY_BY_ID.get(ev.id) || { duration: 1.5 };
      const gapBefore = Number(ev.gapBefore) || 0;
      cursor += gapBefore;
      const startAt = cursor;
      const dur = meta.duration;
      cursor += Math.max(0.55, dur * 0.78);
      return { idx, id: ev.id, startAt, dur };
    });
    const totalDur = cursor + 0.55;

    // 若有背景環境音（雨／風／雷），鋪底貫穿整場劇情！
    if (bg && bg !== 'none') {
      this.play(bg, { startOffset: 0.05, durationOverride: totalDur, volume: 0.48 });
    }

    // 排程每個擬音事件與 UI 進度回呼
    schedule.forEach((item) => {
      this.play(item.id, { startOffset: item.startAt, volume: 1.0 });
      const tid = setTimeout(() => {
        this.activeTimers.delete(tid);
        if (this.isSequencePlaying && onStepStart) onStepStart(item.idx, item.id);
      }, Math.round(item.startAt * 1000));
      this.activeTimers.add(tid);
    });

    const endTid = setTimeout(() => {
      this.activeTimers.delete(endTid);
      this.isSequencePlaying = false;
      if (onComplete) onComplete();
    }, Math.round(totalDur * 1000));
    this.activeTimers.add(endTid);

    return totalDur;
  }

  // 遊戲反饋小音效（猜對慶祝 / 猜錯爆笑彈簧）
  playUiCue(type) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    if (type === 'correct') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0 + i * 0.08);
        g.gain.setValueAtTime(0.001, t0 + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.18, t0 + i * 0.08 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + i * 0.08 + 0.34);
        osc.connect(g);
        this._routeOut(g, true);
        osc.start(t0 + i * 0.08);
        this._track(osc, t0 + i * 0.08 + 0.36);
      });
    } else if (type === 'wrong') {
      // 爆笑喜劇「嘓嘓～」彈簧滑落聲
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(340, t0);
      osc.frequency.exponentialRampToValueAtTime(145, t0 + 0.16);
      osc.frequency.exponentialRampToValueAtTime(220, t0 + 0.26);
      osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.45);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 900;
      g.gain.setValueAtTime(0.18, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.48);
      osc.connect(lp);
      lp.connect(g);
      this._routeOut(g, false);
      osc.start(t0);
      this._track(osc, t0 + 0.5);
    }
  }

  // =========================================================
  // 16 種純程式運算擬音合成器（Procedural DSP Generators）
  // =========================================================

  _playRain(t0, dur, vol, p) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.pinkBuffer;
    src.loop = true;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 900 * p;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 5400 * p;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.32 * vol, t0 + 0.25);
    g.gain.setValueAtTime(0.32 * vol, t0 + Math.max(0.3, dur - 0.35));
    g.gain.linearRampToValueAtTime(0.001, t0 + dur);

    src.connect(hp);
    hp.connect(lp);
    lp.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + dur + 0.05);

    // 隨機點綴清脆雨滴聲
    const dropCount = Math.floor(dur * 8);
    for (let i = 0; i < dropCount; i += 1) {
      const dt = t0 + Math.random() * (dur - 0.15);
      const osc = ctx.createOscillator();
      const dg = ctx.createGain();
      const f = (1600 + Math.random() * 2400) * p;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, dt);
      osc.frequency.exponentialRampToValueAtTime(f * 1.45, dt + 0.035);
      dg.gain.setValueAtTime(0.001, dt);
      dg.gain.linearRampToValueAtTime((0.03 + Math.random() * 0.04) * vol, dt + 0.005);
      dg.gain.exponentialRampToValueAtTime(0.0008, dt + 0.045);
      osc.connect(dg);
      this._routeOut(dg, true);
      osc.start(dt);
      this._track(osc, dt + 0.05);
    }
    return dur;
  }

  _playThunder(t0, dur, vol, p) {
    const ctx = this.ctx;
    // 先給一點暴雨底聲
    this._playRain(t0, dur, vol * 0.45, p);

    // 閃電劈裂高頻瞬間 + 滾動低頻轟雷
    const src = ctx.createBufferSource();
    src.buffer = this.pinkBuffer;
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1400 * p, t0);
    lp.frequency.exponentialRampToValueAtTime(115 * p, t0 + 0.55);
    lp.frequency.linearRampToValueAtTime(220 * p, t0 + 1.15);
    lp.frequency.exponentialRampToValueAtTime(65 * p, t0 + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.95 * vol, t0 + 0.04);
    g.gain.exponentialRampToValueAtTime(0.35 * vol, t0 + 0.65);
    g.gain.linearRampToValueAtTime(0.55 * vol, t0 + 1.1);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

    src.connect(lp);
    lp.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + dur + 0.05);
    return dur;
  }

  _playWind(t0, dur, vol, p) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.pinkBuffer;
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 4.6;
    bp.frequency.setValueAtTime(260 * p, t0);
    bp.frequency.linearRampToValueAtTime(760 * p, t0 + dur * 0.42);
    bp.frequency.linearRampToValueAtTime(310 * p, t0 + dur * 0.78);
    bp.frequency.linearRampToValueAtTime(520 * p, t0 + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.52 * vol, t0 + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.28 * vol, t0 + dur * 0.72);
    g.gain.linearRampToValueAtTime(0.001, t0 + dur);

    src.connect(bp);
    bp.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + dur + 0.05);
    return dur;
  }

  _playSplash(t0, vol, p) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(1400 * p, t0);
    bp.frequency.exponentialRampToValueAtTime(2800 * p, t0 + 0.14);
    bp.frequency.exponentialRampToValueAtTime(700 * p, t0 + 0.75);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.65 * vol, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.85);

    src.connect(bp);
    bp.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + 0.9);

    // 水花泡泡餘音
    for (let i = 0; i < 6; i += 1) {
      const dt = t0 + 0.12 + i * 0.12 + Math.random() * 0.05;
      const osc = ctx.createOscillator();
      const bg = ctx.createGain();
      const base = (360 + Math.random() * 480) * p;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, dt);
      osc.frequency.exponentialRampToValueAtTime(base * 2.1, dt + 0.06);
      bg.gain.setValueAtTime(0.09 * vol, dt);
      bg.gain.exponentialRampToValueAtTime(0.001, dt + 0.07);
      osc.connect(bg);
      this._routeOut(bg, true);
      osc.start(dt);
      this._track(osc, dt + 0.08);
    }
    return 1.3;
  }

  _singleHardStep(t, vol, p) {
    const ctx = this.ctx;
    // 鞋跟悶響
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155 * p, t);
    osc.frequency.exponentialRampToValueAtTime(52 * p, t + 0.075);
    og.gain.setValueAtTime(0.45 * vol, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
    osc.connect(og);
    this._routeOut(og, true);
    osc.start(t);
    this._track(osc, t + 0.095);

    // 地板清脆鞋底聲
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = (950 + Math.random() * 220) * p;
    bp.Q.value = 2.4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.38 * vol, t + 0.015);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    src.connect(bp);
    bp.connect(ng);
    this._routeOut(ng, true);
    src.start(t + 0.015);
    this._track(src, t + 0.09);
  }

  _playStepHard(t0, count, stepInterval, vol, p) {
    for (let i = 0; i < count; i += 1) {
      const jitter = (Math.random() - 0.5) * 0.025;
      const accent = i % 2 === 0 ? 1.0 : 0.85;
      this._singleHardStep(t0 + i * stepInterval + jitter, vol * accent, p * (0.97 + Math.random() * 0.06));
    }
    return count * stepInterval + 0.2;
  }

  _playStepRun(t0, vol, p) {
    // 加速狂奔 8 步＋最後一聲球鞋急停吱一聲！
    let t = t0;
    const intervals = [0.24, 0.21, 0.19, 0.17, 0.16, 0.16, 0.17, 0.2];
    intervals.forEach((dt, i) => {
      this._singleHardStep(t, vol * (0.85 + (i % 2) * 0.15), p * 1.08);
      t += dt;
    });
    // 急停球鞋摩擦聲
    const sq = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sq.type = 'triangle';
    sq.frequency.setValueAtTime(2950 * p, t);
    sq.frequency.exponentialRampToValueAtTime(2150 * p, t + 0.18);
    sg.gain.setValueAtTime(0.001, t);
    sg.gain.linearRampToValueAtTime(0.16 * vol, t + 0.02);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    sq.connect(sg);
    this._routeOut(sg, true);
    sq.start(t);
    this._track(sq, t + 0.22);
    return 2.2;
  }

  _playStepGravel(t0, count, interval, vol, p) {
    const ctx = this.ctx;
    for (let i = 0; i < count; i += 1) {
      const st = t0 + i * interval;
      // 每一腳包含 4 個微顆粒碎石摩擦
      for (let gIdx = 0; gIdx < 4; gIdx += 1) {
        const gt = st + gIdx * 0.028 + Math.random() * 0.015;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.value = (2400 + Math.random() * 2200) * p;
        hp.Q.value = 1.8;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.28 * vol, gt);
        gain.gain.exponentialRampToValueAtTime(0.001, gt + 0.065);
        src.connect(hp);
        hp.connect(gain);
        this._routeOut(gain, false);
        src.start(gt);
        this._track(src, gt + 0.075);
      }
    }
    return count * interval + 0.25;
  }

  _playKnockWood(t0, vol, p) {
    const ctx = this.ctx;
    const times = [0, 0.22, 0.44, 0.82];
    times.forEach((off, i) => {
      const t = t0 + off;
      const v = vol * (i === 3 ? 0.95 : 0.85);
      // 木門共振主體
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(245 * p, t);
      osc.frequency.exponentialRampToValueAtTime(115 * p, t + 0.065);
      og.gain.setValueAtTime(0.55 * v, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(og);
      this._routeOut(og, true);
      osc.start(t);
      this._track(osc, t + 0.09);

      // 指節敲擊木面瞬態
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620 * p;
      bp.Q.value = 3.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.45 * v, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
      src.connect(bp);
      bp.connect(ng);
      this._routeOut(ng, true);
      src.start(t);
      this._track(src, t + 0.055);
    });
    return 1.4;
  }

  _playDropHeavy(t0, vol, p) {
    const ctx = this.ctx;
    // 主撞擊重低音
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135 * p, t0);
    osc.frequency.exponentialRampToValueAtTime(38 * p, t0 + 0.22);
    og.gain.setValueAtTime(0.95 * vol, t0);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.34);
    osc.connect(og);
    this._routeOut(og, true);
    osc.start(t0);
    this._track(osc, t0 + 0.36);

    // 地面拍擊噪音
    const src = ctx.createBufferSource();
    src.buffer = this.pinkBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 780 * p;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.85 * vol, t0);
    ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
    src.connect(lp);
    lp.connect(ng);
    this._routeOut(ng, true);
    src.start(t0);
    this._track(src, t0 + 0.18);

    // 落地後微回彈一下
    const t2 = t0 + 0.24;
    const osc2 = ctx.createOscillator();
    const og2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(110 * p, t2);
    osc2.frequency.exponentialRampToValueAtTime(48 * p, t2 + 0.1);
    og2.gain.setValueAtTime(0.32 * vol, t2);
    og2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.12);
    osc2.connect(og2);
    this._routeOut(og2, true);
    osc2.start(t2);
    this._track(osc2, t2 + 0.14);
    return 1.1;
  }

  _playBounceBall(t0, vol, p) {
    const ctx = this.ctx;
    // 真實物理重力彈跳時間遞減：dt_n = dt_0 * 0.72^n
    let t = t0;
    let dt = 0.56;
    for (let k = 0; k < 8; k += 1) {
      const energy = Math.pow(0.76, k);
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      const startF = (195 + k * 24) * p;
      const endF = (98 + k * 14) * p;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startF, t);
      osc.frequency.exponentialRampToValueAtTime(endF, t + 0.085);
      og.gain.setValueAtTime(0.72 * vol * energy, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(og);
      this._routeOut(og, true);
      osc.start(t);
      this._track(osc, t + 0.12);

      // 橡膠球面拍地清脆聲
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = (680 + k * 60) * p;
      bp.Q.value = 2.0;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.28 * vol * energy, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
      src.connect(bp);
      bp.connect(ng);
      this._routeOut(ng, true);
      src.start(t);
      this._track(src, t + 0.04);

      t += dt;
      dt *= 0.72;
    }
    return 2.4;
  }

  _playMetalClang(t0, vol, p) {
    const ctx = this.ctx;
    // 非整數倍金屬泛音列（鏗鏘敲擊＋微彈）
    const ratios = [1, 1.61, 2.58, 3.87, 5.42];
    const baseF = 690 * p;
    [0, 0.23].forEach((off, hitIdx) => {
      const t = t0 + off;
      const hv = vol * (hitIdx === 0 ? 1 : 0.48);
      ratios.forEach((r, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseF * r, t);
        const decay = 0.85 / (1 + idx * 0.55);
        g.gain.setValueAtTime((0.22 / (1 + idx * 0.4)) * hv, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + decay);
        osc.connect(g);
        this._routeOut(g, true);
        osc.start(t);
        this._track(osc, t + decay + 0.03);
      });
    });
    return 1.5;
  }

  _playGlassShatter(t0, vol, p) {
    const ctx = this.ctx;
    // 瞬間爆裂噪音
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2600 * p;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.62 * vol, t0);
    ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
    src.connect(hp);
    hp.connect(ng);
    this._routeOut(ng, true);
    src.start(t0);
    this._track(src, t0 + 0.25);

    // 18 片碎玻璃叮噹散落
    for (let i = 0; i < 18; i += 1) {
      const dt = t0 + Math.pow(i / 18, 1.55) * 1.15 + Math.random() * 0.04;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = (2700 + Math.random() * 4800) * p;
      const amp = (0.14 - (i / 18) * 0.09) * vol;
      g.gain.setValueAtTime(Math.max(0.02, amp), dt);
      g.gain.exponentialRampToValueAtTime(0.0008, dt + 0.09 + Math.random() * 0.14);
      osc.connect(g);
      this._routeOut(g, true);
      osc.start(dt);
      this._track(osc, dt + 0.26);
    }
    return 1.7;
  }

  _playDoorCreak(t0, vol, p) {
    const ctx = this.ctx;
    // 木門軸摩擦吱呀聲（鋸齒波經窄頻共鳴濾波＋緩慢音高起伏）
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165 * p, t0);
    osc.frequency.linearRampToValueAtTime(320 * p, t0 + 0.55);
    osc.frequency.linearRampToValueAtTime(210 * p, t0 + 1.05);
    osc.frequency.linearRampToValueAtTime(140 * p, t0 + 1.45);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 920 * p;
    bp.Q.value = 6.5;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.32 * vol, t0 + 0.18);
    g.gain.linearRampToValueAtTime(0.2 * vol, t0 + 0.85);
    g.gain.linearRampToValueAtTime(0.001, t0 + 1.48);

    osc.connect(bp);
    bp.connect(g);
    this._routeOut(g, true);
    osc.start(t0);
    this._track(osc, t0 + 1.52);

    // 結尾門鎖咔嚓聲
    const clickT = t0 + 1.56;
    const cSrc = ctx.createBufferSource();
    cSrc.buffer = this.noiseBuffer;
    const cBp = ctx.createBiquadFilter();
    cBp.type = 'bandpass';
    cBp.frequency.value = 1850 * p;
    cBp.Q.value = 3.0;
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.42 * vol, clickT);
    cg.gain.exponentialRampToValueAtTime(0.001, clickT + 0.05);
    cSrc.connect(cBp);
    cBp.connect(cg);
    this._routeOut(cg, true);
    cSrc.start(clickT);
    this._track(cSrc, clickT + 0.06);
    return 2.0;
  }

  _playWhistle(t0, vol, p) {
    const ctx = this.ctx;
    // 經典體育老師滾珠哨（2850Hz 主音＋34Hz 滾珠快速顫音！）
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2750 * p, t0);
    osc.frequency.linearRampToValueAtTime(2920 * p, t0 + 0.12);
    osc.frequency.setValueAtTime(2880 * p, t0 + 0.95);
    osc.frequency.exponentialRampToValueAtTime(2400 * p, t0 + 1.15);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 34;
    lfoGain.gain.value = 135 * p;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(0.28 * vol, t0 + 0.04);
    g.gain.setValueAtTime(0.26 * vol, t0 + 0.98);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.18);

    osc.connect(g);
    this._routeOut(g, true);
    osc.start(t0);
    lfo.start(t0);
    this._track(osc, t0 + 1.2);
    this._track(lfo, t0 + 1.2);

    // 氣流嘶嘶聲
    const air = ctx.createBufferSource();
    air.buffer = this.noiseBuffer;
    const abp = ctx.createBiquadFilter();
    abp.type = 'bandpass';
    abp.frequency.value = 3400 * p;
    abp.Q.value = 4;
    const ag = ctx.createGain();
    ag.gain.setValueAtTime(0.08 * vol, t0);
    ag.gain.exponentialRampToValueAtTime(0.001, t0 + 1.15);
    air.connect(abp);
    abp.connect(ag);
    this._routeOut(ag, true);
    air.start(t0);
    this._track(air, t0 + 1.18);
    return 1.3;
  }

  _playSchoolBell(t0, vol, p) {
    const ctx = this.ctx;
    // 經典台灣校園鐘聲（西敏寺四音：E5 - C5 - D5 - G4）
    const notes = [659.25, 523.25, 587.33, 392.0];
    notes.forEach((freq, i) => {
      const t = t0 + i * 0.52;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      overtone.type = 'sine';
      osc.frequency.value = freq * p;
      overtone.frequency.value = freq * 2.0 * p;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.28 * vol, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.95);
      const og = ctx.createGain();
      og.gain.value = 0.22;
      osc.connect(g);
      overtone.connect(og);
      og.connect(g);
      this._routeOut(g, true);
      osc.start(t);
      overtone.start(t);
      this._track(osc, t + 1.0);
      this._track(overtone, t + 1.0);
    });
    return 2.6;
  }

  _playHeartbeat(t0, vol, p) {
    const ctx = this.ctx;
    // 四組漸快「撲通、撲通」低頻心跳
    const beats = [0, 0.62, 1.16, 1.62];
    beats.forEach((off) => {
      const t = t0 + off;
      // lub
      this._heartThump(t, 64 * p, 0.82 * vol);
      // dub
      this._heartThump(t + 0.17, 52 * p, 0.62 * vol);
    });
    return 2.3;
  }

  _heartThump(t, freq, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.35, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.65, t + 0.13);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    this._routeOut(g, false);
    osc.start(t);
    this._track(osc, t + 0.18);
  }
}

export const foleyEngine = new FoleyEngine();
