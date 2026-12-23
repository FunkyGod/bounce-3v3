# BOUNCE smoke 自动化（tools/smoke.mjs）

只读产品源码的端到端冒烟与 P0 验收脚本。通过 Playwright（playwright-core + 系统/缓存 Chrome）驱动真实页面，用 `page.evaluate` 读取 `window.__game` 做状态断言、快进与受控注入。

## 用法

```bash
node tools/smoke.mjs                            # npm run build → 自动空闲端口 vite preview → 全量套件
node tools/smoke.mjs --tag baseline             # 另存 .smoke/result-baseline.json
node tools/smoke.mjs --url http://127.0.0.1:5173/   # 复用已有 dev/预览服务（跳过 build 与 preview）
node tools/smoke.mjs --only views,layout        # 只跑部分套件
node tools/smoke.mjs --skip-build               # 复用现有 dist
node tools/smoke.mjs --port 4180                # 指定 preview 端口
node tools/smoke.mjs --chrome "/path/to/chrome" # 指定浏览器
node tools/smoke.mjs --help
```

- 建议在 `package.json` 增加脚本：`"smoke": "node tools/smoke.mjs"`（由 Lead/开发 B 添加）。
- 退出码：`0` 全通过；`1` 有 FAIL 或 SKIP；`2` 环境失败（build/服务/浏览器，报告 `status=setup-failed`）。
- 产物：`.smoke/result.json`、`.smoke/result-<tag>.json`、`.smoke/shots/*.png`、`.smoke/build.log`。

## 套件

| 套件 | 内容 |
|---|---|
| `views` | 1280×720 / 390×844(触控) / 844×390(触控)：pageerror、console error、404、WebGL、phase、HUD/触控层、时钟递减、`renderer.info`（calls ≤150、tris ≤200k）、截图非黑（PNG 解码采样） |
| `layout` | 320×568、568×320、390×844、844×390：控件/记分牌包围盒重叠、中心 `elementFromPoint` 可点、出屏/页面溢出；新手提示条与顶部按钮/横幅/蓄力条/比分/触控按钮重叠（采样期间按住投篮以显示蓄力条）；小屏截图非黑 |
| `keyboard` | WASD / 方向键位移方向与阈值；Shift 冲刺（速度 + 体力）；空格蓄力→松手出手（fga/ball=shot）；K 传球（pass → 接球 → 切人） |
| `pause` | 暂停键（冻结时钟）→ 继续；Esc 与 P 的暂停/恢复；暂停取消蓄力+隐藏蓄力条；重开清零；返回标题→再开始 |
| `touch` | 390×844 与 844×390 各一遍：CDP 真实触控（`Input.dispatchTouchEvent`）摇杆拖动、投篮按住/松开、传球点按、冲刺按住（多指与摇杆并行）、摇杆+投篮多指；双态按钮文案时机（`投篮`/`抢断`）与 aria-label |
| `rules` | 压哨扣篮计分、压哨离手/补进计分、压哨进球后不回 live、下一节开球、出界归原进攻方、盖帽出界归防守方、接球 2.0m 吸附、金球加时文案/先得分即终场/20s 仍平结算、扣篮概率≈0.55 与两档、慢动作下 phase 计时不自锁、火热状态时机、新手提示接口探测 |

## 关键口径（已写入断言）

- 压哨：球离手即有效（含弹框补进）；扣篮以起跳为准；进球后等落定直接进 break/over，不得再回 live。
- 金球加时：先得分者胜；20s 仍平 → 标题「平局收场」、kicker「OVERTIME · FINAL」、不改战绩。
- 出界：归原进攻方；盖帽/争球出界归防守方。
- 接球：2.0m 吸附（负例取 4.5m，避免受“无输入自动迎球”影响）。
- 双态按钮：仅 `phase==='live'` 且 HOU 持球显示「抢断」，球飞行/死球/节间/暂停一律「投篮」。
- 火热：同队连中 2 球（期间无投失/失误）→ 该队下一次进攻 live 开始生效 → 至该回合结束（死球/球权转换）。
- 性能：calls ≤150、tris ≤200k（低档 ≤150k）、无 console error/404；真机 30fps 需真机验证。

## 对 __game / DOM 的接口约定

脚本均先做存在性探测；缺失时对应用例 SKIP 并给出原因，接入后自动生效：

- `window.__game`：`phase, paused, clock, shotClock, quarter, scores, possTeam, stats, record, ctrl, teams, ball, input, deadNextTeam, deadTimer, breakTimer, hot{BOS,HOU}, _hotPending, _makeStreak, _slowmoT, startGame(), shootBall(), startDunk(), cancelAllCharges(), _computeFormation()`。
- `ball`：`state, holder, pos, vel, flight, attach(), dropLoose(), launchPass()`。
- 扣篮：`startDunk(p)` 后 `p._dunk` 至少含 `{ make, power }`（`power` 为暴扣档布尔）。
- 新手提示条：当前 `#hint`（`ui.showHint/hideHint`），出现时可见且同时最多 1 条。
- 结算页：`#result-title` / `#result-kicker`。
- 画质：`window.__quality.getState()` → `{mode, tierKey, fps}`（用于 perf 记录）。
- 双态按钮：`#shoot-label` 文案与 `#btn-shoot[aria-label]` 同步。

## 基线

- `.smoke/result-baseline-wave1-dev-snapshot.json`：Wave 1 开发中快照基线（2026-12-23）。后续开发完成后重跑 `node tools/smoke.mjs --tag wave1-rc` 对比。
