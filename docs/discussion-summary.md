# BOUNCE 圆桌讨论纪要（第 1–2 轮汇总）

> 项目：`/Users/gudaixin/Code/game_3d_basketball`（Vite + Three.js 3V3 街机篮球）
> 参与：产品&需求（worker-3）、美术 A（worker）、美术 B（worker-2）、开发 A（developer）、开发 B（developer-2）、测试（tester）
> 本纪要用于确认共识、待拍板项与实现排期；确认后进入实现阶段。
>
> **用户已确认（2026-12-23）**：① 镜头 = 近半场跟随；② 整体美术方向 = 按推荐执行（强 Q 版约 2.3 头身 + 暖琥珀地板/暗场灯光 + 扁平 HUD + P1 纯蓝标识）；③ 扣篮定位 = 稀有演出（命中概率 0.9→0.55 + 0.15s 慢动作/拉近 12%，普通扣篮与暴扣两档）。全部高影响项已拍板，进入 Wave 1 实现。

## 一、已达成共识（拍板口径）

### 玩法与规则
- 保持 **3v3**（不做 5v5；预算 M–L、渲染 +67%、挤占竖屏可读性）。
- **BOS 固定攻右**；绿区只在 BOS 持球蓄力时出现，防守时投篮键变为抢断。
- **4 节 × 40s**、死球 0.9s、节间 1.5s、整局约 3 分钟；焦虑/压哨节奏更快。
- 加时改 **金球制**：先得分者胜、上限 20s（20s 后仍平按平局结算，不计战绩胜负）。
- 进攻时限保持 **14s**，低于 4s 记分牌变红闪烁。
- **压哨口径**：球离手即有效（含弹框补进）；扣篮以起跳为准；统一等球权落定再进 break；清零下节元数据。
- **出界简化**：归原进攻方；争球/盖帽出界归防守方。
- **抢断**：AI 只判定一次（`aiSteal` 直接作为成功率）；玩家固定 52% 左右；抢断成功立即 idle。
- **接球**：接受 2.0m 自动吸附，切人缓冲 1.6 并加 0.25s 冷却；传球不吞输入。
- **体力**：加疲劳锁，禁止无限冲刺。
- **蓄力**：绿窗 0.34–0.56s，满格轻罚 −0.16；不做“卡了必进”补偿；仅加 pointerup 时间戳与 0.15s 预输入。
- **难度**：数值为主 + 轻战术差异；AI 蓄力偏离/贴绿区只用于简单/困难，普通档中性；远三收益不超过 5m 两分。
- **火热状态**：双方对称触发（任一方连中 2 球），持续一次死球；玩家绿窗 +20%，AI `aiShot` +0.05（上限 0.9）。
- **板上区域**：球员 x 限制在 ±12.2 内，补篮板背面碰撞，双向撞板。

### 视觉、性能与交付
- **画质分档**：默认自动分档 + 手动（高/中/低），标题页/暂停页可切换并记忆；低端可降观众到 240、DPR 1、关 AA、地板 1024、2 灯；**角色/球/篮筐/记分牌不降**。
- **性能门槛**：calls ≤150、tris ≤200k（低档 ≤150k）、真机竖屏 30fps、无 console error/404、M4 桌面 ≥55fps。
- **移动端**：竖屏优先 + 横屏自适应，不硬锁；使用 `100dvh/svh`、`safe-area-inset`；`blur` 释放按键；WebAudio 回前台 `resume`；无 WebGL 给提示页；摇杆避开 iOS 边缘返回手势。
- **交付**：`dist` 站点为主 + `vite-plugin-singlefile` 单文件 HTML 版；不强制 `file://` 双击。
- **绝杀慢动作**：只乘 `timeScale`，phase 计时（deadTimer/breakTimer/buzzerWait）必须用未缩放 dt。
- **新手引导**：开局第一回合场景内悬浮提示教三件事（移动 → 篮下扣篮 → 绿区蓄力松手），不做独立教程页。
- **节拍音乐**：WebAudio 前瞻调度（0.2s lookahead），hype 分段改 tempo；不要每帧建节点。
- **3D 建模**：统一使用 Forma（`ghost_id: forma-mcp`）；地板纹理、文字、logo、围挡字、记分牌继续用 Canvas/DOM。

## 二、推荐默认值（需用户最终确认）

1. **镜头改为“近半场跟随”**（美术 B）：`elev 22°、viewW 23、fov 26`，`targetY 1.6、targetZ -1.0`，`camFocus 0.6 / clamp ±5.5`、平滑 4.5。地板纵深占帧高约 55–60%，只露一端篮筐，球员大 ~1.5×；代价是远端队友/远端篮筐可能出画（球在端线时 focal 拉到 ±5.5）。
2. **角色造型走强 Q 版**（美术 A）：约 2.3 头身、大鞋、扁平色块；头半径 0.29→0.36（总高约 1.6，含发 ≤1.65），球半径 0.13→0.17；五官（眼白+瞳孔+腮红）由 Three.js 画布贴图实现；发型 5 种（afro/short/slick/braids/pony）。
3. **配色**：BOS 绿 `#0f8a4f` / 亮绿 `#39ff8a`；HOU 红 `#d23232`；P1 标识与脚下光环改纯蓝 `#2f8cff`（对齐 HUD 蓝）；HUD 红蓝底按参考图：HOU 蓝底、BOS 红底；球场地板基色 `#C08A55`、绿漆 `#1E7A4A`、围挡 `#0F5F3F`、篮架主绿 `#0F7A5F`、圈 `#FF6A1A`。
4. **扣篮演出与难度**（美术 A）：保留 0.15s 慢动作 + 拉近 12%（不改输入判定）；命中概率 0.9→0.55，分普通扣篮与暴扣两档；起手 0.2s 后可被切球；震屏 0.35。
5. **HUD 层级**：保持“大号比赛钟 + 小字节次/进攻时限”（与参考图 3.1 / 2nd / 00:04 一致）；扁平斜切色块、1.5px 白描边、宽 42%（max 520px）、时钟字号为比分的 1.1×；`quarter/shotclock` 手机端 ≥8px。
6. **篮架/观众是否接 Forma GLB**：Forma 产物作资产来源，接入需按节点名映射材质并翻 z 轴（见 Forma 节）；原型阶段可先保留现有程序化几何 + 参数调优，GLB 接入放在美术/表现第二波。
7. **火热/绝杀尺度**（美术 B）：中夸张、短促、不挡操作；火热 LED 亮 ×1.5 交替 2Hz、观众摇摆 ×1.6、地板光斑 0.18→0.30、记分块 2px 金边；绝杀 timeScale 0.5× ≤1.2s、曝光 1.12→1.35、观众起立、镜头推近 1.05×，命中白闪 0.6s + 记分牌抖 4px + 彩带 120 片，总演出 ≤2.5s。

## 三、待用户拍板的 3 个高影响项

1. **镜头**：近半场跟随（推荐） vs 保留现在“全场全知”远机位（两篮同屏，但角色小、平）。
2. **整体美术方向**：强 Q 版 2.3 头身 + 参考图暖琥珀地板/暗场/扁平 HUD（推荐） vs 保留现模型比例与 UI 风格、只做小幅调优。
3. **扣篮定位**：改稀有两档（0.55 概率 + 慢动作/拉近，推荐） vs 保持现在几乎每扣必进（0.9）的爽快路线。

## 四、实现工单（按文件所有权）

### 开发 A（`src/game.js` 规则段、`src/ball.js`、`src/input.js`、`src/config.js`）
1. **压哨状态机**（M）：`_quarterEnd/_handleScore`；break 拆 `clock→pending→resolve`；离手/扣篮起跳有效、弹框补进、等落定；清元数据。
2. **边界碰撞**（S）：`_integratePlayers`、Ball；x≤12.2、板后不可达、双向撞板、按 14.0/7.5 出界。
3. **金球 + 出界**（S）：OT 先得分即终场、20s 上限；出界归原进攻方、盖帽出界归防守方。
4. **抢断/体力/暂停**（S）：单次判定、疲劳锁、抢断即 idle、暂停取消蓄力（`game.togglePause` + `input.clearTransient` + UI 隐藏 meter）、Esc/P 恢复暂停。
5. **平衡 + 火热 + 扣篮干扰**（M）：远三 ≤5m 两分；easy≥70%/hard≤45%；普通档中性；扣篮起手 0.2s 可被切。
6. **接球/切控/假动作**（M）：2.0m 吸附、切控缓冲 1.6、假投真传不吞键。

### 开发 B（`src/character.js` 性能、`src/court.js`、`src/ui.js`、`src/style.css`、`src/main.js`、`src/audio.js`、构建与交付）
1. 合批 + 降灯（M）：每球员按材质合并静态件（31→约 10），灯 6→3；calls ≤150。
2. 画质分档（M）：低/中/高；观众 575/360/240、头/发 8×6/8×5/6×4、地板 2048/1024/1024、DPR 2/1.5/1、AA 开/开/关、灯 4/3/2。
3. 观众节流 + 去每帧分配（S）：hype 阈值 0.25、30Hz 节流；投影矩阵仅 resize 更新；`_project/updateHud` 去每帧对象分配；meter 用 transform。
4. `hud.js` 抽取 + HUD 扁平化（M）。
5. 移动端基础（S）：`100dvh`、safe-area、blur 释放、contextlost 兜底、favicon、WebAudio 回前台 resume、无 WebGL 提示。
6. 产品表现 P0（M）：新手三提示、WebAudio 节拍音乐随 hype 变速、绝杀演出、MVP/结算；`fx` 复用不加灯。

### 美术 A（`src/fx.js`、`src/models.js` + Forma 角色/球/发型资产）
- 强 Q 版人偶（素头、圆角鞋头、关节原点归零：Head=颈根、Arm=肩、Leg=髋、Shoe/Sole 并入 Leg；+Y 上、+Z 前）、篮球 r=0.17 带球缝、5 种发型、发带/护臂/护膝、总高约 1.6。
- 程序化动画增强：脚步按位移累积相位、运球绑定、下蹲/落地挤压、顿帧、彗星拖尾带、残影、扣篮慢动作演出、三态动作（被抢断/盖帽扇球/庆祝）、P1 蓝盾与光环、蓄力甜区弧光。

### 美术 B（`src/textures.js` + Forma 场景资产）
- 地板重绘（`#C08A55` 基色 + 3 条斜向高光 + 深板缝）、围挡文字 bug 修复（`textures.js:320-328` 两段字重叠成 BOSTOGELTICS）、绿漆调深。
- 灯光暗场化：Hemi 0.35、key 2.2、fill 0.25、warm 10、台阶 `#080b10`、雾 30/72、地面光斑 0.18；不加 shadowMap。
- 镜头/竖屏布局/HUD 视觉参数按第二节；LED 高 0.62→1.0、红蓝交替；观众分层。
- Forma 场景资产（篮架 8 件、观众原型 4 件、LED 3 件）维护与规格。

### 测试（`tools/smoke.mjs` 等测试工具，不改产品源码）
- 5 分钟 smoke：build → 三视口（1280×720、390×844 触控、844×390）查 pageerror/console error/404、WebGL 与 info 门槛（calls≤150、tris≤200k）、点开始后 phase=live、模拟摇杆/投篮断言球权与出手、时钟递减、截图非黑。
- P0 用例：暂停/恢复（Esc/P）、压哨扣篮计分、压哨进球后不再回 live、出界球权、接球 2.0m、金球加时、火热触发率（AI 代打 30 局 ≥70% 对局 1–2 次）、真机竖屏 320–390 帧率/误触/蓄力成功率、串流延迟下绿区命中率。
- 真机必测：安全区、多指、后台切回暂停、首次点击出声、横竖屏旋转、iOS 回弹缩放、低端机帧率。

## 五、执行波次与文件所有权（禁止并发改同一文件）

- **Wave 0（讨论）**：已完成。
- **Wave 1（玩法正确性 + 移动端基础）**：开发 A 修 P0 规则（工单 1–4）；开发 B 做观众节流/合批/降灯/画质档/移动端基础（不碰 `game.js` 规则段）；美术 B 改 `textures.js` 地板/围挡（与 B 协商，B 不同时改 `textures.js`）；测试写 smoke 脚本。`character.js` 由开发 B 完成合批后，顺序交美术 A 接入 Forma 模型（不并发）。
- **Wave 2（产品表现 P0 + 美术升级）**：开发 A 工单 5–6（平衡/火热/接球）；开发 B 做提示/音乐/绝杀演出/MVP/HUD 扁平化；美术 A 推进动作/拖尾/扣篮演出与 Forma 人偶 v2；美术 B 做灯光/镜头/观众分层。
- **Wave 3（QA 与打包）**：测试跑 smoke + 真机项；开发 A/B 修缺陷；开发 B 出 `dist` + singlefile 单文件；Lead 集成验收。

## 六、Forma 产物与管线记录

- `public/models/player_base.glb`：Lead 代跑（美术 A 规格），17 网格节点、16,942 tris、8 材质名（M_Skin/M_Ball/M_Trim/M_Hair/M_Shoe/M_Shorts/M_Sole/M_Jersey）、267 KB；`GLTFLoader` 实测加载通过，Y-up、总高 1.82（含发）、脚底 Y≈0。
- `public/models/player_preview.png`、`player_preview_iso.png`。
- `public/models/artb_arena_proto.glb`：美术 B 的 15 件场景原型，15 mesh / 1,590 tris / 41.7 KB，GLTFLoader 解析通过；坑：GLB 不带材质/顶点色，需按节点名映射；导出 Z 轴与游戏相反，需 `rotation.y=π` 或重导。
- **注意：Forma 场景是跨 Worker 共享的**（2026-12-23 实测两名美术同时在线时零件会出现在同一场景）；不要 reset 场景，多人并行时导出后必须按节点白名单用 GLTFLoader+GLTFExporter 过滤（本次已据此把球员 parts 与 arena 资产分别过滤为干净 GLB）。
- 注意：Forma `eval` 的 `out` 相对路径落在系统临时目录 `/var/folders/.../forma-mcp/`，交付物请用工作区绝对路径导出。

## 七、Wave 1–2 交付记录（2026-12-23）

### 交付物
- `dist/`：静态站点版（`npm run build`），含 `models/` 下全部 GLB；`npm run preview` 预览。
- `dist-single/index.html`：自包含单文件版（`npm run build:single`），**1.997 MB**（gzip 约 1.4 MB）；JS/CSS/favicon 与 4 个 GLB 全部内联（`window.__INLINE_MODELS` + fetch 拦截），HTTP 与 `file://` 均单请求可玩、0 404、0 console error。
- 源码：Vite + Three.js，无外部素材；运行 `npm run dev`。

### Forma 资产（全部由 Forma MCP 建模导出）
- `public/models/player_base.glb`（17 节点 / 14,638 tris / 244 KB）：Q 版球员基础体。
- `public/models/player_parts.glb`（24 节点 / 24,886 tris / 502 KB；旧版 `player_parts_v2.glb` 备份）：4 发型（short/slick/braids/pony，braids 降至 2,614 tris、slick 去下巴片）、9 件 `Face_*`（眼白/瞳孔/眉/腮红/嘴）、10 件配饰（headband/goggles/hairpin/wristband_L/R/sock/legging/knee/arm）与 `Torso_shoulder`/`Shorts_belt`。
- `public/models/arena/arena_props.glb`（56 节点 / 1,980 tris / 128 KB）：替补席+3 名坐姿替补、冰桶、水壶、毛巾、相机三脚架、奖杯、泡沫手掌、应援牌。
- `public/models/arena/referee.glb`（24 节点 / 872 tris / 39.8 KB / 高 1.48m）：Q 版裁判，6 个可动关节组。
- `src/arenaProps.js`：顶点色合批适配层——静态道具 1 mesh + 裁判 6 mesh = 7 draw calls / 2,148 tris；按画质档显示（高 8 件/中 6 件/低 3 件 + 裁判）；加载失败静默返回 null；`court.js` 在 `setQuality` 按 tier 懒加载并驱动裁判待机。
- 角色渲染：每人 7 个刚体顶点色 toon 网格 + 1 号码曲面 = 8 draw calls，共用 1 个顶点色材质；6 人全部使用 Forma 模型，9 件 `Face_*` 优先替代程序化五官，v3 新配饰已上身（BOS#33 hairpin/肩条/腰环、BOS#0 腕带+短袜、BOS#7 腕带+发带、HOU#24 护目镜+打底裤、HOU#1 发带+短袜、HOU#34 braids+护膝/肩条/腰环）。

### 功能完成清单（Wave 1 + Wave 2）
- 规则：4×40s、14s 进攻、金球 OT 20s 平局、死球 0.9s、节间 1.5s、压哨离手有效/扣篮起跳有效、出界归原进攻、抢断 52%/AI 单判、疲劳锁、火热双方对称、扣篮两档 0.55+慢动作、绿窗 0.34–0.56s、假投真传、接球吸附 2.0m、切控缓冲。
- 表现：Forma 角色与场边道具/裁判、近半场跟随镜头、暖琥珀地板+暗场灯光+LED 红蓝交替、扁平 HUD（HOU 蓝左/BOS 红右）、双态键（投篮/抢断）、新手三提示、彗星拖尾/残影/扣篮冲击/星级/慢动作、结算页 MVP 行。
- 音频：WebAudio 全合成 SFX + 16 步 hip-hop/funk 节拍音乐（90/104/118/128 BPM 随 hype 分段，独立 bus、暂停淡出/唤醒、静音）。
- 画质：自动/高/中/低四档 + localStorage 记忆 + `?q=` 调试；观众分档/30Hz 节流、地板 2048/1024、DPR/AA/灯光分档；WebGL 丢失/无 WebGL 提示。
- 移动端：竖屏优先 + 横屏自适应、`100dvh/svh`、safe-area、多指触控、摇杆避让 iOS 边缘、触控按钮 aria 同步。

### 验证结果
- `node tools/smoke.mjs --tag wave2-rc`：**PASS 106 / FAIL 0 / SKIP 0**（含三视口加载、触控、键盘、暂停、规则用例、layout/hint、自动/low calls 127–142、tris 52–57k、截图非黑、0 pageerror/404）。结果见 `.smoke/result-wave2-rc.json`，截图在 `.smoke/shots/`。
- high 画质（Playwright，dev server，1280×720）：117–124 calls / 13.9–14.3 万 tris；390×844：128–150 calls / 13.7–14.7 万 tris（随动画/提示抖动，门槛 ≤150/≤200k 满足；竖屏 high 余量较小，建议后续再挤 5–10 calls）。
- 单文件版：`dist-single/index.html` 1.997 MB，`file://` 直接打开与 HTTP 均单请求、live、`getArenaProps()` 非空、0 报错。

### 已知遗留/风险
1. 音乐只做了数值/频谱式验证，未做真人听感调音（音量平衡可调 `audio.js` 音乐 bus 0.11–0.16）。
2. 自动画质在 headless 被判 low（rAF 限速）；真机帧率与自动落档仍需真机复测。
3. 竖屏 high 档 calls 接近 150（当前 144–150）；默认自动/推荐档通常落 low/med，有余量。
4. 角色嘴型为实心小椭圆、眉眼用发色；`Hair_braids` 2,614 tris 略超 2,500 目标但已减面 70%。
5. 场边道具位于近侧围挡带 x≈±12–15，1280×720 当前近半场镜头下多在画面边缘之外（球到角落或横屏可见），后续可按镜头构图内移或减少低价值道具。
6. `window.__game` 仍全局暴露（供 smoke/调试），`?q=` 调试参数保留。
7. 后续若做 Wave 3（P1）：假投真传/空接/挡拆、连击演出、快速 2 节、分享战绩、PWA、道具镜头内移；Worker 图片数量每轮需控制在 1–2 张新截图并在波次间压缩上下文（曾触发 32 张上限 400）。
