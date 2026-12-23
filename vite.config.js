import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * 两种交付形态：
 *   vite build                      → dist/         常规静态站点（含 public/ 静态资源）
 *   vite build --mode single        → dist-single/  自包含单文件 index.html（JS/CSS/favicon + GLB 模型全内联，无外部依赖、无 404）
 * 单文件模式关闭 publicDir，并在 closeBundle 中把 4 个 GLB（球员 base/parts + 场边道具/裁判）
 * 以 data URL 注入 window.__INLINE_MODELS，再拦截 fetch 让 GLTFLoader 透明拿到内联模型。
 */
const INLINE_MODELS = {
  'models/player_base.glb': 'public/models/player_base.glb',
  'models/player_parts.glb': 'public/models/player_parts.glb',
  'models/arena/arena_props.glb': 'public/models/arena/arena_props.glb',
  'models/arena/referee.glb': 'public/models/arena/referee.glb',
};

const FETCH_PATCH = `(function(){
  var M = window.__INLINE_MODELS || {};
  var keys = Object.keys(M);
  if (!keys.length || !window.fetch) return;
  var of = window.fetch;
  window.fetch = function(input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url && !/^(data|blob):/i.test(url)) {
        var p = url;
        try { p = new URL(url, location.href).pathname; } catch (e) {}
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i];
          if (p.endsWith(k) || url.endsWith(k)) return of.call(this, M[k], init);
        }
      }
    } catch (e) {}
    return of.call(this, input, init);
  };
})();`;

function inlineModelsPlugin() {
  return {
    name: 'bounce-inline-models',
    enforce: 'post',
    closeBundle() {
      const out = path.resolve(process.cwd(), 'dist-single/index.html');
      if (!fs.existsSync(out)) return;
      const map = {};
      for (const [key, rel] of Object.entries(INLINE_MODELS)) {
        const fp = path.resolve(process.cwd(), rel);
        if (!fs.existsSync(fp)) continue;
        map[key] = 'data:model/gltf-binary;base64,' + fs.readFileSync(fp).toString('base64');
      }
      const payload = JSON.stringify(map).replace(/</g, '\\u003c');
      const snippet = `<script>window.__INLINE_MODELS=${payload};${FETCH_PATCH}</script>`;
      let html = fs.readFileSync(out, 'utf8');
      if (html.includes('__INLINE_MODELS=')) return;
      const idx = html.indexOf('<script type="module"');
      html = idx >= 0 ? html.slice(0, idx) + snippet + html.slice(idx) : html.replace('</head>', snippet + '</head>');
      fs.writeFileSync(out, html);
    },
  };
}

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: single ? './' : '/',
    publicDir: single ? false : 'public',
    plugins: single
      ? [
          viteSingleFile({
            removeViteModuleLoader: true,
          }),
          inlineModelsPlugin(),
        ]
      : [],
    build: single
      ? {
          outDir: 'dist-single',
          emptyOutDir: true,
          cssCodeSplit: false,
          assetsInlineLimit: 100000000,
          chunkSizeWarningLimit: 2000,
        }
      : {
          outDir: 'dist',
          emptyOutDir: true,
        },
  };
});
