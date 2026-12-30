import {waterfront} from './waterfront.js';
import {createPatrol,fleetShade} from './fleet-motion.js';
import {duneHeight,talus} from './sand.js';
import {addSeafront,finish} from './seafront.js';
import {buildYachts} from './marina.js';
import {CollisionField} from './collision.js';
import { landmark, curtainWall, districtDetails } from './architecture.js';
import * as THREE from 'three';
import { HEX, PALETTE } from './palette.js';
import { makeHarborLights, addBeam, addCityDetails, addQuay, addStreetlights } from './harbor.js';
import { plantGroves } from './groves.js';
import { makeSky, SUN } from './envmap.js';
import { buildGrid, makeGround, makeWater } from './surface.js';
import { cluster, prepareVisibility } from './visibility.js';
import { animateInstances, bake } from './batches.js';
import {
  createBrushedMetalTexture,
  createCityFacadeTextures,
  makeWeatherNoise,
  createSandstoneTextures
} from './textures.js';
import { createSmokedGlassCruiserPrototype } from './cruiser_builder.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Unified sea & oasis water elevation: outer ocean AND all 5 inland desert oases share WATER_LEVEL = 0.0!
export const WATER_LEVEL = 0.0;

/**
 * Organic island continent coastline radius as a function of polar angle.
 * Surrounded completely by open ocean stretching to the horizon!
 */
export function getCoastRadius(ang) {
  return (
    2380 +
    Math.sin(ang * 2 + 0.35) * 165 +
    Math.cos(ang * 3 + 0.65) * 135 +
    Math.sin(ang * 5 + 1.35) * 65
  );
}

/**
 * Seamless East/West biome transition:
 *   0.0 = Western Golden Desert & Symbolic Oases (all 5 oases cleanly in golden desert!)
 *   1.0 = Eastern Lush Forest & 3 Coastal Cities (vivid emerald forest starts just right of Start!)
 */
export function getBiomeBlend(x, z) {
  const wave = Math.sin(z * 0.0008 + 0.4) * 150 + Math.cos(z * 0.0015 - 0.5) * 60;
  return smoothstep(10, 390, x + wave);
}

// 5 Symbolic Desert Oases across the Western Half (each with unique iconic oasis landmarks!)
export const OASES = [
  { name: '海市蜃楼圣湖', x: -180,  z: 320,  rx: 380, rz: 305, waterY: WATER_LEVEL, isletR: 48, style: 'sanctuary' },
  { name: '神殿圣泉绿洲', x: -720,  z: -660, rx: 325, rz: 255, waterY: WATER_LEVEL, isletR: 0,  style: 'temple' },
  { name: '新月泉绿洲',   x: -1190, z: 740,  rx: 305, rz: 240, waterY: WATER_LEVEL, isletR: 34, style: 'crescent' },
  { name: '翡翠湾绿洲',   x: -1560, z: -240, rx: 275, rz: 245, waterY: WATER_LEVEL, isletR: 32, style: 'spire' },
  { name: '沙海明珠绿洲', x: -460,  z: 1320, rx: 255, rz: 210, waterY: WATER_LEVEL, isletR: 0,  style: 'arch' }
];

// 3 Architectural Coastal Cities along the Eastern Ocean Waterfront!
export const COASTAL_CITIES = [
  { name: '东岸摩天海港城', x: 1890, z: -120,  radius: 345, towers: 76, heroH: 238, seaAngle: -0.05 },
  { name: '北湾玻璃港城',   x: 1180, z: -1620, radius: 280, towers: 50, heroH: 172, seaAngle: -0.92 },
  { name: '南岬滨海新城',   x: 1580, z: 1310,  radius: 295, towers: 54, heroH: 164, seaAngle: 0.72 }
];

export class DesertTerrain {
  constructor(track, scene) {
    this.track = track;
    this.scene = scene;
    this.oases = OASES;
    this.cities = COASTAL_CITIES;
    this.obstacles = [];
    this.decks=[];
    this.flags = [];
    this.clock={value:0};
    this._oasis={};
    this.rotors=[];
    this.live=[];
    this.skyCruisers = [];
    this.landmarkSpinners = [];
    this._qBuf = { dist: 999, offset: 0, curvature: 0, whoops: 0, jump: 0 };

    this.skyShade=fleetShade(this);
    this.noise = makeWeatherNoise();
    this.rockTex = createSandstoneTextures();
    this.metalBump = createBrushedMetalTexture();
    this.cityTex = createCityFacadeTextures();

    this.clusters=[];
    this._buildSkyDome();
    this._buildTerrainMesh();
    this._buildOceanAndOasisWater();
    this._buildOasisFlora();
    const staticGroup=this.staticGroup=new THREE.Group();
    this.scene.add(staticGroup);
    this.scene=staticGroup;
    this._buildSymbolicOasisArchitecture();
    this._buildCoastalCities();
    addSeafront(this);
    // Wheel, warp and camera queries only visit the local pieces of boardwalk.
    this.deckCells=new Map();this.noDecks=[];
    for(const d of this.decks){
      const r=Math.hypot(d.w,d.d);
      for(let x=Math.floor((d.x-r)/96);x<=Math.floor((d.x+r)/96);x++)
        for(let z=Math.floor((d.z-r)/96);z<=Math.floor((d.z+r)/96);z++){
          const cell=x+z*256;
          if(!this.deckCells.has(cell))this.deckCells.set(cell,[]);
          this.deckCells.get(cell).push(d);
        }
    }
    this._buildForestBiome();
    this._buildIconicDesertLandmarks();
    this._buildSubtleDesertRocksAndScrub();
    this._buildTrackGatesAndStakes();
    this.live.push(animateInstances(this.scene,this.flags.map(f=>f.mesh)));
    bake(staticGroup,new Set([...this.landmarkSpinners,...this.rotors]));
    this.scene=scene;
    buildYachts(this,this.moorings);
    this.field=new CollisionField(this.obstacles);
    this.syncBoats(0);
    this.prepareVisibility=prepareVisibility(this);
    this._buildSkyFleet();
    this.lamps=makeHarborLights(this);
    scene.add(this.lamps);
    waterfront(this);
  }

  /**
   * Computes oasis basin weight in [0, 1] and central sanctuary islet factor.
   */
  getOasisInfo(x, z, out={}) {
    let best = 0;
    let bestIslet = 0;
    for (let i = 0; i < OASES.length; i++) {
      const o = OASES[i];
      const dx = (x - o.x) / o.rx;
      const dz = (z - o.z) / o.rz;
      if (dx*dx+dz*dz > 2.55) continue;
      const ang = Math.atan2(dz, dx);
      const warp = 1 + Math.sin(ang * 3 + i * 2.1) * 0.11 + Math.cos(ang * 5 - i) * 0.06;
      const d = Math.hypot(dx, dz) / warp;
      if (d < 1.35) {
        const w = 1 - smoothstep(0.30, 1.24, d);
        if (w > best) {
          best = w;
          if (o.isletR > 0) {
            const distCenter = Math.hypot(x - o.x, z - o.z);
            bestIslet = 1 - smoothstep(o.isletR * 0.55, o.isletR * 1.45, distCenter);
          } else {
            bestIslet = 0;
          }
        }
      }
    }
    out.weight=best; out.islet=bestIslet; return out;
  }

  /**
   * Computes coastal city terrace flattening mask in [0, 1].
   */
  getCityMask(x, z) {
    let best = 0;
    for (let i = 0; i < COASTAL_CITIES.length; i++) {
      const c = COASTAL_CITIES[i];
      const dx = x - c.x, dz = z - c.z;
      if (Math.abs(dx)>c.radius*1.45 || Math.abs(dz)>c.radius*1.45) continue;
      const d = Math.sqrt(dx*dx+dz*dz);
      if (d < c.radius * 1.45) {
        const m = 1 - smoothstep(c.radius * 0.78, c.radius * 1.40, d);
        if (m > best) best = m;
      }
    }
    return best;
  }

  /**
   * Continuous analytic 1.5x Island Continent heightfield:
   *  - Outer Ocean & Golden Sandy Beaches all around 360° perimeter (NO ugly mountain walls!)
   *  - Western Half: Gentle rolling desert dunes + 5 carved symbolic oases (with sanctuary islets)
   *  - Eastern Half: Soft lush forest hills + leveled coastal city waterfront terraces
   */
  getHeight(x, z) {
    const q = this.track.queryField(x, z, this._qBuf);
    const oa = this.getOasisInfo(x, z,this._oasis);
    const biome = getBiomeBlend(x, z);
    const cityMask = this.getCityMask(x, z);

    const rad = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const coastR = getCoastRadius(ang);
    const coastDist = coastR - rad; // >0 inland, ~95 beach waterline, <0 open sea

    // Smooth coastal island shelf rising gently out of the deep ocean (-15m -> 0m beach -> +9.5m interior)
    const beachT = smoothstep(-320, 440, coastDist);
    const baseShelf = -14.5 + beachT * 24.0;
    const inlandMask = smoothstep(-10, 380, coastDist);

    // Western Desert: sweeping open golden dunes (breathable, NO giant obtrusive peaks!)
    const desertMacro =
      Math.sin(x * 0.0028 + 0.4) * Math.cos(z * 0.0026 - 0.3) * 6.8 +
      Math.sin((x * 0.0052 - z * 0.0044) + 1.1) * 3.8;
    const warp = Math.sin(x * 0.0085 + z * 0.0072) * 2.2;
    const rawWave = Math.sin(x * 0.017 + z * 0.011 + warp * 0.55);
    const ridgedDune = (1 - Math.abs(rawWave)) * 4.0 - 1.5;
    const microDune = Math.cos(x * 0.032 - z * 0.028) * 1.05;
    const desertRelief = desertMacro + ridgedDune + microDune;

    // Eastern Forest: gentle verdant coastal hills & lush rolling valleys
    const forestHills =
      Math.sin(x * 0.0024 - 0.7) * Math.cos(z * 0.0025 + 0.5) * 9.8 +
      Math.sin(x * 0.0048 + z * 0.0041) * 4.5 +
      Math.cos(x * 0.0095 - z * 0.0088) * 1.6;

    const relief = THREE.MathUtils.lerp(desertRelief, forestHills, biome) * inlandMask;

    // Smooth coastal boulevard / racing track grading
    const trackMask = 1 - smoothstep(this.track.trackHalfWidth * 0.74, this.track.trackHalfWidth + 24.0, q.dist);
    const clampedOff = Math.max(-20, Math.min(20, q.offset));
    const bank = -q.curvature * clampedOff * 0.13 * trackMask;

    const dryMask = 1 - smoothstep(0.14, 0.55, oa.weight);
    const whoops = (Math.sin(x * 0.30 + z * 0.30) * 0.52) * q.whoops * trackMask * dryMask * (1 - biome * 0.75);
    const jump = q.jump * trackMask * dryMask;

    let h = baseShelf + relief * (1 - trackMask * 0.65) + bank + whoops + jump;

    h+=duneHeight(x,z,q.dist,coastDist,biome,oa.weight);
    // Level coastal city waterfronts smoothly onto an architectural terrace (+6.2m above ocean!)
    if (cityMask > 0.001) {
      const terraceY = 6.2 + Math.sin(x * 0.006 + z * 0.006) * 0.65;
      h = THREE.MathUtils.lerp(h, terraceY, cityMask * 0.88 * inlandMask);
    }

    // Carve smooth inland desert oases below WATER_LEVEL (0.0) with optional central sanctuary islets!
    if (oa.weight > 0.001) {
      let basinTarget = WATER_LEVEL - 4.4 * smoothstep(0.18, 0.82, oa.weight) + 1.3 * (1 - oa.weight);
      if (oa.islet > 0.001) {
        basinTarget = THREE.MathUtils.lerp(basinTarget, 2.65, oa.islet);
      }
      h = THREE.MathUtils.lerp(h, basinTarget, smoothstep(0.0, 0.74, oa.weight));
    }

    // Dredge the eastern marina below the breaking zone. The dry coastline,
    // pier footings and the edge of the beach keep the same waterline.
    if (h < 0 && x > 2200 && Math.abs(z) < 480) {
      const channel = smoothstep(2200,2350,x)*(1-smoothstep(200,480,Math.abs(z)));
      h -= 4.45*channel*smoothstep(.04,1.65,-h)*(1-smoothstep(4,10,-h));
    }
    return h;
  }

  /**
   * Unified analytic surface sample: both Outer Ocean AND all 5 Oases provide smooth WATER_LEVEL support!
   */
  sampleSurface(x, z, out = {}) {
    let h = this.getHeight(x, z);
    const dune=x<192&&Math.abs(x)<2760&&Math.abs(z)<2760&&h>1&&
      this._qBuf.dist>50&&this._oasis.weight<.15;
    const k=dune?smoothstep(50,77,this._qBuf.dist)*smoothstep(1,3.6,h)*(1-smoothstep(.025,.15,this._oasis.weight)):0;
    if(k>0){
      h+=k*(this.sandBed(x,z)-h);
    }
    let deck=false;
    if(h<6.35){
      const local=this.deckCells?(this.deckCells.get(Math.floor(x/96)+Math.floor(z/96)*256)||this.noDecks):this.decks;
      for(const p of local){
        const dx=x-p.x,dz=z-p.z;
        if(Math.abs(dx)>152 ||Math.abs(dz)>152 || p.y<=h)continue;
        if(Math.abs(dx*p.cs+dz*p.sn)<=p.w && Math.abs(dz*p.cs-dx*p.sn)<=p.d){
          h=p.y;deck=true;
        }
      }
    }
    const isWater = h < WATER_LEVEL + 0.08;
    const supportHeight = isWater ? WATER_LEVEL : h;

    let nx = 0, ny = 1, nz = 0;
    if (!isWater && !deck) {
      const eps = 0.72;
      let hx=k===1?0:this.getHeight(x+eps,z),hz=k===1?0:this.getHeight(x,z+eps);
      if(k>0){
        hx+=k*(this.sandBed(x+eps,z)-hx);
        hz+=k*(this.sandBed(x,z+eps)-hz);
      }
      nx = h - hx;
      ny = eps;
      nz = h - hz;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;
    }

    const q = this.track.queryField(x, z, this._qBuf);
    const onTrack = 1 - smoothstep(this.track.trackHalfWidth * 0.85, this.track.trackHalfWidth + 6.0, q.dist);
    const biome = getBiomeBlend(x, z);

    out.height = h;
    out.supportHeight = supportHeight;
    out.isWater = isWater;
    out.waterDepth = isWater ? Math.max(0, WATER_LEVEL - h) : 0;
    out.nx = nx;
    out.ny = ny;
    out.nz = nz;
    out.onTrack = onTrack;
    out.biome = biome;
    out.sandFactor = isWater||deck ? 0 : (1 - onTrack) * (1 - biome * 0.65);
    return out;
  }

  _buildSkyDome() {
    this.sunDirection=SUN;
    this.skyMesh=makeSky(this.noise,this.clock);
    this.scene.add(this.skyMesh);
  }

  _buildTerrainMesh() {
    const grid=buildGrid(this,getBiomeBlend);
    this.waterGeometry=grid.water;
    this.mesh=makeGround(this,grid.land);
    this.scene.add(this.mesh);
  }

  _buildOceanAndOasisWater() {
    this.water=makeWater(this,this.waterGeometry);
    this.scene.add(this.water);
  }

  _buildOasisFlora() {
    const rand = mulberry32(48123);
    const palmSpots = [];
    const reedSpots = [];
    const q = { dist: 999 };

    for (const o of OASES) {
      // Rich date palm rings around every desert oasis shoreline & central sanctuary islets
      for (let i = 0; i < 62; i++) {
        const ang = rand() * Math.PI * 2;
        const onIslet = o.isletR > 0 && i < 10;
        const px = onIslet
          ? o.x + Math.cos(ang) * (o.isletR * (0.48 + rand() * 0.36))
          : o.x + Math.cos(ang) * o.rx * (0.64 + rand() * 0.40);
        const pz = onIslet
          ? o.z + Math.sin(ang) * (o.isletR * (0.48 + rand() * 0.36))
          : o.z + Math.sin(ang) * o.rz * (0.64 + rand() * 0.40);
        const py = this.getHeight(px, pz);
        if (py < WATER_LEVEL + 0.35 || py > WATER_LEVEL + 11.0) continue;

        this.track.queryField(px, pz, q);
        if (q.dist < this.track.trackHalfWidth + 7.5) continue;

        palmSpots.push({
          x: px,
          y: py,
          z: pz,
          h: 9.0 + rand() * 8.0,
          leanX: (rand() - 0.5) * 0.22,
          leanZ: (rand() - 0.5) * 0.22,
          ry: rand() * Math.PI * 2
        });
      }

      // Lush emerald wetland reeds along shallow oasis margins
      for (let i = 0; i < 120; i++) {
        const ang = rand() * Math.PI * 2;
        const radFrac = 0.50 + rand() * 0.44;
        const rx = o.x + Math.cos(ang) * o.rx * radFrac;
        const rz = o.z + Math.sin(ang) * o.rz * radFrac;
        const ry = this.getHeight(rx, rz);
        if (ry < WATER_LEVEL - 0.55 || ry > WATER_LEVEL + 2.8) continue;

        this.track.queryField(rx, rz, q);
        if (q.dist < this.track.trackHalfWidth + 2.5) continue;

        reedSpots.push({
          x: rx,
          y: Math.max(ry, WATER_LEVEL - 0.35),
          z: rz,
          s: 1.1 + rand() * 1.4,
          rot: rand() * Math.PI * 2
        });
      }
    }

    // Add coastal palm trees along the warm sandy beaches around the coastal cities!
    for (let i = 0; i < 110; i++) {
      const ang = rand() * Math.PI * 2;
      const coastR = getCoastRadius(ang);
      const r = coastR - (115 + rand() * 95);
      const px = Math.cos(ang) * r;
      const pz = Math.sin(ang) * r;
      const py = this.getHeight(px, pz);
      if (py < 0.7 || py > 5.8) continue;
      this.track.queryField(px, pz, q);
      if (q.dist < this.track.trackHalfWidth + 10) continue;
      if (this.getCityMask(px, pz) > 0.45) continue;

      palmSpots.push({
        x: px,
        y: py,
        z: pz,
        h: 8.5 + rand() * 6.5,
        leanX: (rand() - 0.5) * 0.24,
        leanZ: (rand() - 0.5) * 0.24,
        ry: rand() * Math.PI * 2
      });
    }

    this.palms=palmSpots;
    this.reeds=reedSpots;
  }

  _buildSymbolicOasisArchitecture() {
    const limestoneMat = new THREE.MeshStandardMaterial({
      color: '#D5C7B6',
      map: this.rockTex.map,
      bumpMap: this.rockTex.bumpMap,
      bumpScale: 0.9,
      roughness: 0.78,
      metalness: 0.06
    });
    const glassDomeMat = new THREE.MeshPhysicalMaterial({
      color: 0x203542,
      metalness: 0.72,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.9,
      transparent: true,
      opacity: 0.78
    });
    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9dfe5,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0
    });
    const warmGlowMat = new THREE.MeshBasicMaterial({ color: 0xf4eadb, toneMapped: false });

    // 1. MIRAGE SANCTUARY OASIS: Iconic Island Pavilion Dome + Floating Twin Water Arches!
    {
      const o = OASES[0];
      const grp = new THREE.Group();
      const baseY = this.getHeight(o.x, o.z);
      grp.position.set(o.x, baseY, o.z);

      // Stepped circular sandstone plinth
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(24, 30, 5.5, 12), limestoneMat);
      plinth.position.y = 1.6;
      grp.add(plinth);

      // 8 sculpted perimeter columns supporting a gleaming glass-and-silver sanctuary dome!
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.45, 22, 8), limestoneMat);
        col.position.set(Math.cos(a) * 18.5, 14.5, Math.sin(a) * 18.5);
        grp.add(col);
      }

      const ringBeam = new THREE.Mesh(new THREE.TorusGeometry(18.5, 1.6, 8, 24), silverMat);
      ringBeam.rotation.x = Math.PI / 2;
      ringBeam.position.y = 25.5;
      grp.add(ringBeam);

      const domeGeo = new THREE.SphereGeometry(18.2, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.54);
      const dome = new THREE.Mesh(domeGeo, glassDomeMat);
      dome.position.y = 25.5;
      grp.add(dome);
      const rib=new THREE.TorusGeometry(18.34,.125,4,18,Math.PI);
      for(let i=0;i<8;i++){
        const arc=new THREE.Mesh(rib,silverMat);
        arc.position.y=25.5;arc.rotation.y=i*Math.PI/8;grp.add(arc);
      }
      for(let i=0;i<3;i++){
        const step=new THREE.Mesh(new THREE.CylinderGeometry(30-i*2.5,31-i*2.5,1.1,32),limestoneMat);
        step.position.y=.35+i*1.31;grp.add(step);
      }

      // Spire finial & luminous sanctuary core crystal
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.8, 18, 6), silverMat);
      spire.position.y = 51.0;
      const coreBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(4.2, 0), warmGlowMat);
      coreBeacon.position.y = 14.0;
      grp.add(spire, coreBeacon);
      this.landmarkSpinners.push(coreBeacon);

      this.scene.add(grp);
      this.obstacles.push({ x: o.x, z: o.z, radius: 27, maxY: baseY + 56 });

      // Twin gracefully curving Sandstone Reflection Arches straddling the oasis water!
      for (const side of [-1, 1]) {
        const arch = new THREE.Mesh(
          new THREE.TorusGeometry(48, 2.4, 8, 24, Math.PI),
          limestoneMat
        );
        arch.position.set(o.x - 145, WATER_LEVEL - 1.5, o.z + side * 85);
        arch.rotation.y = side * 0.35;
        this.scene.add(arch);
      }
    }

    // 2. CRESCENT PALM OASIS (#2): Sculpted Crescent Aqueduct & Sanctuary Lantern Gazebo
    {
      const o = OASES[2];
      const by = this.getHeight(o.x, o.z);
      const gazebo = new THREE.Group();
      gazebo.position.set(o.x, by, o.z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(16, 21, 5.0, 8), limestoneMat);
      base.position.y = 1.5;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(17.5, 14, 8), glassDomeMat);
      roof.position.y = 22.0;
      const core = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 3.2, 18, 6), warmGlowMat);
      core.position.y = 11.5;
      gazebo.add(base, roof, core);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 16, 6), silverMat);
        p.position.set(Math.cos(a) * 13, 11, Math.sin(a) * 13);
        gazebo.add(p);
      }
      this.scene.add(gazebo);
      this.obstacles.push({ x: o.x, z: o.z, radius: 19, maxY: by + 30 });
    }

    // 3. EMERALD LAGOON OASIS (#3): Crystalline Water-Spire Fountain rising from the central islet!
    {
      const o = OASES[3];
      const by = this.getHeight(o.x, o.z);
      const spireGrp = new THREE.Group();
      spireGrp.position.set(o.x, by, o.z);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(14, 20, 6, 8), limestoneMat);
      ped.position.y = 2.0;
      const needle = new THREE.Mesh(new THREE.ConeGeometry(7.5, 58, 6), glassDomeMat);
      needle.position.y = 33.0;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(13.5, 1.1, 6, 24), silverMat);
      halo.position.y = 38.0;
      halo.rotation.x = Math.PI / 2 + 0.25;
      const tip = new THREE.Mesh(new THREE.OctahedronGeometry(3.2, 0), warmGlowMat);
      tip.position.y = 65.0;
      spireGrp.add(ped, needle, halo, tip);
      this.landmarkSpinners.push(halo);
      this.scene.add(spireGrp);
      this.obstacles.push({ x: o.x, z: o.z, radius: 17, maxY: by + 68 });
    }

    // 4. DUNE PEARL OASIS (#4): Grand Limestone Waterfront Reflection Gate!
    {
      const o = OASES[4];
      const arch = new THREE.Mesh(new THREE.TorusGeometry(58, 3.2, 8, 28, Math.PI), limestoneMat);
      arch.position.set(o.x, WATER_LEVEL - 2.0, o.z - 25);
      arch.rotation.y = 0.28;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(54.8, 0.9, 6, 28, Math.PI), warmGlowMat);
      trim.position.copy(arch.position);
      trim.rotation.copy(arch.rotation);
      this.scene.add(arch, trim);
    }
  }

  /**
   * Eastern groves. All plants share one set of instanced batches across biomes.
   * Transforms the entire Eastern half of the continent into a verdant sunlit forest flanking the Coastal Cities!
   */
  _buildForestBiome() {
    const rand = mulberry32(48917);

    const q = { dist: 999 };

    const pineSpots = [];
    const broadSpots = [];
    let attempts = 0;

    while (pineSpots.length + broadSpots.length < 2160 && attempts < 14000) {
      attempts++;
      const x = -120 + rand() * 2550; // Eastern forest half
      const z = (rand() - 0.5) * 4400;
      const biome = getBiomeBlend(x, z);
      if (biome < 0.30) continue;

      const rad = Math.hypot(x, z);
      const coastR = getCoastRadius(Math.atan2(z, x));
      if (rad > coastR - 140) continue; // Keep sandy beaches clean & open

      if (this.getCityMask(x, z) > 0.12) continue; // Keep coastal city districts clear!

      const y = this.getHeight(x, z);
      if (y < 2.2) continue;

      this.track.queryField(x, z, q);
      if (q.dist < this.track.trackHalfWidth + 14.0) continue;

      // Natural forest groves clustering via smooth low-freq density modulation
      const grove = Math.sin(x * 0.0055 + z * 0.0042) * Math.cos(z * 0.0061 - x * 0.0033);
      if (grove < -0.42 && rand() > 0.25) continue;

      const isPine = rand() < 0.62;
      const entry = {
        x,
        y,
        z,
        s: 0.78 + rand() * 1.15,
        ry: rand() * Math.PI * 2,
        hueShift: rand()
      };
      if (isPine) pineSpots.push(entry);
      else broadSpots.push(entry);
    }

    // Small clustered saplings break up the outline of the tall forest.
    for(let i=0;i<560;i++) {
      const t=pineSpots[i%pineSpots.length];
      const a=rand()*Math.PI*2, r=6+rand()*18;
      const x=t.x+Math.cos(a)*r, z=t.z+Math.sin(a)*r, y=this.getHeight(x,z);
      if(y<2.2 || this.track.queryField(x,z,q).dist<41 || this.getCityMask(x,z)>.18)continue;
      broadSpots.push({x,y,z,s:.23+rand()*.48,ry:a,hueShift:rand()});
    }
    // Date palms trace the promenade and oasis margins, keeping the road clear.
    const palm=(x,z,h)=>{
      const y=this.getHeight(x,z);
      if(y<.18 || this.track.queryField(x,z,q).dist<39) return;
      if(this.getCityMask(x,z)>.24 && Math.max(Math.abs(x-36*Math.round(x/36)),Math.abs(z-36*Math.round(z/36)))>14.6)return;
      this.palms.push({x,y,z,h,leanX:(rand()-.5)*.17,leanZ:(rand()-.5)*.17,ry:6.28*rand()});
    };
    for(const c of COASTAL_CITIES){
      const cs=Math.cos(c.seaAngle),sn=Math.sin(c.seaAngle);
      for(let d=-230;d<=230;d+=16) {
        for(let r=770;r>0;r-=7) {
          const x=c.x+cs*r-sn*d, z=c.z+sn*r+cs*d;
          if(this.getHeight(x,z)<1.76)continue;
          if(this.getCityMask(x,z)<.66 || Math.abs(d)>c.radius*.45) palm(x,z,9+rand()*5.3);
          break;
        }
      }
    }
    for (const o of OASES) {
      for(let j=0;j<45;j++) {
        const a=rand()*Math.PI*2;
        for(let k=0;k<24;k++){
          const r=.49+.023*k, x=o.x+Math.cos(a)*o.rx*r, z=o.z+Math.sin(a)*o.rz*r;
          if(this.getHeight(x,z)<.67) continue;
          palm(x,z,7.8+rand()*8.2);
          if(j%3===0) palm(x+4,z+6,6+rand()*6);
          break;
        }
      }
    }
    // Occupy the pedestrian strips between blocks without adding collisions.
    for (const c of COASTAL_CITIES) {
      for(let i=0;i<175;i++){
        const a=rand()*Math.PI*2, r=c.radius*Math.sqrt(rand());
        const x=36*Math.round((c.x+Math.cos(a)*r)/36)+13.8,
              z=36*Math.round((c.z+Math.sin(a)*r)/36)+13;
        if(this.getHeight(x,z)<1.85)continue;
        if(i%4===0)palm(x,z,8+rand()*3.5);
        else broadSpots.push({x,y:this.getHeight(x,z),z,s:.39+rand()*.24,ry:a,hueShift:rand()});
      }
    }
    for(const c of COASTAL_CITIES){
      const ox=36*Math.round(c.x/36),oz=36*Math.round(c.z/36);
      for(let dx=-288;dx<=288;dx+=36)for(let dz=-288;dz<=288;dz+=36){
        const x=ox+dx,z=oz+dz;
        if(dx*dx+dz*dz>c.radius*c.radius||rand()<.24||this.getHeight(x,z)<3.9)continue;
        if(this.track.queryField(x,z,q).dist<61||this.obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.radius+16))continue;
        for(let i=0;i<4;i++){
          const tx=x+(i%2?6:-6)+(rand()-.5)*5,tz=z+(i<2?6:-6)+(rand()-.5)*5;
          broadSpots.push({x:tx,y:this.getHeight(tx,tz),z:tz,s:.34+rand()*.36,ry:rand()*6.28,hueShift:rand()});
        }
      }
    }
    const clear=tree=>!this.shops.some(b=>Math.hypot(b.x-tree.x,b.z-tree.z)<8.85);
    plantGroves(this,this.palms.filter(clear),this.reeds,pineSpots.filter(clear),broadSpots.filter(clear),rand);
  }

  _buildCoastalCities() {
    const rand = mulberry32(48661);
    addStreetlights(this);
    const dummy = new THREE.Object3D();
    const q = { dist: 999 };

    const glassTowerMat = new THREE.MeshStandardMaterial({
      ...this.cityTex.glass,
      bumpScale: 0.067, emissive: 0xffdfb8, emissiveIntensity: 0.19,
      metalness: 1, roughness: 1, envMapIntensity: 1.52
    });
    const limestoneTowerMat = new THREE.MeshStandardMaterial({
      ...this.cityTex.limestone,
      bumpScale: 0.085, emissive: 0xffe3bd, emissiveIntensity: 0.18,
      metalness: 1, roughness: 1, envMapIntensity: 1.12
    });

    curtainWall(glassTowerMat,this);
    curtainWall(limestoneTowerMat,this);
    const silverTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8dee6,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 1.0
    });

    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: HEX.OBSIDIAN,
      roughness: 0.42,
      metalness: 0.74
    });

    const concretePierMat = finish(this,'concrete',{
      color: '#B9AEA1',
      roughness: 0.85,
      metalness: 0.05
    });

    const beaconGlowMat = new THREE.MeshBasicMaterial({ color: 0xf7f0e2, toneMapped: false });

    const districts=[];
    const arcs = [];
    const glassBoxes = [];
    const stoneBoxes = [];
    const crowns = [];
    const spires = [];
    const yachtSpots = [];

    for (let cIdx = 0; cIdx < COASTAL_CITIES.length; cIdx++) {
      const city = COASTAL_CITIES[cIdx];
      const seaCos = Math.cos(city.seaAngle);
      const seaSin = Math.sin(city.seaAngle);

      // 1. BESPOKE HERO WATERFRONT SUPERTALL LANDMARK FOR EACH COASTAL CITY!
      {
        const hx = city.x + seaCos * 35;
        const hz = city.z + seaSin * 35;
        const hy = this.getHeight(hx, hz);
        const heroGrp = new THREE.Group();
        heroGrp.position.set(hx, hy, hz);
        heroGrp.rotation.y = -city.seaAngle;

        const H = city.heroH;
        landmark(heroGrp,cIdx,H,glassTowerMat,silverTrimMat,darkSteelMat,beaconGlowMat);
        this.scene.add(heroGrp);
        this.obstacles.push({ x: hx, z: hz, radius: 24, halfX:23, halfZ:24, yaw:-city.seaAngle, building:true, maxY:hy+H*.82,capTop:hy+H+(cIdx===0?9:3),tip:hy+H+(cIdx===0?27:3) });
      }

      // 2. PROCEDURAL URBAN SKYLINE GRID OF STEPPED GLASS & LIMESTONE TOWERS!
      const placedInCity = [];
      let tries = 0;
      while (placedInCity.length < city.towers && tries < city.towers * 16) {
        tries++;
        const a = rand() * Math.PI * 2;
        const r = Math.pow(rand(), 0.65) * city.radius;
        // Align slightly onto urban block grid rotated toward the ocean
        const rawX = city.x + Math.cos(a) * r;
        const rawZ = city.z + Math.sin(a) * r;
        const bx = Math.round(rawX / 36) * 36;
        const bz = Math.round(rawZ / 36) * 36;

        // Keep clear of hero supertall & other buildings
        if (Math.hypot(bx - (city.x + seaCos * 35), bz - (city.z + seaSin * 35)) < 48) continue;
        let overlap = false;
        for (let k = 0; k < placedInCity.length; k++) {
          if (Math.hypot(bx - placedInCity[k].x, bz - placedInCity[k].z) < 31) {
            overlap = true;
            break;
          }
        }
        if (overlap) continue;

        // Keep strictly clear of racing road & deep ocean
        this.track.queryField(bx, bz, q);
        if (q.dist < this.track.trackHalfWidth + 32) continue;

        const by = this.getHeight(bx, bz);
        if (by < 1.8) continue;

        const coreFactor = 1 - Math.min(1, r / city.radius);
        const bw = 16 + rand() * 8;
        const bd = 16 + rand() * 8;
        const bh = 28 + coreFactor * coreFactor * (city.heroH * 0.62) + rand() * 52;
        const yaw = rand() < 0.55 ? 0 : Math.PI * 0.5;

        const item = { x: bx, y: by, z: bz, w: bw, h: bh, d: bd, yaw,style:tries%4 };
        placedInCity.push(item);
        this.shade(bx,bz,bw*1.33,.63);

        if (rand() < .66) {
          item.arc=placedInCity.length%4===0;
          (item.arc ? arcs : glassBoxes).push(item);
        } else {
          stoneBoxes.push(item);
        }

        // Architectural setback crown on taller skyscrapers
        if (bh > 58 && item.style!==3) {
          item.cap=5+rand()*10;
          crowns.push({
            x: bx,
            y: by + bh,
            z: bz,
            w: bw * 0.66,
            h: item.cap,
            d: bd * 0.66,
            yaw
          });
        }
        if (bh > 98 && rand() < 0.45) {
          item.antenna=10+rand()*18;
          spires.push({ x: bx, y: by + bh + (item.cap||0), z: bz, h:item.antenna });
        }

        this.obstacles.push({
          x: bx,
          z: bz,
          radius: Math.max(bw, bd) * 0.54,
          halfX:bw*.5+.65,halfZ:bd*.5+.65,yaw,building:true,
          maxY:by+bh+.52, capTop:by+bh+(item.cap||0)+2.24, tip:by+bh+(item.cap||0)+(item.antenna||0)
        });
      }

      districts.push(...placedInCity);
      addCityDetails(this,placedInCity,concretePierMat,darkSteelMat,beaconGlowMat);
      // 3. WATERFRONT SEAWALL PIER + HARBOR LIGHTHOUSE + ANCHORED LUXURY YACHTS!
      // Trace outward along seaAngle until we hit shoreline (y ≈ 0), then extend a sleek pier out over the sea!
      let shoreDist = city.radius * 0.7;
      for (let d = city.radius * 0.5; d < 1100; d += 25) {
        const tx = city.x + seaCos * d;
        const tz = city.z + seaSin * d;
        if (this.getHeight(tx, tz) < WATER_LEVEL + 0.3) {
          shoreDist = d;
          break;
        }
      }

      addQuay(this,city,shoreDist,concretePierMat,darkSteelMat,beaconGlowMat);
      const pierLen = 210;
      const pierMidDist = shoreDist + 80;
      const pierX = city.x + seaCos * pierMidDist;
      const pierZ = city.z + seaSin * pierMidDist;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(pierLen, 5.2, 22), concretePierMat);
      pier.position.set(pierX, WATER_LEVEL + 1.2, pierZ);
      pier.rotation.y = -city.seaAngle;
      pier.receiveShadow = true;
      this.scene.add(pier);

      // Luminous harbor promenade edge strips along pier
      const edgeL = new THREE.Mesh(new THREE.BoxGeometry(pierLen - 6, 0.34, 0.49), darkSteelMat);
      edgeL.position.set(0, 2.68, 10.2);
      const edgeR = edgeL.clone();
      edgeR.position.z = -10.2;
      pier.add(edgeL, edgeR);

      // Sleek Coastal Harbor Lighthouse at the seaward tip of each city pier!
      const tipDist = shoreDist + pierLen * 0.85;
      const lhX = city.x + seaCos * tipDist;
      const lhZ = city.z + seaSin * tipDist;
      const lhGrp = new THREE.Group();
      lhGrp.position.set(lhX, WATER_LEVEL + 3.5, lhZ);
      const lhShaft = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 4.8, 34, 24), concretePierMat);
      lhShaft.position.y = 17;
      const lhLantern = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 4.8, 10), beaconGlowMat);
      lhLantern.position.y = 36.2;
      const lhCap = new THREE.Mesh(new THREE.ConeGeometry(4.0, 5.2, 10), darkSteelMat);
      lhCap.position.y = 41.2;
      lhGrp.add(lhShaft, lhLantern, lhCap);
      addBeam(this,lhGrp,darkSteelMat);
      this.scene.add(lhGrp);
      this.obstacles.push({ x: lhX, z: lhZ, radius: 5.1, building:true,maxY: WATER_LEVEL + 46 });

      // Anchored Sleek White & Smoked-Glass Coastal Yachts bobbing near each harbor pier!
      const perpX = -seaSin;
      const perpZ = seaCos;
      for (let b = 0; b < 9; b++) {
        const side = b % 2 === 0 ? 1 : -1;
        const along = shoreDist + 45 + (b * 28) + rand() * 35;
        const across = side * (48 + rand() * 145);
        const yx = city.x + seaCos * along + perpX * across;
        const yz = city.z + seaSin * along + perpZ * across;
        if (this.getHeight(yx, yz) > WATER_LEVEL - 1.2) continue;
        yachtSpots.push({
          x: yx,
          z: yz,
          yaw: -city.seaAngle + (rand() - 0.5) * 0.65,
          scale: 0.85 + rand() * 0.75,
          phase: rand() * Math.PI * 2
        });
      }
    }

    // Batch ALL skyscrapers across all 3 coastal cities into just 4 InstancedMeshes!
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    unitBox.translate(0, 0.5, 0);

    const arcGeo=new THREE.CylinderGeometry(.47,.50,1,20).translate(0,.5,0);
    const uv=arcGeo.attributes.uv;
    for(let i=0; i<uv.count;i++) uv.setX(i,uv.getX(i)*3);
    const buildTowerInst = (list, mat, geometry=unitBox) => {
      if (!list.length) return;
      const inst = new THREE.InstancedMesh(geometry, mat, list.length);
      inst.castShadow = true;
      inst.receiveShadow = true;
      list.forEach((b, idx) => {
        // Sink 8m foundation skirt underground so zero building ever floats on sloped bays!
        const foundation=list===crowns ? 0 : 8;
        dummy.position.set(b.x, b.y - foundation, b.z);
        dummy.rotation.set(0, b.yaw, 0);
        dummy.scale.set(b.w, b.h + foundation, b.d);
        dummy.updateMatrix();
        inst.setMatrixAt(idx, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      this.scene.add(inst);
    };

    buildTowerInst(glassBoxes, glassTowerMat);
    buildTowerInst(stoneBoxes, limestoneTowerMat);
    buildTowerInst(arcs,glassTowerMat,arcGeo);
    buildTowerInst(crowns,glassTowerMat);

    if (spires.length > 0) {
      const spireGeo = new THREE.CylinderGeometry(0.25, 1.1, 1.0, 5);
      spireGeo.translate(0, 0.5, 0);
      const spireInst = new THREE.InstancedMesh(spireGeo, silverTrimMat, spires.length);
      spires.forEach((sp, idx) => {
        dummy.position.set(sp.x, sp.y, sp.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, sp.h, 1);
        dummy.updateMatrix();
        spireInst.setMatrixAt(idx, dummy.matrix);
      });
      spireInst.instanceMatrix.needsUpdate = true;
      this.scene.add(spireInst);
    }

    this.districts=districts;
    districtDetails(this,districts,concretePierMat,darkSteelMat,beaconGlowMat);
    this.moorings=yachtSpots;
  }

  /**
   * 4 ICONIC MONUMENTAL ARCHITECTURAL LANDMARKS ON THE WESTERN DESERT HALF:
   * 1. Great Desert Pyramid Trio (stratified sandstone + smoked-glass & silver capstones)
   * 2. 165m Monumental Desert Ring Star-Gate Arch (fly / Shift-Warp right through!)
   * 3. 235m Smoked-Glass Obsidian Citadel Obelisk Spire (visible glowing internal spine + spinning halo!)
   * 4. Ancient Oasis Sandstone Colonnade Ruins flanking the Start approach into Mirage Sanctuary Oasis!
   */
  _buildIconicDesertLandmarks() {
    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.rockTex.map,
      bumpMap: this.rockTex.bumpMap,
      bumpScale: 1.4,
      roughness: 0.88,
      metalness: 0.08,
      flatShading: true
    });

    const obsidianGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d2834,
      metalness: 0.72,
      roughness: 0.11,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.85,
      transparent: true,
      opacity: 0.76,
      flatShading: true
    });

    const silverMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8dde4,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.9,
      flatShading: true
    });

    const darkBrutalMat = new THREE.MeshPhysicalMaterial({
      color: 0x181f28,
      metalness: 0.65,
      roughness: 0.34,
      clearcoat: 0.7,
      flatShading: true
    });

    const iceEdgeMat = new THREE.LineBasicMaterial({ color: 0xa8cbe4, transparent: true, opacity: 0.38 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xf2f8ff, toneMapped: false });

    // LANDMARK 1: THE GREAT DESERT PYRAMID TRIO (Reflecting right into Pyramid Temple Oasis!)
    const pyramids = [
      { x: -1080, z: -980,  baseR: 185, h: 210, yaw: 0.38 },
      { x: -740,  z: -1240, baseR: 132, h: 150, yaw: 0.38 },
      { x: -1340, z: -690,  baseR: 98,  h: 112, yaw: 0.38 }
    ];
    for (const py of pyramids) {
      const grp = new THREE.Group();
      const groundY = this.getHeight(py.x, py.z);
      const skirt = 42;
      const bodyH = py.h * 0.80 + skirt;
      const bodyGeo = new THREE.CylinderGeometry(py.baseR * 0.20, py.baseR * 1.15, bodyH, 4, 1);
      const pyramidUV=bodyGeo.attributes.uv;
      for(let v=0;v<pyramidUV.count;v++) pyramidUV.setXY(v,pyramidUV.getX(v)*7,pyramidUV.getY(v)*2.5);
      const bodyMesh = new THREE.Mesh(bodyGeo, stoneMat);
      bodyMesh.position.y = bodyH * 0.5 - skirt;
      bodyMesh.receiveShadow = true;
      grp.add(bodyMesh);

      const capH = py.h * 0.24;
      const capGeo = new THREE.ConeGeometry(py.baseR * 0.23, capH, 4);
      const capMesh = new THREE.Mesh(capGeo, obsidianGlassMat);
      capMesh.position.y = py.h * 0.79 + capH * 0.5;
      grp.add(capMesh, new THREE.LineSegments(new THREE.EdgesGeometry(capGeo, 15), iceEdgeMat).translateY(capMesh.position.y));

      const trimGeo = new THREE.CylinderGeometry(py.baseR * 0.22, py.baseR * 0.25, 4.5, 4);
      const trimMesh = new THREE.Mesh(trimGeo, silverMetalMat);
      trimMesh.position.y = py.h * 0.79;
      grp.add(trimMesh);

      grp.position.set(py.x, groundY, py.z);
      grp.rotation.y = py.yaw;
      this.scene.add(grp);
      this.obstacles.push({ x: py.x, z: py.z, radius: py.baseR * 0.76, maxY: groundY + py.h });
    }

    // LANDMARK 2: 165m MONUMENTAL RING STAR-GATE ARCH (Spanning the Mirage Oasis exit straight ahead of Start!)
    {
      const ax = -195;
      const az = -115;
      const ay = this.getHeight(ax, az);
      const archGrp = new THREE.Group();
      archGrp.position.set(ax, ay, az);
      archGrp.rotation.y = 0.34;

      const ringR = 84;
      const outerGeo = new THREE.TorusGeometry(ringR, 11.5, 8, 36);
      const outerRing = new THREE.Mesh(outerGeo, darkBrutalMat);
      outerRing.position.y = ringR * 0.86;
      archGrp.add(outerRing, new THREE.LineSegments(new THREE.EdgesGeometry(outerGeo, 18), iceEdgeMat).translateY(ringR * 0.86));

      const silverRingGeo = new THREE.TorusGeometry(ringR - 8.5, 3.2, 8, 36);
      const silverRing = new THREE.Mesh(silverRingGeo, silverMetalMat);
      silverRing.position.y = ringR * 0.86;
      archGrp.add(silverRing);

      const glowRingGeo = new THREE.TorusGeometry(ringR - 11.2, 1.15, 6, 48);
      const glowRing = new THREE.Mesh(glowRingGeo, glowMat);
      glowRing.position.y = ringR * 0.86;
      archGrp.add(glowRing);

      for (const sx of [-76, 76]) {
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(16, 26, 95, 6), stoneMat);
        plinth.position.set(sx, 12, 0);
        archGrp.add(plinth);
        const worldOffX = ax + Math.cos(0.34) * sx;
        const worldOffZ = az - Math.sin(0.34) * sx;
        this.obstacles.push({ x: worldOffX, z: worldOffZ, radius: 22, maxY: ay + 65 });
      }
      this.scene.add(archGrp);
    }

    // LANDMARK 3: 235m SMOKED-GLASS OBSIDIAN CITADEL OBELISK SPIRE (West Coast Sunset Monolith!)
    {
      const ox = -1120;
      const oz = 180;
      const oy = this.getHeight(ox, oz);
      const obGrp = new THREE.Group();
      obGrp.position.set(ox, oy, oz);

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(34, 52, 56, 8), stoneMat);
      plinth.position.y = 4;
      obGrp.add(plinth);

      const spireH = 220;
      const spireGeo = new THREE.CylinderGeometry(4.5, 24, spireH, 8);
      const spireMesh = new THREE.Mesh(spireGeo, obsidianGlassMat);
      spireMesh.position.y = 22 + spireH * 0.5;
      obGrp.add(spireMesh, new THREE.LineSegments(new THREE.EdgesGeometry(spireGeo, 14), iceEdgeMat).translateY(spireMesh.position.y));

      const coreSpine = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 5.5, spireH * 0.92, 6), glowMat);
      coreSpine.position.y = 22 + spireH * 0.48;
      obGrp.add(coreSpine);

      for (let f = 0; f < 4; f++) {
        const ang = (f / 4) * Math.PI * 2 + Math.PI / 4;
        const fin = new THREE.Mesh(new THREE.BoxGeometry(3.8, 168, 14), silverMetalMat);
        fin.position.set(Math.cos(ang) * 19, 104, Math.sin(ang) * 19);
        fin.rotation.y = -ang;
        obGrp.add(fin);
      }

      const haloGrp = new THREE.Group();
      haloGrp.position.y = 232;
      const hRing = new THREE.Mesh(new THREE.TorusGeometry(28, 2.2, 8, 32), silverMetalMat);
      hRing.rotation.x = Math.PI / 2 + 0.22;
      const hGlow = new THREE.Mesh(new THREE.TorusGeometry(25.2, 0.85, 6, 32), glowMat);
      hGlow.rotation.x = Math.PI / 2 + 0.22;
      haloGrp.add(hRing, hGlow);
      obGrp.add(haloGrp);
      this.landmarkSpinners.push(haloGrp);

      this.scene.add(obGrp);
      this.obstacles.push({ x: ox, z: oz, radius: 42, maxY: oy + 250 });
    }

    // LANDMARK 4: ANCIENT OASIS SANDSTONE COLONNADE RUINS (Framing the Start straight into Mirage Oasis!)
    {
      const colGeo = new THREE.CylinderGeometry(2.8, 3.6, 34, 8);
      const capGeo = new THREE.BoxGeometry(8.5, 2.8, 8.5);
      const lintelGeo = new THREE.BoxGeometry(6.2, 4.0, 38.0);

      for (let i = 0; i < 5; i++) {
        const cz = 880 - i * 38;
        const cxCenter = -180;
        for (const side of [-1, 1]) {
          const px = cxCenter + side * 48;
          const py = this.getHeight(px, cz);
          const colHScale = (i === 2 && side === 1) ? 0.68 : 1.0;

          const col = new THREE.Mesh(colGeo, stoneMat);
          col.scale.y = colHScale;
          col.position.set(px, py + 14 * colHScale - 4, cz);
          col.castShadow = true;
          col.receiveShadow = true;
          this.scene.add(col);

          if (colHScale > 0.9) {
            const cap = new THREE.Mesh(capGeo, silverMetalMat);
            cap.position.set(px, py + 27, cz);
            this.scene.add(cap);
          }
          this.obstacles.push({ x: px, z: cz, radius: 4.0, maxY: py + 32 * colHScale });
        }

        if (i < 4 && i !== 1) {
          for (const side of [-1, 1]) {
            if (i === 2 && side === 1) continue;
            const px = cxCenter + side * 48;
            const lz = cz - 19;
            const ly = this.getHeight(px, lz);
            const lintel = new THREE.Mesh(lintelGeo, stoneMat);
            lintel.position.set(px, ly + 29.5, lz);
            this.scene.add(lintel);
          }
        }
      }
    }
  }

  /**
   * Light, non-intrusive low desert stones & scrub on the Western Desert half ONLY.
   * All bulky giant mesas/mountains are completely removed so sightlines across ocean, oases & skyline stay wide open!
   */
  _buildSubtleDesertRocksAndScrub() {
    const rand = mulberry32(48077);
    const dummy = new THREE.Object3D();

    const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);
    const rPos = rockGeo.attributes.position;
    for (let i = 0; i < rPos.count; i++) {
      const vx = rPos.getX(i);
      const vy = rPos.getY(i);
      const vz = rPos.getZ(i);
      const n = 0.80 + 0.30 * Math.sin(vx * 3.1 + vy * 2.7) * Math.cos(vz * 3.4);
      rPos.setXYZ(i, vx * n * 1.15, vy * n * 0.62, vz * n * 1.08);
    }
    rockGeo.computeVertexNormals();

    const rockMat = new THREE.MeshStandardMaterial({
      map: this.rockTex.map,
      bumpMap: this.rockTex.bumpMap,
      bumpScale: 0.7,
      roughness: 0.92,
      metalness: 0.03,
      flatShading: true
    });

    const rockTransforms = [];
    const q = { dist: 999 };
    let attempts = 0;
    while (rockTransforms.length < 75 && attempts < 2200) {
      attempts++;
      const x = -2300 + rand() * 2450; // Desert half only
      const z = (rand() - 0.5) * 4200;
      if (getBiomeBlend(x, z) > 0.35) continue;
      if (Math.hypot(x, z) > getCoastRadius(Math.atan2(z, x)) - 180) continue;

      this.track.queryField(x, z, q);
      const scale = 2.6 + rand() * 5.4; // Low tasteful desert boulders — zero giant mountains!
      if (q.dist < this.track.trackHalfWidth + scale + 12.0) continue;

      const y = this.getHeight(x, z);
      if (y < WATER_LEVEL + 1.5) continue;

      rockTransforms.push({
        x, y, z,
        sx: scale * (0.9 + rand() * 0.45),
        sy: scale * (0.52 + rand() * 0.38),
        sz: scale * (0.9 + rand() * 0.45),
        ry: rand() * Math.PI * 2
      });
      this.obstacles.push({ x, z, radius: scale * 0.85, maxY: y + scale * 0.95 });
    }

    if (rockTransforms.length > 0) {
      const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockTransforms.length);
      rockInst.castShadow = true;
      rockInst.receiveShadow = true;
      rockTransforms.forEach((r, idx) => {
        dummy.position.set(r.x, r.y + r.sy * 0.12, r.z);
        dummy.rotation.set((rand() - 0.5) * 0.2, r.ry, (rand() - 0.5) * 0.2);
        dummy.scale.set(r.sx, r.sy, r.sz);
        dummy.updateMatrix();
        rockInst.setMatrixAt(idx, dummy.matrix);
      });
      rockInst.instanceMatrix.needsUpdate = true;
      this.scene.add(rockInst);
      talus(this,rockTransforms,mulberry32(71837));
      rockInst.userData.margin=16;this.clusters.push(cluster(rockInst));
    }

    // Sparse sunlit sage scrub on open desert dunes
    const scrubGeo = new THREE.IcosahedronGeometry(0.85, 0);
    const scrubMat = new THREE.MeshStandardMaterial({
      color: '#5E5542',
      roughness: 0.95,
      metalness: 0.0,
      flatShading: true
    });
    const scrubCount = 210;
    const scrubInst = new THREE.InstancedMesh(scrubGeo, scrubMat, scrubCount);
    let placed = 0;
    attempts = 0;
    while (placed < scrubCount && attempts < 2600) {
      attempts++;
      const x = -2250 + rand() * 2400;
      const z = (rand() - 0.5) * 4100;
      if (getBiomeBlend(x, z) > 0.42) continue;
      if (Math.hypot(x, z) > getCoastRadius(Math.atan2(z, x)) - 150) continue;
      this.track.queryField(x, z, q);
      if (q.dist < this.track.trackHalfWidth + 5.0) continue;
      const y = this.getHeight(x, z);
      if (y < WATER_LEVEL + 1.4) continue;

      const s = 0.85 + rand() * 1.35;
      dummy.position.set(x, y + s * 0.25, z);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(s * 1.35, s * 0.70, s * 1.35);
      dummy.updateMatrix();
      scrubInst.setMatrixAt(placed, dummy.matrix);
      placed++;
    }
    scrubInst.count = placed;
    scrubInst.receiveShadow = true;
    scrubInst.instanceMatrix.needsUpdate = true;
    this.scene.add(scrubInst);
    this.clusters.push(cluster(scrubInst,750));
  }

  /**
   * Sleek Open-Arch Start/Finish Gate + Tall Beacon Checkpoints across Desert, Forest & Coastal City Circuit!
   */
  _buildTrackGatesAndStakes() {
    const steelMat = new THREE.MeshStandardMaterial({
      color: HEX.OBSIDIAN,
      bumpMap: this.metalBump,
      bumpScale: 0.02,
      roughness: 0.45,
      metalness: 0.72
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: HEX.ACCENT,
      roughness: 0.75,
      metalness: 0.15,
      side: THREE.DoubleSide
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: HEX.HIGHLIGHT,
      emissive: '#EDE0D2',
      emissiveIntensity: 1.5,
      roughness: 0.25
    });

    for (const cp of this.track.checkpoints) {
      const yaw = Math.atan2(cp.tx, cp.tz);
      const halfSpan = this.track.trackHalfWidth + 3.0;
      const surf = this.sampleSurface(cp.x, cp.z);

      if (cp.isStartFinish) {
        const group = new THREE.Group();
        group.position.set(cp.x, surf.supportHeight, cp.z);
        group.rotation.y = yaw;

        const pillarGeo = new THREE.BoxGeometry(1.1, 20.0, 1.3);
        const leftP = new THREE.Mesh(pillarGeo, steelMat);
        leftP.position.set(halfSpan, 9.2, 0);
        leftP.rotation.z = -0.08;
        leftP.castShadow = true;

        const rightP = new THREE.Mesh(pillarGeo, steelMat);
        rightP.position.set(-halfSpan, 9.2, 0);
        rightP.rotation.z = 0.08;
        rightP.castShadow = true;

        const bannerCanvas = document.createElement('canvas');
        bannerCanvas.width = 2048;
        bannerCanvas.height = 96;
        const ctx = bannerCanvas.getContext('2d');
        ctx.fillStyle = '#13171e';
        ctx.fillRect(0,0,2048,96);
        ctx.fillStyle = PALETTE.ACCENT;
        ctx.fillRect(0,0,2048,6);
        ctx.fillRect(0,90,2048,6);
        ctx.textAlign='center';
        ctx.textBaseline='middle';
        ctx.fillStyle='#f4e5ca';
        ctx.font='bold 55px Bahnschrift, "Microsoft YaHei", sans-serif';
        ctx.fillText('D Y – 4 8 0     /     绿 洲 森 林 海 滨 环 岛',1024,51);
        for(const sign of [-1,1]) for(let i=0;i<12;i++){
          const x=1024+sign*(550+i*34);
          ctx.fillStyle=i%4===0?'#f3deb3':'#a6795c';
          ctx.beginPath();ctx.moveTo(x,20);ctx.lineTo(x+16,20);
          ctx.lineTo(x+3,76);ctx.lineTo(x-13,76);ctx.fill();
        }

        const bannerTex = new THREE.CanvasTexture(bannerCanvas);
        bannerTex.colorSpace = THREE.SRGBColorSpace;
        bannerTex.anisotropy=4;
        const bannerMat = new THREE.MeshBasicMaterial({map:bannerTex,toneMapped:false});

        const beam = new THREE.Mesh(
          new THREE.BoxGeometry(halfSpan * 2 - 1.2, 2.4, 1.1),
          bannerMat
        );
        const uv=beam.geometry.attributes.uv;
        for(let i=0; i<16; i++) uv.setXY(i,.05,.15);
        beam.position.set(0, 17.5, 0);
        beam.castShadow = true;

        const strip = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 1.8, 0.22, 0.3), beaconMat);
        strip.position.set(0, 16.15, 0);

        // Lightweight triangulated gantry with amber-wrapped uprights.
        const chord=new THREE.BoxGeometry(halfSpan*2-.6,.19,.3);
        const brace=new THREE.BoxGeometry(.17,3.25,.25);
        const band=new THREE.BoxGeometry(1.18,.48,1.4);
        const lower=new THREE.Mesh(chord,steelMat);
        lower.position.y=14.42;
        group.add(lower);
        for(let k=0;k<28;k++){
          const bar=new THREE.Mesh(brace,steelMat);
          bar.rotation.z=(k%2===0?1:-1)*.953;
          bar.position.set(-35.1+k*2.6,15.35,0);
          group.add(bar);
        }
        for(const pole of [leftP,rightP])for(let i=0;i<5;i++){
          const collar=new THREE.Mesh(band,i===4?beaconMat:accentMat);
          collar.position.y=-6+i*.89;
          pole.add(collar);
        }
        group.add(leftP, rightP, beam, strip);
        this.scene.add(group);

        this.obstacles.push(
          { x: cp.x + cp.rx * halfSpan, z: cp.z + cp.rz * halfSpan, radius: 1.5, maxY: surf.supportHeight + 20 },
          { x: cp.x - cp.rx * halfSpan, z: cp.z - cp.rz * halfSpan, radius: 1.5, maxY: surf.supportHeight + 20 }
        );
      } else {
        for (const side of [-1, 1]) {
          const fx = cp.x + cp.rx * (halfSpan + 1.5) * side;
          const fz = cp.z + cp.rz * (halfSpan + 1.5) * side;
          const fSurf = this.sampleSurface(fx, fz);

          const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.44, 15.5, 6), steelMat);
          pylon.position.set(fx, fSurf.supportHeight + 7.2, fz);
          pylon.castShadow = true;
          this.scene.add(pylon);

          const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.85, 8), beaconMat);
          lamp.position.set(fx, fSurf.supportHeight + 14.9, fz);
          this.scene.add(lamp);

          const flagGeo = new THREE.PlaneGeometry(4.2, 1.9, 4, 1);
          flagGeo.translate(2.1, 0, 0);
          const flag = new THREE.Mesh(flagGeo, accentMat);
          flag.position.set(fx, fSurf.supportHeight + 12.8, fz);
          flag.rotation.y = yaw + (side > 0 ? 0.35 : -0.35);
          this.scene.add(flag);
          this.flags.push({ mesh: flag, baseYaw: flag.rotation.y, phase: cp.index * 1.1 + side });
        }
      }
    }

    // Outer-curve beacon markers
    const stakeGeo = new THREE.BoxGeometry(0.38, 2.6, 0.22);
    const capGeo = new THREE.BoxGeometry(0.65, 0.55, 0.28);
    const stakes = [];
    for (let i = 0; i < this.track.sampleCount; i += 8) {
      const s = this.track.samples[i];
      if (Math.abs(s.curvature) > 0.11) {
        const outerSide = s.curvature > 0 ? -1 : 1;
        const dist = this.track.trackHalfWidth + 2.8;
        const x = s.x + s.rx * dist * outerSide;
        const z = s.z + s.rz * dist * outerSide;
        const stSurf = this.sampleSurface(x, z);
        stakes.push({ x, y: stSurf.supportHeight, z, yaw: Math.atan2(s.tx, s.tz) });
      }
    }

    if (stakes.length > 0) {
      const postInst = new THREE.InstancedMesh(stakeGeo, steelMat, stakes.length);
      const capInst = new THREE.InstancedMesh(capGeo, beaconMat, stakes.length);
      const dummy = new THREE.Object3D();
      stakes.forEach((st, idx) => {
        dummy.position.set(st.x, st.y + 1.2, st.z);
        dummy.rotation.set(0, st.yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postInst.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(st.x, st.y + 2.35, st.z);
        dummy.updateMatrix();
        capInst.setMatrixAt(idx, dummy.matrix);
      });
      postInst.instanceMatrix.needsUpdate = true;
      capInst.instanceMatrix.needsUpdate = true;
      this.scene.add(postInst, capInst);
    }
  }

  /**
   * 6 COLOSSAL SMOKED-OBSIDIAN TRANSLUCENT GLASS "RAINCLOUD MOTHERSHIP" SKY CRUISERS
   * Patrolling majestically across the Desert Oases, Lush Forest, Coastal Skylines & Outer Ocean!
   */
  _buildSkyFleet() {
    const master = createSmokedGlassCruiserPrototype();

    const fleetConfigs = [
      // Lead Raincloud Mothership hovering heroically over Mirage Sanctuary Oasis & Star-Gate Arch
      { x: -340,  y: 185, z: 40,    scale: 3.50, yaw: 0.44,  phase: 0.2 },
      // East Bay Coastal Metropolis Sky Flagship looming above the glass skyscrapers & harbor!
      { x: 1600,  y: 331, z: -497,  scale: 3.90, yaw: -0.52, phase: 1.7 },
      // North Harbor & Pyramid Horizon Cruiser
      { x: 260,   y: 255, z: -1240, scale: 3.25, yaw: 0.35,  phase: 3.1 },
      // Western Desert Oases & Obsidian Citadel Cruiser
      { x: -1380, y: 215, z: 360,   scale: 3.00, yaw: -0.28, phase: 4.5 },
      // South Cape Oceanfront Patrol Super-Flagship (~440m!)
      { x: 1120,  y: 343, z: 1420,  scale: 4.20, yaw: -1.10, phase: 2.4 },
      // Open Ocean Horizon Carrier cruising offshore
      { x: -1280, y: 270, z: -1560, scale: 3.60, yaw: 0.72,  phase: 5.2 }
    ];

    for (const fc of fleetConfigs) {
      const cruiser = master.clone();
      cruiser.position.set(fc.x, fc.y, fc.z);
      cruiser.rotation.set(0, fc.yaw, -0.07);
      cruiser.scale.setScalar(fc.scale);
      this.scene.add(cruiser);

      this.skyCruisers.push({
        group: cruiser,
        baseX: fc.x,
        baseY: fc.y,
        baseZ: fc.z,
        phase: fc.phase
      });
      const i=this.skyCruisers.length-1;
      createPatrol(this.skyCruisers[i],i,fc.yaw,fc.scale);
    }
  }

  update(time) {
    this.clock.value=time;
    for (let i = 0; i < this.flags.length; i++) {
      const f = this.flags[i];
      f.mesh.rotation.y = f.baseYaw + Math.sin(time * 4.5 + f.phase) * 0.24;
    }
    for (const rotor of this.rotors) rotor.rotation.y=time*0.63;
    for (const sync of this.live) sync();
    this.updatePatrols(time);
    for (let i = 0; i < this.landmarkSpinners.length; i++) {
      this.landmarkSpinners[i].rotation.y = time * 0.45;
    }
    if(this.syncBoats) this.syncBoats(time);
  }
}
