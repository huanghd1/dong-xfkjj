import * as THREE from 'three';

// 1.5x Expanded Grand Island Continent & Surrounding Ocean (6900m x 6900m playable basin + outer sea horizon!)
export const WORLD_HALF = 3450;
const GRID_RES = 280;

// Grand ~12.2 km Dual-Biome Island Circuit:
// West Half = Golden Desert & 5 Symbolic Oases + Monumental Landmarks
// East Half = Lush Emerald Forest + 3 Architectural Coastal Cities along the Ocean!
const WAYPOINTS = [
  new THREE.Vector3(-180, 0, 1080),    // 0: Start straight — ahead: Colonnade & Mirage Sanctuary Oasis; right: Forest & South Cape City!
  new THREE.Vector3(-180, 0, 580),     // 1: Fast desert approach into Mirage Sanctuary Hero Oasis
  new THREE.Vector3(-110, 0, 140),     // 2: Skimming across Mirage Sanctuary Oasis edge & Star-Gate Ring Arch!
  new THREE.Vector3(-280, 0, -340),    // 3: Desert monolith corridor toward Pyramid Temple Oasis
  new THREE.Vector3(-680, 0, -760),    // 4: Skimming past Pyramid Temple Oasis & Great Desert Pyramid Trio
  new THREE.Vector3(-340, 0, -1380),   // 5: Northern golden beach transition into emerald pine forest!
  new THREE.Vector3(440, 0, -1580),    // 6: Forest coastal highway approaching North Harbor Skyline
  new THREE.Vector3(1140, 0, -1180),   // 7: Waterfront boulevard sweeping past North Harbor Coastal City & open sea!
  new THREE.Vector3(1460, 0, -480),    // 8: Lush sunlit coastal forest avenue heading toward East Bay Metropolis
  new THREE.Vector3(1340, 0, 260),     // 9: Panoramic boulevard flanking East Bay Metropolis skyscrapers & harbor piers
  new THREE.Vector3(1180, 0, 1020),    // 10: Southern emerald forest & South Cape Coastal City seafront!
  new THREE.Vector3(480, 0, 1520),     // 11: Sweeping sunlit southern beach bay crossing
  new THREE.Vector3(-360, 0, 1440),    // 12: Dune Pearl Oasis southern desert entry
  new THREE.Vector3(-1240, 0, 920),    // 13: Crescent Palm Oasis western desert sweeper
  new THREE.Vector3(-1480, 0, 40),     // 14: Sunset ocean coast & Emerald Lagoon Oasis near Obsidian Citadel
  new THREE.Vector3(-920, 0, 620),     // 15: Flowing dune ridge curving back toward Start corridor
  new THREE.Vector3(-420, 0, 1060)     // 16: Final wide banked sweeper onto Start straight
];

export class DesertTrack {
  constructor() {
    this.curve = new THREE.CatmullRomCurve3(WAYPOINTS, true, 'catmullrom', 0.46);
    this.sampleCount = 720;
    this.samples = [];
    this.totalLength = this.curve.getLength();
    this.trackHalfWidth = 34.0;
    this.checkpointCount = 14;
    this.checkpoints = [];

    this._buildSamples();
    this._buildCheckpoints();
    this._buildDistanceField();
  }

  _buildSamples() {
    const N = this.sampleCount;
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const p = this.curve.getPointAt(t);
      const tan = this.curve.getTangentAt(t).normalize();
      const rx = -tan.z;
      const rz = tan.x;
      this.samples.push({
        t,
        x: p.x,
        z: p.z,
        tx: tan.x,
        tz: tan.z,
        rx,
        rz,
        curvature: 0,
        whoops: 0,
        jump: 0
      });
    }

    for (let i = 0; i < N; i++) {
      const prev = this.samples[(i - 2 + N) % N];
      const curr = this.samples[i];
      const next = this.samples[(i + 2) % N];
      const cross = prev.tx * next.tz - prev.tz * next.tx;
      curr.curvature = THREE.MathUtils.clamp(cross * 2.5, -1, 1);

      const whoopA = this._smoothWindow(curr.t, 0.015, 0.055, 0.012);
      const whoopB = this._smoothWindow(curr.t, 0.78, 0.86, 0.015);
      curr.whoops = Math.max(whoopA, whoopB);

      const jump1 = this._bell(curr.t, 0.28, 0.018) * 11.5;
      const jump2 = this._bell(curr.t, 0.68, 0.018) * 10.5;
      curr.jump = jump1 + jump2;
    }
  }

  _smoothWindow(t, a, b, fade) {
    if (t < a || t > b) return 0;
    const inF = Math.min(1, (t - a) / fade);
    const outF = Math.min(1, (b - t) / fade);
    const s = Math.min(inF, outF);
    return s * s * (3 - 2 * s);
  }

  _bell(t, center, sigma) {
    let d = Math.abs(t - center);
    if (d > 0.5) d = 1 - d;
    return Math.exp(-(d * d) / (2 * sigma * sigma));
  }

  _buildCheckpoints() {
    for (let i = 0; i < this.checkpointCount; i++) {
      const t = i / this.checkpointCount;
      const s = this.getSampleAt(t);
      this.checkpoints.push({
        index: i,
        t,
        x: s.x,
        z: s.z,
        tx: s.tx,
        tz: s.tz,
        rx: s.rx,
        rz: s.rz,
        isStartFinish: i === 0
      });
    }
  }

  _buildDistanceField() {
    this.field = new Float32Array(GRID_RES * GRID_RES * 5);
    this.nearest = new Uint16Array(GRID_RES * GRID_RES);
    const step = (WORLD_HALF * 2) / (GRID_RES - 1);
    const samples = this.samples;
    const N = samples.length;

    for (let gz = 0; gz < GRID_RES; gz++) {
      const wz = -WORLD_HALF + gz * step;
      for (let gx = 0; gx < GRID_RES; gx++) {
        const wx = -WORLD_HALF + gx * step;

        let bestDistSq = Infinity;
        let bestIdx = 0;
        for (let i = 0; i < N; i += 4) {
          const dx = wx - samples[i].x;
          const dz = wz - samples[i].z;
          const d2 = dx * dx + dz * dz;
          if (d2 < bestDistSq) {
            bestDistSq = d2;
            bestIdx = i;
          }
        }
        for (let off = -5; off <= 5; off++) {
          const i = (bestIdx + off + N) % N;
          const dx = wx - samples[i].x;
          const dz = wz - samples[i].z;
          const d2 = dx * dx + dz * dz;
          if (d2 < bestDistSq) {
            bestDistSq = d2;
            bestIdx = i;
          }
        }

        this.nearest[gz*GRID_RES+gx] = bestIdx;
        const s = samples[bestIdx];
        const dx = wx - s.x;
        const dz = wz - s.z;
        const dist = Math.sqrt(bestDistSq);
        const signedOffset = dx * s.rx + dz * s.rz;

        const base = (gz * GRID_RES + gx) * 5;
        this.field[base] = dist;
        this.field[base + 1] = signedOffset;
        this.field[base + 2] = s.curvature;
        this.field[base + 3] = s.whoops;
        this.field[base + 4] = s.jump;
      }
    }
  }

  queryField(x, z, out = { dist: 999, offset: 0, curvature: 0, whoops: 0, jump: 0 }) {
    const u = ((x + WORLD_HALF) / (WORLD_HALF * 2)) * (GRID_RES - 1);
    const v = ((z + WORLD_HALF) / (WORLD_HALF * 2)) * (GRID_RES - 1);

    const x0 = Math.max(0, Math.min(GRID_RES - 2, Math.floor(u)));
    const z0 = Math.max(0, Math.min(GRID_RES - 2, Math.floor(v)));
    const fx = Math.max(0, Math.min(1, u - x0));
    const fz = Math.max(0, Math.min(1, v - z0));

    const f = this.field;
    const i00 = (z0 * GRID_RES + x0) * 5;
    const i10 = i00 + 5;
    const i01 = i00 + GRID_RES * 5;
    const i11 = i01 + 5;

    const w00 = (1 - fx) * (1 - fz);
    const w10 = fx * (1 - fz);
    const w01 = (1 - fx) * fz;
    const w11 = fx * fz;

    out.dist = f[i00] * w00 + f[i10] * w10 + f[i01] * w01 + f[i11] * w11;
    out.offset = f[i00 + 1] * w00 + f[i10 + 1] * w10 + f[i01 + 1] * w01 + f[i11 + 1] * w11;
    out.curvature = f[i00 + 2] * w00 + f[i10 + 2] * w10 + f[i01 + 2] * w01 + f[i11 + 2] * w11;
    out.whoops = f[i00 + 3] * w00 + f[i10 + 3] * w10 + f[i01 + 3] * w01 + f[i11 + 3] * w11;
    out.jump = f[i00 + 4] * w00 + f[i10 + 4] * w10 + f[i01 + 4] * w01 + f[i11 + 4] * w11;
    return out;
  }

  // Tangential projection avoids a second search for the asphalt dash phase.
  roadLengthAt(x,z) {
    const cell = v => Math.min(GRID_RES-1, Math.max(0,Math.round((v+WORLD_HALF)*(GRID_RES-1)/(2*WORLD_HALF))));
    const s = this.samples[this.nearest[cell(z)*GRID_RES + cell(x)]];
    return s.t * this.totalLength + (x-s.x)*s.tx + (z-s.z)*s.tz;
  }

  getSampleAt(t) {
    const wrapped = ((t % 1) + 1) % 1;
    const fIdx = wrapped * this.sampleCount;
    const i0 = Math.floor(fIdx) % this.sampleCount;
    const i1 = (i0 + 1) % this.sampleCount;
    const alpha = fIdx - Math.floor(fIdx);
    const a = this.samples[i0];
    const b = this.samples[i1];
    const tx = a.tx + (b.tx - a.tx) * alpha;
    const tz = a.tz + (b.tz - a.tz) * alpha;
    const len = Math.hypot(tx, tz) || 1;
    const ntx = tx / len;
    const ntz = tz / len;
    return {
      t: wrapped,
      x: a.x + (b.x - a.x) * alpha,
      z: a.z + (b.z - a.z) * alpha,
      tx: ntx,
      tz: ntz,
      rx: -ntz,
      rz: ntx,
      curvature: a.curvature + (b.curvature - a.curvature) * alpha
    };
  }

  findNearestT(x, z, hintT = -1) {
    const samples = this.samples;
    const N = samples.length;
    let bestIdx = 0;
    let bestD2 = Infinity;

    if (hintT >= 0) {
      const center = Math.floor((((hintT % 1) + 1) % 1) * N);
      for (let off = -42; off <= 42; off++) {
        const i = (center + off + N) % N;
        const dx = x - samples[i].x;
        const dz = z - samples[i].z;
        const d2 = dx * dx + dz * dz;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestIdx = i;
        }
      }
      if (bestD2 < 520 * 520) {
        return samples[bestIdx].t;
      }
    }

    for (let i = 0; i < N; i++) {
      const dx = x - samples[i].x;
      const dz = z - samples[i].z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestIdx = i;
      }
    }
    return samples[bestIdx].t;
  }

  getStartGrid(slotIndex) {
    const row = Math.floor(slotIndex / 2);
    const col = slotIndex % 2 === 0 ? -1 : 1;
    const t = (1 - (0.002 + row * 0.0018)) % 1;
    const s = this.getSampleAt(t);
    const lateral = col * 7.2;
    return {
      x: s.x + s.rx * lateral,
      z: s.z + s.rz * lateral,
      yaw: Math.atan2(s.tx, s.tz),
      t
    };
  }
}
