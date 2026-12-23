import { shieldSvg } from './textures.js';
import { PHYS } from './config.js';
import { Quality } from './quality.js';

// 画质四选的单句解释与 Toast 文案（docs/copy.md §2）
const QUALITY_DESC = {
  auto: '按设备性能自动选择，推荐',
  high: '最清晰，适合新设备与桌面',
  med: '清晰与流畅兼顾',
  low: '优先流畅，弱机与串流推荐',
};
const QUALITY_LABEL = { auto: '自动', high: '高', med: '中', low: '低' };

export class UI {
  constructor() {
    const $ = (id) => document.getElementById(id);
    this.el = {
      hud: $('hud'),
      scoreHou: $('score-hou'),
      scoreBos: $('score-bos'),
      clock: $('clock'),
      quarter: $('quarter'),
      shotclock: $('shotclock'),
      blkHou: $('blk-hou'),
      blkBos: $('blk-bos'),
      banner: $('banner'),
      bannerMain: $('banner-main'),
      bannerSub: $('banner-sub'),
      toast: $('toast'),
      hint: $('hint'),
      hintTitle: $('hint-title'),
      hintSub: $('hint-sub'),
      fxLayer: $('fx-layer'),
      topbar: $('topbar'),
      btnSound: $('btn-sound'),
      btnPause: $('btn-pause'),
      touchUI: $('touch-ui'),
      joystick: $('joystick'),
      knob: $('knob'),
      btnShoot: $('btn-shoot'),
      shootLabel: $('shoot-label'),
      btnPass: $('btn-pass'),
      passLabel: $('pass-label'),
      tipPass: $('tip-pass'),
      tipShoot: $('tip-shoot'),
      btnSprint: $('btn-sprint'),
      overlayTitle: $('overlay-title'),
      overlayPause: $('overlay-pause'),
      overlayBreak: $('overlay-break'),
      overlayOver: $('overlay-over'),
      pauseScore: $('pause-score'),
      breakTitle: $('break-title'),
      breakScore: $('break-score'),
      breakSub: $('break-sub'),
      resultKicker: $('result-kicker'),
      resultTitle: $('result-title'),
      resBos: $('res-bos'),
      resHou: $('res-hou'),
      resultMvp: $('result-mvp'),
      recordText: $('record-text'),
    };

    // 注入队徽
    document.querySelectorAll('.shield').forEach((el) => {
      el.innerHTML = shieldSvg(el.dataset.team);
    });

    // 蓄力条
    this.meter = document.createElement('div');
    this.meter.className = 'meter';
    this.meter.innerHTML =
      '<div class="zone"></div><div class="fill"></div><div class="head"></div><div class="label">蓄力</div>';
    this.el.fxLayer.appendChild(this.meter);
    this.meterFill = this.meter.querySelector('.fill');
    this.meterHead = this.meter.querySelector('.head');
    this.meterLabel = this.meter.querySelector('.label');

    this.selectedDiff = 'normal';
    this.isTouch = false;
    this._last = {};
    this._bannerOutT = null;
    this._bannerHideT = null;
    this._toastT = null;
    this._popupCount = 0;
    this._qualityBtns = [];
    this._qualityDescs = [];
    this._meterCache = { visible: false, x: null, y: null, pct: null, good: null };
    this._shootMode = 'shoot';
    this._qualityWired = false;
  }

  bind(game, audio, input) {
    const el = this.el;

    // 难度
    const seg = document.getElementById('diff-seg');
    seg.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        audio.init();
        audio.uiClick();
        this.selectedDiff = b.dataset.diff;
        seg.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    // 开始
    document.getElementById('btn-start').addEventListener('click', () => {
      audio.init();
      audio.uiClick();
      game.startGame(this.selectedDiff);
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
      audio.uiClick();
      game.togglePause();
      if (!game.paused) audio.wake(); // 恢复暂停时立即唤回节拍音乐（兜底，不依赖 game.js）
    });
    document.getElementById('btn-restart').addEventListener('click', () => {
      audio.uiClick();
      game.restart();
    });
    document.getElementById('btn-quit').addEventListener('click', () => {
      audio.uiClick();
      game.quitToTitle();
    });
    document.getElementById('btn-again').addEventListener('click', () => {
      audio.uiClick();
      game.restart();
    });
    document.getElementById('btn-back-title').addEventListener('click', () => {
      audio.uiClick();
      game.quitToTitle();
    });

    // 顶栏
    el.btnSound.addEventListener('click', () => {
      audio.init();
      const muted = !audio.muted;
      audio.setMuted(muted);
      audio.uiClick();
      this.setSoundIcon(muted);
    });
    el.btnPause.addEventListener('click', () => {
      audio.uiClick();
      game.togglePause();
      if (!game.paused) audio.wake();
    });

    // 触控检测
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const fine = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);
    this.isTouch =
      coarse || (!fine && (('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0));
    document.body.classList.toggle('touch', this.isTouch);
    // 操作按钮 pc/移动端都常驻可用；移动端隐藏键位提示，PC 端在按钮上显示对应键盘按键
    input.attachTouch({
      joystick: el.joystick,
      knob: el.knob,
      shootBtn: el.btnShoot,
      passBtn: el.btnPass,
      sprintBtn: el.btnSprint,
      isTouchDevice: this.isTouch,
    });

    this._bindQuality(audio);
  }

  /* ---------------- 画质选择（标题页 + 暂停页共用） ---------------- */
  _bindQuality(audio) {
    if (this._qualityWired) return;
    this._qualityWired = true;
    this._qualityBtns = Array.from(document.querySelectorAll('[data-quality-seg] button'));
    this._qualityDescs = Array.from(document.querySelectorAll('[data-quality-desc]'));

    for (const b of this._qualityBtns) {
      b.addEventListener('click', () => {
        audio.init();
        audio.uiClick();
        const mode = b.dataset.q;
        Quality.setMode(mode);
        this.toast('画质：' + (QUALITY_LABEL[mode] || '自动'), 1400);
      });
    }

    Quality.subscribe((mode) => this.refreshQualityUI(mode));
    this.refreshQualityUI(Quality.mode);
  }

  /** 同步四选按钮的选中态与当前项解释（不触发 Toast） */
  refreshQualityUI(mode = Quality.mode) {
    for (const b of this._qualityBtns) {
      b.classList.toggle('active', b.dataset.q === mode);
    }
    const desc = QUALITY_DESC[mode] || QUALITY_DESC.auto;
    for (const d of this._qualityDescs) {
      if (d.textContent !== desc) d.textContent = desc;
    }
  }

  setTouchVisible(v) {
    this.el.touchUI.classList.toggle('hidden', !v);
  }

  setPauseButtonVisible(v) {
    this.el.btnPause.classList.toggle('hidden', !v);
  }

  setSoundIcon(muted) {
    this.el.btnSound.textContent = muted ? '🔇' : '🔊';
  }

  showScreen(name) {
    const map = {
      title: this.el.overlayTitle,
      pause: this.el.overlayPause,
      break: this.el.overlayBreak,
      over: this.el.overlayOver,
    };
    for (const k of Object.keys(map)) {
      map[k].classList.toggle('hidden', k !== name);
    }
  }

  showHud(v) {
    this.el.hud.classList.toggle('hidden', !v);
  }

  updateHud({ bos, hou, clock, quarterLabel, shotClock, possTeam, clockLow = false, shotLow = false }) {
    const L = this._last;
    if (L.bos !== bos) {
      this.el.scoreBos.textContent = bos;
      L.bos = bos;
    }
    if (L.hou !== hou) {
      this.el.scoreHou.textContent = hou;
      L.hou = hou;
    }
    const cTxt = clock <= 0 ? '0.0' : Math.min(clock, 99.9).toFixed(1);
    if (L.clock !== cTxt) {
      this.el.clock.textContent = cTxt;
      L.clock = cTxt;
    }
    if (L.clockLow !== clockLow) {
      this.el.clock.classList.toggle('low', clockLow);
      L.clockLow = clockLow;
    }
    if (L.quarter !== quarterLabel) {
      this.el.quarter.textContent = quarterLabel;
      L.quarter = quarterLabel;
    }
    const sc = Math.max(0, Math.ceil(shotClock));
    const sTxt = `00:${String(sc).padStart(2, '0')}`;
    if (L.shot !== sTxt) {
      this.el.shotclock.textContent = sTxt;
      L.shot = sTxt;
    }
    if (L.shotLow !== shotLow) {
      this.el.shotclock.classList.toggle('low', shotLow);
      L.shotLow = shotLow;
    }
    if (L.poss !== possTeam) {
      this.el.blkBos.classList.toggle('has-ball', possTeam === 'BOS');
      this.el.blkHou.classList.toggle('has-ball', possTeam === 'HOU');
      L.poss = possTeam;
    }
  }

  bumpTeam(team) {
    const el = team === 'BOS' ? this.el.blkBos : this.el.blkHou;
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 500);
  }

  banner(text, sub = '', kind = '') {
    const b = this.el.banner;
    clearTimeout(this._bannerOutT);
    clearTimeout(this._bannerHideT);
    b.className = kind ? kind : '';
    this.el.bannerMain.textContent = text;
    this.el.bannerSub.textContent = sub;
    b.classList.remove('hidden', 'out');
    // 重启动画
    b.style.animation = 'none';
    void b.offsetWidth;
    b.style.animation = '';
    this._bannerOutT = setTimeout(() => {
      b.classList.add('out');
    }, 1150);
    this._bannerHideT = setTimeout(() => {
      b.classList.add('hidden');
    }, 1480);
  }

  toast(text, ms = 1400) {
    const t = this.el.toast;
    clearTimeout(this._toastT);
    t.textContent = text;
    t.classList.remove('hidden');
    this._toastT = setTimeout(() => t.classList.add('hidden'), ms);
  }

  hideTransient() {
    clearTimeout(this._bannerOutT);
    clearTimeout(this._bannerHideT);
    clearTimeout(this._toastT);
    this.el.banner.classList.add('hidden');
    this.el.toast.classList.add('hidden');
    this.hideHint();
    this.updateMeter({ visible: false });
  }

  /** 新手提示条：舞台中上部，同时最多 1 条（标题 ≤14 字 / 副文案 ≤22 字，见 docs/copy.md §1） */
  showHint(title, sub = '') {
    const h = this.el.hint;
    if (!h) return;
    if (this.el.hintTitle.textContent !== title) this.el.hintTitle.textContent = title;
    if (this.el.hintSub.textContent !== sub) this.el.hintSub.textContent = sub;
    h.classList.remove('hidden');
  }

  hideHint() {
    this.el.hint?.classList.add('hidden');
  }

  popup(text, xPct, yPct, cls = '') {
    if (this._popupCount > 14) return;
    const d = document.createElement('div');
    d.className = 'popup ' + cls;
    d.textContent = text;
    d.style.left = Math.max(6, Math.min(94, xPct)) + '%';
    d.style.top = Math.max(8, Math.min(92, yPct)) + '%';
    this.el.fxLayer.appendChild(d);
    this._popupCount++;
    const done = () => {
      if (d.parentNode) d.parentNode.removeChild(d);
      this._popupCount = Math.max(0, this._popupCount - 1);
    };
    d.addEventListener('animationend', done);
    setTimeout(done, 1200);
  }

  // 蓄力条：只用 transform（--p）且值/位置/绿窗变化超过阈值才写 DOM，避免每帧回流。
  // sweetMin/sweetMax 可由 game.js 传入（火热时绿窗扩大），缺省回退 config.PHYS。
  updateMeter({ visible, value = 0, xPct = 50, yPct = 50, sweetMin, sweetMax }) {
    const m = this.meter;
    const c = this._meterCache;
    if (!visible) {
      if (c.visible !== false) {
        c.visible = false;
        m.style.display = 'none';
      }
      return;
    }
    if (c.visible !== true) {
      c.visible = true;
      m.style.display = 'block';
    }
    const sMin = Number.isFinite(sweetMin) ? sweetMin : PHYS.sweetMin;
    const sMax = Number.isFinite(sweetMax) ? sweetMax : PHYS.sweetMax;
    const zb = Math.round(Math.max(0, Math.min(100, (sMin / 1.06) * 100)) * 10) / 10;
    const zh = Math.round(Math.max(0, Math.min(100 - zb, ((sMax - sMin) / 1.06) * 100)) * 10) / 10;
    if (c.zb !== zb || c.zh !== zh) {
      c.zb = zb;
      c.zh = zh;
      m.style.setProperty('--zb', String(zb));
      m.style.setProperty('--zh', String(zh));
    }
    const x = Math.round(xPct * 10) / 10;
    const y = Math.round(yPct * 10) / 10;
    if (c.x !== x || c.y !== y) {
      c.x = x;
      c.y = y;
      m.style.left = x + '%';
      m.style.top = y + '%';
    }
    const v = Math.max(0, Math.min(value, 1.06));
    const pct = Math.round(Math.min(100, (v / 1.06) * 100) * 2) / 2;
    if (c.pct !== pct) {
      c.pct = pct;
      m.style.setProperty('--p', String(pct));
    }
    const good = value >= sMin && value <= sMax;
    if (c.good !== good) {
      c.good = good;
      this.meterFill.classList.toggle('good', good);
      this.meterLabel.textContent = good ? '绿区！松手' : '蓄力…';
      this.meterLabel.style.color = good ? '#7dffae' : '#ffffff';
    }
  }

  showPause(paused, scoreText = '') {
    if (paused) {
      this.el.pauseScore.textContent = scoreText;
      this.showScreen('pause');
    } else {
      this.showScreen(null);
    }
  }

  showBreak(title, scoreText, sub = '下一节即将开始…') {
    this.el.breakTitle.textContent = title;
    this.el.breakScore.textContent = scoreText;
    this.el.breakSub.textContent = sub;
    this.showScreen('break');
  }

  showGameOver({ title, kicker = 'FINAL', scores, stats, userWin, tie = false, mvp = null }) {
    this.el.resultKicker.textContent = kicker;
    this.el.resultTitle.textContent = title;
    this.el.resultTitle.classList.toggle('lose', !userWin && !tie);
    this.el.resBos.textContent = scores.BOS;
    this.el.resHou.textContent = scores.HOU;
    // 本场 MVP（可选；开发 A 传入 {team, number, points}，无则隐藏）
    const mvpEl = this.el.resultMvp;
    if (mvpEl) {
      const ok = mvp && (mvp.team === 'BOS' || mvp.team === 'HOU') && Number.isFinite(Number(mvp.points));
      if (ok) {
        mvpEl.textContent = `本场 MVP：${mvp.team} ${mvp.number ?? ''} 号 · ${Number(mvp.points)} 分`.replace(/\s+号/, ' 号');
        mvpEl.classList.remove('hidden', 'bos', 'hou');
        mvpEl.classList.add(mvp.team === 'BOS' ? 'bos' : 'hou');
      } else {
        mvpEl.classList.add('hidden');
      }
    }
    const f = (t) => `${stats[t].fgm}/${stats[t].fga}`;
    const t3 = (t) => `${stats[t].tpm}/${stats[t].tpa}`;
    document.getElementById('st-bos-fg').textContent = f('BOS');
    document.getElementById('st-bos-3p').textContent = t3('BOS');
    document.getElementById('st-bos-stl').textContent = stats.BOS.stl;
    document.getElementById('st-bos-blk').textContent = stats.BOS.blk;
    document.getElementById('st-hou-fg').textContent = f('HOU');
    document.getElementById('st-hou-3p').textContent = t3('HOU');
    document.getElementById('st-hou-stl').textContent = stats.HOU.stl;
    document.getElementById('st-hou-blk').textContent = stats.HOU.blk;
    this.showScreen('over');
  }

  updateRecord(record) {
    this.el.recordText.textContent = `战绩 ${record.wins} 胜 ${record.losses} 负`;
  }

  // 双态按钮：仅当 game 判定为防守（live 且 HOU 持球）时调用 'steal'，其余 'shoot'
  setShootMode(mode) {
    const m = mode === 'steal' ? 'steal' : 'shoot';
    if (this._shootMode === m) return;
    this._shootMode = m;
    const b = this.el.btnShoot;
    b.dataset.mode = m;
    const text = m === 'steal' ? '抢断' : '投篮';
    this.el.shootLabel.textContent = text;
    b.setAttribute('aria-label', text);
    b.setAttribute('title', m === 'steal' ? '抢断（空格 / J）' : '投篮（空格 / J）');
    if (this.el.tipShoot) this.el.tipShoot.textContent = '空格 / J';
    const passText = m === 'steal' ? '切人' : '传球';
    if (this.el.passLabel) this.el.passLabel.textContent = passText;
    else this.el.btnPass.textContent = passText;
    this.el.btnPass.setAttribute('aria-label', passText);
    this.el.btnPass.setAttribute('title', m === 'steal' ? '切人（F / E / K）' : '传球（E / K）');
    if (this.el.tipPass) this.el.tipPass.textContent = m === 'steal' ? 'E / K / F' : 'E / K';
    this.el.btnPass.classList.remove('dim');
  }
}
