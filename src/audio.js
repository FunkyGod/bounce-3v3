/**
 * 纯 WebAudio 合成音效：运球、打铁、空心入网、篮板、哨声、蜂鸣器、观众人浪环境音。
 * 不需要任何音频素材。
 */
export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.crowdGain = null;
    this.crowdFilter = null;
    this.noiseBuf = null;
    this.hype = 0;

    /* ---- 节拍音乐状态 ---- */
    this.musicGain = null; // 音乐独立 bus，接 master（受 mute 控制）
    this._musicTimer = null;
    this._musicActive = false; // 是否在排程（hype≤0.02 / 静音 / 后台时为 false）
    this._musicMuted = false;
    this._step = 0; // 0..15 十六分音符步进
    this._bar = 0;
    this._nextNoteTime = 0; // ctx.currentTime 基准的下一个 step 时间
    this._bpm = 90;
    this._energy = 0.1;
    this._resumeHype = 0.3; // 暂停前的 hype（wake 时恢复）
    this._pausedByHype = false;
    this._musicStats = { steps: 0, nodes: 0, bars: 0 };
  }

  /** 回前台/用户手势时尝试恢复被系统挂起的音频上下文（iOS Safari 后台恢复必需） */
  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && this.ctx.state === 'running') this._applyMusicLevel();
  }

  init() {
    if (this.ctx) {
      this.resume();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.85;
      this.master.connect(this.ctx.destination);

      // 2 秒白噪声缓冲
      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // 略偏粉噪
        last = (last + 0.035 * white) / 1.035;
        d[i] = white * 0.45 + last * 3.2;
      }
      this.noiseBuf = buf;
      this.startCrowd();
      // 首次手势：若还没有 hype（例如标题页点声音键），按菜单舒缓铺垫启动音乐
      if (this.hype <= 0.02) this.hype = 0.1;
      this._initMusic();
    } catch (e) {
      console.warn('音频初始化失败', e);
    }
  }

  setMuted(m) {
    this.muted = !!m;
    this._musicMuted = this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.85;
    if (this.ctx && this.musicGain) {
      if (this.muted) {
        this._musicActive = false;
        this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      } else {
        this._applyMusicLevel();
      }
    }
  }

  startCrowd() {
    if (!this.ctx || this.crowdGain) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 720;
    lp.Q.value = 0.4;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 120;
    const g = this.ctx.createGain();
    g.gain.value = 0.07;
    src.connect(lp).connect(hp).connect(g).connect(this.master);
    src.start();
    this.crowdGain = g;
    this.crowdFilter = lp;
  }

  setHype(h) {
    const hv = Math.max(0, Number.isFinite(h) ? h : 0);
    this.hype = hv;
    if (hv > 0.02) {
      this._resumeHype = hv; // 记住暂停前的热度，恢复时用
      this._pausedByHype = false;
    } else {
      this._pausedByHype = true;
    }
    if (this.ctx && this.crowdGain) {
      const t = this.ctx.currentTime;
      const target = 0.055 + Math.min(hv, 1) * 0.14;
      this.crowdGain.gain.setTargetAtTime(target, t, 0.25);
      this.crowdFilter.frequency.setTargetAtTime(650 + hv * 900, t, 0.3);
    }
    this._applyMusicLevel();
  }

  /* ================================================================== */
  /* WebAudio 循环节拍音乐：16 步 hip-hop/funk，完全合成，前瞻 0.2s 调度       */
  /* ================================================================== */
  _levelFor(h) {
    if (h <= 0.02) return 0;
    if (h <= 0.18) return 0.11; // 标题/铺垫：仅鼓 + 低频
    if (h <= 0.55) return 0.14; // 常规比赛：加镲/和弦 pluck
    return 0.16; // 高潮：128 BPM + 额外层次（独立 music bus，不压过 SFX）
  }

  _targetBpmFor(h) {
    if (h <= 0.18) return 90;
    if (h <= 0.55) return 104;
    if (h <= 0.8) return 118;
    return 128;
  }

  _energyFor(h) {
    if (h <= 0.02) return 0;
    if (h <= 0.18) return 0.12;
    if (h <= 0.55) return 0.45;
    if (h <= 0.8) return 0.72;
    return 0.95;
  }

  /** 暂停恢复/游戏音效出现时的兜底：game.js 的 togglePause 只调了 setHype(0)，
   *  恢复时未必再调 setHype，这里用暂停前热度自动唤醒（不依赖 game.js 改动）。 */
  wake() {
    if (this._musicMuted) return;
    if (this.hype <= 0.02) {
      this.hype = this._resumeHype > 0.02 ? this._resumeHype : 0.3;
      this._pausedByHype = false;
      if (this.ctx && this.crowdGain) {
        const t = this.ctx.currentTime;
        this.crowdGain.gain.setTargetAtTime(0.055 + Math.min(this.hype, 1) * 0.14, t, 0.25);
        this.crowdFilter.frequency.setTargetAtTime(650 + this.hype * 900, t, 0.3);
      }
      this._applyMusicLevel();
    }
  }

  _initMusic() {
    if (!this.ctx || this.musicGain) return;
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.master);
    this._musicTimer = setInterval(() => this._musicTick(), 25);
    this._nextNoteTime = 0;
    this._step = 0;
    this._bar = 0;
    this._bpm = this._targetBpmFor(this.hype);
    this._energy = this._energyFor(this.hype);
    this._musicActive = false;
    this._musicMuted = this.muted;
    this._applyMusicLevel(true);
  }

  _applyMusicLevel(force = false) {
    if (!this.ctx || !this.musicGain) return;
    const t = this.ctx.currentTime;
    const lvl = this._musicMuted ? 0 : this._levelFor(this.hype);
    const g = this.musicGain.gain;
    if (lvl <= 0.001) {
      if (this._musicActive || force) {
        this._musicActive = false;
        g.cancelScheduledValues(t);
        g.setTargetAtTime(0, t, 0.16); // 淡出；已排程的 0.2s 内音符自然衰减
      }
      return;
    }
    const wasActive = this._musicActive;
    this._musicActive = true;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(lvl, t, 0.2);
    if (!wasActive || force) {
      // 从静音/暂停重新进入：重置时间线与速度，避免补排一堆“过去”的音符
      this._nextNoteTime = t + 0.06;
      this._step = 0;
      this._bar = 0;
      this._bpm = this._targetBpmFor(this.hype);
      this._energy = this._energyFor(this.hype);
    }
  }

  _musicTick() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.musicGain || !this._musicActive || this._musicMuted) return;
    const t = ctx.currentTime;
    const LOOKAHEAD = 0.2;
    if (this._nextNoteTime < t - 0.25 || this._nextNoteTime === 0) {
      // 后台恢复/长卡顿：丢弃欠账，从当前位置继续
      this._nextNoteTime = t + 0.05;
      this._step = 0;
    }
    const targetE = this._energyFor(this.hype);
    this._energy += (targetE - this._energy) * 0.1; // 平滑能量（层次变化不硬切）
    let guard = 0;
    while (this._nextNoteTime < t + LOOKAHEAD && guard++ < 8) {
      this._scheduleStep(this._step, this._nextNoteTime);
      this._nextNoteTime += 60 / this._bpm / 4; // 十六分音符
      if (this._step === 15) {
        this._step = 0;
        this._bar++;
        this._musicStats.bars++;
        // 速度只在每小节边界小步滑向目标（每小节最多 ±14 BPM），避免硬切
        const tb = this._targetBpmFor(this.hype);
        const d = tb - this._bpm;
        if (Math.abs(d) > 0.5) this._bpm += Math.sign(d) * Math.min(Math.abs(d), 14);
      } else {
        this._step++;
      }
    }
  }

  _scheduleStep(step, t) {
    const e = this._energy;
    const bar = this._bar % 4;
    this._musicStats.steps++;
    const G = this.musicGain;

    /* 鼓组：boom-bap 底鼓 + 2/4 拍军鼓 + 镲片层次 */
    if (step === 0) this._mKick(t, 0.95, G);
    if (step === 6) this._mKick(t, 0.78, G);
    if (e > 0.4 && step === 10) this._mKick(t, 0.62, G);
    if (e > 0.75 && step === 14) this._mKick(t, 0.55, G);
    if (step === 4 || step === 12) this._mSnare(t, 0.5 + 0.1 * e, e > 0.7 ? 0.32 : 0, G);
    if (e > 0.6 && step === 15) this._mSnare(t, 0.16, 0, G);
    if (step % 2 === 0) this._mHat(t, false, 0.15 + 0.07 * e, G);
    else if (e > 0.35) this._mHat(t, false, 0.06 + 0.06 * e, G);
    if (e > 0.65 && (step === 7 || step === 15)) this._mHat(t, true, 0.15, G);

    /* 贝斯：Am - F - C - G 四小节进行，切分律动 */
    const roots = [55.0, 87.31, 65.41, 49.0]; // A1 / F2 / C2 / G1
    const R = roots[bar];
    const bassSteps = { 0: 1, 3: 1, 6: 1, 8: 1, 11: 1, 14: 1 };
    if (bassSteps[step]) {
      const octave = (step === 6 || step === 14) && e > 0.4;
      this._mBass(t, octave ? R * 2 : R, 0.2, 0.3 + 0.08 * e, G);
    }

    /* 和弦 pluck（中等能量以上） */
    const chords = [
      [220.0, 261.63, 329.63], // Am
      [174.61, 220.0, 261.63], // F
      [261.63, 329.63, 392.0], // C
      [196.0, 246.94, 293.66], // G
    ];
    if (e > 0.28 && (step === 2 || step === 10)) {
      const ch = chords[bar];
      for (let i = 0; i < ch.length; i++) this._mPluck(t, ch[i], 0.24, 0.05 + 0.025 * e, G, 'triangle');
    }
    if (e > 0.6 && (step === 5 || step === 13)) {
      const ch = chords[bar];
      this._mPluck(t, ch[1], 0.16, 0.045, G, 'triangle');
      this._mPluck(t, ch[2], 0.16, 0.045, G, 'triangle');
    }

    /* 高潮层：五声音阶短句 */
    if (e > 0.8 && (step === 1 || step === 9)) {
      const lead = [659.25, 523.25, 587.33, 783.99]; // E5 C5 D5 G5
      this._mPluck(t, lead[bar], 0.14, 0.05, G, 'square');
    }
  }

  /* ---- 音乐合成器（全部写入 musicGain，短命节点，自动回收） ---- */
  _mKick(t, gain, G) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(G);
    o.start(t);
    o.stop(t + 0.25);
    this._musicStats.nodes += 2;
  }

  _mSnare(t, gain, clap, G) {
    const ctx = this.ctx;
    // 噪声主体
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1800;
    f.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.001), t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    src.connect(f).connect(g).connect(G);
    src.start(t, 0);
    src.stop(t + 0.15);
    // 低频鼓腔
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(195, t);
    o.frequency.exponentialRampToValueAtTime(120, t + 0.08);
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(gain * 0.5, t + 0.004);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    o.connect(og).connect(G);
    o.start(t);
    o.stop(t + 0.12);
    this._musicStats.nodes += 5;
    if (clap > 0.01) {
      // 拍手层：短促三连噪声
      for (let k = 0; k < 3; k++) {
        const tt = t + k * 0.012;
        const s2 = ctx.createBufferSource();
        s2.buffer = this.noiseBuf;
        const f2 = ctx.createBiquadFilter();
        f2.type = 'bandpass';
        f2.frequency.value = 1100;
        f2.Q.value = 1.4;
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.0001, tt);
        g2.gain.exponentialRampToValueAtTime(clap, tt + 0.003);
        g2.gain.exponentialRampToValueAtTime(0.0001, tt + 0.07);
        s2.connect(f2).connect(g2).connect(G);
        s2.start(tt, 0.1);
        s2.stop(tt + 0.09);
        this._musicStats.nodes += 4;
      }
    }
  }

  _mHat(t, open, gain, G) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 7200;
    const g = ctx.createGain();
    const dur = open ? 0.16 : 0.035;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.001), t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(G);
    src.start(t, 0.3);
    src.stop(t + dur + 0.02);
    this._musicStats.nodes += 4;
  }

  _mBass(t, freq, dur, gain, G) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq, t);
    f.type = 'lowpass';
    f.Q.value = 1.6;
    f.frequency.setValueAtTime(620, t);
    f.frequency.exponentialRampToValueAtTime(220, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.001), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(G);
    o.start(t);
    o.stop(t + dur + 0.03);
    this._musicStats.nodes += 4;
  }

  _mPluck(t, freq, dur, gain, G, type = 'triangle') {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    f.type = 'lowpass';
    f.frequency.value = 2400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.001), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(G);
    o.start(t);
    o.stop(t + dur + 0.03);
    this._musicStats.nodes += 4;
  }

  /** 供自动化验证/调试：音乐引擎快照 */
  getMusicDebug() {
    return {
      ctxState: this.ctx ? this.ctx.state : 'none',
      active: this._musicActive,
      muted: this._musicMuted,
      hype: this.hype,
      bpm: Math.round(this._bpm * 10) / 10,
      energy: Math.round(this._energy * 100) / 100,
      step: this._step,
      bar: this._bar,
      gain: this.musicGain ? Math.round(this.musicGain.gain.value * 1000) / 1000 : 0,
      master: this.master ? this.master.gain.value : 0,
      ...this._musicStats,
    };
  }

  _tone({ type = 'sine', freq = 440, freqEnd = null, dur = 0.15, gain = 0.3, delay = 0, curve = 'exp' }) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (freqEnd) {
      if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), t0 + dur);
      else o.frequency.linearRampToValueAtTime(freqEnd, t0 + dur);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(this.master);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }

  _noise({ dur = 0.2, gain = 0.25, type = 'bandpass', freq = 1000, freqEnd = null, q = 1, delay = 0 }) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t0);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 20), t0 + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  bounce(power = 0.6) {
    this.wake();
    const p = Math.min(Math.max(power, 0.15), 1);
    this._tone({ type: 'sine', freq: 120, freqEnd: 52, dur: 0.11, gain: 0.36 * p });
    this._noise({ dur: 0.045, gain: 0.14 * p, type: 'lowpass', freq: 900, q: 0.5 });
  }

  rim(power = 0.7) {
    this.wake();
    const p = Math.min(Math.max(power, 0.2), 1);
    this._tone({ type: 'triangle', freq: 520, freqEnd: 430, dur: 0.16, gain: 0.2 * p });
    this._tone({ type: 'square', freq: 1040, freqEnd: 900, dur: 0.09, gain: 0.05 * p });
    this._noise({ dur: 0.08, gain: 0.16 * p, type: 'bandpass', freq: 2800, q: 2 });
  }

  backboard(power = 0.7) {
    this.wake();
    this._tone({ type: 'triangle', freq: 190, freqEnd: 90, dur: 0.14, gain: 0.32 * power });
    this._noise({ dur: 0.06, gain: 0.14 * power, type: 'bandpass', freq: 600, q: 1 });
  }

  swish() {
    this.wake();
    this._noise({ dur: 0.32, gain: 0.32, type: 'bandpass', freq: 2600, freqEnd: 700, q: 0.9 });
    this._noise({ dur: 0.18, gain: 0.12, type: 'highpass', freq: 3500, q: 0.5, delay: 0.02 });
    this.roar(0.55);
    this.chime();
  }

  chime() {
    this._tone({ type: 'sine', freq: 880, dur: 0.22, gain: 0.1 });
    this._tone({ type: 'sine', freq: 1318, dur: 0.28, gain: 0.09, delay: 0.07 });
  }

  roar(amount = 0.8) {
    this.wake();
    this._noise({ dur: 1.3, gain: 0.3 * amount, type: 'bandpass', freq: 750, freqEnd: 480, q: 0.35 });
    this._noise({ dur: 0.8, gain: 0.16 * amount, type: 'highpass', freq: 1800, q: 0.4, delay: 0.05 });
  }

  whistle() {
    this.wake();
    this._tone({ type: 'sine', freq: 2350, freqEnd: 2500, dur: 0.14, gain: 0.16 });
    this._tone({ type: 'sine', freq: 2320, freqEnd: 2450, dur: 0.32, gain: 0.16, delay: 0.17 });
    this._noise({ dur: 0.1, gain: 0.04, type: 'highpass', freq: 3000, q: 0.5 });
  }

  buzzer() {
    this.wake();
    this._tone({ type: 'sawtooth', freq: 175, dur: 1.0, gain: 0.22, curve: 'linear' });
    this._tone({ type: 'square', freq: 178, dur: 1.0, gain: 0.1, curve: 'linear' });
  }

  steal() {
    this.wake();
    this._noise({ dur: 0.12, gain: 0.22, type: 'highpass', freq: 1600, q: 0.6 });
    this._tone({ type: 'square', freq: 240, freqEnd: 120, dur: 0.12, gain: 0.08 });
  }

  dunk() {
    this.wake();
    this._tone({ type: 'sine', freq: 95, freqEnd: 42, dur: 0.3, gain: 0.55 });
    this._tone({ type: 'triangle', freq: 400, freqEnd: 300, dur: 0.2, gain: 0.16 });
    this._noise({ dur: 0.22, gain: 0.28, type: 'bandpass', freq: 2200, freqEnd: 500, q: 0.8 });
    this.roar(1.0);
  }

  catchBall() {
    this.wake();
    this._tone({ type: 'sine', freq: 150, freqEnd: 80, dur: 0.07, gain: 0.22 });
    this._noise({ dur: 0.03, gain: 0.08, type: 'lowpass', freq: 1200, q: 0.5 });
  }

  chargeTick() {
    this.wake();
    this._tone({ type: 'triangle', freq: 660, dur: 0.05, gain: 0.06 });
  }

  release(power = 0.6) {
    this.wake();
    this._noise({ dur: 0.1, gain: 0.13 * power, type: 'bandpass', freq: 1500, freqEnd: 2600, q: 1 });
  }

  uiClick() {
    this._tone({ type: 'triangle', freq: 660, freqEnd: 880, dur: 0.08, gain: 0.14 });
  }

  buzzerShort() {
    this._tone({ type: 'square', freq: 210, dur: 0.35, gain: 0.16, curve: 'linear' });
  }
}
