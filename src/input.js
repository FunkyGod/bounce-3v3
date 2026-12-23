/**
 * 输入：键盘 + 手机虚拟摇杆/按钮，统一成事件队列与移动向量。
 * move: x 向右为正，y 向上为正（屏幕方向）
 */
export class Input {
  constructor() {
    this.keys = new Set();
    this.events = [];
    this.joy = { x: 0, y: 0, active: false, id: null };
    this.touchSprint = false;
    this.isTouch = false;
    this.enabled = true;
    this.onAnyKey = null;
    this.onPause = null; // 由 game 注入：Esc/P 同步触发暂停/恢复（不依赖帧循环）
    this._resetVisuals = null;

    this._onKeyDown = (e) => {
      const code = e.code;
      if (this._isGameKey(code)) e.preventDefault();
      if (this.onAnyKey) this.onAnyKey();
      if (e.repeat) return;
      this.keys.add(code);
      if (!this.enabled) return;
      if (code === 'Space' || code === 'KeyJ') {
        this.events.push({ type: 'shootDown', t: e.timeStamp });
      } else if (code === 'KeyK' || code === 'KeyE') {
        this.events.push({ type: 'passDown', t: e.timeStamp });
      } else if (code === 'KeyF') {
        this.events.push({ type: 'switchDown', t: e.timeStamp });
      } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
        this.events.push({ type: 'sprintDown', t: e.timeStamp });
      } else if (code === 'Escape' || code === 'KeyP') {
        if (this.onPause) this.onPause();
        else this.events.push({ type: 'pause' });
      }
    };
    this._onKeyUp = (e) => {
      const code = e.code;
      this.keys.delete(code);
      if (!this.enabled) return;
      if (code === 'Space' || code === 'KeyJ') {
        // 若还有另一个投篮键按住则忽略
        const other = code === 'Space' ? 'KeyJ' : 'Space';
        if (!this.keys.has(other)) this.events.push({ type: 'shootUp', t: e.timeStamp });
      } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
        this.events.push({ type: 'sprintUp', t: e.timeStamp });
      }
    };
    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', () => {
      this.clearTransient();
    });
  }

  _isGameKey(code) {
    return [
      'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyJ', 'KeyK', 'KeyE', 'KeyF', 'ShiftLeft', 'ShiftRight',
    ].includes(code);
  }

  /* ---------------- 触控界面 ---------------- */
  attachTouch({ joystick, knob, shootBtn, passBtn, sprintBtn, isTouchDevice = false }) {
    this.isTouch = !!isTouchDevice;
    const R = () => Math.min(joystick.clientWidth * 0.34, 46);
    let joyRect = null;

    const setKnob = (dx, dy) => {
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const joyMove = (e) => {
      if (this.joy.id !== e.pointerId) return;
      const r = R();
      let dx = e.clientX - joyRect.cx;
      let dy = e.clientY - joyRect.cy;
      const len = Math.hypot(dx, dy);
      if (len > r) {
        dx = (dx / len) * r;
        dy = (dy / len) * r;
      }
      setKnob(dx, dy);
      this.joy.x = dx / r;
      this.joy.y = -dy / r;
    };
    const joyEnd = (e) => {
      if (this.joy.id !== e.pointerId) return;
      this.joy.id = null;
      this.joy.active = false;
      this.joy.x = 0;
      this.joy.y = 0;
      setKnob(0, 0);
    };

    joystick.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.onAnyKey) this.onAnyKey();
      const rect = joystick.getBoundingClientRect();
      joyRect = { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
      this.joy.id = e.pointerId;
      this.joy.active = true;
      try {
        joystick.setPointerCapture(e.pointerId);
      } catch (_) { /* ignore */ }
      joyMove(e);
    });
    joystick.addEventListener('pointermove', joyMove);
    joystick.addEventListener('pointerup', joyEnd);
    joystick.addEventListener('pointercancel', joyEnd);
    joystick.addEventListener('lostpointercapture', joyEnd);

    const resetters = [];
    const bindPress = (el, downType, upType) => {
      let active = false;
      resetters.push(() => {
        active = false;
        el.classList.remove('pressed');
      });
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.onAnyKey) this.onAnyKey();
        active = true;
        el.classList.add('pressed');
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) { /* ignore */ }
        if (downType && this.enabled) this.events.push({ type: downType, t: e.timeStamp });
      });
      const up = (e) => {
        if (!active) return;
        active = false;
        el.classList.remove('pressed');
        if (upType && this.enabled) this.events.push({ type: upType, t: e.timeStamp });
        e.preventDefault?.();
      };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
    };

    bindPress(shootBtn, 'shootDown', 'shootUp');
    bindPress(passBtn, 'passDown', null);
    // 冲刺是按住生效
    let sprintActive = false;
    const sprintDown = (e) => {
      e.preventDefault();
      if (this.onAnyKey) this.onAnyKey();
      if (!sprintActive) {
        sprintActive = true;
        spriteOn();
      }
    };
    const spriteOn = () => {
      this.touchSprint = true;
      sprintBtn.classList.add('pressed');
    };
    const sprintUp = (e) => {
      if (!sprintActive) return;
      sprintActive = false;
      this.touchSprint = false;
      sprintBtn.classList.remove('pressed');
      e.preventDefault?.();
    };
    resetters.push(() => {
      sprintActive = false;
      sprintBtn.classList.remove('pressed');
    });
    this._resetVisuals = () => {
      setKnob(0, 0);
      for (const r of resetters) r();
    };
    sprintBtn.addEventListener('pointerdown', sprintDown);
    sprintBtn.addEventListener('pointerup', sprintUp);
    sprintBtn.addEventListener('pointercancel', sprintUp);
    sprintBtn.addEventListener('lostpointercapture', sprintUp);
  }

  /* ---------------- 查询 ---------------- */
  consumeEvents() {
    const e = this.events;
    this.events = [];
    return e;
  }

  clearEvents() {
    this.events = [];
    this.joy.x = 0;
    this.joy.y = 0;
  }

  // 暂停/失焦时彻底清空瞬时输入（事件、按键、摇杆、触控按钮状态）
  clearTransient() {
    this.events = [];
    this.keys.clear();
    this.joy.active = false;
    this.joy.id = null;
    this.joy.x = 0;
    this.joy.y = 0;
    this.touchSprint = false;
    if (this._resetVisuals) this._resetVisuals();
  }

  getMove() {
    let x = 0;
    let y = 0;
    if (this.joy.active) {
      x = this.joy.x;
      y = this.joy.y;
    }
    if (!this.joy.active || Math.hypot(x, y) < 0.12) {
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    }
    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    return { x, y };
  }

  isSprinting() {
    return (
      this.touchSprint ||
      this.keys.has('ShiftLeft') ||
      this.keys.has('ShiftRight')
    );
  }
}
