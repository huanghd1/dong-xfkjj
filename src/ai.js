import * as THREE from 'three';

const _fwd = new THREE.Vector3(0, 0, 1);
const _left = new THREE.Vector3(1, 0, 0);

export class BajaAIDriver {
  constructor(physics, track, profile = {}) {
    this.physics = physics;
    this.track = track;
    this.basePace = profile.pace ?? 0.90;
    this.preferredLane = profile.lane ?? 0;
    this.lanePhase = profile.phase ?? 0;
    this.stuckTimer = 0;
    this._bodyFwd = new THREE.Vector3();
    this._bodyLeft = new THREE.Vector3();
  }

  update(dt, time, allVehicles, playerProgress, terrain) {
    const p = this.physics;
    p.controls.ascend = false;
    p.controls.descend = false;

    if (p.finished) {
      p.controls.throttle = 0.25;
      p.controls.brake = 0;
      p.controls.boost = false;
      return;
    }

    if (Math.abs(p.speed) < 3.0) {
      this.stuckTimer += dt;
      if (this.stuckTimer > 4.0) {
        const s = this.track.getSampleAt(p.trackT);
        p.reset(s.x, s.z, Math.atan2(s.tx, s.tz), terrain, p.trackT);
        this.stuckTimer = 0;
        return;
      }
    } else {
      this.stuckTimer = Math.max(0, this.stuckTimer - dt * 2);
    }

    this._bodyFwd.copy(_fwd).applyQuaternion(p.quaternion);
    this._bodyFwd.y = 0;
    this._bodyFwd.normalize();

    this._bodyLeft.copy(_left).applyQuaternion(p.quaternion);
    this._bodyLeft.y = 0;
    this._bodyLeft.normalize();

    const speed = Math.max(0, p.speed);
    const lookAheadT = 0.015 + Math.min(0.032, speed * 0.00046);
    const targetSample = this.track.getSampleAt(p.trackT + lookAheadT);
    const cornerSample = this.track.getSampleAt(p.trackT + lookAheadT * 1.8);

    let laneOffset = this.preferredLane + Math.sin(time * 0.32 + this.lanePhase) * 3.8;
    for (const other of allVehicles) {
      if (other === p) continue;
      const dx = other.position.x - p.position.x;
      const dz = other.position.z - p.position.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < 18 * 18 && distSq > 0.1) {
        const aheadDot = dx * this._bodyFwd.x + dz * this._bodyFwd.z;
        if (aheadDot > -2.0) {
          const leftDot = dx * this._bodyLeft.x + dz * this._bodyLeft.z;
          laneOffset += (leftDot > 0 ? 4.2 : -4.2);
        }
      }
    }
    laneOffset = Math.max(-13.0, Math.min(13.0, laneOffset));

    const tx = targetSample.x + targetSample.rx * laneOffset;
    const tz = targetSample.z + targetSample.rz * laneOffset;
    const toX = tx - p.position.x;
    const toZ = tz - p.position.z;
    const toLen = Math.hypot(toX, toZ) || 1;
    const nx = toX / toLen;
    const nz = toZ / toLen;

    const leftDot = nx * this._bodyLeft.x + nz * this._bodyLeft.z;
    const fwdDot = nx * this._bodyFwd.x + nz * this._bodyFwd.z;
    const steerCmd = Math.atan2(leftDot, Math.max(0.15, fwdDot)) * 1.55;
    p.controls.steer = Math.max(-1, Math.min(1, steerCmd));

    const upcomingCurve = Math.max(Math.abs(targetSample.curvature), Math.abs(cornerSample.curvature));
    let pace = this.basePace;
    const progressDelta = p.raceProgress - playerProgress;
    if (progressDelta > 0.08) {
      pace *= Math.max(0.82, 1 - (progressDelta - 0.08) * 0.55);
    } else if (progressDelta < -0.06) {
      pace *= Math.min(1.14, 1 + (-progressDelta - 0.06) * 0.65);
    }

    const desiredSpeed = THREE.MathUtils.lerp(60.0, 34.0, Math.min(1, upcomingCurve * 1.1)) * pace;

    if (speed < desiredSpeed) {
      p.controls.throttle = Math.min(1, 0.6 + (desiredSpeed - speed) * 0.07);
      p.controls.brake = 0;
    } else if (speed > desiredSpeed + 6.0) {
      p.controls.throttle = 0.1;
      p.controls.brake = Math.min(0.75, (speed - desiredSpeed) * 0.08);
    } else {
      p.controls.throttle = 0.5;
      p.controls.brake = 0;
    }

    // Subtle aerial hop when flying over oasis shorelines or open straights for cinematic spectacle!
    if (p.altitude > 7.0) {
      p.controls.descend = true;
    }

    p.controls.boost =
      !p.finished &&
      upcomingCurve < 0.15 &&
      Math.abs(steerCmd) < 0.22 &&
      p.boostFuel > 0.52 &&
      progressDelta < 0.03;
  }
}
