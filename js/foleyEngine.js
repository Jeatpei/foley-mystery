// 盲聽擬音劇場 v2｜正版 rudqlsdla/foleykit CC0 36 種真實擬音取樣 ＋ Web Audio 即時空間殘響混音引擎

export const FOLEY_CATEGORIES = [
  { id: 'all', label: '全部 36 音' },
  { id: '自然天氣', label: '🌧️ 自然天氣' },
  { id: '動物叫聲', label: '🐾 動物叫聲' },
  { id: '腳步門窗', label: '👣 腳步門窗' },
  { id: '物理敲擊', label: '🏀 物理彈跳' },
  { id: '居家生活', label: '🏠 居家生活' },
  { id: '交通街頭', label: '🚗 交通街頭' }
];

export const FOLEY_CATALOG = [
  // 🌧️ 自然天氣 (6)
  { id: 'rain', fk: 'nature.rain', cat: '自然天氣', emoji: '🌧️', name: '傾盆大雨', desc: '真實雨幕落葉與地面', duration: 3.4, isBgCapable: true },
  { id: 'thunder', fk: 'nature.thunder_clap', cat: '自然天氣', emoji: '⛈️', name: '暴雨炸雷', desc: '頭頂裂空閃電與低頻滾雷', duration: 3.4, isBgCapable: true },
  { id: 'wind', fk: 'nature.howling_wind', cat: '自然天氣', emoji: '🌬️', name: '呼嘯強風', desc: '屋簷門縫淒厲狂風', duration: 3.3, isBgCapable: true },
  { id: 'puddle', fk: 'nature.puddle_splash', cat: '自然天氣', emoji: '💦', name: '踩進大水坑', desc: '一腳踩入積水水花四濺', duration: 1.8, isBgCapable: false },
  { id: 'fire', fk: 'nature.fireplace', cat: '自然天氣', emoji: '🔥', name: '營火劈啪燒', desc: '溫暖木柴燃燒爆裂聲', duration: 3.2, isBgCapable: true },
  { id: 'ocean', fk: 'nature.wave_crash', cat: '自然天氣', emoji: '🌊', name: '海浪拍岸', desc: '浪花衝上沙灘退去聲', duration: 3.3, isBgCapable: true },

  // 🐾 動物叫聲 (4)
  { id: 'dog_bark', fk: 'nature.dog_bark', cat: '動物叫聲', emoji: '🐕', name: '狗狗汪汪叫', desc: '厚實兩聲護衛犬吠叫', duration: 1.9, isBgCapable: false },
  { id: 'cat_meow', fk: 'nature.cat_meow', cat: '動物叫聲', emoji: '🐈', name: '貓咪喵嗚叫', desc: '撒嬌又無辜的貓叫聲', duration: 1.9, isBgCapable: false },
  { id: 'rooster', fk: 'nature.rooster_crow', cat: '動物叫聲', emoji: '🐓', name: '公雞喔喔啼', desc: '清晨鄉下大公雞報曉', duration: 2.5, isBgCapable: false },
  { id: 'owl', fk: 'nature.owl_hoot', cat: '動物叫聲', emoji: '🦉', name: '貓頭鷹咕咕', desc: '深夜森林兩聲貓頭鷹鳴', duration: 2.2, isBgCapable: false },

  // 👣 腳步門窗 (6)
  { id: 'step_concrete', fk: 'props.footstep_concrete', cat: '腳步門窗', emoji: '👞', name: '走廊硬地板步', desc: '硬底鞋走過回音走廊', duration: 2.3, isBgCapable: false },
  { id: 'step_stairs', fk: 'props.footstep_stairs_down', cat: '腳步門窗', emoji: '🏃', name: '急促衝下樓梯', desc: '咚咚咚快速跑下樓梯', duration: 2.3, isBgCapable: false },
  { id: 'step_tile', fk: 'props.footstep_tile', cat: '腳步門窗', emoji: '👠', name: '磁磚清脆腳步', desc: '硬鞋跟敲擊磁磚聲', duration: 2.1, isBgCapable: false },
  { id: 'door_knock', fk: 'props.door_knock', cat: '腳步門窗', emoji: '✊', name: '木門敲三下', desc: '空心木門指節叩叩叩', duration: 1.8, isBgCapable: false },
  { id: 'door_slam', fk: 'props.door_slam', cat: '腳步門窗', emoji: '🚪', name: '砰！大力甩門', desc: '氣噗噗重重把門甩上', duration: 1.6, isBgCapable: false },
  { id: 'door_latch', fk: 'props.door_latch', cat: '腳步門窗', emoji: '🔒', name: '門鎖咔嚓開關', desc: '金屬門閂開關咔嚓聲', duration: 1.4, isBgCapable: false },

  // 🏀 物理敲擊、彈跳與掉落 (6)
  { id: 'pingpong', fk: 'props.small_plastic_bounce', cat: '物理敲擊', emoji: '🏓', name: '乒乓球彈跳', desc: '真實物理重力越彈越快', duration: 2.5, isBgCapable: false },
  { id: 'coin_spin', fk: 'props.coin_spin', cat: '物理敲擊', emoji: '🪙', name: '硬幣旋轉倒下', desc: '硬幣掉桌高速旋轉停下', duration: 2.7, isBgCapable: false },
  { id: 'billiard', fk: 'props.billiard_balls', cat: '物理敲擊', emoji: '🎱', name: '撞球清脆互撞', desc: '兩顆撞球高速撞擊聲', duration: 1.7, isBgCapable: false },
  { id: 'keys', fk: 'props.keys_jingle', cat: '物理敲擊', emoji: '🔑', name: '鑰匙串叮噹', desc: '掏出一大串金屬鑰匙', duration: 1.9, isBgCapable: false },
  { id: 'pot_lid', fk: 'props.pot_lid', cat: '物理敲擊', emoji: '🍳', name: '鍋蓋掉地鏗鏘', desc: '金屬鍋蓋落地劇烈搖晃', duration: 2.3, isBgCapable: false },
  { id: 'ice_shatter', fk: 'game.ice_shatter', cat: '物理敲擊', emoji: '🫧', name: '玻璃冰塊摔碎', desc: '清脆爆裂與碎片散落', duration: 1.9, isBgCapable: false },

  // 🏠 居家生活＆廚房辦公 (8)
  { id: 'alarm_clock', fk: 'props.alarm_clock_bell', cat: '居家生活', emoji: '⏰', name: '雙鈴鬧鐘狂響', desc: '老式雙鈴鬧鐘叮鈴鈴', duration: 2.3, isBgCapable: false },
  { id: 'phone_vibrate', fk: 'mecha.phone_vibrate', cat: '居家生活', emoji: '📱', name: '手機木桌震動', desc: '三段嗡嗡嗡桌上震動', duration: 2.2, isBgCapable: false },
  { id: 'microwave', fk: 'mecha.microwave_done', cat: '居家生活', emoji: '🍱', name: '微波爐逼逼逼', desc: '三聲加熱完成提示音', duration: 2.1, isBgCapable: false },
  { id: 'kettle', fk: 'mecha.kettle_whistle', cat: '居家生活', emoji: '🫖', name: '水壺滾水鳴笛', desc: '熱水滾開尖銳蒸氣哨', duration: 2.5, isBgCapable: false },
  { id: 'toilet_lid', fk: 'props.toilet_lid', cat: '居家生活', emoji: '🚽', name: '馬桶蓋啪蓋下', desc: '浴室回音塑膠蓋重放', duration: 1.6, isBgCapable: false },
  { id: 'cork_pop', fk: 'props.cork_pop', cat: '居家生活', emoji: '🍾', name: '香檳開瓶啵！', desc: '拔出軟木塞清脆空心啵', duration: 1.5, isBgCapable: false },
  { id: 'glasses_toast', fk: 'props.glasses_toast', cat: '居家生活', emoji: '🥂', name: '玻璃杯乾杯', desc: '高腳杯清脆碰撞長鳴', duration: 1.9, isBgCapable: false },
  { id: 'keyboard', fk: 'props.keyboard_typing', cat: '居家生活', emoji: '⌨️', name: '鍵盤啪啪打字', desc: '趕報告高速敲擊鍵盤', duration: 2.1, isBgCapable: false },

  // 🚗 交通街頭＆實用道具 (6)
  { id: 'car_start', fk: 'mecha.car_start', cat: '交通街頭', emoji: '🚗', name: '汽車引擎發動', desc: '轉鑰匙點火引擎轟隆', duration: 2.5, isBgCapable: false },
  { id: 'car_horn', fk: 'mecha.car_horn', cat: '交通街頭', emoji: '📯', name: '汽車喇叭叭叭', desc: '兩聲催促汽車喇叭聲', duration: 1.9, isBgCapable: false },
  { id: 'bicycle_bell', fk: 'mecha.bicycle_bell', cat: '交通街頭', emoji: '🚲', name: '腳踏車叮鈴鈴', desc: '清脆腳踏車鈴借過聲', duration: 1.7, isBgCapable: false },
  { id: 'siren', fk: 'mecha.siren_yelp', cat: '交通街頭', emoji: '🚨', name: '警車緊急鳴笛', desc: '近距離急促警笛聲', duration: 2.5, isBgCapable: false },
  { id: 'camera', fk: 'mecha.camera_shutter', cat: '交通街頭', emoji: '📷', name: '相機喀嚓快門', desc: '單眼快門喀嚓與捲片聲', duration: 1.6, isBgCapable: false },
  { id: 'desk_bell', fk: 'props.desk_bell', cat: '交通街頭', emoji: '🔔', name: '櫃檯服務鈴叮', desc: '飯店櫃檯／搶答按鈴', duration: 1.9, isBgCapable: false }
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

    this.buffers = new Map();
    this.loadingPromises = new Map();
    this.reverbMix = 0.16;  // 0..0.75（房間 → 體育館）
    this.pitchScale = 1.0;  // 0.75..1.35（放慢低沉 ↔ 加快清脆）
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
      this.masterGain.gain.value = 0.95;

      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();
      this.dryGain.gain.value = 1 - this.reverbMix * 0.35;
      this.wetGain.gain.value = this.reverbMix;

      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this._buildReverbIR(1.4, 3.0);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.78;

      this.dryGain.connect(this.masterGain);
      this.convolver.connect(this.wetGain);
      this.wetGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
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

  setReverb(amount) {
    this.reverbMix = Math.max(0, Math.min(0.75, Number(amount) || 0));
    if (this.wetGain && this.dryGain && this.ctx) {
      this.wetGain.gain.setTargetAtTime(this.reverbMix, this.ctx.currentTime, 0.03);
      this.dryGain.gain.setTargetAtTime(1 - this.reverbMix * 0.35, this.ctx.currentTime, 0.03);
    }
  }

  setPitchScale(scale) {
    this.pitchScale = Math.max(0.72, Math.min(1.38, Number(scale) || 1.0));
  }

  async loadSound(id) {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    if (this.buffers.has(id)) return this.buffers.get(id);
    if (this.loadingPromises.has(id)) return this.loadingPromises.get(id);

    const p = fetch(`./sounds/${encodeURIComponent(id)}.mp3`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => ctx.decodeAudioData(arr))
      .then((decoded) => {
        this.buffers.set(id, decoded);
        this.loadingPromises.delete(id);
        return decoded;
      })
      .catch(() => {
        this.loadingPromises.delete(id);
        return null;
      });

    this.loadingPromises.set(id, p);
    return p;
  }

  preloadIds(ids) {
    ids.forEach((id) => {
      if (id && id !== 'none') this.loadSound(id);
    });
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
   * 播放單一正版 foleykit 擬音（自動預載＋快取）
   */
  async play(id, { startOffset = 0, durationOverride = null, volume = 1.0, loop = false } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return 0;
    const buf = await this.loadSound(id);
    if (!buf) return 0;

    const t0 = ctx.currentTime + Math.max(0, startOffset);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = loop;
    src.playbackRate.value = loop ? 1.0 : this.pitchScale;

    const g = ctx.createGain();
    const realDur = durationOverride || (buf.duration / src.playbackRate.value);
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(volume, t0 + 0.02);
    if (durationOverride && loop) {
      g.gain.setValueAtTime(volume, t0 + Math.max(0.05, realDur - 0.35));
      g.gain.linearRampToValueAtTime(0.001, t0 + realDur);
    }

    src.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + realDur + 0.05);
    return realDur;
  }

  /**
   * 依時間軸精準預載並連續播放多軌正版 foleykit 聲音劇本
   */
  async playSequence({ bg = 'none', events = [] }, { onStepStart, onComplete } = {}) {
    this.stopAll();
    const ctx = this.ensureContext();
    if (!ctx || !events.length) {
      if (onComplete) onComplete();
      return 0;
    }

    this.isSequencePlaying = true;

    // 同步把這題用到的所有 MP3 先解碼完成，確保時間軸零延遲、零搶拍！
    const needed = new Set(events.map((e) => e.id));
    if (bg && bg !== 'none') needed.add(bg);
    await Promise.all([...needed].map((id) => this.loadSound(id)));

    if (!this.isSequencePlaying) return 0;

    let cursor = 0.12;
    const schedule = events.map((ev, idx) => {
      const buf = this.buffers.get(ev.id);
      const meta = FOLEY_BY_ID.get(ev.id) || { duration: 1.8 };
      const rawDur = buf ? buf.duration / this.pitchScale : meta.duration;
      const gapBefore = Number(ev.gapBefore) || 0;
      cursor += gapBefore;
      const startAt = cursor;
      cursor += Math.max(0.85, rawDur * 0.88);
      return { idx, id: ev.id, startAt, dur: rawDur };
    });
    const totalDur = cursor + 0.45;

    // 背景環境音（雨／雷／風／火／浪）溫柔鋪底貫穿整段劇本
    if (bg && bg !== 'none' && this.buffers.has(bg)) {
      this._scheduleBuffer(bg, 0.04, { durationOverride: totalDur, volume: 0.36, loop: true });
    }

    schedule.forEach((item) => {
      if (this.buffers.has(item.id)) {
        this._scheduleBuffer(item.id, item.startAt, { volume: 1.0, loop: false });
      }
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

  _scheduleBuffer(id, startOffset, { durationOverride = null, volume = 1.0, loop = false } = {}) {
    const buf = this.buffers.get(id);
    if (!buf || !this.ctx) return;
    const t0 = this.ctx.currentTime + Math.max(0, startOffset);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = loop;
    src.playbackRate.value = loop ? 1.0 : this.pitchScale;

    const realDur = durationOverride || (buf.duration / src.playbackRate.value);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(volume, t0 + 0.03);
    if (durationOverride && loop) {
      g.gain.setValueAtTime(volume, t0 + Math.max(0.06, realDur - 0.35));
      g.gain.linearRampToValueAtTime(0.001, t0 + realDur);
    }

    src.connect(g);
    this._routeOut(g, true);
    src.start(t0);
    this._track(src, t0 + realDur + 0.06);
  }

  // 遊戲 UI 反饋小音效（猜對清脆和弦 / 猜錯爆笑滑音）
  playUiCue(type) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    if (type === 'correct') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0 + i * 0.075);
        g.gain.setValueAtTime(0.001, t0 + i * 0.075);
        g.gain.exponentialRampToValueAtTime(0.16, t0 + i * 0.075 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + i * 0.075 + 0.32);
        osc.connect(g);
        this._routeOut(g, true);
        osc.start(t0 + i * 0.075);
        this._track(osc, t0 + i * 0.075 + 0.35);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, t0);
      osc.frequency.exponentialRampToValueAtTime(140, t0 + 0.16);
      osc.frequency.exponentialRampToValueAtTime(205, t0 + 0.25);
      osc.frequency.exponentialRampToValueAtTime(92, t0 + 0.44);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 850;
      g.gain.setValueAtTime(0.15, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.46);
      osc.connect(lp);
      lp.connect(g);
      this._routeOut(g, false);
      osc.start(t0);
      this._track(osc, t0 + 0.48);
    }
  }
}

export const foleyEngine = new FoleyEngine();
