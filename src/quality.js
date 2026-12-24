/**
 * 画质分档（高 / 中 / 低 + 自动）
 * - 由 main.js 在 Game 创建后调用 Quality.init(game)，无需修改 game.js。
 * - 负责：DPR、观众数量与几何细节、地板贴图分辨率、灯光数量、雾距、暗角。
 * - WebGL 上下文创建时的 antialias 无法运行时切换：低档以 DPR=1 + 关暗角 + 减灯等效降级。
 */

import { getItem, setItem } from './storage.js';
import { setPlayerOutlineEnabled } from './models.js';

export const QUALITY_KEY = 'bounce-quality';

export const TIERS = {
  high: {
    key: 'high',
    label: '高',
    crowd: 9999,
    headSeg: [8, 6],
    hairSeg: [8, 6],
    floorW: 2048,
    dpr: 2,
    aa: true,
    lights: 4,
    fog: [30, 80],
    vignette: true,
    outlines: true,
  },
  med: {
    key: 'med',
    label: '中',
    crowd: 360,
    headSeg: [8, 5],
    hairSeg: [8, 5],
    floorW: 1024,
    dpr: 1.5,
    aa: true,
    lights: 3,
    fog: [28, 72],
    vignette: true,
    outlines: true,
  },
  low: {
    key: 'low',
    label: '低',
    crowd: 240,
    headSeg: [6, 4],
    hairSeg: [6, 4],
    floorW: 1024,
    dpr: 1,
    aa: false,
    lights: 2,
    fog: [26, 64],
    vignette: false,
    outlines: false,
  },
};

const MODES = ['auto', 'high', 'med', 'low'];

class QualityManager {
  constructor() {
    this.mode = 'auto';
    this.tierKey = 'med';
    this.tier = TIERS.med;
    this.fps = null;
    this.game = null;
    this._subs = [];
    this._probing = false;
    this._autoTier = null;
  }

  /** 绑定 game，读取记忆/URL 参数并首次应用画质 */
  init(game) {
    this.game = game;

    let stored = null;
    try {
      stored = getItem(QUALITY_KEY, null);
    } catch (_) {
      /* 隐私模式 / 禁用存储 */
    }
    this.mode = MODES.includes(stored) ? stored : 'auto';

    // 仅本次会话生效的调试覆盖：?q=auto|high|med|low
    let urlQ = null;
    try {
      urlQ = new URLSearchParams(window.location.search).get('q');
    } catch (_) {
      /* ignore */
    }
    this._urlOverride = MODES.includes(urlQ) ? urlQ : null;

    if (this._urlOverride) {
      this._apply(this._urlOverride === 'auto' ? 'med' : this._urlOverride);
      if (this._urlOverride === 'auto') this._startProbe();
    } else if (this.mode === 'auto') {
      this._apply('med'); // 探测期间先用中档，避免高→低切换的二次重编译
      this._startProbe();
    } else {
      this._apply(this.mode);
    }
    return this;
  }

  /** 玩家手动切换（会写入 localStorage；auto 会重新探测） */
  setMode(mode) {
    if (!MODES.includes(mode)) return;
    this.mode = mode;
    this._urlOverride = null;
    try {
      setItem(QUALITY_KEY, mode);
    } catch (_) {
      /* ignore */
    }
    if (mode === 'auto') {
      this._autoTier = null;
      this._probing = false;
      this._apply('med');
      this._startProbe();
    } else {
      this._probing = false;
      this._autoTier = null;
      this._apply(mode);
    }
  }

  subscribe(fn) {
    this._subs.push(fn);
    return () => {
      const i = this._subs.indexOf(fn);
      if (i >= 0) this._subs.splice(i, 1);
    };
  }

  /** 当前展示用模式（auto/high/med/low）与实际生效档位 */
  snapshot() {
    return { mode: this.mode, tierKey: this.tierKey, tier: this.tier, fps: this.fps };
  }

  _emit() {
    for (const fn of this._subs) {
      try {
        fn(this.mode, this.tierKey, this.tier);
      } catch (_) {
        /* ignore */
      }
    }
  }

  /** 开局 30 帧测均帧率：≤30 低，30–50 中，>50 高（带超时兜底，慢机不会卡在探测中） */
  _startProbe() {
    if (this._probing) return;
    this._probing = true;
    let frames = 0;
    let elapsed = 0;
    let skippedWarmup = false;
    const start = performance.now();
    let last = start;
    const finish = () => {
      this._probing = false;
      const fps = elapsed > 0 ? (frames * 1000) / elapsed : 0;
      this.fps = Math.round(fps * 10) / 10;
      this._autoTier = fps <= 30 ? 'low' : fps <= 50 ? 'med' : 'high';
      if (this.mode === 'auto') this._apply(this._autoTier);
    };
    const tick = (now) => {
      if (!this._probing || this.mode !== 'auto') {
        this._probing = false;
        return;
      }
      const raw = now - last;
      last = now;
      if (document.hidden) {
        // 页面被切走：丢弃采样，回来后重新计时
        frames = 0;
        elapsed = 0;
        skippedWarmup = false;
        last = now;
        requestAnimationFrame(tick);
        return;
      }
      if (!skippedWarmup) {
        // 丢弃首帧（着色器编译/首帧上传）
        skippedWarmup = true;
      } else if (raw > 0) {
        frames++;
        elapsed += Math.min(raw, 1000);
      }
      // 30 帧足够；或已采样 ≥1.4s（≥3 帧）；或总超时 2.5s 且有采样
      if (frames >= 30 || (elapsed >= 1400 && frames >= 3) || (now - start > 2500 && frames >= 1)) {
        finish();
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  _apply(tierKey) {
    const tier = TIERS[tierKey] || TIERS.med;
    this.tierKey = tier.key;
    this.tier = tier;

    const body = document.body;
    if (body) {
      body.classList.remove('q-high', 'q-med', 'q-low');
      body.classList.add('q-' + tier.key);
    }

    const g = this.game;
    if (g) {
      const r = g.renderer;
      if (r) {
        // 不启用阴影贴图（保持 blob 阴影）
        if (r.shadowMap) r.shadowMap.enabled = false;
        // DPR 为上限：高分屏最高按档位渲染，DPR=1 的桌面不强行超采样
        // setPixelRatio 内部会自动按新的像素比重设画布尺寸
        let dpr = Math.min(window.devicePixelRatio || 1, tier.dpr);
        // 小工具容器默认档 DPR 上限 1.5（性能预算）
        if (typeof window !== 'undefined' && window.xhs) dpr = Math.min(dpr, 1.5);
        r.setPixelRatio(dpr);
      }
      try {
        if (g.arena && typeof g.arena.setQuality === 'function') g.arena.setQuality(tier);
      } catch (e) {
        console.warn('[quality] arena.setQuality failed', e);
      }
      try {
        setPlayerOutlineEnabled(tier.outlines !== false);
      } catch (e) {
        console.warn('[quality] outline toggle failed', e);
      }
    }
    this._emit();
  }
}

export const Quality = new QualityManager();
