/** 小红书小工具构建专用存储：只用容器 Storage（window.xhs.miniTool）与内存缓存，不引用 localStorage。 */
const mem = Object.create(null);

function miniTool() {
  return (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) || null;
}

export function getItem(key, fallback = null) {
  return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
}

export function setItem(key, value) {
  const str = String(value);
  mem[key] = str;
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

export function hydrate(keys) {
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
