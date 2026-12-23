import * as THREE from 'three';
import { createGlowTexture } from './textures.js';

/**
 * 演出 / 特效层（美术 A 所有）：
 *  - 粒子精灵池（上限 120，支持光点 / 星形两种贴图）
 *  - 地面·篮筐扩散环池
 *  - 冲刺「扁平彗星拖尾带」：每人 1 条，最多 10 采样点，寿命 0.22s，宽 0.9→0，长约 1.2~1.3
 *  - 残影（afterimage）剪影池：6 个，间隔 0.05s、透明 0.45→0、持续 0.2s
 *  - 白闪 / 暗角 DOM 遮罩（#fx-flash / #fx-vignette，挂在 #stage 内、HUD 之下）
 *  - 得分 / 扣篮组合演出：scoreFX() / dunkImpact()
 *
 * 兼容约定：trail() / burst() / ring() / update(dt) 的旧签名与旧行为保持不变，只追加可选参数与 opts。
 */

export const FX_LIMITS = {
  particles: 120,
  rings: 8,
  ribbons: 6,
  ribbonPoints: 10,
  ghosts: 6,
};

/** 参考图彗星拖尾配色：尾色 → 头色（更亮更白） */
export const TRAIL_COLORS = {
  BOS: { tail: 0x39ff8a, head: 0xe8fff1 },
  HOU: { tail: 0xff7a3c, head: 0xffe08a },
};

/** 默认拖尾参数（可按 opts 覆盖） */
export const RIBBON_DEFAULTS = { width: 0.9, life: 0.22, maxLen: 1.3 };

function resolveTrailColors(teamOrColors) {
  if (teamOrColors && typeof teamOrColors === 'object') {
    return { tail: teamOrColors.tail ?? 0x39ff8a, head: teamOrColors.head ?? 0xe8fff1 };
  }
  if (typeof teamOrColors === 'string' && TRAIL_COLORS[teamOrColors]) return TRAIL_COLORS[teamOrColors];
  if (typeof teamOrColors === 'string') return TRAIL_COLORS.BOS;
  if (typeof teamOrColors === 'number') return { tail: teamOrColors, head: 0xffffff };
  return TRAIL_COLORS.BOS;
}

/** 四角星形火花贴图（白色，由材质 color 染色） */
function createSparkTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.translate(32, 32);
  const R = 31;
  const r = 7;
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? R : r;
    const x = Math.cos(a) * rad;
    const y = Math.sin(a) * rad;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
  const grd = g.createRadialGradient(0, 0, 0, 0, 0, R);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.5, 'rgba(255,255,255,0.95)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.time = 0;
    this.glowTex = createGlowTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
    this.starTex = createSparkTexture();
    this.sprites = [];
    this.rings = [];
    this.pool = [];
    this.ringPool = [];
    this.ribbons = [];
    this.ghosts = [];
    this._ghostQueue = [];
    this._overlays = null;
    this._tmpColor = new THREE.Color();

    // ---- 粒子精灵池（上限 120） ----
    for (let i = 0; i < FX_LIMITS.particles; i++) {
      const m = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const s = new THREE.Sprite(m);
      s.visible = false;
      s.renderOrder = 8;
      scene.add(s);
      this.pool.push({ sprite: s, active: false });
    }
    // ---- 扩散环池 ----
    for (let i = 0; i < FX_LIMITS.rings; i++) {
      const m = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 36), m);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      mesh.renderOrder = 7;
      scene.add(mesh);
      this.ringPool.push({ mesh, active: false, delay: 0, opacity0: 0.9 });
    }
    // ---- 彗星拖尾带池 ----
    for (let i = 0; i < FX_LIMITS.ribbons; i++) this.ribbons.push(this._createRibbon());
    // ---- 残影剪影池 ----
    for (let i = 0; i < FX_LIMITS.ghosts; i++) this.ghosts.push(this._createGhost());
  }

  /* ================================================================== */
  /* 粒子                                                                */
  /* ================================================================== */
  _acquire() {
    for (const p of this.pool) {
      if (!p.active) {
        p.active = true;
        p.sprite.visible = true;
        return p;
      }
    }
    // 上限 120：满员时直接丢弃新粒子（不抢占已有粒子，保证帧时间稳定）
    return null;
  }

  _particle({ x, y, z, color, size, scaleEnd, life, fadePow = 1, vx = 0, vy = 0, vz = 0, gravity = 0, star = false, opacity = 1 }) {
    const p = this._acquire();
    if (!p) return null;
    const sp = p.sprite;
    sp.position.set(x, y, z);
    sp.material.map = star ? this.starTex : this.glowTex;
    sp.material.color.setHex(color);
    sp.material.opacity = opacity;
    sp.scale.setScalar(size);
    p.life = life;
    p.maxLife = life;
    p.scale0 = size;
    p.scale1 = scaleEnd;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.gravity = gravity;
    p.fadePow = fadePow;
    return p;
  }

  /** 拖尾光点（旧接口，保留） */
  trail(x, y, z, color, scale = 0.6, life = 0.3, vx = 0, vy = 0.2, vz = 0) {
    this._particle({
      x, y, z, color, size: scale, scaleEnd: scale * 0.15, life, fadePow: 1.2, vx, vy, vz, gravity: 0, opacity: 0.75,
    });
  }

  /**
   * 粒子爆炸（旧接口兼容）。
   * 可选第 9 参数 opts：{ star?:boolean, starMix?:number(0~1 混入星形比例), spread?:number, lifeScale?:number }
   */
  burst(x, y, z, colors = [0xffd34d, 0xffffff], count = 14, power = 3.2, gravity = 7, size = 0.55, opts = {}) {
    const star = !!opts.star;
    const starMix = opts.starMix || 0;
    const spread = opts.spread ?? 1;
    const lifeScale = opts.lifeScale ?? 1;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const up = Math.random() * Math.PI * 0.5;
      const v = power * (0.4 + Math.random() * 0.8);
      const s = size * (0.6 + Math.random() * 0.8);
      const life = (0.5 + Math.random() * 0.45) * lifeScale;
      this._particle({
        x, y, z,
        color: colors[(Math.random() * colors.length) | 0],
        size: s,
        scaleEnd: s * 0.2,
        life,
        fadePow: 1,
        vx: Math.cos(ang) * Math.cos(up) * v * 0.6 * spread,
        vz: Math.sin(ang) * Math.cos(up) * v * 0.6 * 0.6 * spread + 0.8,
        vy: Math.sin(up) * v + 1.2,
        gravity,
        star: star || (starMix > 0 && Math.random() < starMix),
      });
    }
  }

  /** 星形火花（3 分 / 扣篮点缀） */
  stars(x, y, z, colors = [0xffe066, 0xffd34d, 0xffffff], count = 28, power = 4.2, size = 0.5, opts = {}) {
    this.burst(x, y, z, colors, count, power, opts.gravity ?? 3.6, size, {
      star: true,
      spread: opts.spread ?? 1.1,
      lifeScale: opts.lifeScale ?? 1.35,
    });
  }

  /* ================================================================== */
  /* 扩散环                                                              */
  /* ================================================================== */
  /**
   * 地面 / 篮筐扩散圈（旧接口兼容）。
   * 可选第 8 参数 opts：{ delay?:number(延迟显示秒), opacity?:number(峰值透明度) }
   */
  ring(x, y, z, color, startScale = 0.25, endScale = 2.2, life = 0.45, opts = {}) {
    let r = this.ringPool.find((q) => !q.active);
    if (!r) {
      // 复用剩余寿命最短的环
      r = this.ringPool[0];
      for (const q of this.ringPool) if (q.life < r.life) r = q;
    }
    r.active = true;
    r.mesh.position.set(x, y, z);
    r.mesh.material.color.setHex(color);
    r.opacity0 = opts.opacity ?? 0.9;
    r.mesh.material.opacity = 0;
    r.mesh.scale.setScalar(startScale);
    r.life = life;
    r.maxLife = life;
    r.s0 = startScale;
    r.s1 = endScale;
    r.delay = opts.delay ?? 0;
    r.mesh.visible = r.delay <= 0;
    if (r.delay <= 0) r.mesh.material.opacity = r.opacity0;
  }

  /* ================================================================== */
  /* 彗星拖尾带（Ribbon）                                                */
  /* ================================================================== */
  _createRibbon() {
    const max = FX_LIMITS.ribbonPoints;
    const geom = new THREE.BufferGeometry();
    const pos = new Float32Array(max * 2 * 3);
    const col = new Float32Array(max * 2 * 4);
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    geom.setAttribute('color', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    for (let i = 0; i < max - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    geom.setIndex(idx);
    geom.setDrawRange(0, 0);
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      // 普通混合：在暖色木地板上仍然保持队伍色饱和度（加色混合会被亮地板冲淡）
      blending: THREE.NormalBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    mesh.visible = false;
    this.scene.add(mesh);
    return {
      mesh,
      geom,
      pos,
      col,
      s: new Float32Array(max * 4), // x,y,z,t
      count: 0,
      active: false,
      key: null,
      width: RIBBON_DEFAULTS.width,
      life: RIBBON_DEFAULTS.life,
      maxLen: RIBBON_DEFAULTS.maxLen,
      cTail: new THREE.Color(TRAIL_COLORS.BOS.tail),
      cHead: new THREE.Color(TRAIL_COLORS.BOS.head),
    };
  }

  /**
   * 追加一个拖尾采样点（每帧调用）。key 为球员唯一标识（如 player.index 或 player）。
   * @param {*} key 每名球员唯一
   * @param {number} x 世界坐标（通常为球员胸口/腰部高度）
   * @param {number} y
   * @param {number} z
   * @param {string|number|{tail:number,head:number}} teamOrColors 'BOS' | 'HOU' | 颜色值 | {tail,head}
   * @param {object} opts { width=0.9, life=0.22, maxLen=1.3 }
   */
  ribbon(key, x, y, z, teamOrColors = 'BOS', opts = {}) {
    let rb = this.ribbons.find((q) => q.active && q.key === key);
    if (!rb) {
      rb = this.ribbons.find((q) => !q.active);
      if (!rb) {
        // 抢占最旧的
        rb = this.ribbons[0];
        for (const q of this.ribbons) {
          const qt = q.count ? q.s[(q.count - 1) * 4 + 3] : -1;
          const rt = rb.count ? rb.s[(rb.count - 1) * 4 + 3] : -1;
          if (qt < rt) rb = q;
        }
      }
      rb.key = key;
      rb.count = 0;
      rb.active = true;
    }
    const colors = resolveTrailColors(teamOrColors);
    rb.cTail.setHex(colors.tail);
    rb.cHead.setHex(colors.head);
    rb.width = opts.width ?? RIBBON_DEFAULTS.width;
    rb.life = opts.life ?? RIBBON_DEFAULTS.life;
    rb.maxLen = opts.maxLen ?? RIBBON_DEFAULTS.maxLen;

    const max = FX_LIMITS.ribbonPoints;
    const s = rb.s;
    if (rb.count >= max) {
      s.copyWithin(0, 4, max * 4);
      rb.count = max - 1;
    }
    const o = rb.count * 4;
    s[o] = x;
    s[o + 1] = y;
    s[o + 2] = z;
    s[o + 3] = this.time;
    rb.count++;
  }

  /** 立即清空某球员的拖尾（正常情况不用调用，停止采样后 0.22s 自动消失） */
  ribbonClear(key) {
    for (const rb of this.ribbons) {
      if (rb.active && rb.key === key) rb.count = 0;
    }
  }

  _updateRibbons(dt) {
    const life = 1;
    void life;
    for (const rb of this.ribbons) {
      if (!rb.active) {
        rb.mesh.visible = false;
        continue;
      }
      const s = rb.s;
      const now = this.time;
      const lf = rb.life;
      // 从队首剔除过期样本
      let drop = 0;
      while (drop < rb.count && now - s[drop * 4 + 3] >= lf) drop++;
      if (drop > 0) {
        if (drop >= rb.count) rb.count = 0;
        else {
          s.copyWithin(0, drop * 4, rb.count * 4);
          rb.count -= drop;
        }
      }
      // 限制拖尾长度（从队首裁掉离头部过远的点）
      if (rb.count >= 2) {
        const h = (rb.count - 1) * 4;
        let cut = 0;
        while (cut < rb.count - 1) {
          const o = cut * 4;
          const dx = s[o] - s[h];
          const dy = s[o + 1] - s[h + 1];
          const dz = s[o + 2] - s[h + 2];
          if (dx * dx + dy * dy + dz * dz <= rb.maxLen * rb.maxLen) break;
          cut++;
        }
        if (cut > 0) {
          s.copyWithin(0, cut * 4, rb.count * 4);
          rb.count -= cut;
        }
      }
      if (rb.count === 0) {
        rb.active = false;
        rb.mesh.visible = false;
        rb.geom.setDrawRange(0, 0);
        continue;
      }
      if (rb.count < 2) {
        // 只有 1 个采样点：保持活跃等下一个采样点，不绘制
        rb.mesh.visible = false;
        rb.geom.setDrawRange(0, 0);
        continue;
      }
      // 重建带状面片（XY 平面内竖直宽度，正对侧视镜头）
      const pos = rb.pos;
      const col = rb.col;
      const n = rb.count;
      const tmp = this._tmpColor;
      for (let i = 0; i < n; i++) {
        const o = i * 4;
        const age = now - s[o + 3];
        const f = Math.max(0, Math.min(1, 1 - age / lf)); // 1 = 头部最新
        const w = rb.width * Math.pow(f, 0.5);
        const half = w * 0.5;
        const p = i * 6;
        pos[p] = s[o];
        pos[p + 1] = s[o + 1] + half;
        pos[p + 2] = s[o + 2];
        pos[p + 3] = s[o];
        pos[p + 4] = s[o + 1] - half;
        pos[p + 5] = s[o + 2];
        tmp.copy(rb.cTail).lerp(rb.cHead, Math.pow(f, 3.2));
        const alpha = 0.95 * Math.pow(f, 0.7);
        const c = i * 8;
        col[c] = tmp.r;
        col[c + 1] = tmp.g;
        col[c + 2] = tmp.b;
        col[c + 3] = alpha;
        col[c + 4] = tmp.r;
        col[c + 5] = tmp.g;
        col[c + 6] = tmp.b;
        col[c + 7] = alpha;
      }
      rb.geom.attributes.position.needsUpdate = true;
      rb.geom.attributes.color.needsUpdate = true;
      rb.geom.setDrawRange(0, (n - 1) * 6);
      rb.mesh.visible = true;
    }
  }

  /* ================================================================== */
  /* 残影（Afterimage）                                                  */
  /* ================================================================== */
  _createGhost() {
    const group = new THREE.Group();
    group.visible = false;
    group.matrixAutoUpdate = false;
    this.scene.add(group);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      toneMapped: false,
    });
    return { group, mat, meshes: [], active: false, life: 0, maxLife: 0.2, opacity0: 0.45 };
  }

  _pickGhost() {
    let g = this.ghosts.find((q) => !q.active);
    if (!g) {
      g = this.ghosts[0];
      for (const q of this.ghosts) if (q.life < g.life) g = q;
    }
    return g;
  }

  _spawnGhost(source, color, life, opacity0) {
    if (!source || !source.traverse) return null;
    const g = this._pickGhost();
    source.updateWorldMatrix(true, true);
    g.mat.color.setHex(color);
    g.mat.opacity = opacity0;
    let n = 0;
    source.traverse((o) => {
      if (!o.isMesh || o.isSprite || o.isLine) return;
      if (o.userData && o.userData.noGhost) return;
      const m = o.material;
      if (m && m.map) return; // 跳过影子 / 贴图贴片
      if (o.visible === false) return;
      let gm = g.meshes[n];
      if (!gm) {
        gm = new THREE.Mesh(o.geometry, g.mat);
        gm.matrixAutoUpdate = false;
        gm.frustumCulled = false;
        gm.renderOrder = 5;
        g.meshes.push(gm);
        g.group.add(gm);
      }
      gm.geometry = o.geometry;
      gm.matrix.copy(o.matrixWorld);
      gm.matrixWorldNeedsUpdate = true;
      gm.visible = true;
      n++;
    });
    for (let i = n; i < g.meshes.length; i++) g.meshes[i].visible = false;
    if (n === 0) return null;
    g.active = true;
    g.life = life;
    g.maxLife = life;
    g.opacity0 = opacity0;
    g.group.visible = true;
    g.group.matrix.identity();
    g.group.matrixWorldNeedsUpdate = true;
    g.group.matrixWorldNeedsUpdate = false;
    return g;
  }

  /**
   * 生成一个纯色剪影残影（当前姿态的冻结副本，共享源几何体，不额外占显存）。
   * @param {THREE.Object3D} source 球员根节点（character.root / rig.root）；会跳过影子等带贴图的网格
   * @param {number} color 剪影颜色
   * @param {object} opts { life=0.2, opacity=0.45, delay=0 }
   */
  afterimage(source, color = 0xffffff, opts = {}) {
    if (!source) return;
    const life = opts.life ?? 0.2;
    const opacity = opts.opacity ?? 0.45;
    const delay = opts.delay ?? 0;
    if (delay > 0) {
      if (this._ghostQueue.length < 12) this._ghostQueue.push({ source, color, life, opacity, delay });
      return;
    }
    this._spawnGhost(source, color, life, opacity);
  }

  /** 连续残影爆发：默认间隔 0.05s × 3 个（扣篮 / 冲刺 / 抢断成功） */
  afterimageBurst(source, color = 0xffffff, opts = {}) {
    if (!source) return;
    const count = opts.count ?? 3;
    const interval = opts.interval ?? 0.05;
    const life = opts.life ?? 0.2;
    const opacity = opts.opacity ?? 0.45;
    const startDelay = opts.delay ?? 0;
    for (let i = 0; i < count; i++) {
      this.afterimage(source, color, { life, opacity, delay: startDelay + i * interval });
    }
  }

  /* ================================================================== */
  /* 白闪 / 暗角（DOM 遮罩，可选）                                        */
  /* ================================================================== */
  _ensureOverlays() {
    if (typeof document === 'undefined') return null;
    if (this._overlays && this._overlays.flash.isConnected) return this._overlays;
    const host = document.getElementById('stage') || document.body;
    const mk = (id, css) => {
      let d = document.getElementById(id);
      if (!d) {
        d = document.createElement('div');
        d.id = id;
        host.appendChild(d);
      }
      Object.assign(d.style, css);
      return d;
    };
    const flash = mk('fx-flash', {
      position: 'absolute', inset: '0', pointerEvents: 'none', opacity: '0', zIndex: '13',
      background: '#ffffff', willChange: 'opacity',
    });
    const vignette = mk('fx-vignette', {
      position: 'absolute', inset: '0', pointerEvents: 'none', opacity: '0', zIndex: '12',
      background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.78) 100%)',
      willChange: 'opacity',
    });
    this._overlays = {
      flash, vign: vignette,
      flashA: 0, flashDur: 0.12, flashT: 0,
      vignA: 0, vignDur: 0.3, vignT: 0,
      flashOn: false, vignOn: false,
    };
    return this._overlays;
  }

  /** 全屏白闪（默认 0.32 透明度、0.12s 衰减） */
  flash(color = '#ffffff', alpha = 0.32, dur = 0.12) {
    const o = this._ensureOverlays();
    if (!o) return;
    o.flash.style.background = color;
    o.flashA = alpha;
    o.flashDur = Math.max(dur, 0.02);
    o.flashT = o.flashDur;
    o.flashOn = true;
    o.flash.style.opacity = String(alpha);
  }

  /** 暗角脉冲（默认强度 0.3、0.3s，快速起暗后缓退） */
  vignette(strength = 0.3, dur = 0.3) {
    const o = this._ensureOverlays();
    if (!o) return;
    o.vignA = strength;
    o.vignDur = Math.max(dur, 0.05);
    o.vignT = o.vignDur;
    o.vignOn = true;
    o.vign.style.opacity = '0';
  }

  _updateOverlays(dt) {
    const o = this._overlays;
    if (!o) return;
    if (o.flashOn) {
      o.flashT -= dt;
      if (o.flashT <= 0) {
        o.flashOn = false;
        o.flash.style.opacity = '0';
      } else {
        const u = 1 - o.flashT / o.flashDur;
        o.flash.style.opacity = String(o.flashA * Math.pow(1 - u, 1.6));
      }
    }
    if (o.vignOn) {
      o.vignT -= dt;
      if (o.vignT <= 0) {
        o.vignOn = false;
        o.vign.style.opacity = '0';
      } else {
        const u = 1 - o.vignT / o.vignDur;
        const k = u < 0.22 ? u / 0.22 : Math.pow(1 - (u - 0.22) / 0.78, 1.5);
        o.vign.style.opacity = String(o.vignA * k);
      }
    }
  }

  /* ================================================================== */
  /* 组合演出：得分 / 扣篮                                                */
  /* ================================================================== */
  /**
   * 扣篮冲击（入筐瞬间调用一次）：
   *  - 篮筐处主冲击波环 0.55→3.2（0.5s）+ 延迟 0.06s 的白色副环
   *  - 地面环（可选，floorRing !== false）
   *  - 火花 20 颗（30% 星形）
   *  - 残影爆发（传 opts.source 时：默认 3 个、间隔 0.05s、寿命 0.2s、透明 0.45→0）
   *  - 白闪 + 暗角（可用 opts.flash / opts.vignette 关闭）
   * @param {number} x,y,z 入筐点（篮筐中心附近）
   * @param {object} opts { source?, ghostColor?, ghostCount?, ghostInterval?, color?, colors?, floorRing?, flash?, flashAlpha?, vignette?, vignetteStrength? }
   */
  dunkImpact(x, y, z, opts = {}) {
    const color = opts.color ?? 0xffb347;
    this.ring(x, y, z, color, 0.55, 3.2, 0.5);
    this.ring(x, y, z, 0xffffff, 0.3, 2.4, 0.34, { delay: 0.06, opacity: 0.75 });
    if (opts.floorRing !== false) {
      this.ring(x, 0.06, z, color, 0.5, 3.0, 0.45, { delay: 0.03, opacity: 0.55 });
    }
    this.burst(x, y, z, opts.colors || [0xffd34d, 0xff8a3c, 0xffffff], 20, 4.4, 6, 0.6, { starMix: 0.3, spread: 1.15 });
    if (opts.source) {
      this.afterimageBurst(opts.source, opts.ghostColor ?? 0xffd34d, {
        count: opts.ghostCount ?? 3,
        interval: opts.ghostInterval ?? 0.05,
        life: opts.ghostLife ?? 0.2,
        opacity: opts.ghostOpacity ?? 0.45,
      });
    }
    if (opts.flash !== false) this.flash('#ffffff', opts.flashAlpha ?? 0.22, 0.12);
    if (opts.vignette !== false) this.vignette(opts.vignetteStrength ?? 0.32, 0.34);
  }

  /**
   * 得分演出（在篮筐得分回调里替代原来的 burst+ring）：
   *  - isDunk：走 dunkImpact 整套（含残影）
   *  - 3 分：金色星形 28 颗 + 双层环形扩散（金 0.5→3.6，队色延迟 0.08s 0.3→2.8）+ 轻白闪
   *  - 2 分：火花 16 颗（25% 星形）+ 队色环 0.5→2.8
   * @param {number} points 2 | 3
   * @param {number} x,y,z 篮筐中心
   * @param {object} opts { team?:'BOS'|'HOU', isDunk?:boolean, source?:Object3D, ...dunkImpact opts }
   */
  scoreFX(points, x, y, z, opts = {}) {
    const team = opts.team || 'BOS';
    const tc = team === 'HOU' ? 0xff7a3c : 0x39ff8a;
    if (opts.isDunk) {
      this.dunkImpact(x, y, z, opts);
      return;
    }
    if (points >= 3) {
      this.stars(x, y + 0.15, z, [0xffe066, 0xffd34d, 0xffffff], 28, 4.6, 0.5, { gravity: 3.4, lifeScale: 1.35, spread: 1.15 });
      this.ring(x, y, z, 0xffd34d, 0.5, 3.6, 0.55);
      this.ring(x, y, z, tc, 0.3, 2.8, 0.42, { delay: 0.08, opacity: 0.8 });
      if (opts.flash !== false) this.flash('#fff3c4', 0.16, 0.1);
      if (opts.vignette !== false) this.vignette(0.22, 0.28);
    } else {
      this.burst(x, y + 0.15, z, [0xffe066, 0xffffff, tc], 16, 3.8, 6, 0.55, { starMix: 0.25 });
      this.ring(x, y, z, tc, 0.5, 2.8, 0.48);
      if (opts.vignette !== false) this.vignette(0.14, 0.28);
    }
  }

  /* ================================================================== */
  /* 每帧更新                                                            */
  /* ================================================================== */
  update(dt) {
    this.time += dt;

    // 粒子
    for (const p of this.pool) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.sprite.visible = false;
        continue;
      }
      const u = 1 - p.life / p.maxLife;
      const sp = p.sprite;
      sp.position.x += p.vx * dt;
      sp.position.y += p.vy * dt;
      sp.position.z += p.vz * dt;
      p.vy -= p.gravity * dt;
      sp.scale.setScalar(p.scale0 + (p.scale1 - p.scale0) * u);
      sp.material.opacity = Math.pow(1 - u, p.fadePow);
    }

    // 扩散环
    for (const r of this.ringPool) {
      if (!r.active) continue;
      if (r.delay > 0) {
        r.delay -= dt;
        if (r.delay > 0) continue;
        r.mesh.visible = true;
        r.mesh.material.opacity = r.opacity0;
      }
      r.life -= dt;
      if (r.life <= 0) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const u = 1 - r.life / r.maxLife;
      r.mesh.scale.setScalar(r.s0 + (r.s1 - r.s0) * (1 - Math.pow(1 - u, 2.2)));
      r.mesh.material.opacity = r.opacity0 * (1 - u);
    }

    // 彗星拖尾带
    this._updateRibbons(dt);

    // 残影
    for (let i = this._ghostQueue.length - 1; i >= 0; i--) {
      const q = this._ghostQueue[i];
      q.delay -= dt;
      if (q.delay <= 0) {
        this._ghostQueue.splice(i, 1);
        this._spawnGhost(q.source, q.color, q.life, q.opacity);
      }
    }
    for (const g of this.ghosts) {
      if (!g.active) continue;
      g.life -= dt;
      if (g.life <= 0) {
        g.active = false;
        g.group.visible = false;
        continue;
      }
      const u = 1 - g.life / g.maxLife;
      g.mat.opacity = g.opacity0 * (1 - u);
    }

    // 白闪 / 暗角
    this._updateOverlays(dt);
  }
}
