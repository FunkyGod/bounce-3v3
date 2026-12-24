import * as THREE from 'three';
import { COURT, TEAMS } from './config.js';

function canvasOf(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTexture(canvas, { srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ */
/* 球场地板（一块大画布直接画出木地板、绿漆、logo、广告围挡文字）        */
/* ------------------------------------------------------------------ */
export function createFloorTexture(size = 2048) {
  const fx = COURT.floorHalfX;
  const fz = COURT.floorHalfZ;
  const W = size;
  const H = Math.round((W * (2 * fz)) / (2 * fx));
  const [c, g] = canvasOf(W, H);
  const sx = W / (2 * fx);
  const sy = H / (2 * fz);
  const X = (x) => (x + fx) * sx;
  const Y = (z) => (z + fz) * sy;
  const s = sx; // 世界单位 → 像素

  // ---- 1. 绿色围挡底色（深翠 #0F5F3F，参考图暗场绿） ----
  const apron = g.createLinearGradient(0, 0, 0, H);
  apron.addColorStop(0, '#0b4f34');
  apron.addColorStop(0.5, '#0f5f3f');
  apron.addColorStop(1, '#0c5739');
  g.fillStyle = apron;
  g.fillRect(0, 0, W, H);

  // 围挡上的横向刷痕（克制，避免脏感）
  for (let i = 0; i < 120; i++) {
    g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},${0.012 + Math.random() * 0.016})`;
    g.fillRect(0, Math.random() * H, W, 2 + Math.random() * 5);
  }

  // ---- 2. 木地板 ----
  const x0 = X(-COURT.halfX);
  const x1 = X(COURT.halfX);
  const y0 = Y(-COURT.halfZ);
  const y1 = Y(COURT.halfZ);
  g.save();
  g.beginPath();
  g.rect(x0, y0, x1 - x0, y1 - y0);
  g.clip();

  // 暖琥珀木地板：基色 #C08A55，暗 #9A6234，亮 #D9A871
  const base = g.createLinearGradient(0, y0, 0, y1);
  base.addColorStop(0, '#b57c48');
  base.addColorStop(0.5, '#c08a55');
  base.addColorStop(1, '#b27844');
  g.fillStyle = base;
  g.fillRect(x0, y0, x1 - x0, y1 - y0);

  // 横向长条木地板（一块块拼花，明暗交替更明显）
  const plankH = 0.22 * s; // 每条木板高度（像素）
  const tint = ['#cf9a64', '#b9834e', '#c6905a', '#ad7643', '#d4a06b', '#bb8652'];
  let row = 0;
  for (let py = y0; py < y1; py += plankH, row++) {
    // 每一行的底色
    g.fillStyle = tint[(row * 3 + (row % 2)) % tint.length];
    g.fillRect(x0, py, x1 - x0, plankH + 1);
    // 偶发深色板，打破整行均匀（更接近实木拼板）
    if (row % 7 === 3) {
      g.fillStyle = 'rgba(122,75,38,0.10)';
      g.fillRect(x0, py, x1 - x0, plankH + 1);
    }
    // 木纹
    g.strokeStyle = 'rgba(88,44,16,0.16)';
    g.lineWidth = 1;
    for (let k = 0; k < 3; k++) {
      const gy = py + Math.random() * plankH;
      g.beginPath();
      g.moveTo(x0, gy);
      g.bezierCurveTo(
        x0 + (x1 - x0) * 0.3,
        gy + (Math.random() - 0.5) * 3,
        x0 + (x1 - x0) * 0.7,
        gy + (Math.random() - 0.5) * 3,
        x1,
        gy + (Math.random() - 0.5) * 2
      );
      g.stroke();
    }
    // 竖向接缝（错缝拼）
    let px = x0 - Math.random() * 2.2 * s - (row % 2) * 1.0 * s;
    while (px < x1) {
      const pw = (1.6 + Math.random() * 1.2) * s;
      g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,230,200' : '122,75,38'},${0.04 + Math.random() * 0.06})`;
      g.fillRect(px, py + 1, pw, plankH - 1);
      g.strokeStyle = 'rgba(122,75,38,0.55)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(px, py + plankH);
      g.stroke();
      px += pw;
    }
    // 行间缝（#7A4B26 约加深 1.4×）
    g.strokeStyle = 'rgba(122,75,38,0.50)';
    g.lineWidth = 1.7;
    g.beginPath();
    g.moveTo(x0, py);
    g.lineTo(x1, py);
    g.stroke();
  }

  // 木地板底光（克制的中部提亮）
  const sheen = g.createRadialGradient(X(0), Y(0), 10, X(0), Y(0), 14 * s);
  sheen.addColorStop(0, 'rgba(255,236,205,0.07)');
  sheen.addColorStop(0.6, 'rgba(255,236,205,0.02)');
  sheen.addColorStop(1, 'rgba(255,236,205,0)');
  g.fillStyle = sheen;
  g.fillRect(x0, y0, x1 - x0, y1 - y0);

  // ---- 3. 绿色油漆区 + 中圈（#1E7A4A 深翠） ----
  const greenFill = '#1e7a4a';
  const dirs = [1, -1];
  for (const d of dirs) {
    // 罚球区
    const kx0 = d > 0 ? 14 - COURT.keyLength : -14;
    const kx1 = d > 0 ? 14 : -14 + COURT.keyLength;
    g.fillStyle = greenFill;
    g.fillRect(X(kx0), Y(-COURT.keyHalfW), X(kx1) - X(kx0), Y(COURT.keyHalfW) - Y(-COURT.keyHalfW));
    // 罚球区内的地板反光
    g.fillStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i < 12; i++) {
      g.fillRect(X(kx0), Y(-COURT.keyHalfW) + i * 14, X(kx1) - X(kx0), 4);
    }
  }
  // 中圈绿底
  g.fillStyle = '#17673e';
  g.beginPath();
  g.arc(X(0), Y(0), COURT.centerCircleR * s, 0, Math.PI * 2);
  g.fill();

  // ---- 4. 白线 ----
  g.strokeStyle = 'rgba(255,255,255,0.92)';
  g.lineCap = 'butt';
  g.lineJoin = 'round';
  const lw = 0.065 * s;
  g.lineWidth = lw;

  // 边线 & 底线
  g.strokeRect(X(-COURT.halfX), Y(-COURT.halfZ), 2 * COURT.halfX * s, 2 * COURT.halfZ * s);

  // 中线
  g.beginPath();
  g.moveTo(X(0), Y(-COURT.halfZ));
  g.lineTo(X(0), Y(COURT.halfZ));
  g.stroke();

  // 中圈线
  g.lineWidth = 0.09 * s;
  g.beginPath();
  g.arc(X(0), Y(0), COURT.centerCircleR * s, 0, Math.PI * 2);
  g.stroke();

  for (const d of dirs) {
    const hoopX = d * COURT.rimX;
    const baseX = d * COURT.halfX;

    // 罚球区边线（不含靠底线那一边）
    g.lineWidth = lw;
    const ftX = d * (COURT.halfX - COURT.keyLength);
    g.beginPath();
    g.moveTo(X(ftX), Y(-COURT.keyHalfW));
    g.lineTo(X(ftX), Y(COURT.keyHalfW));
    g.moveTo(X(ftX), Y(-COURT.keyHalfW));
    g.lineTo(X(baseX), Y(-COURT.keyHalfW));
    g.moveTo(X(ftX), Y(COURT.keyHalfW));
    g.lineTo(X(baseX), Y(COURT.keyHalfW));
    g.stroke();

    // 罚球圈：靠中场半圆实线，靠底线半圆虚线
    const ftR = COURT.freeThrowR * s;
    g.beginPath();
    if (d > 0) g.arc(X(ftX), Y(0), ftR, Math.PI / 2, (Math.PI * 3) / 2);
    else g.arc(X(ftX), Y(0), ftR, -Math.PI / 2, Math.PI / 2);
    g.stroke();
    g.save();
    g.setLineDash([14, 12]);
    g.beginPath();
    if (d > 0) g.arc(X(ftX), Y(0), ftR, -Math.PI / 2, Math.PI / 2);
    else g.arc(X(ftX), Y(0), ftR, Math.PI / 2, (Math.PI * 3) / 2);
    g.stroke();
    g.restore();

    // 三分线：两个底角直线 + 弧线
    const cornerX = d * (COURT.rimX - COURT.threeCornerX);
    const a = Math.atan2(COURT.threeCornerZ, -d * COURT.threeCornerX); // 角点相对圆心的角度
    g.beginPath();
    // 上方底角
    g.moveTo(X(baseX), Y(COURT.threeCornerZ));
    g.lineTo(X(cornerX), Y(COURT.threeCornerZ));
    // 弧线：从 +z 角点绕过中场侧到 -z 角点
    if (d > 0) {
      const startA = Math.atan2(COURT.threeCornerZ, cornerX - hoopX);
      const endA = Math.atan2(-COURT.threeCornerZ, cornerX - hoopX);
      g.arc(X(hoopX), Y(0), COURT.threeRadius * s, startA, endA, true);
    } else {
      const startA = Math.atan2(COURT.threeCornerZ, cornerX - hoopX);
      const endA = Math.atan2(-COURT.threeCornerZ, cornerX - hoopX);
      g.arc(X(hoopX), Y(0), COURT.threeRadius * s, startA, endA, false);
    }
    g.lineTo(X(baseX), Y(-COURT.threeCornerZ));
    g.stroke();
    void a;

    // 合理冲撞区弧线
    g.beginPath();
    g.arc(
      X(hoopX),
      Y(0),
      1.25 * s,
      d > 0 ? Math.PI / 2 : -Math.PI / 2,
      d > 0 ? (Math.PI * 3) / 2 : Math.PI / 2
    );
    g.stroke();

    // 罚球区两侧的抢位刻度
    for (let i = 0; i < 4; i++) {
      const tx = d * (COURT.halfX - 1.2 - i * 1.05);
      for (const sgn of [-1, 1]) {
        g.beginPath();
        g.moveTo(X(tx), Y(sgn * COURT.keyHalfW));
        g.lineTo(X(tx), Y(sgn * (COURT.keyHalfW + 0.32)));
        g.stroke();
      }
    }

    // 三分线脚点小短线（沿底线）
    g.beginPath();
    g.moveTo(X(cornerX), Y(COURT.threeCornerZ));
    g.lineTo(X(cornerX), Y(COURT.halfZ));
    g.moveTo(X(cornerX), Y(-COURT.threeCornerZ));
    g.lineTo(X(cornerX), Y(-COURT.halfZ));
    g.stroke();

    // 篮板后方的底线小标记
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.fillRect(X(d * COURT.rimX) - 3, Y(0) - 3, 6, 6);
  }

  // ---- 4b. 斜向柔和高光带（2~3 条，模拟抛光地板反光）----
  g.save();
  g.translate(X(0), Y(0));
  g.rotate(-0.3);
  const bands = [
    { o: -4.6 * s, w: 2.6 * s, a: 0.15 },
    { o: 0.4 * s, w: 3.4 * s, a: 0.11 },
    { o: 4.2 * s, w: 2.2 * s, a: 0.13 },
  ];
  for (const b of bands) {
    const grd = g.createLinearGradient(0, b.o - b.w / 2, 0, b.o + b.w / 2);
    grd.addColorStop(0, 'rgba(255,255,255,0)');
    grd.addColorStop(0.5, `rgba(255,246,226,${b.a})`);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(-34 * s, b.o - b.w / 2, 68 * s, b.w);
  }
  g.restore();

  g.restore(); // 结束木地板裁剪

  // ---- 5. 中圈 logo ----
  g.save();
  const cx = X(0);
  const cy = Y(0);
  // 深色底 + 白色双环
  g.fillStyle = '#0c5236';
  g.beginPath();
  g.arc(cx, cy, 2.42 * s, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#f4f6f1';
  g.lineWidth = 0.1 * s;
  g.beginPath();
  g.arc(cx, cy, 2.42 * s, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 0.045 * s;
  g.beginPath();
  g.arc(cx, cy, 2.18 * s, 0, Math.PI * 2);
  g.stroke();

  // 原创松树徽记（白色几何层叠松树）
  g.fillStyle = '#f4f6f1';
  const treeTiers = [
    [[0, -1.32], [-0.52, -0.38], [0.52, -0.38]],
    [[0, -0.82], [-0.78, 0.12], [0.78, 0.12]],
    [[0, -0.28], [-1.02, 0.68], [1.02, 0.68]],
  ];
  for (const pts of treeTiers) {
    g.beginPath();
    g.moveTo(cx + pts[0][0] * s, cy + pts[0][1] * s);
    g.lineTo(cx + pts[1][0] * s, cy + pts[1][1] * s);
    g.lineTo(cx + pts[2][0] * s, cy + pts[2][1] * s);
    g.closePath();
    g.fill();
  }
  // 树干
  roundRectPath(g, cx - 0.16 * s, cy + 0.66 * s, 0.32 * s, 0.52 * s, 0.05 * s);
  g.fill();

  // 环形文字 NORTHBAY PINES
  drawArcText(g, 'NORTHBAY PINES', cx, cy, 1.86 * s, -Math.PI / 2, 0.3, {
    font: `900 ${0.40 * s}px "Arial Black", "PingFang SC", sans-serif`,
    fill: '#f4f6f1',
    stretch: 1.15,
  });
  g.restore();

  // ---- 6. 围挡广告字 ----
  g.save();
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  // 近侧两个半场：每个半场一句完整的 'NORTHBAY PINES'，居中、小字不抢眼
  for (const d of [-1, 1]) {
    g.save();
    g.translate(X(d * 8.1), Y((COURT.halfZ + fz) / 2 + 0.02));
    g.font = `900 ${0.72 * s}px "Arial Black", "Helvetica Neue", sans-serif`;
    g.fillStyle = 'rgba(244,246,241,0.88)';
    g.fillText('NORTHBAY PINES', 0, 0);
    g.restore();
  }
  // 底线外两侧竖排字
  for (const d of [-1, 1]) {
    g.save();
    g.translate(X(d * (COURT.halfX + (fx - COURT.halfX) / 2)), Y(0));
    g.rotate(-Math.PI / 2);
    g.font = `900 ${0.7 * s}px "Arial Black", "Helvetica Neue", sans-serif`;
    g.fillStyle = 'rgba(244,246,241,0.84)';
    g.fillText('BOUNCE ARENA', 0, 0);
    g.restore();
  }
  // 四角小字 BOUNCE
  for (const dx of [-1, 1]) {
    for (const dz of [-1, 1]) {
      g.save();
      g.translate(X(dx * 15.55), Y(dz * COURT.halfZ - dz * 0.8));
      g.font = `italic 900 ${0.46 * s}px "Arial Black", sans-serif`;
      g.fillStyle = 'rgba(244,246,241,0.5)';
      g.fillText('BOUNCE', 0, 0);
      g.restore();
    }
  }
  g.restore();

  // ---- 7. 轻微暗角（克制，避免把暖木压脏） ----
  const vig = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.16)');
  g.fillStyle = vig;
  g.fillRect(0, 0, W, H);

  return toTexture(c, { aniso: 16 });
}

function drawArcText(g, text, cx, cy, radius, centerAngle, spacing, { font, fill, stretch = 1 }) {
  g.save();
  g.font = font;
  g.fillStyle = fill;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const widths = [...text].map((ch) => g.measureText(ch).width * stretch);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * 0; // 字距单独估算
  const charArc = widths.map((w) => w / radius);
  const gaps = text.length > 1 ? spacing / text.length : 0; // 每字额外间隔（非常小）
  const totalArc = charArc.reduce((a, b) => a + b, 0) + gaps * (text.length - 1);
  let ang = centerAngle - totalArc / 2;
  for (let i = 0; i < text.length; i++) {
    const w = charArc[i];
    const mid = ang + w / 2;
    g.save();
    g.translate(cx + Math.cos(mid) * radius, cy + Math.sin(mid) * radius);
    g.rotate(mid + Math.PI / 2);
    g.scale(stretch, 1);
    g.fillText(text[i], 0, 0);
    g.restore();
    ang += w + gaps;
  }
  g.restore();
}

/* ------------------------------------------------------------------ */
/* 场边 LED 广告牌                                                      */
/* 画布 1024×208（≈4.92:1），对应 4.82×1.0 的板面；                        */
/* variant = 'red'（#C8342C）| 'blue'（#2B6CD4），可由调用方交替挂载       */
/* ------------------------------------------------------------------ */
const LED_W = 1024;
const LED_H = 208;

export function createBannerTexture(label = 'BOUNCE', variant = 'red') {
  const [c, g] = canvasOf(LED_W, LED_H);
  const blue = variant === 'blue';
  const main = blue ? '#2b6cd4' : '#c8342c';
  const top = blue ? '#3d84ee' : '#db3d36';
  const bot = blue ? '#1c4da4' : '#9a2024';
  const grad = g.createLinearGradient(0, 0, 0, LED_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.5, main);
  grad.addColorStop(1, bot);
  g.fillStyle = grad;
  g.fillRect(0, 0, LED_W, LED_H);

  // LED 点阵质感
  g.fillStyle = 'rgba(0,0,0,0.13)';
  for (let x = 0; x < LED_W; x += 8) g.fillRect(x, 0, 2, LED_H);
  for (let y = 0; y < LED_H; y += 8) g.fillRect(0, y, LED_W, 2);

  // 上下灯箱边条（上亮下暗，自带发光感）
  g.fillStyle = 'rgba(255,255,255,0.28)';
  g.fillRect(0, 0, LED_W, 8);
  g.fillStyle = 'rgba(0,0,0,0.22)';
  g.fillRect(0, LED_H - 12, LED_W, 12);

  // 主标：居中白色粗斜体
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 900 116px "Arial Black", "Helvetica Neue", sans-serif';
  g.lineJoin = 'round';
  g.strokeStyle = blue ? '#0e2a66' : '#5c0f13';
  g.lineWidth = 14;
  const midY = LED_H / 2 + 2;
  g.strokeText(label, LED_W / 2, midY);
  g.fillStyle = '#ffffff';
  g.fillText(label, LED_W / 2, midY);

  // 左侧橙色篮球标 + 右侧 '3V3' 小徽标（按实测字宽定位，不叠字）
  const tw = g.measureText(label).width;
  const sideGap = 58;
  const bx = LED_W / 2 - tw / 2 - sideGap - 28;
  const rx = LED_W / 2 + tw / 2 + sideGap + 28;
  if (bx > 52) {
    g.fillStyle = '#ff9a2e';
    g.beginPath();
    g.arc(bx, LED_H / 2, 28, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#7a3a08';
    g.lineWidth = 4;
    g.beginPath();
    g.arc(bx, LED_H / 2, 28, 0, Math.PI * 2);
    g.stroke();
    // 篮球缝线：十字直径 + 左右两条向内的弧线
    g.beginPath();
    g.moveTo(bx - 24, LED_H / 2);
    g.lineTo(bx + 24, LED_H / 2);
    g.moveTo(bx, LED_H / 2 - 28);
    g.lineTo(bx, LED_H / 2 + 28);
    g.stroke();
    g.beginPath();
    g.arc(bx - 34, LED_H / 2, 34, -0.78, 0.78);
    g.stroke();
    g.beginPath();
    g.arc(bx + 34, LED_H / 2, 34, Math.PI - 0.78, Math.PI + 0.78);
    g.stroke();
  }
  if (rx + 44 < LED_W) {
    g.fillStyle = 'rgba(255,255,255,0.95)';
    g.font = 'italic 900 50px "Arial Black", "Helvetica Neue", sans-serif';
    g.fillText('3V3', rx, LED_H / 2 + 2);
  }
  return toTexture(c, { aniso: 8 });
}

/** 返回 [红, 蓝] 两张交替贴图，供 LED 段隔段挂载 */
export function createBannerPair(label = 'BOUNCE') {
  return [createBannerTexture(label, 'red'), createBannerTexture(label, 'blue')];
}


/** 整条 LED 广告带（单平面贴图，替代 8 块独立 Plane，减少 draw call 并可做整体发光） */
export function createBannerStripTexture(count = 8) {
  const W = 2048;
  const H = 64;
  const [c, g] = canvasOf(W, H);
  const segW = W / count;
  for (let i = 0; i < count; i++) {
    const blue = i % 2 === 1;
    const x = i * segW;
    const top = blue ? '#4b94ff' : '#ef4b42';
    const main = blue ? '#2364d6' : '#c62d2a';
    const bot = blue ? '#123989' : '#7e1418';
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, top);
    grad.addColorStop(0.45, main);
    grad.addColorStop(1, bot);
    g.fillStyle = grad;
    g.fillRect(x, 0, segW, H);
    // 高光斜带
    g.fillStyle = 'rgba(255,255,255,0.10)';
    g.beginPath();
    g.moveTo(x + segW * 0.08, 0);
    g.lineTo(x + segW * 0.26, 0);
    g.lineTo(x + segW * 0.16, H);
    g.lineTo(x - 2, H);
    g.closePath();
    g.fill();
    // LED 点阵
    g.fillStyle = 'rgba(0,0,0,0.13)';
    for (let px = x; px < x + segW; px += 4) g.fillRect(px, 0, 1, H);
    for (let py = 0; py < H; py += 4) g.fillRect(x, py, segW, 1);
    // 边框灯条
    g.fillStyle = 'rgba(255,255,255,0.38)';
    g.fillRect(x, 0, segW, 3);
    g.fillStyle = 'rgba(0,0,0,0.28)';
    g.fillRect(x, H - 4, segW, 4);
    g.fillStyle = 'rgba(0,0,0,0.42)';
    g.fillRect(x, 0, 2, H);
    // 篮球图标
    const cx = x + 27;
    const cy = H / 2;
    g.fillStyle = '#ff9a2e';
    g.beginPath();
    g.arc(cx, cy, 11, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#7a3306';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(cx, cy, 11, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(cx - 9, cy);
    g.lineTo(cx + 9, cy);
    g.moveTo(cx, cy - 11);
    g.lineTo(cx, cy + 11);
    g.stroke();
    // 主标
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'italic 900 30px "Arial Black", "Helvetica Neue", sans-serif';
    g.lineJoin = 'round';
    g.strokeStyle = blue ? '#0b275f' : '#5c0c10';
    g.lineWidth = 4;
    const tx = x + segW * 0.54;
    g.strokeText('BOUNCE', tx, cy + 1);
    g.fillStyle = '#ffffff';
    g.fillText('BOUNCE', tx, cy + 1);
    g.font = 'italic 900 14px "Arial Black", "Helvetica Neue", sans-serif';
    g.fillStyle = blue ? '#ffe37a' : '#ffe9a6';
    g.fillText('3V3', x + segW - 19, cy + 8);
  }
  // 顶部整体柔光
  const shine = g.createLinearGradient(0, 0, 0, H * 0.5);
  shine.addColorStop(0, 'rgba(255,255,255,0.20)');
  shine.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = shine;
  g.fillRect(0, 0, W, H * 0.5);
  return toTexture(c, { aniso: 8 });
}

/* 近侧围挡小横幅：768×106（≈7.25:1），对应 2.6×0.36 的板面 */
export function createSmallBannerTexture(text = 'BOUNCE · 3V3') {
  const W = 768;
  const H = 106;
  const [c, g] = canvasOf(W, H);
  g.fillStyle = '#0d2a55';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#f2701c';
  g.fillRect(0, 0, W, 7);
  g.fillRect(0, H - 7, W, 7);
  g.fillStyle = 'rgba(255,255,255,0.10)';
  g.fillRect(0, 7, W, 18);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#f4f7fb';
  // 自动缩字，保证不超出画布
  let size = 62;
  do {
    g.font = `italic 900 ${size}px "Arial Black", "Helvetica Neue", sans-serif`;
    size -= 2;
  } while (g.measureText(text).width > W - 64 && size > 24);
  g.fillText(text, W / 2, H / 2 + 2);
  return toTexture(c);
}

/* ------------------------------------------------------------------ */
/* 篮板（透明底 + 白色框线 + 内框）                                      */
/* ------------------------------------------------------------------ */
export function createBackboardTexture() {
  const [c, g] = canvasOf(512, 320);
  g.clearRect(0, 0, 512, 320);
  g.strokeStyle = 'rgba(255,255,255,0.98)';
  g.lineWidth = 16;
  g.strokeRect(10, 10, 492, 300);
  // 内框（瞄准方框）
  g.lineWidth = 12;
  g.strokeRect(512 / 2 - 82, 320 - 24 - 128, 164, 128);
  // 四角小装饰
  g.strokeStyle = 'rgba(255,255,255,0.5)';
  g.lineWidth = 5;
  g.strokeRect(30, 30, 452, 260);
  return toTexture(c, { aniso: 8 });
}

/* ------------------------------------------------------------------ */
/* 篮网（透明底交叉网线，贴在圆筒上）                                    */
/* ------------------------------------------------------------------ */
export function createNetTexture() {
  const [c, g] = canvasOf(256, 256);
  g.clearRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(255,255,255,0.95)';
  g.lineWidth = 4.5;
  const step = 42;
  for (let i = -6; i < 13; i++) {
    g.beginPath();
    g.moveTo(i * step, 0);
    g.lineTo(i * step + 256, 256);
    g.stroke();
    g.beginPath();
    g.moveTo(i * step, 0);
    g.lineTo(i * step - 256, 256);
    g.stroke();
  }
  // 上沿加粗绳圈
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(0, 4);
  g.lineTo(256, 4);
  g.stroke();
  return toTexture(c, { aniso: 4 });
}

/* ------------------------------------------------------------------ */
/* 号码 / P1 标牌 / 软阴影                                              */
/* ------------------------------------------------------------------ */
export function createNumberTexture(number, color = '#ffffff', outline = '#062b17') {
  const [c, g] = canvasOf(256, 256);
  g.clearRect(0, 0, 256, 256);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 900 132px "Arial Black", "Helvetica Neue", sans-serif';
  g.lineJoin = 'round';
  g.strokeStyle = outline;
  g.lineWidth = 16;
  g.strokeText(String(number), 128, 138);
  g.fillStyle = color;
  g.fillText(String(number), 128, 138);
  return toTexture(c);
}

function roundRectPath(g, x, y, w, h, r) {
  const rr = Math.min(Math.abs(r), w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.arcTo(x + w, y, x + w, y + rr, rr);
  g.lineTo(x + w, y + h - rr);
  g.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  g.lineTo(x + rr, y + h);
  g.arcTo(x, y + h, x, y + h - rr, rr);
  g.lineTo(x, y + rr);
  g.arcTo(x, y, x + rr, y, rr);
  g.closePath();
}

export function createP1Texture() {
  const [c, g] = canvasOf(256, 160);
  g.clearRect(0, 0, 256, 160);
  // 圆角蓝色标签
  const x = 28;
  const y = 10;
  const w = 200;
  const h = 104;
  const r = 22;
  roundRectPath(g, x, y, w, h, r);
  g.fillStyle = '#2f8cff';
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = '#ffffff';
  g.stroke();
  // 下方小三角
  g.beginPath();
  g.moveTo(112, 112);
  g.lineTo(144, 112);
  g.lineTo(128, 148);
  g.closePath();
  g.fillStyle = '#2f8cff';
  g.fill();
  g.lineWidth = 6;
  g.strokeStyle = '#ffffff';
  g.stroke();
  g.font = 'italic 900 74px "Arial Black", "Helvetica Neue", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#ffffff';
  g.fillText('P1', 128, 66);
  return toTexture(c);
}

export function createShadowTexture() {
  const [c, g] = canvasOf(128, 128);
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0,0,0,0.62)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.35)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return toTexture(c, { srgb: false, aniso: 2 });
}

export function createGlowTexture(colorA = 'rgba(255,255,255,1)', colorB = 'rgba(255,255,255,0)') {
  const [c, g] = canvasOf(128, 128);
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, colorA);
  grad.addColorStop(0.4, colorA.replace(/[\d.]+\)$/, '0.55)'));
  grad.addColorStop(1, colorB);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return toTexture(c, { srgb: false, aniso: 2 });
}


/* 看台应援横幅（Tifo）：原创 PNE 松林 / FOX 火狐主题 */
export function createTifoTexture(kind = 'PNE') {
  const [c, g] = canvasOf(1024, 256);
  const pne = kind === 'PNE';
  const bg = g.createLinearGradient(0, 0, 1024, 256);
  if (pne) {
    bg.addColorStop(0, '#0a5c36');
    bg.addColorStop(0.5, '#0f7f49');
    bg.addColorStop(1, '#083f25');
  } else {
    bg.addColorStop(0, '#8f1219');
    bg.addColorStop(0.5, '#c9202b');
    bg.addColorStop(1, '#650c12');
  }
  g.fillStyle = bg;
  g.fillRect(0, 0, 1024, 256);

  // 斜纹底纹
  g.save();
  g.globalAlpha = 0.14;
  g.fillStyle = '#ffffff';
  for (let i = -256; i < 1100; i += 96) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 38, 0);
    g.lineTo(i + 38 - 120, 256);
    g.lineTo(i - 120, 256);
    g.closePath();
    g.fill();
  }
  g.restore();

  // 布面褶皱明暗
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 200;
    const fold = g.createLinearGradient(x - 34, 0, x + 34, 0);
    fold.addColorStop(0, 'rgba(0,0,0,0)');
    fold.addColorStop(0.45, 'rgba(0,0,0,0.2)');
    fold.addColorStop(0.55, 'rgba(255,255,255,0.12)');
    fold.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = fold;
    g.fillRect(x - 34, 0, 68, 256);
  }

  // 边框
  const accent = pne ? '#ffd34d' : '#ffd34d';
  g.strokeStyle = accent;
  g.lineWidth = 10;
  g.strokeRect(10, 10, 1004, 236);
  g.strokeStyle = 'rgba(255,255,255,0.55)';
  g.lineWidth = 2;
  g.strokeRect(24, 24, 976, 208);

  // 左侧图标：松树 / 火狐盾形闪电
  g.save();
  g.translate(112, 128);
  if (pne) {
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(0, -76);
    g.lineTo(40, -18);
    g.lineTo(20, -18);
    g.lineTo(54, 34);
    g.lineTo(24, 34);
    g.lineTo(64, 76);
    g.lineTo(-64, 76);
    g.lineTo(-24, 34);
    g.lineTo(-54, 34);
    g.lineTo(-20, -18);
    g.lineTo(-40, -18);
    g.closePath();
    g.fill();
    g.fillStyle = '#0a4b2c';
    g.fillRect(-10, 74, 20, 22);
  } else {
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(0, -74);
    g.lineTo(62, -52);
    g.lineTo(62, 8);
    g.quadraticCurveTo(62, 58, 0, 82);
    g.quadraticCurveTo(-62, 58, -62, 8);
    g.lineTo(-62, -52);
    g.closePath();
    g.fill();
    g.strokeStyle = '#a81822';
    g.lineWidth = 8;
    g.lineJoin = 'miter';
    g.beginPath();
    g.moveTo(-30, -42);
    g.lineTo(-10, -8);
    g.lineTo(0, -22);
    g.lineTo(10, -8);
    g.lineTo(30, -42);
    g.lineTo(26, 14);
    g.lineTo(0, 50);
    g.lineTo(-26, 14);
    g.closePath();
    g.stroke();
    g.fillStyle = '#ffd34d';
    g.beginPath();
    g.moveTo(4, 6);
    g.lineTo(-14, 32);
    g.lineTo(-1, 32);
    g.lineTo(-6, 58);
    g.lineTo(16, 26);
    g.lineTo(3, 26);
    g.closePath();
    g.fill();
  }
  g.restore();

  // 主题文字
  g.save();
  g.translate(608, 132);
  g.transform(1, 0, -0.1, 1, 0, 0);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'italic 900 104px "Arial Black", "PingFang SC", sans-serif';
  g.lineJoin = 'round';
  g.strokeStyle = pne ? '#063a22' : '#4a0c0c';
  g.lineWidth = 16;
  const label = pne ? 'PINES' : 'FOXES';
  g.strokeText(label, 0, -34);
  g.fillStyle = '#ffffff';
  g.fillText(label, 0, -34);
  g.font = 'italic 900 46px "Arial Black", "PingFang SC", sans-serif';
  g.strokeStyle = pne ? '#063a22' : '#4a0c0c';
  g.lineWidth = 8;
  g.strokeText(pne ? 'NATION' : 'DEN', 0, 48);
  g.fillStyle = accent;
  g.fillText(pne ? 'NATION' : 'DEN', 0, 48);
  g.restore();

  // 顶部高光 + 底部压暗
  const sheen = g.createLinearGradient(0, 0, 0, 256);
  sheen.addColorStop(0, 'rgba(255,255,255,0.16)');
  sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.26)');
  g.fillStyle = sheen;
  g.fillRect(0, 0, 1024, 256);
  return toTexture(c, { aniso: 8 });
}

/* 用于 DOM 的队徽 SVG（返回字符串）：原创 PNE 松树徽 / FOX 火狐折线盾 */
export function shieldSvg(team) {
  if (team === 'HOU') {
    return `<svg viewBox="0 0 48 52" aria-hidden="true">
      <path d="M24 2 L45 8 V26 C45 38 34 46 24 50 C14 46 3 38 3 26 V8 Z" fill="#c9202b" stroke="#ffffff" stroke-width="3"/>
      <path d="M24 8 L39 12.5 V26 C39 34.5 31.5 40.5 24 44 C16.5 40.5 9 34.5 9 26 V12.5 Z" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.65"/>
      <g fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linejoin="miter" stroke-linecap="square">
        <path d="M13 15 L19 24 L24 19 L29 24 L35 15 L34 31 L24 41 L14 31 Z"/>
        <path d="M19 24 L24 29 L29 24"/>
        <path d="M24 29 L24 41"/>
        <path d="M16 33 L24 37 L32 33" stroke="#ffd34d" stroke-width="1.8"/>
      </g>
      <path d="M18 27 L21 28 L18.5 29.5 Z" fill="#ffd34d"/>
      <path d="M30 27 L27 28 L29.5 29.5 Z" fill="#ffd34d"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 52 52" aria-hidden="true">
    <circle cx="26" cy="26" r="24" fill="#0c7a45" stroke="#ffffff" stroke-width="3.5"/>
    <circle cx="26" cy="26" r="18.5" fill="none" stroke="#ffd34d" stroke-width="2"/>
    <path d="M26 10 L33 21 L29.5 21 L35.5 30 L31 30 L37 39 L15 39 L21 30 L16.5 30 L22.5 21 L19 21 Z" fill="#ffffff"/>
    <rect x="23.5" y="38" width="5" height="6" rx="1" fill="#ffffff"/>
  </svg>`;
}

export { TEAMS };
