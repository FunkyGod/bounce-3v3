#!/usr/bin/env node
/**
 * BOUNCE 3v3 —— 自动化 smoke / P0 验收脚本（只读产品源码，仅访问 window.__game 做快进与状态注入）
 *
 * 用法：
 *   node tools/smoke.mjs                         # 构建 dist → 独立端口 vite preview → 全量 smoke
 *   node tools/smoke.mjs --tag baseline          # 同上，额外保存 .smoke/result-<tag>.json
 *   node tools/smoke.mjs --url http://127.0.0.1:5173/   # 复用已有服务（跳过 build/preview）
 *   node tools/smoke.mjs --only views,layout     # 只跑部分套件：views|layout|keyboard|pause|touch|rules
 *   node tools/smoke.mjs --skip-build            # 复用现有 dist，不重新 build
 *   node tools/smoke.mjs --port 4180             # 指定 preview 端口（默认自动空闲端口）
 *   node tools/smoke.mjs --out .smoke --chrome /path/to/chrome
 *
 * 输出：
 *   .smoke/result.json（最近一次）、.smoke/result-<tag>.json、.smoke/shots/*.png、.smoke/build.log
 * 退出码：
 *   0 全部通过；1 存在 FAIL 或 SKIP；2 构建/服务/浏览器等环境失败（setup-failed）
 *
 * 设计说明：
 *   - 每个用例独立 try/catch，失败不会中断后续用例；缺失的新功能接口记为 SKIP 并给出原因。
 *   - 依赖的 __game 字段在读取前尽量做存在性探测；详细依赖见文件末尾「接口约定」。
 */
import { chromium } from 'playwright-core';
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const ROOT = resolve(dirname(__filename), '..');
const DEFAULT_OUT = join(ROOT, '.smoke');
const ALL_SUITES = ['views', 'layout', 'keyboard', 'pause', 'touch', 'rules'];

/* ========================================================================== */
/* CLI                                                                        */
/* ========================================================================== */
function parseArgs(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--help' || t === '-h') a.help = true;
    else if (t === '--skip-build') a.skipBuild = true;
    else if (t === '--verbose') a.verbose = true;
    else if (t.startsWith('--')) {
      const k = t.slice(2);
      const v = argv[i + 1];
      if (v === undefined || v.startsWith('--')) { a[k] = true; }
      else { a[k] = v; i++; }
    } else a._.push(t);
  }
  return a;
}
const args = parseArgs(process.argv.slice(2));
if (args.help) {
  const src = readFileSync(__filename, 'utf8');
  const m = src.match(/\/\*\*[\s\S]*?\*\//);
  console.log(m ? m[0].replace(/^\/\*\*|\*\/$/g, '').replace(/^ \* ?/gm, '') : 'see tools/smoke.mjs');
  process.exit(0);
}

const OUT_DIR = resolve(ROOT, args.out || DEFAULT_OUT);
const SHOT_DIR = join(OUT_DIR, 'shots');
mkdirSync(SHOT_DIR, { recursive: true });

const ONLY = args.only
  ? String(args.only).split(',').map((s) => s.trim()).filter(Boolean)
  : ALL_SUITES;
const SUITES = ALL_SUITES.filter((s) => ONLY.includes(s));

const T0 = Date.now();
const REPORT = {
  tool: 'tools/smoke.mjs',
  generatedAt: new Date().toISOString(),
  tag: args.tag || null,
  status: 'running',
  url: null,
  node: process.version,
  platform: process.platform,
  durationMs: 0,
  counts: { pass: 0, fail: 0, skip: 0, total: 0 },
  results: [],
  shots: [],
  notes: [],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const trunc = (s, n = 240) => {
  const t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1) + '…' : t;
};

/* ========================================================================== */
/* 结果记录（供 Node 与页面内 helper 共用）                                    */
/* ========================================================================== */
function addResult(suite, id, name, status, detail = '', data = undefined) {
  const r = { suite, id, name, status, detail: trunc(detail, 600) };
  if (data !== undefined) r.data = data;
  REPORT.results.push(r);
  const mark = status === 'pass' ? 'PASS' : status === 'fail' ? 'FAIL' : 'SKIP';
  console.log(`  [${mark}] ${id} — ${trunc(detail, 200)}`);
  return r;
}
async function runCheck(suite, id, name, fn) {
  const t = Date.now();
  try {
    const r = await fn();
    if (!r) return addResult(suite, id, name, 'fail', '用例未返回结果');
    if (r.skip) return addResult(suite, id, name, 'skip', r.detail || '', r.data);
    if (r.ok) return addResult(suite, id, name, 'pass', r.detail || '', r.data);
    return addResult(suite, id, name, 'fail', r.detail || '断言失败', r.data);
  } catch (e) {
    return addResult(suite, id, name, 'fail', trunc(e && e.stack ? e.stack.split('\n').slice(0, 2).join(' | ') : e));
  }
}
const ok = (detail = '', data) => ({ ok: true, detail, data });
const bad = (detail = '', data) => ({ ok: false, detail, data });
const skip = (detail = '', data) => ({ skip: true, detail, data });

/* ========================================================================== */
/* 构建 / 静态服务                                                            */
/* ========================================================================== */
function freePort() {
  return new Promise((res, rej) => {
    const srv = createServer();
    srv.once('error', rej);
    srv.listen(0, '127.0.0.1', () => {
      const p = srv.address().port;
      srv.close(() => res(p));
    });
  });
}

async function waitHttp(url, child, out, timeoutMs = 40000) {
  const t0 = Date.now();
  let lastErr = '';
  while (Date.now() - t0 < timeoutMs) {
    if (child && child.exitCode !== null) throw new Error(`preview 进程提前退出(${child.exitCode})：\n${out.join('').slice(-1200)}`);
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (r.ok) return true;
      lastErr = 'HTTP ' + r.status;
    } catch (e) { lastErr = String(e && e.message ? e.message : e); }
    await sleep(250);
  }
  throw new Error(`静态服务在 ${timeoutMs}ms 内未就绪（${url}）：${lastErr}\n${out.join('').slice(-1200)}`);
}

async function prepareServer() {
  if (args.url) {
    const url = String(args.url).replace(/\/+$/, '') + '/';
    // 用户显式指定的服务：只探测可达，不负责构建
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(3000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
    } catch (e) {
      throw Object.assign(new Error(`--url 指定的服务不可达：${url}（${e.message}）`), { setup: true });
    }
    return { url, server: null, build: { ran: false, reason: '--url' } };
  }

  const build = { ran: false, ok: null, ms: 0 };
  if (!args.skipBuild) {
    console.log('[setup] npm run build …');
    const t = Date.now();
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const res = spawnSync(npm, ['run', 'build'], { cwd: ROOT, encoding: 'utf8', timeout: 240000, env: { ...process.env, CI: '1' } });
    build.ran = true;
    build.ms = Date.now() - t;
    const log = `$ npm run build\n${res.stdout || ''}\n${res.stderr || ''}\nstatus=${res.status} signal=${res.signal || ''}`;
    writeFileSync(join(OUT_DIR, 'build.log'), log);
    if (res.status !== 0) {
      build.ok = false;
      build.error = trunc((res.stderr || res.stdout || '').slice(-1500), 1500);
      throw Object.assign(new Error(`npm run build 失败（exit=${res.status}）：\n${(res.stderr || res.stdout || '').slice(-1200)}`), { setup: true, build });
    }
    build.ok = true;
    console.log(`[setup] build ok (${(build.ms / 1000).toFixed(1)}s)`);
  } else {
    build.reason = '--skip-build';
    if (!existsSync(join(ROOT, 'dist', 'index.html'))) {
      throw Object.assign(new Error('--skip-build 需要已有 dist/index.html，请先运行 npm run build'), { setup: true, build });
    }
  }

  const port = args.port ? Number(args.port) : await freePort();
  if (!Number.isFinite(port)) throw Object.assign(new Error('无效 --port'), { setup: true, build });
  const viteBin = join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  if (!existsSync(viteBin)) throw Object.assign(new Error('未找到 node_modules/vite，请先 npm install'), { setup: true, build });
  const out = [];
  const child = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (d) => out.push(String(d)));
  child.stderr.on('data', (d) => out.push(String(d)));
  const url = `http://127.0.0.1:${port}/`;
  try {
    await waitHttp(url, child, out);
  } catch (e) {
    try { child.kill('SIGTERM'); } catch (_) {}
    throw Object.assign(e, { setup: true, build });
  }
  console.log(`[setup] preview ready: ${url}`);
  return { url, server: child, serverOut: out, build };
}

/* ========================================================================== */
/* 浏览器 / PNG 工具                                                          */
/* ========================================================================== */
function chromeCandidates() {
  const list = [];
  if (args.chrome) list.push(String(args.chrome));
  if (process.env.CHROME) list.push(process.env.CHROME);
  list.push(
    '/Users/gudaixin/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
    '/Users/gudaixin/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  );
  return [...new Set(list)];
}

async function launchBrowser() {
  const launchArgs = ['--use-gl=angle', `--use-angle=${process.platform === 'win32' ? 'swiftshader' : 'metal'}`, '--enable-webgl', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'];
  const softArgs = ['--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=swiftshader', '--autoplay-policy=no-user-gesture-required'];
  let lastErr = null;
  for (const exe of chromeCandidates()) {
    if (!exe || !existsSync(exe)) continue;
    for (const a of [launchArgs, softArgs]) {
      try {
        const browser = await chromium.launch({ executablePath: exe, headless: true, args: a });
        console.log(`[setup] browser: ${exe}`);
        return { browser, exe };
      } catch (e) { lastErr = e; }
    }
  }
  throw Object.assign(new Error(`无法启动 Chromium/Chrome（已尝试缓存版与系统 Chrome，可用 --chrome 指定）：${lastErr ? lastErr.message : '无可用可执行文件'}`), { setup: true });
}

/** 解码 Playwright 截图（8-bit RGB/RGBA 非隔行 PNG），用于“非黑”检查 */
function decodePng(buf) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 8 || !buf.subarray(0, 8).equals(sig)) throw new Error('不是 PNG');
  let pos = 8, w = 0, h = 0, bitDepth = 0, colorType = 0, interlace = 0;
  const idat = [];
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;
    if (type === 'IHDR') {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9]; interlace = data[12];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
  }
  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6) || interlace !== 0) {
    throw new Error(`不支持的 PNG 格式 bitDepth=${bitDepth} colorType=${colorType} interlace=${interlace}`);
  }
  const ch = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * ch;
  const out = Buffer.alloc(h * stride);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const base = y * (stride + 1);
    const ft = raw[base];
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? cur[x - ch] : 0;
      const b = prev[x];
      const c = x >= ch ? prev[x - ch] : 0;
      let v = raw[base + 1 + x];
      if (ft === 1) v += a;
      else if (ft === 2) v += b;
      else if (ft === 3) v += (a + b) >> 1;
      else if (ft === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 255;
    }
    prev = cur;
  }
  return { w, h, ch, data: out };
}

function analyzePng(buf) {
  const img = decodePng(buf);
  let n = 0, sum = 0, bright = 0, dark = 0;
  const buckets = new Set();
  const step = Math.max(1, Math.floor(Math.sqrt((img.w * img.h) / 45000)));
  for (let y = 0; y < img.h; y += step) {
    for (let x = 0; x < img.w; x += step) {
      const i = (y * img.w + x) * img.ch;
      const r = img.data[i], g = img.data[i + 1], b = img.data[i + 2];
      const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sum += L; n++;
      if (L >= 32) bright++;
      if (L < 4) dark++;
      buckets.add(((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4));
    }
  }
  return {
    w: img.w, h: img.h,
    meanLum: +(sum / Math.max(1, n)).toFixed(1),
    brightFrac: +(bright / Math.max(1, n)).toFixed(3),
    darkFrac: +(dark / Math.max(1, n)).toFixed(3),
    colorBuckets: buckets.size,
  };
}

async function saveAndCheckShot(page, fileName) {
  const p = join(SHOT_DIR, fileName);
  const buf = await page.screenshot({ path: p, type: 'png' });
  let stats = null, err = null;
  try { stats = analyzePng(buf); } catch (e) { err = String(e.message || e); }
  REPORT.shots.push({ file: p, stats, error: err });
  if (!stats) return { ok: false, detail: `截图已保存 ${fileName}，但像素分析失败：${err}`, file: p };
  const good = stats.meanLum >= 8 && stats.brightFrac >= 0.015 && stats.colorBuckets >= 12;
  return {
    ok: good,
    detail: `${fileName} meanLum=${stats.meanLum} bright=${stats.brightFrac} colors=${stats.colorBuckets}`,
    data: stats, file: p,
  };
}

/* ========================================================================== */
/* 页面工具                                                                   */
/* ========================================================================== */
async function installHelpers(page) {
  await page.evaluate(() => {
    const R = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), right: +b.right.toFixed(1), bottom: +b.bottom.toFixed(1) };
    };
    const vis = (e) => {
      if (!e) return false;
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.02) return false;
      const b = e.getBoundingClientRect();
      return b.width > 1 && b.height > 1;
    };
    const inter = (a, b) => {
      if (!a || !b) return 0;
      const ox = Math.min(a.right, b.right) - Math.max(a.x, b.x);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y);
      return ox > 0 && oy > 0 ? +(ox * oy).toFixed(1) : 0;
    };
    const selOf = (e) =>
      e.id ? '#' + e.id : typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : e.tagName.toLowerCase();

    // 新手提示条探测：优先稳定选择器；未约定时按文案兜底
    const HINT_SELECTORS = ['#coach-tip', '[data-coach-tip]', '.coach-tip', '#coach-tips .tip', '#coach-tips > *', '#hint-bar', '.hint-bar', '[data-hint]', '#tutorial-tip', '.tutorial-tip', '.guide-tip', '.newbie-tip', '.tip-bar', '#smoke-hint'];
    const findHints = () => {
      const out = [];
      for (const s of HINT_SELECTORS) {
        let list = [];
        try { list = Array.from(document.querySelectorAll(s)); } catch (_) { list = []; }
        for (const e of list) if (vis(e) && !out.includes(e)) out.push(e);
      }
      if (!out.length) {
        const rx = /(移动球员|篮下扣篮|绿区松手)/;
        for (const e of Array.from(document.querySelectorAll('#app *'))) {
          if (e.children.length > 3) continue;
          const t = (e.textContent || '').trim();
          if (!t || t.length > 70 || !rx.test(t) || !vis(e)) continue;
          let c = e;
          for (let i = 0; i < 3 && c.parentElement && c.parentElement.id !== 'app' && c.parentElement.id !== 'stage'; i++) {
            const pr = c.parentElement.getBoundingClientRect();
            const r = c.getBoundingClientRect();
            if (pr.width > r.width * 1.5 + 24 || pr.width > innerWidth * 0.98 || pr.height > 260) break;
            c = c.parentElement;
          }
          if (!out.includes(c)) out.push(c);
        }
      }
      return out.map((e) => ({ ...R(e), sel: selOf(e), text: (e.textContent || '').trim().slice(0, 48) }));
    };

    const UI_FOR_HINT = () => {
      const out = [];
      const add = (name, sel) => { const e = document.querySelector(sel); if (vis(e)) out.push({ name, ...R(e) }); };
      add('sound', '#btn-sound'); add('pause', '#btn-pause'); add('banner', '#banner'); add('meter', '.meter');
      add('scoreboard', '.scoreboard'); add('joystick', '#joystick'); add('shoot', '#btn-shoot'); add('pass', '#btn-pass'); add('sprint', '#btn-sprint');
      return out;
    };

    const measureLayout = () => {
      const map = { scoreboard: '.scoreboard', joystick: '#joystick', shoot: '#btn-shoot', pass: '#btn-pass', sprint: '#btn-sprint', topbar: '#topbar', sound: '#btn-sound', pause: '#btn-pause', toast: '#toast' };
      const rects = {};
      for (const k in map) rects[k] = { sel: map[k], vis: vis(document.querySelector(map[k])), ...(R(document.querySelector(map[k])) || {}) };
      const pairs = [
        ['scoreboard', 'joystick'], ['scoreboard', 'shoot'], ['scoreboard', 'pass'], ['scoreboard', 'sprint'],
        ['joystick', 'shoot'], ['joystick', 'pass'], ['joystick', 'sprint'], ['pass', 'shoot'], ['sprint', 'shoot'], ['sprint', 'pass'],
        ['topbar', 'scoreboard'], ['topbar', 'joystick'], ['topbar', 'shoot'], ['topbar', 'pass'], ['topbar', 'sprint'],
      ];
      const overlaps = [];
      for (const [a, b] of pairs) {
        if (!rects[a].vis || !rects[b].vis) continue;
        const area = inter(rects[a], rects[b]);
        if (area > 4) overlaps.push({ a, b, area });
      }
      const vp = { w: innerWidth, h: innerHeight };
      const offscreen = Object.entries(rects).filter(([, r]) => r.vis && (r.x < -0.5 || r.y < -0.5 || r.right > vp.w + 0.5 || r.bottom > vp.h + 0.5)).map(([k]) => k);
      const hits = ['#joystick', '#btn-shoot', '#btn-pass', '#btn-sprint', '#btn-sound', '#btn-pause'].map((sel) => {
        const e = document.querySelector(sel);
        if (!vis(e)) return { sel, ok: false, topEl: null, visible: false };
        const b = e.getBoundingClientRect();
        const x = b.x + b.width / 2, y = b.y + b.height / 2;
        const top = document.elementFromPoint(x, y);
        return { sel, x: +x.toFixed(1), y: +y.toFixed(1), visible: true, topEl: top ? selOf(top) : null, ok: !!(top && (top === e || e.contains(top))) };
      });
      const hints = findHints();
      const hintViolations = [];
      if (hints.length) {
        for (const h of hints) for (const u of UI_FOR_HINT()) {
          const a = inter(h, u);
          if (a > 4) hintViolations.push({ hint: h.text.slice(0, 14), hintSel: h.sel, ui: u.name, area: a });
        }
      }
      const docOverflow = document.documentElement.scrollWidth > vp.w + 1 || document.documentElement.scrollHeight > vp.h + 1;
      return { vp, rects, overlaps, offscreen, hits, hints, hintViolations, docOverflow, scroll: { x: scrollX, y: scrollY } };
    };

    window.__smoke = { R, vis, inter, selOf, findHints, UI_FOR_HINT, measureLayout };
  });
}

function makeDiag(page) {
  const diag = { pageErrors: [], consoleErrors: [], consoleWarnings: [], badResponses: [], requestFailures: [] };
  page.on('pageerror', (e) => diag.pageErrors.push(String((e && e.stack) || (e && e.message) || e).slice(0, 500)));
  page.on('console', (m) => {
    const t = m.text();
    if (m.type() === 'error') diag.consoleErrors.push(t.slice(0, 300));
    else if (m.type() === 'warning') diag.consoleWarnings.push(t.slice(0, 200));
  });
  page.on('response', (r) => { if (r.status() >= 400) diag.badResponses.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', (r) => {
    const f = r.failure();
    diag.requestFailures.push(`${r.url()}${f ? ' ' + f.errorText : ''}`.slice(0, 240));
  });
  return diag;
}
const diagSnap = (d) => ({ pe: d.pageErrors.length, ce: d.consoleErrors.length, br: d.badResponses.length, rf: d.requestFailures.length });
function diagSince(d, snap) {
  const out = [];
  for (const x of d.pageErrors.slice(snap.pe)) out.push('pageerror: ' + x);
  for (const x of d.consoleErrors.slice(snap.ce)) out.push('console: ' + x);
  for (const x of d.badResponses.slice(snap.br)) out.push('http: ' + x);
  for (const x of d.requestFailures.slice(snap.rf)) out.push('reqfail: ' + x);
  return out;
}
const diagAll = (d) => diagSince(d, { pe: 0, ce: 0, br: 0, rf: 0 });

async function withPage(browser, vp, fn) {
  const context = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    deviceScaleFactor: vp.dpr || 1,
    hasTouch: !!vp.touch,
    isMobile: !!vp.touch,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const diag = makeDiag(page);
  let cdp = null;
  try { cdp = await context.newCDPSession(page); } catch (_) {}
  const ctl = {
    context, page, diag, cdp,
    touchStart: async (pts) => cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts.map((p) => ({ x: p.x, y: p.y, id: p.id, radiusX: 4, radiusY: 4, force: 1 })) }),
    touchMove: async (pts) => cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pts.map((p) => ({ x: p.x, y: p.y, id: p.id, radiusX: 4, radiusY: 4, force: 1 })) }),
    touchEnd: async (pts) => cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pts.map((p) => ({ x: p.x, y: p.y, id: p.id, radiusX: 4, radiusY: 4, force: 1 })) }),
    center: async (sel) => {
      const b = await page.locator(sel).boundingBox();
      if (!b) throw new Error(`找不到可见元素 ${sel}`);
      return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
    },
  };
  try { return await fn(ctl); } finally { await context.close().catch(() => {}); }
}

async function openGame(page, url) {
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => window.__game && typeof window.__game.phase === 'string', null, { timeout: 20000 });
  await installHelpers(page);
  await page.waitForTimeout(250);
}

async function startByUI(page, touch) {
  const ready = await page.evaluate(() => {
    const e = document.getElementById('overlay-title');
    return !!e && !e.classList.contains('hidden');
  });
  if (!ready) throw new Error('标题浮层不可见（无法点击开始比赛）');
  if (touch) {
    try { await page.tap('#btn-start'); } catch (_) { await page.click('#btn-start'); }
  } else await page.click('#btn-start');
  await page.waitForFunction(() => window.__game && window.__game.phase === 'live', null, { timeout: 15000 });
  await page.waitForTimeout(150);
}

const STATE_FN = () => {
  const g = window.__game;
  if (!g) return null;
  const pick = (p) => (p ? {
    team: p.teamId, num: (p.number != null ? p.number : (p.roster ? p.roster.number : null)),
    x: p.pos ? +p.pos.x.toFixed(2) : null, z: p.pos ? +p.pos.z.toFixed(2) : null,
    charging: !!p.charging, charge: +(p.charge || 0).toFixed(3), state: p.state,
    speed: p.vel ? +Math.hypot(p.vel.x, p.vel.z).toFixed(2) : 0,
    stamina: p.stamina != null ? +p.stamina.toFixed(1) : null,
    hasBall: !!p.hasBall,
  } : null);
  const b = g.ball;
  return {
    phase: g.phase, paused: !!g.paused,
    clock: typeof g.clock === 'number' ? +g.clock.toFixed(2) : null,
    shotClock: typeof g.shotClock === 'number' ? +g.shotClock.toFixed(2) : null,
    quarter: g.quarter,
    scores: g.scores ? { ...g.scores } : null,
    possTeam: g.possTeam,
    stats: g.stats && g.stats.BOS ? { BOS: { ...g.stats.BOS }, HOU: { ...g.stats.HOU } } : null,
    ball: b ? { state: b.state, holder: b.holder ? { team: b.holder.teamId, num: (b.holder.number != null ? b.holder.number : (b.holder.roster ? b.holder.roster.number : null)) } : null, y: b.pos ? +b.pos.y.toFixed(2) : null, x: b.pos ? +b.pos.x.toFixed(2) : null, z: b.pos ? +b.pos.z.toFixed(2) : null } : null,
    ctrl: pick(g.ctrl), holderIsCtrl: !!(g.ball && g.ball.holder && g.ball.holder === g.ctrl), ctrlIsBallHeld: !!(g.ball && g.ball.state === 'held' && g.ball.holder === g.ctrl),
    input: g.input ? { joy: { ...g.input.joy }, touchSprint: !!g.input.touchSprint, isSprinting: typeof g.input.isSprinting === 'function' ? !!g.input.isSprinting() : null } : null,
    timeScale: typeof g.timeScale === 'number' ? g.timeScale : undefined,
    record: g.record ? { ...g.record } : null,
    overlays: ['title', 'pause', 'break', 'over'].filter((k) => { const e = document.getElementById('overlay-' + k); return !!e && !e.classList.contains('hidden'); }),
    hudVisible: !!document.getElementById('hud') && !document.getElementById('hud').classList.contains('hidden'),
    touchVisible: !!document.getElementById('touch-ui') && !document.getElementById('touch-ui').classList.contains('hidden'),
    label: (document.getElementById('shoot-label') || {}).textContent || '',
    mode: (document.getElementById('btn-shoot') || {}).dataset ? document.getElementById('btn-shoot').dataset.mode || '' : '',
    aria: document.getElementById('btn-shoot') ? document.getElementById('btn-shoot').getAttribute('aria-label') || '' : '',
    result: { title: (document.getElementById('result-title') || {}).textContent || '', kicker: (document.getElementById('result-kicker') || {}).textContent || '' },
    breakTitle: (document.getElementById('break-title') || {}).textContent || '',
    banner: { text: (document.getElementById('banner-main') || {}).textContent || '', cls: document.getElementById('banner') ? document.getElementById('banner').className : '', hidden: !!document.getElementById('banner') && document.getElementById('banner').classList.contains('hidden') },
    toast: { text: (document.getElementById('toast') || {}).textContent || '', hidden: !!document.getElementById('toast') && document.getElementById('toast').classList.contains('hidden') },
  };
};
const getState = (page) => page.evaluate(STATE_FN);
async function pollState(page, pred, timeoutMs = 5000, label = 'condition', interval = 90) {
  const t0 = Date.now();
  let last = null;
  while (Date.now() - t0 < timeoutMs) {
    last = await getState(page);
    if (last && pred(last)) return { ok: true, state: last };
    await sleep(interval);
  }
  return { ok: false, state: last };
}

/** 通过 __game.startGame 直接重置到可控的 live 局面（规则/输入用例用） */
async function resetLive(page, opts = {}) {
  const r = await page.evaluate((o) => {
    const g = window.__game;
    if (!g) return 'no-game';
    try {
      Math.random = window.__origRandom || Math.random;
      g.paused = false;
      if (typeof g.startGame === 'function') g.startGame('normal');
      else return 'no-startGame';
      if (typeof g.cancelAllCharges === 'function') g.cancelAllCharges();
      if (g.input && typeof g.input.clearEvents === 'function') g.input.clearEvents();
      const base = typeof g.clock === 'number' ? g.clock : 40;
      g.clock = o.clock != null ? o.clock : base;
      if (typeof g.timeScale === 'number') g.timeScale = 1;
      const p = g.ctrl;
      if (p && p.pos && p.vel) {
        p.pos.set(o.px != null ? o.px : -4.6, 0, o.pz != null ? o.pz : 0);
        p.vel.set(0, 0, 0);
        p.state = 'idle'; p._dunk = null; p._noPickup = 0; p.jumpY = 0; p.charging = false; p.charge = 0;
      }
      if (o.far && g.teams) {
        for (const tid of ['HOU']) for (const o2 of (g.teams[tid] || [])) {
          if (o2 && o2.pos && o2.vel) { o2.pos.set(-9, 0, (o2.index || 0) * 4 - 4); o2.vel.set(0, 0, 0); o2.state = 'idle'; o2._dunk = null; }
        }
      }
      if (g.ball && p && typeof g.ball.attach === 'function') {
        g.ball.attach(p);
        if (g.ball.pos && o.px != null) g.ball.pos.set(o.px, 1, o.pz != null ? o.pz : 0);
      }
      g.clock = o.clock != null ? o.clock : g.clock;
      return 'ok';
    } catch (e) { return 'err:' + ((e && e.message) || e); }
  }, opts || {});
  if (r !== 'ok') throw new Error(`resetLive 失败: ${r}`);
  await page.waitForFunction(() => window.__game && window.__game.phase === 'live', null, { timeout: 6000 });
  await sleep(60);
}

async function setFarOpponents(page) {
  await page.evaluate(() => {
    const g = window.__game;
    for (const tid of ['HOU']) for (const o of (g.teams[tid] || [])) {
      if (o && o.pos && o.vel) { o.pos.set(-9, 0, (o.index || 0) * 4 - 4); o.vel.set(0, 0, 0); o.state = 'idle'; o._dunk = null; }
    }
  });
}

async function skipBreak(page) {
  await page.evaluate(() => {
    const g = window.__game;
    for (const k of ['breakTimer', '_breakTimer']) if (typeof g[k] === 'number' && g[k] > 0.06) g[k] = 0.05;
    if (g.break && typeof g.break.t === 'number' && g.break.t > 0.06) g.break.t = 0.05;
  });
  await page.waitForFunction(() => window.__game.phase === 'live', null, { timeout: 15000 });
  await sleep(120);
}

async function traceStart(page) {
  await page.evaluate(() => {
    window.__trace = [];
    const loop = () => {
      const g = window.__game;
      if (g && window.__trace) {
        window.__trace.push({ t: Math.round(performance.now()), phase: g.phase, clock: typeof g.clock === 'number' ? +g.clock.toFixed(3) : null, bos: g.scores ? g.scores.BOS : null, hou: g.scores ? g.scores.HOU : null, ball: g.ball ? g.ball.state : null, q: g.quarter });
        if (window.__trace.length > 5000) window.__trace.shift();
        window.__traceRaf = requestAnimationFrame(loop);
      }
    };
    window.__traceRaf = requestAnimationFrame(loop);
  });
}
async function traceStop(page) {
  return page.evaluate(() => {
    if (window.__traceRaf) cancelAnimationFrame(window.__traceRaf);
    window.__traceRaf = null;
    const t = window.__trace || [];
    window.__trace = null;
    return t;
  });
}

/* ========================================================================== */
/* 套件 1：三视口加载 / 开局 / 控制台 / 性能 / 截图                            */
/* ========================================================================== */
const VIEWPORTS = [
  { key: 'desktop-1280x720', w: 1280, h: 720, touch: false, shot: 'desktop-1280x720.png' },
  { key: 'mobile-390x844', w: 390, h: 844, touch: true, shot: 'mobile-390x844.png' },
  { key: 'mobile-844x390', w: 844, h: 390, touch: true, shot: 'mobile-844x390.png' },
];

async function suiteViews(browser, url) {
  for (const vp of VIEWPORTS) {
    const pre = `views.${vp.key}`;
    await withPage(browser, vp, async (ctl) => {
      const { page, diag } = ctl;
      let opened = false;
      const load = await runCheck('views', `${pre}.load`, `${vp.key} 标题加载与诊断`, async () => {
        try {
          await openGame(page, url);
          opened = true;
        } catch (e) {
          return bad(`加载失败：${trunc(e.message)}${diagAll(diag).length ? '；' + trunc(diagAll(diag).join(' ; '), 200) : ''}`);
        }
        const issues = diagAll(diag);
        const st = await getState(page);
        if (!st) return bad('window.__game 未暴露');
        if (issues.length) return bad(`诊断有 ${issues.length} 项：${issues.slice(0, 3).join(' ; ')}`, { issues });
        if (st.phase !== 'menu' || !st.overlays.includes('title')) return bad(`初始 phase=${st.phase} overlays=${st.overlays.join(',')}，预期 menu+title`);
        return ok(`phase=menu title=on warnings=${diag.consoleWarnings.length}`, { warnings: diag.consoleWarnings.slice(0, 3) });
      });
      if (!opened) {
        for (const [id, name] of [
          ['webgl', 'WebGL 上下文'], ['start', '标题→开始→live'], ['hud', 'HUD / 触控层可见性'], ['clock', '时钟递减'],
          ['diag-play', '对局期无报错/404'], ['perf-calls', 'renderer calls ≤150'], ['perf-tris', 'renderer tris ≤200k'], ['shot', '截图非黑'],
        ]) addResult('views', `${pre}.${id}`, name, 'fail', '前置失败：标题加载失败');
        return;
      }

      await runCheck('views', `${pre}.webgl`, 'WebGL 上下文与画布尺寸', async () => {
        const info = await page.evaluate(() => {
          const g = window.__game, c = document.getElementById('game');
          const r = g.renderer;
          const gl = r && typeof r.getContext === 'function' ? r.getContext() : null;
          let lost = null;
          try { lost = gl && typeof gl.isContextLost === 'function' ? gl.isContextLost() : null; } catch (_) {}
          return { hasRenderer: !!r, hasCanvas: !!c, cw: c ? c.width : 0, ch: c ? c.height : 0, cssW: c ? c.clientWidth : 0, cssH: c ? c.clientHeight : 0, gl: !!gl, lost, isTouch: !!g.ui?.isTouch, bodyTouch: document.body.classList.contains('touch') };
        });
        if (!info.hasRenderer || !info.hasCanvas || !info.gl || info.lost) return bad(`WebGL 异常：${JSON.stringify(info)}`);
        if (info.cw < 50 || info.ch < 50) return bad(`画布尺寸异常：${JSON.stringify(info)}`);
        return ok(`canvas=${info.cw}x${info.ch} css=${info.cssW}x${info.cssH}`, info);
      });

      await runCheck('views', `${pre}.start`, '标题→开始→phase=live', async () => {
        await startByUI(page, vp.touch);
        const st = await getState(page);
        if (st.phase !== 'live') return bad(`phase=${st.phase}`);
        if (st.overlays.includes('title')) return bad('title 浮层未隐藏');
        if (!st.hudVisible) return bad('记分牌 HUD 不可见');
        return ok(`live, clock=${st.clock}, overlays=[${st.overlays.join(',')}]`, { state: st });
      });

      await runCheck('views', `${pre}.hud`, 'HUD 与操作按钮可见性', async () => {
        const st = await getState(page);
        if (!st.hudVisible) return bad('HUD 不可见');
        if (!st.touchVisible) return bad('开局后操作按钮/触控层不可见');
        if (vp.touch) {
          const isTouch = await page.evaluate(() => ({ ui: !!window.__game.ui?.isTouch, body: document.body.classList.contains('touch') }));
          if (!isTouch.ui || !isTouch.body) return bad(`触屏设备未启用触控模式：${JSON.stringify(isTouch)}`);
          const tipsHidden = await page.evaluate(() => Array.from(document.querySelectorAll('#touch-ui .key-tip, #touch-ui .joy-key-tip')).every((e) => getComputedStyle(e).display === 'none'));
          if (!tipsHidden) return bad('移动端不应显示键盘键位提示');
          return ok('HUD + touch-ui 可见，移动端隐藏键位提示');
        }
        const info = await page.evaluate(() => ({
          bodyTouch: document.body.classList.contains('touch'),
          tips: Array.from(document.querySelectorAll('#touch-ui .key-tip, #touch-ui .joy-key-tip')).map((e) => ({
            text: (e.textContent || '').trim(),
            visible: getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 1,
          })),
        }));
        if (info.bodyTouch) return bad('桌面视口不应启用 touch 样式');
        const need = ['WASD / 方向键', 'Shift', 'E / K', '空格 / J'];
        const missing = need.filter((t) => !info.tips.some((k) => k.visible && k.text.includes(t)));
        if (missing.length) return bad('桌面键盘键位提示缺失/不可见：' + missing.join(','), info);
        return ok('HUD + 操作按钮可见，键位=' + info.tips.map((k) => k.text).join(' | '));
      });

      await runCheck('views', `${pre}.clock`, '比赛时钟递减', async () => {
        const a = await getState(page);
        await sleep(900);
        const b = await getState(page);
        if (a.phase !== 'live' || b.phase !== 'live') return bad(`phase 变化：${a.phase}→${b.phase}`);
        if (!(b.clock < a.clock - 0.05)) return bad(`时钟未递减：${a.clock}→${b.clock}（headless 低帧率时也可能变慢）`);
        return ok(`clock ${a.clock}→${b.clock}`);
      });

      await runCheck('views', `${pre}.diag-play`, '对局期无 pageerror/console error/404', async () => {
        const issues = diagAll(diag);
        if (issues.length) return bad(`${issues.length} 项：${issues.slice(0, 4).join(' ; ')}`, { issues });
        return ok('无报错/404');
      });

      const perf = await page.evaluate(() => {
        const g = window.__game;
        const info = g.renderer?.info?.render || {};
        let quality = null;
        try {
          const q = window.__quality;
          if (q) {
            if (typeof q.getState === 'function') quality = q.getState();
            else if (q.mode || q.tierKey) quality = { mode: q.mode, tierKey: q.tierKey, fps: q.fps };
          }
          if (!quality && g.quality && typeof g.quality === 'object') quality = { mode: g.quality.mode, tierKey: g.quality.tierKey || g.quality.level, fps: g.quality.fps };
        } catch (_) {}
        const qStr = quality ? `${quality.mode || '?'}/${quality.tierKey || quality.level || '?'}${quality.fps != null ? ' fps=' + (Math.round(quality.fps * 10) / 10) : ''}` : null;
        return {
          calls: info.calls ?? null, tris: info.triangles ?? null, quality, qualityStr: qStr,
          dpr: g.renderer && typeof g.renderer.getPixelRatio === 'function' ? g.renderer.getPixelRatio() : null,
        };
      });
      addResult('views', `${pre}.perf-calls`, 'renderer draw calls ≤150', perf.calls != null && perf.calls <= 150 ? 'pass' : 'fail', `calls=${perf.calls}（门槛≤150；quality=${perf.qualityStr ?? 'n/a'} dpr=${perf.dpr ?? 'n/a'}）`, perf);
      addResult('views', `${pre}.perf-tris`, 'renderer triangles ≤200k', perf.tris != null && perf.tris <= 200000 ? 'pass' : 'fail', `tris=${perf.tris}（门槛≤200k，低档≤150k）`, perf);

      await runCheck('views', `${pre}.shot`, '截图已保存且画面非黑', async () => {
        await sleep(200);
        return saveAndCheckShot(page, vp.shot);
      });

      // 清理：避免后续用例受标题/对局状态影响（各 suite 独立 context，这里只关闭）
    });
  }
}

/* ========================================================================== */
/* 套件 2：小屏 / 触控布局重叠与提示条                                          */
/* ========================================================================== */
const LAYOUT_VPS = [
  { key: 'p320x568', w: 320, h: 568, touch: true, shot: 'small-320x568.png', hint: true },
  { key: 'l568x320', w: 568, h: 320, touch: true, shot: 'small-568x320.png', hint: true },
  { key: 'p390x844', w: 390, h: 844, touch: true, shot: null, hint: true },
  { key: 'l844x390', w: 844, h: 390, touch: true, shot: null, hint: false },
];

async function checkHintsSampled(ctl, { triggerMeter = false, waitMs = 6500, minSampleMs = 2200 } = {}) {
  const { page } = ctl;
  const t0 = Date.now();
  let firstSeen = null, maxCount = 0, violations = [], samples = 0, meterSeen = false, bannerSeen = false;
  let pressing = false, pressedAt = 0, released = false;
  let shootCenter = null;
  while (Date.now() - t0 < waitMs) {
    const snap = await page.evaluate(() => {
      const hintEls = window.__smoke.findHints();
      const ui = window.__smoke.UI_FOR_HINT();
      const violations = [];
      for (const h of hintEls) for (const u of ui) {
        const a = window.__smoke.inter(h, u);
        if (a > 4) violations.push({ hint: h.text.slice(0, 14), hintSel: h.sel, ui: u.name, area: a });
      }
      return { hints: hintEls, uiNames: ui.map((u) => u.name), violations, meterVis: ui.some((u) => u.name === 'meter'), bannerVis: ui.some((u) => u.name === 'banner') };
    });
    samples++;
    if (snap.hints.length) {
      if (firstSeen == null) firstSeen = Date.now();
      maxCount = Math.max(maxCount, snap.hints.length);
      if (snap.meterVis) meterSeen = true;
      if (snap.bannerVis) bannerSeen = true;
      for (const v of snap.violations) if (!violations.find((x) => x.hint === v.hint && x.ui === v.ui)) violations.push(v);
      if (triggerMeter && !pressing && !released) {
        try { shootCenter = await ctl.center('#btn-shoot'); } catch (_) { shootCenter = null; }
        if (shootCenter) {
          await page.mouse.move(shootCenter.x, shootCenter.y);
          await page.mouse.down();
          pressing = true; pressedAt = Date.now();
        }
      }
    }
    if (pressing && !released && Date.now() - pressedAt > 1500) {
      await page.mouse.up().catch(() => {});
      released = true;
    }
    if (firstSeen != null && Date.now() - firstSeen > minSampleMs && (!triggerMeter || released)) break;
    await sleep(110);
  }
  if (pressing && !released) await page.mouse.up().catch(() => {});
  return { detected: firstSeen != null, maxCount, violations, samples, meterSeen, bannerSeen, elapsedMs: Date.now() - t0 };
}

async function suiteLayout(browser, url) {
  for (const vp of LAYOUT_VPS) {
    const pre = `layout.${vp.key}`;
    await withPage(browser, vp, async (ctl) => {
      const { page, diag } = ctl;
      let opened = false;
      const loaded = await runCheck('layout', `${pre}.load`, `${vp.key} 加载并开局`, async () => {
        try { await openGame(page, url); await startByUI(page, true); opened = true; }
        catch (e) { return bad(`加载/开局失败：${trunc(e.message)}`); }
        await sleep(350);
        return ok('live');
      });
      if (!opened) return;

      await runCheck('layout', `${pre}.overlap`, '关键控件/记分牌无重叠、不出屏、无页面溢出', async () => {
        const m = await page.evaluate(() => window.__smoke.measureLayout());
        const problems = [];
        if (m.overlaps.length) problems.push('overlap=' + m.overlaps.map((o) => `${o.a}×${o.b}(${o.area}px²)`).join(','));
        if (m.offscreen.length) problems.push('offscreen=' + m.offscreen.join(','));
        if (m.docOverflow) problems.push(`docOverflow=${m.docOverflow} scroll=${JSON.stringify(m.scroll)}`);
        if (problems.length) return bad(problems.join(' ; '), m);
        return ok(`opens=${Object.values(m.rects).filter((r) => r.vis).length}`, { overlaps: m.overlaps, rects: m.rects });
      });

      await runCheck('layout', `${pre}.hit`, '交互控件中心可点（elementFromPoint 命中自身）', async () => {
        const m = await page.evaluate(() => window.__smoke.measureLayout());
        const badHits = m.hits.filter((h) => h.sel !== '#btn-sound' && h.sel !== '#btn-pause' && !h.ok);
        const allTouched = m.hits.filter((h) => h.sel !== '#btn-sound' && h.sel !== '#btn-pause');
        const missing = allTouched.filter((h) => !h.visible);
        if (missing.length) return bad('控件不可见：' + missing.map((h) => h.sel).join(','));
        if (badHits.length) return bad('被遮挡/命中他物：' + badHits.map((h) => `${h.sel}→${h.topEl}`).join(','));
        return ok('joystick/shoot/pass/sprint 中心均可命中', { hits: allTouched });
      });

      if (vp.shot) {
        await runCheck('layout', `${pre}.shot`, '小屏截图非黑', async () => saveAndCheckShot(page, vp.shot));
      }

      if (vp.hint) {
        // 提示条探测 + 与关键 UI 的重叠采样（期间会按住投篮键以触发蓄力条）
        const hintRes = await checkHintsSampled(ctl, { triggerMeter: vp.key !== 'l844x390', waitMs: 6500, minSampleMs: 2400 });
        addResult('layout', `${pre}.hint`, '新手提示条：存在且同时最多 1 条', hintRes.detected ? (hintRes.maxCount <= 1 ? 'pass' : 'fail') : 'skip',
          hintRes.detected ? `maxVisible=${hintRes.maxCount} meterSeen=${hintRes.meterSeen} bannerSeen=${hintRes.bannerSeen} samples=${hintRes.samples}` : '未探测到新手提示条（建议稳定选择器 #coach-tip 或 [data-hint]；文案兜底亦未命中）',
          { maxCount: hintRes.maxCount, meterSeen: hintRes.meterSeen, bannerSeen: hintRes.bannerSeen });
        if (hintRes.detected) {
          addResult('layout', `${pre}.hint-overlap`, '提示条不遮顶部按钮/横幅/蓄力条/比分/触控按钮', hintRes.violations.length === 0 ? 'pass' : 'fail',
            hintRes.violations.length === 0 ? `无重叠（bannerSeen=${hintRes.bannerSeen} meterSeen=${hintRes.meterSeen}）` : '重叠：' + hintRes.violations.map((v) => `${v.hint || v.hintSel}×${v.ui}(${v.area}px²)`).join(', '),
            { violations: hintRes.violations, meterSeen: hintRes.meterSeen, bannerSeen: hintRes.bannerSeen });
        } else {
          addResult('layout', `${pre}.hint-overlap`, '提示条不遮顶部按钮/横幅/蓄力条/比分/触控按钮', 'skip', '未探测到提示条，跳过重叠检查');
        }
      }

      await runCheck('layout', `${pre}.diag`, '布局/提示阶段无报错', async () => {
        const issues = diagAll(diag);
        if (issues.length) return bad(issues.slice(0, 4).join(' ; '), { issues });
        return ok('无报错');
      });
    });
  }
}

/* ========================================================================== */
/* 套件 3：键盘映射                                                            */
/* ========================================================================== */
async function moveCheck(page, key, axis, sign, timeoutMs = 4000) {
  await resetLive(page, { px: 0, pz: 0, clock: 35 });
  await sleep(120);
  const a = await getState(page);
  await page.keyboard.down(key);
  const t0 = Date.now();
  let b = a, moved = 0;
  while (Date.now() - t0 < timeoutMs) {
    await sleep(80);
    b = await getState(page);
    if (!b || b.phase !== 'live') break;
    moved = Math.abs((axis === 'x' ? b.ctrl.x - a.ctrl.x : b.ctrl.z - a.ctrl.z));
    if (moved * (sign > 0 ? 1 : -1) > 0.35) break;
  }
  await page.keyboard.up(key);
  await sleep(120);
  const delta = (axis === 'x' ? b.ctrl.x - a.ctrl.x : b.ctrl.z - a.ctrl.z) * sign;
  return { ok: delta > 0.3, delta: +delta.toFixed(2), key, axis, sign, from: a.ctrl, to: b.ctrl };
}

async function suiteKeyboard(browser, url) {
  await withPage(browser, { w: 1280, h: 720, touch: false }, async (ctl) => {
    const { page, diag } = ctl;
    const loaded = await runCheck('keyboard', 'kbd.load', '桌面视口加载并开局', async () => {
      try { await openGame(page, url); await startByUI(page, false); await resetLive(page, { clock: 35 }); return ok('live'); }
      catch (e) { return bad(trunc(e.message)); }
    });
    if (loaded.status !== 'pass') return;

    await runCheck('keyboard', 'kbd.controls', '键盘映射总览（探测输入对象）', async () => {
      const has = await page.evaluate(() => ({
        input: !!window.__game.input, getMove: typeof window.__game.input?.getMove === 'function',
        isSprinting: typeof window.__game.input?.isSprinting === 'function',
        ctrl: !!window.__game.ctrl, ball: !!window.__game.ball,
      }));
      if (!has.input || !has.ctrl || !has.ball) return skip(`缺少必要对象：${JSON.stringify(has)}`);
      return ok(`input/ctrl/ball 就绪：${JSON.stringify(has)}`);
    });

    await runCheck('keyboard', 'kbd.move-wasd', 'WASD 四向移动', async () => {
      const res = {};
      res.d = await moveCheck(page, 'KeyD', 'x', 1);
      res.a = await moveCheck(page, 'KeyA', 'x', -1);
      res.w = await moveCheck(page, 'KeyW', 'z', -1);
      res.s = await moveCheck(page, 'KeyS', 'z', 1);
      const fails = Object.entries(res).filter(([, r]) => !r.ok).map(([k, r]) => `${k.toUpperCase()}(Δ=${r.delta})`);
      return fails.length ? bad('方向/位移未达阈值：' + fails.join(', '), res) : ok(`Δ D=${res.d.delta} A=${res.a.delta} W=${res.w.delta} S=${res.s.delta}`, res);
    });

    await runCheck('keyboard', 'kbd.arrows', '方向键移动（ArrowRight）', async () => {
      const r = await moveCheck(page, 'ArrowRight', 'x', 1);
      return r.ok ? ok(`Δx=${r.delta}`) : bad(`Δx=${r.delta}`, r);
    });

    await runCheck('keyboard', 'kbd.sprint', 'Shift 冲刺（速度提升 + 体力下降）', async () => {
      await resetLive(page, { px: -5, pz: 0, clock: 35 });
      await sleep(120);
      await page.keyboard.down('ShiftLeft');
      await page.keyboard.down('KeyD');
      let maxSpeed = 0, maxSprint = false, minStamina = 100, last = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 2200) {
        await sleep(80);
        const s = await getState(page);
        if (!s || s.phase !== 'live') break;
        last = s;
        maxSpeed = Math.max(maxSpeed, s.ctrl ? s.ctrl.speed : 0);
        if (s.input && s.input.isSprinting) maxSprint = true;
        if (s.ctrl && s.ctrl.stamina != null) minStamina = Math.min(minStamina, s.ctrl.stamina);
        if (maxSpeed > 6.6 || (maxSpeed > 5.9 && minStamina < 96)) break;
      }
      await page.keyboard.up('KeyD');
      await page.keyboard.up('ShiftLeft');
      const s0 = await page.evaluate(() => ({ run: window.__game.input ? window.__game.input.isSprinting() : null }));
      void s0;
      const okSpeed = maxSpeed > 5.9;
      const okStamina = minStamina < 99.5 || maxSprint;
      return okSpeed && okStamina
        ? ok(`maxSpeed=${maxSpeed.toFixed(2)} minStamina=${minStamina.toFixed(1)} sprintFlag=${maxSprint}`)
        : bad(`maxSpeed=${maxSpeed.toFixed(2)}（需>5.9） minStamina=${minStamina.toFixed(1)} sprintFlag=${maxSprint} last=${last && last.ctrl ? JSON.stringify(last.ctrl) : 'n/a'}`, { maxSpeed, minStamina, maxSprint });
    });

    await runCheck('keyboard', 'kbd.charge-shoot', '空格按住蓄力→松手出手（fga+1 且球进入 shot）', async () => {
      await resetLive(page, { px: -4.6, pz: 0, clock: 35, far: true });
      await sleep(100);
      const before = await getState(page);
      await page.keyboard.down('Space');
      let charging = false, maxCharge = 0, charged = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 2500) {
        await sleep(70);
        charged = await getState(page);
        if (charged.ctrl && charged.ctrl.charging) charging = true;
        if (charged.ctrl) maxCharge = Math.max(maxCharge, charged.ctrl.charge);
        if (charging && maxCharge >= 0.18) break;
        if (charged.stats && charged.stats.BOS.fga > before.stats.BOS.fga) break; // 自动满格出手也视为已出手
      }
      await page.keyboard.up('Space');
      let sawShot = false, after = null;
      const t1 = Date.now();
      while (Date.now() - t1 < 3000) {
        await sleep(70);
        after = await getState(page);
        if (after.ball && after.ball.state === 'shot') sawShot = true;
        if (after.stats.BOS.fga > before.stats.BOS.fga && (sawShot || (after.ball && after.ball.state !== 'held'))) break;
      }
      const fgaDelta = (after.stats ? after.stats.BOS.fga : 0) - before.stats.BOS.fga;
      const pass = charging && fgaDelta >= 1 && (sawShot || (after.ball && after.ball.state !== 'held'));
      return pass
        ? ok(`charging=${charging} maxCharge=${maxCharge.toFixed(2)} fga+${fgaDelta} sawShot=${sawShot} ball=${after.ball.state}`)
        : bad(`charging=${charging} maxCharge=${maxCharge.toFixed(2)} fga+${fgaDelta} sawShot=${sawShot} ball=${after.ball && after.ball.state} ctrl=${after.ctrl && JSON.stringify(after.ctrl)}`, { charging, maxCharge, fgaDelta, sawShot });
    });

    await runCheck('keyboard', 'kbd.pass', 'K 传球：球进入 pass、接球后切人且球权仍属 BOS', async () => {
      await resetLive(page, { px: -2, pz: 0, clock: 35, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        const mates = (g.teams.BOS || []).filter((p) => p !== g.ctrl);
        if (mates[0] && mates[0].pos) mates[0].pos.set(1.5, 0, 3);
        if (mates[1] && mates[1].pos) mates[1].pos.set(1.5, 0, -3);
        for (const m of mates) if (m && m.vel) m.vel.set(0, 0, 0);
        if (g.ball && g.ctrl && typeof g.ball.attach === 'function') g.ball.attach(g.ctrl);
      });
      await sleep(80);
      const before = await getState(page);
      const passer = before.ctrl;
      await page.keyboard.press('KeyK');
      let sawPass = false, heldByMate = null, after = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 3500) {
        await sleep(60);
        after = await getState(page);
        if (after.ball && after.ball.state === 'pass') sawPass = true;
        if (after.ball && after.ball.state === 'held' && after.ball.holder && after.ball.holder.team === 'BOS' && !(after.ball.holder.num === passer.num)) {
          heldByMate = after.ball.holder; break;
        }
      }
      const ctrlIsHolder = after && after.ctrl && heldByMate && after.ctrl.num === heldByMate.num && after.ctrl.team === 'BOS';
      const pass = sawPass && !!heldByMate && ctrlIsHolder;
      return pass
        ? ok(`sawPass=${sawPass} 接球人 #${heldByMate.num}，ctrl 已切换=${ctrlIsHolder}`)
        : bad(`sawPass=${sawPass} heldByMate=${JSON.stringify(heldByMate)} ctrl=${after && after.ctrl ? '#' + after.ctrl.num : 'null'} ball=${after && after.ball ? after.ball.state : 'n/a'}`, { sawPass, heldByMate, after });
    });

    await runCheck('keyboard', 'kbd.screen-controls', 'PC 屏幕操作按钮：键位提示齐全，鼠标可摇杆/投篮/传球/冲刺', async () => {
      await resetLive(page, { px: -4.6, pz: 0, clock: 35, far: true });
      await sleep(100);
      const tips = await page.evaluate(() => Array.from(document.querySelectorAll('#touch-ui .key-tip, #touch-ui .joy-key-tip')).map((e) => ({
        t: (e.textContent || '').trim(),
        vis: getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 1,
      })));
      const need = ['WASD / 方向键', 'Shift', 'E / K', '空格 / J'];
      const miss = need.filter((t) => !tips.some((x) => x.vis && x.t.includes(t)));
      if (miss.length) return bad('键位提示缺失/不可见：' + miss.join(','));
      // 1) 鼠标拖动左侧摇杆
      const j = await ctl.center('#joystick');
      const b0 = await getState(page);
      await page.mouse.move(j.x, j.y);
      await page.mouse.down();
      await page.mouse.move(j.x + 38, j.y, { steps: 4 });
      await sleep(350);
      const js = await getState(page);
      await page.mouse.up();
      await sleep(100);
      const joyOk = !!(js.input && js.input.joy && js.input.joy.x > 0.5 && js.ctrl && Math.abs(js.ctrl.x - b0.ctrl.x) > 0.3);
      // 2) 鼠标按住右侧投篮按钮蓄力并松手出手
      await resetLive(page, { px: -4.6, pz: 0, clock: 35, far: true });
      await sleep(100);
      const before = await getState(page);
      const s = await ctl.center('#btn-shoot');
      await page.mouse.move(s.x, s.y);
      await page.mouse.down();
      let charging = false, maxCharge = 0;
      const t0 = Date.now();
      while (Date.now() - t0 < 1800) {
        await sleep(70);
        const st = await getState(page);
        if (st.ctrl && st.ctrl.charging) charging = true;
        if (st.ctrl) maxCharge = Math.max(maxCharge, st.ctrl.charge);
        if (charging && maxCharge >= 0.18) break;
      }
      await page.mouse.up();
      let sawShot = false, after = null;
      const t1 = Date.now();
      while (Date.now() - t1 < 3000) {
        await sleep(70);
        after = await getState(page);
        if (after.ball && after.ball.state === 'shot') sawShot = true;
        if (after.stats && after.stats.BOS.fga > before.stats.BOS.fga && (sawShot || (after.ball && after.ball.state !== 'held'))) break;
      }
      const fgaDelta = ((after && after.stats ? after.stats.BOS.fga : 0) - before.stats.BOS.fga);
      const shotOk = charging && fgaDelta >= 1;
      // 3) 鼠标点击传球按钮
      await resetLive(page, { px: -2, pz: 0, clock: 35, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        const mates = (g.teams.BOS || []).filter((p) => p !== g.ctrl);
        if (mates[0] && mates[0].pos) mates[0].pos.set(1.5, 0, 3);
        if (mates[1] && mates[1].pos) mates[1].pos.set(1.5, 0, -3);
        for (const m of mates) if (m && m.vel) m.vel.set(0, 0, 0);
        if (g.ball && g.ctrl && typeof g.ball.attach === 'function') g.ball.attach(g.ctrl);
      });
      await sleep(80);
      const bp = await ctl.center('#btn-pass');
      await page.mouse.move(bp.x, bp.y);
      await page.mouse.down();
      await sleep(60);
      await page.mouse.up();
      let sawPass = false, held = false;
      const t2 = Date.now();
      while (Date.now() - t2 < 3000) {
        await sleep(60);
        const st = await getState(page);
        if (st.ball && st.ball.state === 'pass') sawPass = true;
        if (st.ball && st.ball.state === 'held' && st.ball.holder && st.ball.holder.team === 'BOS' && st.ctrl && st.ball.holder.num === st.ctrl.num) { held = true; break; }
      }
      const passOk = sawPass && held;
      // 4) 鼠标按住/松开冲刺按钮
      await resetLive(page, { px: -5, pz: 0, clock: 35, far: true });
      await sleep(80);
      const sp = await ctl.center('#btn-sprint');
      await page.mouse.move(sp.x, sp.y);
      await page.mouse.down();
      await sleep(150);
      const sprintOn = await page.evaluate(() => !!window.__game.input.touchSprint);
      await page.mouse.up();
      await sleep(80);
      const sprintOff = await page.evaluate(() => !!window.__game.input.touchSprint);
      const sprintOk = sprintOn && !sprintOff;
      const pass = joyOk && shotOk && passOk && sprintOk;
      return pass
        ? ok(`键位=${tips.map((x) => x.t).join('|')} joy=${joyOk} shot=${shotOk}(fga+${fgaDelta}) pass=${passOk} sprint=${sprintOn}/${sprintOff}`)
        : bad(`joy=${joyOk} shot=${shotOk}(charging=${charging} fga+${fgaDelta}) pass=${passOk}(saw=${sawPass} held=${held}) sprint=${sprintOn}/${sprintOff}`);
    });

    await runCheck('keyboard', 'kbd.diag', '键盘阶段无报错', async () => {
      const issues = diagAll(diag);
      return issues.length ? bad(issues.slice(0, 4).join(' ; ')) : ok('无报错');
    });
  });
}

/* ========================================================================== */
/* 套件 4：暂停 / 恢复 / 重开 / 返回标题                                        */
/* ========================================================================== */
async function ensureUnpaused(page) {
  try {
    const paused = await page.evaluate(() => !!window.__game.paused);
    if (paused) {
      const vis = await page.evaluate(() => { const e = document.getElementById('overlay-pause'); return !!e && !e.classList.contains('hidden'); });
      if (vis) await page.click('#btn-resume').catch(() => {});
      await sleep(200);
    }
  } catch (_) {}
}

async function suitePause(browser, url) {
  await withPage(browser, { w: 1280, h: 720, touch: false }, async (ctl) => {
    const { page, diag } = ctl;
    let baseClock = null;
    const loaded = await runCheck('pause', 'pause.load', '桌面视口加载并开局', async () => {
      try {
        await openGame(page, url); await startByUI(page, false);
        baseClock = (await getState(page)).clock;
        return ok(`live baseClock=${baseClock}`);
      } catch (e) { return bad(trunc(e.message)); }
    });
    if (loaded.status !== 'pass') return;

    await runCheck('pause', 'pause.button', '暂停键：暂停→时钟冻结→继续恢复→时钟继续', async () => {
      await resetLive(page, { clock: 30 });
      await sleep(150);
      await page.click('#btn-pause');
      const p = await pollState(page, (s) => s.paused, 1500, 'paused');
      if (!p.ok) return bad('点击 #btn-pause 后 paused 未变 true');
      const c1 = (await getState(page)).clock;
      await sleep(700);
      const c2 = (await getState(page)).clock;
      const overlayOn = (await getState(page)).overlays.includes('pause');
      await page.click('#btn-resume');
      const r = await pollState(page, (s) => !s.paused, 1500, 'resumed');
      if (!r.ok) return bad('点击 #btn-resume 后未恢复');
      await sleep(900);
      const c3 = (await getState(page)).clock;
      const frozen = Math.abs(c2 - c1) < 0.03;
      const resumed = c3 < c2 - 0.05;
      return overlayOn && frozen && resumed
        ? ok(`暂停冻结 ${c1}→${c2}，恢复后→${c3}`)
        : bad(`overlay=${overlayOn} 冻结=${frozen}(${c1}→${c2}) 恢复后递减=${resumed}(→${c3})`);
    });

    await runCheck('pause', 'pause.esc-resume', 'Esc 暂停后 Esc 可恢复（P0）', async () => {
      await ensureUnpaused(page);
      await resetLive(page, { clock: 30 });
      await sleep(120);
      await page.keyboard.press('Escape');
      const a = await pollState(page, (s) => s.paused, 1500, 'esc-pause');
      if (!a.ok) return bad('Esc 未能暂停');
      await page.keyboard.press('Escape');
      const b = await pollState(page, (s) => !s.paused, 1300, 'esc-resume');
      if (!b.ok) {
        await ensureUnpaused(page);
        return bad(`再次 Esc 后仍为 paused=${b.state && b.state.paused}（P0 未修复）`);
      }
      return ok('Esc 暂停 + Esc 恢复');
    });

    await runCheck('pause', 'pause.p-resume', 'P 暂停后 P 可恢复（P0）', async () => {
      await ensureUnpaused(page);
      await resetLive(page, { clock: 30 });
      await sleep(120);
      await page.keyboard.press('KeyP');
      const a = await pollState(page, (s) => s.paused, 1500, 'p-pause');
      if (!a.ok) return bad('P 未能暂停');
      await page.keyboard.press('KeyP');
      const b = await pollState(page, (s) => !s.paused, 1300, 'p-resume');
      if (!b.ok) {
        await ensureUnpaused(page);
        return bad(`再次 P 后仍为 paused=${b.state && b.state.paused}（P0 未修复）`);
      }
      return ok('P 暂停 + P 恢复');
    });

    await runCheck('pause', 'pause.cancel-charge', '暂停时取消蓄力并隐藏蓄力条', async () => {
      await ensureUnpaused(page);
      await resetLive(page, { px: -4.6, pz: 0, clock: 30, far: true });
      await sleep(120);
      await page.keyboard.down('Space');
      const ch = await pollState(page, (s) => !!(s.ctrl && s.ctrl.charging), 1800, 'charging');
      if (!ch.ok) { await page.keyboard.up('Space'); return skip('未能进入蓄力状态，跳过'); }
      await page.keyboard.press('Escape');
      await sleep(350);
      const mid = await page.evaluate(() => {
        const g = window.__game;
        const m = document.querySelector('.meter');
        const meterVis = !!m && getComputedStyle(m).display !== 'none';
        return { paused: !!g.paused, charging: !!(g.ctrl && g.ctrl.charging), meterVis };
      });
      await page.keyboard.up('Space');
      await ensureUnpaused(page);
      const pass = mid.paused && !mid.charging && !mid.meterVis;
      return pass ? ok('暂停后 charging=false 且 meter 隐藏') : bad(`paused=${mid.paused} charging=${mid.charging} meterVis=${mid.meterVis}`, mid);
    });

    await runCheck('pause', 'pause.restart', '暂停→重新开始：比分/时钟/节次清零', async () => {
      await ensureUnpaused(page);
      await resetLive(page, { clock: 30 });
      await page.evaluate(() => { const g = window.__game; if (g.scores) { g.scores.BOS = 9; g.scores.HOU = 6; } });
      await sleep(120);
      await page.click('#btn-pause');
      await pollState(page, (s) => s.paused, 1500, 'paused');
      await page.click('#btn-restart');
      const r = await pollState(page, (s) => s.phase === 'live' && !s.paused && s.scores.BOS === 0 && s.scores.HOU === 0 && s.quarter === 1, 3000, 'restart');
      const s = r.state;
      const clockOk = s && typeof s.clock === 'number' && s.clock >= (baseClock || 40) - 3;
      const overlays = s ? s.overlays : [];
      return r.ok && clockOk && overlays.length === 0
        ? ok(`live scores=0:0 quarter=1 clock=${s.clock}`)
        : bad(`phase=${s && s.phase} scores=${s && JSON.stringify(s.scores)} q=${s && s.quarter} clock=${s && s.clock} overlays=${overlays}`, { state: s });
    });

    await runCheck('pause', 'pause.quit-title', '暂停→返回标题：回 menu 且 HUD/触控隐藏，可再次开始', async () => {
      await ensureUnpaused(page);
      await resetLive(page, { clock: 30 });
      await sleep(120);
      await page.click('#btn-pause');
      await pollState(page, (s) => s.paused, 1500, 'paused');
      await page.click('#btn-quit');
      const m = await pollState(page, (s) => s.phase === 'menu' && s.overlays.includes('title'), 2500, 'menu');
      if (!m.ok) return bad(`未回到标题：phase=${m.state && m.state.phase} overlays=${m.state && m.state.overlays.join(',')}`);
      const s = m.state;
      if (s.hudVisible || s.touchVisible) return bad(`回标题后 HUD/触控未隐藏：hud=${s.hudVisible} touch=${s.touchVisible}`);
      await page.click('#btn-start');
      const again = await pollState(page, (st) => st.phase === 'live' && st.overlays.length === 0, 4000, 'restart-ui');
      if (!again.ok) return bad('返回标题后再次点击开始未进入 live');
      return ok('回标题并再次开始成功');
    });

    await runCheck('pause', 'pause.diag', '暂停/重开阶段无报错', async () => {
      const issues = diagAll(diag);
      return issues.length ? bad(issues.slice(0, 4).join(' ; ')) : ok('无报错');
    });
    await ensureUnpaused(page);
  });
}

/* ========================================================================== */
/* 套件 5：触控（390×844 与 844×390）                                          */
/* ========================================================================== */
async function suiteTouchViewport(browser, url, vp) {
  const pre = `touch.${vp.key}`;
  await withPage(browser, vp, async (ctl) => {
    const { page, diag, cdp } = ctl;
    const loaded = await runCheck('touch', `${pre}.load`, `${vp.key} 加载→点开始→触控层可见`, async () => {
      try {
        await openGame(page, url); await startByUI(page, true); await sleep(200);
        const st = await getState(page);
        if (st.phase !== 'live') return bad(`phase=${st.phase}`);
        if (!st.touchVisible) return bad('触控层不可见');
        await resetLive(page, { px: -5, pz: 0, clock: 35, far: true });
        return ok('live + touch-ui');
      } catch (e) { return bad(trunc(e.message)); }
    });
    if (loaded.status !== 'pass') return;

    await runCheck('touch', `${pre}.centers`, '触控按钮中心可点', async () => {
      const m = await page.evaluate(() => window.__smoke.measureLayout());
      const badHits = m.hits.filter((h) => ['#joystick', '#btn-shoot', '#btn-pass', '#btn-sprint'].includes(h.sel) && !h.ok);
      if (badHits.length) return bad(badHits.map((h) => `${h.sel}→${h.topEl}`).join(','));
      return ok('joystick/shoot/pass/sprint 中心均可命中');
    });

    await runCheck('touch', `${pre}.joystick`, '摇杆拖动：joy.active/x>0.5 且球员位移', async () => {
      await resetLive(page, { px: -5, pz: 0, clock: 35, far: true });
      const c = await ctl.center('#joystick');
      const before = await getState(page);
      const p1 = { x: c.x, y: c.y, id: 1 };
      await ctl.touchStart([p1]);
      await ctl.touchMove([{ x: c.x + 44, y: c.y, id: 1 }]);
      const act = await pollState(page, (s) => s.input && s.input.joy && s.input.joy.active && s.input.joy.x > 0.5, 1500, 'joy-active');
      await sleep(650);
      const mid = await getState(page);
      await ctl.touchEnd([]);
      await sleep(250);
      const end = await getState(page);
      const dx = mid.ctrl.x - before.ctrl.x;
      const released = end.input && end.input.joy && !end.input.joy.active && Math.abs(end.input.joy.x) < 0.05;
      return act.ok && dx > 0.25 && released
        ? ok(`joy.x=${mid.input.joy.x.toFixed(2)} Δx=${dx.toFixed(2)} 松开后复位`)
        : bad(`active=${act.ok} joy=${JSON.stringify(mid.input && mid.input.joy)} Δx=${dx.toFixed(2)} released=${released}`, { before: before.ctrl, mid: mid.ctrl, end: end.input });
    });

    await runCheck('touch', `${pre}.shoot`, '投篮按钮：按住蓄力→松开出手', async () => {
      await resetLive(page, { px: -4.6, pz: 0, clock: 35, far: true });
      await sleep(100);
      const before = await getState(page);
      const c = await ctl.center('#btn-shoot');
      const pt = { x: c.x, y: c.y, id: 2 };
      await ctl.touchStart([pt]);
      let maxCharge = 0, charging = false, cur = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 2200) {
        await sleep(70);
        cur = await getState(page);
        if (cur.ctrl && cur.ctrl.charging) charging = true;
        if (cur.ctrl) maxCharge = Math.max(maxCharge, cur.ctrl.charge);
        if (charging && maxCharge >= 0.12) break;
        if (cur.stats.BOS.fga > before.stats.BOS.fga) break;
      }
      await ctl.touchEnd([]);
      let sawShot = false, after = null;
      const t1 = Date.now();
      while (Date.now() - t1 < 2800) {
        await sleep(70);
        after = await getState(page);
        if (after.ball && after.ball.state === 'shot') sawShot = true;
        if (after.stats.BOS.fga > before.stats.BOS.fga && (sawShot || (after.ball && after.ball.state !== 'held'))) break;
      }
      const fgaD = after.stats.BOS.fga - before.stats.BOS.fga;
      const pass = charging && fgaD >= 1 && (sawShot || (after.ball && after.ball.state !== 'held'));
      return pass
        ? ok(`charging=${charging} maxCharge=${maxCharge.toFixed(2)} fga+${fgaD} sawShot=${sawShot}`)
        : bad(`charging=${charging} maxCharge=${maxCharge.toFixed(2)} fga+${fgaD} sawShot=${sawShot} ball=${after.ball && after.ball.state} ctrl=${after.ctrl && JSON.stringify(after.ctrl)}`);
    });

    await runCheck('touch', `${pre}.pass`, '传球按钮：点按后球进入 pass，接球切人', async () => {
      await resetLive(page, { px: -2, pz: 0, clock: 35, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        const mates = (g.teams.BOS || []).filter((p) => p !== g.ctrl);
        if (mates[0] && mates[0].pos) mates[0].pos.set(1.5, 0, 3);
        if (mates[1] && mates[1].pos) mates[1].pos.set(1.5, 0, -3);
        for (const m of mates) if (m && m.vel) m.vel.set(0, 0, 0);
        if (g.ball && g.ctrl && typeof g.ball.attach === 'function') g.ball.attach(g.ctrl);
      });
      await sleep(80);
      const before = await getState(page);
      const passerNum = before.ctrl.num;
      const c = await ctl.center('#btn-pass');
      const pt = { x: c.x, y: c.y, id: 3 };
      await ctl.touchStart([pt]);
      await sleep(70);
      await ctl.touchEnd([]);
      let sawPass = false, mate = null, after = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 3200) {
        await sleep(60);
        after = await getState(page);
        if (after.ball && after.ball.state === 'pass') sawPass = true;
        if (after.ball && after.ball.state === 'held' && after.ball.holder && after.ball.holder.team === 'BOS' && after.ball.holder.num !== passerNum) { mate = after.ball.holder; break; }
      }
      const ctrlOk = after && after.ctrl && mate && after.ctrl.num === mate.num;
      return sawPass && mate && ctrlOk
        ? ok(`sawPass=${sawPass} 接球人 #${mate.num}，切人成功`)
        : bad(`sawPass=${sawPass} mate=${JSON.stringify(mate)} ctrl=${after && after.ctrl ? '#' + after.ctrl.num : 'null'} ball=${after && after.ball ? after.ball.state : 'n/a'}`);
    });

    await runCheck('touch', `${pre}.sprint`, '冲刺按钮：按住生效且与摇杆多指并行提升速度', async () => {
      await resetLive(page, { px: -5, pz: 0, clock: 35, far: true });
      const joy = await ctl.center('#joystick');
      const spr = await ctl.center('#btn-sprint');
      const joyPt = { x: joy.x, y: joy.y, id: 1 };
      const joyMoved = { x: joy.x + 44, y: joy.y, id: 1 };
      const sprPt = { x: spr.x, y: spr.y, id: 2 };
      await ctl.touchStart([joyPt]);
      await ctl.touchMove([joyMoved]);
      await pollState(page, (s) => s.input && s.input.joy && s.input.joy.active && s.input.joy.x > 0.5, 1200, 'joy');
      await ctl.touchStart([joyMoved, sprPt]); // 第二指按下
      const pressed = await pollState(page, (s) => s.input && s.input.touchSprint === true, 1500, 'sprint');
      let maxSpeed = 0, last = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 1600) {
        await sleep(80);
        last = await getState(page);
        if (!last || last.phase !== 'live') break;
        if (last.ctrl) maxSpeed = Math.max(maxSpeed, last.ctrl.speed);
        if (maxSpeed > 6.6) break;
      }
      await ctl.touchEnd([sprPt]); // 松开冲刺指（CDP：touchEnd 传入要抬起的触点）
      const rel = await pollState(page, (s) => s.input && s.input.touchSprint === false, 1200, 'sprint-release');
      await ctl.touchEnd([]);
      const pass = pressed.ok && rel.ok && maxSpeed > 5.9;
      return pass
        ? ok(`touchSprint=true→false，多指并行 maxSpeed=${maxSpeed.toFixed(2)}`)
        : bad(`touchSprint按下=${pressed.ok} 松开=${rel.ok} maxSpeed=${maxSpeed.toFixed(2)} lastCtrl=${last && last.ctrl ? JSON.stringify(last.ctrl) : 'n/a'}`);
    });

    await runCheck('touch', `${pre}.multi`, '多指并行：摇杆 + 投篮同时按住（蓄力生效）', async () => {
      await resetLive(page, { px: -5, pz: 0, clock: 35, far: true });
      const joy = await ctl.center('#joystick');
      const shoot = await ctl.center('#btn-shoot');
      const joyPt = { x: joy.x, y: joy.y, id: 1 };
      const joyMoved = { x: joy.x + 44, y: joy.y, id: 1 };
      const shPt = { x: shoot.x, y: shoot.y, id: 2 };
      await ctl.touchStart([joyPt]);
      await ctl.touchMove([joyMoved]);
      await pollState(page, (s) => s.input && s.input.joy && s.input.joy.active, 1200, 'joy');
      await ctl.touchStart([joyMoved, shPt]);
      const both = await pollState(page, (s) => s.input && s.input.joy && s.input.joy.active && s.input.joy.x > 0.5 && s.ctrl && s.ctrl.charging, 1800, 'multi-both');
      await ctl.touchEnd([shPt]); // 松开投篮指（摇杆保持；CDP：touchEnd 传入要抬起的触点）
      await sleep(200);
      const after = await getState(page);
      await ctl.touchEnd([]);
      const pass = both.ok;
      return pass
        ? ok(`joy.x=${both.state.input.joy.x.toFixed(2)} 且 charging=true；松开投篮后 joy.active=${after.input.joy.active} charging=${after.ctrl.charging}`)
        : bad(`多指并行未同时生效：joy=${JSON.stringify(after.input && after.input.joy)} ctrl=${after.ctrl && JSON.stringify(after.ctrl)}`);
    });

    // 双态按钮文案口径：仅 phase=live 且 HOU 持球→抢断；其余一律投篮
    await runCheck('touch', `${pre}.label`, '双态按钮文案时机（投篮/抢断）', async () => {
      const checks = [];
      const read = async (ms = 400) => { await sleep(ms); const s = await getState(page); return { label: s.label, mode: s.mode, aria: s.aria, phase: s.phase, paused: s.paused }; };
      await resetLive(page, { px: -4.6, pz: 0, clock: 30, far: true });
      const off = await read(500);
      checks.push({ case: 'BOS持球 live', expect: '投篮', got: off.label, ok: off.label === '投篮' });
      await page.evaluate(() => {
        const g = window.__game;
        const hou = g.teams.HOU[0];
        if (hou && hou.pos) { hou.pos.set(0, 0, 0); hou.vel.set(0, 0, 0); }
        if (hou && hou.ai) hou.ai.handleThink = 99;
        g.clock = 30;
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(hou);
        if ('possTeam' in g) g.possTeam = 'HOU';
      });
      const def = await read(500);
      checks.push({ case: 'HOU持球 live', expect: '抢断', got: def.label, ok: def.label === '抢断' });
      // HOU 出手飞行中 → 应保持“投篮”
      const flight = await page.evaluate(() => {
        const g = window.__game;
        try {
          if (typeof g.shootBall !== 'function') return { skipped: 'no shootBall' };
          const hou = g.teams.HOU[0];
          g.clock = 30;
          const r = Math.random; Math.random = () => 0.99;
          g.shootBall(hou, 0.5, false);
          Math.random = r;
          if (g.ball && g.ball.flight) { g.ball.flight.T = 8; g.ball.flight.t = 0; }
          return { state: g.ball.state };
        } catch (e) { return { error: String(e && e.message || e) }; }
      });
      if (flight && flight.state === 'shot') {
        const fl = await read(500);
        checks.push({ case: 'HOU投篮飞行中', expect: '投篮', got: fl.label, ok: fl.label === '投篮' });
      } else {
        checks.push({ case: 'HOU投篮飞行中', expect: '投篮', got: 'UNVERIFIED', ok: true, note: JSON.stringify(flight) });
      }
      // 死球 → 投篮（即使 HOU 拿到球/possTeam=HOU）
      await resetLive(page, { clock: 30, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        g.phase = 'dead';
        if (typeof g.deadTimer === 'number') g.deadTimer = 2.5;
        if ('deadNextTeam' in g) g.deadNextTeam = 'HOU';
        if ('deadFormation' in g) g.deadFormation = typeof g._computeFormation === 'function' ? g._computeFormation('HOU') : g.deadFormation;
        const hou = g.teams.HOU[0];
        if (hou && hou.pos) hou.pos.set(0, 0, 0);
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(hou);
        if ('possTeam' in g) g.possTeam = 'HOU';
      });
      const dead = await read(500);
      checks.push({ case: '死球(HOU持球)', expect: '投篮', got: dead.label + (dead.phase === 'dead' ? '' : `@${dead.phase}`), ok: dead.phase === 'dead' && dead.label === '投篮' });
      // 节间（break，即使球挂在 HOU 手上）→ 应为 投篮
      await resetLive(page, { clock: 30, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        const hou = g.teams.HOU[0];
        if (hou && hou.pos) hou.pos.set(0, 0, 0);
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(hou);
        if ('possTeam' in g) g.possTeam = 'HOU';
        g.phase = 'break';
        for (const k of ['breakTimer', '_breakTimer']) if (typeof g[k] === 'number') g[k] = 4;
        if (g.break && typeof g.break.t === 'number') g.break.t = 4;
      });
      const brk = await read(450);
      checks.push({ case: '节间(break,HOU持球)', expect: '投篮', got: brk.label + (brk.phase === 'break' ? '' : `@${brk.phase}`), ok: brk.phase === 'break' && brk.label === '投篮' });

      // 暂停（HOU 持球 live→抢断 后暂停→应为 投篮）
      await resetLive(page, { clock: 30, far: true });
      await page.evaluate(() => {
        const g = window.__game; const hou = g.teams.HOU[0];
        if (hou && hou.pos) hou.pos.set(0, 0, 0);
        if (hou && hou.ai) hou.ai.handleThink = 99;
        g.clock = 30;
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(hou);
        if ('possTeam' in g) g.possTeam = 'HOU';
      });
      await read(450);
      await page.click('#btn-pause');
      await sleep(450);
      const pz = await getState(page);
      checks.push({ case: '暂停(paused)', expect: '投篮', got: pz.label, ok: pz.paused && pz.label === '投篮' });
      await page.click('#btn-resume').catch(() => {});
      await sleep(300);
      await resetLive(page, { clock: 30, far: true });
      const fails = checks.filter((c) => !c.ok);
      const ariaMismatch = checks.filter((c) => c.got !== 'UNVERIFIED' && c.ok && c.aria && c.aria !== c.expect);
      return fails.length === 0
        ? ok(checks.map((c) => `${c.case}:${c.got}`).join(' | ') + (ariaMismatch.length ? `；aria 未同步:${ariaMismatch.map((c) => c.case).join(',')}` : ''), { checks })
        : bad('不符口径：' + fails.map((c) => `${c.case} 期望${c.expect} 实际${c.got}`).join('；'), { checks });
    });

    await runCheck('touch', `${pre}.label-aria`, '双态按钮 aria-label 与文案同步', async () => {
      await resetLive(page, { clock: 30, far: true });
      await sleep(450);
      const off = await getState(page);
      await page.evaluate(() => {
        const g = window.__game; const hou = g.teams.HOU[0];
        if (hou && hou.pos) hou.pos.set(0, 0, 0);
        if (hou && hou.ai) hou.ai.handleThink = 99;
        g.clock = 30;
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(hou);
        if ('possTeam' in g) g.possTeam = 'HOU';
      });
      await sleep(450);
      const def = await getState(page);
      const ok1 = off.label === '投篮' && off.aria === '投篮';
      const ok2 = def.label === '抢断' && def.aria === '抢断';
      return ok1 && ok2 ? ok('aria 同步：投篮/抢断') : bad(`进攻 label=${off.label} aria=${off.aria}；防守 label=${def.label} aria=${def.aria}`, { off: { label: off.label, aria: off.aria }, def: { label: def.label, aria: def.aria } });
    });

    await runCheck('touch', `${pre}.diag`, '触控阶段无报错', async () => {
      const issues = diagAll(diag);
      return issues.length ? bad(issues.slice(0, 4).join(' ; ')) : ok('无报错');
    });
  });
}

async function suiteTouch(browser, url) {
  await suiteTouchViewport(browser, url, { key: 'mobile-390x844', w: 390, h: 844, touch: true });
  await suiteTouchViewport(browser, url, { key: 'mobile-844x390', w: 844, h: 390, touch: true });
}

/* ========================================================================== */
/* 套件 6：规则 P0 用例（状态注入 + 时钟快进；A 开发中时失败即基线）             */
/* ========================================================================== */
async function suiteRules(browser, url) {
  await withPage(browser, { w: 1280, h: 720, touch: false }, async (ctl) => {
    const { page, diag } = ctl;
    const loaded = await runCheck('rules', 'rules.load', '桌面视口加载并开局', async () => {
      try { await openGame(page, url); await startByUI(page, false); await resetLive(page, { clock: 30 }); return ok('live'); }
      catch (e) { return bad(trunc(e.message)); }
    });
    if (loaded.status !== 'pass') return;

    const probe = await page.evaluate(() => {
      const g = window.__game;
      const has = (o, k) => !!o && k in o;
      return {
        startGame: typeof g.startGame === 'function',
        shootBall: typeof g.shootBall === 'function',
        startDunk: typeof g.startDunk === 'function',
        launchPass: typeof g.ball?.launchPass === 'function',
        dropLoose: typeof g.ball?.dropLoose === 'function',
        timeScale: typeof g.timeScale === 'number',
        hotKeys: Object.keys(g).filter((k) => /hot/i.test(k)),
        timeScaleKeys: Object.keys(g).filter((k) => /slow|timeScale/i.test(k)),
        dunkConfigKeys: Object.keys(g).filter((k) => /dunk/i.test(k)),
      };
    });

    /* ---------- 1. 压哨扣篮计分（扣篮以起跳为准） ---------- */
    await runCheck('rules', 'rules.buzzer-dunk', '压哨扣篮计分（起跳后到点仍 +2，并正常进入节间）', async () => {
      if (!probe.startDunk && !probe.shootBall) return skip('缺少 startDunk/shootBall，无法构造扣篮');
      await resetLive(page, { px: 10.4, pz: 0.4, clock: 0.45, far: true });
      await sleep(100);
      await page.evaluate(() => { window.__origRandom = Math.random; Math.random = () => 0; const g = window.__game; if (g.clock > 0.5) g.clock = 0.45; });
      await page.keyboard.down('Space'); // 距篮筐 <3.4m，按投篮即为扣篮
      const started = await pollState(page, (s) => !!(s.ctrl && (s.ctrl.state === 'dunk' || s.ctrl._dunk)) || (s.stats && s.stats.BOS.fga > 0), 2500, 'dunk-start');
      await page.keyboard.up('Space');
      if (!started.ok) {
        await page.evaluate(() => { Math.random = window.__origRandom || Math.random; });
        return bad(`按投篮未触发扣篮：ctrl=${started.state && JSON.stringify(started.state.ctrl)} dist/ball=${started.state && JSON.stringify(started.state.ball)}`);
      }
      let scored = false, end = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 9000) {
        await sleep(110);
        end = await getState(page);
        if (end.scores && end.scores.BOS >= 2) scored = true;
        if (scored && (end.phase === 'break' || end.phase === 'over' || end.quarter > 1)) break;
        if (end.phase === 'live' && end.quarter > 1) break;
      }
      await page.evaluate(() => { Math.random = window.__origRandom || Math.random; });
      const fgm = end && end.stats ? end.stats.BOS.fgm : 0;
      const passed = scored && fgm >= 1 && (end.phase === 'break' || end.phase === 'over' || end.quarter > 1);
      return passed
        ? ok(`scores.BOS=${end.scores.BOS} fgm=${fgm} phase=${end.phase} q=${end.quarter}`)
        : bad(`压哨扣篮未计分或流程异常：scores=${JSON.stringify(end.scores)} fgm=${fgm} fga=${end.stats && end.stats.BOS.fga} phase=${end.phase} q=${end.quarter}`, { state: end });
    });

    /* ---------- 2/3. 压哨离手有效 + 进球后不回 live ---------- */
    let buzzerTrace = null;
    await runCheck('rules', 'rules.buzzer-shot', '压哨离手有效（含弹进）：球在空中到点仍计分且随后进入节间', async () => {
      if (!probe.shootBall) return skip('缺少 shootBall，无法构造压哨出手');
      await resetLive(page, { px: 7.2, pz: 0, clock: 30, far: true });
      await sleep(80);
      const q0 = (await getState(page)).quarter;
      await traceStart(page);
      await page.evaluate(() => {
        const g = window.__game;
        window.__origRandom = Math.random; Math.random = () => 0; // 必进，0 偏移
        // 同一段同步逻辑里把时钟压到 0.15s 并出手，避免 resetLive 后等待期间时钟先走完
        g.clock = 0.15;
        g.shootBall(g.ctrl, 0.78, true);
      });
      let sawBreak = false, end = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 9000) {
        await sleep(100);
        end = await getState(page);
        if (end.phase === 'break' || end.phase === 'over') { sawBreak = true; break; }
        if (end.quarter !== q0 && end.phase === 'live') { sawBreak = true; break; }
      }
      buzzerTrace = await traceStop(page);
      await page.evaluate(() => { Math.random = window.__origRandom || Math.random; });
      const base = (await page.evaluate(() => ({ q: window.__game.quarter, phase: window.__game.phase, scores: { ...window.__game.scores } })));
      const scoreFrames = buzzerTrace.filter((f) => f.q === q0 && f.bos >= 2).length;
      const scored = end.scores.BOS >= 2 && end.stats.BOS.fgm >= 1 && scoreFrames > 0;
      const okFlow = sawBreak;
      return scored && okFlow
        ? ok(`scores.BOS=${end.scores.BOS} fgm=${end.stats.BOS.fgm} phase=${end.phase} q=${end.quarter} 得分帧=${scoreFrames}`)
        : bad(`离手压哨未计分或未进节间：scores=${JSON.stringify(end.scores)} fgm=${end.stats.BOS.fgm} phase=${end.phase} q=${end.quarter} scoreFrames=${scoreFrames}`, { traceLen: buzzerTrace.length, tail: buzzerTrace.slice(-6) });
    });

    await runCheck('rules', 'rules.buzzer-no-live-after', '压哨进球后不再回到 live（时钟 0.0 继续比赛）', async () => {
      if (!buzzerTrace || !buzzerTrace.length) return skip('依赖 rules.buzzer-shot 的轨迹，未采集到');
      // 找到得分帧，之后不应再出现 phase=live 且 clock<=0 的帧
      let scoreIdx = -1;
      for (let i = 0; i < buzzerTrace.length; i++) if (buzzerTrace[i].bos >= 2 && buzzerTrace[i].q === 1) { scoreIdx = i; break; }
      if (scoreIdx < 0) return bad('轨迹中未找到得分帧，无法判断');
      const liveAtZero = buzzerTrace.slice(scoreIdx + 1).filter((f) => f.phase === 'live' && (f.clock == null || f.clock <= 0.001));
      const seq = [];
      for (const f of buzzerTrace.slice(Math.max(0, scoreIdx - 2))) { const k = `${f.phase}|${f.clock <= 0.001 ? '0' : '>0'}|${f.bos}`; if (!seq.length || seq[seq.length - 1] !== k) seq.push(k); }
      return liveAtZero.length === 0
        ? ok(`得分后 live@0 帧数=0；阶段序列 ${seq.join(' → ')}`)
        : bad(`得分后仍有 ${liveAtZero.length} 帧 live@clock=0（P0：压哨进球后死球结束又回到 live）。序列 ${seq.slice(0, 10).join(' → ')}`, { liveAtZero: liveAtZero.length, seq });
    });

    await runCheck('rules', 'rules.buzzer-next-quarter', '压哨进球后下一节正常开球、比分保留、时钟/进攻时限重置', async () => {
      const s = await getState(page);
      if (s.phase === 'over') return ok('第 4 节/加时结束进入结算（无需下一节）');
      if (s.phase === 'break') {
        const beforeQ = s.quarter;
        const beforeScores = s.scores.BOS;
        await skipBreak(page);
        await sleep(150);
        const n = await getState(page);
        const clockOk = typeof n.clock === 'number' && n.clock > 30 && n.clock <= 45;
        const pass = n.phase === 'live' && n.quarter > beforeQ && n.scores.BOS >= beforeScores && n.shotClock > 10;
        return pass
          ? ok(`Q${beforeQ}→Q${n.quarter} clock=${n.clock} shotClock=${n.shotClock} BOS=${n.scores.BOS}`)
          : bad(`开球异常：phase=${n.phase} q=${n.quarter} clock=${n.clock} shot=${n.shotClock} scores=${JSON.stringify(n.scores)}`);
      }
      return bad(`当前不在 break/over：phase=${s.phase} q=${s.quarter}`);
    });

    /* ---------- 4. 出界归原进攻方 ---------- */
    await runCheck('rules', 'rules.oob-offense', '出界（进攻方碰出）归原进攻方', async () => {
      if (!probe.dropLoose) return skip('缺少 ball.dropLoose，无法构造自由球出界');
      await resetLive(page, { px: 0, pz: 0, clock: 30, far: true });
      await page.evaluate(() => {
        const g = window.__game;
        g.clock = 30;
        if ('possTeam' in g) g.possTeam = 'BOS';
        for (const k of ['lastTouchTeam', '_lastTouchTeam', 'lastTouch', '_lastTouch']) if (k in g && typeof g[k] === 'string') g[k] = 'BOS';
        if (g.ball && 'lastTouchTeam' in g.ball) g.ball.lastTouchTeam = 'BOS';
        g.ball.dropLoose();
        g.ball.pos.set(1, 0.4, 8.6);
        if (g.ball.vel) g.ball.vel.set(0, 0, 0);
      });
      const dead = await pollState(page, (s) => s.phase === 'dead', 2500, 'dead');
      if (!dead.ok) return bad(`未进入 dead：phase=${dead.state && dead.state.phase} ball=${dead.state && JSON.stringify(dead.state.ball)}`);
      const nextInd = await page.evaluate(() => { const g = window.__game; return { deadNextTeam: g.deadNextTeam ?? null, _nextTeam: g._deadNextTeam ?? null, possTeam: g.possTeam ?? null }; });
      const live = await pollState(page, (s) => s.phase === 'live', 8000, 'inbound');
      if (!live.ok) return bad(`死球后未重新 live：phase=${live.state && live.state.phase}`);
      const holderTeam = live.state.ball && live.state.ball.holder ? live.state.ball.holder.team : null;
      const pass = holderTeam === 'BOS' || live.state.possTeam === 'BOS';
      return pass
        ? ok(`出界后球权 ${holderTeam}（原进攻 BOS 保留）`)
        : bad(`出界后球权归 ${holderTeam}（期望原进攻 BOS），deadNext=${nextInd.deadNextTeam}`, { nextInd, state: live.state });
    });

    await runCheck('rules', 'rules.oob-block-defense', '盖帽出界归防守方（结构探测）', async () => {
      if (!probe.shootBall || !probe.dropLoose) return skip('缺少 shootBall/dropLoose');
      await resetLive(page, { px: 8.5, pz: 0, clock: 30, far: false });
      await sleep(80);
      const blocked = await page.evaluate(() => {
        const g = window.__game;
        const p = g.ctrl;
        const hou = g.teams.HOU || [];
        for (const o of hou) if (o && o.pos) o.pos.set(-9, 0, (o.index || 0) * 4 - 4);
        const d = hou[0];
        if (d && d.pos) { d.pos.set(8.1, 0, 0); d.vel.set(0, 0, 0); }
        if (p && p.pos) { p.pos.set(8.5, 0, 0); p.vel.set(0, 0, 0); }
        g.clock = 30;
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(p);
        const blk0 = g.stats.HOU.blk;
        const r = Math.random; Math.random = () => 0;
        try { g.shootBall(p, 0.78, true); } catch (e) { Math.random = r; return { error: String(e && e.message || e) }; }
        Math.random = r;
        return { blocked: g.stats.HOU.blk > blk0, blk0, blk1: g.stats.HOU.blk, ball: g.ball.state };
      });
      if (!blocked || !blocked.blocked) return skip(`未触发盖帽路径（${JSON.stringify(blocked)}），待开发 A 实现后补验`);
      await page.evaluate(() => {
        const g = window.__game;
        if (g.ball && typeof g.ball.dropLoose === 'function') g.ball.dropLoose();
        if (g.ball) { g.ball.pos.set(1, 0.4, 8.6); if (g.ball.vel) g.ball.vel.set(0, 0, 0); g.ball.outOfBounds = false; }
      });
      const dead = await pollState(page, (s) => s.phase === 'dead', 2500, 'dead');
      if (!dead.ok) return bad(`盖帽出界未进入 dead：phase=${dead.state && dead.state.phase}`);
      const live = await pollState(page, (s) => s.phase === 'live', 8000, 'inbound');
      if (!live.ok) return bad(`死球后未重新 live：phase=${live.state && live.state.phase}`);
      const holderTeam = live.state.ball && live.state.ball.holder ? live.state.ball.holder.team : null;
      return holderTeam === 'HOU' ? ok('盖帽出界后球权归防守方 HOU') : bad(`球权归 ${holderTeam}，期望 HOU`);
    });

    /* ---------- 4b. 接球 2.0m 自动吸附 ---------- */
    await runCheck('rules', 'rules.catch-radius', '接球吸附 2.0m：1.85m 吸附、4.5m 不吸附', async () => {
      if (!probe.launchPass) return skip('缺少 ball.launchPass，无法构造传球落点');
      const trial = async (offX) => {
        await resetLive(page, { px: offX, pz: 0, clock: 30, far: true });
        await page.evaluate((offX) => {
          const g = window.__game;
          // 把 BOS 队友也挪远，避免捡到球；落点 (0,0.95,0) 与 ctrl 相距 |offX|
          for (const p of (g.teams.BOS || [])) if (p !== g.ctrl && p && p.pos) { p.pos.set(-8, 0, (p.index || 0) * 3 - 3); p.vel.set(0, 0, 0); }
          const p = g.ctrl;
          if (p && p.pos) { p.pos.set(0 + offX, 0, 0); p.vel.set(0, 0, 0); p.state = 'idle'; p.jumpY = 0; }
          g.clock = 30;
          g.ball.detach && g.ball.detach();
          g.ball.launchPass(new (g.ball.pos.constructor)(0, 1.0, 0), new (g.ball.pos.constructor)(0, 0.95, 0), 0.25, 0.3, p);
        }, offX);
        const t0 = Date.now();
        let caught = false, st = null;
        while (Date.now() - t0 < 2600) {
          await sleep(70);
          st = await getState(page);
          if (st.ball && st.ball.state === 'held' && st.ball.holder && st.ctrl && st.ball.holder.num === st.ctrl.num && st.holderIsCtrl) { caught = true; break; }
          if (st.ball && st.ball.state === 'loose' && Date.now() - t0 > 1600) break;
        }
        return { caught, ball: st && st.ball, ctrl: st && st.ctrl };
      };
      const near = await trial(1.85);
      const far = await trial(4.5); // 无摇杆输入时接球人会朝落点迎球，负例取 4.5m 以排除自动迎球
      const pass = near.caught && !far.caught;
      return pass
        ? ok('1.85m 吸附成功；4.5m 未吸附（2.0m 半径）')
        : bad(`1.85m caught=${near.caught}；4.5m caught=${far.caught}（期望 true/false，吸附半径 2.0m）`, { near, far });
    });

    /* ---------- 5. 金球加时 ---------- */
    async function forceToOT() {
      await resetLive(page, { clock: 30 });
      await page.evaluate(() => {
        const g = window.__game;
        g.scores.BOS = 8; g.scores.HOU = 8; g.quarter = 4; g.clock = 0.05;
        if ('possTeam' in g) g.possTeam = 'BOS';
      });
      const br = await pollState(page, (s) => s.phase === 'break' || s.phase === 'over', 4000, 'q4-end');
      if (!br.ok) throw new Error(`Q4 结束未进入 break/over：phase=${br.state && br.state.phase}`);
      const brTitle = br.state.breakTitle;
      if (br.state.phase === 'over') return { overEarly: true, brTitle, state: br.state };
      await skipBreak(page);
      await sleep(200);
      return { overEarly: false, brTitle, state: await getState(page) };
    }

    await runCheck('rules', 'rules.ot-break-copy', '第 4 节打平：节间/横幅进入「金球加时」且 OT 时钟 20s', async () => {
      const ot = await forceToOT();
      if (ot.overEarly) return bad(`第 4 节平局却直接结算：title=${ot.state.result.title}`);
      const s = ot.state;
      const copyOk = /金球/.test(ot.brTitle || '') || /金球/.test(s.banner.text || '');
      const clockOk = s.phase === 'live' && s.quarter === 5 && typeof s.clock === 'number' && s.clock > 15 && s.clock <= 20.6;
      return copyOk && clockOk
        ? ok(`breakTitle="${ot.brTitle}" OT q=${s.quarter} clock=${s.clock}`)
        : bad(`文案/时长不符：breakTitle="${ot.brTitle}" banner="${s.banner.text}" phase=${s.phase} q=${s.quarter} clock=${s.clock}`, { brTitle: ot.brTitle, banner: s.banner.text });
    });

    await runCheck('rules', 'rules.ot-golden', '金球加时：先得分即终场（不再打满 20s）且结算正确', async () => {
      if (!probe.shootBall) return skip('缺少 shootBall，无法构造 OT 得分');
      // 确保处于 OT live（若上一条已过，重新快进到 OT）
      let s = await getState(page);
      if (!(s.phase === 'live' && s.quarter === 5)) {
        const ot = await forceToOT();
        if (ot.overEarly) return bad('无法进入 OT');
        s = ot.state;
      } else if (s.scores.BOS !== 8 || s.scores.HOU !== 8) {
        const ot = await forceToOT();
        if (ot.overEarly) return bad('无法进入 OT');
        s = ot.state;
      }
      const recBefore = s.record || { wins: 0, losses: 0 };
      await setFarOpponents(page);
      await page.evaluate(() => {
        const g = window.__game;
        const p = g.ctrl;
        if (p && p.pos) { p.pos.set(7.2, 0, 0); p.vel.set(0, 0, 0); p.state = 'idle'; p._dunk = null; }
        g.clock = 15;
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(p);
        window.__origRandom = Math.random; Math.random = () => 0;
        g.shootBall(p, 0.78, true);
      });
      let scoredAt = null, over = null;
      const t0 = Date.now();
      while (Date.now() - t0 < 9000) {
        await sleep(90);
        const cur = await getState(page);
        if (!scoredAt && cur.scores && cur.scores.BOS > 8) scoredAt = Date.now();
        if (cur.phase === 'over' && cur.overlays.includes('over')) { over = cur; break; }
        if (scoredAt && Date.now() - scoredAt > 6000) { over = cur; break; }
      }
      await page.evaluate(() => { Math.random = window.__origRandom || Math.random; });
      if (!scoredAt || !over) return bad(`OT 投篮未得分：scores=${over && JSON.stringify(over.scores)} phase=${over && over.phase}`);
      const passed = over.phase === 'over' && over.overlays.includes('over') && over.scores.BOS > 8 && /胜/.test(over.result.title || '');
      const recAfter = over.record || recBefore;
      return passed
        ? ok(`OT 先得分即终场：scores=${over.scores.BOS}:${over.scores.HOU} title="${over.result.title}" kicker="${over.result.kicker}" 战绩 ${recBefore.wins}-${recBefore.losses}→${recAfter.wins}-${recAfter.losses}`)
        : bad(`OT 得分后未立即终场：phase=${over.phase} q=${over.quarter} clock=${over.clock} scores=${JSON.stringify(over.scores)} overlay=${over.overlays.join(',')}`, { state: over });
    });

    await runCheck('rules', 'rules.ot-tie-cap', '金球 20s 仍平：平局收场 / OVERTIME · FINAL / 不计战绩', async () => {
      await resetLive(page, { clock: 30 });
      await page.evaluate(() => { const g = window.__game; g.scores.BOS = 6; g.scores.HOU = 6; g.quarter = 4; g.clock = 0.05; });
      const br = await pollState(page, (s) => s.phase === 'break' || s.phase === 'over', 4000, 'q4');
      if (!br.ok || br.state.phase !== 'break') return bad(`未进入加时节间：phase=${br.state && br.state.phase}`);
      await skipBreak(page);
      await sleep(200);
      const ot = await getState(page);
      if (!(ot.phase === 'live' && ot.quarter === 5)) return bad(`未进入 OT live：phase=${ot.phase} q=${ot.quarter}`);
      const recBefore = ot.record || { wins: 0, losses: 0 };
      await page.evaluate(() => { window.__game.clock = 0.05; });
      const over = await pollState(page, (s) => s.phase === 'over' && s.overlays.includes('over'), 9000, 'ot-end');
      if (!over.ok) return bad(`OT 时钟归零后未结算：phase=${over.state && over.state.phase} clock=${over.state && over.state.clock}`);
      const s = over.state;
      const recAfter = s.record || recBefore;
      const titleOk = s.result.title === '平局收场';
      const kickerOk = s.result.kicker === 'OVERTIME · FINAL';
      const recOk = recAfter.wins === recBefore.wins && recAfter.losses === recBefore.losses;
      return titleOk && kickerOk && recOk
        ? ok(`title="${s.result.title}" kicker="${s.result.kicker}" 战绩不变 ${recAfter.wins}-${recAfter.losses}`)
        : bad(`title="${s.result.title}"(期望 平局收场) kicker="${s.result.kicker}"(期望 OVERTIME · FINAL) record ${JSON.stringify(recBefore)}→${JSON.stringify(recAfter)}`, { title: s.result.title, kicker: s.result.kicker, recBefore, recAfter });
    });

    /* ---------- 6. 扣篮命中率与两档 ---------- */
    let dunkStats = null;
    const runDunkTrials = (opts) => page.evaluate((o) => {
      const g = window.__game;
      const p = g.ctrl;
      if (!p) return { error: 'no ctrl' };
      for (const x of (g.teams.HOU || [])) if (x && x.pos) { x.pos.set(-9, 0, (x.index || 0) * 4 - 4); x.vel.set(0, 0, 0); x.state = 'idle'; x._dunk = null; }
      const N = o.N || 300;
      let makes = 0, dunked = 0, called = 0;
      const keys = new Set();
      const tierVals = {};
      for (let i = 0; i < N; i++) {
        g.phase = 'live'; g.clock = 30;
        if (typeof g.timeScale === 'number') g.timeScale = 1;
        if (typeof g._slowmoT === 'number') g._slowmoT = 0;
        p.state = 'idle'; p._dunk = null; p.jumpY = 0; p.charging = false; p.charge = 0;
        p.pos.set(10.65, 0, 0); if (p.vel) p.vel.set(0, 0, 0);
        if (o.defender) {
          const d = (g.teams.HOU || [])[0];
          if (d && d.pos) { d.pos.set(10.65 - 0.5, 0, 0.25); d.vel.set(0, 0, 0); d.state = 'idle'; d._dunk = null; }
        }
        if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(p);
        try { g.startDunk(p); } catch (e) { return { error: String(e && e.message || e), called, dunked, makes }; }
        called++;
        const d = p._dunk;
        if (d && typeof d === 'object') {
          dunked++;
          if (d.make) makes++;
          for (const k of Object.keys(d)) {
            keys.add(k);
            if (/tier|style|kind|type|power|slam|variant/i.test(k)) (tierVals[k] = tierVals[k] || new Set()).add(String(d[k]));
          }
        }
      }
      p._dunk = null; p.state = 'idle'; p.jumpY = 0;
      if (typeof g.timeScale === 'number') g.timeScale = 1;
      if (typeof g._slowmoT === 'number') g._slowmoT = 0;
      const tiers = {}; for (const k in tierVals) tiers[k] = Array.from(tierVals[k]);
      return { N, called, dunked, makes, prob: +(makes / Math.max(1, dunked)).toFixed(3), keys: Array.from(keys), tiers };
    }, opts);

    await runCheck('rules', 'rules.dunk-prob', '扣篮基础命中率约 0.55（空位、普通难度，N=300）', async () => {
      if (!probe.startDunk) return skip('缺少 startDunk');
      await resetLive(page, { px: 10.65, pz: 0, clock: 30, far: true });
      dunkStats = await runDunkTrials({ N: 300, defender: false });
      if (!dunkStats || dunkStats.error) return bad(`采样失败：${JSON.stringify(dunkStats)}`);
      if (dunkStats.dunked < 10) return skip(`startDunk 未设置 _dunk（dunked=${dunkStats.dunked}），接口可能已变更：keys=${JSON.stringify(dunkStats.keys)}`);
      const pr = dunkStats.prob;
      return pr >= 0.42 && pr <= 0.68
        ? ok(`makes=${dunkStats.makes}/${dunkStats.dunked} prob=${pr}（目标≈0.55）`, dunkStats)
        : bad(`扣篮命中率 ${pr}（${dunkStats.makes}/${dunkStats.dunked}）不在 0.42–0.68（目标≈0.55；旧版约0.9）`, { prob: pr, makes: dunkStats.makes, dunked: dunkStats.dunked, keys: dunkStats.keys });
    });

    await runCheck('rules', 'rules.dunk-tiers', '扣篮分普通/暴扣两档（空位与近身防守均出现对应档位）', async () => {
      if (!probe.startDunk) return skip('缺少 startDunk');
      const near = await runDunkTrials({ N: 160, defender: true });
      await resetLive(page, { px: -4.6, pz: 0, clock: 30, far: true });
      if (!near || near.error) return bad(`近身采样失败：${JSON.stringify(near)}`);
      const openTiers = (dunkStats && dunkStats.tiers) || {};
      const nearTiers = near.tiers || {};
      const keys = Array.from(new Set([...Object.keys(openTiers), ...Object.keys(nearTiers)]));
      const summary = {};
      for (const k of keys) summary[k] = { open: openTiers[k] || [], defender: nearTiers[k] || [] };
      const multi = Object.entries(summary).filter(([, v]) => new Set([...(v.open || []), ...(v.defender || [])]).size >= 2);
      if (multi.length) return ok(`两档可区分：${multi.map(([k, v]) => `${k} 空位=[${(v.open || []).join('/')}] 防守=[${(v.defender || []).join('/')}]`).join('; ')}；近身命中率=${near.prob}`, { summary, nearProb: near.prob });
      return skip(`未探测到两档标记（_dunk keys=${JSON.stringify(near.keys)}；空位 tiers=${JSON.stringify(openTiers)}；防守 tiers=${JSON.stringify(nearTiers)}）。建议 _dunk.tier='normal'|'slam' 或 _dunk.power 在防守压力下变为 true`);
    });

    /* ---------- 7. 慢动作期间 phase 计时不自锁 ---------- */
    await runCheck('rules', 'rules.slowmo-timer', '慢动作期间 phase 计时不自锁（buzzer/break 用真实时间）', async () => {
      const probeSlow = await page.evaluate(() => { const g = window.__game; return { slowmoT: typeof g._slowmoT === 'number', timeScale: typeof g.timeScale === 'number' }; });
      if (!probeSlow.slowmoT && !probeSlow.timeScale) return skip(`未探测到 _slowmoT / timeScale（候选键：${JSON.stringify(probe.timeScaleKeys)}），待美术/开发接入慢动作后启用`);
      await resetLive(page, { clock: 30 });
      await page.evaluate(() => {
        const g = window.__game;
        g.clock = 0.12;
        if (typeof g._slowmoT === 'number') g._slowmoT = 2.0; // 强制慢动作持续 2s 真实时间
        if (typeof g.timeScale === 'number') g.timeScale = 0.25;
      });
      const br = await pollState(page, (s) => s.phase === 'break' || s.phase === 'over', 6000, 'buzzer-under-slowmo');
      if (!br.ok) {
        await page.evaluate(() => { const g = window.__game; if (typeof g._slowmoT === 'number') g._slowmoT = 0; if (typeof g.timeScale === 'number') g.timeScale = 1; });
        return bad(`慢动作开启时时钟归零后未进 break/over：phase=${br.state && br.state.phase}`);
      }
      if (br.state.phase === 'over') {
        await page.evaluate(() => { const g = window.__game; if (typeof g._slowmoT === 'number') g._slowmoT = 0; if (typeof g.timeScale === 'number') g.timeScale = 1; });
        return ok('直接 over，计时未自锁');
      }
      const tStart = Date.now();
      const nxt = await pollState(page, (s) => s.phase === 'live', 7000, 'break-end-under-slowmo');
      const elapsed = Date.now() - tStart;
      await page.evaluate(() => { const g = window.__game; if (typeof g._slowmoT === 'number') g._slowmoT = 0; if (typeof g.timeScale === 'number') g.timeScale = 1; });
      if (!nxt.ok) return bad(`慢动作期间节间 ${elapsed}ms 内未恢复 live（phase=${nxt.state && nxt.state.phase}，疑似 breakTimer 被慢动作缩放）`);
      return ok(`慢动作下 buzzer→break→下一节 live；节间真实耗时 ${elapsed}ms（headless 低帧率，正常约 1.5–3s）`, { elapsed });
    });

    await runCheck('rules', 'rules.hot-state', '火热：同队连中 2 球→下次进攻 live 生效→该回合死球结束', async () => {
      const hasHot = await page.evaluate(() => { const g = window.__game; return !!(g.hot && typeof g.hot.BOS === 'boolean' && typeof g.hot.HOU === 'boolean'); });
      if (!hasHot) return skip('未探测到 game.hot={BOS:boolean,HOU:boolean}，无法断言火热状态');
      if (!probe.shootBall) return skip('缺少 shootBall，无法构造连续命中');
      const skipDead = async () => {
        await page.waitForFunction(() => window.__game.phase === 'dead', null, { timeout: 4000 });
        await page.evaluate(() => { const g = window.__game; if (typeof g.deadTimer === 'number') g.deadTimer = 0.02; });
        await page.waitForFunction(() => window.__game.phase === 'live', null, { timeout: 6000 });
        await sleep(120);
      };
      const bosScore = async () => {
        const s0 = await getState(page);
        await setFarOpponents(page);
        await page.evaluate(() => {
          const g = window.__game; const p = g.ctrl;
          if (p && p.pos) { p.pos.set(7.2, 0, 0); p.vel.set(0, 0, 0); p.state = 'idle'; p._dunk = null; p.jumping = false; }
          g.clock = 30;
          if (g.ball && typeof g.ball.attach === 'function') g.ball.attach(p);
          window.__origRandom = Math.random; Math.random = () => 0;
          g.shootBall(p, 0.78, true);
        });
        const t0 = Date.now();
        let s = s0;
        while (Date.now() - t0 < 5000) {
          await sleep(80);
          s = await getState(page);
          if (s.scores.BOS >= s0.scores.BOS + 2) break;
        }
        await page.evaluate(() => { Math.random = window.__origRandom || Math.random; });
        return s;
      };
      const turnover = async () => {
        // 等待当前进攻方 14s 时限归零：直接置 shotClock=0.02
        await page.evaluate(() => { const g = window.__game; g.clock = 30; g.shotClock = 0.02; });
        await page.waitForFunction(() => window.__game.phase === 'dead', null, { timeout: 4000 });
        const ind = await page.evaluate(() => ({ phase: window.__game.phase, next: window.__game.deadNextTeam, poss: window.__game.possTeam }));
        await skipDead();
        return ind;
      };
      const notes = [];
      await resetLive(page, { px: -4.6, pz: 0, clock: 30, far: true });
      // 1) BOS 命中 #1
      let st = await bosScore();
      if (st.scores.BOS < 2) return bad(`BOS 第一次命中未成功：scores=${JSON.stringify(st.scores)}`);
      await skipDead(); // → HOU 进攻
      let h = await getState(page);
      if (!(h.ball && h.ball.holder && h.ball.holder.team === 'HOU')) notes.push(`注意：第一球后球权=${h.ball && h.ball.holder && h.ball.holder.team}`);
      // 2) HOU 失误 → BOS 球权
      await turnover();
      h = await getState(page);
      if (!(h.ball && h.ball.holder && h.ball.holder.team === 'BOS')) return bad(`HOU 时限失误后球权应为 BOS，实际 ${h.ball && h.ball.holder && h.ball.holder.team}`);
      // 3) BOS 命中 #2（连中 2 球）
      st = await bosScore();
      if (st.scores.BOS < 4) return bad(`BOS 第二次命中未成功：scores=${JSON.stringify(st.scores)}`);
      const pendingState = await page.evaluate(() => ({ hot: window.__game.hot ? { ...window.__game.hot } : null, pending: window.__game._hotPending ? { ...window.__game._hotPending } : null, streak: window.__game._makeStreak ? { ...window.__game._makeStreak } : null }));
      await skipDead(); // → HOU 进攻（BOS 火热尚未生效）
      const afterMake2 = await page.evaluate(() => ({ hot: window.__game.hot ? { ...window.__game.hot } : null, phase: window.__game.phase, holder: window.__game.ball && window.__game.ball.holder ? window.__game.ball.holder.teamId : null }));
      // 4) HOU 失误 → BOS 下一次进攻 live
      await turnover();
      const act = await pollState(page, (s) => s.ball && s.ball.holder && s.ball.holder.team === 'BOS', 2000, 'bos-poss');
      let hotAtStart = await page.evaluate(() => ({ hot: window.__game.hot ? { ...window.__game.hot } : null, banner: (document.getElementById('banner-main') || {}).textContent || '', toast: (document.getElementById('toast') || {}).textContent || '' }));
      if (!hotAtStart.hot || !hotAtStart.hot.BOS) { await sleep(500); hotAtStart = await page.evaluate(() => ({ hot: window.__game.hot ? { ...window.__game.hot } : null, banner: (document.getElementById('banner-main') || {}).textContent || '', toast: (document.getElementById('toast') || {}).textContent || '' })); }
      // 5) BOS 该回合结束（时限失误死球）→ 火热结束
      await turnover();
      const ended = await pollState(page, (s) => s.phase === 'dead', 1500, 'dead');
      const hotAfterDead = await page.evaluate(() => ({ hot: window.__game.hot ? { ...window.__game.hot } : null, toast: (document.getElementById('toast') || {}).textContent || '' }));
      const ok1 = !!(pendingState.hot && pendingState.hot.BOS === false) && !!(hotAfterDead.hot && hotAfterDead.hot.BOS === false);
      const ok2 = !!(afterMake2.hot && afterMake2.hot.BOS === false);
      const ok3 = !!(hotAtStart.hot && hotAtStart.hot.BOS === true);
      const pass = ok1 && ok2 && ok3;
      return pass
        ? ok(`第2球后 pending=${JSON.stringify(pendingState.pending)}；HOU回合 hot.BOS=${afterMake2.hot && afterMake2.hot.BOS}；BOS下次进攻 hot.BOS=${hotAtStart.hot && hotAtStart.hot.BOS}（banner="${hotAtStart.banner}"）；BOS回合死球后 hot.BOS=${hotAfterDead.hot && hotAfterDead.hot.BOS}（toast="${hotAfterDead.toast}"）`, { pendingState, afterMake2, hotAtStart, hotAfterDead, notes })
        : bad(`火热时机不符：第2球后hot=${JSON.stringify(pendingState.hot)}；HOU回合=${afterMake2.hot && afterMake2.hot.BOS}；BOS下次进攻=${hotAtStart.hot && hotAtStart.hot.BOS}；死球后=${hotAfterDead.hot && hotAfterDead.hot.BOS}`, { pendingState, afterMake2, hotAtStart, hotAfterDead, notes });
    });

    await runCheck('rules', 'rules.newbie-hints', '新手三提示接口存在性（选择器建议 #coach-tip）', async () => {
      await resetLive(page, { clock: 30 });
      await sleep(800);
      const found = await page.evaluate(() => window.__smoke.findHints());
      if (!found.length) return skip('开局后未发现提示条；请提供稳定选择器（#coach-tip 或 [data-hint]），重叠检查在 layout 套件中自动启用');
      return ok(`发现提示条：${found[0].sel} "${found[0].text.slice(0, 20)}"`, { hints: found });
    });

    await runCheck('rules', 'rules.diag', '规则用例阶段无报错', async () => {
      const issues = diagAll(diag);
      return issues.length ? bad(issues.slice(0, 4).join(' ; ')) : ok('无报错');
    });
  });
}

/* ========================================================================== */
/* 主流程                                                                     */
/* ========================================================================== */
let serverChild = null;
function cleanupServer() {
  if (serverChild) {
    try { serverChild.kill('SIGTERM'); } catch (_) {}
    serverChild = null;
  }
}
process.on('SIGINT', () => { cleanupServer(); process.exit(130); });
process.on('SIGTERM', () => { cleanupServer(); process.exit(130); });

function writeReport(extra = {}) {
  const rs = REPORT.results;
  const counts = { pass: 0, fail: 0, skip: 0, total: rs.length };
  for (const r of rs) counts[r.status] = (counts[r.status] || 0) + 1;
  REPORT.counts = counts;
  REPORT.durationMs = Date.now() - T0;
  Object.assign(REPORT, extra);
  const json = JSON.stringify(REPORT, null, 2);
  writeFileSync(join(OUT_DIR, 'result.json'), json);
  if (REPORT.tag) writeFileSync(join(OUT_DIR, `result-${String(REPORT.tag).replace(/[^\w.-]+/g, '_')}.json`), json);
}

async function main() {
  console.log(`BOUNCE smoke | node ${process.version} | suites=${SUITES.join(',')} | out=${OUT_DIR}`);
  let prep = null;
  let browserInfo = null;
  try {
    prep = await prepareServer();
    REPORT.url = prep.url;
    REPORT.build = prep.build;
    if (!args.url) serverChild = prep.server;
    REPORT.notes.push('服务：' + (args.url ? `复用 --url ${prep.url}` : `独立端口 vite preview ${prep.url}`));

    const rec = (id, name, status, detail) => addResult('setup', id, name, status, detail);
    if (prep.build && prep.build.ran) rec('setup.build', 'npm run build', 'pass', `${(prep.build.ms / 1000).toFixed(1)}s，dist 已更新`);
    else rec('setup.build', 'npm run build', 'pass', `跳过（${args.url ? '--url' : '--skip-build'}）`);
    rec('setup.server', '静态服务就绪', 'pass', prep.url);

    browserInfo = await launchBrowser();
    const { browser } = browserInfo;
    REPORT.browser = browserInfo.exe;
    try {
      if (SUITES.includes('views')) { console.log('\n── views ──'); await suiteViews(browser, prep.url); }
      if (SUITES.includes('layout')) { console.log('\n── layout ──'); await suiteLayout(browser, prep.url); }
      if (SUITES.includes('keyboard')) { console.log('\n── keyboard ──'); await suiteKeyboard(browser, prep.url); }
      if (SUITES.includes('pause')) { console.log('\n── pause ──'); await suitePause(browser, prep.url); }
      if (SUITES.includes('touch')) { console.log('\n── touch ──'); await suiteTouch(browser, prep.url); }
      if (SUITES.includes('rules')) { console.log('\n── rules ──'); await suiteRules(browser, prep.url); }
    } finally {
      await browser.close().catch(() => {});
    }
  } catch (e) {
    const setup = !!(e && e.setup) || !prep || !browserInfo;
    REPORT.status = 'setup-failed';
    REPORT.error = trunc(e && e.stack ? e.stack : e, 2000);
    if (e && e.build) { REPORT.build = e.build; REPORT.build.ok = false; }
    addResult('setup', 'setup', '环境/构建/浏览器准备', 'fail', trunc(e && e.message ? e.message : e, 600));
    console.error(`\n[FATAL] ${trunc(e && e.message ? e.message : e, 1200)}`);
    cleanupServer();
    writeReport();
    printSummary();
    process.exit(2);
  }
  cleanupServer();
  const failed = REPORT.results.some((r) => r.status === 'fail' || r.status === 'skip');
  REPORT.status = failed ? 'failed' : 'passed';
  writeReport();
  printSummary();
  process.exit(failed ? 1 : 0);
}

function printSummary() {
  const rs = REPORT.results;
  const fail = rs.filter((r) => r.status === 'fail');
  const skip = rs.filter((r) => r.status === 'skip');
  console.log('\n================ SMOKE SUMMARY ================');
  console.log(`status=${REPORT.status} tag=${REPORT.tag || '-'} url=${REPORT.url || '-'} duration=${(REPORT.durationMs / 1000).toFixed(1)}s`);
  console.log(`PASS ${REPORT.counts.pass} | FAIL ${REPORT.counts.fail} | SKIP ${REPORT.counts.skip} | TOTAL ${REPORT.counts.total}`);
  if (fail.length) {
    console.log('\nFAIL:');
    for (const r of fail) console.log(`  ✗ ${r.id} — ${r.detail}`);
  }
  if (skip.length) {
    console.log('\nSKIP:');
    for (const r of skip) console.log(`  – ${r.id} — ${r.detail}`);
  }
  console.log(`\n结果 JSON：${join(OUT_DIR, 'result.json')}${REPORT.tag ? ` / ${join(OUT_DIR, 'result-' + String(REPORT.tag).replace(/[^\w.-]+/g, '_') + '.json')}` : ''}`);
  console.log(`截图目录：${SHOT_DIR}`);
  console.log('===============================================');
}

main().catch((e) => {
  try { REPORT.status = 'setup-failed'; REPORT.error = String(e && e.stack || e); addResult('setup', 'setup', '未捕获异常', 'fail', trunc(e && e.message || e, 400)); cleanupServer(); writeReport(); printSummary(); } catch (_) {}
  process.exit(2);
});

/* ==========================================================================
 * 给开发/Lead 的接口约定（smoke 依赖，均通过存在性探测；缺失时相关用例 SKIP 或 FAIL）
 * 1) window.__game（已有），字段：
 *    phase('menu'|'live'|'dead'|'break'|'over'), paused, clock, shotClock, quarter,
 *    scores{BOS,HOU}, possTeam, stats.{BOS,HOU}.{fga,fgm,blk,...}, record{wins,losses},
 *    ctrl, teams.{BOS,HOU}[], ball{state,holder,pos,vel,attach(),dropLoose(),launchPass()},
 *    input{joy,touchSprint,isSprinting(),clearEvents()}, deadNextTeam, breakTimer,
 *    timeScale（数值，慢动作乘数）, hot/hotTeam（火热状态，建议 {BOS:boolean,HOU:boolean}）,
 *    startGame(diff), shootBall(p,quality,human), startDunk(p), cancelAllCharges(), _computeFormation(team)
 * 2) startDunk(p) 后 p._dunk 对象：至少 { make:boolean }；两档请命名为 tier('normal'|'slam') 或类似字段。
 * 3) 新手提示条：请给提示容器稳定选择器 #coach-tip 或 [data-hint]（出现时才可见，最多 1 条同时可见）。
 * 4) 双态按钮：#shoot-label 文案与 #btn-shoot[aria-label] 同步；口径仅 live 且 HOU 持球为「抢断」。
 * 5) 结算页：#result-title / #result-kicker（平局收场 / OVERTIME · FINAL）。
 * 6) 画质：game.quality.level 或字符串（若存在会写入 perf 记录 detail）。
 * ========================================================================== */
