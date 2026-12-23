import { chromium } from 'playwright-core';
const exe = '/Users/gudaixin/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const browser = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
const logs = [];
page.on('console', (m) => logs.push('[' + m.type() + '] ' + m.text()));
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message));
await page.goto(process.argv[2] || 'http://127.0.0.1:5173/tools/model-check.html', { waitUntil: 'load', timeout: 60000 });
try {
  await page.waitForFunction(() => window.__result, { timeout: 25000 });
  console.log(JSON.stringify(await page.evaluate(() => window.__result), null, 2));
} catch (e) {
  console.log('RESULT_TIMEOUT', String(e).slice(0, 200));
}
if (logs.length) console.log(logs.join('\n'));
await browser.close();
