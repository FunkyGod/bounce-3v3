/**
 * Forma GLB → Three.js 程序化驱动适配层（美术 A 所有）
 *
 * 资产：
 *   - player_base.glb  ：球员基础人偶（节点 Head/Neck/Hair/Torso/Collar/Shorts/StripeL/R/ArmL/R/LegL/R/ShoeL/R/SoleL/R/Ball）
 *   - player_parts.glb ：可选发型/配饰件（Hair_short / Hair_slick / Hair_braids / Hair_pony /
 *                        Acc_headband / Acc_knee / Acc_arm；后续 v3 新增 Acc_<name> 与 Face_* 会自动接入）
 *
 * 关键约定：
 *   1) Forma/glTF 导出模型面朝 -Z（按角色自身左右命名）。烘焙时统一绕 Y 旋转 180°，使 rig 本地 +Z = 角色正面，
 *      与 character.js 的 facing/rotation.y 约定一致；并按 character.js 本地约定（+x = armR 动作手）互换左右部件名。
 *   2) 关节原点由实际包围盒推导（derivePivots → assets.pivots；v1 基准见 JOINT_PIVOTS）；每件几何重心化到所属关节原点。
 *   3) 合批（merge 模式，默认）：同一刚体节点内的所有件（含发型、配饰、五官）烘焙成「顶点色 1 张网格 + 共享 toon 材质」，
 *      每个球员固定 7 个刚体网格（shorts / torso / head / armL / armR / legL / legR）+ 1 个号码贴图网格 = 8 draw call。
 *      关节组名与 character.js 完全同名同旋转口径：body/head/armL/armR/legL/legR（footL/footR 保留为踝部空锚点）。
 *   4) rig.setHair(style) / rig.setAccessory(name|array|null) / rig.setFace(mode) 会即时重建对应关节的合并几何。
 *   5) 任何失败（网络/解析/缺文件）返回 null，不影响现有程序化角色。
 *
 * character.js 集成（见 Character._loadForma）：
 *   const rig = await createPlayerRig({ roster, team: teamConf, index, isUser, scale: 0.9, numberTexture });
 *   if (rig) { this.root.add(rig.root); this.body = rig.body; this.head = rig.head; this.armL = rig.armL; ... }
 */
import * as THREE from 'three';
import { loadGLTF } from './gltf.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
export const DEFAULT_PLAYER_URL = `${BASE}models/player_base.glb`;
export const DEFAULT_PARTS_URL = `${BASE}models/player_parts.glb`;

/** 关节原点基准值（模型空间，v1 实测；v2+ 以 derivePivots 推导为准） */
export const JOINT_PIVOTS = {
  Head: [0, 1.0, 0],
  Collar: [0, 1.0, 0],
  Torso: [0, 0.62, 0],
  Shorts: [0, 0.62, 0],
  ArmL: [-0.345, 0.93, 0],
  ArmR: [0.345, 0.93, 0],
  LegL: [-0.145, 0.62, 0],
  LegR: [0.145, 0.62, 0],
  FootL: [-0.145, 0.19, -0.04],
  FootR: [0.145, 0.19, -0.04],
  Ball: [0, 0, 0],
};

/** glTF 节点名（角色朝 -Z 的自身左右）→ rig 本地部件/关节名（旋转 180° 后 +x = armR 动作手） */
const NODE_JOINT = {
  Head: 'Head', Hair: 'Head', Neck: 'Head',
  Collar: 'Collar',
  Torso: 'Torso',
  Shorts: 'Shorts', StripeL: 'Shorts', StripeR: 'Shorts',
  ArmL: 'ArmR', ArmR: 'ArmL',
  LegL: 'LegR', LegR: 'LegL',
  ShoeL: 'FootR', SoleL: 'FootR', ShoeR: 'FootL', SoleR: 'FootL',
  Ball: 'Ball',
};
const RIG_PART = {
  ArmL: 'ArmR', ArmR: 'ArmL',
  LegL: 'LegR', LegR: 'LegL',
  ShoeL: 'ShoeR', ShoeR: 'ShoeL',
  SoleL: 'SoleR', SoleR: 'SoleL',
};

/** GLB 材质名 → 配色来源 */
export const MATERIAL_SLOTS = {
  M_Skin: 'skin',
  M_Hair: 'hair',
  M_Jersey: 'jersey',
  M_Shorts: 'shorts',
  M_Trim: 'trim',
  M_Shoe: 'shoe',
  M_Sole: 'sole',
  M_Ball: 'ball',
  M_Accent: 'gold',
  M_White: 'white',
  M_FaceWhite: 'white',
  M_Eye: 'eye',
  M_Blush: 'blush',
};

let _gradientMap = null;
/** 3 阶卡通渐变贴图（共享单例） */
export function getToonGradient() {
  if (!_gradientMap) {
    const data = new Uint8Array([104, 184, 255]);
    const tex = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    _gradientMap = tex;
  }
  return _gradientMap;
}

let _vcToon = null;
let _outlineMat = null;
let _outlineEnabled = true;
const _outlineRigs = new Set();
/** 合批用共享顶点色材质（全队共用 1 个材质，无需按人改色） */
export function getVertexColorToon() {
  // 用带高光的 Phong 材质替代纯平 toon：保留 Q 版鲜艳配色，同时让球衣/皮肤/鞋子有立体高光
  if (!_vcToon) _vcToon = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 34, specular: 0x3a3a3a });
  return _vcToon;
}
/** 角色外轮廓描边材质（BackSide 外扩，街机卡通渲染质感） */
export function getPlayerOutlineMaterial() {
  if (!_outlineMat) _outlineMat = new THREE.MeshBasicMaterial({ color: 0x0a0d14, side: THREE.BackSide });
  return _outlineMat;
}

/** 低画质档关闭角色描边，节省每角色 2 次 draw call */
export function setPlayerOutlineEnabled(on) {
  _outlineEnabled = !!on;
  for (const rig of _outlineRigs) {
    const ojs = rig._outlineJoints;
    if (!ojs) continue;
    for (const key of ['torso', 'head']) {
      const om = ojs[key];
      if (!om) continue;
      const hasGeo = !!(om.geometry && om.geometry.attributes && om.geometry.attributes.position && om.geometry.attributes.position.count > 0);
      om.visible = _outlineEnabled && hasGeo;
    }
  }
}

/** 由 roster / team 生成配色表（十六进制） */
export function playerPalette({ roster = {}, team = {}, index = 0, colors = {} } = {}) {
  return {
    skin: colors.skin ?? roster.skin ?? 0xd8a37a,
    hair: colors.hair ?? roster.hair ?? 0x1a1412,
    jersey: colors.jersey ?? team.jersey ?? 0x0f7f49,
    shorts: colors.shorts ?? team.shorts ?? 0x0b6a3c,
    trim: colors.trim ?? team.trim ?? 0xffffff,
    shoe: colors.shoe ?? (index === 0 ? 0xffffff : 0xf2f2f2),
    sole: colors.sole ?? (index === 0 ? team.color ?? 0x1f6fd6 : 0x22262c),
    ball: colors.ball ?? 0xe97a22,
    accent: colors.accent ?? team.accent ?? 0x39ff8a,
    gold: colors.gold ?? 0xf5c542,
    white: 0xffffff,
    eye: 0x1a1210,
    blush: colors.blush ?? 0xff8f8f,
  };
}

/* ====================================================================== */
/* 通用工具                                                                */
/* ====================================================================== */

const _col = new THREE.Color();
const vec = (v) => [v[0], v[1], v[2]];

/** 把几何从模型空间原点平移到以 pivot 为原点（返回新几何） */
function recenterGeometry(geom, pivot) {
  const g = geom.clone();
  if (pivot[0] !== 0 || pivot[1] !== 0 || pivot[2] !== 0) g.translate(-pivot[0], -pivot[1], -pivot[2]);
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

function composeMatrix(pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Matrix4();
  m.compose(
    new THREE.Vector3(pos[0], pos[1], pos[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2])),
    new THREE.Vector3(scale[0], scale[1], scale[2])
  );
  return m;
}

/** 沿 X 轴镜像几何（模型空间 x → -x），修正法线与三角绕序 */
function mirrorGeometryX(geom) {
  const g = geom.clone();
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) pos.setX(i, -pos.getX(i));
  pos.needsUpdate = true;
  if (nor) {
    for (let i = 0; i < nor.count; i++) nor.setX(i, -nor.getX(i));
    nor.needsUpdate = true;
  }
  const flip = (arr, stride) => {
    const tri = stride * 3;
    for (let t = 0; t < arr.length; t += tri) {
      for (let k = 0; k < stride; k++) {
        const a = t + stride + k;
        const b = t + stride * 2 + k;
        const tmp = arr[a];
        arr[a] = arr[b];
        arr[b] = tmp;
      }
    }
  };
  if (g.index) {
    flip(g.index.array, 1);
    g.index.needsUpdate = true;
  } else {
    flip(pos.array, 3);
    pos.needsUpdate = true;
    if (nor) {
      flip(nor.array, 3);
      nor.needsUpdate = true;
    }
  }
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/** 裁掉「正面下方」的三角形（模型空间：+Z 为正脸、y 向下）；用于修剪过长的发型前片（如 slick 下巴胡须片） */
function trimFrontLower(geom, yMax, zMin) {
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const idx = geom.index ? geom.index.array : null;
  const triCount = (idx ? idx.length : pos.count) / 3;
  const outPos = [];
  const outNor = [];
  let removed = 0;
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx[t * 3] : t * 3;
    const i1 = idx ? idx[t * 3 + 1] : t * 3 + 1;
    const i2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
    const cx = (pos.getX(i0) + pos.getX(i1) + pos.getX(i2)) / 3;
    const cy = (pos.getY(i0) + pos.getY(i1) + pos.getY(i2)) / 3;
    const cz = (pos.getZ(i0) + pos.getZ(i1) + pos.getZ(i2)) / 3;
    if (cy < yMax && cz > zMin && Math.abs(cx) < 0.26) { removed++; continue; }
    for (const i of [i0, i1, i2]) {
      outPos.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (nor) outNor.push(nor.getX(i), nor.getY(i), nor.getZ(i));
    }
  }
  if (removed === 0) return geom;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(outNor, 3));
  if (!nor) g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/** 按三角形质心 x 正负拆出一半几何（非索引输出） */
function splitGeometryByX(geom, keepNegative = true) {
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const idx = geom.index ? geom.index.array : null;
  const triCount = (idx ? idx.length : pos.count) / 3;
  const outPos = [];
  const outNor = [];
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx[t * 3] : t * 3;
    const i1 = idx ? idx[t * 3 + 1] : t * 3 + 1;
    const i2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
    const cx = (pos.getX(i0) + pos.getX(i1) + pos.getX(i2)) / 3;
    if (keepNegative ? cx >= 0 : cx < 0) continue;
    for (const i of [i0, i1, i2]) {
      outPos.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (nor) outNor.push(nor.getX(i), nor.getY(i), nor.getZ(i));
    }
  }
  if (outPos.length === 0) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(outNor, 3));
  if (!nor) g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/**
 * 轻量顶点聚类减面（手机端 tri 预算）：按平均边长自适应网格尺寸。
 * 只动 position/normal（GLB 本就没有 uv/color）；保持形状轮廓，平滑法线重算。
 * @param {THREE.BufferGeometry} geom
 * @param {number} factor 聚类网格 ≈ factor × 平均边长（1.0 ≈ 不减，1.6~2.2 约减 45~65%）
 * @param {number} minTris 低于此三角数不减
 */
export function decimateGeometry(geom, factor = 1.45, minTris = 100) {
  if (!geom || factor <= 0) return geom;
  const pos = geom.attributes.position;
  const idx = geom.index ? geom.index.array : null;
  const triCount = (idx ? idx.length : pos.count) / 3;
  if (triCount <= minTris) return geom;
  // 三角面积和 → 平均边长
  let area = 0;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), ab = new THREE.Vector3(), ac = new THREE.Vector3(), cr = new THREE.Vector3();
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx[t * 3] : t * 3;
    const i1 = idx ? idx[t * 3 + 1] : t * 3 + 1;
    const i2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
    a.fromBufferAttribute(pos, i0);
    b.fromBufferAttribute(pos, i1);
    c.fromBufferAttribute(pos, i2);
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    area += cr.crossVectors(ab, ac).length() * 0.5;
  }
  if (area <= 0) return geom;
  const edge = Math.sqrt((4 * area) / triCount / Math.sqrt(3));
  const cell = edge * factor;
  if (cell <= 1e-6) return geom;

  // 顶点聚类：每个网格单元取平均位置
  const cells = new Map(); // key → { sum:[x,y,z], n, id }
  const vmap = new Int32Array(pos.count);
  const ck = (v) => Math.floor(v / cell);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const key = `${ck(x)},${ck(y)},${ck(z)}`;
    let cellRec = cells.get(key);
    if (!cellRec) {
      cellRec = { sx: 0, sy: 0, sz: 0, n: 0, id: cells.size };
      cells.set(key, cellRec);
    }
    cellRec.sx += x;
    cellRec.sy += y;
    cellRec.sz += z;
    cellRec.n++;
    vmap[i] = cellRec.id;
  }
  if (cells.size >= pos.count * 0.98) return geom; // 没有可合并的顶点
  const nCells = cells.size;
  const newPos = new Float32Array(nCells * 3);
  for (const r of cells.values()) {
    newPos[r.id * 3] = r.sx / r.n;
    newPos[r.id * 3 + 1] = r.sy / r.n;
    newPos[r.id * 3 + 2] = r.sz / r.n;
  }
  const outIdx = [];
  const seen = new Set();
  for (let t = 0; t < triCount; t++) {
    const i0 = idx ? idx[t * 3] : t * 3;
    const i1 = idx ? idx[t * 3 + 1] : t * 3 + 1;
    const i2 = idx ? idx[t * 3 + 2] : t * 3 + 2;
    const p0 = vmap[i0], p1 = vmap[i1], p2 = vmap[i2];
    if (p0 === p1 || p1 === p2 || p0 === p2) continue;
    // 去重（同一三角形多次出现）
    const lo = Math.min(p0, p1, p2), hi = Math.max(p0, p1, p2);
    const mid = p0 + p1 + p2 - lo - hi;
    const key = lo * 1000003 + mid * 1009 + hi;
    if (seen.has(key)) continue;
    seen.add(key);
    outIdx.push(p0, p1, p2);
  }
  if (outIdx.length < 12) return geom;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(newPos, 3));
  g.setIndex(outIdx);
  g.computeVertexNormals();
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

/* ====================================================================== */
/* glTF 烘焙                                                               */
/* ====================================================================== */

const Y_FLIP = new THREE.Matrix4().makeRotationY(Math.PI);

/**
 * 把 glTF 场景烘焙成节点名 → { geometry(rig 本地空间 +Z 朝前), materialName }，并收集包围盒。
 * 同时按减面系数（decimate）减面。
 */
function bakeGltf(gltf, decimate = 1.45) {
  gltf.scene.updateMatrixWorld(true);
  const raw = new Map();
  const bounds = new Map();
  let tris = 0;
  let meshes = 0;
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    meshes++;
    const name = (o.name || `Mesh_${raw.size}`).replace(/\s+/g, '_');
    const baseName = name.replace(/_\d+$/, '');
    let geom = o.geometry.clone();
    geom.applyMatrix4(o.matrixWorld);
    // 项目约定正面 +Z；Forma 导出正面 -Z → 绕 Y 旋转 180°
    geom.applyMatrix4(Y_FLIP);
    for (const key of Object.keys(geom.attributes)) {
      if (!['position', 'normal'].includes(key)) geom.deleteAttribute(key);
    }
    if (!geom.attributes.normal) geom.computeVertexNormals();
    if (raw.has(baseName)) {
      console.warn('[models] 节点重名，仅保留第一份：', baseName);
      return;
    }
    // 减面（Ball 也减，独立球可接受）
    const reduced = decimateGeometry(geom, typeof decimate === 'number' ? decimate : 1.45, 100);
    geom = reduced;
    const indexCount = geom.index ? geom.index.count : geom.attributes.position.count;
    tris += indexCount / 3;
    geom.computeBoundingBox();
    raw.set(baseName, { geometry: geom, materialName: (o.material && o.material.name) || 'M_Skin' });
    bounds.set(baseName, geom.boundingBox.clone());
  });
  return { raw, bounds, tris: Math.round(tris), meshes };
}

/**
 * 根据模型空间包围盒推导关节原点。
 * 输出键与 rig 关节同名（ArmL 对应本地 -x 那侧）。
 */
export function derivePivots(bounds, fallback = JOINT_PIVOTS) {
  const box = (n) => bounds.get(n) || null;
  const center = (b) => [(b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2];
  const piv = {};
  for (const k of Object.keys(JOINT_PIVOTS)) piv[k] = vec(fallback[k]);

  const head = box('Head');
  if (head) {
    const c = center(head);
    const headPivot = [c[0], head.min.y + 0.03, c[2]];
    piv.Head = headPivot;
    piv.Collar = headPivot.slice();
  }
  const torso = box('Torso');
  if (torso) {
    const c = center(torso);
    const waist = [c[0], torso.min.y, c[2]];
    piv.Torso = waist;
    piv.Shorts = waist.slice();
  }
  // 旋转 180° 后 glTF-ArmL 位于 +x → rig.ArmR
  for (const [nodeSide, rigSide] of [['L', 'R'], ['R', 'L']]) {
    const b = box(`Arm${nodeSide}`);
    if (b) {
      const c = center(b);
      piv[`Arm${rigSide}`] = [c[0], b.max.y - 0.03, c[2]];
    }
    const lb = box(`Leg${nodeSide}`);
    if (lb) {
      const c = center(lb);
      piv[`Leg${rigSide}`] = [c[0], lb.max.y - 0.005, c[2]];
    }
    const sb = box(`Shoe${nodeSide}`);
    if (sb) {
      const c = center(sb);
      piv[`Foot${rigSide}`] = [c[0], sb.max.y - 0.025, c[2]];
    }
  }
  piv.Ball = [0, 0, 0];
  return piv;
}

/* ====================================================================== */
/* 加载：base / parts                                                      */
/* ====================================================================== */

const _baseResolved = new Map();
const _basePromise = new Map();
const _partsResolved = new Map();
const _partsPromise = new Map();

/** 已解析的 base（同步；未完成返回 null） */
export function getPlayerAssets(url = DEFAULT_PLAYER_URL) {
  return _baseResolved.get(url) || null;
}

/** 已解析的 parts（同步；未完成返回 null） */
export function getPlayerParts(url = DEFAULT_PARTS_URL) {
  return _partsResolved.get(url) || null;
}

/**
 * 加载 Forma 球员 base GLB（单例缓存，失败 resolve null）。
 * @param {string} url
 * @param {object} opts { decimate?: number (默认 1.45；0 关闭减面) }
 * @returns {Promise<object|null>} assets = { geoms, matNames, bounds, pivots, height, footY, tris, names, ... }
 */
export function loadPlayerAssets(url = DEFAULT_PLAYER_URL, opts = {}) {
  if (_basePromise.has(url)) return _basePromise.get(url);
  const decimate = opts.decimate ?? 1.45;
  const p = loadGLTF(url)
    .then((gltf) => {
      const assets = buildAssets(gltf, url, decimate);
      _baseResolved.set(url, assets);
      return assets;
    })
    .catch((err) => {
      console.warn('[models] base GLB 加载失败，回退程序化角色：', url, err && err.message ? err.message : err);
      _baseResolved.set(url, null);
      return null;
    });
  _basePromise.set(url, p);
  return p;
}

function buildAssets(gltf, url, decimate) {
  const { raw, bounds, tris, meshes } = bakeGltf(gltf, decimate);
  const pivots = derivePivots(bounds);

  const jointOf = (name) => {
    if (NODE_JOINT[name]) return NODE_JOINT[name];
    if (name.startsWith('Hair')) return 'Head';
    if (name.startsWith('Acc_') || name.startsWith('Face')) return 'Head';
    return null;
  };

  const geoms = new Map(); // rig 部件名 → 以关节为原点的局部几何
  const matNames = new Map();
  const totalBox = new THREE.Box3();
  for (const [name, r] of raw) {
    if (name !== 'Ball') totalBox.union(r.geometry.boundingBox);
    const partName = RIG_PART[name] || name;
    matNames.set(partName, r.materialName);
    const joint = jointOf(name);
    const pivot = joint && pivots[joint] ? pivots[joint] : [0, 0, 0];
    geoms.set(partName, recenterGeometry(r.geometry, pivot));
  }
  const baseHairName = ['Hair', 'Hair_afro'].find((n) => geoms.has(n)) || null;

  return {
    url,
    geoms,
    matNames,
    bounds,
    pivots,
    names: [...geoms.keys()],
    baseHairName,
    height: +(totalBox.max.y - totalBox.min.y).toFixed(4),
    footY: +totalBox.min.y.toFixed(4),
    min: totalBox.min.clone(),
    max: totalBox.max.clone(),
    tris,
    meshCount: meshes,
    decimate,
    has: (name) => geoms.has(name),
  };
}

/**
 * 加载可选件 GLB（发型/配饰/后续五官件；单例缓存，失败 resolve null）。
 * @returns {Promise<object|null>} parts = { url, raw:Map<name,{geometry, materialName}>, names, tris }
 */
export function loadPlayerParts(url = DEFAULT_PARTS_URL, opts = {}) {
  if (_partsPromise.has(url)) return _partsPromise.get(url);
  const decimate = opts.decimate ?? 1.45;
  const p = loadGLTF(url)
    .then((gltf) => {
      const { raw, tris } = bakeGltf(gltf, decimate);
      // Face_* 五官小件二次减面（球面小件 960→~200 tri 仍圆润），控制整套 tri
      let faceTris = 0;
      for (const [name, r] of raw) {
        if (!name.startsWith('Face')) continue;
        const before = r.geometry.index ? r.geometry.index.count / 3 : r.geometry.attributes.position.count / 3;
        const g = decimateGeometry(r.geometry, decimate > 0 ? 2.8 : 0, 0);
        r.geometry.dispose();
        r.geometry = g;
        faceTris += (g.index ? g.index.count : g.attributes.position.count) / 3;
      }
      const parts = { url, raw, names: [...raw.keys()], tris, faceTris: Math.round(faceTris), has: (name) => raw.has(name) };
      _partsResolved.set(url, parts);
      return parts;
    })
    .catch((err) => {
      console.warn('[models] parts GLB 未加载（发型/配饰使用回退）：', url, err && err.message ? err.message : err);
      _partsResolved.set(url, null);
      return null;
    });
  _partsPromise.set(url, p);
  return p;
}

/* ====================================================================== */
/* parts 解析（发型 / 配饰 / 五官 / 未来零件自动归类）                        */
/* ====================================================================== */

/**
 * 解析 parts：
 *   hairs : Map<style, { geometry(相对 Head 原点), matName }>
 *   acc   : Map<name, { parts: { head?, armL?, armR?, torso?, legL?, legR? } }> 每个值都是该关节局部几何
 *   face  : Array<{ geometry(相对 Head 原点), matName }>（v3 Face_* 节点，自动替代程序化五官）
 */
function resolveParts(partsAssets, baseAssets) {
  const hairs = new Map();
  const acc = new Map();
  const face = [];
  if (!partsAssets || !partsAssets.raw) return { hairs, acc, face };
  const piv = baseAssets.pivots || JOINT_PIVOTS;
  const waistY = piv.Torso[1];
  const headY = piv.Head[1];

  for (const [name, r] of partsAssets.raw) {
    const geom = r.geometry;
    const matName = r.materialName;
    geom.computeBoundingBox();
    const b = geom.boundingBox;
    const cx = (b.min.x + b.max.x) / 2;
    const width = b.max.x - b.min.x;

    // ---- 五官件（v3）：所有 Face_* 节点归入 head 局部 ----
    if (name.startsWith('Face')) {
      face.push({ geometry: recenterGeometry(geom, piv.Head), matName });
      continue;
    }
    // ---- 发型件 ----
    if (name.startsWith('Hair')) {
      const rest = name.slice(4).replace(/^_/, '');
      const style = rest || 'afro';
      // 修剪正面下方过长的发片（slick 的下巴片 y<1.16, z>0.16；其余发型不受影响）
      const trimmed = style === 'slick' ? trimFrontLower(geom, piv.Head[1] + 0.155, 0.16) : geom;
      hairs.set(style, { geometry: recenterGeometry(trimmed, piv.Head), matName });
      continue;
    }
    // ---- 球衣细节件（无 Acc_ 前缀）：Torso_* → 躯干，Shorts_* → 短裤 ----
    if (!name.startsWith('Acc_')) {
      const lower = name.toLowerCase();
      if (name.startsWith('Torso')) {
        acc.set(lower, { matName, parts: { torso: recenterGeometry(geom, piv.Torso) } });
      } else if (name.startsWith('Shorts')) {
        acc.set(lower, { matName, parts: { shorts: recenterGeometry(geom, piv.Shorts) } });
      }
      continue;
    }
    const accName = name.slice(4).toLowerCase();
    const out = { parts: {} };

    const toHead = () => {
      out.parts.head = recenterGeometry(geom, piv.Head);
    };
    const toTorso = () => {
      out.parts.torso = recenterGeometry(geom, piv.Torso);
    };
    const toArm = (right) => {
      out.parts[right ? 'armR' : 'armL'] = recenterGeometry(geom, right ? piv.ArmR : piv.ArmL);
    };
    const toLegs = () => {
      if (width > 0.3) {
        const gL = splitGeometryByX(geom, true);
        const gR = splitGeometryByX(geom, false);
        if (gL && gR) {
          out.parts.legL = recenterGeometry(gL, piv.LegL);
          out.parts.legR = recenterGeometry(gR, piv.LegR);
          return;
        }
      }
      // 单侧件：按所在侧挂到对应腿，另一个腿用镜像副本
      const isLeft = cx <= 0;
      const local = recenterGeometry(geom, isLeft ? piv.LegL : piv.LegR);
      out.parts.legL = isLeft ? local : mirrorGeometryX(local);
      out.parts.legR = isLeft ? mirrorGeometryX(local) : local;
    };

    const headKinds = ['headband', 'head', 'band', 'goggles', 'glasses', 'hairpin', 'clip', 'cap', 'hat'];
    const armKinds = ['arm', 'arms', 'wrist', 'wristband', 'sleeve', 'armband', 'elbow'];
    const legKinds = ['knee', 'knees', 'shin', 'sock', 'socks', 'leg', 'legs', 'legging', 'leggings', 'shinpad'];
    const torsoKinds = ['torso', 'chest', 'shoulder', 'shoulders', 'jersey'];

    out.matName = matName;
    if (headKinds.includes(accName)) toHead();
    else if (accName.startsWith('wristband')) {
      // _L → armL，_R → armR；无后缀按几何所在侧
      toArm(accName.endsWith('_r') ? true : accName.endsWith('_l') ? false : cx >= 0);
    } else if (armKinds.includes(accName)) toArm(cx >= 0);
    else if (legKinds.includes(accName)) toLegs();
    else if (torsoKinds.includes(accName)) toTorso();
    else {
      // 未知 Acc_<name>：按几何所在高度/位置自动归类（v3 新件免改代码）
      if (b.max.y > headY + 0.15) toHead();
      else if (b.max.y >= waistY && Math.abs(cx) > 0.24) toArm(cx >= 0);
      else if (b.max.y <= waistY + 0.15 && b.min.y < waistY - 0.1) toLegs();
      else toTorso();
    }
    acc.set(accName, out);
  }
  return { hairs, acc, face };
}

function getResolvedParts(baseAssets, partsAssets) {
  if (!partsAssets) return { hairs: new Map(), acc: new Map(), face: [] };
  let cache = baseAssets._resolvedParts;
  if (!cache) {
    cache = new Map();
    baseAssets._resolvedParts = cache;
  }
  let entry = cache.get(partsAssets);
  if (!entry) {
    entry = resolveParts(partsAssets, baseAssets);
    cache.set(partsAssets, entry);
  }
  return entry;
}

/* ====================================================================== */
/* 顶点色合批工具                                                          */
/* ====================================================================== */

/**
 * 把若干 { geom, color, matrix?, offset? } 烘焙成一张带顶点色的非索引几何（同材质可 1 draw call）。
 * 输入几何不会被修改（内部 clone / toNonIndexed）。
 */
function bakeColoredParts(parts) {
  const geos = [];
  for (const p of parts) {
    if (!p || !p.geom) continue;
    const g = p.geom.index ? p.geom.toNonIndexed() : p.geom.clone();
    // 保证有法线
    if (!g.attributes.normal) g.computeVertexNormals();
    for (const key of Object.keys(g.attributes)) {
      if (!['position', 'normal'].includes(key)) g.deleteAttribute(key);
    }
    if (p.matrix) g.applyMatrix4(p.matrix);
    else if (p.offset) g.translate(p.offset[0], p.offset[1], p.offset[2]);
    const c = _col.set(p.color ?? 0xffffff);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    geos.push(g);
  }
  if (!geos.length) return null;
  if (geos.length === 1) return geos[0];
  const merged = mergeGeometries(geos, false);
  for (const g of geos) g.dispose();
  if (!merged) {
    console.warn('[models] 合批失败，退回第一件');
    return geos[0] || null;
  }
  return merged;
}

/* ====================================================================== */
/* 程序化五官（合并进头部网格，0 额外 draw call；v3 有 Face_* 件时自动让位）   */
/* ====================================================================== */

const SKIN_BLUSH_MIX = 0.55;

function buildFaceParts(assets, palette, opts = {}) {
  const piv = assets.pivots || JOINT_PIVOTS;
  const hb = assets.bounds && assets.bounds.get('Head');
  const wx = hb ? (hb.min.x + hb.max.x) / 2 : 0;
  const wy = hb ? (hb.min.y + hb.max.y) / 2 : 1.32;
  const wz = hb ? (hb.min.z + hb.max.z) / 2 : 0;
  const rx = hb ? (hb.max.x - hb.min.x) / 2 : 0.36;
  const ry = hb ? (hb.max.y - hb.min.y) / 2 : 0.353;
  const rz = hb ? (hb.max.z - hb.min.z) / 2 : 0.349;

  // 头部椭球表面 z（给定世界 x,y），clamp 防边缘越界
  const surfZ = (x, y) => {
    const dx = (x - wx) / rx;
    const dy = (y - wy) / ry;
    return wz + rz * Math.sqrt(Math.max(0.06, 1 - dx * dx - dy * dy));
  };
  // 世界坐标 → head 关节局部
  const L = (x, y, z) => [x - piv.Head[0], y - piv.Head[1], z - piv.Head[2]];

  // 比例随头大小缩放（v2: rx=0.36）
  const k = rx / 0.36;
  const eyeX = 0.118 * k;
  const eyeY = wy + 0.022 * k;
  const browY = wy + 0.072 * k;
  const blushY = wy - 0.068 * k;
  const mouthY = wy - 0.098 * k;
  const white = palette.white ?? 0xffffff;
  const eyeCol = palette.eye ?? 0x1a1210;
  const hairCol = palette.hair ?? 0x1a1412;
  const mouthCol = 0x3a2018;
  _col.set(palette.skin ?? 0xd8a37a).lerp(new THREE.Color(palette.blush ?? 0xff8f8f), SKIN_BLUSH_MIX);
  const blushCol = _col.getHex();

  const parts = [];
  const add = (geo, color, pos, rot = [0, 0, 0], scale = [1, 1, 1]) => {
    parts.push({ geom: geo, color, matrix: composeMatrix(pos, rot, scale) });
  };
  const ball = (ws, hs) => new THREE.SphereGeometry(1, ws, hs);

  for (const side of [-1, 1]) {
    const ex = side * eyeX;
    // 眼白
    const zW = surfZ(ex, eyeY) + 0.004;
    add(ball(8, 6), white, L(ex, eyeY, zW), [0, side * -0.12, 0], [0.056 * k, 0.066 * k, 0.030 * k]);
    // 瞳孔（略靠内，显得有神）
    const px = ex - side * 0.008 * k;
    const zP = surfZ(px, eyeY - 0.004 * k) + 0.030;
    add(ball(6, 5), eyeCol, L(px, eyeY - 0.004 * k, zP), [0, 0, 0], [0.031 * k, 0.040 * k, 0.020 * k]);
    // 高光（上左小亮点 + 下右小亮点）
    add(new THREE.SphereGeometry(1, 5, 4), white, L(px - 0.012 * k, eyeY + 0.016 * k, zP + 0.016), [0, 0, 0], [0.012 * k, 0.012 * k, 0.008 * k]);
    add(ball(5, 4), white, L(px + 0.011 * k, eyeY - 0.014 * k, zP + 0.014), [0, 0, 0], [0.006 * k, 0.006 * k, 0.005 * k]);
    // 眉毛（随头发色，略微外扬）
    add(new THREE.BoxGeometry(0.082 * k, 0.02 * k, 0.02 * k), hairCol, L(ex, browY, surfZ(ex, browY) + 0.004), [0, side * -0.18, side * 0.16]);
    // 腮红
    add(ball(6, 4), blushCol, L(side * 0.205 * k, blushY, surfZ(side * 0.205 * k, blushY) + 0.002), [0, side * -0.42, 0], [0.052 * k, 0.032 * k, 0.012 * k]);
  }
  // 嘴：小微笑（下半圆环）
  add(
    new THREE.TorusGeometry(0.052 * k, 0.011 * k, 4, 10, Math.PI),
    mouthCol,
    L(0, mouthY, surfZ(0, mouthY) + 0.005),
    [0.12, 0, Math.PI],
    [1, 0.85, 0.7]
  );
  // 鼻尖：一点深肤色小呼应
  _col.set(palette.skin ?? 0xd8a37a).multiplyScalar(0.88);
  add(ball(5, 4), _col.getHex(), L(0, wy - 0.022 * k, surfZ(0, wy - 0.022 * k) + 0.006), [0, 0, 0], [0.018 * k, 0.014 * k, 0.012 * k]);

  return parts;
}

/* ====================================================================== */
/* Rig 构建（合批版）                                                      */
/* ====================================================================== */

const PART_COLOR_SLOT = {
  Head: 'skin', Neck: 'skin', Hair: 'hair', Torso: 'jersey', Collar: 'trim',
  Shorts: 'shorts', StripeL: 'trim', StripeR: 'trim',
  ArmL: 'skin', ArmR: 'skin', LegL: 'skin', LegR: 'skin',
  ShoeL: 'shoe', ShoeR: 'shoe', SoleL: 'sole', SoleR: 'sole',
  Ball: 'ball',
};

/**
 * 构建一名球员的合批 rig（同步）。assets 为空返回 null。
 * @param {object} assets loadPlayerAssets 返回值
 * @param {object} opts { roster, team, index, isUser, scale?:number(基准缩放，最终 body.scale = scale * roster.height；默认 1),
 *                        parts?: partsAssets|null(省略则用已缓存), numberTexture?: CanvasTexture,
 *                        face?: 'auto'|'procedural'|'parts'|'none', decimate 已经由 assets 处理 }
 * @returns {object|null} rig
 */
export function buildPlayerRig(assets, opts = {}) {
  if (!assets || !assets.geoms) return null;
  const roster = opts.roster || {};
  const team = opts.team || {};
  const index = opts.index || 0;
  const geoms = assets.geoms;
  const matNames = assets.matNames;
  const piv = assets.pivots || JOINT_PIVOTS;
  const partsAssets = opts.parts !== undefined ? opts.parts : getPlayerParts();
  const resolved = getResolvedParts(assets, partsAssets);

  let palette = playerPalette({ roster, team, index });
  const baseScale = opts.scale ?? 1;
  const toonMat = getVertexColorToon();

  const colorOfPart = (partName) => {
    const slot = PART_COLOR_SLOT[partName];
    if (slot) return palette[slot];
    const matName = matNames.get(partName);
    const slot2 = matName && MATERIAL_SLOTS[matName];
    return palette[slot2 || 'accent'] ?? 0xffffff;
  };
  const colorOfMat = (matName, fallbackSlot = 'trim') => {
    const slot = matName && MATERIAL_SLOTS[matName];
    return palette[slot || fallbackSlot] ?? palette[fallbackSlot] ?? 0xffffff;
  };
  const partOf = (partName) => {
    const g = geoms.get(partName);
    return g ? { geom: g, color: colorOfPart(partName) } : null;
  };
  const offsetOf = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];

  // ---------------- 分组骨架 ----------------
  const root = new THREE.Group();
  root.name = 'PlayerRoot';
  const body = new THREE.Group();
  body.name = 'Body';
  root.add(body);

  const mkJoint = (name, pos, parent) => {
    const g = new THREE.Group();
    g.name = name;
    if (pos) g.position.set(pos[0], pos[1], pos[2]);
    parent.add(g);
    return g;
  };
  const shorts = mkJoint('Shorts', piv.Torso, body);
  const torso = mkJoint('Torso', piv.Torso, body);
  const head = mkJoint('Head', offsetOf(piv.Head, piv.Torso), torso);
  const armL = mkJoint('ArmL', offsetOf(piv.ArmL, piv.Torso), torso);
  const armR = mkJoint('ArmR', offsetOf(piv.ArmR, piv.Torso), torso);
  const legL = mkJoint('LegL', piv.LegL, body);
  const legR = mkJoint('LegR', piv.LegR, body);
  const footL = mkJoint('FootL', offsetOf(piv.FootL, piv.LegL), legL);
  const footR = mkJoint('FootR', offsetOf(piv.FootR, piv.LegR), legR);
  armL.userData.side = -1;
  armR.userData.side = 1;
  legL.userData.side = -1;
  legR.userData.side = 1;

  // 每个关节的合并网格（1 个）
  const jointNode = { shorts, torso, head, armL, armR, legL, legR };
  const jointMesh = {};
  for (const key of Object.keys(jointNode)) {
    const m = new THREE.Mesh(new THREE.BufferGeometry(), toonMat);
    m.name = `Mesh_${key}`;
    m.frustumCulled = true;
    jointNode[key].add(m);
    jointMesh[key] = m;
  }
  // 躯干 + 头部描边（2 draw call/人，强化街机卡通轮廓）
  const outlineMat = getPlayerOutlineMaterial();
  const outlineJoints = {};
  for (const key of ['torso', 'head']) {
    const om = new THREE.Mesh(new THREE.BufferGeometry(), outlineMat);
    om.name = `Outline_${key}`;
    om.frustumCulled = true;
    om.visible = false;
    jointNode[key].add(om);
    outlineJoints[key] = om;
  }

  // 号码贴图（最近 1 张网格，挂在 torso 下）
  let numberMesh = null;
  if (opts.numberTexture) {
    numberMesh = buildNumberMesh(opts.numberTexture);
    torso.add(numberMesh);
  }

  // ---------------- rig 状态 ----------------
  const rig = {
    assets,
    partsAssets: partsAssets || null,
    _outlineJoints: outlineJoints,
    root,
    body,
    torso,
    head,
    armL,
    armR,
    legL,
    legR,
    footL,
    footR,
    shorts,
    collar: null,
    hair: null,
    materials: {},
    joints: { body, torso, head, armL, armR, legL, legR, footL, footR, shorts },
    parts: { torso, head, armL, armR, legL, legR, footL, footR, shorts },
    baseScale,
    totalHeight: assets.height,
    merged: true,
    numberMesh,
  };
  rig.hairStyle = 'afro';
  rig.accessory = null;
  rig._accActive = new Set();
  rig.faceMode = opts.face || 'auto';

  const getRosterHairs = () => ['afro', ...resolved.hairs.keys()].filter((s, i, a) => a.indexOf(s) === i);
  rig.getAvailableHairs = getRosterHairs;

  /** 当前生效发型的几何（null = 光头） */
  const hairFor = (style) => {
    const want = style || 'afro';
    if (want === 'bald' || want === 'none') return null;
    if (want === 'afro') {
      const base = geoms.get(assets.baseHairName || 'Hair');
      if (base) return { geom: base, color: palette.hair };
      const fromParts = resolved.hairs.get('afro');
      return fromParts ? { geom: fromParts.geometry, color: palette.hair } : null;
    }
    const fromParts = resolved.hairs.get(want);
    if (fromParts) return { geom: fromParts.geometry, color: palette.hair };
    const fromBase = geoms.get(`Hair_${want}`);
    if (fromBase) return { geom: fromBase, color: palette.hair };
    return false; // 缺件
  };

  // ---------------- 关节合并几何组装 ----------------
  const extraFor = (jointKey) => {
    const out = [];
    for (const name of rig._accActive) {
      const item = resolved.acc.get(name);
      if (item && item.parts && item.parts[jointKey]) {
        out.push({ geom: item.parts[jointKey], color: colorOfMat(item.matName, 'trim') });
      }
    }
    return out;
  };

  const rebuildJoint = (jointKey) => {
    const parts = [];
    if (jointKey === 'shorts') {
      for (const n of ['Shorts', 'StripeL', 'StripeR']) {
        const p = partOf(n);
        if (p) parts.push(p);
      }
      parts.push(...extraFor('shorts'));
    } else if (jointKey === 'torso') {
      const t = partOf('Torso');
      if (t) parts.push(t);
      const col = partOf('Collar');
      if (col) parts.push({ geom: col.geom, color: col.color, offset: offsetOf(piv.Collar, piv.Torso) });
      parts.push(...extraFor('torso'));
    } else if (jointKey === 'head') {
      for (const n of ['Head', 'Neck']) {
        const p = partOf(n);
        if (p) parts.push(p);
      }
      const hair = hairFor(rig.hairStyle);
      if (hair) parts.push({ geom: hair.geom, color: palette.hair });
      // 五官：v3 Face_* 件优先，否则程序化五官
      let faceParts = [];
      if (rig.faceMode === 'none') faceParts = [];
      else if (rig.faceMode === 'procedural') faceParts = buildFaceParts(assets, palette, opts);
      else if (rig.faceMode === 'parts') faceParts = resolved.face.map((f) => ({ geom: f.geometry, color: colorOfMat(f.matName, 'accent') }));
      else faceParts = resolved.face.length
        ? resolved.face.map((f) => ({ geom: f.geometry, color: colorOfMat(f.matName, 'accent') }))
        : buildFaceParts(assets, palette, opts);
      parts.push(...faceParts);
      parts.push(...extraFor('head'));
    } else if (jointKey === 'armL' || jointKey === 'armR') {
      const p = partOf(jointKey === 'armL' ? 'ArmL' : 'ArmR');
      if (p) parts.push(p);
      parts.push(...extraFor(jointKey));
    } else if (jointKey === 'legL' || jointKey === 'legR') {
      const legName = jointKey === 'legL' ? 'LegL' : 'LegR';
      const shoeName = jointKey === 'legL' ? 'ShoeL' : 'ShoeR';
      const soleName = jointKey === 'legL' ? 'SoleL' : 'SoleR';
      const footPivot = jointKey === 'legL' ? piv.FootL : piv.FootR;
      const legPivot = jointKey === 'legL' ? piv.LegL : piv.LegR;
      const leg = partOf(legName);
      if (leg) parts.push(leg);
      const shoe = partOf(shoeName);
      const sole = partOf(soleName);
      const footOff = offsetOf(footPivot, legPivot);
      if (shoe) parts.push({ geom: shoe.geom, color: shoe.color, offset: footOff });
      if (sole) parts.push({ geom: sole.geom, color: sole.color, offset: footOff });
      parts.push(...extraFor(jointKey));
    }
    const mesh = jointMesh[jointKey];
    const geo = bakeColoredParts(parts);
    if (mesh.geometry) mesh.geometry.dispose();
    mesh.geometry = geo || new THREE.BufferGeometry();
    mesh.visible = !!geo;
    const om = outlineJoints[jointKey];
    if (om) {
      if (om.geometry) om.geometry.dispose();
      if (geo && geo.attributes && geo.attributes.normal) {
        om.geometry = makeOutlineGeometry(geo, 0.022);
        om.visible = _outlineEnabled;
      } else {
        om.geometry = new THREE.BufferGeometry();
        om.visible = false;
      }
    }
  };

  const rebuildAll = () => {
    for (const key of Object.keys(jointNode)) rebuildJoint(key);
  };

  // ---------------- 外观 API ----------------
  rig.setHair = (style) => {
    const hair = hairFor(style);
    if (hair === false) {
      rig.hairStyle = 'afro';
      rebuildJoint('head');
      return false;
    }
    rig.hairStyle = hair ? (style === 'bald' || style === 'none' ? 'bald' : style || 'afro') : 'bald';
    rebuildJoint('head');
    return true;
  };

  /**
   * 设置配饰（字符串或数组；null/[] 清空）。'headband' → head，'arm' → 手腕所在臂，
   * 'knee' → 左右腿各一件；未知 Acc_<name> 已在 resolveParts 自动归类。返回是否全部命中。
   */
  rig.setAccessory = (name) => {
    const list = name == null ? [] : Array.isArray(name) ? name.filter(Boolean) : [name];
    const active = new Set();
    let allOk = true;
    for (const raw of list) {
      const key = String(raw).toLowerCase();
      if (resolved.acc.has(key)) active.add(key);
      else allOk = false;
    }
    const prev = rig._accActive;
    rig._accActive = active;
    // 只重建受影响的关节
    const touched = new Set();
    for (const k of [...prev, ...active]) {
      const item = resolved.acc.get(k);
      if (!item) continue;
      for (const jk of Object.keys(item.parts)) touched.add(jk);
    }
    for (const jk of touched) rebuildJoint(jk);
    // 只记录真正命中的配件（缺件时不谎报）
    const applied = [...active];
    rig.accessory = applied.length ? (Array.isArray(name) ? applied : applied[0]) : null;
    return allOk;
  };

  /** 五官来源：'auto'（有 Face_* 件用件，否则程序化）| 'procedural' | 'parts' | 'none' */
  rig.setFace = (mode = 'auto') => {
    rig.faceMode = mode;
    rebuildJoint('head');
  };

  // 初始外观
  rig.setHair(roster.hairStyle || 'afro');
  if (roster.accessory) rig.setAccessory(roster.accessory);
  rebuildJoint('shorts');
  rebuildJoint('torso');
  rebuildJoint('armL');
  rebuildJoint('armR');
  rebuildJoint('legL');
  rebuildJoint('legR');

  body.scale.setScalar(baseScale * (roster.height ?? 1));

  /** 按新名单/队伍更新配色、身高、发型、配饰（全部重建合并几何） */
  rig.setAppearance = ({ roster: r = roster, team: t = team, index: i = index } = {}) => {
    palette = playerPalette({ roster: r, team: t, index: i });
    rig.hairStyle = r.hairStyle || 'afro';
    rig._accActive = new Set();
    if (r.accessory) {
      const list = Array.isArray(r.accessory) ? r.accessory : [r.accessory];
      for (const a of list) if (resolved.acc.has(String(a).toLowerCase())) rig._accActive.add(String(a).toLowerCase());
      rig.accessory = r.accessory;
    } else {
      rig.accessory = null;
    }
    rebuildAll();
    body.scale.setScalar(baseScale * (r.height ?? 1));
  };

  _outlineRigs.add(rig);
  return rig;
}

/** 球衣号码贴图网格（前后两片按躯干曲面微弯，1 draw call） */
function buildNumberMesh(texture) {
  const makePlane = (w, h, yOff, front) => {
    const plane = new THREE.PlaneGeometry(w, h, 6, 1);
    const pos = plane.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const zSurf = 0.221 * Math.sqrt(Math.max(0.15, 1 - (x / 0.315) * (x / 0.315)));
      const z = (front ? 1 : -1) * (zSurf + 0.008);
      pos.setXYZ(i, front ? x : -x, y + yOff, z);
    }
    pos.needsUpdate = true;
    plane.computeBoundingSphere();
    return plane;
  };
  const front = makePlane(0.27, 0.27, 0.15, true);
  const back = makePlane(0.33, 0.33, 0.16, false);
  const geo = mergeGeometries([front, back], false);
  front.dispose();
  back.dispose();
  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    toneMapped: false,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'Number';
  mesh.userData.noGhost = true;
  mesh.renderOrder = 1;
  return mesh;
}

/** 异步便捷方法：并行加载 base + parts 再建 rig；base 失败返回 null */
export async function createPlayerRig(opts = {}) {
  const url = opts.url || DEFAULT_PLAYER_URL;
  const partsUrl = opts.partsUrl || DEFAULT_PARTS_URL;
  const decimate = opts.decimate;
  const [assets, parts] = await Promise.all([
    loadPlayerAssets(url, { decimate }),
    opts.parts !== undefined ? Promise.resolve(opts.parts) : loadPlayerParts(partsUrl, { decimate }),
  ]);
  if (!assets) return null;
  return buildPlayerRig(assets, { ...opts, parts });
}

/** 独立篮球（已重心化到球心，半径 ≈ 0.168，Y-up）。失败返回 null */
export function buildBall(assets, opts = {}) {
  if (!assets || !assets.geoms || !assets.geoms.has('Ball')) return null;
  const mat = new THREE.MeshPhongMaterial({ color: opts.color ?? 0xe97a22, shininess: 58, specular: 0x6a4526 });
  const mesh = new THREE.Mesh(assets.geoms.get('Ball'), mat);
  mesh.name = 'Ball';
  return mesh;
}

/** 描边几何（沿法线外扩副本，配合 BackSide 材质） */
export function makeOutlineGeometry(geom, thickness = 0.014) {
  const g = geom.clone();
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  if (!pos || !nor) return g;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) + nor.getX(i) * thickness, pos.getY(i) + nor.getY(i) * thickness, pos.getZ(i) + nor.getZ(i) * thickness);
  }
  pos.needsUpdate = true;
  return g;
}

/** 释放一套 rig 的独立几何 / 材质（共享几何 assets 不销毁） */
export function disposePlayerRig(rig) {
  if (!rig) return;
  _outlineRigs.delete(rig);
  if (rig.root && rig.root.parent) rig.root.parent.remove(rig.root);
  rig.root.traverse((o) => {
    if (!o.isMesh) return;
    if (o.geometry) o.geometry.dispose();
    // 共享材质只释放实例拥有的号码贴图等材质
    if (o.material && o.material !== getVertexColorToon() && o.material !== getPlayerOutlineMaterial()) {
      if (o.material.map && o.material.userData && o.material.userData.ownsMap) o.material.map.dispose();
      o.material.dispose();
    }
  });
}

/* 保留旧导出签名（Wave1 兼容；合批版不再使用独立材质，颜色烘焙进顶点色） */
export function createPlayerMaterials(opts = {}) {
  const palette = playerPalette(opts);
  const gradientMap = opts.gradientMap || getToonGradient();
  const mats = {};
  for (const matName of Object.keys(MATERIAL_SLOTS)) {
    mats[matName] = new THREE.MeshPhongMaterial({ color: palette[MATERIAL_SLOTS[matName]], shininess: 30, specular: 0x333333 });
  }
  return mats;
}
export function applyPalette(mats, opts = {}) {
  const palette = playerPalette(opts);
  for (const matName of Object.keys(MATERIAL_SLOTS)) {
    const m = mats[matName];
    if (m) m.color.setHex(palette[MATERIAL_SLOTS[matName]]);
  }
  return mats;
}
