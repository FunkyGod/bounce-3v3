# BOUNCE 3v3 — 横版 3D 街机篮球

Vite + Three.js 的原创 3D 街机篮球游戏（3v3）：**强 Q 版球员 + 暖琥珀地板暗场球馆 + 扁平 HUD + 近半场跟随镜头**，手机竖屏优先、横屏自适应，纯程序化无外部素材，3D 角色与场边道具由 **Forma (Sculta) MCP** 建模导出。

![桌面实机](docs/screenshots/02-live-desktop.png)

**在线试玩：** https://bounce.funkygod.vip

PC 端开局后同样显示可点击的屏幕操作按钮：左侧移动摇杆（WASD / 方向键），右侧冲刺（Shift）、传球（E / K，防守时切人 E / K / F）、投篮（空格 / J，防守时抢断）；移动端只显示按钮与文字，不显示键盘键位提示。

| 手机竖屏 390×844 | 横屏 844×390 | 单文件版 |
| --- | --- | --- |
| ![竖屏](docs/screenshots/03-live-mobile-390x844.png) | ![横屏](docs/screenshots/04-live-landscape-844x390.png) | ![单文件版](docs/screenshots/05-singlefile-mobile.png) |

## 快速开始

```bash
npm install
npm run dev          # 本地开发 http://localhost:5173/
npm run build        # 常规站点 → dist/
npm run build:single # 自包含单文件 → dist-single/index.html（约 2 MB，GLB 全内联，可 file:// 直接打开）
node tools/smoke.mjs # 全量 106 项浏览器自动化验收
```

`dist-single/index.html` 可直接双击在浏览器打开（HTTP 与 `file://` 均已验证：单请求、0 报错、0 404）。

## 操作

| 动作 | 键盘 | 触控 |
| --- | --- | --- |
| 移动 | WASD / 方向键 | 左侧摇杆 |
| 冲刺 | Shift | 冲刺键 |
| 投篮（按住蓄力，绿区松手最准） | 空格 / J（按住/松开） | 橙色投篮键 |
| 传球 | E / K | 传球键 |
| 切换防守球员 | F（防守时传球键同样切人） | 防守时传球键变「切人」 |
| 抢断 | 防守时按住空格 / J（同键变「抢断」） | 防守时投篮键变「抢断」 |
| 暂停 / 恢复 | Esc / P | 右上角暂停键 |
| 静音 | 右上角声音键 | 同左 |

- 4 节 × 40 秒，进攻时限 14 秒；平局进入 **金球加时**（先得分胜，上限 20 秒）。
- 同一队连中 2 球，下一次进攻回合进入 **火热状态**（绿区更宽 / AI 更准），回合结束失效。
- 扣篮为稀有演出：普通扣篮 / 暴扣两档，0.15 秒慢动作 + 镜头拉近；起跳前按住冲刺或防守压迫可触发暴扣。
- 画质四档（自动 / 高 / 中 / 低），自动档按开局 30 帧均 fps 判定并记忆；`?q=high|med|low|auto` 可临时覆盖调试。

## 特色

- **Forma 角色**：`player_base.glb` + 24 节点 `player_parts.glb`（4 发型、9 件五官 `Face_*`、护目镜/发夹/左右腕带/短袜/打底裤/肩条/腰环等），每人 8 draw calls 顶点色合批，6 人造型各异。
- **Forma 场边**：`arena_props.glb`（替补席+3 名坐姿替补、冰桶、水壶、毛巾、相机三脚架、奖杯、泡沫手掌、应援牌）与 `referee.glb`（Q 版裁判，6 关节待机动作）；顶点色合批后整套仅 7 draw calls，随画质档显示。
- **全合成音频**：WebAudio 音效 + 16 步 hip-hop/funk 节拍音乐，随比赛热度 90→104→118→128 BPM 分段，暂停淡出、静音独立 bus。
- **性能**：高画质桌面约 140 calls / 14.4 万 tris，竖屏约 123 calls / 14.3 万 tris（门槛 ≤150 calls / ≤200k tris）；低档 50–57k tris。

## 项目结构

```
src/
  main.js        入口、主循环、画面更新
  game.js        规则/状态机/输入/AI/镜头（4 节、金球、火热、扣篮、暂停等）
  character.js   球员对象、程序化动作与 Forma rig 接入
  models.js      Forma GLB 加载、减面、合批、材质/配饰映射
  court.js 球馆搭建（地板/篮架/观众/LED/灯光/道具接入）
  arenaProps.js  场边道具与裁判适配层（顶点色合批）
  textures.js    程序化贴图（地板、围挡、号码、观众等）
  fx.js          拖尾、残影、扣篮冲击、慢动作演出
  audio.js       合成音效 + 节拍音乐
  quality.js     画质自动分档与切换
  ui.js / style.css / index.html   HUD、菜单、触控界面
public/models/   Forma 建模导出的 GLB 与预览图
docs/            PRD、文案、圆桌纪要、验收截图 docs/screenshots/
tools/           smoke 自动化测试、截图脚本、模型检查页
```

## 验收

- 全量 smoke：**106 PASS / 0 FAIL / 0 SKIP**（桌面 1280×720、手机 390×844 触控、844×390 横屏、320×568 小屏；规则、暂停、键盘、提示布局、渲染性能、0 pageerror/404、截图非黑）。
- 截图与详细数据：`docs/screenshots/`、`docs/discussion-summary.md` 第七节。

## 说明与已知限制

- 程序化 / Forma 资产均无外部版权素材；GLB 为二进制 glTF 2.0，由 Forma (Sculta) 建模导出。
- 音乐仅做调度与增益数值验证，未做真人听感调音；真机自动画质分档建议实测确认。
- 场边道具位于近侧围挡带，当前近半场镜头下多在画面边缘之外（球到角落或横屏时可见）。
- `window.__game` 与 `?q=` 调试入口保留供自动化测试使用。
