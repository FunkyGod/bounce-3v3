import { Input } from './input.js';
import { AudioSys } from './audio.js';
import { UI } from './ui.js';
import { Game } from './game.js';
import { Quality } from './quality.js';
import { hydrate } from './storage.js';

const input = new Input();
const audio = new AudioSys();
const ui = new UI();
const canvas = document.getElementById('game');

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (_) {
    return false;
  }
}

let game = null;

async function boot() {
  // 小工具容器：先从容器 Storage 预热记录与画质设置；普通浏览器立即返回
  await hydrate(['bounce-record', 'bounce-quality']);

  if (hasWebGL()) {
  try {
    game = new Game({ canvas, input, audio, ui });
  } catch (e) {
    console.error('[BOUNCE] WebGL init failed', e);
    game = null;
  }
}

if (!game) {
  // 无 WebGL / 上下文创建失败：显示兜底提示页，不显示标题菜单
  document.getElementById('overlay-title')?.classList.add('hidden');
  document.getElementById('webgl-fallback')?.classList.remove('hidden');
  document.body.classList.add('no-webgl');
} else {
  // 画质分档：必须在 Game 创建后、首帧前初始化（不改 game.js）
  Quality.init(game);
  ui.bind(game, audio, input);
  input.onAnyKey = () => audio.init();
  // 方便调试
  window.__game = game;
  window.__quality = Quality;

  // WebGL 上下文丢失 / 恢复兜底（手机后台切回、显存紧张）
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault();
      try {
        if (['live', 'dead', 'break'].includes(game.phase) && !game.paused) game.togglePause();
      } catch (_) {
        /* ignore */
      }
      ui.toast('画面渲染中断，正在恢复…', 2500);
    },
    false
  );
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      try {
        game.resize();
      } catch (_) {
        /* ignore */
      }
      ui.toast('画面已恢复', 1600);
    },
    false
  );

  // 键盘 Esc/P 恢复暂停时同步唤回音乐（AudioSys 内部兜底；若 game.js 之后在 togglePause 里调 setHype 可省略）
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') {
      setTimeout(() => {
        if (!game.paused && ['live', 'dead', 'break'].includes(game.phase)) audio.wake();
      }, 0);
    }
  });

  // 切到后台自动暂停；回前台恢复音频上下文
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (['live', 'dead', 'break'].includes(game.phase) && !game.paused) {
        game.togglePause();
      }
    } else {
      audio.resume();
    }
  });

  game.startLoop();
}
}

boot();
