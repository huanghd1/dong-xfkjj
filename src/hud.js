import { PALETTE } from './palette.js';
import { COASTAL_CITIES, OASES, getCoastRadius } from './terrain.js';

const SENS_STORAGE_KEY = 'dy480_cam_sens_v1';
export const DEFAULT_SENS = Object.freeze({ x: 2, y: 2, invertY: false });

export function formatRaceTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00.0';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const d = Math.floor((sec * 10) % 10);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${d}`;
}

export class RaceHUDAndInput {
  constructor(track, callbacks = {}) {
    this.track = track;
    this.callbacks = callbacks;

    this.keys = new Set();
    this.touchState = {};
    this.moveStick = {x:0,y:0,amount:0};
    this.hasDriven = false;
    this.toastTimer = 0;

    this.elPos = document.getElementById('hud-pos');
    this.elLap = document.getElementById('hud-lap');
    this.elTime = document.getElementById('hud-time');
    this.elAlt = document.getElementById('hud-alt');
    this.elSpeed = document.getElementById('hud-speed');
    this.elGear = document.getElementById('hud-gear');
    this.elBoostFill = document.getElementById('hud-boost-fill');
    this.warpPad = document.getElementById('touch-warp');
    this.elSuspBars = [
      document.getElementById('susp-fl'),
      document.getElementById('susp-fr'),
      document.getElementById('susp-rl'),
      document.getElementById('susp-rr')
    ];
    this.elHint = document.getElementById('hud-hint');
    this.elToast = document.getElementById('hud-toast');
    this.elFinish = document.getElementById('hud-finish');
    this.elFinishRank = document.getElementById('finish-rank');
    this.elFinishTime = document.getElementById('finish-time');
    this.elFinishBest = document.getElementById('finish-best');
    this.elSuspLabel = document.getElementById('susp-label');

    this.btnMode = document.getElementById('btn-mode');
    this.btnCam = document.getElementById('btn-cam');
    this.btnSens = document.getElementById('btn-sens');
    this.btnReset = document.getElementById('btn-reset');
    this.btnMute = document.getElementById('btn-mute');
    this.btnRestart = document.getElementById('btn-restart');

    this.sensPanel = document.getElementById('sens-panel');
    this.inpSensX = document.getElementById('sens-x');
    this.inpSensY = document.getElementById('sens-y');
    this.valSensX = document.getElementById('sens-x-val');
    this.valSensY = document.getElementById('sens-y-val');
    this.chkInvertY = document.getElementById('sens-invert-y');
    this.btnSensReset = document.getElementById('btn-sens-reset');

    this.minimapCanvas = document.getElementById('hud-minimap');
    this.minimapCtx = this.minimapCanvas ? this.minimapCanvas.getContext('2d') : null;
    this._minimapBounds = this._computeTrackBounds();

    this.sensitivity = this._loadSensitivity();
    this._bindKeyboard();
    this._bindButtons();
    this._bindSensitivityPanel();
    this._bindTouchPads();

    // Emit initial saved sensitivity right on startup
    this.callbacks.onSensitivityChange?.({ ...this.sensitivity });
  }

  _loadSensitivity() {
    try {
      const raw = localStorage.getItem(SENS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          x: Math.max(0.4, Math.min(4.0, Number(parsed.x) || DEFAULT_SENS.x)),
          y: Math.max(0.4, Math.min(4.0, Number(parsed.y) || DEFAULT_SENS.y)),
          invertY: Boolean(parsed.invertY)
        };
      }
    } catch {}
    return { ...DEFAULT_SENS };
  }

  _saveSensitivity() {
    try {
      localStorage.setItem(SENS_STORAGE_KEY, JSON.stringify(this.sensitivity));
    } catch {}
  }

  _syncSensitivityUI() {
    if (this.inpSensX) this.inpSensX.value = this.sensitivity.x.toFixed(1);
    if (this.inpSensY) this.inpSensY.value = this.sensitivity.y.toFixed(1);
    if (this.valSensX) this.valSensX.textContent = `${this.sensitivity.x.toFixed(1)}×`;
    if (this.valSensY) this.valSensY.textContent = `${this.sensitivity.y.toFixed(1)}×`;
    if (this.chkInvertY) this.chkInvertY.checked = this.sensitivity.invertY;
  }

  _bindSensitivityPanel() {
    this._syncSensitivityUI();

    const togglePanel = (forceOpen) => {
      if (!this.sensPanel || !this.btnSens) return;
      const nextOpen = forceOpen !== undefined ? forceOpen : this.sensPanel.hidden;
      if (!nextOpen && this.sensPanel.contains(document.activeElement)) document.activeElement.blur();
      if (nextOpen) this._clearTouch();
      this.sensPanel.hidden = !nextOpen;
      this.btnSens.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    };

    this.btnSens?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.btnSens.blur();
      this.callbacks.onFirstInteraction?.();
      togglePanel();
    });

    // Prevent dragging sliders inside the panel from rotating the 3D viewport behind it
    this.sensPanel?.addEventListener('pointerdown', (e) => e.stopPropagation());

    // Close panel cleanly when clicking/tapping back on the 3D canvas
    window.addEventListener('pointerdown', (e) => {
      if (!this.sensPanel || this.sensPanel.hidden) return;
      if (!this.sensPanel.contains(e.target) && e.target !== this.btnSens && !this.btnSens?.contains(e.target)) {
        togglePanel(false);
      }
    });

    const emitChange = () => {
      this._syncSensitivityUI();
      this._saveSensitivity();
      this.callbacks.onSensitivityChange?.({ ...this.sensitivity });
    };

    this.inpSensX?.addEventListener('input', () => {
      this.sensitivity.x = Number(this.inpSensX.value);
      emitChange();
    });
    this.inpSensX?.addEventListener('pointerup', () => this.inpSensX.blur());

    this.inpSensY?.addEventListener('input', () => {
      this.sensitivity.y = Number(this.inpSensY.value);
      emitChange();
    });
    this.inpSensY?.addEventListener('pointerup', () => this.inpSensY.blur());

    this.chkInvertY?.addEventListener('change', () => {
      this.sensitivity.invertY = this.chkInvertY.checked;
      this.chkInvertY.blur();
      emitChange();
    });

    this.btnSensReset?.addEventListener('click', () => {
      this.btnSensReset.blur();
      this.sensitivity = { ...DEFAULT_SENS };
      emitChange();
      this.showToast('镜头灵敏度已恢复默认', 1.0);
    });

    this._closeSensPanel = () => togglePanel(false);
  }

  _computeTrackBounds() {
    // Frame the full island continent + surrounding coastal ocean rim cleanly
    const span = 2780;
    return {
      minX: -span,
      maxX: span,
      minZ: -span,
      maxZ: span
    };
  }

  _bindKeyboard() {
    const preventCodes = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Enter', 'NumpadEnter']);
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && this.sensPanel && !this.sensPanel.hidden) {
        this._closeSensPanel?.();
        return;
      }
      if (e.target instanceof Element && e.target.closest('#sens-panel')) {
        return;
      }
      if (preventCodes.has(e.code)) e.preventDefault();
      this.callbacks.onFirstInteraction?.();

      if (!e.repeat) {
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.callbacks.onWarpBlink?.();
        if (e.code === 'KeyH'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)this.callbacks.onPort?.();
        if (e.code === 'KeyF'&&!e.ctrlKey&&!e.metaKey)this.callbacks.onWatch?.();
        if (e.code === 'KeyV') this.callbacks.onToggleVehicleMode?.();
        if (e.code === 'KeyC') this.callbacks.onCycleCamera?.();
        if (e.code === 'KeyR') this.callbacks.onResetTruck?.();
        if (e.code === 'KeyJ'&&!e.ctrlKey&&!e.metaKey)this.callbacks.compact?.();
        if (e.code === 'KeyM') this._handleMuteToggle();
      }
      if(!e.ctrlKey&&!e.metaKey)this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this._clearTouch();
    });
  }

  _bindButtons() {
    this.btnMode?.addEventListener('click', () => {
      this.btnMode.blur();
      this.callbacks.onFirstInteraction?.();
      this.callbacks.onToggleVehicleMode?.();
    });
    this.btnCam?.addEventListener('click', () => {
      this.btnCam.blur();
      this.callbacks.onFirstInteraction?.();
      this.callbacks.onCycleCamera?.();
    });
    this.btnReset?.addEventListener('click', () => {
      this.btnReset.blur();
      this.callbacks.onFirstInteraction?.();
      this.callbacks.onResetTruck?.();
    });
    this.btnMute?.addEventListener('click', () => {
      this.btnMute.blur();
      this._handleMuteToggle();
    });
    this.btnRestart?.addEventListener('click', () => {
      this.btnRestart.blur();
      this.callbacks.onFirstInteraction?.();
      this.hideFinish();
      this.callbacks.onRestartRace?.();
    });
  }

  _handleMuteToggle() {
    const muted = this.callbacks.onToggleMute?.();
    if (this.btnMute) {
      this.btnMute.dataset.muted = muted ? 'true' : 'false';
      this.btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
      this.btnMute.querySelector('.btn-text').textContent = muted ? '静音' : '音效';
    }
  }

  _bindTouchPads() {
    this.padPointers = new Map();
    for (const el of document.querySelectorAll('.touch-pad')) {
      const key = el.id.slice(6);
      const held = new Set();
      this.padPointers.set(el, held);
      this.touchState[key] = false;
      const sync = () => {
        this.touchState[key] = held.size > 0;
        el.dataset.active = String(held.size > 0);
      };
      const release = e => {
        if (held.delete(e.pointerId)) sync();
      };
      el.addEventListener('pointerdown', e => {
        e.preventDefault();
        this.callbacks.onFirstInteraction?.();
        try { el.setPointerCapture(e.pointerId); } catch {}
        if (key === 'warp' && !held.size) this.callbacks.onWarpBlink?.();
        held.add(e.pointerId);
        sync();
      });
      for (const name of ['pointerup','pointercancel','lostpointercapture']) {
        el.addEventListener(name, release);
      }
      el.addEventListener('contextmenu', e => e.preventDefault());
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.keys.clear();
        this._clearTouch();
      }
    });
    window.addEventListener('pagehide', () => this._clearTouch());
  }

  _clearTouch() {
    this.resetGestures?.();
    for (const [el, held] of this.padPointers) {
      held.clear();
      el.dataset.active = 'false';
    }
    for (const k of Object.keys(this.touchState)) this.touchState[k] = false;
  }

  applyPlayerControls(playerPhysics) {
    const k = this.keys;
    const t = this.touchState;
    const isTruck = playerPhysics.vehicleMode === 'truck';

    const drive = t.boost ? 1 : this.moveStick.amount;
    const gas = (k.has('KeyW') || k.has('ArrowUp')) ? 1 : (t.brake ? 0 : drive);
    playerPhysics.controls.analog = drive > 0 && !t.brake;
    const brake = (k.has('KeyS') || k.has('ArrowDown') || t.brake) ? 1 : 0;
    const left = (k.has('KeyA') || k.has('ArrowLeft')) ? 1 : 0;
    const right = (k.has('KeyD') || k.has('ArrowRight')) ? 1 : 0;

    // 回车键 Enter / NumpadEnter（兼容 Space / 移动端漂移键）= 双载具漂移
    const drift = k.has('Enter') || k.has('NumpadEnter') || k.has('Space') || Boolean(t.drift);
    const ascend = !isTruck && k.has('KeyE');
    const descend = !isTruck && k.has('KeyQ');
    // 长按 CapsLock = 2.3 倍速超频加速
    const overdrive = k.has('CapsLock') || (!!t.boost && !t.brake);

    playerPhysics.controls.throttle = gas;
    playerPhysics.controls.brake = brake;
    playerPhysics.controls.steer = left - right;
    playerPhysics.controls.ascend = ascend;
    playerPhysics.controls.descend = descend;
    playerPhysics.controls.handbrake = drift;
    playerPhysics.controls.boost = overdrive;
    playerPhysics.controls.overdrive = overdrive;

    const anyActive = gas > 0 || brake > 0 || left > 0 || right > 0 || ascend || descend || drift || overdrive;
    if (!this.hasDriven && anyActive) {
      this.hasDriven = true;
      this.elHint?.classList.add('is-faded');
    }
    return anyActive;
  }

  setVehicleModeLabel(mode) {
    const isTruck = mode === 'truck';
    document.body.classList.toggle('truck', isTruck);
    if (this.btnMode) {
      this.btnMode.querySelector('.btn-text').textContent = isTruck ? '皮卡' : '主舰';
    }
    if (this.elSuspLabel) {
      this.elSuspLabel.textContent = isTruck ? '悬架' : '气垫';
    }
    if (this.elHint) {
      this.elHint.textContent = isTruck
        ? 'W/S 行驶 · 左键拖动转向 · 回车 漂移 · Shift 瞬移 · 长按Caps 2.3倍速 · V 切主舰'
        : 'W/S 飞行 · 左键拖动3D控向 · 回车 漂移 · Shift 瞬移 · 长按Caps 2.3倍速 · V 切皮卡';
    }
  }

  setCameraLabel(label) {
    if (this.btnCam) {
      this.btnCam.querySelector('.btn-text').textContent = label;
    }
  }

  showToast(text, duration = 1.6) {
    if (!this.elToast) return;
    this.elToast.textContent = text;
    this.elToast.classList.add('is-visible');
    this.toastTimer = duration;
  }

  showFinish(rank, totalTime, bestLap) {
    if (!this.elFinish) return;
    if (this.elFinishRank) this.elFinishRank.textContent = `第 ${rank} 名`;
    if (this.elFinishTime) this.elFinishTime.textContent = formatRaceTime(totalTime);
    if (this.elFinishBest) this.elFinishBest.textContent = Number.isFinite(bestLap) ? formatRaceTime(bestLap) : '--:--.-';
    this.elFinish.hidden = false;
  }

  hideFinish() {
    if (this.elFinish) this.elFinish.hidden = true;
  }

  update(dt, state) {
    const { player, vehicles, rank, totalLaps, raceTime } = state;

    if (this.elPos) this.elPos.textContent = `${rank}/${vehicles.length}`;
    if (this.elLap) this.elLap.textContent = `${Math.min(player.lap, totalLaps)}/${totalLaps}`;
    if (this.elTime) this.elTime.textContent = formatRaceTime(raceTime);
    if (this.elAlt) this.elAlt.textContent = `${String(Math.round(player.altitude)).padStart(2, '0')}米`;
    if (this.elSpeed) this.elSpeed.textContent = String(player.speedKmh).padStart(3, '0');

    if (this.elGear) {
      if (player.overdrive) {
        this.elGear.textContent = '2.3倍';
      } else if (player.drifting) {
        this.elGear.textContent = '漂移';
      } else if (player.vehicleMode === 'truck') {
        this.elGear.textContent = player.gear === 0 ? '倒挡' : `${player.gear}档`;
      } else {
        this.elGear.textContent = player.flightMode ? '飞行' : (player.gear === 0 ? '倒挡' : `${player.gear}档`);
      }
    }

    const charging = player.boostFuel < .32 || player.warpCooldown > 0;
    if(this.warpCharging !== charging){
      this.warpCharging = charging;
      this.warpPad.classList.toggle('charging',charging);
    }
    if (this.elBoostFill) {
      this.elBoostFill.style.transform = `scaleX(${player.boostFuel.toFixed(3)})`;
    }

    for (let i = 0; i < 4; i++) {
      const bar = this.elSuspBars[i];
      if (!bar) continue;
      const w = player.wheels[i];
      const pct = player.flightMode
        ? (player.controls.ascend ? 1.0 : 0.45)
        : (w.grounded ? Math.max(0.15, Math.min(1, w.compressionRatio)) : 0.08);
      bar.style.transform = `scaleY(${pct.toFixed(2)})`;
      bar.dataset.air = player.flightMode || !w.grounded ? 'true' : 'false';
    }

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0 && this.elToast) {
        this.elToast.classList.remove('is-visible');
      }
    }

    this._renderMinimap(vehicles, player);
  }

  _buildMinimapBackdrop(w, h, toX, toY, scale) {
    const bg = document.createElement('canvas');
    bg.width = w;
    bg.height = h;
    const ctx = bg.getContext('2d');

    // Deep outer ocean backdrop
    ctx.fillStyle = 'rgba(20, 52, 70, 0.72)';
    ctx.fillRect(0, 0, w, h);

    // Organic Island Continent Silhouette
    const traceIsland = () => {
      ctx.beginPath();
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        const r = getCoastRadius(ang) - 95;
        const px = toX(Math.cos(ang) * r);
        const py = toY(Math.sin(ang) * r);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    ctx.save();
    traceIsland();
    ctx.clip();

    // West Half = Golden Desert, East Half = Lush Emerald Forest
    const grad = ctx.createLinearGradient(toX(-420), 0, toX(420), 0);
    grad.addColorStop(0, 'rgba(201, 163, 129, 0.56)');
    grad.addColorStop(1, 'rgba(67, 108, 63, 0.62)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 5 Symbolic Turquoise Desert Oases
    for (const o of OASES) {
      ctx.beginPath();
      ctx.ellipse(toX(o.x), toY(o.z), Math.max(2.2, o.rx * scale * 0.85), Math.max(2.0, o.rz * scale * 0.85), 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(54, 134, 118, 0.82)';
      ctx.fill();
    }

    // 3 Coastal Cities Architectural Clusters along Eastern Bayfronts
    for (const c of COASTAL_CITIES) {
      const cx = toX(c.x);
      const cy = toY(c.z);
      const cr = Math.max(3.6, c.radius * scale * 0.85);
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(211, 196, 182, 0.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 234, 224, 0.78)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();

    // Subtle sunlit beach shoreline stroke
    traceIsland();
    ctx.strokeStyle = 'rgba(213, 186, 152, 0.45)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Grand Island Circuit Path
    ctx.beginPath();
    const samples = this.track.samples;
    for (let i = 0; i < samples.length; i += 4) {
      const px = toX(samples[i].x);
      const py = toY(samples[i].z);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(211, 196, 182, 0.62)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if(this.flyPath){
      ctx.beginPath();
      for(const pt of this.flyPath)ctx.lineTo(toX(pt.x),toY(pt.z));
      ctx.strokeStyle='rgba(157,228,250,.9)';
      ctx.setLineDash([2,1.4]);ctx.lineWidth=1.3;ctx.stroke();ctx.setLineDash([]);
      ctx.beginPath();
      for(let i=0;i<=samples.length/3;i+=4)ctx.lineTo(toX(samples[i].x),toY(samples[i].z));
      ctx.strokeStyle='#ebac60';ctx.lineWidth=2;ctx.stroke();
    }
    const start = this.track.checkpoints[0];
    ctx.fillStyle = PALETTE.HIGHLIGHT;
    ctx.fillRect(toX(start.x) - 3.2, toY(start.z) - 1.4, 6.4, 2.8);

    return bg;
  }

  _renderMinimap(vehicles, player) {
    const ctx = this.minimapCtx;
    if (!ctx) return;
    const w = this.minimapCanvas.width;
    const h = this.minimapCanvas.height;
    const b = this._minimapBounds;
    const scaleX = (w - 8) / (b.maxX - b.minX);
    const scaleZ = (h - 8) / (b.maxZ - b.minZ);
    const scale = Math.min(scaleX, scaleZ);
    const offX = (w - (b.maxX - b.minX) * scale) * 0.5;
    const offY = (h - (b.maxZ - b.minZ) * scale) * 0.5;

    const toX = (wx) => offX + (wx - b.minX) * scale;
    const toY = (wz) => offY + (wz - b.minZ) * scale;

    if (!this._minimapBackdrop) {
      this._minimapBackdrop = this._buildMinimapBackdrop(w, h, toX, toY, scale);
    }
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(this._minimapBackdrop, 0, 0);

    for (const v of vehicles) {
      if (v === player) continue;
      ctx.beginPath();
      ctx.arc(toX(v.position.x), toY(v.position.z), 2.5, 0, Math.PI * 2);
      ctx.fillStyle = PALETTE.ACCENT;
      ctx.fill();
    }

    const px = toX(player.position.x);
    const py = toY(player.position.z);
    ctx.beginPath();
    ctx.arc(px, py, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.HIGHLIGHT;
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = PALETTE.OBSIDIAN;
    ctx.stroke();
  }
}
