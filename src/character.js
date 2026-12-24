import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createNumberTexture, createShadowTexture, createP1Texture, createGlowTexture } from './textures.js';
import { createPlayerRig, disposePlayerRig, getPlayerOutlineMaterial, makeOutlineGeometry } from './models.js';

/* ---------------- Forma 模型接入（Wave 2B） ----------------
 * 异步加载 Forma v2 球员模型并替换程序化身体；加载失败/无网络时保留程序化模型。
 * 角色外观按名单覆盖为 Forma v2 的 6 套造型（procedural → Forma 的过渡期，config.js 不动）。 */
const FORMA_SCALE = 0.9; // GLB 高 1.76 → 视觉高 ≈ 1.58，贴近程序化版 1.47
const FORMA_LOOK = {
  BOS: {
    0: { hairStyle: 'afro', accessory: ['hairpin', 'torso_shoulder', 'shorts_belt'] }, // #33
    1: { hairStyle: 'pony', accessory: ['wristband_r', 'sock'] },                      // #0
    2: { hairStyle: 'short', accessory: ['headband', 'wristband_l'] },                 // #7
  },
  HOU: {
    0: { hairStyle: 'slick', accessory: ['goggles', 'legging'] },                      // #24
    1: { hairStyle: 'bald', accessory: ['headband', 'sock'] },                         // #1
    2: { hairStyle: 'braids', accessory: ['knee', 'torso_shoulder', 'shorts_belt'] },  // #34
  },
};

/** 释放 Group 下所有网格的几何（共享材质不释放） */
function disposeGroupGeometries(group) {
  if (!group) return;
  group.traverse((o) => {
    if (o.isMesh && o.geometry) o.geometry.dispose();
  });
}

let SHADOW_TEX = null;
let P1_TEX = null;

/* 共享材质：所有 Q 版球员的静态颜色都烘焙进顶点色，合批后每个刚体节点只占 1 个 draw call。
 * 美术 A 的 Forma 模型后续可通过 buildPlayerRig() 注入替换，节点名与动画接口保持不变。 */
let VC_TOON = null;
let VC_BASIC = null;
function toonVC() {
  if (!VC_TOON) VC_TOON = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 30, specular: 0x333333 });
  return VC_TOON;
}
function basicVC() {
  if (!VC_BASIC) VC_BASIC = new THREE.MeshBasicMaterial({ vertexColors: true });
  return VC_BASIC;
}

const EYE_COLOR = 0x1a1210;

function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

/* ---------------- 几何合批工具 ---------------- */
function composeMatrix(pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Matrix4();
  m.compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2])
  );
  return m;
}

/** 零件描述：{ geo, color, matrix } */
function part(geo, color, pos, rot, scale) {
  return { geo, color, matrix: composeMatrix(pos, rot, scale) };
}

/** 把同一刚体节点内的若干零件烘焙成一张带顶点色的几何体（单材质单 draw call） */
function bakeColored(parts) {
  const geos = [];
  for (const p of parts) {
    let g = p.geo;
    if (g.index) {
      const ng = g.toNonIndexed();
      g.dispose();
      g = ng;
    }
    g.applyMatrix4(p.matrix);
    const c = new THREE.Color(p.color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'color') g.deleteAttribute(name);
    }
    geos.push(g);
  }
  if (!geos.length) return null;
  if (geos.length === 1) return geos[0];
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) {
    console.warn('[character] mergeGeometries failed');
    return null;
  }
  return merged;
}

/** 合并带 uv 的贴图平面（球衣号码） */
function mergePlanes(planes) {
  const geos = planes.map(({ w, h, pos, rot }) => {
    const g = new THREE.PlaneGeometry(w, h);
    g.applyMatrix4(composeMatrix(pos, rot));
    return g;
  });
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  return merged;
}

/**
 * 构建 Q 版球员的刚体零件（局部坐标）。
 * 返回 { body, head, eyes, armL, armR, legL, legR, number }，每项是 part 数组或平面描述。
 * 后续如需替换为 Forma 模型：改为返回已建好的 Group（节点名 body/head/armL/armR/legL/legR），
 * 动画（update）只依赖这些节点，不依赖内部网格。
 */
export function buildPlayerRig(roster, teamId, teamConf, index) {
  const skin = roster.skin;
  const hair = roster.hair;
  const jersey = teamConf.jersey;
  const shorts = teamConf.shorts;
  const trim = teamConf.trim;
  const shoe = index === 0 ? 0xffffff : 0xf2f2f2;
  const sole = index === 0 ? teamConf.color : 0x22262c;

  /* ---- 躯干（body 组局部坐标） ---- */
  const body = [
    // 短裤 + 裤脚/腰头撞色边 + 侧条
    part(new THREE.CylinderGeometry(0.235, 0.268, 0.24, 16), shorts, [0, 0.47, 0], [0, 0, 0], [1, 1, 0.82]),
    part(new THREE.CylinderGeometry(0.272, 0.276, 0.032, 16), trim, [0, 0.365, 0], [0, 0, 0], [1, 1, 0.82]),
    part(new THREE.CylinderGeometry(0.242, 0.246, 0.04, 16), trim, [0, 0.585, 0], [0, 0, 0], [1, 1, 0.82]),
    part(new THREE.BoxGeometry(0.04, 0.22, 0.13), trim, [-0.25, 0.47, 0.01], [0, 0, -0.05]),
    part(new THREE.BoxGeometry(0.04, 0.22, 0.13), trim, [0.25, 0.47, 0.01], [0, 0, 0.05]),
    // 球衣 + 两侧撞色侧条 + 袖口/领口罗纹
    part(new THREE.CapsuleGeometry(0.225, 0.2, 8, 18), jersey, [0, 0.77, 0], [0, 0, 0], [1, 1, 0.72]),
    part(new THREE.BoxGeometry(0.028, 0.34, 0.115), trim, [-0.228, 0.77, 0], [0, 0, 0.04]),
    part(new THREE.BoxGeometry(0.028, 0.34, 0.115), trim, [0.228, 0.77, 0], [0, 0, -0.04]),
    part(new THREE.TorusGeometry(0.086, 0.022, 7, 16), trim, [-0.232, 0.955, 0], [0, 0, Math.PI / 2]),
    part(new THREE.TorusGeometry(0.086, 0.022, 7, 16), trim, [0.232, 0.955, 0], [0, 0, Math.PI / 2]),
    part(new THREE.TorusGeometry(0.118, 0.03, 7, 18), trim, [0, 0.995, 0], [Math.PI / 2, 0, 0]),
    // V 领撞色
    part(new THREE.BoxGeometry(0.028, 0.13, 0.022), trim, [-0.045, 0.925, 0.166], [0, 0, -0.42]),
    part(new THREE.BoxGeometry(0.028, 0.13, 0.022), trim, [0.045, 0.925, 0.166], [0, 0, 0.42]),
  ];

  /* ---- 头部（head 组局部坐标，组位于 y=1.185） ---- */
  const head = [
    part(new THREE.SphereGeometry(0.29, 18, 14), skin, [0, 0, 0], [0, 0, 0], [1, 0.97, 1]),
    part(new THREE.SphereGeometry(0.06, 8, 6), skin, [-0.28, -0.01, 0]),
    part(new THREE.SphereGeometry(0.06, 8, 6), skin, [0.28, -0.01, 0]),
    part(new THREE.BoxGeometry(0.075, 0.018, 0.02), hair, [-0.1, 0.092, 0.252], [0, 0, 0.12]),
    part(new THREE.BoxGeometry(0.075, 0.018, 0.02), hair, [0.1, 0.092, 0.252], [0, 0, -0.12]),
  ];
  const style = roster.hairStyle;
  // 鼻子：让侧脸/正面更有角色感
  head.push(part(new THREE.SphereGeometry(0.04, 8, 8), skin, [0, -0.025, 0.292], [0, 0, 0], [0.85, 0.8, 0.75]));
  if (style === 'afro') {
    head.push(
      part(new THREE.SphereGeometry(0.33, 18, 14), hair, [0, 0.085, -0.035], [0, 0, 0], [1.04, 0.94, 1.02]),
      part(new THREE.SphereGeometry(0.16, 12, 10), hair, [-0.245, -0.03, 0.02], [0, 0, 0], [0.85, 1.05, 0.9]),
      part(new THREE.SphereGeometry(0.16, 12, 10), hair, [0.245, -0.03, 0.02], [0, 0, 0], [0.85, 1.05, 0.9])
    );
  } else if (style === 'short') {
    head.push(
      part(
        new THREE.SphereGeometry(0.305, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
        hair,
        [0, 0.025, -0.008],
        [-0.32, 0, 0]
      ),
      // 鬓角
      part(new THREE.BoxGeometry(0.035, 0.12, 0.055), hair, [-0.27, 0.035, 0.06], [0, 0, 0.08]),
      part(new THREE.BoxGeometry(0.035, 0.12, 0.055), hair, [0.27, 0.035, 0.06], [0, 0, -0.08])
    );
  } else if (style === 'bald') {
    head.push(
      part(
        new THREE.SphereGeometry(0.298, 16, 8, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.16),
        hair,
        [0, 0, 0],
        [0.4, 0, 0]
      ),
      // 短胡茬
      part(new THREE.TorusGeometry(0.15, 0.022, 6, 14, Math.PI), hair, [0, -0.085, 0.235], [0.2, 0, Math.PI])
    );
  }
  if (roster.accessory === 'headband') {
    head.push(
      part(new THREE.TorusGeometry(0.284, 0.045, 8, 24), trim, [0, 0.092, 0], [Math.PI / 2 - 0.08, 0, 0], [1, 1, 0.92])
    );
  } else if (index === 0) {
    // 每队核心戴队色护腕头带，强化核心辨识
    head.push(
      part(new THREE.TorusGeometry(0.19, 0.028, 8, 18, Math.PI), trim, [0, 0.24, 0.06], [0.35, 0, 0], [1, 1, 1])
    );
  }

  // 眼睛 + 嘴：保持纯黑不受光（独立 basic 顶点色网格，每个头 1 次 draw call）
  const eyes = [
    part(new THREE.SphereGeometry(0.036, 8, 8), EYE_COLOR, [-0.098, 0.015, 0.262], [0, 0, 0], [0.85, 1.15, 0.6]),
    part(new THREE.SphereGeometry(0.036, 8, 8), EYE_COLOR, [0.098, 0.015, 0.262], [0, 0, 0], [0.85, 1.15, 0.6]),
    part(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), EYE_COLOR, [0, -0.085, 0.262], [0.15, 0, Math.PI]),
  ];

  /* ---- 手臂（arm 组局部坐标，组位于肩部） ---- */
  const makeArm = () => [
    part(new THREE.CapsuleGeometry(0.072, 0.24, 5, 10), skin, [0, -0.17, 0]),
    part(new THREE.SphereGeometry(0.082, 10, 8), skin, [0, -0.36, 0]),
    // 短袖球衣袖管 + 袖口撞色
    part(new THREE.CylinderGeometry(0.09, 0.102, 0.15, 12), jersey, [0, -0.065, 0]),
    part(new THREE.TorusGeometry(0.096, 0.022, 6, 14), trim, [0, -0.14, 0], [Math.PI / 2, 0, 0]),
    // 护腕
    part(new THREE.TorusGeometry(0.076, 0.03, 7, 14), trim, [0, -0.285, 0], [Math.PI / 2, 0, 0]),
  ];
  const armL = makeArm();
  const armR = makeArm();

  /* ---- 腿（leg 组局部坐标，组位于髋部） ---- */
  const makeLeg = () => [
    part(new THREE.CapsuleGeometry(0.088, 0.2, 5, 10), skin, [0, -0.17, 0]),
    // 球袜 + 队色袜口
    part(new THREE.CylinderGeometry(0.086, 0.092, 0.11, 10), 0xf4f4f4, [0, -0.265, 0]),
    part(new THREE.TorusGeometry(0.09, 0.02, 6, 12), teamConf.color, [0, -0.222, 0], [Math.PI / 2, 0, 0]),
    // 球鞋：鞋面 + 队色拼块 + 鞋跟 + 鞋底
    part(new THREE.BoxGeometry(0.19, 0.13, 0.31), shoe, [0, -0.355, 0.05]),
    part(new THREE.SphereGeometry(0.095, 10, 8), shoe, [0, -0.355, 0.19], [0, 0, 0], [1, 0.68, 1]),
    part(new THREE.BoxGeometry(0.2, 0.045, 0.36), sole, [0, -0.415, 0.07]),
    part(new THREE.BoxGeometry(0.2, 0.055, 0.11), teamConf.color, [0, -0.348, 0.12]),
    part(new THREE.BoxGeometry(0.14, 0.075, 0.03), teamConf.color, [0, -0.33, -0.105]),
  ];
  const legL = makeLeg();
  const legR = makeLeg();

  /* ---- 球衣号码（贴图平面，保持原样：前后各一） ---- */
  const number = [
    { w: 0.28, h: 0.28, pos: [0, 0.76, 0.176], rot: [0, 0, 0] },
    { w: 0.34, h: 0.34, pos: [0, 0.77, -0.176], rot: [0, Math.PI, 0] },
  ];

  return { body, head, eyes, armL, armR, legL, legR, number, meshesMode: false };
}

/** 把零件组装到指定 Group 下；若 rig 已提供现成网格（meshesMode），则直接挂载 */
function assembleGroup(group, parts, material) {
  if (!parts || !parts.length) return;
  const geo = bakeColored(parts);
  if (!geo) return;
  const mesh = new THREE.Mesh(geo, material);
  group.add(mesh);
}

/**
 * Q 版球员：大头、短手短脚，程序化建模 + 程序化动画。
 * 模型本地朝向为 +Z。
 */
export class Character {
  constructor({ teamId, teamConf, roster, index, isUser = false, scene }) {
    this.teamId = teamId;
    this.team = teamConf;
    this.number = roster.number;
    this.index = index;
    this.isUser = isUser;
    this.heightScale = roster.height || 1;

    this.pos = new THREE.Vector3(0, 0, 0);
    this.vel = new THREE.Vector3();
    this.facing = 0;
    this.facingTarget = 0;
    this.stamina = 100;
    this.phase = Math.random() * Math.PI * 2;

    // 动作状态
    this.state = 'idle'; // idle | shoot | dunk | steal | stumble | celebrate | receive
    this.actionT = 0;
    this.actionDur = 1;
    this.jumpY = 0;
    this.hasBall = false;
    this.charging = false;
    this.charge = 0;
    this.dribblePhase = 0;
    this.dribbleAmp = 1;

    // ---------------- 模型 ----------------
    this.root = new THREE.Group();
    this.root.position.copy(this.pos);
    this.body = new THREE.Group();
    this.root.add(this.body);

    // 影子（不随身体旋转缩放）
    if (!SHADOW_TEX) SHADOW_TEX = createShadowTexture();
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.05, 0.78),
      new THREE.MeshBasicMaterial({
        map: SHADOW_TEX,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.022;
    this.shadow.renderOrder = 2;
    this.root.add(this.shadow);

    // 刚体零件（可替换：美术 A 的 Forma 模型经 models.js 后，只需在此提供同结构 Group）
    const rig = buildPlayerRig(roster, teamId, teamConf, index);
    const vcToon = toonVC();

    // 躯干 + 球衣号码（号码保持原贴图平面）
    assembleGroup(this.body, rig.body, vcToon);
    this._addOutline(this.body, 0.02);
    const numTex = createNumberTexture(roster.number, '#ffffff', teamId === 'BOS' ? '#063a22' : '#4a0c0c');
    const numMat = new THREE.MeshBasicMaterial({
      map: numTex,
      transparent: true,
      toneMapped: false,
      depthWrite: false,
    });
    const numGeo = mergePlanes(rig.number);
    if (numGeo) {
      const numMesh = new THREE.Mesh(numGeo, numMat);
      this.body.add(numMesh);
    }
    this._numMat = numMat;
    this._numTex = numTex;
    this._disposed = false;
    this._formaRig = null;
    this._formaFailed = false;
    this.useForma = false;
    this._p1BaseY = 2.12;

    // 头部（1 个顶点色 toon 网格 + 1 个纯黑五官 basic 网格）
    this.head = new THREE.Group();
    this.head.position.y = 1.185;
    this.body.add(this.head);
    assembleGroup(this.head, rig.head, vcToon);
    this._addOutline(this.head, 0.018);
    assembleGroup(this.head, rig.eyes, basicVC());

    // 手臂
    this.armL = new THREE.Group();
    this.armL.position.set(-0.285, 0.915, 0);
    assembleGroup(this.armL, rig.armL, vcToon);
    this.armL.userData.side = -1;
    this.armR = new THREE.Group();
    this.armR.position.set(0.285, 0.915, 0);
    assembleGroup(this.armR, rig.armR, vcToon);
    this.armR.userData.side = 1;
    this.body.add(this.armL, this.armR);

    // 腿
    this.legL = new THREE.Group();
    this.legL.position.set(-0.13, 0.42, 0);
    assembleGroup(this.legL, rig.legL, vcToon);
    this.legL.userData.side = -1;
    this.legR = new THREE.Group();
    this.legR.position.set(0.13, 0.42, 0);
    assembleGroup(this.legR, rig.legR, vcToon);
    this.legR.userData.side = 1;
    this.body.add(this.legL, this.legR);

    // 身体整体缩放（身高微调）
    this.body.scale.setScalar(this.heightScale);
    // 注意：body.scale 会影响脚底位置，所以把 body 放到脚底基准
    this.bodyBaseY = 0;

    // P1 标牌
    if (!P1_TEX) P1_TEX = createP1Texture();
    this.p1 = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: P1_TEX,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      })
    );
    this.p1.scale.set(0.95, 0.59, 1);
    this.p1.position.set(0, 2.12, 0);
    this.p1.renderOrder = 20;
    this.p1.visible = false;
    this.root.add(this.p1);

    // 脚下光环（受控球员，P1 纯蓝 #2f8cff）
    this.ring = this.buildRing();
    this.ring.visible = false;

    scene.add(this.root);
    scene.add(this.ring);

    // 异步接入 Forma 模型（不阻塞构造；成功后替换程序化身体，失败静默保留程序化版）
    this._loadForma(roster);
  }

  /** 给组内主网格加一层外扩描边（街机卡通轮廓），共享描边材质 */
  _addOutline(group, thickness) {
    const main = group.children.find((c) => c.isMesh);
    if (!main || !main.geometry) return;
    const om = new THREE.Mesh(
      makeOutlineGeometry(main.geometry, thickness),
      getPlayerOutlineMaterial()
    );
    om.userData.isOutline = true;
    group.add(om);
  }

  /* ---------------- Forma 模型接入 ---------------- */
  async _loadForma(roster) {
    try {
      const override = FORMA_LOOK[this.teamId] && FORMA_LOOK[this.teamId][this.index];
      const fromRoster = {
        hairStyle: roster.hairStyle || 'afro',
        accessory: roster.accessory || null,
      };
      const formaRoster = { ...roster, ...fromRoster, ...(override || {}) };
      const rig = await createPlayerRig({
        roster: formaRoster,
        team: this.team,
        index: this.index,
        isUser: this.isUser,
        scale: FORMA_SCALE,
        numberTexture: this._numTex,
      });
      if (!rig) {
        this._formaFailed = true;
        return;
      }
      if (this._disposed) {
        disposePlayerRig(rig);
        return;
      }
      this._applyForma(rig);
    } catch (e) {
      this._formaFailed = true;
      console.warn('[character] Forma 模型接入失败，保留程序化角色：', e && e.message ? e.message : e);
    }
  }

  _applyForma(rig) {
    // 卸下程序化身体，释放其几何与号码材质（号码贴图 numTex 复用给 rig）
    this.root.remove(this.body);
    disposeGroupGeometries(this.body);
    if (this._numMat) {
      this._numMat.dispose();
      this._numMat = null;
    }
    this._formaRig = rig;
    this.useForma = true;
    // 外观 API 透传（发型/配饰/换装），供后续 ui/换人复用
    this.formaRig = rig;

    // rig.body 直接挂 root，节点名与程序化版一致：update() 里的 rotation/position 赋值全部沿用
    this.root.add(rig.body);
    this.body = rig.body;
    this.torso = rig.torso;
    this.head = rig.head;
    this.armL = rig.armL;
    this.armR = rig.armR;
    this.legL = rig.legL;
    this.legR = rig.legR;
    this.footL = rig.footL;
    this.footR = rig.footR;

    // P1 标牌高度按 Forma 实际身高压高（原 2.12 对应程序化 1.47 高）
    this._p1BaseY = 0.555 + 1.76 * rig.body.scale.y;
    if (this.p1) this.p1.position.y = this._p1BaseY;
  }

  buildRing() {
    const g = new THREE.Group();
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.52, 32),
      new THREE.MeshBasicMaterial({
        color: 0x2f8cff,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        toneMapped: false,
      })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.03;
    disc.renderOrder = 4;
    g.add(disc);
    const outer = new THREE.Mesh(
      new THREE.RingGeometry(0.54, 0.68, 36),
      new THREE.MeshBasicMaterial({
        color: 0x2f8cff,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = 0.032;
    outer.renderOrder = 5;
    g.add(outer);
    const inner = new THREE.Mesh(
      new THREE.RingGeometry(0.44, 0.49, 32),
      new THREE.MeshBasicMaterial({
        color: 0x8fc0ff,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      })
    );
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.033;
    inner.renderOrder = 5;
    g.add(inner);
    g.userData.outer = outer;
    return g;
  }

  setControlled(on) {
    this.p1.visible = on;
    this.ring.visible = on;
  }

  playAction(state, dur) {
    this.state = state;
    this.actionT = dur;
    this.actionDur = dur;
  }

  faceDir(x, z) {
    if (Math.abs(x) + Math.abs(z) > 1e-4) {
      this.facingTarget = Math.atan2(x, z);
    }
  }

  teleport(x, z) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0, 0);
  }

  get forwardVec() {
    return new THREE.Vector3(Math.sin(this.facing), 0, Math.cos(this.facing));
  }

  get rightVec() {
    return new THREE.Vector3(Math.cos(this.facing), 0, -Math.sin(this.facing));
  }

  /* ------------------------------------------------------------------ */
  /* 每帧动画                                                             */
  /* ------------------------------------------------------------------ */
  update(dt) {
    // 动作倒计时
    let actionU = 1;
    if (this.state !== 'idle') {
      this.actionT -= dt;
      actionU = 1 - Math.max(this.actionT, 0) / this.actionDur;
      if (this.actionT <= 0) {
        this.state = 'idle';
      }
    }

    // 朝向平滑
    this.facing = angleLerp(this.facing, this.facingTarget, 1 - Math.exp(-dt * 14));

    const speed = Math.hypot(this.vel.x, this.vel.z);
    const run = Math.min(speed / 4.6, 1);
    this.phase += dt * (3.2 + speed * 2.25);
    if (this.hasBall && speed < 1.5 && !this.charging) {
      // 原地运球
      this.phase += dt * 4;
    }

    const t = performance.now() / 1000;
    let bodyY = 0;
    let leanX = 0;
    let leanZ = 0;

    // 默认姿势
    let legL = 0;
    let legR = 0;
    let armLx = 0;
    let armRx = 0;
    let armLz = -0.16;
    let armRz = 0.16;
    let armLy = 0;
    let armRy = 0;
    let headX = 0;
    let headY = 0;

    const swing = Math.sin(this.phase);
    const swing2 = Math.sin(this.phase * 2);

    if (this.charging) {
      // 蓄力投篮：下蹲、双手持球
      const c = Math.min(this.charge, 1);
      bodyY = -0.055 - c * 0.07;
      leanX = -0.06 - c * 0.06;
      legL = 0.38 + c * 0.2;
      legR = -0.12 - c * 0.1;
      armLx = -1.1 - c * 0.35;
      armRx = -1.1 - c * 0.35;
      armLz = -0.32;
      armRz = 0.32;
      headX = -0.05;
    } else if (this.state === 'shoot') {
      // 跳投出手 + 随球动作
      const up = Math.sin(Math.min(actionU / 0.55, 1) * Math.PI * 0.5);
      const follow = actionU > 0.45 ? (actionU - 0.45) / 0.55 : 0;
      legL = 0.16 - up * 0.1 + follow * 0.18;
      legR = -0.2 + up * 0.1 + follow * 0.1;
      armLx = -2.45 + follow * 0.35;
      armRx = -2.85 + follow * 0.9;
      armLz = -0.22;
      armRz = 0.2;
      armRy = 0;
      leanX = -0.04 + follow * 0.05;
      headX = -0.12 + follow * 0.08;
    } else if (this.state === 'dunk') {
      // 战斧式劈扣
      const wind = Math.sin(Math.min(actionU / 0.55, 1) * Math.PI * 0.5);
      const slam = actionU > 0.55 ? 1 : 0;
      leanX = 0.1 - slam * 0.12;
      legL = 0.55 * wind - 0.25 * slam;
      legR = -0.5 * wind + 0.35 * slam;
      armRx = -3.0 + slam * 0.9;
      armRz = 0.18;
      armLx = -0.5;
      armLz = -0.7;
      headX = -0.1;
    } else if (this.state === 'steal') {
      // 抢断：前扑伸手
      const u = Math.sin(Math.min(actionU / 0.6, 1) * Math.PI);
      leanX = 0.42 * u;
      bodyY = -0.08 * u;
      armRx = -1.55 * u - 0.2;
      armRz = 0.05;
      armLx = 0.5 * u;
      armLz = -0.4;
      legL = 0.5 * u;
      legR = -0.35 * u;
    } else if (this.state === 'stumble') {
      const u = Math.sin(Math.min(actionU / 0.7, 1) * Math.PI);
      leanX = -0.35 * u;
      leanZ = Math.sin(actionU * 14) * 0.14 * u;
      armLz = -0.9 * u;
      armRz = 0.9 * u;
      legL = -0.4 * u;
      legR = 0.4 * u;
    } else if (this.state === 'celebrate') {
      const u = Math.sin(actionU * Math.PI);
      armLx = -2.7 + Math.sin(t * 12) * 0.2;
      armRx = -2.7 + Math.sin(t * 12 + 1.2) * 0.2;
      armLz = -0.35;
      armRz = 0.35;
      legL = Math.sin(t * 10) * 0.25 * u;
      legR = -legL;
      bodyY = Math.abs(Math.sin(t * 8)) * 0.06 * u;
    } else if (this.state === 'receive') {
      const u = Math.sin(Math.min(actionU / 0.5, 1) * Math.PI);
      armLx = -1.0 * u;
      armRx = -1.0 * u;
      armLz = -0.25;
      armRz = 0.25;
    } else if (run > 0.08) {
      // 奔跑循环
      const amp = run;
      legL = swing * 0.95 * amp;
      legR = -swing * 0.95 * amp;
      bodyY = Math.abs(swing2) * 0.035 * amp;
      leanX = 0.16 * amp;
      if (this.hasBall) {
        // 运球手自动化（由外部 dribblePhase 驱动）
        const drib = Math.sin(this.dribblePhase);
        armRx = -0.45 + drib * 0.65 * this.dribbleAmp;
        armRz = 0.42;
        armLx = -swing * 0.55 * amp - 0.25;
        armLz = -0.55;
        bodyY += Math.abs(Math.sin(this.dribblePhase)) * 0.02;
      } else {
        armLx = -swing * 0.8 * amp;
        armRx = swing * 0.8 * amp;
        armLz = -0.28;
        armRz = 0.28;
      }
      headX = -leanX * 0.5;
    } else {
      // 待机呼吸 + 运球
      bodyY = Math.sin(t * 2.2 + this.index) * 0.012;
      armLx = Math.sin(t * 2.2 + this.index) * 0.05;
      armRx = -Math.sin(t * 2.2 + this.index) * 0.05;
      if (this.hasBall) {
        const drib = Math.sin(this.dribblePhase);
        armRx = -0.45 + drib * 0.65 * this.dribbleAmp;
        armRz = 0.42;
        armLx = -0.4;
        armLz = -0.6;
        bodyY += Math.abs(drib) * 0.015;
      }
      legL = 0;
      legR = 0;
    }

    // 应用姿态
    this.legL.rotation.x = legL;
    this.legR.rotation.x = legR;
    this.armL.rotation.x = armLx;
    this.armR.rotation.x = armRx;
    this.armL.rotation.z = armLz;
    this.armR.rotation.z = armRz;
    this.armL.rotation.y = armLy;
    this.armR.rotation.y = armRy;
    this.body.rotation.x = leanX;
    this.body.rotation.z = leanZ;
    this.head.rotation.x = headX;
    this.head.rotation.y = headY;

    // 跳跃偏移（扣篮/跳投由外部设置 jumpY）
    this.body.position.y = this.bodyBaseY + this.jumpY + bodyY;

    // 影子随高度缩小
    const j = Math.max(this.jumpY, 0);
    const sh = Math.max(0.45, 1 - j * 0.38);
    this.shadow.scale.set(sh, sh, 1);
    this.shadow.material.opacity = Math.max(0.35, 1 - j * 0.5);

    // 同步世界坐标
    this.root.position.set(this.pos.x, 0, this.pos.z);
    this.root.rotation.y = this.facing;

    // 受控环（不受 root 旋转影响）
    this.ring.position.set(this.pos.x, 0, this.pos.z);
    const pulse = 1 + Math.sin(t * 5.5) * 0.045;
    this.ring.scale.setScalar(pulse);
    // P1 标牌上下浮动
    this.p1.position.y = this._p1BaseY + Math.sin(t * 3.4) * 0.05;

    // 运球相位由外部推进，这里只推进原地运球
  }

  dispose(scene) {
    this._disposed = true;
    scene.remove(this.root);
    scene.remove(this.ring);
    if (this._formaRig) disposePlayerRig(this._formaRig);
    else disposeGroupGeometries(this.body);
    if (this._numMat) {
      this._numMat.dispose();
      this._numMat = null;
    }
  }
}

export { createGlowTexture };
