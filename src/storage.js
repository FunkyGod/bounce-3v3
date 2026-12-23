/**
 * 存储适配层：源码里不再直接读写 localStorage。
 * - 浏览器 / 普通网页：使用 localStorage。
 * - 小红书小工具容器（window.xhs.miniTool）：只使用容器 Storage API（异步），
 *   同步读取走内存缓存，容器/接口缺失时不回退到浏览器存储。
 */

const mem = Object.create(null);
const XHS_BUILD = typeof __XHS__ !== 'undefined' && __XHS__;

function miniTool() {
  return (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) || null;
}

function inXhs() {
  return XHS_BUILD || !!miniTool();
}

function hostStorage() {
  return (typeof window !== 'undefined' && window.__bounceHostStorage) || null;
}

export function getItem(key, fallback = null) {
  const hs = hostStorage();
  if (hs) {
    const v = hs.getItem(key);
    return v === null || v === undefined ? fallback : v;
  }
  if (XHS_BUILD) {
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
  }
  if (inXhs()) {
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
  }
  try {
    const v = window.localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (_) {
    return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
  }
}

export function setItem(key, value) {
  const str = String(value);
  mem[key] = str;
  const hs = hostStorage();
  if (hs) {
    try {
      hs.setItem(key, str);
      return true;
    } catch (_) {
      return false;
    }
  }
  if (XHS_BUILD || inXhs()) {
    const mt = miniTool();
    if (!mt || typeof mt.setStorage !== 'function') return false;
    try {
      const p = mt.setStorage({ key, data: str });
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return true;
    } catch (_) {
      return false;
    }
  }
  try {
    window.localStorage.setItem(key, str);
    return true;
  } catch (_) {
    return false;
  }
}

/** 进入页面时从容器 Storage 预热缓存；不阻塞超过 800ms，失败静默使用默认值 */
export function hydrate(keys) {
  if (hostStorage()) return Promise.resolve();
  const mt = miniTool();
  if (!mt || typeof mt.getStorage !== 'function') return Promise.resolve();
  const jobs = keys.map((key) =>
    Promise.resolve()
      .then(() => mt.getStorage({ key }))
      .then((res) => {
        if (res && typeof res.data === 'string') mem[key] = res.data;
      })
      .catch(() => {})
  );
  const timeout = new Promise((resolve) => setTimeout(resolve, 800));
  return Promise.race([Promise.all(jobs), timeout]);
}
