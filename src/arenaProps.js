/**
 * Forma (Sculta) 场景资产 → Three.js 适配层（美术 B）
 *
 * 资产（均由 Forma MCP 建模并导出，Y-up、脚底/底部 y≈0、正面朝 -Z）：
 *   - public/models/arena/arena_props.glb ：8 组场边道具（每组一个 prop_* 根节点）
 *       prop_bench    替补席长椅（2.2×0.46×0.56，含 3 名坐姿替补，共 388 tris）
 *       prop_cooler   蓝白冰桶（0.50×0.41×0.37，64 tris）
 *       prop_bottle   橙色水壶（0.12×0.31×0.12，40 tris）
 *       prop_towel    折叠毛巾（0.45×0.09×0.30，78 tris）
 *       prop_camera   场边相机三脚架（0.69×1.21×0.54，70 tris）
 *       prop_trophy   冠军奖杯（0.48×0.51×0.31，520 tris）
 *       prop_foamhand 绿色泡沫手掌（0.30×0.50×0.09，84 tris）
 *       prop_sign     应援手举牌（0.42×0.65×0.05，74 tris）
 *   - public/models/arena/referee.glb ：Q 版裁判（高 1.47m，24 网格 / 872 tris）
 *       节点 Ref* 均带关节原点约定（见 REFEREE_PIVOTS），本模块会拆成
 *       root → waist(0,0.62,0) → { torso, head(颈 1.04), armL/armR(肩 ±0.255,1.0) }
 *       root → { legL/legR(髋 ±0.115,0.62) → 腿+鞋+鞋底 }
 *
 * 用法（court.js 接入只需 1 行，异步加载失败会自动静默降级为不显示）：
 *   import { loadArenaProps } from './arenaProps.js';
 *   loadArenaProps(scene, quality);      // quality: 'high' | 'medium' | 'low' | 'auto'
 *   返回 Promise<group|null>；group.update(dt) 可驱动裁判小动作（不调用也静态可用）。
 *
 * 说明：
 *   - GLB 的第 1 步导出是 Sculta Z-up，建模后已绕 X 轴 +90° 校正，现为 glTF Y-up，直接可用；
 *   - GLB 内材质按名称映射到本模块调色板（不依赖 GLB 自带 baseColor）；
 *   - 静态道具默认按材质合批（高/中档 ≤ 12 个 draw call），裁判保留 6 个关节组可程序化摆姿；
 *   - 质量档：高=全部道具+裁判；中=去掉泡沫手掌/应援牌；低=仅长椅+冰桶+奖杯+裁判。
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

export const ARENA_MODELS = {
  props: `${BASE}models/arena/arena_props.glb`,
  referee: `${BASE}models/arena/referee.glb`,
};

/** 节点名 → 材质名/调色板（GLB 内材质名保持一致，这里仅按名字换成本地调色板） */
export const MATERIAL_PALETTE = {
  // 通用
  M_White: { color: 0xf2f4f7, roughness: 0.6, metalness: 0.0 },
  M_Skin: { color: 0xe8b48c, roughness: 0.85 },
  M_Hair: { color: 0x1a1410, roughness: 0.9 },
  // 替补席
  M_BenchGreen: { color: 0x1e7a4a, roughness: 0.62, metalness: 0.05 },
  M_BenchDark: { color: 0x14563a, roughness: 0.72, metalness: 0.05 },
  M_BenchWood: { color: 0xd9a871, roughness: 0.55 },
  M_SubGreen: { color: 0x1e8e5a, roughness: 0.78 },
  M_SubWhite: { color: 0xf0f2f4, roughness: 0.82 },
  // 冰桶 / 水壶 / 毛巾
  M_CoolerBlue: { color: 0x2b6cd4, roughness: 0.5 },
  M_BottleOrange: { color: 0xf2701c, roughness: 0.55 },
  M_TowelWhite: { color: 0xf4f6f1, roughness: 0.95 },
  M_TowelStripe: { color: 0x1e7a4a, roughness: 0.9 },
  // 相机
  M_CamBody: { color: 0x2a2d33, roughness: 0.6, metalness: 0.15 },
  M_TripodDark: { color: 0x1e2126, roughness: 0.65, metalness: 0.2 },
  M_CamLens: { color: 0x11151c, roughness: 0.25, metalness: 0.35 },
  // 奖杯
  M_TrophyDark: { color: 0x23272e, roughness: 0.55, metalness: 0.2 },
  M_Gold: { color: 0xf2c14e, roughness: 0.3, metalness: 0.85 },
  // 应援物
  M_FoamGreen: { color: 0x1e8e5a, roughness: 0.8 },
  M_SignWhite: { color: 0xf4f6f8, roughness: 0.8 },
  // 裁判
  M_ShirtWhite: { color: 0xf2f4f7, roughness: 0.8 },
  M_ShirtBlack: { color: 0x16181d, roughness: 0.8 },
  M_PantsBlack: { color: 0x16181d, roughness: 0.85 },
  M_ShoeBlack: { color: 0x101216, roughness: 0.6 },
  M_CapBlack: { color: 0x14161a, roughness: 0.75 },
  M_Eye: { color: 0x101216, roughness: 0.5 },
};

const FALLBACK_MAT = { color: 0x8a8f98, roughness: 0.8, metalness: 0.0 };
const _matCache = new Map();

/** 合批后共用的顶点色材质（1 个材质 → 静态道具 1 call、裁判 6 calls） */
let _vcMaterial = null;
function getVertexColorMaterial() {
  if (_vcMaterial) return _vcMaterial;
  _vcMaterial = new THREE.MeshStandardMaterial({
    name: 'arenaVertexColor',
    vertexColors: true,
    roughness: 0.62,
    metalness: 0.06,
  });
  return _vcMaterial;
}

/** 按材质名取调色板 hex（sRGB） */
function paletteHex(matName) {
  return (MATERIAL_PALETTE[matName] || FALLBACK_MAT).color;
}

function getMaterial(name) {
  const key = name || '_default';
  if (_matCache.has(key)) return _matCache.get(key);
  const conf = MATERIAL_PALETTE[key] || FALLBACK_MAT;
  const m = new THREE.MeshStandardMaterial({
    name: key,
    color: conf.color,
    roughness: conf.roughness,
    metalness: conf.metalness ?? 0,
  });
  _matCache.set(key, m);
  return m;
}

/** 道具键 → GLB 根节点名（保持 GLB 节点名不变，便于外部按名查找） */
export const PROP_NODES = {
  bench: 'prop_bench',
  cooler: 'prop_cooler',
  bottle: 'prop_bottle',
  towel: 'prop_towel',
  camera: 'prop_camera',
  trophy: 'prop_trophy',
  foamhand: 'prop_foamhand',
  sign: 'prop_sign',
};
export const PROP_KEYS = Object.keys(PROP_NODES);

/** 质量档 → 显示哪些道具（低档只留长椅/冰桶/奖杯；中档去掉应援物） */
export const QUALITY_PROPS = {
  high: ['bench', 'cooler', 'bottle', 'towel', 'camera', 'trophy', 'foamhand', 'sign'],
  medium: ['bench', 'cooler', 'bottle', 'towel', 'camera', 'trophy'],
  low: ['bench', 'cooler', 'trophy'],
};

/**
 * 默认摆位（世界坐标，单位米；球场 x∈[-14,14]、z∈[-7.5,7.5]，近侧围挡带 z∈[7.5,10.3]）。
 * 道具放在近侧围挡带上，避开两侧 “BOSTON CELTICS” 字样（|x|≈4.6~11.6），默认面向镜头（+z）。
 * 可在调用时通过 opts.layout 覆盖任意一项。
 */
export const DEFAULT_LAYOUT = {
  bench: { x: -13.0, z: 9.55, rotY: Math.PI },
  cooler: { x: 12.35, z: 9.55, rotY: Math.PI },
  bottle: { x: 13.0, z: 9.62, rotY: Math.PI },
  towel: { x: 11.85, z: 9.75, rotY: Math.PI },
  camera: { x: 15.25, z: 9.55, rotY: Math.PI * 0.85 },
  trophy: { x: -15.25, z: 9.5, rotY: Math.PI },
  foamhand: { x: -11.85, z: 10.05, rotY: Math.PI },
  sign: { x: -11.15, z: 10.12, rotY: Math.PI },
  referee: { x: 2.6, z: 8.7, rotY: Math.PI * 0.82 }, // 面向镜头略偏向球场
};

/** 裁判关节原点（模型空间，Y-up、脚底 y=0、正面 -Z；来自 Forma 建模时的约定） */
export const REFEREE_PIVOTS = {
  waist: [0, 0.62, 0],
  neck: [0, 1.04, 0],
  shoulderL: [-0.255, 1.0, 0],
  shoulderR: [0.255, 1.0, 0],
  hipL: [-0.115, 0.62, 0],
  hipR: [0.115, 0.62, 0],
};

/** 裁判 6 个刚体分组：组名 → 节点名列表 */
const REFEREE_GROUPS = {
  torso: ['RefTorso', 'RefStripe1', 'RefStripe2', 'RefStripe3', 'RefStripe4', 'RefCollar'],
  head: ['RefHead', 'RefEyeL', 'RefEyeR', 'RefNose', 'RefCap', 'RefCapBrim'],
  armL: ['RefArmL', 'RefArmB1L', 'RefArmB2L'],
  armR: ['RefArmR', 'RefArmB1R', 'RefArmB2R'],
  legL: ['RefLegL', 'RefShoeL', 'RefSoleL'],
  legR: ['RefLegR', 'RefShoeR', 'RefSoleR'],
};

/* ------------------------------------------------------------------ */
/* 工具                                                                 */
/* ------------------------------------------------------------------ */

function normalizeQuality(q) {
  if (q === 'high' || q === 'medium' || q === 'low') return q;
  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  const mem = (typeof navigator !== 'undefined' && navigator.deviceMemory) || 4;
  if (dpr <= 1.2 && mem <= 4) return 'low';
  if (dpr >= 2 && mem >= 6) return 'high';
  return 'medium';
}

function loadGLB(loader, url) {
  return new Promise((resolve) => {
    loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      () => resolve(null) // 失败静默降级
    );
  });
}

/** 把 glTF 节点下所有网格的材质替换为本地调色板；几何直接复用 */
function remapMaterials(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    const matName = (o.material && o.material.name) || o.userData.matName || '_default';
    o.material = getMaterial(matName);
    o.castShadow = false;
    o.receiveShadow = false;
  });
}

/** 以某个枢轴点为中心，把 glTF 里的网格烘焙进一个局部组（用于裁判关节） */
function collectPivotGroup(srcRoot, names, pivot) {
  const g = new THREE.Group();
  const pv = new THREE.Vector3(pivot[0], pivot[1], pivot[2]);
  for (const name of names) {
    const src = srcRoot.getObjectByName(name);
    if (!src) continue;
    src.updateWorldMatrix(true, false);
    const mesh = new THREE.Mesh(src.geometry, src.material);
    mesh.name = name;
    // 保留原节点在模型空间的位置/旋转/缩放，再平移到枢轴坐标系
    src.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
    mesh.position.sub(pv);
    g.add(mesh);
  }
  return g;
}

/** 把某个道具根节点重新居中（底面中心到原点）后放进摆位包裹组 */
function buildPropNode(srcRoot, key, place) {
  const wrapper = new THREE.Group();
  wrapper.name = `arena_${key}`;
  wrapper.userData.propKey = key;
  // 复制一份节点树（节点可被多次使用/热重载时不共享）
  const node = srcRoot.getObjectByName(PROP_NODES[key]);
  if (!node) return null;
  const clone = node.clone(true);
  remapMaterials(clone);
  // 节点在“展厅”坐标系里（x 偏移），计算包围盒后移到底面中心原点
  clone.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(clone);
  const center = box.getCenter(new THREE.Vector3());
  clone.position.x -= center.x;
  clone.position.z -= center.z;
  clone.position.y -= box.min.y;
  wrapper.add(clone);
  wrapper.position.set(place.x || 0, place.y || 0, place.z || 0);
  wrapper.rotation.y = place.rotY || 0;
  if (place.scale) wrapper.scale.setScalar(place.scale);
  return wrapper;
}

/**
 * 把 root 下所有网格烘焙为一份带顶点色的几何（用于合批）：
 *   - 颜色来自 MATERIAL_PALETTE[材质名]（线性空间写入 color 属性）；
 *   - baseObject 提供坐标系：结果表达在 baseObject 的局部空间（传 root 自身即局部；
 *     传外层 group 即该 group 的局部空间）。
 * 成功返回 BufferGeometry，失败抛错。
 */
function bakeColoredGeometry(root, baseObject) {
  baseObject = baseObject || root;
  baseObject.updateMatrixWorld(true);
  const invBase = new THREE.Matrix4().copy(baseObject.matrixWorld).invert();
  const geos = [];
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    const matName = (o.material && o.material.name) || '_default';
    const geo = o.geometry.clone();
    for (const name of Object.keys(geo.attributes)) {
      if (name !== 'position' && name !== 'normal') geo.deleteAttribute(name);
    }
    m.multiplyMatrices(invBase, o.matrixWorld);
    geo.applyMatrix4(m);
    // 顶点色（线性空间）
    col.set(paletteHex(matName));
    const n = geo.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = col.r;
      arr[i * 3 + 1] = col.g;
      arr[i * 3 + 2] = col.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    geos.push(geo);
  });
  if (!geos.length) throw new Error('no meshes');
  const allIndexed = geos.every((g) => g.index);
  const anyIndexed = geos.some((g) => g.index);
  const list = anyIndexed && !allIndexed ? geos.map((g) => (g.index ? g.toNonIndexed() : g)) : geos;
  if (list.length === 1) return list[0];
  const merged = mergeGeometries(list, false);
  if (!merged) throw new Error('mergeGeometries failed');
  return merged;
}

/** 把一组网格压成 1 个顶点色合并 Mesh（失败返回 null，调用方保留原状） */
function compactToSingleMesh(root, baseObject, meshName) {
  try {
    const geo = bakeColoredGeometry(root, baseObject);
    const mesh = new THREE.Mesh(geo, getVertexColorMaterial());
    mesh.name = meshName || 'arenaMerged';
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    return mesh;
  } catch (e) {
    return null;
  }
}

/** 构建裁判骨架（6 个刚体关节组 + root） */
function buildReferee(srcScene, place) {
  const root = new THREE.Group();
  root.name = 'arenaReferee';
  const waist = new THREE.Group();
  waist.name = 'refWaist';
  waist.position.fromArray(REFEREE_PIVOTS.waist);
  root.add(waist);

  const torso = collectPivotGroup(srcScene, REFEREE_GROUPS.torso, REFEREE_PIVOTS.waist);
  torso.name = 'refTorso';
  waist.add(torso);

  const head = collectPivotGroup(srcScene, REFEREE_GROUPS.head, REFEREE_PIVOTS.neck);
  head.name = 'refHead';
  // 微调面部：眼睛/鼻子略下移，避免被帽檐遮挡（仅调整摆放，不改 GLB 几何）
  head.traverse((o) => {
    if (o.name === 'RefEyeL' || o.name === 'RefEyeR') o.position.y -= 0.05;
    else if (o.name === 'RefNose') o.position.y -= 0.04;
  });
  head.position.set(
    REFEREE_PIVOTS.neck[0] - REFEREE_PIVOTS.waist[0],
    REFEREE_PIVOTS.neck[1] - REFEREE_PIVOTS.waist[1],
    REFEREE_PIVOTS.neck[2] - REFEREE_PIVOTS.waist[2]
  );
  waist.add(head);

  const armL = collectPivotGroup(srcScene, REFEREE_GROUPS.armL, REFEREE_PIVOTS.shoulderL);
  armL.name = 'refArmL';
  armL.position.set(
    REFEREE_PIVOTS.shoulderL[0] - REFEREE_PIVOTS.waist[0],
    REFEREE_PIVOTS.shoulderL[1] - REFEREE_PIVOTS.waist[1],
    REFEREE_PIVOTS.shoulderL[2] - REFEREE_PIVOTS.waist[2]
  );
  waist.add(armL);

  const armR = collectPivotGroup(srcScene, REFEREE_GROUPS.armR, REFEREE_PIVOTS.shoulderR);
  armR.name = 'refArmR';
  armR.position.set(
    REFEREE_PIVOTS.shoulderR[0] - REFEREE_PIVOTS.waist[0],
    REFEREE_PIVOTS.shoulderR[1] - REFEREE_PIVOTS.waist[1],
    REFEREE_PIVOTS.shoulderR[2] - REFEREE_PIVOTS.waist[2]
  );
  waist.add(armR);

  const legL = collectPivotGroup(srcScene, REFEREE_GROUPS.legL, REFEREE_PIVOTS.hipL);
  legL.name = 'refLegL';
  legL.position.fromArray(REFEREE_PIVOTS.hipL);
  root.add(legL);

  const legR = collectPivotGroup(srcScene, REFEREE_GROUPS.legR, REFEREE_PIVOTS.hipR);
  legR.name = 'refLegR';
  legR.position.fromArray(REFEREE_PIVOTS.hipR);
  root.add(legR);

  root.position.set(place.x || 0, 0, place.z || 0);
  root.rotation.y = place.rotY || 0;
  if (place.scale) root.scale.setScalar(place.scale);

  // 初始小姿态：右手略抬（持哨），左手自然下垂
  armR.rotation.x = 0.55;
  armL.rotation.x = 0.05;
  armR.rotation.z = -0.12;

  return { root, waist, torso, head, armL, armR, legL, legR, t: 0, baseY: waist.position.y };
}

/**
 * 裁判合批：每个可动关节组内把所有 Ref* 子网格烘焙顶点色合并为 1 个 Mesh
 * （6 个组 → 6 draw calls，关节原点/组名/rotation 语义不变）。
 * 任一组合并失败时保留该组原网格。
 */
function compactReferee(referee) {
  if (!referee) return;
  const groups = [
    ['torso', 'refTorsoMesh'],
    ['head', 'refHeadMesh'],
    ['armL', 'refArmLMesh'],
    ['armR', 'refArmRMesh'],
    ['legL', 'refLegLMesh'],
    ['legR', 'refLegRMesh'],
  ];
  for (const [key, name] of groups) {
    const g = referee[key];
    if (!g || !g.children.length) continue;
    const merged = compactToSingleMesh(g, g, name);
    if (!merged) continue;
    // 移除原拆分网格（保留组本身及其位置/旋转）
    for (const child of [...g.children]) g.remove(child);
    g.add(merged);
  }
}

/* ------------------------------------------------------------------ */
/* 主入口                                                               */
/* ------------------------------------------------------------------ */

/**
 * 加载并放置 Forma 场景道具 + 裁判。
 * @param {THREE.Scene} scene 场景（可为 null，仅取模型不挂载）
 * @param {'high'|'medium'|'low'|'auto'} [quality='medium']
 * @param {object} [opts] { layout, merge=true, referee=true, animate=true }
 * @returns {Promise<THREE.Group|null>} 失败返回 null（不抛异常、不打印错误）
 */
export async function loadArenaProps(scene, quality = 'medium', opts = {}) {
  try {
    const q = normalizeQuality(quality);
    const loader = new GLTFLoader();
    const [propsGltf, refGltf] = await Promise.all([
      loadGLB(loader, ARENA_MODELS.props),
      loadGLB(loader, ARENA_MODELS.referee),
    ]);
    if (!propsGltf && !refGltf) return null;

    const group = new THREE.Group();
    group.name = 'arenaProps';
    const layout = { ...DEFAULT_LAYOUT, ...(opts.layout || {}) };

    const show = new Set(opts.props || QUALITY_PROPS[q]);
    const propsRoot = new THREE.Group();
    propsRoot.name = 'arenaPropsStatic';
    group.add(propsRoot);

    if (propsGltf) {
      const src = propsGltf.scene;
      src.updateMatrixWorld(true);
      const wrappers = [];
      for (const key of PROP_KEYS) {
        if (!show.has(key)) continue;
        const w = buildPropNode(src, key, layout[key] || DEFAULT_LAYOUT[key]);
        if (w) {
          propsRoot.add(w);
          wrappers.push(w);
        }
      }
      if (opts.merge !== false && wrappers.length) {
        const merged = compactToSingleMesh(propsRoot, propsRoot, 'arenaPropsMesh');
        if (merged) {
          for (const w of wrappers) propsRoot.remove(w);
          propsRoot.add(merged);
        }
      }
    }

    let referee = null;
    if (refGltf && opts.referee !== false) {
      const src = refGltf.scene;
      src.updateMatrixWorld(true);
      remapMaterials(src);
      referee = buildReferee(src, layout.referee || DEFAULT_LAYOUT.referee);
      if (opts.merge !== false) compactReferee(referee);
      group.add(referee.root);
    }

    // 驱动：裁判待机小动作（躯干轻微起伏、头左右看、右手轻摆）
    let animate = opts.animate !== false;
    group.userData = {
      quality: q,
      referee,
      props: propsRoot,
      layout,
      setPaused(v) {
        animate = !v;
      },
    };
    group.update = (dt = 0.016) => {
      if (!referee || !animate) return;
      referee.t += dt;
      const t = referee.t;
      referee.waist.position.y = referee.baseY + Math.sin(t * 1.7) * 0.006;
      referee.head.rotation.y = Math.sin(t * 0.8) * 0.16;
      referee.head.rotation.x = Math.sin(t * 1.3 + 0.6) * 0.03;
      referee.armR.rotation.x = 0.55 + Math.sin(t * 1.5) * 0.12;
      referee.armL.rotation.x = 0.05 + Math.sin(t * 1.5 + 1.2) * 0.05;
      referee.armR.rotation.z = -0.12;
    };

    if (scene) scene.add(group);
    return group;
  } catch (e) {
    return null;
  }
}

/** 释放：把 group 从场景移除并释放几何（材质缓存保留共享） */
export function disposeArenaProps(group) {
  if (!group) return;
  group.traverse((o) => {
    if (o.isMesh && o.geometry) o.geometry.dispose();
  });
  if (group.parent) group.parent.remove(group);
}

export default loadArenaProps;
