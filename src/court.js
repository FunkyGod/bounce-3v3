import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COURT } from './config.js';
import {
  createFloorTexture,
  createBannerTexture,
  createBannerStripTexture,
  createSmallBannerTexture,
  createBackboardTexture,
  createNetTexture,
  createTifoTexture,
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
  floorBaseTex.anisotropy = 8;
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorBaseTex,
    roughness: 0.33,
    metalness: 0.09,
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
  const hemi = new THREE.HemisphereLight(0x9fb8ff, 0x241a12, 0.32);
  const key = new THREE.DirectionalLight(0xfff0d8, 2.18);
  key.position.set(4, 16, 10);
  key.target.position.set(0, 0, 0);
  const fill = new THREE.DirectionalLight(0x9ec4ff, 0.24);
  fill.position.set(-10, 9, -10);
  const warm = new THREE.PointLight(0xffd49a, 9, 42, 1.8);
  warm.position.set(0, 9, 6);
  const rim = new THREE.DirectionalLight(0x63b4ff, 0.6);
  rim.position.set(-9, 7, -13);
  rim.target.position.set(0, 1.2, 2);
  scene.add(hemi, key, key.target, fill, warm, rim, rim.target);

  /* ---------------- 篮架 ---------------- */
  const hoops = {
    right: buildHoop(1),
    left: buildHoop(-1),
  };
  group.add(hoops.right.group, hoops.left.group);

  /* ---------------- 观众席 ---------------- */
  const crowd = buildStands(group, scene);

  /* ---------------- 中圈大聚光灯感（地面光斑 + 冷暖色光） ---------------- */
  const glowTex = makeSpotTexture();
  const spot = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 17),
    new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  spot.rotation.x = -Math.PI / 2;
  spot.position.set(0, 0.035, 0.4);
  group.add(spot);

  const floorColor = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 18),
    new THREE.MeshBasicMaterial({
      map: makeFloorColorTexture(),
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  floorColor.rotation.x = -Math.PI / 2;
  floorColor.position.set(0, 0.032, 1.0);
  group.add(floorColor);

  // 看台后方灯带 + 场馆光雾（单面片，0 额外光照开销）
  const backGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 18),
    new THREE.MeshBasicMaterial({
      map: makeArenaBackdropTexture(),
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  backGlow.position.set(0, 6.4, -25.55);
  group.add(backGlow);

  scene.background = new THREE.Color(BG_COLOR);
  scene.fog = new THREE.Fog(BG_COLOR, 26, 72);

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
    // 灯：高 5（hemi+key+fill+warm+rim）/ 中 4（去 warm）/ 低 3（再减 fill，保留 rim 轮廓光）
    const n = tier.lights ?? 4;
    fill.visible = n >= 3;
    warm.visible = n >= 4;
    hemi.visible = true;
    key.visible = true;
    rim.visible = true;

    if (scene.fog) {
      const f = tier.fog || [26, 72];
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
    lights: { hemi, key, fill, warm, rim },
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

  // 看台阶梯合并成 2 个网格（前 / 后区），保持视觉不变，减少 draw call
  const frontStepGeos = [];
  const upperStepGeos = [];
  for (let r = 0; r < TOTAL_ROWS; r++) {
    const z = firstZ - r * rowGap;
    const h = r * 0.43 + 0.52;
    const geo = new THREE.BoxGeometry(42, h, rowGap + 0.02);
    geo.translate(0, h / 2, z);
    (r < FRONT_ROWS ? frontStepGeos : upperStepGeos).push(geo);
  }
  for (const [geos, mat] of [
    [frontStepGeos, stepMat],
    [upperStepGeos, stepMat2],
  ]) {
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (merged) group.add(new THREE.Mesh(merged, mat));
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

  /* ---- LED 广告带：整条单贴图平面（红蓝交替 + 发光描边，减少 draw call） ---- */
  const bannerH = 1.0;
  const bannerY = 1.36;
  const bannerZ = -10.42;
  const segW = 4.9;
  const segCount = 8;
  const stripW = segCount * segW - 0.12;
  const bannerTex = createBannerStripTexture(segCount);
  const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, toneMapped: false });
  const bannerStrip = new THREE.Mesh(new THREE.PlaneGeometry(stripW, bannerH), bannerMat);
  bannerStrip.position.set(0, bannerY, bannerZ);
  group.add(bannerStrip);
  // 广告带柔光层（放大一圈、叠加混合，营造 LED 发光溢出）
  const bannerGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(stripW + 0.5, bannerH + 0.4),
    new THREE.MeshBasicMaterial({
      map: bannerTex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
  );
  bannerGlow.position.set(0, bannerY, bannerZ + 0.01);
  group.add(bannerGlow);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0a0e14, roughness: 0.8 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(segCount * segW, bannerH + 0.14, 0.12), frameMat);
  frame.position.set(0, bannerY, bannerZ - 0.08);
  group.add(frame);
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
  const nearGeos = [];
  for (const x of [-12, -4, 4, 12]) {
    const geo = new THREE.PlaneGeometry(2.6, 0.36);
    const m = new THREE.Matrix4()
      .makeRotationY(Math.PI)
      .setPosition(x, 0.26, 10.38);
    geo.applyMatrix4(m);
    nearGeos.push(geo);
  }
  const nearMerged = mergeGeometries(nearGeos, false);
  nearGeos.forEach((g) => g.dispose());
  if (nearMerged) group.add(new THREE.Mesh(nearMerged, nearBannerMat));

  // 看台应援横幅（Tifo）：主队松林 / 客队火狐，位于 LED 广告带上方
  const tifoDefs = [
    { kind: 'PNE', x: -8.2, rot: 0.014 },
    { kind: 'FOX', x: 8.2, rot: -0.014 },
  ];
  for (const t of tifoDefs) {
    const mat = new THREE.MeshBasicMaterial({ map: createTifoTexture(t.kind), toneMapped: false });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), mat);
    banner.position.set(t.x, 2.62, -10.44);
    banner.rotation.z = t.rot;
    group.add(banner);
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
    '#0e6b3a', '#12834a', '#0a4b2c', '#1b9b5a', '#0f5a37',
    '#a31c24', '#d02a32', '#7a1218', '#b8232c',
    '#ffffff', '#e9e5d8', '#f0c24a', '#2d6fc4', '#1a2432',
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

  // 观众席里的相机闪光 / 手机灯点（单个 Points，1 次 draw call）
  const flashCount = 90;
  const flashPos = new Float32Array(flashCount * 3);
  const flashCol = new Float32Array(flashCount * 3);
  const flashSeat = [];
  for (let i = 0; i < flashCount; i++) {
    const row = Math.min(TOTAL_ROWS - 1, 1 + Math.floor(Math.random() * (TOTAL_ROWS - 1)));
    const seat = {
      x: (Math.random() - 0.5) * 37,
      y: rowY(row) + 0.95 + Math.random() * 0.25,
      z: firstZ - row * rowGap + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.4,
      power: Math.random() < 0.18 ? 1 : 0.12 + Math.random() * 0.25,
    };
    flashSeat.push(seat);
    flashPos[i * 3] = seat.x;
    flashPos[i * 3 + 1] = seat.y;
    flashPos[i * 3 + 2] = seat.z;
    flashCol[i * 3] = 1;
    flashCol[i * 3 + 1] = 0.94;
    flashCol[i * 3 + 2] = 0.82;
  }
  const flashGeo = new THREE.BufferGeometry();
  flashGeo.setAttribute('position', new THREE.BufferAttribute(flashPos, 3));
  flashGeo.setAttribute('color', new THREE.BufferAttribute(flashCol, 3));
  const flashMat = new THREE.PointsMaterial({
    map: makeFlashTexture(),
    size: 0.62,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexColors: true,
    toneMapped: false,
  });
  const flashes = new THREE.Points(flashGeo, flashMat);
  flashes.frustumCulled = false;
  flashes.renderOrder = 4;
  scene.add(flashes);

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

  const stickGeo = new THREE.CapsuleGeometry(0.042, 0.36, 3, 6);
  const stickMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const stickColors = ['#12834a', '#1b9b5a', '#0e6b3a', '#ffd34d', '#ffffff', '#d02a32', '#a31c24', '#ffd34d'];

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

    let sticks = null;
    if (dynamic) {
      // 前排球迷手持应援棒（泡沫棒），1 个 InstancedMesh 一次绘制
      sticks = new THREE.InstancedMesh(stickGeo, stickMat, n);
      sticks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      sticks.frustumCulled = false;
      for (let i = 0; i < n; i++) {
        const s = seats[i];
        s.hasStick = Math.random() < 0.62;
        s.stickDir = Math.random() < 0.5 ? -1 : 1;
        s.stickPhase = s.phase + Math.random() * 1.5;
        tmpColor.set(stickColors[(Math.random() * stickColors.length) | 0]);
        sticks.setColorAt(i, tmpColor);
      }
      if (sticks.instanceColor) sticks.instanceColor.needsUpdate = true;
      scene.add(sticks);
    }

    for (let i = 0; i < n; i++) {
      const s = seats[i];
      tmpColor.set(s.shirt);
      if (!s.front) tmpColor.multiplyScalar(0.58);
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
    return { seats, n, bodies, heads, hairs, bodyGeo, sticks };
  }

  function poseSticks(set, time, hype) {
    if (!set.sticks) return;
    const { seats, n } = set;
    const lim = Math.min(n, shownFront);
    for (let i = 0; i < lim; i++) {
      const s = seats[i];
      const sc = s.scale;
      const active = s.hasStick ? 1 : 0;
      dummy.position.set(s.x + 0.24 * s.stickDir * sc, s.y + (1.02 + 0.28 * active) * sc, s.z + 0.16);
      dummy.rotation.set(0.18, 0, s.stickDir * (0.28 + Math.sin(time * 5.2 + s.stickPhase) * (0.28 + hype * 0.4)) * active);
      dummy.scale.set(active ? sc : 0.0001, active ? sc : 0.0001, active ? sc : 0.0001);
      dummy.updateMatrix();
      set.sticks.setMatrixAt(i, dummy.matrix);
    }
    set.sticks.instanceMatrix.needsUpdate = true;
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
  poseSticks(frontSet, 0, 0);

  function setCount(set, count) {
    set.bodies.count = count;
    set.heads.count = count;
    set.hairs.count = count;
    const hide = count <= 0;
    set.bodies.visible = !hide;
    set.heads.visible = !hide;
    set.hairs.visible = !hide;
    if (set.sticks) {
      set.sticks.count = count;
      set.sticks.visible = !hide;
    }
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
  let flashAcc = 0;
  let stickT = 0;
  let stickAcc = 0;

  function updateFlashes(dt, hype) {
    flashAcc += dt;
    if (flashAcc < 0.11) return;
    const step = Math.min(flashAcc, 0.4);
    flashAcc = 0;
    const boost = 0.55 + Math.min(Math.max(hype, 0), 1) * 0.55;
    const arr = flashGeo.attributes.color.array;
    for (let i = 0; i < flashCount; i++) {
      const s = flashSeat[i];
      const pulse = Math.pow(Math.max(0, Math.sin((t + s.phase) * s.speed * 3.2)), 12);
      const v = Math.max(0.04, (s.power * (0.35 + pulse * 2.2)) * boost * Math.min(1, step * 9));
      // 相机闪光偏冷白，保留少量暖色
      arr[i * 3] = Math.min(1.5, arr[i * 3] * 0.72 + v);
      arr[i * 3 + 1] = Math.min(1.45, arr[i * 3 + 1] * 0.72 + v * 0.96);
      arr[i * 3 + 2] = Math.min(1.5, arr[i * 3 + 2] * 0.72 + v * 0.9);
    }
    flashGeo.attributes.color.needsUpdate = true;
  }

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
      updateFlashes(dt, bob);
      const want = bob > HYPE_MIN;
      stickT += dt;
      stickAcc += dt;
      if (stickAcc >= 1 / 16) {
        stickAcc = 0;
        poseSticks(frontSet, stickT, bob);
      }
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


function makeFloorColorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 256);
  // 左侧冷蓝（FOX） / 右侧暖橙（PNE）的球馆色光
  const cool = g.createRadialGradient(96, 140, 4, 96, 140, 180);
  cool.addColorStop(0, 'rgba(50,130,255,0.22)');
  cool.addColorStop(0.45, 'rgba(30,80,200,0.08)');
  cool.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = cool;
  g.fillRect(0, 0, 512, 256);
  const warm = g.createRadialGradient(420, 128, 4, 420, 128, 180);
  warm.addColorStop(0, 'rgba(255,112,32,0.25)');
  warm.addColorStop(0.45, 'rgba(255,90,20,0.09)');
  warm.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = warm;
  g.fillRect(0, 0, 512, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeArenaBackdropTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 384;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 1024, 384);
  // 上沿暖色光雾
  const haze = g.createLinearGradient(0, 0, 0, 384);
  haze.addColorStop(0, 'rgba(120,165,255,0.14)');
  haze.addColorStop(0.28, 'rgba(255,170,80,0.11)');
  haze.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = haze;
  g.fillRect(0, 0, 1024, 384);
  // 顶部场馆灯：一排发光灯珠 + 光晕
  const bulbs = [70, 190, 320, 450, 574, 704, 834, 954];
  for (let i = 0; i < bulbs.length; i++) {
    const x = bulbs[i], y = 30;
    const glow = g.createRadialGradient(x, y, 2, x, y, 58);
    glow.addColorStop(0, 'rgba(255,248,225,0.95)');
    glow.addColorStop(0.18, 'rgba(255,225,165,0.55)');
    glow.addColorStop(0.5, 'rgba(255,170,80,0.18)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = glow;
    g.fillRect(x - 60, y - 60, 120, 120);
    g.fillStyle = 'rgba(255,252,240,0.98)';
    g.beginPath();
    g.arc(x, y, 6.5, 0, Math.PI * 2);
    g.fill();
    // 灯架横梁
    g.fillStyle = 'rgba(180,200,230,0.45)';
    g.fillRect(x - 20, y - 12, 40, 4);
  }
  // 两条细灯带，增加球馆纵深
  g.fillStyle = 'rgba(90,150,255,0.35)';
  g.fillRect(0, 86, 1024, 4);
  g.fillStyle = 'rgba(255,130,45,0.28)';
  g.fillRect(0, 96, 1024, 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeFlashTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 1, 32, 32, 31);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,246,220,0.8)');
  grad.addColorStop(0.6, 'rgba(255,220,160,0.22)');
  grad.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  return t;
}
