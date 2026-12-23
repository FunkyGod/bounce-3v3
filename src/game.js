import * as THREE from 'three';
import { COURT, TEAMS, ROSTERS, DIFFICULTY, PHYS, SHOT } from './config.js';
import { Character } from './character.js';
import { Ball } from './ball.js';
import { FX } from './fx.js';
import { buildArena } from './court.js';
import { getItem, setItem } from './storage.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const other = (t) => (t === 'BOS' ? 'HOU' : 'BOS');

function makeStats() {
  return {
    BOS: { fgm: 0, fga: 0, tpm: 0, tpa: 0, pts: 0, stl: 0, blk: 0 },
    HOU: { fgm: 0, fga: 0, tpm: 0, tpa: 0, pts: 0, stl: 0, blk: 0 },
  };
}

function loadRecord() {
  try {
    const r = JSON.parse(getItem('bounce-record', '{"wins":0,"losses":0}'));
    return { wins: r.wins | 0, losses: r.losses | 0 };
  } catch (_) {
    return { wins: 0, losses: 0 };
  }
}

export class Game {
  constructor({ canvas, input, audio, ui }) {
    this.canvas = canvas;
    this.input = input;
    this.audio = audio;
    this.ui = ui;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(26, 16 / 9, 0.5, 260);

    this.arena = buildArena(this.scene);
    this.fx = new FX(this.scene);
    this.ball = new Ball(this.scene);
    this.ball.onEvent = (type, data) => this._onBallEvent(type, data);

    // 球员
    this.teams = { BOS: [], HOU: [] };
    this.players = [];
    for (const teamId of ['BOS', 'HOU']) {
      ROSTERS[teamId].forEach((roster, i) => {
        const c = new Character({
          teamId,
          teamConf: TEAMS[teamId],
          roster,
          index: i,
          isUser: teamId === 'BOS' && i === 0,
          scene: this.scene,
        });
        this._resetRuntime(c);
        this.teams[teamId].push(c);
        this.players.push(c);
      });
    }

    this.ctrl = null;
    this._manualCtrl = null;
    this.diffKey = 'normal';
    this.conf = DIFFICULTY.normal;
    this.phase = 'menu';
    this.demoMode = false;
    this.paused = false;
    this.scores = { BOS: 0, HOU: 0 };
    this.stats = makeStats();
    this.quarter = 1;
    this.clock = COURT.quarterSeconds;
    this.shotClock = COURT.shotClock;
    this.possTeam = 'BOS';
    this.hype = 0.15;
    this._lastAudioHype = 0.15;
    this.shake = 0;
    this.camFocus = 0;
    this.titleT = 0;
    this.deadTimer = 0;
    this.deadNextTeam = null;
    this.deadFormation = null;
    this.breakTimer = 0;
    this.buzzerWait = 0;
    this._breakNextQuarter = 2;
    this._nextPossTeam = 'BOS';
    this._endAfterDead = false;
    this._shotInFlight = false;
    // ---- 压哨状态机 / 球权 / 火热 / 手感 / 镜头演出 ----
    this._buzzerPending = false;
    this._buzzerAlreadySounded = false;
    this._oobTo = null; // 盖帽/争球出界时的球权归属（防守方）
    this._ctrlCooldown = 0;
    this._shootBuffer = 0;
    this._now = performance.now();
    this._slowmoT = 0; // 扣篮慢动作剩余真实时间
    this._camKick = null; // 扣篮镜头拉近/偏移
    this.hot = { BOS: false, HOU: false };
    this._hotPending = { BOS: false, HOU: false };
    this._makeStreak = { BOS: 0, HOU: 0 };
    this._hint = this._newHintState();
    this._mvp = null; // 本场 MVP：{ team, number, points }
    this.record = loadRecord();
    this.ui.updateRecord(this.record);
    this._proj = new THREE.Vector3();
    this._lastT = performance.now();
    this._menuInited = false;

    // 尺寸响应
    this.stage = document.getElementById('stage');
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    window.addEventListener('orientationchange', () => setTimeout(this._onResize, 150));
    if (window.ResizeObserver) {
      try {
        new ResizeObserver(this._onResize).observe(this.stage);
      } catch (_) {
        /* ignore */
      }
    }
    this.resize();

    // Esc/P 同步切换暂停：暂停中也能立即恢复，不依赖帧循环消费事件
    this.input.onPause = () => {
      if (['live', 'dead', 'break'].includes(this.phase)) this.togglePause();
    };
    this.ui.showScreen('title');
    this.ui.showHud(false);
    this.ui.setPauseButtonVisible(false);
    this.ui.setTouchVisible(false);

    this._setupTitleScene();
  }

  _resetRuntime(c) {
    c.vel.set(0, 0, 0);
    c.pos.set(0, 0, 0);
    c.hasBall = false;
    c.charging = false;
    c.charge = 0;
    c.chargeTarget = 1.07;
    c.humanCharge = false;
    c.state = 'idle';
    c.actionT = 0;
    c.actionDur = 1;
    c.jumpY = 0;
    c.stamina = 100;
    c._wantVx = 0;
    c._wantVz = 0;
    c._noPickup = 0;
    c._stealCooldown = 0;
    c._trailAcc = 0;
    c._dribPrev = 0;
    c._contestT = 0;
    c._dunk = null;
    c._sprinting = false;
    c._exhausted = false;
    // 本场个人数据（MVP / 平分决胜用）
    c.points = 0;
    c.fgm = 0;
    c.fga = 0;
    c.ai = {
      think: 0.3 + Math.random() * 0.4,
      handleThink: 0.3 + Math.random() * 0.3,
      cutT: 0,
      cutThink: 2 + Math.random() * 2,
      stealT: 0.5 + Math.random() * 0.6,
      driveSide: Math.random() < 0.5 ? 1 : -1,
    };
  }

  resize() {
    const w = this.stage.clientWidth;
    const h = this.stage.clientHeight;
    if (w < 2 || h < 2) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this._hint) {
      this._hint.rect = null;
      this._hint.cur = null;
      this._hint.blocked = false;
    }
    this._updateCamera(0, true);
  }

  /* ================================================================== */
  /* 主循环                                                               */
  /* ================================================================== */
  startLoop() {
    this.renderer.setAnimationLoop(() => this._frame());
  }

  _frame() {
    const now = performance.now();
    const rawDt = Math.min((now - this._lastT) / 1000, 0.05);
    this._lastT = now;
    this._now = now;
    if (this.phase === 'menu') {
      this._updateMenu(rawDt);
    } else if (this.paused) {
      // 暂停时只处理暂停键（Esc/P），保证可恢复；其它输入全部丢弃
      const evs = this.input.consumeEvents();
      for (const ev of evs) {
        if (ev.type === 'pause') {
          this.togglePause();
          break;
        }
      }
    } else {
      // 扣篮慢动作只缩放玩法 dt；phase 计时（dead/break/buzzer）始终用真实 rawDt
      const scale = this._slowmoT > 0 ? 0.35 : 1;
      if (this._slowmoT > 0) this._slowmoT = Math.max(0, this._slowmoT - rawDt);
      this._updateGame(rawDt * scale, rawDt);
    }
    this.renderer.render(this.scene, this.camera);
  }

  /* ================================================================== */
  /* 标题界面展示                                                         */
  /* ================================================================== */
  _setupTitleScene() {
    this.phase = 'menu';
    this.demoMode = false;
    this.paused = false;
    this.ctrl = null;
    this.cancelAllCharges();
    this._buzzerPending = false;
    this.buzzerWait = 0;
    this._slowmoT = 0;
    this._camKick = null;
    this._shootBuffer = 0;
    this._endAfterDead = false;
    this._oobTo = null;
    this.deadFormation = null;
    this.hot = { BOS: false, HOU: false };
    this._hotPending = { BOS: false, HOU: false };
    this._hint = this._newHintState();
    this.ui.hideHint?.();
    for (const p of this.players) {
      p._dunk = null;
      p.charging = false;
      p.charge = 0;
      p.humanCharge = false;
      p._stealCooldown = 0;
      p.state = 'idle';
      p.actionT = 0;
    }
    this.ball.detach();
    const B = this.teams.BOS;
    const H = this.teams.HOU;
    const spotsB = [
      [-2.4, 0.2],
      [-3.6, 2.9],
      [-3.6, -2.6],
    ];
    const spotsH = [
      [2.4, -0.2],
      [3.6, 2.7],
      [3.6, -2.8],
    ];
    B.forEach((p, i) => {
      p.teleport(spotsB[i][0], spotsB[i][1]);
      p.faceDir(1, 0);
      p.facing = p.facingTarget;
      p.state = 'idle';
      p.setControlled(false);
      p.hasBall = false;
    });
    H.forEach((p, i) => {
      p.teleport(spotsH[i][0], spotsH[i][1]);
      p.faceDir(-1, 0);
      p.facing = p.facingTarget;
      p.state = 'idle';
      p.setControlled(false);
      p.hasBall = false;
    });
    this.ball.attach(B[0]);
    this.ball.teleportTo?.(0, 0, 0);
    this.titleT = 0;
    this.camFocus = 0;
    this.hype = 0.2;
  }

  _updateMenu(dt) {
    this.titleT += dt;
    this._updateHeldBall(dt);
    this.ball.update(dt);
    for (const p of this.players) {
      p.jumpY = 0;
      p.update(dt);
    }
    this.arena.update(dt, 0.25);
    this.fx.update(dt);
    this.camFocus = Math.sin(this.titleT * 0.28) * 3.4;
    this._updateCamera(dt);
  }

  /* ================================================================== */
  /* 开始 / 重开 / 暂停 / 退出                                            */
  /* ================================================================== */
  startGame(diffKey) {
    this.diffKey = diffKey || this.ui.selectedDiff || 'normal';
    this.conf = DIFFICULTY[this.diffKey] || DIFFICULTY.normal;
    this.scores = { BOS: 0, HOU: 0 };
    this.stats = makeStats();
    this.quarter = 1;
    this.clock = COURT.quarterSeconds;
    this.shotClock = COURT.shotClock;
    this.paused = false;
    this.input.clearTransient();
    this.hype = 0.6;
    this.shake = 0;
    this.buzzerWait = 0;
    this._endAfterDead = false;
    this._shotInFlight = false;
    this._buzzerPending = false;
    this._buzzerAlreadySounded = false;
    this._oobTo = null;
    this._ctrlCooldown = 0;
    this._shootBuffer = 0;
    this._slowmoT = 0;
    this._camKick = null;
    this.hot = { BOS: false, HOU: false };
    this._hotPending = { BOS: false, HOU: false };
    this._makeStreak = { BOS: 0, HOU: 0 };
    this._hint = this._newHintState();
    this._mvp = null;
    this.ui.hideHint?.();
    this.deadTimer = 0;
    this.breakTimer = 0;
    this.camFocus = 0;
    this.deadFormation = null;
    for (const p of this.players) {
      this._resetRuntime(p);
      p.setControlled(false);
    }
    this.cancelAllCharges();
    this.ball.outOfBounds = false;
    this.ball.scoredOn = 0;
    this.ball.lastShotMeta = null;
    this.ball._intercepted = false;
    this.ball.flight = null;

    this.possTeam = 'BOS';
    this._placeFormation('BOS');
    this.ball.attach(this.teams.BOS[0]);
    this.phase = 'live';
    this._updateControl();

    this.ui.showScreen(null);
    this.ui.hideTransient();
    this.ui.showHud(true);
    this.ui.setPauseButtonVisible(true);
    this.ui.setTouchVisible(!this.demoMode);
    this.audio.init();
    this.audio.whistle();
    this.ui.banner('开球！', '第 1 节 · PNE vs FOX', '');
    this._lastT = performance.now();
    this._updateCamera(0, true);
    this._updateUI(0);
  }

  restart() {
    this.paused = false;
    this.startGame(this.diffKey);
  }

  /** TapTap Play 演示模式：让 AI 接管全部 6 名球员，不计玩家操作 */
  setDemoMode(v) {
    this.demoMode = !!v;
    if (this.demoMode) {
      this._manualCtrl = null;
      if (this.ctrl) this.ctrl.setControlled(false);
      this.ctrl = null;
      this.cancelAllCharges();
      this.ui.updateMeter({ visible: false });
      this.ui.setTouchVisible(false);
      this.ui.setPauseButtonVisible(false);
    } else {
      this.ui.setTouchVisible(true);
      this.ui.setPauseButtonVisible(this.phase === 'live' || this.phase === 'dead' || this.phase === 'break');
      this._updateControl();
    }
  }

  quitToTitle() {
    this.paused = false;
    this.input.clearTransient();
    this.ui.hideTransient();
    this.ui.showHud(false);
    this.ui.setPauseButtonVisible(false);
    this.ui.setTouchVisible(false);
    this._setupTitleScene();
    this.ui.showScreen('title');
    this.audio.setHype(0.1);
    this._lastT = performance.now();
  }

  togglePause() {
    if (!['live', 'dead', 'break'].includes(this.phase)) return;
    if (this.paused && this.phase === 'over') return;
    this.paused = !this.paused;
    if (this.paused) {
      // 三处清蓄力：game 取消蓄力、input 清瞬时输入、UI 隐藏蓄力条
      this.cancelAllCharges();
      this._shootBuffer = 0;
      this.input.clearTransient();
      this.ui.updateMeter({ visible: false });
      this._setHint(null);
      this._refreshShootMode(); // 暂停时 _updateUI 不跑，主动把按钮文案刷回“投篮”
      this.ui.showPause(true, `PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`);
      this.ui.setTouchVisible(false);
      this.audio.setHype(0);
    } else {
      // 清除暂停期间积累的 keyup/pointerup，恢复时不会自动出手
      this.input.clearTransient();
      // 节间暂停恢复：恢复节间浮层，而不是把画面清成无浮层
      if (this.phase === 'break') this.ui.showScreen('break');
      else this.ui.showScreen(null);
      this.ui.setTouchVisible(true);
      this._refreshShootMode();
      this._lastT = performance.now();
    }
  }

  /* ================================================================== */
  /* 阵型                                                                 */
  /* ================================================================== */
  _computeFormation(offTeam) {
    const d = TEAMS[offTeam].attack;
    const off = this.teams[offTeam];
    const def = this.teams[other(offTeam)];
    const map = new Map();
    const hoopX = d * COURT.rimX;
    map.set(off[0], { x: -d * 4.6, z: 0 });
    map.set(off[1], { x: hoopX - d * 4.9, z: 4.4 });
    map.set(off[2], { x: hoopX - d * 5.4, z: -4.0 });
    const ownHoopX = -d * COURT.rimX;
    for (let i = 0; i < 3; i++) {
      const mp = map.get(off[i]);
      const vx = ownHoopX - mp.x;
      const vz = 0 - mp.z;
      const l = Math.hypot(vx, vz) || 1;
      const gap = i === 0 ? 1.4 : 1.9;
      const tx = clamp(mp.x + (vx / l) * gap, -COURT.playerMaxX, COURT.playerMaxX);
      const tz = clamp(mp.z + (vz / l) * gap, -6.8, 6.8);
      map.set(def[i], { x: tx, z: tz });
    }
    return map;
  }

  _placeFormation(offTeam) {
    const map = this._computeFormation(offTeam);
    const d = TEAMS[offTeam].attack;
    for (const p of this.players) {
      const t = map.get(p);
      if (!t) continue;
      p.pos.set(t.x, 0, t.z);
      p.vel.set(0, 0, 0);
      p._wantVx = 0;
      p._wantVz = 0;
      p.jumpY = 0;
      p.state = 'idle';
      p.actionT = 0;
      p.charging = false;
      p.charge = 0;
      p.humanCharge = false;
      p._dunk = null;
      p.faceDir(p.teamId === offTeam ? d : -d, 0);
      p.facing = p.facingTarget;
    }
    return map;
  }

  /* ================================================================== */
  /* 球权控制 / 用户输入                                                  */
  /* ================================================================== */
  /* ================================================================== */
  /* 双态按钮文案 / 新手三提示                                            */
  /* ================================================================== */
  // 双态口径：仅 live 且 HOU 持球 → 抢断；其余（球飞行/死球/节间/暂停/标题/终场）一律 投篮
  _refreshShootMode() {
    if (!this.ui.isTouch || !this.ui.setShootMode) return;
    const b = this.ball;
    const oppHold =
      this.phase === 'live' &&
      !this.paused &&
      b.state === 'held' &&
      b.holder &&
      b.holder.teamId === 'HOU';
    this.ui.setShootMode(oppHold ? 'steal' : 'shoot');
  }

  _newHintState() {
    return {
      liveSince: null, // 进入 live 的墙钟时间（ms），0.5s/4s 计时不受低帧率 dt 截断影响
      show1Ms: -1,
      moveAcc: 0,
      lastPos: null,
      cur: null,
      blocked: false, // 当前提示条与横幅/蓄力条/按钮等 UI 重叠时暂时隐藏
      rect: null,
      done1: false,
      done2: false,
      done3: false,
    };
  }

  _setHint(kind) {
    const h = this._hint;
    if (!h || h.cur === kind) return;
    h.cur = kind;
    h.blocked = false;
    if (typeof this.ui.showHint !== 'function' || typeof this.ui.hideHint !== 'function') return;
    if (!kind) {
      this.ui.hideHint();
      return;
    }
    const touch = !!(this.ui.isTouch || (this.input && this.input.isTouch));
    if (kind === 'move') {
      this.ui.showHint('① 移动球员', touch ? '左摇杆 / WASD，冲向右侧篮筐' : 'WASD 移动，冲向右侧篮筐');
    } else if (kind === 'dunk') {
      this.ui.showHint('② 篮下扣篮', '靠近篮筐按投篮键，直接起飞');
    } else {
      this.ui.showHint('③ 绿区松手', '按住投篮蓄力，到绿区松手最准');
    }
  }

  // 新手三提示（同时最多 1 条，优先级 ①→②→③；死球/节间/暂停/终场/标题自动隐藏）
  _updateHints(dt) {
    const h = this._hint;
    if (!h) return;
    if (this.phase !== 'live' || this.paused) {
      h.lastPos = null;
      h.liveSince = null;
      this._setHint(null);
      return;
    }
    const now = performance.now();
    if (h.liveSince == null) h.liveSince = now;
    const liveSec = (now - h.liveSince) / 1000;
    const c = this.ctrl;
    if (c) {
      if (h.lastPos) h.moveAcc += Math.hypot(c.pos.x - h.lastPos.x, c.pos.z - h.lastPos.z);
      h.lastPos = { x: c.pos.x, z: c.pos.z };
    }
    if (this.quarter > 1) h.done3 = true; // ③ 第 1 节结束隐藏
    let want = null;
    // ① 移动：开局 live 0.5s 后显示；累计移动≥2.5m 或显示 4s 后隐藏
    if (!h.done1) {
      if (h.moveAcc >= 2.5) h.done1 = true;
      if (!h.done1 && liveSec >= 0.5) {
        if (h.show1Ms < 0) h.show1Ms = now;
        if (now - h.show1Ms >= 4000) h.done1 = true;
        else want = 'move';
      }
    }
    const b = this.ball;
    const holds = b.state === 'held' && b.holder && c && b.holder === c;
    // ① 未结束前只教移动，不抢占显示 ②/③
    if (!h.done1) {
      if (want && c && c.charging) want = null;
      this._setHint(want);
      if (!want) { h.blocked = false; return; }
      this._finishHintDisplay(h, want);
      return;
    }
    if (!want && holds) {
      const hoopX = TEAMS.BOS.attack * COURT.rimX;
      const dist = Math.hypot(hoopX - c.pos.x, c.pos.z);
      // ② 篮下扣篮：持球进入前场（x > -2）首次显示；完成扣篮或 5m 内首次按投篮后隐藏
      if (!h.done2 && c.pos.x > -2) want = 'dunk';
      // ③ 绿区松手：持球且距篮筐 >5m 首次显示；首次出手后或第 1 节结束隐藏
      else if (!h.done3 && dist > 5) want = 'green';
      // ② 完成后（进入 5m 内按过投篮但没扣）仍需教绿区
      else if (h.done2 && !h.done3 && dist > 5) want = 'green';
    }
    // 玩家蓄力时（蓄力条出现）不显示提示条，避免遮挡蓄力条
    if (want && c && c.charging) want = null;
    this._setHint(want);
    if (!want) {
      h.blocked = false;
      return;
    }
    this._finishHintDisplay(h, want);
  }

  // 显示后做实际矩形避让：与横幅/蓄力条/按钮/记分牌等重叠时暂时隐藏，遮挡消失后恢复
  _finishHintDisplay(h, want) {
    const hintEl = this.ui.el && this.ui.el.hint;
    if (!hintEl) return;
    if (!hintEl.classList.contains('hidden')) {
      const r = hintEl.getBoundingClientRect();
      if (r.width > 1 && r.height > 1) h.rect = r;
    }
    if (!h.rect) return;
    const blocked = this._hintRectBlocked(h.rect);
    if (blocked && !h.blocked) {
      this.ui.hideHint();
      h.blocked = true;
    } else if (!blocked && h.blocked) {
      h.blocked = false;
      h.cur = null;
      this._setHint(want);
    }
  }

  _hintRectBlocked(r) {
    const el = this.ui.el || {};
    const list = [
      el.btnSound,
      el.btnPause,
      el.banner,
      this.ui.meter,
      document.querySelector('.scoreboard'),
      el.joystick,
      el.btnShoot,
      el.btnPass,
      el.btnSprint,
    ];
    for (const e of list) {
      if (!e) continue;
      let cs;
      try {
        cs = getComputedStyle(e);
      } catch (_) {
        continue;
      }
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') < 0.02) continue;
      const b = e.getBoundingClientRect();
      if (b.width <= 1 || b.height <= 1) continue;
      const ox = Math.min(r.right, b.right) - Math.max(r.left, b.left);
      const oy = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top);
      if (ox > 0 && oy > 0 && ox * oy > 4) return true;
    }
    return false;
  }

  _updateControl() {
    if (this.demoMode) return;
    if (this.phase !== 'live') return;
    const b = this.ball;
    let next = null;
    let forced = false;
    if (b.state === 'held' && b.holder && b.holder.teamId === 'BOS') {
      next = b.holder;
      forced = true;
      this._manualCtrl = null;
    } else if (
      b.state === 'pass' &&
      b.flight &&
      b.flight.receiver &&
      b.flight.receiver.teamId === 'BOS'
    ) {
      next = b.flight.receiver;
      forced = true;
      this._manualCtrl = null;
    } else if (
      this._manualCtrl &&
      this._manualCtrl.teamId === 'BOS' &&
      this._manualCtrl.state !== 'stumble' &&
      this._manualCtrl.state !== 'dunk'
    ) {
      // 玩家手动切人后保持控制该防守球员，直到重新拿到球权/死球或再次切人
      next = this._manualCtrl;
      forced = true;
    } else {
      this._manualCtrl = null;
      let bd = 1e9;
      for (const p of this.teams.BOS) {
        let dd = Math.hypot(p.pos.x - b.pos.x, p.pos.z - b.pos.z);
        if (p === this.ctrl) dd -= 1.6; // 切控缓冲：新目标需近 1.6m 才换人
        if (p.state === 'stumble' || p.state === 'dunk') dd += 2.5;
        if (dd < bd) {
          bd = dd;
          next = p;
        }
      }
      if (next !== this.ctrl && this._ctrlCooldown > 0) next = this.ctrl;
    }
    if (next && next !== this.ctrl) {
      if (this.ctrl) this.ctrl.setControlled(false);
      next.setControlled(true);
      this.ctrl = next;
      if (forced) this._ctrlCooldown = 0.25;
      else if (this.phase === 'live') this._ctrlCooldown = 0.25;
    }
  }

  _handleAction(ev) {
    if (this.demoMode) return;
    const c = this.ctrl;
    if (!c) return;
    const b = this.ball;
    const holder = b.state === 'held' ? b.holder : null;
    if (ev.type === 'shootDown') {
      if (holder === c) {
        // ② 篮下扣篮提示：进入 5m 内首次按投篮后隐藏
        const hoopX = TEAMS.BOS.attack * COURT.rimX;
        if (this._hint && Math.hypot(hoopX - c.pos.x, c.pos.z) < 5) this._hint.done2 = true;
        this._beginShotOrDunk(c);
      } else if (holder && holder.teamId !== c.teamId) {
        this.attemptSteal(c, true);
      } else if (b.state === 'loose') {
        if (c._stealCooldown <= 0) {
          c.playAction('steal', 0.28);
          c._stealCooldown = 0.4;
        }
      } else if (
        b.state === 'pass' &&
        b.flight &&
        b.flight.receiver === c
      ) {
        // 预输入：接球前 0.15s 的投篮/扣篮按键不丢失
        this._shootBuffer = 0.15;
      }
    } else if (ev.type === 'shootUp') {
      if (c.charging && c.humanCharge) {
        this.releaseShotFor(c, ev.t);
      } else {
        this._shootBuffer = 0;
      }
    } else if (ev.type === 'passDown') {
      if (holder === c) {
        // 蓄力中按传球 = 假投真传（取消蓄力立即传球）
        if (c.charging) this.cancelCharge(c);
        this.doPass(c);
      } else if (!(b.state === 'pass' && b.flight && b.flight.receiver === c)) {
        // 防守/无球时：手动切到离球最近的队友
        this.switchDefender();
      }
    } else if (ev.type === 'switchDown') {
      // F 只负责防守/无球切人；持球时按 F 不触发传球
      if (holder !== c) this.switchDefender();
    }
  }

  _beginShotOrDunk(c) {
    if (['dunk', 'shoot', 'stumble'].includes(c.state)) return;
    if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending) return;
    const d = TEAMS[c.teamId].attack;
    const dist = Math.hypot(d * COURT.rimX - c.pos.x, c.pos.z);
    if (dist < 3.4) this.startDunk(c);
    else this._startHumanCharge(c);
  }

  _updateUserMovement(dt) {
    if (this.demoMode) return;
    const c = this.ctrl;
    if (!c) return;
    const locked = ['shoot', 'dunk', 'stumble', 'celebrate'].includes(c.state);
    if (locked) {
      c._sprinting = false;
      c.stamina = Math.min(100, c.stamina + dt * 12);
      return;
    }
    // 传球飞向受控球员且玩家未推摇杆时，自动朝落点迎一步（减少漏接）
    const b = this.ball;
    if (b.state === 'pass' && b.flight && b.flight.receiver === c) {
      const mv = this.input.getMove();
      if (Math.hypot(mv.x, mv.y) < 0.12) {
        const tx = b.flight.to.x;
        const tz = b.flight.to.z;
        const dx = tx - c.pos.x;
        const dz = tz - c.pos.z;
        const l = Math.hypot(dx, dz);
        c._sprinting = false;
        c.stamina = Math.min(100, c.stamina + dt * 15);
        if (l > 0.15) {
          const s = l < 0.7 ? 5.2 * (0.4 + 0.6 * (l / 0.7)) : 5.2;
          c._wantVx = (dx / l) * s;
          c._wantVz = (dz / l) * s;
          c.faceDir(dx, dz);
        }
        return;
      }
    }
    const move = this.input.getMove();
    const mag = Math.hypot(move.x, move.y);
    const wasSprinting = !!c._sprinting;
    if (mag > 0.12) {
      const wantsSprint = this.input.isSprinting() && !c.charging;
      // 疲劳锁：启动冲刺需体力≥25；耗尽后回到 25 才能再冲
      const canStart = wasSprinting ? c.stamina > 0 : c.stamina >= 25;
      const sprint = wantsSprint && canStart;
      let speed = sprint ? PHYS.sprintSpeed : PHYS.runSpeed;
      if (c.charging) speed *= 0.34;
      if (sprint) {
        c.stamina = Math.max(0, c.stamina - dt * 24);
        if (c.stamina <= 0) c.stamina = 0;
      } else {
        c.stamina = Math.min(100, c.stamina + dt * 15);
      }
      c._sprinting = sprint;
      c._wantVx = (move.x / mag) * speed * Math.min(mag, 1);
      c._wantVz = (-move.y / mag) * speed * Math.min(mag, 1);
      c.faceDir(c._wantVx, c._wantVz);
    } else {
      c.stamina = Math.min(100, c.stamina + dt * 17);
      c._sprinting = false;
    }
  }

  /* ================================================================== */
  /* 投篮 / 蓄力 / 扣篮 / 传球 / 抢断                                     */
  /* ================================================================== */
  _startHumanCharge(c) {
    if (c.charging) return;
    c.charging = true;
    c.charge = 0;
    c.chargeTarget = SHOT.humanChargeTarget;
    c.humanCharge = true;
    this.audio.chargeTick();
  }

  _startAICharge(p) {
    if (this.clock <= 0 || this._buzzerPending) return;
    if (p.charging || p.state !== 'idle') return;
    p.charging = true;
    p.charge = 0;
    p.humanCharge = false;
    // 普通档中性随机；简单/困难档（仅 HOU）按 aiCharge 偏离/贴绿区
    let mode = p.teamId === 'HOU' ? this.conf.aiCharge : 'neutral';
    if (mode === 'green') {
      p.chargeTarget = SHOT.sweetMin + 0.03 + Math.random() * (SHOT.sweetMax - SHOT.sweetMin - 0.06);
    } else if (mode === 'wild') {
      p.chargeTarget = Math.random() < 0.5
        ? 0.18 + Math.random() * 0.28
        : 0.99 + Math.random() * 0.08;
    } else {
      p.chargeTarget = clamp(0.8 + (Math.random() - 0.5) * 0.46, 0.42, 1.03);
    }
  }

  _updateCharges(dt) {
    for (const p of this.players) {
      if (!p.charging) continue;
      if (p.state === 'dunk' || p.state === 'stumble') {
        p.charging = false;
        p.charge = 0;
        p.humanCharge = false;
        continue;
      }
      if (p.humanCharge && !(this.ball.state === 'held' && this.ball.holder === p)) {
        p.charging = false;
        p.charge = 0;
        p.humanCharge = false;
        continue;
      }
      p.charge += dt / SHOT.chargeTime;
      if (p.charge >= p.chargeTarget) {
        this.releaseShotFor(p);
      }
    }
  }

  // evT: 释放事件在输入层生成的 timeStamp（performance.now 时间基准），用于修正事件到处理的延迟
  releaseShotFor(p, evT) {
    if (!p.charging) return;
    const human = p.humanCharge;
    let q = p.charge;
    if (human && evT) {
      const delayMs = this._now - evT;
      // 仅接受合理范围内的时间戳（0–150ms），避免跨时间基准误用
      if (delayMs > 0 && delayMs < 150) {
        q = Math.max(0, q - (delayMs / 1000) / SHOT.chargeTime);
      }
    }
    p.charging = false;
    p.charge = 0;
    p.humanCharge = false;
    p.chargeTarget = SHOT.humanChargeTarget;
    if (!(this.ball.state === 'held' && this.ball.holder === p)) return;
    if (this.phase !== 'live') return;
    this._shootBuffer = 0;
    if (human && this._hint) this._hint.done3 = true; // ③ 首次出手后隐藏
    this.shootBall(p, q, human);
  }

  cancelCharge(p) {
    p.charging = false;
    p.charge = 0;
    p.humanCharge = false;
    p.chargeTarget = SHOT.humanChargeTarget;
  }

  cancelAllCharges(except = null) {
    for (const p of this.players) {
      if (p !== except) this.cancelCharge(p);
    }
  }

  _sweetWindow(team, human) {
    if (human && this.hot[team]) {
      return { min: SHOT.sweetMin - SHOT.hotWindowPad, max: SHOT.sweetMax + SHOT.hotWindowPad };
    }
    return { min: SHOT.sweetMin, max: SHOT.sweetMax };
  }

  _releaseBonus(q, human, team) {
    const w = this._sweetWindow(team, human);
    if (q >= w.min && q <= w.max) return SHOT.sweetBonus;
    // 按满（自动释放 1.07）固定轻罚 −0.16，不设比满格更优的“必进补偿”
    if (q >= 1.06) return -SHOT.fullPenalty;
    const err = q < w.min ? w.min - q : q - w.max;
    return -Math.min(SHOT.fullPenalty, err * 0.95);
  }

  _contest(shooter) {
    let total = 0;
    for (const opp of this.players) {
      if (opp.teamId === shooter.teamId) continue;
      const dist = Math.hypot(opp.pos.x - shooter.pos.x, opp.pos.z - shooter.pos.z);
      if (dist < 2.6) {
        let w = (2.6 - dist) / 2.6;
        if (opp._contestT > 0) w *= 1.45;
        total += Math.min(1, w);
      }
    }
    return Math.min(1, total * 0.82);
  }

  _nearestOpponent(p) {
    let best = null;
    let bd = 1e9;
    for (const o of this.players) {
      if (o.teamId === p.teamId) continue;
      const d = Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z);
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
    return best ? { p: best, dist: bd } : null;
  }

  shootBall(p, quality, human) {
    if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending) return;
    const teamId = p.teamId;
    const d = TEAMS[teamId].attack;
    const hoopX = d * COURT.rimX;
    const dx = hoopX - p.pos.x;
    const dz = -p.pos.z;
    const dist = Math.hypot(dx, dz);
    const isThree = dist >= 6.55;

    const defense = this._contest(p);
    let bonus = this._releaseBonus(quality, human, teamId);
    if (human) {
      bonus += this.conf.userBonus;
    } else {
      bonus += this.conf.aiShot + (this.hot[teamId] ? SHOT.hotAIShot : 0) + (Math.random() - 0.45) * 0.06;
    }

    // 远三收益 ≤ 5m 两分：三分底值 0.275（绿区 0.435×3≈1.305 ≤ 5m 绿二 0.6585×2≈1.317），两分衰减 0.38
    const base = isThree
      ? Math.max(0.10, 0.275 - 0.03 * (dist - 6.75))
      : 0.78 - 0.38 * (dist / 6.75);
    // 上限 0.9 仅约束火热 AI（HOU）；玩家火热只扩绿窗，不额外封顶
    const cap = this.hot[teamId] && !human ? SHOT.hotCap : 0.97;
    let prob = clamp(base + bonus - defense * 0.34, 0.035, cap);

    const S = this.stats[teamId];
    S.fga++;
    if (isThree) S.tpa++;
    p.fga = (p.fga || 0) + 1;
    this._shotInFlight = true;
    // 出手不再重置进攻时限：碰筐/换球权时才重置
    this.cancelCharge(p);

    p.playAction('shoot', 0.48);
    p.faceDir(dx, dz);
    p.facingTarget = Math.atan2(dx, dz);

    const near = this._nearestOpponent(p);

    // 盖帽判定（较近的防守人有小概率直接扇飞）
    if (near && near.dist < 1.05 && !isThree && Math.random() < 0.07 + defense * 0.1) {
      const bl = near.p;
      const blockerTeam = bl.teamId;
      this.stats[blockerTeam].blk++;
      bl._contestT = 0.42;
      const start = new THREE.Vector3(p.pos.x + Math.sin(p.facing) * 0.26, 1.5, p.pos.z + Math.cos(p.facing) * 0.26);
      this.ball.detach();
      const away = new THREE.Vector3(p.pos.x - hoopX, 0, p.pos.z);
      if (away.lengthSq() < 0.01) away.set(-d, 0, 0);
      away.normalize();
      this.ball.state = 'loose';
      this.ball.flight = null;
      this.ball.pos.copy(start);
      this.ball.vel.set(away.x * 3.2 + (Math.random() - 0.5) * 2.2, 3.8, away.z * 3.2 + (Math.random() - 0.5) * 2.2);
      this.ball.scoredOn = 0;
      this.ball.outOfBounds = false;
      this.ball.lastShotMeta = null;
      // 盖帽出界归防守方
      this._oobTo = blockerTeam;
      this._makeStreak[teamId] = 0;
      this.fx.burst(start.x, start.y, start.z, [0xff6b6b, 0xffffff, 0xffd34d], 12, 3.2, 6, 0.5);
      this.shake = Math.max(this.shake, 0.16);
      this.audio.rim(0.6);
      this.ui.banner('盖帽！', '球被扇飞了！', 'block');
      this.hype = Math.min(1, this.hype + 0.3);
      return;
    }

    const make = Math.random() < prob;
    // 防守人起跳干扰的视觉
    if (near && near.dist < 1.9) near.p._contestT = 0.42;

    const angle = Math.random() * Math.PI * 2;
    // 打铁落点贴近筐圈（0.27–0.37）：保证球先碰筐再弹，而不是直接飞出界
    const rimOff = 0.27 + Math.random() * 0.1;
    const target = make
      ? new THREE.Vector3(hoopX + (Math.random() - 0.5) * 0.05, COURT.rimY + 0.005, (Math.random() - 0.5) * 0.05)
      : new THREE.Vector3(
          hoopX + Math.cos(angle) * rimOff,
          COURT.rimY + (Math.random() - 0.5) * 0.05,
          Math.sin(angle) * rimOff
        );

    const sf = Math.sin(p.facing);
    const cf = Math.cos(p.facing);
    const start = new THREE.Vector3(p.pos.x + sf * 0.26, 1.95 + p.jumpY, p.pos.z + cf * 0.26);
    const arc = 1.55 + dist * 0.2;
    const T = 0.62 + dist * 0.05 + arc * 0.035;
    const meta = { shooter: p, team: teamId, points: isThree ? 3 : 2, make, isThree };
    this.ball.launchShot(start, target, T, arc, meta);
    this.audio.release(0.8);
  }

  startDunk(p) {
    if (this.phase !== 'live') return;
    if (this.clock <= 0 || this._buzzerPending) return;
    if (!(this.ball.state === 'held' && this.ball.holder === p)) return;
    if (p.state === 'dunk') return;
    const d = TEAMS[p.teamId].attack;
    const hoopX = d * COURT.rimX;
    const dist = Math.hypot(hoopX - p.pos.x, p.pos.z);
    if (dist > 4.1) return;
    const defense = this._contest(p);
    // 命中：0.55 基础，按既有防守干扰/userBonus 修正，clamp 0.25–0.75
    let prob = SHOT.dunkBase - defense * SHOT.dunkDefense;
    if (p.teamId === 'BOS') {
      prob += this.conf.userBonus * 0.5;
    } else {
      prob += (this.conf.aiShot + (this.hot[p.teamId] ? SHOT.hotAIShot : 0)) * 0.5;
    }
    prob = clamp(prob, SHOT.dunkMin, SHOT.dunkMax);
    const make = Math.random() < prob;
    // 两档：起跳前按住冲刺 或 有防守人贴身（contest≥0.32）→ 暴扣；否则普通扣篮
    const sprintHeld = p === this.ctrl ? this.input.isSprinting() : false;
    const power = sprintHeld || defense >= SHOT.dunkPowerThreshold;

    this.cancelCharge(p);
    p.charging = false;
    p.charge = 0;
    p.humanCharge = false;
    p.stamina = Math.max(0, p.stamina - 12);
    const dur = power ? 0.74 : 0.8;
    p.playAction('dunk', dur);
    p.facingTarget = Math.atan2(d, 0);
    p.facing = p.facingTarget;
    p._dunk = {
      t: 0,
      dur,
      startX: p.pos.x,
      startZ: p.pos.z,
      endX: hoopX - d * 0.85,
      endZ: clamp(p.pos.z * 0.35, -1.5, 1.5),
      make,
      power,
      hoopDir: d,
      resolved: false,
    };
    this.stats[p.teamId].fga++;
    p.fga = (p.fga || 0) + 1;
    this._shotInFlight = true;
    this.audio.release(0.95);
  }

  _updateDunks(dt) {
    for (const p of this.players) {
      const info = p._dunk;
      if (!info) continue;
      info.t += dt;
      const u = Math.min(info.t / info.dur, 1);
      const e = u < 0.72 ? this._easeInOut(u / 0.72) : 1;
      p.pos.x = lerp(info.startX, info.endX, e);
      p.pos.z = lerp(info.startZ, info.endZ, e);
      p.jumpY = Math.sin(Math.min(u / 0.86, 1) * Math.PI) * (info.power ? 1.3 : 1.16);

      if (!info.resolved && this.ball.state === 'held' && this.ball.holder === p) {
        const sf = Math.sin(p.facing);
        const cf = Math.cos(p.facing);
        const sideX = cf * 0.24;
        const sideZ = -sf * 0.24;
        this.ball.pos.set(
          p.pos.x + sideX + sf * 0.2,
          1.5 + p.jumpY + 0.5,
          p.pos.z + sideZ + cf * 0.2
        );
        this.ball.sync();
        if (u >= 0.58) {
          info.resolved = true;
          const hoop = info.hoopDir * COURT.rimX;
          const start = this.ball.pos.clone();
          let target;
          if (info.make) {
            target = new THREE.Vector3(hoop + (Math.random() - 0.5) * 0.04, COURT.rimY + 0.005, (Math.random() - 0.5) * 0.04);
          } else {
            const a = Math.random() * Math.PI * 2;
            target = new THREE.Vector3(hoop + Math.cos(a) * 0.31, COURT.rimY, Math.sin(a) * 0.31);
          }
          const meta = {
            shooter: p,
            team: p.teamId,
            points: 2,
            make: info.make,
            isThree: false,
            isDunk: true,
            powerDunk: info.power,
          };
          this.ball.launchShot(start, target, 0.18, 0.05, meta);
          this.audio.dunk();
          // 环/火花/残影等由入筐时的 fx.scoreFX(..., {isDunk}) 统一演出，不在此重复
          this.shake = Math.max(this.shake, info.power ? 0.3 : 0.24);
        }
      }

      if (u >= 1) {
        if (p.teamId === 'BOS' && this._hint) this._hint.done2 = true; // 完成扣篮后隐藏②
        p.state = 'idle';
        p.actionT = 0;
        p.jumpY = 0;
        p._dunk = null;
      }
    }
  }

  _easeInOut(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  doPass(passer, forcedMate = null) {
    if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending) return;
    if (!(this.ball.state === 'held' && this.ball.holder === passer)) return;
    if (passer.charging) return;
    // 扣篮/投篮/踉跄动作中不能传球（防止取消扣篮脚本把球传出）
    if (passer._dunk || ['dunk', 'shoot', 'stumble'].includes(passer.state)) return;
    const team = this.teams[passer.teamId];
    const mates = team.filter((m) => m !== passer);
    const d = TEAMS[passer.teamId].attack;
    let best = forcedMate;
    if (!best) {
      let bs = -1e9;
      for (const m of mates) {
        const opp = this._nearestOpponent(m);
        const open = opp ? Math.min(opp.dist, 4.5) : 4.5;
        const distP = Math.hypot(m.pos.x - passer.pos.x, m.pos.z - passer.pos.z);
        const ahead = (m.pos.x - passer.pos.x) * d;
        const score = open * 0.95 + ahead * 0.28 - distP * 0.12;
        if (score > bs) {
          bs = score;
          best = m;
        }
      }
    }
    if (!best) return;
    const tx = clamp(best.pos.x + best.vel.x * 0.3 + d * 0.45, -COURT.playerMaxX, COURT.playerMaxX);
    const tz = clamp(best.pos.z + best.vel.z * 0.3, -6.8, 6.8);
    const sf = Math.sin(passer.facing);
    const cf = Math.cos(passer.facing);
    const start = new THREE.Vector3(passer.pos.x + sf * 0.28, 1.15, passer.pos.z + cf * 0.28);
    const dist = Math.hypot(tx - start.x, tz - start.z);
    const T = clamp(dist / 13.5, 0.2, 0.55);
    const arc = 0.5 + dist * 0.055;
    const target = new THREE.Vector3(tx, 0.95, tz);
    this.ball.launchPass(start, target, T, arc, best);
    this.ball._intercepted = false;
    this.audio.release(0.55);
    passer.faceDir(tx - passer.pos.x, tz - passer.pos.z);
  }

  /** 防守/无球时手动切换控制球员（切到离球最近的另一名 BOS 球员） */
  switchDefender() {
    if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending || this.demoMode) return;
    const b = this.ball;
    if (b.state === 'held' && b.holder && b.holder.teamId === 'BOS') return;
    if (b.state === 'pass' && b.flight && b.flight.receiver && b.flight.receiver.teamId === 'BOS') return;
    const mates = this.teams.BOS.filter((p) => p !== this.ctrl && p.state !== 'stumble' && p.state !== 'dunk');
    if (!mates.length) return;
    mates.sort((a, c) => {
      const da = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
      const dc = Math.hypot(c.pos.x - b.pos.x, c.pos.z - b.pos.z);
      return da - dc;
    });
    const next = mates[0];
    if (this.ctrl) {
      this.cancelCharge(this.ctrl);
      this.ctrl.setControlled(false);
    }
    next.setControlled(true);
    this.ctrl = next;
    this._manualCtrl = next;
    this._ctrlCooldown = 0.45;
    this._shootBuffer = 0;
    this.fx.ring(next.pos.x, 0.05, next.pos.z, 0x39ff8a, 0.25, 1.2, 0.3);
    this.audio.uiClick();
    this._refreshShootMode();
  }

  attemptSteal(p, byUser) {
    if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending) return;
    if (p._stealCooldown > 0) return;
    if (['dunk', 'stumble', 'shoot', 'steal'].includes(p.state)) return;
    const holder = this.ball.state === 'held' ? this.ball.holder : null;
    const cooldown = () => {
      p._stealCooldown = byUser ? 0.66 : this.conf.aiReact * (0.9 + Math.random() * 0.5);
    };
    if (!holder || holder.teamId === p.teamId) {
      p.playAction('steal', 0.24);
      cooldown();
      return;
    }
    const dx = holder.pos.x - p.pos.x;
    const dz = holder.pos.z - p.pos.z;
    const dist = Math.hypot(dx, dz);
    p.faceDir(dx, dz);
    p.facingTarget = Math.atan2(dx, dz);
    if (dist > 1.7) {
      p.playAction('steal', 0.24);
      cooldown();
      return;
    }
    // 扣篮起手 0.2s 内受保护，之后可被切球（不重写扣篮脚本，直接中断）
    if (holder.state === 'dunk' && holder._dunk && holder._dunk.t < 0.2) {
      p.playAction('steal', 0.24);
      cooldown();
      return;
    }
    p.playAction('steal', 0.24);
    cooldown();
    // 只判定一次：玩家固定 0.52；AI 直接取 conf.aiSteal（BOS 队友乘 0.45）
    let chance = byUser
      ? SHOT.stealPlayer
      : this.conf.aiSteal * (p.teamId === 'HOU' ? 1 : SHOT.stealAICoefBos);
    if (holder.charging) chance += 0.08;
    if (Math.random() >= chance) return;

    // 抢断成功
    this.stats[p.teamId].stl++;
    this.cancelCharge(holder);
    holder.charging = false;
    holder.charge = 0;
    holder.humanCharge = false;
    holder.hasBall = false;
    if (holder._dunk) {
      // 截断扣篮脚本，球不发射
      holder._dunk = null;
      holder.state = 'idle';
      holder.actionT = 0;
    } else {
      holder.playAction('stumble', 0.45);
    }
    holder.jumpY = 0;
    this.ball.attach(p);
    p._noPickup = 0.15;
    const oldTeam = this.possTeam;
    this.possTeam = p.teamId;
    if (oldTeam !== p.teamId) {
      this._makeStreak[oldTeam] = 0;
      this._onPossessionChange(oldTeam, p.teamId);
    }
    this._oobTo = null;
    this.shotClock = COURT.shotClock;
    this._shotInFlight = false;
    this.cancelAllCharges(p);
    this.ball.lastShotMeta = null;
    this.audio.steal();
    this.fx.ring(p.pos.x, 0.05, p.pos.z, p.teamId === 'BOS' ? 0x3cff8f : 0xff6a4a, 0.3, 1.9, 0.42);
    this.fx.burst(p.pos.x, 0.95, p.pos.z, [0x8be9ff, 0xffffff], 10, 2.6, 5, 0.45);
    this.fx.afterimage(p.root, 0x8be9ff, { life: 0.18, opacity: 0.35 });
    this.ui.banner('抢断！', p.teamId === 'BOS' ? '漂亮！' : '小心丢球！', 'steal');
    this.hype = Math.min(1, this.hype + 0.45);
    this._startHotIfPending(p.teamId);
    // 抢断成功立即 idle：不锁脚、不吞后续输入
    p.state = 'idle';
    p.actionT = 0;
    p.actionDur = 0;
  }

  /* ================================================================== */
  /* AI                                                                   */
  /* ================================================================== */
  _steerTo(p, tx, tz, speed, dt, isReceiver = false) {
    const dx = tx - p.pos.x;
    const dz = tz - p.pos.z;
    const l = Math.hypot(dx, dz);
    if (l < 0.1) {
      p._wantVx = 0;
      p._wantVz = 0;
      return;
    }
    const s = l < 0.7 ? speed * (0.4 + 0.6 * (l / 0.7)) : speed;
    p._wantVx = (dx / l) * s;
    p._wantVz = (dz / l) * s;
    if (!isReceiver) p.faceDir(dx, dz);
    void dt;
  }

  _offSpot(p, hoopX, d) {
    const t = performance.now() / 1000;
    if (p.index === 1) {
      return { x: clamp(hoopX - d * 4.5, -COURT.playerMaxX, COURT.playerMaxX), z: clamp(4.2 + Math.sin(t * 0.7 + 1.3) * 0.35, -6.6, 6.6) };
    }
    return { x: clamp(hoopX - d * 5.3, -COURT.playerMaxX, COURT.playerMaxX), z: clamp(-4.0 + Math.sin(t * 0.6 + 2.1) * 0.35, -6.6, 6.6) };
  }

  _assignMarks(defs, opps) {
    const pairs = [];
    for (const d of defs) {
      for (const o of opps) {
        pairs.push({ d, o, dist: Math.hypot(d.pos.x - o.pos.x, d.pos.z - o.pos.z) });
      }
    }
    pairs.sort((a, b) => a.dist - b.dist);
    const map = new Map();
    const usedO = new Set();
    for (const pr of pairs) {
      if (map.has(pr.d) || usedO.has(pr.o)) continue;
      map.set(pr.d, pr.o);
      usedO.add(pr.o);
    }
    return map;
  }

  _pickPassMate(p) {
    const team = this.teams[p.teamId];
    const d = TEAMS[p.teamId].attack;
    let best = null;
    let bs = -1e9;
    for (const m of team) {
      if (m === p) continue;
      const opp = this._nearestOpponent(m);
      const open = opp ? Math.min(opp.dist, 4.5) : 4.5;
      const ahead = (m.pos.x - p.pos.x) * d;
      const distP = Math.hypot(m.pos.x - p.pos.x, m.pos.z - p.pos.z);
      const score = open * 1.0 + ahead * 0.25 - distP * 0.15;
      if (score > bs) {
        bs = score;
        best = m;
      }
    }
    return best;
  }

  _updateAI(dt) {
    const ball = this.ball;
    if (this.phase === 'dead') {
      this._deadSteer(dt);
      return;
    }
    if (this.phase !== 'live') return;
    const holder = ball.state === 'held' ? ball.holder : null;
    const pass = ball.state === 'pass' ? ball.flight : null;

    // 传球接球人主动迎球（受控球员由玩家自己移动）
    if (pass && pass.receiver && pass.receiver !== this.ctrl) {
      this._steerTo(pass.receiver, pass.to.x, pass.to.z, 5.2, dt, true);
    }

    for (const teamId of ['BOS', 'HOU']) {
      const team = this.teams[teamId];
      const d = TEAMS[teamId].attack;
      const hoopX = d * COURT.rimX;
      const ownHoopX = -d * COURT.rimX;
      const off =
        (ball.state === 'held' && holder && holder.teamId === teamId) ||
        (pass && pass.receiver && pass.receiver.teamId === teamId);

      if (off) {
        for (const p of team) {
          if (p === this.ctrl || p === holder || p === (pass && pass.receiver)) continue;
          if (p.hasBall || p.charging) continue;
          if (p.state === 'stumble' || p.state === 'steal') continue;
          const ai = p.ai;
          if (ai.cutT > 0) {
            ai.cutT -= dt;
          } else {
            ai.cutThink -= dt;
            if (ai.cutThink <= 0) {
              ai.cutThink = 2.4 + Math.random() * 2.2;
              if (Math.random() < 0.42) ai.cutT = 1.2;
            }
          }
          const spot = this._offSpot(p, hoopX, d);
          let tx = spot.x;
          let tz = spot.z;
          if (ai.cutT > 0) {
            tx = hoopX - d * 1.3;
            tz = clamp(p.pos.z * 0.35, -2.2, 2.2);
          }
          if (holder && Math.hypot(tx - holder.pos.x, tz - holder.pos.z) < 1.7) {
            tz += (tz >= holder.pos.z ? 1 : -1) * 1.4;
          }
          const speed = 4.45 + (teamId === 'BOS' ? 0.4 : 0);
          this._steerTo(p, tx, tz, speed, dt);
        }
      } else if (ball.state === 'loose') {
        const defs = team.filter((p) => p !== this.ctrl);
        if (!defs.length) continue;
        let chaser = null;
        let cd = 1e9;
        for (const p of defs) {
          if (p.state === 'stumble' || p.state === 'dunk') continue;
          const dd = Math.hypot(p.pos.x - ball.pos.x, p.pos.z - ball.pos.z);
          if (dd < cd) {
            cd = dd;
            chaser = p;
          }
        }
        const extra = teamId === 'HOU' ? Math.max(0, this.conf.aiSpeed - 4.95) : 0;
        for (const p of defs) {
          if (p === chaser) {
            const tx = clamp(ball.pos.x + ball.vel.x * 0.18, -COURT.playerMaxX, COURT.playerMaxX);
            const tz = clamp(ball.pos.z + ball.vel.z * 0.18, -7.0, 7.0);
            this._steerTo(p, tx, tz, 5.5 + extra, dt);
          } else {
            this._steerTo(p, ownHoopX + d * 3.2 + (p.index - 1) * 2.2, (p.index - 1) * 2.7 + d * 0.5, 4.6, dt);
          }
        }
      } else {
        // 防守：盯人
        const defs = team.filter((p) => p !== this.ctrl);
        if (!defs.length) continue;
        const opps = this.teams[other(teamId)];
        const assign = this._assignMarks(defs, opps);
        for (const p of defs) {
          if (p.charging) {
            p._wantVx = 0;
            p._wantVz = 0;
            continue;
          }
          const man = assign.get(p) || opps[0];
          let gap = man === holder ? 0.95 : pass && man === pass.receiver ? 1.1 : 1.55;
          if (ball.state === 'shot') gap = man === holder ? 1.25 : 1.35;
          const vx = ownHoopX - man.pos.x;
          const vz = -man.pos.z;
          const l = Math.hypot(vx, vz) || 1;
          const tx = clamp(man.pos.x + (vx / l) * gap, -(COURT.playerMaxX - 0.1), COURT.playerMaxX - 0.1);
          const tz = clamp(man.pos.z + (vz / l) * gap, -6.9, 6.9);
          const sp = (teamId === 'HOU' ? this.conf.aiSpeed : 5.05) + (man === holder ? 0.15 : 0);
          this._steerTo(p, tx, tz, sp, dt);

          if (man === holder && holder && ball.state === 'held' && !holder.charging) {
            const dd = Math.hypot(p.pos.x - holder.pos.x, p.pos.z - holder.pos.z);
            if (dd < 1.4) {
              p.ai.stealT -= dt;
              if (p.ai.stealT <= 0) {
                p.ai.stealT = this.conf.aiReact * (0.7 + Math.random() * 0.7);
                // 单次判定：不在这里预掷随机，成功率先 attemptSteal 内直接取 conf.aiSteal
                this.attemptSteal(p, false);
              }
            }
          }
        }
      }
    }

    // 持球 AI（非受控持球人）
    for (const p of this.players) {
      if (p === this.ctrl) continue;
      if (p === holder && ball.state === 'held') this._aiHandleBall(p, dt);
    }
  }

  _aiHandleBall(p, dt) {
    if (p.charging) {
      p._wantVx = 0;
      p._wantVz = 0;
      return;
    }
    // 压哨 pending：时钟 0 后不再发起新的出手/扣篮/传球
    if (this.clock <= 0 || this._buzzerPending) {
      p._wantVx = 0;
      p._wantVz = 0;
      return;
    }
    const d = TEAMS[p.teamId].attack;
    const hoopX = d * COURT.rimX;
    const dx = hoopX - p.pos.x;
    const dz = -p.pos.z;
    const dist = Math.hypot(dx, dz);
    const near = this._nearestOpponent(p);
    const defDist = near ? near.dist : 9;
    const ai = p.ai;

    // 到篮下直接终结
    if (dist < 3.25) {
      p._wantVx = 0;
      p._wantVz = 0;
      this.startDunk(p);
      return;
    }

    ai.handleThink -= dt;
    if (ai.handleThink <= 0) {
      ai.handleThink = this.conf.aiReact * (0.65 + Math.random() * 0.55);
      const open = defDist > 1.75;
      const shootProb = p.teamId === 'HOU' ? this.conf.shootProb : 0.56;
      if (dist > 3.6 && dist < 8.9 && open && Math.random() < shootProb) {
        this._startAICharge(p);
        return;
      }
      if (this.shotClock < 2.6 && dist < 8.8) {
        this._startAICharge(p);
        return;
      }
      const mate = this._pickPassMate(p);
      if (mate && Math.random() < 0.34) {
        const mo = this._nearestOpponent(mate);
        if (!mo || mo.dist > 1.6 || this.shotClock < 2.4) {
          this.doPass(p, mate);
          return;
        }
      }
      ai.driveSide = p.pos.z >= 0 ? (Math.random() < 0.7 ? -1 : 1) : Math.random() < 0.7 ? 1 : -1;
    }

    let vx = dx / (dist || 1);
    let vz = dz / (dist || 1);
    for (const opp of this.teams[other(p.teamId)]) {
      const ox = p.pos.x - opp.pos.x;
      const oz = p.pos.z - opp.pos.z;
      const od = Math.hypot(ox, oz);
      if (od < 2.4 && od > 0.01) {
        const w = ((2.4 - od) / 2.4) * 1.9;
        vx += (ox / od) * w;
        vz += (oz / od) * w;
      }
    }
    if (defDist < 2.3) vz += ai.driveSide * 0.5;
    if (Math.abs(p.pos.z) > 6.1) vz -= Math.sign(p.pos.z) * 0.9;
    if (Math.abs(p.pos.x) > COURT.playerMaxX - 0.4) vx -= Math.sign(p.pos.x) * 0.9;
    const l = Math.hypot(vx, vz) || 1;
    const speed = (p.teamId === 'HOU' ? this.conf.aiSpeed : 4.95) + 0.15;
    p._wantVx = (vx / l) * speed;
    p._wantVz = (vz / l) * speed;
    p.faceDir(vx, vz);
  }

  _deadSteer(dt) {
    if (!this.deadFormation) return;
    for (const p of this.players) {
      const t = this.deadFormation.get(p);
      if (!t) continue;
      if (p.state === 'celebrate') {
        p._wantVx = 0;
        p._wantVz = 0;
        continue;
      }
      this._steerTo(p, t.x, t.z, 5.8, dt, true);
    }
  }

  /* ================================================================== */
  /* 位置积分 / 分离                                                      */
  /* ================================================================== */
  _integratePlayers(dt) {
    for (const p of this.players) {
      if (p.state === 'dunk' && p._dunk) {
        p.vel.set(0, 0, 0);
        continue;
      }
      const locked = ['shoot', 'steal', 'stumble', 'celebrate'].includes(p.state);
      if (locked) {
        p.vel.multiplyScalar(Math.exp(-dt * 18));
      } else {
        const k = 1 - Math.exp(-dt * 12);
        p.vel.x += ((p._wantVx || 0) - p.vel.x) * k;
        p.vel.z += ((p._wantVz || 0) - p.vel.z) * k;
      }
      // 朝向跟随移动（AI 与玩家移动时都已设置 faceDir；锁定时不覆盖）
      if (!locked && p !== this.ctrl && !p._dunk) {
        const sp = Math.hypot(p.vel.x, p.vel.z);
        if (sp > 0.5) p.faceDir(p.vel.x, p.vel.z);
      }
      p.pos.x += p.vel.x * dt;
      p.pos.z += p.vel.z * dt;
      p.pos.x = clamp(p.pos.x, -COURT.playerMaxX, COURT.playerMaxX);
      p.pos.z = clamp(p.pos.z, -COURT.playerMaxZ, COURT.playerMaxZ);
    }
    // 球员之间简单分离
    const N = this.players.length;
    for (let i = 0; i < N; i++) {
      const a = this.players[i];
      if (a.state === 'dunk' || a._dunk) continue;
      for (let j = i + 1; j < N; j++) {
        const b = this.players[j];
        if (b.state === 'dunk' || b._dunk) continue;
        let dx = b.pos.x - a.pos.x;
        let dz = b.pos.z - a.pos.z;
        let d = Math.hypot(dx, dz);
        const minD = 0.78;
        if (d < minD) {
          if (d < 0.001) {
            dx = Math.random() - 0.5;
            dz = Math.random() - 0.5;
            d = Math.hypot(dx, dz) || 1;
          }
          const push = (minD - d) * 0.5;
          a.pos.x -= (dx / d) * push;
          a.pos.z -= (dz / d) * push;
          b.pos.x += (dx / d) * push;
          b.pos.z += (dz / d) * push;
        }
      }
    }
    for (const p of this.players) {
      p.pos.x = clamp(p.pos.x, -COURT.playerMaxX, COURT.playerMaxX);
      p.pos.z = clamp(p.pos.z, -COURT.playerMaxZ, COURT.playerMaxZ);
    }
  }

  /* ================================================================== */
  /* 持球位置 / 运球                                                      */
  /* ================================================================== */
  _updateHeldBall(dt) {
    const ball = this.ball;
    if (ball.state !== 'held') return;
    const h = ball.holder;
    if (!h) return;
    if (h.state === 'dunk') return;
    const sf = Math.sin(h.facing);
    const cf = Math.cos(h.facing);
    if (h.state === 'shoot') {
      ball.pos.set(h.pos.x + sf * 0.26, 1.95 + h.jumpY, h.pos.z + cf * 0.26);
    } else if (h.charging) {
      const c = Math.min(h.charge, 1.05);
      ball.pos.set(h.pos.x + sf * 0.32, 1.0 + c * 0.36 + h.jumpY, h.pos.z + cf * 0.32);
    } else {
      const speed = Math.hypot(h.vel.x, h.vel.z);
      const rate = 7.4 + speed * 1.05;
      h.dribblePhase += dt * rate;
      const s = Math.sin(h.dribblePhase);
      const bounce = Math.abs(s);
      const y = ball.radius + bounce * (0.9 + Math.min(speed, 7) * 0.04);
      const side = 0.3;
      const front = 0.32;
      ball.pos.set(
        h.pos.x + cf * side + sf * front,
        y,
        h.pos.z - sf * side + cf * front
      );
      if (h._dribPrev > 0 && s <= 0) {
        this.audio.bounce(0.3 + Math.min(speed, 7) * 0.05);
      }
      h._dribPrev = s;
      h.dribbleAmp = 0.85 + Math.min(speed, 7) * 0.04;
    }
    ball.sync();
  }

  /* ================================================================== */
  /* 球物理事件                                                           */
  /* ================================================================== */
  _onBallEvent(type, data) {
    switch (type) {
      case 'bounce':
        if (this.phase !== 'menu') this.audio.bounce(0.25 + (data.power || 0.5) * 0.4);
        break;
      case 'rim':
        this.audio.rim(data.power || 0.6);
        this.shake = Math.max(this.shake, 0.05);
        // 出手不再重置；碰筐才重置进攻时限
        if (this.phase === 'live' && this._shotInFlight) this.shotClock = COURT.shotClock;
        break;
      case 'backboard':
        this.audio.backboard(data.power || 0.6);
        this.shake = Math.max(this.shake, 0.05);
        if (this.phase === 'live' && this._shotInFlight) this.shotClock = COURT.shotClock;
        break;
      case 'score':
        this._handleScore(data);
        break;
      case 'outOfBounds':
        this._handleOutOfBounds();
        break;
      case 'passReached':
        this._handlePassReached(data);
        break;
      case 'shotReached':
        if (data && data.team && data.make === false) this._makeStreak[data.team] = 0;
        break;
      default:
        break;
    }
  }

  /* ---------------- 火热 / 球权辅助 ---------------- */
  _endHot(team, silent = false) {
    if (!this.hot[team]) return;
    this.hot[team] = false;
    if (!silent) this.ui.toast('火热结束', 1200);
  }

  _onPossessionChange(oldTeam, newTeam) {
    if (oldTeam && oldTeam !== newTeam) {
      this._makeStreak[oldTeam] = 0;
      this._endHot(oldTeam);
    }
  }

  _startHotIfPending(team) {
    if (!this._hotPending[team] || this.hot[team]) return;
    this._hotPending[team] = false;
    this.hot[team] = true;
    if (team === 'BOS') {
      this.ui.banner('手感火热！', 'PNE 绿区扩大，继续得分', 'hot');
    } else {
      this.ui.banner('FOX 起势了！', '对手连中，注意防守', 'hot');
    }
    this.hype = Math.min(1, this.hype + 0.3);
  }

  _handlePassReached(data) {
    if (this.phase !== 'live') return;
    const b = this.ball;
    if (b.state !== 'loose') return;
    const receiver = data.receiver;
    if (!receiver) return;
    const dist = Math.hypot(receiver.pos.x - b.pos.x, receiver.pos.z - b.pos.z);
    // 接球吸附半径 2.0m
    if (dist < SHOT.closeBonus && !b.outOfBounds) {
      b.attach(receiver);
      receiver.playAction('receive', 0.2);
      this.audio.catchBall();
      this._oobTo = null;
      if (this.possTeam !== receiver.teamId) {
        const oldTeam = this.possTeam;
        this.possTeam = receiver.teamId;
        this.shotClock = COURT.shotClock;
        this._onPossessionChange(oldTeam, receiver.teamId);
        this._startHotIfPending(receiver.teamId);
      }
    }
  }

  _checkPassIntercept() {
    const b = this.ball;
    if (b.state !== 'pass' || !b.flight || b._intercepted) return;
    const recvTeam = b.flight.receiver ? b.flight.receiver.teamId : null;
    if (!recvTeam) return;
    if (b.pos.y < 0.35 || b.pos.y > 2.1) return;
    for (const p of this.players) {
      if (p.teamId === recvTeam) continue;
      if (p.state === 'stumble' || p.state === 'dunk') continue;
      const d = Math.hypot(p.pos.x - b.pos.x, p.pos.z - b.pos.z);
      if (d < 0.62) {
        b._intercepted = true;
        // 直接断球：球交给拦截者
        b.detach();
        b.state = 'held';
        b.flight = null;
        b.attach(p);
        b.scoredOn = 0;
        b.outOfBounds = false;
        p.playAction('receive', 0.2);
        this.audio.catchBall();
        this.audio.steal();
        this.stats[p.teamId].stl++;
        const oldTeam = this.possTeam;
        this.possTeam = p.teamId;
        if (oldTeam !== p.teamId) this._onPossessionChange(oldTeam, p.teamId);
        this.shotClock = COURT.shotClock;
        this._shotInFlight = false;
        this._oobTo = null;
        this.fx.ring(p.pos.x, 0.05, p.pos.z, p.teamId === 'BOS' ? 0x3cff8f : 0xff6a4a, 0.3, 1.8, 0.4);
        this.fx.afterimage(p.root, 0x8be9ff, { life: 0.18, opacity: 0.35 });
        this.ui.banner('抢断！', p.teamId === 'BOS' ? '拦截成功！' : '传球被断了！', 'steal');
        this.hype = Math.min(1, this.hype + 0.4);
        this._startHotIfPending(p.teamId);
        this.cancelAllCharges(p);
        return;
      }
    }
  }

  _updatePickup() {
    const b = this.ball;
    if (b.state !== 'loose' || b.outOfBounds || b.scoredOn) return;
    if (b.pos.y > 1.55) return;
    let best = null;
    let bd = 1e9;
    for (const p of this.players) {
      if (p._noPickup > 0) continue;
      if (p.state === 'stumble' || p._dunk) continue;
      if (p.state === 'steal' && p._stealCooldown > 0 && p !== this.ctrl) continue;
      const d = Math.hypot(p.pos.x - b.pos.x, p.pos.z - b.pos.z);
      const reach = p === this.ctrl ? 0.82 : 0.72;
      if (d < reach && d < bd) {
        bd = d;
        best = p;
      }
    }
    if (!best) return;
    const wasShot = this._shotInFlight;
    b.attach(best);
    best.playAction('receive', 0.18);
    this.audio.catchBall();
    this._oobTo = null;
    if (this.possTeam !== best.teamId) {
      const oldTeam = this.possTeam;
      this.possTeam = best.teamId;
      this.shotClock = COURT.shotClock;
      this._onPossessionChange(oldTeam, best.teamId);
      this._startHotIfPending(best.teamId);
    }
    if (wasShot) {
      this.shotClock = COURT.shotClock;
      this._shotInFlight = false;
    }
    this.fx.ring(best.pos.x, 0.05, best.pos.z, best.teamId === 'BOS' ? 0x3cff8f : 0xff6a4a, 0.3, 1.5, 0.35);
  }

  _handleScore(data) {
    if (this.phase === 'over' || this.phase === 'break' || this.phase === 'menu') return;
    const meta = data.meta || this.ball.lastShotMeta;
    const dir = data.hoopDir;
    const attackTeam = dir > 0 ? 'BOS' : 'HOU';
    // 校验进球方向与投篮方一致：投错筐/元数据不符不计分
    if (meta && meta.team && meta.team !== attackTeam) return;
    const team = attackTeam;
    const points = meta && meta.team === team && meta.points ? meta.points : 2;
    const isGold = this.quarter >= 5;
    const isBuzzer = this._buzzerPending || this.clock <= 0;
    const S = this.stats[team];
    S.fgm++;
    S.pts += points;
    if (points === 3) S.tpm++;
    this.scores[team] += points;
    // 个人得分归属：仅当 shooter 存在且属于得分方；缺失则不记个人分（不按球队回填）
    const scorer = meta && meta.shooter && meta.shooter.teamId === team ? meta.shooter : null;
    if (scorer) {
      scorer.points = (scorer.points || 0) + points;
      scorer.fgm = (scorer.fgm || 0) + 1;
    }

    // 连中 2 球 → 挂起火热，待该队下一次进攻回合 live 开始生效；计数清零重新计
    this._makeStreak[team] = (this._makeStreak[team] || 0) + 1;
    if (this._makeStreak[team] >= 2) {
      this._makeStreak[team] = 0;
      if (!this.hot[team]) this._hotPending[team] = true;
    }

    const hoop = this.arena.hoops[dir > 0 ? 'right' : 'left'];
    hoop.onScore(1);
    this.audio.swish();
    // 得分演出统一交给 fx.scoreFX：2/3 分粒子+环，扣篮走 dunkImpact（环/火花/残影/白闪/暗角/地面环）
    this.fx.scoreFX(points, hoop.rimPos.x, hoop.rimPos.y, hoop.rimPos.z, {
      team,
      isDunk: !!(meta && meta.isDunk),
      source: meta && meta.shooter ? meta.shooter.root : null,
    });
    this.hype = 1;
    this.ui.bumpTeam(team);

    const scr = this._project(hoop.rimPos.x, hoop.rimPos.y + 0.75, hoop.rimPos.z);
    let title;
    let sub;
    let kind = '';
    if (isGold) {
      title = '金球制胜！';
      sub = `${team} 险胜`;
      kind = 'buzzer';
    } else if (isBuzzer) {
      title = '绝杀！';
      sub = `${team} +${points} · 压哨命中`;
      kind = 'buzzer';
    } else if (meta && meta.isDunk) {
      if (team === 'HOU') {
        title = '被隔扣了！';
        kind = 'dunk';
      } else if (meta.powerDunk) {
        title = '暴扣！';
        kind = 'slam';
      } else {
        title = '扣篮！';
        kind = 'dunk';
      }
      sub = `${team} +2`;
    } else if (points === 3) {
      title = '三分命中！';
      sub = `${team} +3`;
      kind = 'three';
    } else {
      title = '得分！';
      sub = `${team} +2`;
    }
    this.ui.banner(title, sub, kind);
    this.ui.popup(`+${points}`, scr.x, scr.y, `${team.toLowerCase()} ${points === 3 ? 'three' : ''}`);

    if (meta && meta.isDunk) {
      // 扣篮入筐瞬间：0.15s 慢动作 + 镜头拉近 12% 并朝扣篮者偏移 + 震屏 0.35
      this._slowmoT = 0.15;
      const kx0 = meta.shooter ? meta.shooter.pos.x : hoop.rimPos.x;
      this._camKick = { t: 0, dur: 0.58, x: clamp(kx0, -COURT.playerMaxX, COURT.playerMaxX), power: !!meta.powerDunk };
      this.shake = Math.max(this.shake, 0.35);
    } else {
      this.shake = Math.max(this.shake, points === 3 ? 0.2 : 0.12);
    }

    if (this.phase === 'live') {
      const endAfter = isBuzzer || isGold || this.clock <= 0;
      this.startDeadBall({ nextTeam: other(team), delay: COURT.deadBallSeconds, endAfter });
    } else if (this.phase === 'dead') {
      this.deadNextTeam = other(team);
      if (isGold || this.clock <= 0 || this._endAfterDead) this._endAfterDead = true;
    }
  }

  _handleOutOfBounds() {
    if (this.phase !== 'live') return;
    // 出界简化：归原进攻方；盖帽/争球出界（_oobTo=防守方）归防守方
    const nextTeam = this._oobTo || this.possTeam;
    if (this.possTeam === nextTeam) this._makeStreak[this.possTeam] = 0;
    else this._onPossessionChange(this.possTeam, nextTeam);
    this.audio.whistle();
    this.ui.toast('出界！', 1200);
    this.startDeadBall({ nextTeam, delay: COURT.deadBallSeconds });
  }

  _turnover(text, delay = COURT.deadBallSeconds) {
    if (this.phase !== 'live') return;
    this._makeStreak[this.possTeam] = 0;
    this.audio.whistle();
    this.ui.toast(text, 1200);
    this.startDeadBall({ nextTeam: other(this.possTeam), delay });
  }

  startDeadBall({ nextTeam, delay = COURT.deadBallSeconds, endAfter = false }) {
    if (this.phase !== 'live') return;
    this.phase = 'dead';
    this._manualCtrl = null;
    this.deadTimer = delay;
    this.deadNextTeam = nextTeam;
    this.deadFormation = this._computeFormation(nextTeam);
    this.cancelAllCharges();
    this._shootBuffer = 0;
    this._buzzerPending = false;
    this.buzzerWait = 0;
    this.ball.lastShotMeta = null;
    this._shotInFlight = false;
    this._oobTo = null;
    this._endAfterDead = this._endAfterDead || endAfter || this.clock <= 0;
    // 火热持续到该回合结束（死球/球权转换）
    this._endHot('BOS');
    this._endHot('HOU');
  }

  _finalizeInbound(team) {
    this.phase = 'live';
    this.possTeam = team;
    this.shotClock = COURT.shotClock;
    this._placeFormation(team);
    this.ball.outOfBounds = false;
    this.ball.scoredOn = 0;
    this.ball._intercepted = false;
    this.ball.flight = null;
    this.ball.attach(this.teams[team][0]);
    this.cancelAllCharges();
    this._shotInFlight = false;
    this._buzzerPending = false;
    this.buzzerWait = 0;
    this._buzzerAlreadySounded = false;
    this._endAfterDead = false;
    this._oobTo = null;
    this._ctrlCooldown = 0;
    this._shootBuffer = 0;
    this.ball.lastShotMeta = null;
    this.deadFormation = null;
    this._updateControl();
    this._startHotIfPending(team);
    this.hype = Math.max(this.hype * 0.8, 0.15);
  }

  /* ================================================================== */
  /* 节次 / 终场                                                          */
  /* ================================================================== */
  _quarterEnd() {
    if (this.phase === 'break' || this.phase === 'over') return;
    this.phase = 'break';
    this.cancelAllCharges();
    this._buzzerPending = false;
    this.buzzerWait = 0;
    this._shootBuffer = 0;
    this._endAfterDead = false;
    this._oobTo = null;
    this.ball.lastShotMeta = null;
    this._shotInFlight = false;
    this._endHot('BOS');
    this._endHot('HOU');
    if (!this._buzzerAlreadySounded) this.audio.buzzer();
    this._buzzerAlreadySounded = false;
    this.hype = 0.9;
    const q = this.quarter;
    const tied = this.scores.BOS === this.scores.HOU;
    if (q < COURT.quarters) {
      this._breakNextQuarter = q + 1;
      this._nextPossTeam = q % 2 === 0 ? 'BOS' : 'HOU';
      this.breakTimer = COURT.breakSeconds;
      this.ui.showBreak(
        `第 ${q} 节结束`,
        `PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,
        '下一节即将开始…'
      );
      return;
    }
    if (q === COURT.quarters && tied) {
      this._breakNextQuarter = 5;
      this._nextPossTeam = 'BOS';
      this.breakTimer = COURT.breakSeconds;
      this.ui.showBreak(
        '金球加时！',
        `PNE ${this.scores.BOS} : ${this.scores.HOU} FOX`,
        '先得分者胜 · 20 秒上限'
      );
      return;
    }
    this._finishGame();
  }

  _startNextQuarterPeriod() {
    if (this.phase !== 'break') return;
    this.quarter = this._breakNextQuarter;
    if (this.quarter > 1 && this._hint) this._hint.done3 = true;
    this.clock = this.quarter === 5 ? COURT.overtimeSeconds : COURT.quarterSeconds;
    this.shotClock = COURT.shotClock;
    this.buzzerWait = 0;
    this._buzzerPending = false;
    this._buzzerAlreadySounded = false;
    this._endAfterDead = false;
    this._oobTo = null;
    this._ctrlCooldown = 0;
    this._shootBuffer = 0;
    this._slowmoT = 0;
    this._camKick = null;
    this.hot = { BOS: false, HOU: false };
    this._hotPending = { BOS: false, HOU: false };
    this._makeStreak = { BOS: 0, HOU: 0 };
    this.deadFormation = null;
    this.cancelAllCharges();
    this.possTeam = this._nextPossTeam;
    this._placeFormation(this._nextPossTeam);
    this.ball.outOfBounds = false;
    this.ball.scoredOn = 0;
    this.ball._intercepted = false;
    this.ball.flight = null;
    this.ball.lastShotMeta = null;
    this._shotInFlight = false;
    this.ball.attach(this.teams[this._nextPossTeam][0]);
    this.phase = 'live';
    this._updateControl();
    this.ui.showScreen(null);
    this.ui.hideTransient();
    this.audio.whistle();
    this.hype = 0.5;
    this.camFocus = 0;
    if (this.quarter === 5) {
      this.ui.banner('金球加时！', '先得分者胜 · 20 秒上限', '');
    } else {
      this.ui.banner(`第 ${this.quarter} 节`, '开球！', '');
    }
  }

  _finishGame() {
    if (this.phase === 'over') return;
    this.phase = 'over';
    this.cancelAllCharges();
    this._buzzerPending = false;
    this.buzzerWait = 0;
    this._slowmoT = 0;
    this._camKick = null;
    this._shootBuffer = 0;
    this.deadFormation = null;
    this._endHot('BOS', true);
    this._endHot('HOU', true);
    if (!this._buzzerAlreadySounded) this.audio.buzzer();
    this._buzzerAlreadySounded = false;
    this.audio.roar(0.8);
    this.ui.setPauseButtonVisible(false);
    this.ui.setTouchVisible(false);
    this.ui.hideTransient();
    this._setHint(null);
    this._refreshShootMode();
    const bos = this.scores.BOS;
    const hou = this.scores.HOU;
    const tie = bos === hou;
    const userWin = bos > hou;
    if (!tie) {
      if (userWin) this.record.wins++;
      else this.record.losses++;
      try {
        setItem('bounce-record', JSON.stringify(this.record));
      } catch (_) {
        /* ignore */
      }
    }
    this.ui.updateRecord(this.record);
    const title = tie ? '平局收场' : userWin ? '胜利！' : '惜败…';
    const kicker = this.quarter >= 5 ? 'OVERTIME · FINAL' : 'FINAL';
    this._mvp = this._computeMvp();
    this.ui.showGameOver({
      title,
      kicker,
      scores: this.scores,
      stats: this.stats,
      userWin,
      tie,
      mvp: this._mvp,
    });
  }

  // 本场 MVP：两队所有球员中 points 最高；平分比 fgm；仍平按出场顺序（players 顺序，BOS 33 最先）
  _computeMvp() {
    let best = null;
    for (const p of this.players) {
      const pts = p.points || 0;
      const fgm = p.fgm || 0;
      if (!best || pts > best.pts || (pts === best.pts && fgm > best.fgm)) {
        best = { p, pts, fgm };
      }
    }
    if (!best) return null;
    return { team: best.p.teamId, number: best.p.number, points: best.pts };
  }

  /* ================================================================== */
  /* 每帧更新                                                             */
  /* ================================================================== */
  // 压哨 pending：还在空中/弹框/扣篮脚本/传球中的球必须等落定再进 break
  _buzzerStillLive() {
    const b = this.ball;
    if (b.state === 'shot' || b.state === 'pass') return true;
    for (const p of this.players) {
      if (p._dunk && !p._dunk.resolved) return true;
    }
    if (this._shotInFlight && b.state === 'loose' && b.pos.y > 0.6) return true;
    return false;
  }

  _onBuzzer() {
    if (this.phase !== 'live' || this._buzzerPending) return;
    this.cancelAllCharges();
    this._shootBuffer = 0;
    this._buzzerAlreadySounded = true;
    this.audio.buzzer();
    this.hype = 1;
    const b = this.ball;
    const dunkLive = this.players.some((p) => p._dunk && !p._dunk.resolved);
    const shotLoose = this._shotInFlight && b.state === 'loose';
    if (b.state === 'shot' || b.state === 'pass' || dunkLive || shotLoose) {
      this._buzzerPending = true;
      this.buzzerWait = 2.4; // 安全上限；正常按球权落定提前结束
      if (b.state === 'shot' || dunkLive || shotLoose) {
        this.ui.banner('压哨出手！', '', 'buzzer');
      }
    } else {
      this._quarterEnd();
    }
  }

  _deadEndPeriod() {
    if (this.quarter >= 5) this._finishGame();
    else this._quarterEnd();
  }

  _updateGame(dt, rawDt = dt) {
    this._now = performance.now();
    if (this._ctrlCooldown > 0) this._ctrlCooldown = Math.max(0, this._ctrlCooldown - rawDt);
    if (this._shootBuffer > 0) this._shootBuffer = Math.max(0, this._shootBuffer - rawDt);

    // 1) 输入事件
    const events = this.input.consumeEvents();
    for (const ev of events) {
      if (ev.type === 'pause') {
        if (['live', 'dead', 'break'].includes(this.phase)) {
          this.togglePause();
          if (this.paused) return;
        }
        continue;
      }
      if (this.phase !== 'live' || this.clock <= 0 || this._buzzerPending) {
        if (ev.type === 'shootUp') this._shootBuffer = 0;
        continue;
      }
      this._handleAction(ev);
      if (this.phase !== 'live') break;
    }
    if (this.paused) return;

    // 2) 计时与阶段
    if (this.phase === 'live') {
      if (this.clock > 0) {
        this.clock -= dt;
        if (this.clock <= 0) {
          this.clock = 0;
          this._onBuzzer();
        }
      }
    }

    if (this.phase === 'live' && !this._buzzerPending && this.clock > 0) {
      // 进攻时限：出手不重置；碰筐 / 换球权 / 前场篮板重置
      this.shotClock -= dt;
      if (this.shotClock <= 0) {
        this.shotClock = 0;
        const shotSafe =
          this.ball.state === 'shot' ||
          (this._shotInFlight && this.ball.state === 'loose' && this.ball.pos.y > 0.6);
        if (!shotSafe) this._turnover('进攻超时！', COURT.deadBallSeconds);
      }
    }

    if (this.phase === 'live') {
      for (const p of this.players) {
        p._wantVx = 0;
        p._wantVz = 0;
      }
      this._updateUserMovement(dt);
      this._updateCharges(dt);
      if (this.phase === 'live') this._updateAI(dt);
      this._integratePlayers(dt);
    } else if (this.phase === 'dead') {
      // phase 计时一律用未被慢动作缩放的真实时间 rawDt，避免自锁
      this.deadTimer -= rawDt;
      this._deadSteer(dt);
      this._integratePlayers(dt);
      if (this.deadTimer <= 0) {
        if (this._endAfterDead || this.clock <= 0) {
          this._endAfterDead = false;
          this._deadEndPeriod();
        } else {
          this._finalizeInbound(this.deadNextTeam);
        }
      }
    } else if (this.phase === 'break') {
      this.breakTimer -= rawDt;
      for (const p of this.players) {
        p._wantVx = 0;
        p._wantVz = 0;
      }
      this._integratePlayers(dt);
      if (this.breakTimer <= 0) this._startNextQuarterPeriod();
    } else if (this.phase === 'over') {
      for (const p of this.players) {
        p._wantVx = 0;
        p._wantVz = 0;
      }
      this._integratePlayers(dt);
    }

    // 3) 球、动作、表现
    this._updateDunks(dt);
    this._updateHeldBall(dt);
    this.ball.update(dt);
    if (this.phase === 'live') {
      this._checkPassIntercept();
      this._updatePickup();
    }
    this._updateControl();

    // 3b) 压哨 pending 结算：等扣篮/飞行/弹框/传球落定（或 2.4s 安全上限）后再进 break
    if (this.phase === 'live' && this._buzzerPending) {
      this.buzzerWait -= rawDt;
      if (!this._buzzerStillLive() || this.buzzerWait <= 0) {
        this._buzzerPending = false;
        this.buzzerWait = 0;
        this._quarterEnd();
      }
    }

    // 3c) 预输入：接球前按下的投篮键，接球瞬间生效
    if (
      this.phase === 'live' &&
      this._shootBuffer > 0 &&
      this.clock > 0 &&
      !this._buzzerPending &&
      this.ctrl &&
      this.ball.state === 'held' &&
      this.ball.holder === this.ctrl &&
      !this.ctrl.charging
    ) {
      this._shootBuffer = 0;
      this._beginShotOrDunk(this.ctrl);
      if (this.phase !== 'live') return;
    }

    for (const p of this.players) {
      if (p._noPickup > 0) p._noPickup -= dt;
      if (p._stealCooldown > 0) p._stealCooldown -= dt;
      if (p.state === 'shoot' && p.actionDur > 0) {
        const u = clamp(1 - p.actionT / p.actionDur, 0, 1);
        p.jumpY = Math.sin(Math.min(u / 0.92, 1) * Math.PI) * 0.3;
      } else if (p._contestT > 0) {
        p._contestT -= dt;
        const u = clamp(1 - p._contestT / 0.42, 0, 1);
        p.jumpY = Math.sin(u * Math.PI) * 0.44;
      } else if (!p._dunk) {
        p.jumpY = 0;
      }
      p.update(dt);
    }

    this.arena.update(dt, this.hype);
    this.fx.update(dt);
    this._updateTrails(dt);
    this._decay(dt);
    this._updateHints(dt);
    this._updateCamera(rawDt);
    this._updateUI(dt);
  }

  _updateTrails(dt) {
    for (const p of this.players) {
      const speed = Math.hypot(p.vel.x, p.vel.z);
      const dunking = p.state === 'dunk' && p._dunk && p._dunk.t < p._dunk.dur * 0.8;
      const fast = speed > 6.15 || (p === this.ctrl && this.input.isSprinting() && speed > 5.8);
      // 冲刺/扣篮：每帧把采样点交给 fx.ribbon（内部按时间采样/淡出）；停止调用即自动淡出
      if (dunking || fast) {
        // 注意：BOS/HOU 的 p.index 都是 0..2，必须带队伍前缀做唯一 key，避免两队同号球员串带
        const key = `${p.teamId}${p.index}`;
        this.fx.ribbon(key, p.pos.x, 0.95 + p.jumpY * 0.6, p.pos.z, p.teamId, { width: dunking ? 1.15 : 0.9 });
      }
    }
    // 球飞行拖尾继续用旧 fx.trail
    if (this.ball.state === 'shot' || this.ball.state === 'pass') {
      if (Math.random() < dt * 45) {
        this.fx.trail(
          this.ball.pos.x,
          this.ball.pos.y,
          this.ball.pos.z,
          this.ball.state === 'shot' ? 0xffb04a : 0xfff0a0,
          0.36,
          0.22
        );
      }
    }
  }

  _decay(dt) {
    this.hype += (0.1 - this.hype) * (1 - Math.exp(-dt * 0.7));
    this.shake *= Math.exp(-dt * 7.5);
    if (Math.abs(this.hype - this._lastAudioHype) > 0.035) {
      this._lastAudioHype = this.hype;
      this.audio.setHype(this.hype);
    }
  }

  /* ================================================================== */
  /* 相机与投影                                                           */
  /* ================================================================== */
  _updateCamera(dt, snap = false) {
    if (this.phase !== 'menu') {
      // 近半场跟随：camFocus 取球的 0.6 倍、clamp ±5.5，平滑 4.5
      const target = clamp(this.ball.pos.x * 0.6, -5.5, 5.5);
      const k = snap ? 1 : 1 - Math.exp(-dt * 4.5);
      this.camFocus += (target - this.camFocus) * k;
    }
    const focus = clamp(this.camFocus, -5.5, 5.5);
    const aspect = this.camera.aspect || 1.7;
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    const tanH = tanV * aspect;
    const viewW = aspect < 1.35 ? 24.5 : 23;
    let dist = Math.max(viewW / 2 / tanH, 12.8 / 2 / tanV);
    if (this.phase === 'menu') dist *= 1.02;

    // 扣篮慢动作镜头：0.18s 内拉近 12% 并朝扣篮者偏移，随后 0.4s 回位
    let kickK = 0;
    let kick = this._camKick;
    if (kick) {
      if (!snap) kick.t += dt;
      if (kick.t >= kick.dur) {
        this._camKick = null;
        kick = null;
      } else if (kick.t < 0.18) {
        kickK = this._easeInOut(kick.t / 0.18);
      } else {
        kickK = 1 - this._easeInOut((kick.t - 0.18) / 0.4);
      }
    }
    let targetX = focus;
    if (kick && kickK > 0) {
      dist /= 1 + 0.12 * kickK;
      const kx = clamp(kick.x * 0.6, -5.5, 5.5);
      targetX = focus + (kx - focus) * kickK * 0.6;
    }

    const elev = THREE.MathUtils.degToRad(22);
    const targetY = 1.6;
    const targetZ = -1.0;
    let px = targetX * 0.95;
    let py = targetY + Math.sin(elev) * dist;
    let pz = targetZ + Math.cos(elev) * dist;
    if (this.shake > 0.003) {
      const s = this.shake;
      px += (Math.random() - 0.5) * s * 1.0;
      py += (Math.random() - 0.5) * s * 0.8;
      pz += (Math.random() - 0.5) * s * 0.6;
    }
    this.camera.position.set(px, py, pz);
    this.camera.lookAt(targetX, targetY, targetZ);
    this.camera.near = 0.5;
    this.camera.far = 280;
    this.camera.updateProjectionMatrix();
  }

  _project(x, y, z) {
    this._proj.set(x, y, z).project(this.camera);
    return { x: this._proj.x * 50 + 50, y: -this._proj.y * 50 + 50 };
  }

  /* ================================================================== */
  /* HUD 刷新                                                             */
  /* ================================================================== */
  _updateUI(dt) {
    const qLabels = ['', '1st', '2nd', '3rd', '4th', 'OT'];
    this.ui.updateHud({
      bos: this.scores.BOS,
      hou: this.scores.HOU,
      clock: this.clock,
      quarterLabel: qLabels[this.quarter] || '1st',
      shotClock: this.shotClock,
      possTeam: this.possTeam,
      clockLow: this.phase === 'live' && this.clock > 0 && this.clock <= 5,
      shotLow: this.phase === 'live' && this.shotClock <= 4,
    });
    const c = this.ctrl;
    const showMeter =
      this.phase === 'live' && c && c.charging && c.humanCharge && this.ball.holder === c;
    if (showMeter) {
      const scr = this._project(c.pos.x, 2.45 + c.jumpY, c.pos.z);
      // 附带当前绿窗（火热时扩宽 20%），UI 可读取 sweetMin/sweetMax 同步绿区显示
      const sw = this._sweetWindow(c.teamId, true);
      this.ui.updateMeter({ visible: true, value: c.charge, xPct: scr.x + 5.2, yPct: scr.y - 2, sweetMin: sw.min, sweetMax: sw.max });
    } else {
      this.ui.updateMeter({ visible: false });
    }
    this._refreshShootMode();
    void dt;
  }
}
