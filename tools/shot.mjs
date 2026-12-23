import { chromium } from 'playwright-core';
const exe = process.env.CHROME || '/Users/gudaixin/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const url = process.argv[2] || 'http://localhost:5173/';
const out = process.argv[3] || '/tmp/game_title.png';
const w = +(process.argv[4] || 1280), h = +(process.argv[5] || 720);
const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle','--use-angle=metal','--enable-webgl','--ignore-gpu-blocklist'] }).catch(async e => {
  console.log('fallback headless shell', e.message.slice(0,80));
  return chromium.launch({ executablePath: '/Users/gudaixin/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell', args: ['--enable-webgl','--ignore-gpu-blocklist','--use-gl=swiftshader'] });
});
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: process.env.TOUCH === '1', isMobile: process.env.TOUCH === '1' });
const logs = [];
page.on('console', m => logs.push('[' + m.type() + '] ' + m.text()));
page.on('pageerror', e => logs.push('[pageerror] ' + e.stack));
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(2500);
if (process.env.ACTION === 'start') {
  await page.click('#btn-start');
  await page.waitForTimeout(1800);
}
await page.screenshot({ path: out });
console.log(logs.slice(0,30).join('\n'));
const info = await page.evaluate(() => ({ phase: window.__game?.phase, webgl: !!window.__game?.renderer?.getContext(), calls: window.__game?.renderer?.info?.render?.calls, tris: window.__game?.renderer?.info?.render?.triangles }));
console.log(JSON.stringify(info));
await browser.close();
