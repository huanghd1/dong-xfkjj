import {contact} from './collision.js';
import * as THREE from 'three';

const GRAVITY = 22.0;

const _tmpV1 = new THREE.Vector3();
const _tmpV2 = new THREE.Vector3();
const _tmpV3 = new THREE.Vector3();
const _tmpV4 = new THREE.Vector3();
const _tmpQ = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);
const _fwdLocal = new THREE.Vector3(0, 0, 1);
const _leftLocal = new THREE.Vector3(1, 0, 0);

const CORNER_DEFS = [
  { id: 'FL', x: 1.38, y: 0.0, z: 1.72, tx: 1.14, ty: 0.26, tz: 1.58, front: true, left: true },
  { id: 'FR', x: -1.38, y: 0.0, z: 1.72, tx: -1.14, ty: 0.26, tz: 1.58, front: true, left: false },
  { id: 'RL', x: 1.44, y: 0.0, z: -1.68, tx: 1.16, ty: 0.26, tz: -1.52, front: false, left: true },
  { id: 'RR', x: -1.44, y: 0.0, z: -1.68, tx: -1.16, ty: 0.26, tz: -1.52, front: false, left: false }
];

export class BajaVehiclePhysics {
  constructor(options = {}) {
    this.id = options.id || 'player';
    this.isPlayer = Boolean(options.isPlayer);
    this.vehicleMode = options.vehicleMode || 'hover'; // 'hover' (wheelless cruiser) | 'truck' (4-wheel Baja truck)

    this.mass = 1550;
    this.invMass = 1 / this.mass;
    this.invInertia = new THREE.Vector3(1 / 2500, 1 / 2900, 1 / 1280);

    // Hover repulsor cushion params
    this.hoverHeight = 2.25;
    this.cushionReach = 4.6;
    this.kHover = 24000;
    this.cHoverBump = 5200;
    this.cHoverRebound = 4400;

    // 4-Wheel Baja Trophy Truck suspension params
    this.wheelRadius = 0.56;
    this.truckRestLength = 0.78;
    this.truckMaxComp = 0.62;
    this.kTruckSpring = 32500;
    this.cTruckBump = 4500;
    this.cTruckRebound = 5900;
    this.kAntiRoll = 7800;

    // 6-DOF Rigid Body State
    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.quaternion = new THREE.Quaternion();
    this.angularVelocity = new THREE.Vector3();

    this.controls = {
      throttle: 0,
      brake: 0,
      steer: 0,
      ascend: false,
      descend: false,
      handbrake: false,
      boost: false,
      overdrive: false,
      analog: false,
      aimActive: false,
      aimYaw: 0,
      aimPitch: 0
    };

    this.steerAngle = 0;
    this.truckSteerAngle = 0;
    this.speed = 0;
    this.speedKmh = 0;
    this.rpm = 1400;
    this.gear = 1;
    this.boostFuel = 1.0;
    this.boosting = false;
    this.overdrive = false;
    this.drifting = false;
    this.warpCooldown = 0;
    this.groundedCount = 4;
    this.altitude = 2.2;
    this.flightMode = false;
    this.overWater = false;
    this.airTime = 0;
    this.lastAirTime = 0;
    this.landingImpact = 0;
    this.collisionImpact = 0;
    this.totalSlip = 0;
    this.sandFactor = 0;
    this.braking = false;

    this.trackT = 0;
    this.lap = 1;
    this.nextCheckpoint = 1;
    this.raceProgress = 0;
    this.finished = false;
    this.finishTime = 0;
    this.bestLap = Infinity;
    this.currentLapStart = 0;

    this.wheels = CORNER_DEFS.map((def) => ({
      ...def,
      localMount: new THREE.Vector3(def.x, def.y, def.z),
      truckMount: new THREE.Vector3(def.tx, def.ty, def.tz),
      worldMount: new THREE.Vector3(),
      contactPoint: new THREE.Vector3(),
      contactNormal: new THREE.Vector3(0, 1, 0),
      compression: 0.4,
      prevCompression: 0.4,
      truckCompression: 0.26,
      prevTruckCompression: 0.26,
      compressionRatio: 0.4,
      grounded: true,
      inWater: false,
      spinAngle: 0,
      spinVel: 0,
      slipIntensity: 0,
      sandFactor: 0,
      loadForce: 0
    }));

    this._surfBuf = {};
  }

  setVehicleMode(mode, terrain) {
    if (mode !== 'hover' && mode !== 'truck') return;
    if (this.vehicleMode === mode) return;
    this.vehicleMode = mode;

    const surf = terrain.sampleSurface(this.position.x, this.position.z, this._surfBuf);
    if (mode === 'hover') {
      // Smooth instant lift onto repulsor cushion
      if (this.position.y < surf.supportHeight + 1.8) {
        this.position.y = surf.supportHeight + 2.05;
        this.velocity.y = Math.max(this.velocity.y, 2.2);
      }
      this.angularVelocity.set(0, 0, 0);
    } else {
      // Smooth transition onto 4-wheel suspension (keep momentum & drop cleanly!)
      this.flightMode = false;
      this.angularVelocity.multiplyScalar(0.25);
      // Level extreme hover roll when converting to wheeled truck
      const eul = new THREE.Euler().setFromQuaternion(this.quaternion, 'YXZ');
      this.quaternion.setFromEuler(new THREE.Euler(eul.x * 0.4, eul.y, 0, 'YXZ'));
      for (const w of this.wheels) {
        w.truckCompression = 0.25;
        w.prevTruckCompression = 0.25;
      }
    }
  }

  reset(x, z, yaw, terrain, trackT = 0) {
    const surf = terrain.sampleSurface(x, z, this._surfBuf);
    const startH = this.vehicleMode === 'truck' ? 1.12 : this.hoverHeight;
    this.position.set(x, surf.supportHeight + startH, z);
    this.velocity.set(0, 0, 0);
    this.angularVelocity.set(0, 0, 0);
    this.quaternion.setFromAxisAngle(_up, yaw);

    this.steerAngle = 0;
    this.truckSteerAngle = 0;
    this.speed = 0;
    this.speedKmh = 0;
    this.rpm = 1300;
    this.gear = 1;
    this.altitude = startH;
    this.flightMode = false;
    this.overWater = surf.isWater;
    this.airTime = 0;
    this.landingImpact = 0;
    this.collisionImpact = this.lastAirTime = this.totalSlip = 0;
    this.overdrive = this.boosting = this.braking = this.drifting = false;
    this.trackT = trackT;

    for (const w of this.wheels) {
      w.compression = 0.45;
      w.prevCompression = 0.45;
      w.truckCompression = 0.26;
      w.prevTruckCompression = 0.26;
      w.compressionRatio = 0.42;
      w.grounded = true;
      w.inWater = surf.isWater;
      w.slipIntensity = 0;
      w.spinVel = 0;
    }
  }

  /**
   * Forward teleport with a 135 m ship or 115 m truck range.
   * Safely clears obstacles & terrain while adding a crisp forward momentum surge!
   */
  executeWarpBlink(terrain, field, aimDir = null) {
    if (this.warpCooldown > 0 || this.boostFuel < 0.32) return null;

    const startPos = this.position.clone();
    const isHover = this.vehicleMode !== 'truck';
    const warpDist = isHover ? 135.0 : 115.0;

    // Direction: 3D camera/ship aim for Hover Cruiser; strictly horizontal forward for Cybertruck (车不用上下)
    const dir = new THREE.Vector3();
    if (aimDir && aimDir.lengthSq() > 0.01) {
      dir.copy(aimDir);
    } else {
      dir.copy(_fwdLocal).applyQuaternion(this.quaternion);
    }
    if (!isHover) {
      dir.y = 0;
    }
    if (dir.lengthSq() < 0.001) dir.set(0, 0, -1);
    dir.normalize();

    // Try the furthest safe landing along the requested path. Do not
    // clamp a jump back inside the island behind the player, displace it
    // sideways through another tower, or charge for a blocked attempt.
    let destX,destY,destZ,destSurf,found=false;
    for(let d=warpDist;d>=15;d-=4){
      destX=startPos.x+dir.x*d;
      destZ=startPos.z+dir.z*d;
      if(destX*destX+destZ*destZ>3317*3317)continue;
      destSurf=terrain.sampleSurface(destX,destZ,this._surfBuf);
      destY=destSurf.supportHeight+(isHover?
        THREE.MathUtils.clamp(startPos.y+dir.y*d-destSurf.supportHeight,this.hoverHeight,280):1.35);
      if(field.blocked(destX,destY,destZ,4.25))continue;
      found=true;
      break;
    }
    if(!found)return null;
    this.altitude=destY-destSurf.supportHeight-(isHover?0:.85);
    this.overWater=destSurf.isWater&&this.altitude<(isHover?11:2.4);

    this.position.set(destX, destY, destZ);
    this.boostFuel = Math.max(0, this.boostFuel - 0.34);
    this.warpCooldown = 0.38;

    // Align vehicle heading cleanly along warp vector & grant crisp forward momentum surge!
    const warpYaw = Math.atan2(dir.x, dir.z);
    if (isHover) {
      const targetPitch = Math.asin(THREE.MathUtils.clamp(-dir.y, -0.55, 0.55));
      this.quaternion.setFromEuler(new THREE.Euler(targetPitch, warpYaw, 0, 'YXZ'));
      const surgeSpd = Math.max(54, this.velocity.length() + 14);
      this.velocity.copy(dir).multiplyScalar(Math.min(88, surgeSpd));
      this.flightMode = (destY - destSurf.supportHeight) > 5.0;
    } else {
      this.quaternion.setFromEuler(new THREE.Euler(0, warpYaw, 0, 'YXZ'));
      const surgeSpd = Math.max(44, this.velocity.length() + 12);
      this.velocity.set(dir.x * Math.min(72, surgeSpd), -2.2, dir.z * Math.min(72, surgeSpd));
      this.angularVelocity.set(0, 0, 0);
      this.landingImpact = Math.max(this.landingImpact, 0.55);
    }

    const endPos = this.position.clone();
    return {
      startPos,
      endPos,
      dist: Math.round(startPos.distanceTo(endPos)),
      isWater: destSurf.isWater
    };
  }

  step(dt, terrain, allowDrive = true) {
    if (this.warpCooldown > 0) this.warpCooldown = Math.max(0, this.warpCooldown - dt);
    if (this.vehicleMode === 'truck') {
      this._stepTruck(dt, terrain, allowDrive);
    } else {
      this._stepHover(dt, terrain, allowDrive);
    }
  }

  /* =====================================================================
     MODE 1: SMOKED-GLASS RAINCLOUD CRUISER (3D View-Steered Flight + Drift!)
     ===================================================================== */
  _stepHover(dt, terrain, allowDrive) {
    const ctrl = this.controls;
    const throttle = allowDrive ? Math.max(0, Math.min(1, ctrl.throttle)) : 0;
    const brake = allowDrive ? Math.max(0, Math.min(1, ctrl.brake)) : 0;
    const rawSteer = allowDrive ? Math.max(-1, Math.min(1, ctrl.steer)) : 0;
    const drift = allowDrive && Boolean(ctrl.handbrake);
    const ascendKey = allowDrive && Boolean(ctrl.ascend);
    const descendKey = allowDrive && Boolean(ctrl.descend);
    this.drifting = drift && this.speed > 10;

    const currentEuler = new THREE.Euler().setFromQuaternion(this.quaternion, 'YXZ');
    let yaw = currentEuler.y;

    // Camera-aim steering: when moving forward (W), smoothly turn toward camera horizontal aim!
    let combinedSteer = rawSteer, turnError=0;
    if (allowDrive && ctrl.aimActive && throttle > 0.05 && Math.abs(rawSteer) < 0.1) {
      const yawErr = Math.atan2(Math.sin(ctrl.aimYaw - yaw), Math.cos(ctrl.aimYaw - yaw));
      turnError = yawErr;
      combinedSteer = THREE.MathUtils.clamp(yawErr * 1.85, -1, 1);
    }

    // Camera-aim vertical 3D flight control (look UP + W -> climb; look DOWN + W -> dive!)
    const viewPitchCmd = (allowDrive && ctrl.aimActive && throttle > 0.05) ? ctrl.aimPitch : 0;
    const ascend = ascendKey || viewPitchCmd > 0.07;
    const descend = descendKey || viewPitchCmd < -0.07;

    const bodyFwd = _tmpV1.copy(_fwdLocal).applyQuaternion(this.quaternion).normalize();
    const horizFwd = new THREE.Vector3(bodyFwd.x, 0, bodyFwd.z);
    if (horizFwd.lengthSq() < 0.001) horizFwd.set(0, 0, -1);
    horizFwd.normalize();
    const horizLeft = new THREE.Vector3().crossVectors(_up, horizFwd).normalize();

    this.speed = this.velocity.dot(horizFwd);
    const vLat = this.velocity.dot(horizLeft);
    const absSpeed = Math.abs(this.speed);
    this.speedKmh = Math.round(this.velocity.length() * 3.6);
    this.braking = brake > 0.15 && this.speed > 2.5;

    this.steerAngle += (combinedSteer - this.steerAngle) * Math.min(1, 15.5 * dt);

    // Caps Lock 2.3x Hyper-Speed Overdrive!
    this.overdrive = allowDrive && Boolean(ctrl.overdrive);
    this.boosting = this.overdrive && throttle > 0.05;
    const speedMul = this.overdrive ? 2.3 : 1.0;

    // Warp energy regenerates fast while drifting or flying!
    const recharge = 0.14 + (this.drifting ? 0.25 : 0) + (this.totalSlip > 0.3 ? 0.10 : 0) + (this.flightMode ? 0.06 : 0);
    this.boostFuel = Math.min(1, this.boostFuel + dt * recharge);

    const centerSurf = terrain.sampleSurface(this.position.x, this.position.z, this._surfBuf);
    this.altitude = Math.max(0, this.position.y - centerSurf.supportHeight);
    this.overWater = centerSurf.isWater && this.altitude < 11.0;

    if (ascend) {
      this.flightMode = true;
    } else if (this.altitude < 4.4 && !ascend) {
      this.flightMode = false;
    }

    const force = new THREE.Vector3(0, -this.mass * GRAVITY, 0);
    let cushionCount = 0;
    let avgSand = 0;
    const avgSurfNormal = new THREE.Vector3();

    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i];
      w.prevCompression = w.compression;
      w.worldMount.copy(w.localMount).applyQuaternion(this.quaternion).add(this.position);

      const surf = terrain.sampleSurface(w.worldMount.x, w.worldMount.z, this._surfBuf);
      const clearance = w.worldMount.y - surf.supportHeight;
      w.contactPoint.set(w.worldMount.x, surf.supportHeight, w.worldMount.z);
      w.contactNormal.set(surf.nx, surf.ny, surf.nz);
      w.inWater = surf.isWater;
      w.sandFactor = surf.sandFactor;

      if (clearance < this.cushionReach) {
        w.grounded = true;
        cushionCount++;
        avgSand += surf.sandFactor;
        avgSurfNormal.add(w.contactNormal);

        const comp = Math.max(0, this.cushionReach - clearance);
        w.compression = comp;
        w.compressionRatio = Math.min(1, comp / (this.cushionReach * 0.72));

        if (!this.flightMode || clearance < this.hoverHeight + 0.6) {
          const targetComp = this.cushionReach - this.hoverHeight;
          const delta = comp - targetComp;
          const compVel = (comp - w.prevCompression) / dt;
          const damper = compVel > 0 ? this.cHoverBump : this.cHoverRebound;
          let fY = (this.mass * GRAVITY * 0.25) + delta * (this.kHover * 0.55) + compVel * (damper * 0.42);
          if (clearance < 1.15) fY += (1.15 - clearance) * 46000;
          w.loadForce = Math.max(0, Math.min(42000, fY));
          if (!ascend) force.y += w.loadForce;
        } else {
          w.loadForce = 0;
        }
      } else {
        w.grounded = false;
        w.compression = Math.max(0, w.compression - dt * 2.5);
        w.compressionRatio = Math.min(1, w.compression / (this.cushionReach * 0.72));
        w.loadForce = 0;
      }

      w.slipIntensity = Math.min(1, (Math.abs(vLat) / 14) + (this.drifting ? 0.65 : 0));
    }

    if (cushionCount === 0) {
      this.airTime += dt;
    } else {
      if (this.groundedCount === 0 && this.airTime > 0.6) {
        const downSpd = Math.max(0, -this.velocity.y);
        const impact = Math.min(1, downSpd / 20);
        if (impact > 0.14) {
          this.landingImpact = Math.max(this.landingImpact, impact);
          this.lastAirTime = this.airTime;
        }
      }
      this.airTime = 0;
    }
    this.groundedCount = cushionCount;
    this.sandFactor = cushionCount > 0 ? avgSand / cushionCount : 0;
    this.totalSlip = Math.min(1, (Math.abs(vLat) / 14) + (this.drifting ? 0.55 : 0));

    // Vertical 3D flight thrust directly driven by camera pitch (+ optional E/Q trim)!
    if (ascend) {
      const maxAlt = 280;
      const climbLimit = Math.max(0, 1 - Math.max(0, this.altitude - 230) / (maxAlt - 230));
      const pitchSpeed = ascendKey ? (36 * (this.overdrive ? 1.45 : 1.0)) : Math.sin(Math.max(0.08, viewPitchCmd)) * Math.max(32, absSpeed * 0.95);
      const targetVy = pitchSpeed * climbLimit;
      force.y = this.mass * (targetVy - this.velocity.y) * 9.5;
    } else if (descend) {
      const diveSpeed = descendKey ? -36 : Math.sin(Math.min(-0.08, viewPitchCmd)) * Math.max(30, absSpeed * 0.90);
      const targetVy = this.altitude > 3.8 ? diveSpeed : Math.max(-8, diveSpeed * 0.4);
      force.y = Math.max(-this.mass * 34, this.mass * (targetVy - this.velocity.y) * 8.8);
      if (this.altitude < 3.6) this.flightMode = false;
    } else if (this.flightMode) {
      force.y = this.mass * (-this.velocity.y * 6.5);
      if (this.altitude < 5.0) this.flightMode = false;
    } else if (cushionCount === 0) {
      force.y = -this.mass * (GRAVITY * 0.82);
    }

    const topSpeed = 66.0 * speedMul; // Normal ~238 KM/H -> Caps Lock Hold 2.3x ~546 KM/H!
    if (allowDrive) {
      if (throttle > 0.01) {
        const speedFrac = Math.max(0, 1 - Math.max(0, this.speed) / topSpeed);
        const driftDrive = drift ? 0.95 : 1.0;
        const thrust = ctrl.analog ? .14+.86*Math.max(0,Math.cos(turnError)) : 1;
        force.addScaledVector(horizFwd, 54000 * speedMul * (0.42 + 0.58 * speedFrac) * driftDrive * throttle * thrust);
      }
      if (brake > 0.01) {
        if (this.speed > 2.0) {
          force.addScaledVector(horizFwd, -brake * 64000);
        } else {
          const revLim = Math.max(0, 1 - Math.max(0, -this.speed) / 28);
          force.addScaledVector(horizFwd, -brake * 32000 * revLim);
        }
      }
      // Agile anti-gravity grip: instant crisp carving normally, sweeping side-slide on Enter drift!
      const baseLatGrip = this.flightMode ? 4.4 : (this.overWater ? 4.6 : 5.2);
      const latGrip = drift ? 0.96 : baseLatGrip;
      force.addScaledVector(horizLeft, -vLat * this.mass * latGrip);

      const spd = this.velocity.length();
      // Keep drag gentle during 2.3x Overdrive so true 2.3x hyper-speed builds rapidly!
      const dragCoeff = this.overdrive ? 0.048 : 0.19;
      if (spd > 0.1) force.addScaledVector(this.velocity, -(dragCoeff * spd * spd) / spd);
    }

    this.velocity.addScaledVector(force, this.invMass * dt);
    if (!allowDrive) {
      this.velocity.x *= 0.72;
      this.velocity.z *= 0.72;
      if (Math.hypot(this.velocity.x, this.velocity.z) < 0.1) {
        this.velocity.x = 0;
        this.velocity.z = 0;
      }
    }
    const maxCap = this.overdrive ? 162 : 95;
    if (this.velocity.length() > maxCap) this.velocity.setLength(maxCap);
    this.position.addScaledVector(this.velocity, dt);

    if (allowDrive) {
      const speedTurnFactor = 0.94 + 0.35 * Math.min(1, absSpeed / 26);
      const driftTurnMul = drift ? 1.55 : 1.0;
      if (ctrl.analog && Math.abs(rawSteer)<.1) {
        // Compensate for the body slerp so a full stick reversal is responsive
        // without overshooting the requested angle or snapping the hull.
        const step=(2.95+1.1*throttle)*driftTurnMul*dt;
        yaw+=THREE.MathUtils.clamp(turnError*(1-Math.exp(-8*dt)), -step, step)/Math.min(1,dt*13.5);
      } else yaw += this.steerAngle * 2.85 * speedTurnFactor * driftTurnMul * dt;
    }

    let targetPitch = 0;
    if (cushionCount > 0 && !this.flightMode) {
      avgSurfNormal.divideScalar(cushionCount).normalize();
      const slopePitch = Math.asin(THREE.MathUtils.clamp(-avgSurfNormal.dot(horizFwd), -0.45, 0.45));
      targetPitch = slopePitch * 0.75 - throttle * 0.045 + brake * 0.09 - (this.overdrive ? 0.05 : 0);
    } else {
      const vyPitch = THREE.MathUtils.clamp(-this.velocity.y * 0.015, -0.48, 0.48);
      const viewNose = ctrl.aimActive && throttle > 0.05 ? -THREE.MathUtils.clamp(ctrl.aimPitch * 0.78, -0.54, 0.54) : 0;
      targetPitch = (vyPitch + viewNose) * 0.62 + (ascendKey ? -0.22 : 0) + (descendKey ? 0.24 : 0);
    }

    const bankStrength = Math.min(1, 0.44 + absSpeed / 30);
    const targetRoll = -this.steerAngle * (drift ? 0.66 : 0.48) * bankStrength;
    const idleBobRoll = !allowDrive ? Math.sin(performance.now() * 0.0022 + this.position.x) * 0.025 : 0;

    const targetQ = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(targetPitch, yaw, targetRoll + idleBobRoll, 'YXZ')
    );
    this.quaternion.slerp(targetQ, Math.min(1, dt * 13.5));

    const postSurf = terrain.sampleSurface(this.position.x, this.position.z, this._surfBuf);
    const minY = postSurf.supportHeight + 0.78;
    if (this.position.y < minY) {
      const impactV = Math.max(0, -this.velocity.y);
      if (impactV > 6) this.landingImpact = Math.max(this.landingImpact, Math.min(1, impactV / 22));
      this.position.y = minY;
      if (this.velocity.y < 0) this.velocity.y *= -0.15;
    }

    this._clampBasinBoundary();
    this._updateTelemetry(dt, throttle, ascend, true);
  }

  /* =====================================================================
     MODE 2: SILVER CYBERTRUCK BAJA (Horizontal View-Steer ONLY + Baja Drift!)
     ===================================================================== */
  _stepTruck(dt, terrain, allowDrive) {
    const ctrl = this.controls;
    const throttle = allowDrive ? Math.max(0, Math.min(1, ctrl.throttle)) : 0;
    const brake = allowDrive ? Math.max(0, Math.min(1, ctrl.brake)) : 0.4;
    const rawSteer = allowDrive ? Math.max(-1, Math.min(1, ctrl.steer)) : 0;
    const handbrake = allowDrive ? Boolean(ctrl.handbrake) : true;
    this.drifting = handbrake && this.speed > 8;

    const bodyFwd = _tmpV1.copy(_fwdLocal).applyQuaternion(this.quaternion).normalize();
    const bodyUp = _tmpV3.copy(_up).applyQuaternion(this.quaternion).normalize();

    this.speed = this.velocity.dot(bodyFwd);
    const absSpeed = Math.abs(this.speed);
    this.speedKmh = Math.round(this.velocity.length() * 3.6);
    this.braking = brake > 0.15 && this.speed > 1.8;
    this.flightMode = false;

    // Horizontal-ONLY camera-aim steering when driving forward (车不用上下!)
    let steerCmd = rawSteer;
    if (allowDrive && ctrl.aimActive && throttle > 0.05 && Math.abs(rawSteer) < 0.1) {
      const carYaw = Math.atan2(bodyFwd.x, bodyFwd.z);
      const yawErr = Math.atan2(Math.sin(ctrl.aimYaw - carYaw), Math.cos(ctrl.aimYaw - carYaw));
      steerCmd = THREE.MathUtils.clamp(yawErr * 1.95, -1, 1);
    }

    const speedRatio = Math.min(1, absSpeed / 78);
    const maxSteer = THREE.MathUtils.lerp(0.58, handbrake ? 0.42 : 0.30, speedRatio * speedRatio);
    const targetSteer = steerCmd * maxSteer;
    this.truckSteerAngle += (targetSteer - this.truckSteerAngle) * Math.min(1, 16.5 * dt);
    this.steerAngle = this.truckSteerAngle;

    // Caps Lock Hold = 2.3x Hyper-Speed Overdrive!
    this.overdrive = allowDrive && Boolean(ctrl.overdrive);
    this.boosting = this.overdrive && throttle > 0.05;
    const speedMul = this.overdrive ? 2.3 : 1.0;

    const recharge = 0.14 + (this.drifting ? 0.26 : 0) + (this.totalSlip > 0.32 ? 0.10 : 0) + (this.groundedCount === 0 ? 0.12 : 0);
    this.boostFuel = Math.min(1, this.boostFuel + dt * recharge);

    const centerSurf = terrain.sampleSurface(this.position.x, this.position.z, this._surfBuf);
    this.altitude = Math.max(0, this.position.y - centerSurf.supportHeight - 0.85);
    this.overWater = centerSurf.isWater && this.altitude < 2.4;

    const force = new THREE.Vector3(0, -this.mass * GRAVITY, 0);
    const torque = new THREE.Vector3(0, 0, 0);

    let groundedNow = 0;
    let avgSand = 0;

    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i];
      w.prevTruckCompression = w.truckCompression;
      w.worldMount.copy(w.truckMount).applyQuaternion(this.quaternion).add(this.position);

      const rayX = w.worldMount.x - bodyUp.x * (this.truckRestLength + this.wheelRadius * 0.3);
      const rayZ = w.worldMount.z - bodyUp.z * (this.truckRestLength + this.wheelRadius * 0.3);
      const surf = terrain.sampleSurface(rayX, rayZ, this._surfBuf);

      // In oasis water, wheels hydroplane right at the shallow surface so stainless body & LED tailbar stay crisp!
      const effectiveFloor = surf.isWater ? Math.max(surf.height, surf.supportHeight - 0.14) : surf.height;
      const distToGround = w.worldMount.y - effectiveFloor;
      const wheelReach = this.truckRestLength + this.wheelRadius;

      w.inWater = surf.isWater;
      w.sandFactor = surf.sandFactor;

      if (distToGround < wheelReach && bodyUp.y > 0.15) {
        w.grounded = true;
        groundedNow++;
        avgSand += surf.sandFactor;
        const rawComp = wheelReach - distToGround;
        w.truckCompression = Math.max(0, Math.min(this.truckMaxComp + 0.12, rawComp));
        w.compressionRatio = Math.min(1, w.truckCompression / this.truckMaxComp);
        w.contactPoint.set(rayX, surf.isWater ? surf.supportHeight : effectiveFloor, rayZ);
        w.contactNormal.set(surf.nx, surf.ny, surf.nz);

        const compVel = (w.truckCompression - w.prevTruckCompression) / dt;
        const damper = compVel > 0 ? this.cTruckBump : this.cTruckRebound;
        let springForce = this.kTruckSpring * w.truckCompression + damper * compVel;
        if (w.truckCompression > this.truckMaxComp * 0.78) {
          springForce += (w.truckCompression - this.truckMaxComp * 0.78) * 72000;
        }
        w.loadForce = Math.max(0, Math.min(54000, springForce));
      } else {
        w.grounded = false;
        w.truckCompression = Math.max(0, w.truckCompression - dt * 3.8);
        w.compressionRatio = Math.min(1, w.truckCompression / this.truckMaxComp);
        w.loadForce = 0;
        w.slipIntensity = 0;
      }
    }

    if (groundedNow === 0) {
      this.airTime += dt;
    } else {
      if (this.groundedCount === 0 && this.airTime > 0.25) {
        const downSpd = Math.max(0, -this.velocity.y);
        const impact = Math.min(1, (downSpd / 15) * Math.min(1.5, this.airTime * 1.35));
        if (impact > 0.14) {
          this.landingImpact = Math.max(this.landingImpact, impact);
          this.lastAirTime = this.airTime;
        }
      }
      this.airTime = 0;
    }
    this.groundedCount = groundedNow;
    this.sandFactor = groundedNow > 0 ? avgSand / groundedNow : 0;

    // Anti-roll bar
    for (const [li, ri] of [[0, 1], [2, 3]]) {
      const wl = this.wheels[li];
      const wr = this.wheels[ri];
      if (wl.grounded && wr.grounded) {
        const antiForce = (wl.truckCompression - wr.truckCompression) * this.kAntiRoll;
        wl.loadForce = Math.max(0, wl.loadForce + antiForce);
        wr.loadForce = Math.max(0, wr.loadForce - antiForce);
      }
    }

    let slipAccum = 0;
    const topSpeed = 56.0 * speedMul; // Normal ~202 KM/H -> Hold Caps Lock 2.3x ~464 KM/H!

    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i];
      if (!w.grounded) {
        w.spinVel *= Math.max(0, 1 - dt * 1.5);
        if (throttle > 0.1) w.spinVel += throttle * 30 * dt;
        w.spinAngle += w.spinVel * dt;
        continue;
      }

      const rArm = _tmpV4.copy(w.contactPoint).sub(this.position);
      rArm.y *= 0.56;

      const suspDir = new THREE.Vector3().copy(w.contactNormal).lerp(bodyUp, 0.35).normalize();
      const suspVec = suspDir.multiplyScalar(w.loadForce);
      force.add(suspVec);
      torque.add(new THREE.Vector3().crossVectors(rArm, suspVec));

      const wheelVel = new THREE.Vector3().crossVectors(this.angularVelocity, rArm).add(this.velocity);
      const wFwd = bodyFwd.clone();
      if (w.front) wFwd.applyAxisAngle(bodyUp, this.truckSteerAngle);
      wFwd.addScaledVector(w.contactNormal, -wFwd.dot(w.contactNormal)).normalize();
      const wLeft = new THREE.Vector3().crossVectors(w.contactNormal, wFwd).normalize();

      const vLong = wheelVel.dot(wFwd);
      const vLat = wheelVel.dot(wLeft);

      const surfaceGrip = w.inWater ? 0.90 : THREE.MathUtils.lerp(1.12, 0.88, w.sandFactor);
      const normalLoad = Math.min(18000, w.loadForce);
      const driveBias = w.front ? 0.38 : 0.62;
      let longForce = 0;

      if (throttle > 0.01) {
        const speedLim = Math.max(0, 1 - Math.max(0, this.speed) / topSpeed);
        longForce += throttle * 29500 * speedMul * (0.45 + 0.55 * speedLim) * driveBias * surfaceGrip;
      }

      if (brake > 0.01) {
        if (this.speed > 1.5) {
          longForce -= brake * 30000 * (w.front ? 0.58 : 0.42);
        } else {
          const revLim = Math.max(0, 1 - Math.max(0, -this.speed) / 22);
          longForce -= brake * 16500 * revLim * driveBias;
        }
      }

      if (handbrake && !w.front) {
        longForce -= Math.sign(vLong) * Math.min(Math.abs(vLong) * 2600, 7500);
      }

      const rollRes = w.inWater ? 0.026 : THREE.MathUtils.lerp(0.010, 0.020, w.sandFactor);
      longForce -= vLong * rollRes * normalLoad * 0.06;

      let latGrip = surfaceGrip * (w.front ? 1.42 : 1.24);
      if (handbrake && !w.front) latGrip *= 0.30; // Crisp responsive Enter drift breakaway!
      if (!w.front && throttle > 0.6 && absSpeed > 15) latGrip *= 0.90;

      const maxLatForce = normalLoad * latGrip * 1.28;
      const latForce = maxLatForce * Math.tanh((-vLat * normalLoad * 0.42 * latGrip) / (maxLatForce + 1));

      const tireForce = new THREE.Vector3().addScaledVector(wFwd, longForce).addScaledVector(wLeft, latForce);
      force.add(tireForce);

      const tireArm = rArm.clone();
      tireArm.y *= 0.30;
      torque.add(new THREE.Vector3().crossVectors(tireArm, tireForce));

      w.slipIntensity = Math.min(1, (Math.abs(vLat) / 11.5) + (handbrake && !w.front ? 0.55 : 0) + (this.overdrive ? 0.4 : 0));
      slipAccum += w.slipIntensity;

      const targetSpin = (vLong / this.wheelRadius) + (throttle * (this.overdrive ? 26 : 10) * (1 - Math.min(1, absSpeed / 32)));
      w.spinVel = handbrake && !w.front ? 0 : targetSpin;
      w.spinAngle += w.spinVel * dt;
    }

    this.totalSlip = groundedNow > 0 ? slipAccum / groundedNow : 0;

    // Active Agile Yaw Assist: eliminates sluggish sand understeer and makes Enter drifts ultra-controllable!
    if (allowDrive && groundedNow >= 2 && Math.abs(steerCmd) > 0.04 && absSpeed > 2.5) {
      const turnDir = Math.sign(this.speed) || 1;
      const agilityGain = handbrake ? 6800 : 4200;
      const speedFactor = Math.min(1, absSpeed / 14);
      torque.addScaledVector(bodyUp, steerCmd * turnDir * agilityGain * speedFactor);
    }

    const speedSq = this.velocity.lengthSq();
    if (speedSq > 0.01) {
      const spd = Math.sqrt(speedSq);
      const aeroDrag = this.overdrive ? 0.08 : 0.26;
      force.addScaledVector(this.velocity, -(aeroDrag * speedSq) / spd);
      // Extra progressive downforce keeps Cybertruck planted even at 460+ KM/H Overdrive!
      force.y -= (this.overdrive ? 0.36 : 0.26) * speedSq;
    }

    if (groundedNow === 0) {
      this.angularVelocity.multiplyScalar(Math.max(0, 1 - dt * 1.45));
      const levelAxis = new THREE.Vector3().crossVectors(bodyUp, _up);
      torque.addScaledVector(levelAxis, 2600);
    } else {
      const localAngVel = this.angularVelocity.clone().applyQuaternion(this.quaternion.clone().invert());
      localAngVel.x *= Math.max(0, 1 - dt * 2.6);
      localAngVel.y *= Math.max(0, 1 - dt * (handbrake ? 2.4 : 3.2));
      localAngVel.z *= Math.max(0, 1 - dt * 3.4);
      this.angularVelocity.copy(localAngVel.applyQuaternion(this.quaternion));

      if (bodyUp.y < 0.55) {
        const righting = new THREE.Vector3().crossVectors(bodyUp, _up);
        torque.addScaledVector(righting, 12000);
      }
    }

    this.velocity.addScaledVector(force, this.invMass * dt);
    if (!allowDrive) {
      this.velocity.x *= 0.65;
      this.velocity.z *= 0.65;
      if (Math.hypot(this.velocity.x, this.velocity.z) < 0.15) {
        this.velocity.x = 0;
        this.velocity.z = 0;
      }
      this.angularVelocity.y *= 0.65;
    }
    const maxTruckCap = this.overdrive ? 142 : 84;
    if (this.velocity.length() > maxTruckCap) this.velocity.setLength(maxTruckCap);
    this.position.addScaledVector(this.velocity, dt);

    const invQ = this.quaternion.clone().invert();
    const localTorque = torque.clone().applyQuaternion(invQ);
    const localAlpha = new THREE.Vector3(
      localTorque.x * this.invInertia.x,
      localTorque.y * this.invInertia.y,
      localTorque.z * this.invInertia.z
    );
    this.angularVelocity.addScaledVector(localAlpha.applyQuaternion(this.quaternion), dt);
    if (this.angularVelocity.length() > 4.2) this.angularVelocity.setLength(4.2);

    const omegaMag = this.angularVelocity.length();
    if (omegaMag > 1e-5) {
      const axis = _tmpV1.copy(this.angularVelocity).divideScalar(omegaMag);
      _tmpQ.setFromAxisAngle(axis, omegaMag * dt);
      this.quaternion.premultiply(_tmpQ).normalize();
    }

    const postSurf = terrain.sampleSurface(this.position.x, this.position.z, this._surfBuf);
    const floorY = postSurf.isWater ? Math.max(postSurf.height, postSurf.supportHeight - 0.14) : postSurf.height;
    const minChassisY = floorY + 0.60;
    if (this.position.y < minChassisY) {
      const impactV = Math.max(0, -this.velocity.y);
      if (impactV > 5.0) this.landingImpact = Math.max(this.landingImpact, Math.min(1, impactV / 17));
      this.position.y = minChassisY;
      if (this.velocity.y < 0) this.velocity.y *= -0.12;
    }

    this._clampBasinBoundary();
    this._updateTelemetry(dt, throttle, false, false);
  }

  _clampBasinBoundary() {
    const distFromOrigin = Math.hypot(this.position.x, this.position.z);
    if (distFromOrigin > 3320) {
      const nx = this.position.x / distFromOrigin;
      const nz = this.position.z / distFromOrigin;
      this.position.x = nx * 3320;
      this.position.z = nz * 3320;
      const outDot = this.velocity.x * nx + this.velocity.z * nz;
      if (outDot > 0) {
        this.velocity.x -= nx * outDot * 1.3;
        this.velocity.z -= nz * outDot * 1.3;
      }
    }
  }

  _updateTelemetry(dt, throttle, ascend, isHover) {
    const kph = Math.abs(this.speed) * 3.6;
    const bands = isHover ? [0, 55, 110, 165, 220, 320] : [0, 42, 84, 130, 178, 260];
    let stage = 1;
    for (let g = 1; g <= 5; g++) {
      if (kph >= bands[g - 1] * 0.9) stage = g;
    }
    this.gear = this.speed < -1.5 ? 0 : stage;

    const bandMin = bands[Math.max(0, stage - 1)];
    const bandMax = bands[Math.min(5, stage)];
    const frac = isHover
      ? Math.min(1, kph / 280)
      : Math.max(0, Math.min(1, (kph - bandMin * 0.7) / Math.max(20, bandMax - bandMin * 0.7)));
    const targetRpm = 1250 + frac * 5200 + throttle * 650 + (ascend ? 900 : 0) + (this.boosting ? 1000 : 0);
    this.rpm += (Math.min(8200, targetRpm) - this.rpm) * Math.min(1, dt * 10);
  }
}

export function resolveCollisions(vehicles, field) {
  const craftRadius = 2.4;

  for (let i = 0; i < vehicles.length; i++) {
    for (let j = i + 1; j < vehicles.length; j++) {
      const a = vehicles[i];
      const b = vehicles[j];
      if (Math.abs(a.position.y - b.position.y) > 2.8) continue;

      const dx = b.position.x - a.position.x;
      const dz = b.position.z - a.position.z;
      const minDist = craftRadius * 2;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq);
        const nx = dist ? dx / dist : 1;
        const nz = dist ? dz / dist : 0;
        const overlap = (minDist - dist) * 0.52;

        a.position.x -= nx * overlap;
        a.position.z -= nz * overlap;
        b.position.x += nx * overlap;
        b.position.z += nz * overlap;

        const rvx = b.velocity.x - a.velocity.x;
        const rvz = b.velocity.z - a.velocity.z;
        const relNorm = rvx * nx + rvz * nz;
        if (relNorm < 0) {
          const impulse = -0.65 * relNorm;
          a.velocity.x -= nx * impulse;
          a.velocity.z -= nz * impulse;
          b.velocity.x += nx * impulse;
          b.velocity.z += nz * impulse;
          const impact = Math.min(1, Math.abs(relNorm) / 22);
          if (impact > 0.12) {
            a.collisionImpact = Math.max(a.collisionImpact, impact);
            b.collisionImpact = Math.max(b.collisionImpact, impact);
          }
        }
      }
    }
  }

  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    for(let pass=0;pass<3;pass++){
      let moved=false;
      for(const ob of field.near(v.position.x,v.position.z)){
        const h=contact(ob,v.position.x,v.position.y,v.position.z,craftRadius);
        if(!h)continue;
        const {nx,nz,depth}=h;
        v.position.x+=nx*(depth+.001);
        v.position.z+=nz*(depth+.001);
        moved=true;
        const vn=v.velocity.x*nx+v.velocity.z*nz;
        if(vn<0){
          const rebound=ob.building?1.17:1.4;
          v.velocity.x-=nx*vn*rebound;
          v.velocity.z-=nz*vn*rebound;
          const impact=Math.min(1,-vn/20);
          if(impact>.1){
            v.velocity.multiplyScalar(.92);
            v.collisionImpact=Math.max(v.collisionImpact,impact);
          }
        }
      }
      if(!moved)break;
    }
  }
}
