import * as THREE from 'three';
import { COURT, PHYS } from './config.js';
import { createShadowTexture } from './textures.js';

/**
 * 篮球：持球 / 投篮抛物线 / 传球 / 自由弹跳物理 + 篮筐、篮板、地板碰撞。
 */
export class Ball {
  constructor(scene) {
    this.radius = PHYS.ballRadius;
    this.pos = new THREE.Vector3(0, 1, 0);
    this.vel = new THREE.Vector3();
    this.state = 'loose'; // held | shot | pass | loose
    this.holder = null;
    this.flight = null;
    this.lastShotMeta = null;
    this.scoredOn = 0; // 本次球权已在哪一侧篮筐得分（防止重复计分）
    this.outOfBounds = false;
    this.onEvent = null;

    // ---- 模型 ----
    this.group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe97a22,
      roughness: 0.62,
      metalness: 0.05,
      emissive: 0x3a1600,
      emissiveIntensity: 0.35,
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(this.radius, 20, 16), mat);
    this.group.add(ball);
    const seamMat = new THREE.MeshBasicMaterial({ color: 0x241408 });
    const r = this.radius + 0.0025;
    const seam1 = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0065, 6, 26), seamMat);
    seam1.rotation.x = Math.PI / 2;
    const seam2 = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0065, 6, 26), seamMat);
    seam2.rotation.y = Math.PI / 2;
    const seam3 = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 26), seamMat);
    seam3.rotation.x = Math.PI / 2;
    seam3.rotation.y = 0.6;
    seam3.scale.set(0.7, 1, 0.7);
    this.group.add(seam1, seam2, seam3);
    this.spin = new THREE.Vector3(0, 0, 0);
    scene.add(this.group);

    // 球的软阴影
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.8, 0.8),
      new THREE.MeshBasicMaterial({
        map: createShadowTexture(),
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        toneMapped: false,
      })
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.024;
    this.shadow.renderOrder = 3;
    scene.add(this.shadow);
  }

  emit(type, data = {}) {
    if (this.onEvent) this.onEvent(type, data);
  }

  get altitude() {
    return this.pos.y;
  }

  /* ---------------- 状态切换 ---------------- */
  attach(player) {
    // 换持球人时清掉旧持球人的 hasBall，避免死球/开球换人后残留
    if (this.holder && this.holder !== player) this.holder.hasBall = false;
    this.state = 'held';
    this.holder = player;
    this.flight = null;
    this.scoredOn = 0;
    this.outOfBounds = false;
    player.hasBall = true;
  }

  detach() {
    if (this.holder) this.holder.hasBall = false;
    this.holder = null;
  }

  launchShot(from, target, T, arc, meta) {
    this.detach();
    this.state = 'shot';
    this.lastShotMeta = meta;
    this.flight = {
      type: 'shot',
      from: from.clone(),
      to: target.clone(),
      T: Math.max(T, 0.25),
      t: 0,
      arc,
      meta,
    };
    this.pos.copy(from);
    this.vel.set(0, 0, 0);
    this.spin.set(-9, 2, 0);
    this.scoredOn = 0;
    this.outOfBounds = false;
    this.emit('shotLaunch', meta);
  }

  launchPass(from, to, T, arc, receiver) {
    this.detach();
    this.state = 'pass';
    this.flight = {
      type: 'pass',
      from: from.clone(),
      to: to.clone(),
      T: Math.max(T, 0.16),
      t: 0,
      arc,
      receiver,
    };
    this.pos.copy(from);
    this.spin.set(-6, 1, 0);
    this.scoredOn = 0;
    this.outOfBounds = false;
    this.emit('passLaunch', { receiver });
  }

  dropLoose(vel = new THREE.Vector3()) {
    this.detach();
    this.state = 'loose';
    this.flight = null;
    this.vel.copy(vel);
    this.emit('loose');
  }

  /* ---------------- 每帧更新 ---------------- */
  update(dt) {
    if (this.state === 'held') {
      this.sync();
      return;
    }

    if (this.state === 'shot' || this.state === 'pass') {
      const f = this.flight;
      f.t += dt;
      const u = Math.min(f.t / f.T, 1);
      this.pos.x = f.from.x + (f.to.x - f.from.x) * u;
      this.pos.z = f.from.z + (f.to.z - f.from.z) * u;
      this.pos.y = f.from.y + (f.to.y - f.from.y) * u + f.arc * Math.sin(Math.PI * u);

      // 旋转
      this.group.rotation.x += dt * 10;
      this.group.rotation.z += dt * 2;

      if (f.t >= f.T) {
        const vx = (f.to.x - f.from.x) / f.T;
        const vz = (f.to.z - f.from.z) / f.T;
        const vy = (-f.arc * Math.PI) / f.T;
        this.pos.copy(f.to);
        this.vel.set(vx, vy, vz);
        if (f.type === 'shot') {
          this.state = 'loose';
          const meta = f.meta;
          this.flight = null;
          this.lastShotMeta = meta;
          this.emit('shotReached', meta);
        } else {
          const receiver = f.receiver;
          this.state = 'loose';
          this.flight = null;
          // 接球未在吸附半径内：球落在目标点附近（保留很小余速），不因高速飞向远处被二次吸附
          this.vel.multiplyScalar(0.1);
          this.emit('passReached', { receiver, pos: this.pos.clone() });
        }
      }
      this.updateShadow();
      this.sync();
      return;
    }

    // ---- 自由物理 ----
    if (this.state === 'loose') {
      const prevY = this.pos.y;
      const prevX = this.pos.x;
      const prevZ = this.pos.z;
      const r = this.radius;
      this.vel.y -= PHYS.gravity * dt;
      this.pos.addScaledVector(this.vel, dt);

      // 地面
      if (this.pos.y < r) {
        this.pos.y = r;
        if (this.vel.y < -1.2) {
          this.emit('bounce', { power: Math.min(-this.vel.y / 9, 1) });
          this.vel.y = -this.vel.y * 0.64;
        } else {
          this.vel.y = 0;
        }
        if (this.vel.y > -0.4) this.vel.y = Math.max(this.vel.y, 0) * 0.5;
        this.vel.x *= 0.88;
        this.vel.z *= 0.88;
        // 滚动摩擦
        const fr = Math.exp(-1.3 * dt);
        if (this.vel.y <= 0.01) {
          this.vel.x *= fr;
          this.vel.z *= fr;
        }
      }

      // 篮板碰撞（双向：从场内或板后撞上都要反弹，禁止穿板）
      for (const dir of [1, -1]) {
        const bbX = dir * COURT.backboardX;
        const sPrev = prevX * dir - bbX; // 上一帧在板哪一侧（>0 板后，<0 场内）
        const sNow = this.pos.x * dir - bbX;
        if (
          Math.abs(this.pos.z) < COURT.backboardHalfW + r &&
          this.pos.y > COURT.backboardBottom - r &&
          this.pos.y < COURT.backboardTop + r
        ) {
          if (sPrev >= r && sNow < r) {
            // 从板后撞上/穿过 → 推回板后
            this.pos.x = dir * (bbX + r + 0.004);
            if (this.vel.x * dir < 0) {
              this.vel.x = -this.vel.x * 0.56;
              this.vel.z *= 0.9;
              this.vel.y *= 0.94;
              this.emit('backboard', { power: Math.min(Math.abs(this.vel.x) / 6, 1) });
            }
          } else if (sPrev <= -r && sNow > -r) {
            // 从场内撞上/穿过 → 推回场内
            this.pos.x = dir * (bbX - r - 0.004);
            if (this.vel.x * dir > 0) {
              this.vel.x = -this.vel.x * 0.56;
              this.vel.z *= 0.9;
              this.vel.y *= 0.94;
              this.emit('backboard', { power: Math.min(Math.abs(this.vel.x) / 6, 1) });
            }
          }
        }
      }

      // 篮筐碰撞 & 得分判定
      for (const dir of [1, -1]) {
        const cx = dir * COURT.rimX;
        const cz = 0;
        const dx = this.pos.x - cx;
        const dz = this.pos.z - cz;
        const rXZ = Math.hypot(dx, dz);

        // 筐圈（圆环）碰撞
        if (rXZ > 1e-4) {
          const px = cx + (dx / rXZ) * COURT.rimRadius;
          const py = COURT.rimY;
          const pz = cz + (dz / rXZ) * COURT.rimRadius;
          const nx = this.pos.x - px;
          const ny = this.pos.y - py;
          const nz = this.pos.z - pz;
          const d = Math.hypot(nx, ny, nz);
          const minD = r + COURT.rimTube;
          if (d < minD && d > 1e-5) {
            const n = new THREE.Vector3(nx / d, ny / d, nz / d);
            this.pos.addScaledVector(n, minD - d);
            const vn = this.vel.dot(n);
            if (vn < 0) {
              this.vel.addScaledVector(n, -(1 + 0.52) * vn);
              this.vel.multiplyScalar(0.95);
              this.emit('rim', { power: Math.min(Math.abs(vn) / 6, 1) });
            }
          }
        }

        // 得分：从上向下穿过篮圈平面且在圈内
        if (
          this.scoredOn !== dir &&
          prevY >= COURT.rimY - 0.02 &&
          this.pos.y < COURT.rimY &&
          this.vel.y < 0 &&
          rXZ < COURT.rimRadius - 0.02
        ) {
          this.scoredOn = dir;
          this.emit('score', { hoopDir: dir, meta: this.lastShotMeta });
        }
      }

      // 出界（持球人不算；这里仅自由球，按 14.0/7.5 边线）
      if (
        !this.outOfBounds &&
        (Math.abs(this.pos.x) > COURT.halfX || Math.abs(this.pos.z) > COURT.halfZ)
      ) {
        this.outOfBounds = true;
        this.emit('outOfBounds', {});
      }

      // 旋转视觉
      const sp = Math.hypot(this.vel.x, this.vel.z);
      this.group.rotation.x += dt * (sp * 1.8 + this.vel.y * 0.4);
      this.group.rotation.z += dt * 1.2;
      void prevZ;
    }

    this.updateShadow();
    this.sync();
  }

  updateShadow() {
    const h = Math.max(this.pos.y, 0);
    const s = Math.max(0.35, 1 - h * 0.1);
    this.shadow.position.set(this.pos.x, 0.024, this.pos.z);
    this.shadow.scale.set(s, s, 1);
    this.shadow.material.opacity = Math.max(0.15, 0.7 - h * 0.05);
    this.shadow.visible = this.group.visible;
  }

  sync() {
    this.group.position.copy(this.pos);
  }

  setVisible(v) {
    this.group.visible = v;
    this.shadow.visible = v;
  }
}
