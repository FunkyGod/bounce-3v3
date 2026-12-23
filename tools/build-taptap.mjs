#!/usr/bin/env node
/** 构建 TapTap Play 作品目录 platforms/taptap（经典脚本 + 内联模型的离线单页） */
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'platforms', 'taptap');
const ASSETS = path.join(OUT, 'assets');
fs.mkdirSync(ASSETS, { recursive: true });

const MODELS = [
  ['models/player_base.glb', 'public/models/player_base.glb'],
  ['models/player_parts.glb', 'public/models/player_parts.glb'],
  ['models/arena/arena_props.glb', 'public/models/arena/arena_props.glb'],
  ['models/arena/referee.glb', 'public/models/arena/referee.glb'],
];

await build({
  entryPoints: [path.join(ROOT, 'src/main.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome61'],
  minify: true,
  legalComments: 'none',
  define: { fetch: '__bounceNoNetwork' },
  banner: { js: 'var __bounceNoNetwork=function(){return Promise.reject(new Error("offline"));};' },
  outfile: path.join(OUT, 'app.js'),
  logLevel: 'warning',
});

await build({
  entryPoints: [path.join(ROOT, 'src/style.css')],
  bundle: true,
  minify: true,
  target: ['chrome61'],
  outfile: path.join(OUT, 'style.css'),
  logLevel: 'warning',
});
fs.appendFileSync(path.join(OUT, 'style.css'), '\n' + fs.readFileSync(path.join(ROOT, 'src/xhs-fallback.css'), 'utf8'));

const modelScripts = [];
for (const [key, rel] of MODELS) {
  const b64 = fs.readFileSync(path.join(ROOT, rel)).toString('base64');
  const name = key.replace(/^models\//, '').replace(/[\/.]/g, '-').replace('arena-', '') + '.js';
  const js = 'window.__BOUNCE_MODELS=window.__BOUNCE_MODELS||{};window.__BOUNCE_MODELS[' + JSON.stringify(key) + ']="' + b64 + '";\n';
  fs.writeFileSync(path.join(ASSETS, name), js);
  modelScripts.push('./assets/' + name);
}

const bridge = fs.readFileSync(path.join(ROOT, 'src/tap-bridge.js'), 'utf8');
fs.writeFileSync(path.join(OUT, 'tap-bridge.js'), bridge);
fs.copyFileSync(path.join(ROOT, 'src/xhs-icon.svg'), path.join(OUT, 'icon.svg'));

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace('<html lang="zh-CN">', '<html lang="zh-CN">');
html = html.replace(/<link\s+rel="icon"[\s\S]*?\/>/, '<link rel="icon" type="image/svg+xml" href="./icon.svg" />');
html = html.replace(/<link\s+rel="stylesheet"\s+href="\/src\/style\.css"\s*\/>/, '<link rel="stylesheet" href="./style.css" />');
const safeCss = `
    <style>
      :root { --tap-safe-t: 0px; --tap-safe-r: 0px; --tap-safe-b: 0px; --tap-safe-l: 0px; }
      /* 只按方向调整实际使用的边，避免 top+bottom 同时生效把容器拉满整屏 */
      @media (orientation: landscape) {
        #topbar { top: calc(10px + var(--tap-safe-t)) !important; right: calc(12px + var(--tap-safe-r)) !important; bottom: auto !important; }
        #joystick { left: calc(16px + var(--tap-safe-l)) !important; bottom: calc(14px + var(--tap-safe-b)) !important; }
        #touch-buttons { right: calc(14px + var(--tap-safe-r)) !important; bottom: calc(12px + var(--tap-safe-b)) !important; }
        #hud { bottom: calc(1.2cqw + var(--tap-safe-b)) !important; }
      }
      @media (orientation: landscape) and (max-height: 400px) {
        #joystick { left: calc(12px + var(--tap-safe-l)) !important; bottom: calc(10px + var(--tap-safe-b)) !important; }
        #touch-buttons { right: calc(10px + var(--tap-safe-r)) !important; bottom: calc(10px + var(--tap-safe-b)) !important; }
      }
      @media (orientation: portrait) {
        #topbar { top: auto !important; bottom: calc(10px + var(--tap-safe-b)) !important; right: calc(12px + var(--tap-safe-r)) !important; }
        #joystick { left: calc(20px + var(--tap-safe-l)) !important; }
        #touch-buttons { right: calc(20px + var(--tap-safe-r)) !important; }
      }
      @media (orientation: portrait) and (max-height: 680px) {
        #joystick { left: calc(14px + var(--tap-safe-l)) !important; }
        #touch-buttons { right: calc(14px + var(--tap-safe-r)) !important; }
      }
      @media (orientation: portrait) and (max-width: 350px) {
        #joystick { left: calc(12px + var(--tap-safe-l)) !important; }
        #touch-buttons { right: calc(12px + var(--tap-safe-r)) !important; }
      }
    </style>`;
html = html.replace('</head>', safeCss + '\n  </head>');
const scriptTags = [
  '<script src="xd-i18n.js"></script>',
  '<script src="tap-bridge.js"></script>',
  ...modelScripts.map((s) => `<script src="${s}"></script>`),
  '<script src="./app.js"></script>',
].join('\n    ');
html = html.replace(/<script\s+type="module"\s+src="\/src\/main\.js"><\/script>/, scriptTags);
if (html.includes('type="module"') || html.includes('/src/')) throw new Error('TapTap index.html 仍包含 module / src 引用');
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log('TapTap build done:', OUT);
