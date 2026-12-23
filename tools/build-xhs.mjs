#!/usr/bin/env node
/**
 * 小红书小工具离线包构建：
 *   node tools/build-xhs.mjs
 * 产物：
 *   dist-xhs/                        根目录 index.html 的静态站点
 *   release/xhs/bounce-3v3-1.0.0.zip 可上传 zip
 *
 * 与常规 Vite 构建的差异：
 *   - JS 用 esbuild 打包为经典 IIFE（无 type=module / import / export），目标 Chrome 61 / ES2017；
 *   - CSS 外置为 style.css；
 *   - 4 个 GLB 转为独立 base64 经典脚本（window.__BOUNCE_MODELS），运行时用 GLTFLoader.parseAsync 解析，不发 fetch；
 *   - 不使用内联脚本、无行内事件、无外部资源。
 */
import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist-xhs');
const ASSETS = path.join(DIST, 'assets');
const RELEASE = path.join(ROOT, 'release', 'xhs');

const MODELS = [
  ['models/player_base.glb', 'public/models/player_base.glb'],
  ['models/player_parts.glb', 'public/models/player_parts.glb'],
  ['models/arena/arena_props.glb', 'public/models/arena/arena_props.glb'],
  ['models/arena/referee.glb', 'public/models/arena/referee.glb'],
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(ASSETS, { recursive: true });
fs.mkdirSync(RELEASE, { recursive: true });

/* 1. JS：经典 IIFE，Chrome 61 / ES2017 */
await build({
  entryPoints: [path.join(ROOT, 'src/main.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome61'],
  minify: true,
  legalComments: 'none',
  define: { __XHS__: 'true', fetch: '__bounceNoNetwork' },
  banner: { js: 'var __bounceNoNetwork=function(){return Promise.reject(new Error("offline"));};' },
  outfile: path.join(DIST, 'app.js'),
  logLevel: 'warning',
  plugins: [
    {
      name: 'xhs-storage',
      setup(b) {
        b.onResolve({ filter: /^\.\/storage\.js$/ }, () => ({
          path: path.join(ROOT, 'src/storage-xhs.js'),
        }));
      },
    },
  ],
});
console.log('built dist-xhs/app.js', fs.statSync(path.join(DIST, 'app.js')).size, 'bytes');

/* 2. CSS：外置，附带 Chrome 61 基线回退 */
await build({
  entryPoints: [path.join(ROOT, 'src/style.css')],
  bundle: true,
  minify: true,
  target: ['chrome61'],
  outfile: path.join(DIST, 'style.css'),
  logLevel: 'warning',
});
const fallbackCss = fs.readFileSync(path.join(ROOT, 'src/xhs-fallback.css'), 'utf8');
fs.appendFileSync(path.join(DIST, 'style.css'), '\n' + fallbackCss);
console.log('built dist-xhs/style.css', fs.statSync(path.join(DIST, 'style.css')).size, 'bytes');

/* 3. 模型：每个 GLB 独立经典脚本，解码后均 < 1 MiB */
const modelScripts = [];
for (const [key, rel] of MODELS) {
  const fp = path.join(ROOT, rel);
  const b64 = fs.readFileSync(fp).toString('base64');
  const name = key.replace(/^models\//, '').replace(/[\/.]/g, '-').replace('arena-', '') + '.js';
  const js =
    'window.__BOUNCE_MODELS=window.__BOUNCE_MODELS||{};' +
    'window.__BOUNCE_MODELS[' + JSON.stringify(key) + ']="' + b64 + '";\n';
  fs.writeFileSync(path.join(ASSETS, name), js);
  modelScripts.push('./assets/' + name);
  console.log('embedded', key, '->', name, b64.length, 'chars');
}

/* 4. index.html：静态首屏 + 外置经典脚本 */
let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
html = html.replace(/<link\s+rel="icon"[\s\S]*?\/>/, '<link rel="icon" type="image/svg+xml" href="./icon.svg" />');
html = html.replace(/<link\s+rel="stylesheet"\s+href="\/src\/style\.css"\s*\/>/, '<link rel="stylesheet" href="./style.css" />');
const scripts = [...modelScripts.map((s) => `<script src="${s}"></script>`), '<script src="./app.js"></script>'].join('\n    ');
html = html.replace(/<script\s+type="module"\s+src="\/src\/main\.js"><\/script>/, scripts);
if (html.includes('type="module"') || html.includes('/src/')) {
  throw new Error('index.html 仍包含 module / src 引用，检查模板替换');
}
fs.writeFileSync(path.join(DIST, 'index.html'), html);
fs.copyFileSync(path.join(ROOT, 'src/xhs-icon.svg'), path.join(DIST, 'icon.svg'));

/* 5. 打包 zip（根目录直接是 index.html） */
const pkgVersion = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version || '1.0.0';
const zipPath = path.join(RELEASE, `bounce-3v3-${pkgVersion}.zip`);
const py = spawnSync(
  'python',
  [
    '-c',
    `
import os, zipfile, sys
root, out = sys.argv[1], sys.argv[2]
if os.path.exists(out): os.remove(out)
zf = zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9)
for base, dirs, files in os.walk(root):
    dirs.sort()
    for f in sorted(files):
        p = os.path.join(base, f)
        arc = os.path.relpath(p, root).replace(os.sep, '/')
        zf.write(p, arc)
zf.close()
print('zipped', out, os.path.getsize(out), 'bytes')
`,
    DIST,
    zipPath,
  ],
  { stdio: 'inherit' }
);
if (py.status !== 0) process.exit(py.status || 1);
console.log('DONE:', zipPath);
