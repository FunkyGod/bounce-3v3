#!/usr/bin/env node
/** 生成小红书发布用 512×512 图标与 600×800 封面（基于实机截图合成） */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'release', 'xhs');
const shot = fs.readFileSync(path.join(ROOT, '.smoke', 'xhs-wide.png')).toString('base64');
const shotUri = 'data:image/png;base64,' + shot;

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 600, height: 800 }, deviceScaleFactor: 1 });

const coverHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:600px;height:800px;overflow:hidden;font-family:"Microsoft YaHei","PingFang SC",sans-serif;
  background:radial-gradient(circle at 50% 0%,#1c2a3d 0%,#0a1018 55%,#05080d 100%);color:#fff;position:relative}
.glow{position:absolute;left:50%;top:120px;width:560px;height:360px;margin-left:-280px;background:radial-gradient(ellipse,rgba(242,112,28,.30),transparent 68%);}
.top{position:relative;padding-top:44px;text-align:center}
.logo{display:inline-flex;align-items:center;gap:16px}
.ball{width:78px;height:78px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffb25e,#f2701c 55%,#b54a0c);
  position:relative;box-shadow:0 8px 28px rgba(242,112,28,.45)}
.ball:before,.ball:after{content:"";position:absolute;background:#411b02}
.ball:before{left:0;right:0;top:48%;height:5px}
.ball:after{top:0;bottom:0;left:48%;width:5px}
.ball i{position:absolute;inset:6px;border:4px solid #411b02;border-radius:50%}
.ball i:first-child{clip-path:ellipse(34% 100% at 50% 50%);}
h1{font-size:82px;line-height:1;font-weight:900;font-style:italic;letter-spacing:1px;color:#ffb14a;text-shadow:0 6px 0 #9c3d08,0 12px 30px rgba(0,0,0,.6)}
.sub{margin-top:10px;font-size:22px;letter-spacing:6px;color:#7fd0ff;font-weight:700}
.cn{margin-top:14px;font-size:21px;color:#e6eefc;font-weight:700;letter-spacing:2px}
.frame{position:relative;margin:30px auto 0;width:548px;height:308px;border-radius:20px;overflow:hidden;
  border:3px solid rgba(255,177,74,.75);box-shadow:0 22px 60px rgba(0,0,0,.65),0 0 0 8px rgba(255,177,74,.08)}
.frame img{width:100%;height:100%;object-fit:cover;display:block}
.badge{position:absolute;left:18px;top:16px;background:#f2701c;color:#1b0c00;font-weight:900;font-size:17px;
  padding:7px 14px;border-radius:999px;letter-spacing:1px;box-shadow:0 4px 14px rgba(0,0,0,.4)}
.pills{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:30px 42px 0}
.pill{padding:11px 20px;border-radius:999px;font-size:19px;font-weight:800;letter-spacing:1px;
  background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.16);color:#eef4ff}
.pill.hot{background:linear-gradient(180deg,#ff8a2c,#e45f0c);border-color:#ffb14a;color:#190a00}
.foot{position:absolute;left:0;right:0;bottom:36px;text-align:center;font-size:15px;letter-spacing:2px;color:#8fa3bd;font-weight:600}
</style></head><body>
<div class="glow"></div>
<div class="top">
  <div class="logo"><div class="ball"><i></i></div><div style="text-align:left"><h1>BOUNCE</h1></div></div>
  <div class="sub">3V3 ARCADE HOOPS</div>
  <div class="cn">横版 3D 街机篮球 · 手机竖屏也能打</div>
</div>
<div class="frame"><img src="${shotUri}"><div class="badge">实机画面</div></div>
<div class="pills"><div class="pill">4 节 × 40 秒</div><div class="pill hot">金球加时</div><div class="pill">火爆手感</div><div class="pill">扣篮慢动作</div></div>
<div class="foot">NORTHBAY PINES vs REDCLIFF FOXES · 原创 3D 街机篮球</div>
</body></html>`;
await page.setContent(coverHtml, { waitUntil: 'load' });
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, 'cover.png') });

await page.setViewportSize({ width: 512, height: 512 });
const iconHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:512px;height:512px;overflow:hidden;font-family:"Arial Black","Microsoft YaHei",sans-serif;
  background:radial-gradient(circle at 30% 20%,#223247 0%,#0b111a 58%,#04070b 100%);position:relative}
.stripe{position:absolute;left:-60px;right:-60px;top:310px;height:70px;background:linear-gradient(90deg,#f2701c,#ffb14a);transform:rotate(-8deg);opacity:.95}
.court{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(180deg,#1f7a4c,#0e4d2f);opacity:.85}
.court:before{content:"";position:absolute;left:50%;top:-82px;width:230px;height:230px;margin-left:-115px;border-radius:50%;
  border:9px solid rgba(255,255,255,.55);background:rgba(242,112,28,.18)}
.ball{position:absolute;left:50%;top:150px;width:220px;height:220px;margin-left:-110px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#ffc06f,#f2701c 52%,#a83f08);
  box-shadow:0 20px 48px rgba(0,0,0,.55),inset -16px -18px 0 rgba(90,24,0,.25)}
.ball:before,.ball:after{content:"";position:absolute;background:#3b1602;border-radius:4px}
.ball:before{left:0;right:0;top:48%;height:11px}
.ball:after{top:0;bottom:0;left:48%;width:11px}
.ring{position:absolute;inset:14px;border:11px solid #3b1602;border-radius:50%}
.ring.r1{clip-path:ellipse(38% 100% at 50% 50%)}
.ring.r2{clip-path:ellipse(100% 38% at 50% 50%)}
.title{position:absolute;left:0;right:0;top:40px;text-align:center;font-size:86px;line-height:1;font-style:italic;
  font-weight:900;color:#ffb14a;letter-spacing:1px;text-shadow:0 5px 0 #8f3606,0 10px 24px rgba(0,0,0,.6)}
.vs{position:absolute;left:0;right:0;top:395px;text-align:center;font-size:28px;font-weight:900;letter-spacing:7px;color:#fff;text-shadow:0 3px 10px rgba(0,0,0,.55)}
.tag{position:absolute;left:0;right:0;bottom:28px;text-align:center;font-family:"Microsoft YaHei",sans-serif;font-size:22px;font-weight:800;letter-spacing:4px;color:#ffe0b5}
</style></head><body>
<div class="court"></div><div class="stripe"></div>
<div class="title">BOUNCE</div>
<div class="ball"><div class="ring r1"></div><div class="ring r2"></div></div>
<div class="vs">3V3 HOOPS</div>
<div class="tag">街机篮球</div>
</body></html>`;
await page.setContent(iconHtml, { waitUntil: 'load' });
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(OUT, 'icon.png') });
await browser.close();
console.log('art written:', OUT);
