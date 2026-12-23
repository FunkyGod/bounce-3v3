import * as THREE from 'three';
import { COURT } from './config.js';
import {
  createFloorTexture,
  createBannerTexture,
  createSmallBannerTexture,
  createBackboardTexture,
  createNetTexture,
} from './textures.js';
import { loadArenaProps, disposeArenaProps } from './arenaProps.js';

const BG_COLOR = 0x04070c;

/**
 * 搭建球馆：地板、篮架、观众席、LED 广告牌与灯光。
 * 返回的 arena 提供 setQuality(tier) 用于画质分档（由 quality.js 调用）。
 */
export function buildArena(scene) {
  const group = new THREE.Group();
  scene.add(group);

  /* ---------------- 地板 ---------------- */
  const floorBaseTex = createFloorTexture(2048);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorBaseTex,
    roughness: 0.42,
    metalness: 0.06,
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(COURT.floorHalfX * 2, COURT.floorHalfZ * 2),
    floorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  group.add(floor);

  // 中/低档：用 textures.js 的 createFloorTexture(1024) 直接重建低分辨率地板（坐标自动缩放），anisotropy=4
  let floorLowTex = null;
  let floorLowFailed = false;
  function getLowFloorTex() {
    if (floorLowTex || floorLowFailed) return floorLowTex;
    try {
      floorLowTex = createFloorTexture(1024);
      floorLowTex.anisotropy = 4;
      floorLowTex.needsUpdate = true;
    } catch (e) {
      floorLowFailed = true;
      console.warn('[court] createFloorTexture(1024) failed, keep 2048', e);
    }
    return floorLowTex;
  }

  // 球馆地面（深色，防止露底）
  const darkFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 70),
    new THREE.MeshStandardMaterial({ color: 0x060a0f, roughness: 0.95 })
  );
  darkFloor.rotation.x = -Math.PI / 2;
  darkFloor.position.set(0, -0.06, -8);
  group.add(darkFloor);

  /* ---------------- 灯光（暗场：美术 B 参数） ---------------- */
  const hemi = new THREE.HemisphereLight(0x9fb8ff, 0x241a12, 0.35);
  const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
  key.position.set(4, 16, 10);
  key.target.position.set(0, 0, 0);
  const fill = new THREE.DirectionalLight(0x9ec4ff, 0.25);
  fill.position.set(-10, 9, -10);
  const warm = new THREE.PointLight(0xffd9a0, 10, 40, 1.8);
  warm.position.set(0, 9, 6);
  scene.add(hemi, key, key.target, fill, warm);

  /* ---------------- 篮架 ---------------- */
  const hoops = {
    right: buildHoop(1),
    left: buildHoop(-1),
  };
  group.add(hoops.right.group, hoops.left.group);

  /* ---------------- 观众席 ---------------- */
  const crowd = buildStands(group, scene);

  /* ---------------- 中圈大聚光灯感（地面光斑） ---------------- */
  const glowTex = makeSpotTexture();
  const spot = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 17),
    new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  spot.rotation.x = -Math.PI / 2;
  spot.position.set(0, 0.035, 0.4);
  group.add(spot);

  scene.background = new THREE.Color(BG_COLOR);
  scene.fog = new THREE.Fog(BG_COLOR, 30, 80);

  /* ---------------- Forma 场边道具 + 裁判（异步加载，失败静默降级） ---------------- */
  let arenaProps = null;
  let arenaPropsQuality = null;
  let arenaPropsToken = 0;

  function loadPropsForTier(tier) {
    const q = tier.key === 'high' ? 'high' : tier.key === 'low' ? 'low' : 'medium';
    if (q === arenaPropsQuality) return;
    arenaPropsQuality = q;
    const token = ++arenaPropsToken;
    if (arenaProps) {
      disposeArenaProps(arenaProps);
      arenaProps = null;
    }
    loadArenaProps(group, q).then((g) => {
      if (!g) return;
      if (token !== arenaPropsToken) {
        disposeArenaProps(g);
        return;
      }
      arenaProps = g;
    });
  }

  function setQuality(tier) {
    if (!tier) return;
    loadPropsForTier(tier);
    // 灯：高 4（hemi+key+fill+warm）/ 中 3（去 warm）/ 低 2（再减 fill）
    const n = tier.lights ?? 4;
    fill.visible = n >= 3;
    warm.visible = n >= 4;
    hemi.visible = true;
    key.visible = true;

    if (scene.fog) {
      const f = tier.fog || [30, 80];
      scene.fog.near = f[0];
      scene.fog.far = f[1];
    }

    // 地板贴图分辨率
    if (tier.floorW && tier.floorW < 2048) {
      const lowTex = getLowFloorTex();
      if (lowTex && floorMat.map !== lowTex) {
        floorMat.map = lowTex;
        floorMat.needsUpdate = true;
      }
    } else if (floorMat.map !== floorBaseTex) {
      floorMat.map = floorBaseTex;
      floorMat.needsUpdate = true;
    }

    crowd.setTier(tier);
  }

  return {
    group,
    hoops,
    crowd,
    lights: { hemi, key, fill, warm },
    floor,
    spot,
    setQuality,
    update(dt, hype) {
      crowd.update(dt, hype);
      for (const h of [hoops.left, hoops.right]) h.update(dt);
      if (arenaProps) arenaProps.update(dt);
    },
    getArenaProps() {
      return arenaProps;
    },
  };
}

/* ================================================================== */
/* 篮架                                                                 */
/* ================================================================== */
function buildHoop(dir) {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: 0x118a4e, roughness: 0.45, metalness: 0.25 });
  const greenDark = new THREE.MeshStandardMaterial({ color: 0x0a5e36, roughness: 0.6, metalness: 0.15 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const orange = new THREE.MeshStandardMaterial({
    color: 0xff5a14,
    roughness: 0.35,
    metalness: 0.35,
    emissive: 0x5a1600,
    emissiveIntensity: 0.5,
  });

  // 底座 + 护垫
  const baseX = dir * 15.75;
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1.25), green);
  base.position.set(baseX, 0.575, 0);
  g.add(base);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.42, 1.28), greenDark);
  pad.position.set(baseX, 0.25, 0);
  g.add(pad);
  // 底座上的白色小标
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 1.27), white);
  badge.position.set(baseX, 0.72, 0);
  g.add(badge);

  // 斜臂：从底座顶部伸向篮板背部
  const pA = new THREE.Vector3(dir * 15.65, 1.35, 0);
  const pB = new THREE.Vector3(dir * 13.55, 3.82, 0);
  const armLen = pA.distanceTo(pB);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(armLen, 0.26, 0.3), green);
  arm.position.copy(pA).lerp(pB, 0.5);
  arm.rotation.z = Math.atan2(pB.y - pA.y, pB.x - pA.x);
  g.add(arm);
  // 下支撑杆
  const pC = new THREE.Vector3(dir * 15.7, 0.85, 0);
  const pD = new THREE.Vector3(dir * 13.7, 3.15, 0);
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(pC.distanceTo(pD), 0.14, 0.18), greenDark);
  arm2.position.copy(pC).lerp(pD, 0.5);
  arm2.rotation.z = Math.atan2(pD.y - pC.y, pD.x - pC.x);
  g.add(arm2);
  // 篮板背部连接块
  const mount = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.34), greenDark);
  mount.position.set(dir * 13.3, 3.55, 0);
  g.add(mount);

  // 篮板：玻璃 + 白线贴图 + 边框
  const bbX = dir * COURT.backboardX;
  const bbW = COURT.backboardHalfW * 2;
  const bbH = COURT.backboardTop - COURT.backboardBottom;
  const bbY = (COURT.backboardTop + COURT.backboardBottom) / 2;
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(bbW, bbH),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff0ff,
      transparent: true,
      opacity: 0.2,
      roughness: 0.05,
      metalness: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  glass.position.set(bbX, bbY, 0);
  glass.rotation.y = Math.PI / 2;
  g.add(glass);

  const bbTex = createBackboardTexture();
  const bbFace = new THREE.Mesh(
    new THREE.PlaneGeometry(bbW, bbH),
    new THREE.MeshBasicMaterial({
      map: bbTex,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    })
  );
  bbFace.position.set(bbX - dir * 0.012, bbY, 0);
  bbFace.rotation.y = Math.PI / 2;
  g.add(bbFace);

  // 篮板金属边框
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xe8eef5, roughness: 0.4, metalness: 0.4 });
  const topFrame = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, bbW), frameMat);
  topFrame.position.set(bbX, COURT.backboardTop, 0);
  const botFrame = topFrame.clone();
  botFrame.position.y = COURT.backboardBottom;
  g.add(topFrame, botFrame);
  for (const z of [-bbW / 2, bbW / 2]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.07, bbH, 0.07), frameMat);
    side.position.set(bbX, bbY, z);
    g.add(side);
  }

  // 篮圈
  const rimX = dir * COURT.rimX;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(COURT.rimRadius, COURT.rimTube, 10, 32), orange);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(rimX, COURT.rimY, 0);
  g.add(rim);
  // 篮圈连接件
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.16), orange);
  bracket.position.set((rimX + bbX) / 2 + dir * 0.02, COURT.rimY - 0.02, 0);
  g.add(bracket);

  // 篮网
  const netTex = createNetTexture();
  const net = new THREE.Mesh(
    new THREE.CylinderGeometry(COURT.rimRadius * 0.97, COURT.rimRadius * 0.72, 0.52, 20, 1, true),
    new THREE.MeshBasicMaterial({
      map: netTex,
      transparent: true,
      alphaTest: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
      toneMapped: false,
    })
  );
  net.position.set(rimX, COURT.rimY - 0.26, 0);
  g.add(net);

  // 注：原 rimLight（每篮一个 PointLight）已移除——6 盏灯降到 4 盏以内，大幅减轻逐片元光照开销。

  return {
    group: g,
    dir,
    rimPos: new THREE.Vector3(rimX, COURT.rimY, 0),
    net,
    rim,
    swishT: 0,
    swishPower: 0,
    onScore(power = 1) {
      this.swishT = 0.55;
      this.swishPower = power;
    },
    update(dt) {
      // 篮网随时间轻轻摆动
      const t = performance.now() / 1000;
      if (this.swishT > 0) {
        this.swishT -= dt;
        const k = Math.max(this.swishT / 0.55, 0);
        const w = Math.sin((1 - k) * 22) * k;
        this.net.scale.set(1 + 0.16 * w, 1 + 0.22 * k, 1 + 0.16 * w);
        this.net.position.y = COURT.rimY - 0.26 - 0.03 * k;
        this.net.rotation.y = w * 0.25;
      } else {
        this.net.scale.setScalar(1);
        this.net.position.y = COURT.rimY - 0.26;
        this.net.rotation.y = Math.sin(t * 1.4 + dir) * 0.04;
      }
    },
  };
}

/* ================================================================== */
/* 观众席与广告牌                                                       */
/* ================================================================== */
function buildStands(group, scene) {
  /* ---- 看台阶梯（暗场：看台压暗） ---- */
  const stepMat = new THREE.MeshStandardMaterial({ color: 0x0a0e14, roughness: 0.92 });
  const stepMat2 = new THREE.MeshStandardMaterial({ color: 0x080b10, roughness: 0.95 });
  const FRONT_ROWS = 4;
  const UPPER_ROWS = 11;
  const TOTAL_ROWS = FRONT_ROWS + UPPER_ROWS;
  const rowGap = 0.92;
  const firstZ = -11.75;
  const rowY = (r) => 0.52 + r * 0.43;

  for (let r = 0; r < TOTAL_ROWS; r++) {
    const z = firstZ - r * rowGap;
    const h = r * 0.43 + 0.52;
    const step = new THREE.Mesh(new THREE.BoxGeometry(42, h, rowGap + 0.02), r < FRONT_ROWS ? stepMat : stepMat2);
    step.position.set(0, h / 2, z);
    group.add(step);
  }
  // 看台后墙 & 两侧暗墙
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 16),
    new THREE.MeshBasicMaterial({ color: 0x03060a })
  );
  backWall.position.set(0, 7, firstZ - TOTAL_ROWS * rowGap - 0.4);
  group.add(backWall);

  // 看台前方台阶护栏（绿色）
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(36, 0.16, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x1c8a52, roughness: 0.5 })
  );
  rail.position.set(0, 1.02, firstZ - rowGap * 0.5);
  group.add(rail);

  /* ---- LED 广告牌：红蓝交替（画布 1024×208 ≈ 4.92:1 → 板面 4.82 × 1.00） ---- */
  const bannerMatRed = new THREE.MeshBasicMaterial({
    map: createBannerTexture('BOUNCE', 'red'),
    toneMapped: false,
  });
  const bannerMatBlue = new THREE.MeshBasicMaterial({
    map: createBannerTexture('BOUNCE', 'blue'),
    toneMapped: false,
  });
  const bannerW = 4.82;
  const bannerH = 1.0;
  const bannerY = 1.36;
  const bannerZ = -10.42;
  const segW = 4.9;
  const segCount = 8;
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a0e14, roughness: 0.8 });
  for (let i = 0; i < segCount; i++) {
    const x = -segCount * segW * 0.5 + segW * 0.5 + i * segW;
    const mat = i % 2 ? bannerMatBlue : bannerMatRed;
    const b = new THREE.Mesh(new THREE.PlaneGeometry(bannerW, bannerH), mat);
    b.position.set(x, bannerY, bannerZ);
    group.add(b);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(segW - 0.04, bannerH + 0.1, 0.12), frameMat);
    frame.position.set(x, bannerY, bannerZ - 0.08);
    group.add(frame);
  }
  // 广告牌底座（深绿色挡板）
  const barrier = new THREE.Mesh(
    new THREE.BoxGeometry(40, 0.82, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x0a5a36, roughness: 0.7 })
  );
  barrier.position.set(0, 0.41, bannerZ - 0.22);
  group.add(barrier);

  // 近侧围挡（镜头这一侧，低调的深绿色，增加层次感）
  const nearBarrier = new THREE.Mesh(
    new THREE.BoxGeometry(42, 0.5, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x074d2e, roughness: 0.75 })
  );
  nearBarrier.position.set(0, 0.25, 10.55);
  group.add(nearBarrier);
  const nearBannerTex = createSmallBannerTexture('BOUNCE · 3V3');
  const nearBannerMat = new THREE.MeshBasicMaterial({ map: nearBannerTex, toneMapped: false });
  for (const x of [-12, -4, 4, 12]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.36), nearBannerMat);
    p.position.set(x, 0.26, 10.38);
    p.rotation.y = Math.PI;
    group.add(p);
  }

  // 底线后方两侧的广告牌/座位区（简化）
  const cornerMat = new THREE.MeshStandardMaterial({ color: 0x0b1119, roughness: 0.9 });
  for (const dir of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 14), cornerMat);
    wall.position.set(dir * 18.6, 1.1, -3);
    group.add(wall);
  }

  /* ---- 观众（InstancedMesh，前排/后排分开：只有前排随 hype 跳动） ---- */
  const frontSeats = [];
  const rearSeats = [];
  const shirtColors = [
    '#e94b4b', '#f2c14e', '#4d8ef7', '#ffffff', '#f28c3a', '#8f6cf0', '#4fd18b', '#f26ca7',
    '#ffd9a0', '#62c6e8', '#c9d4e0', '#eae2c8',
  ];
  const skins = ['#e8b48c', '#d49a6a', '#b67b4e', '#8a5a36', '#6b4226', '#f2c9a5'];
  const hairColors = ['#1a1410', '#3a2415', '#6a4424', '#c9a35a', '#2b2b2b', '#a8a8a8'];

  // 前排彩色观众
  for (let r = 0; r < FRONT_ROWS; r++) {
    const z = firstZ - r * rowGap;
    const y = rowY(r);
    for (let x = -18.6; x <= 18.6; x += 1.12) {
      if (Math.abs(x) < 0.5 && r === 0) continue;
      frontSeats.push({
        x: x + (Math.random() - 0.5) * 0.28,
        y,
        z: z + (Math.random() - 0.5) * 0.12,
        row: r,
        front: true,
        scale: 0.9 + Math.random() * 0.16,
        shirt: shirtColors[(Math.random() * shirtColors.length) | 0],
        skin: skins[(Math.random() * skins.length) | 0],
        hair: hairColors[(Math.random() * hairColors.length) | 0],
        phase: Math.random() * Math.PI * 2,
      });
    }
  }
  // 后排暗色观众
  for (let r = FRONT_ROWS; r < TOTAL_ROWS; r++) {
    const z = firstZ - r * rowGap;
    const y = rowY(r);
    for (let x = -20; x <= 20; x += 1.02) {
      const greenish = Math.random();
      rearSeats.push({
        x: x + (Math.random() - 0.5) * 0.3,
        y,
        z,
        row: r,
        front: false,
        scale: 0.86 + Math.random() * 0.14,
        shirt:
          greenish < 0.45
            ? '#0f4a2f'
            : greenish < 0.7
              ? '#16324f'
              : greenish < 0.86
                ? '#3b2020'
                : '#2a2a2a',
        skin: Math.random() < 0.5 ? '#3a2c24' : '#4a3a30',
        hair: '#0d0d0d',
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  const materials = {
    body: new THREE.MeshLambertMaterial({ color: 0xffffff }),
    head: new THREE.MeshLambertMaterial({ color: 0xffffff }),
    hair: new THREE.MeshLambertMaterial({ color: 0xffffff }),
  };

  // 低段几何：身体 = 6 边柱；头/发按档位切换（8×6 / 8×5 / 6×4 / 6×4）
  const bodyGeo = new THREE.CylinderGeometry(0.17, 0.21, 0.62, 6);
  const headGeos = new Map();
  const hairGeos = new Map();
  function getHeadGeo(seg) {
    const key = seg[0] + 'x' + seg[1];
    if (!headGeos.has(key)) {
      headGeos.set(key, new THREE.SphereGeometry(0.215, seg[0], seg[1]));
    }
    return headGeos.get(key);
  }
  function getHairGeo(seg) {
    const key = seg[0] + 'x' + seg[1];
    if (!hairGeos.has(key)) {
      hairGeos.set(key, new THREE.SphereGeometry(0.225, seg[0], seg[1], 0, Math.PI * 2, 0, Math.PI * 0.55));
    }
    return hairGeos.get(key);
  }
  const defaultSeg = [8, 6];

  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  function makeSet(seats, dynamic) {
    const n = seats.length;
    const bodies = new THREE.InstancedMesh(bodyGeo, materials.body, n);
    const heads = new THREE.InstancedMesh(getHeadGeo(defaultSeg), materials.head, n);
    const hairs = new THREE.InstancedMesh(getHairGeo(defaultSeg), materials.hair, n);
    const usage = dynamic ? THREE.DynamicDrawUsage : THREE.StaticDrawUsage;
    bodies.instanceMatrix.setUsage(usage);
    heads.instanceMatrix.setUsage(usage);
    hairs.instanceMatrix.setUsage(usage);
    // 观众始终在镜头内，且 count 会随档位变化：关闭视锥剔除避免旧包围球误裁
    bodies.frustumCulled = false;
    heads.frustumCulled = false;
    hairs.frustumCulled = false;

    for (let i = 0; i < n; i++) {
      const s = seats[i];
      tmpColor.set(s.shirt);
      if (!s.front) tmpColor.multiplyScalar(0.85);
      bodies.setColorAt(i, tmpColor);
      tmpColor.set(s.skin);
      heads.setColorAt(i, tmpColor);
      tmpColor.set(s.hair);
      hairs.setColorAt(i, tmpColor);
    }
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
    if (heads.instanceColor) heads.instanceColor.needsUpdate = true;
    if (hairs.instanceColor) hairs.instanceColor.needsUpdate = true;

    scene.add(bodies, heads, hairs);
    return { seats, n, bodies, heads, hairs, bodyGeo };
  }

  function setPose(set, s, i, hop) {
    const sc = s.scale;
    dummy.position.set(s.x, s.y + 0.31 * sc + hop, s.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(sc, sc, sc * 0.8);
    dummy.updateMatrix();
    set.bodies.setMatrixAt(i, dummy.matrix);
    dummy.position.set(s.x, s.y + 0.79 * sc + hop, s.z + 0.02);
    dummy.scale.set(sc, sc * 1.02, sc);
    dummy.updateMatrix();
    set.heads.setMatrixAt(i, dummy.matrix);
    dummy.position.set(s.x, s.y + 0.825 * sc + hop, s.z - 0.015);
    dummy.rotation.set(-0.28, 0, 0);
    dummy.updateMatrix();
    set.hairs.setMatrixAt(i, dummy.matrix);
  }

  function writeAll(set, hopFn) {
    const { seats, n } = set;
    for (let i = 0; i < n; i++) {
      setPose(set, seats[i], i, hopFn ? hopFn(seats[i]) : 0);
    }
    set.bodies.instanceMatrix.needsUpdate = true;
    set.heads.instanceMatrix.needsUpdate = true;
    set.hairs.instanceMatrix.needsUpdate = true;
  }

  const frontSet = makeSet(frontSeats, true);
  const rearSet = makeSet(rearSeats, false);
  writeAll(frontSet);
  writeAll(rearSet);

  // 当前档位下实际显示数量（前排优先）
  let shownFront = frontSet.n;
  let shownRear = rearSet.n;

  function setCount(set, count) {
    set.bodies.count = count;
    set.heads.count = count;
    set.hairs.count = count;
    const hide = count <= 0;
    set.bodies.visible = !hide;
    set.heads.visible = !hide;
    set.hairs.visible = !hide;
  }
  setCount(frontSet, shownFront);
  setCount(rearSet, shownRear);

  function setTier(tier) {
    const total = frontSet.n + rearSet.n;
    const want = Math.min(tier && tier.crowd ? tier.crowd : total, total);
    shownFront = Math.min(frontSet.n, want);
    shownRear = Math.max(0, Math.min(rearSet.n, want - frontSet.n));
    setCount(frontSet, shownFront);
    setCount(rearSet, shownRear);

    const hg = getHeadGeo(tier.headSeg || defaultSeg);
    const hrg = getHairGeo(tier.hairSeg || defaultSeg);
    for (const set of [frontSet, rearSet]) {
      if (set.heads.geometry !== hg) set.heads.geometry = hg;
      if (set.hairs.geometry !== hrg) set.hairs.geometry = hrg;
    }
  }

  // hype 动画：仅在 hype > 0.25 时以 30Hz 更新前排（不再遍历后排）
  const HYPE_MIN = 0.25;
  const STEP = 1 / 30;
  let t = 0;
  let acc = 0;
  let bouncing = false;

  function writeFrontBob(bob) {
    const { seats, n } = frontSet;
    const lim = Math.min(n, shownFront);
    for (let i = 0; i < lim; i++) {
      const s = seats[i];
      const hop = Math.max(0, Math.sin(t * 9 + s.phase)) * 0.18 * bob;
      setPose(frontSet, s, i, hop);
    }
    frontSet.bodies.instanceMatrix.needsUpdate = true;
    frontSet.heads.instanceMatrix.needsUpdate = true;
    frontSet.hairs.instanceMatrix.needsUpdate = true;
  }

  function resetFrontPose() {
    const { seats, n } = frontSet;
    const lim = Math.min(n, shownFront);
    for (let i = 0; i < lim; i++) setPose(frontSet, seats[i], i, 0);
    frontSet.bodies.instanceMatrix.needsUpdate = true;
    frontSet.heads.instanceMatrix.needsUpdate = true;
    frontSet.hairs.instanceMatrix.needsUpdate = true;
  }

  return {
    count: frontSet.n + rearSet.n,
    frontCount: frontSet.n,
    rearCount: rearSet.n,
    setTier,
    update(dt, hype) {
      const bob = Math.min(Math.max(hype, 0), 1);
      const want = bob > HYPE_MIN;
      if (!want) {
        if (bouncing) {
          bouncing = false;
          resetFrontPose();
        }
        return;
      }
      bouncing = true;
      t += dt;
      acc += dt;
      if (acc < STEP) return;
      acc = acc % STEP;
      writeFrontBob(bob);
    },
  };
}

function makeSpotTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 126);
  grad.addColorStop(0, 'rgba(255,240,210,0.9)');
  grad.addColorStop(0.5, 'rgba(255,240,210,0.35)');
  grad.addColorStop(1, 'rgba(255,240,210,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  return t;
}
