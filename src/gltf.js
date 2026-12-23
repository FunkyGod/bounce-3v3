/**
 * GLB 加载适配：普通网页走 GLTFLoader.loadAsync（网络/本地文件），
 * 小红书小工具离线包走 window.__BOUNCE_MODELS 内联 base64（由外部经典脚本注入），
 * 通过 GLTFLoader.parseAsync 解析，不发起 fetch/XHR。
 */
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const MODEL_KEYS = [
  'models/player_base.glb',
  'models/player_parts.glb',
  'models/arena/arena_props.glb',
  'models/arena/referee.glb',
];

function findInline(url) {
  if (typeof window === 'undefined' || !window.__BOUNCE_MODELS) return null;
  const map = window.__BOUNCE_MODELS;
  const clean = String(url || '').split('?')[0].split('#')[0];
  for (let i = 0; i < MODEL_KEYS.length; i++) {
    const k = MODEL_KEYS[i];
    if (clean === k || clean.endsWith('/' + k) || clean.endsWith(k)) {
      const data = map[k];
      if (typeof data === 'string' && data) return data;
    }
  }
  return null;
}

function base64ToArrayBuffer(b64) {
  const raw = b64.indexOf(',') >= 0 ? b64.slice(b64.indexOf(',') + 1) : b64;
  const bin = atob(raw);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

export function loadGLTF(url) {
  const loader = new GLTFLoader();
  const inline = findInline(url);
  if (inline) {
    return loader.parseAsync(base64ToArrayBuffer(inline), '');
  }
  return loader.loadAsync(url);
}
