import * as THREE from 'three';
import { HEX, PALETTE } from './palette.js';
import { createPlateTexture, createTireTextures } from './textures.js';

let _sharedCyberAssets = null;

/**
 * Generates Raincloud-Cruiser-inspired graded brushed silver stainless steel maps
 * (albedo grain + roughness variation + subtle machined panel-seam bump).
 */
function createSilverStainlessMaps(numberText, baseTint = '#DCE0E6') {
  const w = 512;
  const h = 256;
  const cCan = document.createElement('canvas');
  const rCan = document.createElement('canvas');
  const bCan = document.createElement('canvas');
  cCan.width = rCan.width = bCan.width = w;
  cCan.height = rCan.height = bCan.height = h;

  const cCtx = cCan.getContext('2d');
  const rCtx = rCan.getContext('2d');
  const bCtx = bCan.getContext('2d');

  // Gleaming cold-rolled silver stainless steel base
  cCtx.fillStyle = baseTint;
  cCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#383838'; // low roughness -> crisp metallic sheen
  rCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#909090';
  bCtx.fillRect(0, 0, w, h);

  // Subtle horizontal cold-rolled brushed stainless streaks & tonal panel sheets
  let seed = 4807;
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Cybertruck laser-cut door panels (subtle tonal contrast between front fender, doors & rear quarter!)
  const panels = [
    [0, 0, w * 0.34, h, 224, 52],
    [w * 0.34, 0, w * 0.17, h, 234, 46],
    [w * 0.51, 0, w * 0.17, h, 228, 50],
    [w * 0.68, 0, w * 0.32, h, 236, 44]
  ];
  for (const [x, y, pw, ph, lum, rVal] of panels) {
    cCtx.fillStyle = `rgba(${lum}, ${lum + 3}, ${lum + 7}, 0.28)`;
    cCtx.fillRect(x, y, pw, ph);
    rCtx.fillStyle = `rgb(${rVal}, ${rVal}, ${rVal})`;
    rCtx.fillRect(x, y, pw, ph);
  }

  // Fine horizontal brushed-steel micro-lines
  for (let i = 0; i < 1400; i++) {
    const x = R() * w;
    const y = R() * h;
    const len = 24 + R() * 140;
    cCtx.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(24,30,38,0.06)';
    cCtx.fillRect(x, y, len, 1.1);
    const rv = 35 + Math.floor(R() * 48);
    rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.25)`;
    rCtx.fillRect(x, y, len, 1.2);
    const bv = 128 + Math.floor((R() - 0.5) * 44);
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.3)`;
    bCtx.fillRect(x, y, len, 1.0);
  }

  // Razor-sharp laser-cut door gap lines
  for (const sx of [w * 0.34, w * 0.51, w * 0.68]) {
    cCtx.fillStyle = 'rgba(19, 23, 30, 0.72)';
    cCtx.fillRect(sx - 1, h * 0.06, 2, h * 0.88);
    bCtx.fillStyle = '#181818';
    bCtx.fillRect(sx - 1, h * 0.06, 2.5, h * 0.88);
  }

  // Subtle etched dark metallic race number stencil on rear quarter
  cCtx.fillStyle = 'rgba(24, 30, 38, 0.55)';
  cCtx.font = '900 32px Bahnschrift, Impact, Arial Narrow, sans-serif';
  cCtx.textAlign = 'center';
  cCtx.textBaseline = 'middle';
  cCtx.fillText(numberText, w * 0.20, h * 0.44);

  // Subtle realistic desert dust mist along very bottom rocker edge (keeps upper stainless gleaming!)
  const dust = cCtx.createLinearGradient(0, h * 0.78, 0, h);
  dust.addColorStop(0, 'rgba(201, 163, 129, 0)');
  dust.addColorStop(1, 'rgba(178, 139, 110, 0.36)');
  cCtx.fillStyle = dust;
  cCtx.fillRect(0, h * 0.78, w, h * 0.22);

  const map = new THREE.CanvasTexture(cCan);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(rCan);
  roughnessMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bCan);
  bumpMap.anisotropy = 4;

  return { map, roughnessMap, bumpMap };
}

function createVaultSlatTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#181E27';
  ctx.fillRect(0, 0, size, size);

  const slats = 20;
  const step = size / slats;
  for (let i = 0; i < slats; i++) {
    const y = i * step;
    ctx.fillStyle = '#242C37';
    ctx.fillRect(0, y + 1, size, step - 3);
    ctx.fillStyle = '#0B0F15';
    ctx.fillRect(0, y + step - 2, size, 2);
    ctx.fillStyle = 'rgba(220, 232, 245, 0.14)';
    ctx.fillRect(0, y + 1, size, 1.4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Raincloud-Cruiser-style faceted mesh builder with crisp EdgesGeometry silver/ice bevel lines!
 */
function buildCrispFacetMesh(verts, indices, mat, edgeMat) {
  const geo = new THREE.BufferGeometry();
  const pos = [];
  const uvs = [];
  for (let i = 0; i < indices.length; i++) {
    const v = verts[indices[i]];
    pos.push(v[0], v[1], v[2]);
    uvs.push((v[2] + 2.65) / 5.3, (v[1] - 0.3) / 1.72);
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();

  const group = new THREE.Group();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (edgeMat) {
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 16), edgeMat);
    group.add(wire);
  }
  return group;
}

function getSharedCyberAssets() {
  if (_sharedCyberAssets) return _sharedCyberAssets;

  const tireTex = createTireTextures();
  const vaultTex = createVaultSlatTexture();

  // Contoured 37" Off-Road Tire Carcass
  const R = 0.56;
  const W = 0.23;
  const lathePts = [
    new THREE.Vector2(R * 0.52, -W * 0.88),
    new THREE.Vector2(R * 0.72, -W * 1.04),
    new THREE.Vector2(R * 0.90, -W * 1.02),
    new THREE.Vector2(R * 0.99, -W * 0.84),
    new THREE.Vector2(R * 1.00, -W * 0.35),
    new THREE.Vector2(R * 1.00, W * 0.35),
    new THREE.Vector2(R * 0.99, W * 0.84),
    new THREE.Vector2(R * 0.90, W * 1.02),
    new THREE.Vector2(R * 0.72, W * 1.04),
    new THREE.Vector2(R * 0.52, W * 0.88)
  ];
  const tireCarcassGeo = new THREE.LatheGeometry(lathePts, 24);
  tireCarcassGeo.rotateZ(Math.PI / 2);

  // Sculpted Lower Stainless Flank with Sharp Trapezoidal Wheel Cutouts
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-2.54, 0.44);
  sideShape.lineTo(-2.50, 1.24);
  sideShape.lineTo(1.56, 1.24);
  sideShape.lineTo(2.54, 0.92);
  sideShape.lineTo(2.58, 0.64);
  sideShape.lineTo(2.38, 0.40);
  sideShape.lineTo(2.26, 0.40);
  sideShape.lineTo(2.04, 0.92);
  sideShape.lineTo(1.12, 0.92);
  sideShape.lineTo(0.88, 0.34);
  sideShape.lineTo(-0.82, 0.34);
  sideShape.lineTo(-1.06, 0.92);
  sideShape.lineTo(-1.98, 0.92);
  sideShape.lineTo(-2.22, 0.42);
  sideShape.closePath();

  const lowerFlankGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 1
  });
  const uv = lowerFlankGeo.attributes.uv;
  const pos = lowerFlankGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (pos.getX(i) + 2.58) / 5.18, (pos.getY(i) - 0.34) / 0.94);
  }
  uv.needsUpdate = true;
  lowerFlankGeo.translate(0, 0, -0.07);
  lowerFlankGeo.rotateY(-Math.PI / 2);
  const lowerFlankEdges = new THREE.EdgesGeometry(lowerFlankGeo, 20);

  // Iconic Angular Matte-Black Trapezoidal Wheel-Arch Overfenders
  const flareShape = new THREE.Shape();
  flareShape.moveTo(-0.74, 0.0);
  flareShape.lineTo(-0.48, 0.56);
  flareShape.lineTo(0.48, 0.56);
  flareShape.lineTo(0.74, 0.0);
  flareShape.lineTo(0.58, 0.0);
  flareShape.lineTo(0.38, 0.42);
  flareShape.lineTo(-0.38, 0.42);
  flareShape.lineTo(-0.58, 0.0);
  flareShape.closePath();

  const flareGeo = new THREE.ExtrudeGeometry(flareShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 1
  });
  flareGeo.translate(0, 0, -0.07);
  flareGeo.rotateY(-Math.PI / 2);
  const flareEdges = new THREE.EdgesGeometry(flareGeo, 22);

  // Helical Coil-Over Air-Suspension Spring Geometry
  class HelixCurve extends THREE.Curve {
    getPoint(t) {
      const turns = 7.5;
      const angle = t * Math.PI * 2 * turns;
      const r = 0.068;
      return new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, t);
    }
  }
  const coilSpringGeo = new THREE.TubeGeometry(new HelixCurve(), 44, 0.016, 6, false);

  _sharedCyberAssets = {
    tireTex,
    vaultTex,
    tireCarcassGeo,
    lowerFlankGeo,
    lowerFlankEdges,
    flareGeo,
    flareEdges,
    coilSpringGeo
  };
  return _sharedCyberAssets;
}

// Gleaming Cold-Rolled Silver Metallic Cybertruck Finishes
const CYBER_FINISHES = [
  { number: '480', steel: '#E2E6EC', pureHex: 0xdce1e8, accent: PALETTE.ACCENT },
  { number: '14',  steel: '#BB4935', pureHex: 0xc3402d, accent: PALETTE.SAND_BASE },
  { number: '77',  steel: '#DD9A46', pureHex: 0xe0943d, accent: PALETTE.HIGHLIGHT },
  { number: '92',  steel: '#E6E4DC', pureHex: 0xece7de, accent: PALETTE.ACCENT },
  { number: '31',  steel: '#60A4BD', pureHex: 0x59a6c5, accent: PALETTE.HIGHLIGHT },
  { number: '06',  steel: '#415D81', pureHex: 0x416795, accent: PALETTE.HIGHLIGHT }
];

const _zAxis = new THREE.Vector3(0, 0, 1);

/**
 * Gleaming Cold-Rolled Silver Metallic Cybertruck (Raincloud-Cruiser Clearcoat + EdgesGeometry Craft!)
 * Features MeshPhysicalMaterial mirror-brushed silver stainless steel, crisp luminous metallic crease edges,
 * smoked translucent panoramic glass canopy revealing glowing cockpit interior, full-width toneMapped:false
 * front & rear LED light blades, geometric 7-spoke cyber wheels, and articulated off-road suspension.
 */
export class BajaTrophyTruckVisual {
  constructor(physics, liveryIndex = 0) {
    this.physics = physics;
    this.finish = CYBER_FINISHES[liveryIndex % CYBER_FINISHES.length];
    this.assets = getSharedCyberAssets();

    this.group = new THREE.Group();
    this.wheelNodes = [];
    this.flameCones = [];
    this.rearAxleMesh = null;
    this.rearDiffMesh = null;
    this.driveshaftMesh = null;
    this.brakeLightMat = null;
    this.flameMat = null;

    this._buildMaterials();
    this._buildCyberExoskeleton();
    this._buildWheelsAndSuspension();
  }

  _buildMaterials() {
    const a = this.assets;
    const silverMaps = createSilverStainlessMaps(this.finish.number, this.finish.steel);
    const plateTex = createPlateTexture(this.finish.number, this.finish.accent);

    // Raincloud-inspired high-gloss clearcoat cold-rolled SILVER METALLIC stainless steel!
    this.silverSideMat = new THREE.MeshPhysicalMaterial({
      map: silverMaps.map,
      roughnessMap: silverMaps.roughnessMap,
      bumpMap: silverMaps.bumpMap,
      bumpScale: 0.022,
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.85,
      flatShading: true
    });

    this.silverPureMat = new THREE.MeshPhysicalMaterial({
      color: this.finish.pureHex,
      roughnessMap: silverMaps.roughnessMap,
      bumpMap: silverMaps.bumpMap,
      bumpScale: 0.024,
      metalness: 0.94,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.0,
      flatShading: true
    });

    // Crisp silver-ice metallic bevel highlight wirelines (exact Raincloud Cruiser signature edge craft!)
    this.silverEdgeMat = new THREE.LineBasicMaterial({
      color: 0xf4f8fc,
      transparent: true,
      opacity: 0.42
    });

    this.darkEdgeMat = new THREE.LineBasicMaterial({
      color: 0xa8cbe4,
      transparent: true,
      opacity: 0.28
    });

    // Smoked translucent clearcoat glass canopy (reveals glowing cyber dashboard & seats inside!)
    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x16222e,
      metalness: 0.55,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.2,
      transparent: true,
      opacity: 0.76,
      flatShading: true
    });

    this.matteObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x151b23,
      metalness: 0.48,
      roughness: 0.34,
      clearcoat: 0.5,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.25,
      flatShading: true
    });

    this.vaultMat = new THREE.MeshPhysicalMaterial({
      map: a.vaultTex,
      bumpMap: a.vaultTex,
      bumpScale: 0.04,
      metalness: 0.72,
      roughness: 0.28,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.4
    });

    this.steelMat = new THREE.MeshPhysicalMaterial({
      color: 0x1f2732,
      metalness: 0.82,
      roughness: 0.26,
      clearcoat: 0.6,
      envMapIntensity: 1.4
    });

    this.chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf2f5f8,
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 1.0,
      envMapIntensity: 2.1
    });

    this.shockMat = new THREE.MeshPhysicalMaterial({
      color: HEX.ACCENT,
      metalness: 0.70,
      roughness: 0.24,
      clearcoat: 0.8,
      envMapIntensity: 1.45
    });

    this.tireMat = new THREE.MeshStandardMaterial({
      map: a.tireTex.map,
      bumpMap: a.tireTex.bumpMap,
      bumpScale: 0.14,
      roughness: 0.86,
      metalness: 0.04
    });

    this.rubberMat = new THREE.MeshStandardMaterial({
      color: '#191D24',
      roughness: 0.88,
      metalness: 0.05
    });

    this.plateMat = new THREE.MeshStandardMaterial({
      map: plateTex,
      roughness: 0.45,
      metalness: 0.28
    });

    // Crisp toneMapped:false pure-white front LED blade & crimson rear tailgate blade (exact Raincloud glow craft!)
    this.frontBladeMat = new THREE.MeshBasicMaterial({
      color: 0xf8fbff,
      toneMapped: false
    });

    this.brakeLightMat = new THREE.MeshBasicMaterial({
      color: 0xff3b24,
      toneMapped: false
    });

    this.cockpitGlowMat = new THREE.MeshBasicMaterial({
      color: 0x9ec8e8,
      toneMapped: false
    });

    this.flameMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color('#DCEEF8') },
        uOpacity: { value: 0.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vV = -mv.xyz;
          vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
          float fade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
          float a = edge * fade * uOpacity;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(uColor, a);
        }
      `
    });
  }

  _buildCyberExoskeleton() {
    const c = this.group;
    const a = this.assets;

    // 1. Armored Belly Skid Pan & Chiseled Front/Rear Bash Bumpers
    const belly = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.28, 4.42), this.matteObsidianMat);
    belly.position.set(0, 0.36, 0.02);
    belly.castShadow = true;
    belly.receiveShadow = true;
    c.add(belly);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.32, 0.44), this.matteObsidianMat);
    frontBumper.position.set(0, 0.52, 2.42);
    frontBumper.rotation.x = 0.12;
    frontBumper.castShadow = true;
    c.add(frontBumper);
    c.add(new THREE.LineSegments(new THREE.EdgesGeometry(frontBumper.geometry, 20), this.darkEdgeMat).translateY(0.52).translateZ(2.42));

    const frontSkid = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 0.72), this.chromeMat);
    frontSkid.position.set(0, 0.32, 2.38);
    frontSkid.rotation.x = -0.45;
    c.add(frontSkid);

    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.34, 0.36), this.matteObsidianMat);
    rearBumper.position.set(0, 0.48, -2.44);
    rearBumper.castShadow = true;
    c.add(rearBumper);

    // 2. Gleaming Brushed Silver Lower Side Flanks + Crisp Metallic Bevel Wirelines + Trapezoidal Overfenders
    for (const side of [-1, 1]) {
      const flankGrp = new THREE.Group();
      flankGrp.position.set(side * 1.01, 0, 0);
      const flank = new THREE.Mesh(a.lowerFlankGeo, this.silverSideMat);
      flank.castShadow = true;
      flank.receiveShadow = true;
      flankGrp.add(flank, new THREE.LineSegments(a.lowerFlankEdges, this.silverEdgeMat));
      c.add(flankGrp);

      // Matte-obsidian lower rocker armor sill
      const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 1.72), this.matteObsidianMat);
      rocker.position.set(side * 1.07, 0.36, 0.03);
      c.add(rocker);

      // Signature Angular Trapezoidal Wheel Overfenders with crisp bevel outline
      for (const fz of [1.58, -1.52]) {
        const fGrp = new THREE.Group();
        fGrp.position.set(side * 1.11, 0.40, fz);
        const fMesh = new THREE.Mesh(a.flareGeo, this.matteObsidianMat);
        fMesh.castShadow = true;
        fGrp.add(fMesh, new THREE.LineSegments(a.flareEdges, this.darkEdgeMat));
        c.add(fGrp);
      }

      // Triangular Cybertruck Wing Mirror
      const mirror = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 3), this.matteObsidianMat);
      mirror.rotation.z = side * -Math.PI / 2;
      mirror.position.set(side * 1.14, 1.24, 1.24);
      c.add(mirror);
    }

    // 3. UNIFIED FACETED GLEAMING SILVER STAINLESS STEEL EXOSKELETON (Clearcoat + EdgesGeometry!)
    const V = [
      /* 0  */ [ 1.03, 0.94,  2.54],
      /* 1  */ [-1.03, 0.94,  2.54],
      /* 2  */ [ 1.06, 1.24,  1.56],
      /* 3  */ [-1.06, 1.24,  1.56],
      /* 4  */ [ 0.78, 1.94,  0.22], // Iconic Razor Apex Peak L
      /* 5  */ [-0.78, 1.94,  0.22], // Iconic Razor Apex Peak R
      /* 6  */ [ 0.86, 1.68, -0.78],
      /* 7  */ [-0.86, 1.68, -0.78],
      /* 8  */ [ 1.04, 1.24, -2.52],
      /* 9  */ [-1.04, 1.24, -2.52],
      /* 10 */ [ 1.06, 1.24, -2.52],
      /* 11 */ [-1.06, 1.24, -2.52],
      /* 12 */ [ 1.05, 0.54, -2.56],
      /* 13 */ [-1.05, 0.54, -2.56],
      /* 14 */ [ 1.03, 0.64,  2.58],
      /* 15 */ [-1.03, 0.64,  2.58],
      /* 16 */ [ 0.84, 1.66, -0.76],
      /* 17 */ [-0.84, 1.66, -0.76],
      /* 18 */ [ 0.90, 1.23, -2.48],
      /* 19 */ [-0.90, 1.23, -2.48],
      /* 20 */ [ 1.05, 1.24, -0.78],
      /* 21 */ [-1.05, 1.24, -0.78]
    ];

    const stainlessIdx = [
      0, 3, 1,    0, 2, 3,        // Sloped Silver Stainless Frunk Hood (+Y, +Z)
      14, 1, 15,  14, 0, 1,       // Front Silver Fascia (+Z)
      8, 12, 13,  8, 13, 9,       // Flat Gleaming Silver Tailgate (-Z)
      20, 8, 6,                   // Left Triangular Sail Pillar Side (+X, +Y)
      6, 18, 16,  6, 8, 18,       // Left Sail Pillar Top Cap (+Y, -Z)
      21, 7, 9,                   // Right Triangular Sail Pillar Side (-X, +Y)
      7, 19, 9,   7, 17, 19       // Right Sail Pillar Top Cap (+Y, -Z)
    ];
    c.add(buildCrispFacetMesh(V, stainlessIdx, this.silverPureMat, this.silverEdgeMat));

    // 4. INTERIOR COCKPIT GLOWING DASHBOARD & SEATS (visible subtly through smoked clearcoat glass canopy!)
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.24, 0.44), this.matteObsidianMat);
    dash.position.set(0, 1.18, 0.92);
    c.add(dash);
    // Iconic horizontal Cybertruck 18.5" glowing center touchscreen & ambient light strip!
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.04), this.cockpitGlowMat);
    screen.position.set(0, 1.28, 0.72);
    c.add(screen);
    const ambientDash = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.025, 0.03), this.cockpitGlowMat);
    ambientDash.position.set(0, 1.26, 1.08);
    c.add(ambientDash);

    for (const sx of [-0.42, 0.42]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.14), this.steelMat);
      seat.position.set(sx, 1.24, 0.02);
      seat.rotation.x = -0.18;
      c.add(seat);
    }

    // 5. SMOKED TRANSLUCENT CLEARCOAT PANORAMIC GLASS CANOPY + ICE-GLASS EDGE WIREFRAME!
    const G = [
      /* 0 */  [ 0.98, 1.26,  1.54],
      /* 1 */  [-0.98, 1.26,  1.54],
      /* 2 */  [ 0.76, 1.95,  0.22],
      /* 3 */  [-0.76, 1.95,  0.22],
      /* 4 */  [ 0.84, 1.69, -0.77],
      /* 5 */  [-0.84, 1.69, -0.77],
      /* 6 */  [ 1.05, 1.25,  1.46],
      /* 7 */  [ 1.05, 1.25, -0.76],
      /* 8 */  [ 0.78, 1.92,  0.22],
      /* 9 */  [ 0.86, 1.67, -0.76],
      /* 10 */ [-1.05, 1.25,  1.46],
      /* 11 */ [-1.05, 1.25, -0.76],
      /* 12 */ [-0.78, 1.92,  0.22],
      /* 13 */ [-0.86, 1.67, -0.76]
    ];
    const glassIdx = [
      0, 3, 1,    0, 2, 3,        // Massive single-plane raked windshield
      2, 5, 3,    2, 4, 5,        // Panoramic tinted sloping roof glass
      6, 7, 9,    6, 9, 8,        // Left triangular smoked side glass
      10, 12, 13, 10, 13, 11      // Right triangular smoked side glass
    ];
    c.add(buildCrispFacetMesh(G, glassIdx, this.glassMat, this.darkEdgeMat));

    // Iconic Single Cybertruck Giga-Wiper lying completely flush along the driver A-pillar windshield slope!
    const wpA = new THREE.Vector3(0.92, 1.29, 1.50);
    const wpB = new THREE.Vector3(0.76, 1.90, 0.28);
    const wpDir = new THREE.Vector3().subVectors(wpB, wpA);
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, wpDir.length()), this.matteObsidianMat);
    wiper.position.copy(wpA).add(wpB).multiplyScalar(0.5);
    wiper.quaternion.setFromUnitVectors(_zAxis, wpDir.normalize());
    c.add(wiper);

    // 6. Recessed Slatted Armored Motorized Vault Bed Cover (Sloping from Peak Cab down to Tailgate)
    const vaultVerts = [
      [ 0.84, 1.65, -0.78],
      [-0.84, 1.65, -0.78],
      [ 0.90, 1.22, -2.48],
      [-0.90, 1.22, -2.48]
    ];
    const vaultGeo = new THREE.BufferGeometry();
    vaultGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      ...vaultVerts[0], ...vaultVerts[3], ...vaultVerts[1],
      ...vaultVerts[0], ...vaultVerts[2], ...vaultVerts[3]
    ], 3));
    vaultGeo.setAttribute('uv', new THREE.Float32BufferAttribute([
      0, 0,  1, 1,  1, 0,
      0, 0,  0, 1,  1, 1
    ], 2));
    vaultGeo.computeVertexNormals();
    const vaultMesh = new THREE.Mesh(vaultGeo, this.vaultMat);
    vaultMesh.receiveShadow = true;
    c.add(vaultMesh, new THREE.LineSegments(new THREE.EdgesGeometry(vaultGeo, 15), this.darkEdgeMat));

    // Flush Roof Baja LED Off-Road Light Blade tucked neatly at Apex Peak
    const roofBar = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.06, 0.10), this.matteObsidianMat);
    roofBar.position.set(0, 1.98, 0.24);
    c.add(roofBar);
    const roofBlade = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.032, 0.03), this.frontBladeMat);
    roofBlade.position.set(0, 1.98, 0.295);
    c.add(roofBlade);

    // 7. ICONIC FULL-WIDTH RAZOR-THIN FRONT WHITE LED LIGHT BLADE
    const frontBladeHousing = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.08, 0.07), this.matteObsidianMat);
    frontBladeHousing.position.set(0, 0.94, 2.56);
    c.add(frontBladeHousing);
    const frontBlade = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.044, 0.045), this.frontBladeMat);
    frontBlade.position.set(0, 0.94, 2.592);
    c.add(frontBlade);

    // 8. ICONIC FULL-WIDTH RAZOR-THIN REAR CRIMSON TAILGATE LED BLADE!
    const rearBladeHousing = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.095, 0.07), this.matteObsidianMat);
    rearBladeHousing.position.set(0, 1.21, -2.53);
    c.add(rearBladeHousing);
    const rearBlade = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.052, 0.05), this.brakeLightMat);
    rearBlade.position.set(0, 1.21, -2.568);
    c.add(rearBlade);

    // Crisp recessed rear #480 desert plate on lower matte tailgate bumper
    const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.21, 0.04), this.plateMat);
    rearPlate.position.set(0, 0.52, -2.62);
    c.add(rearPlate);

    // Subtle dual rear under-bumper feathered plasma boost jets
    const flameGeo = new THREE.ConeGeometry(0.11, 1.15, 10, 1, true);
    flameGeo.rotateX(-Math.PI / 2);
    flameGeo.translate(0, 0, -0.58);
    for (const sx of [-0.52, 0.52]) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), this.steelMat);
      vent.position.set(sx, 0.34, -2.56);
      c.add(vent);
      const flame = new THREE.Mesh(flameGeo, this.flameMat);
      flame.position.set(sx, 0.34, -2.64);
      c.add(flame);
      this.flameCones.push(flame);
    }
  }

  _createCyberWheel(isLeft = true) {
    const a = this.assets;
    const grp = new THREE.Group();

    const carcass = new THREE.Mesh(a.tireCarcassGeo, this.tireMat);
    carcass.castShadow = true;
    carcass.receiveShadow = true;
    grp.add(carcass);

    // 16 Real 3D Radial Off-Road Shoulder Tread Lugs
    const lugGeo = new THREE.BoxGeometry(0.11, 0.07, 0.12);
    const R = 0.56;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const cy = Math.cos(ang) * R;
      const cz = Math.sin(ang) * R;
      for (const side of [-1, 1]) {
        const lug = new THREE.Mesh(lugGeo, this.rubberMat);
        lug.position.set(side * 0.15, cy, cz);
        lug.rotation.x = ang;
        grp.add(lug);
      }
    }

    // Matte-Obsidian Geometric Cybertruck 7-Spoke Aero Wheel with Silver Center Cap & Crisp Edge Lines!
    const sideSign = isLeft ? 1 : -1;
    const discGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.34, 7);
    discGeo.rotateZ(Math.PI / 2);
    grp.add(new THREE.Mesh(discGeo, this.matteObsidianMat));

    const spokeGeo = new THREE.BoxGeometry(0.055, 0.33, 0.095);
    for (let s = 0; s < 7; s++) {
      const sa = (s / 7) * Math.PI * 2;
      const spoke = new THREE.Mesh(spokeGeo, this.steelMat);
      spoke.position.set(sideSign * 0.16, Math.cos(sa) * 0.18, Math.sin(sa) * 0.18);
      spoke.rotation.x = sa;
      grp.add(spoke);
    }

    const hubGeo = new THREE.CylinderGeometry(0.115, 0.13, 0.075, 7);
    hubGeo.rotateZ(Math.PI / 2);
    const hubCap = new THREE.Mesh(hubGeo, this.chromeMat);
    hubCap.position.x = sideSign * 0.185;
    grp.add(hubCap);

    return grp;
  }

  _buildWheelsAndSuspension() {
    const a = this.assets;
    const truckMounts = [
      { x: 1.15, y: 0.26, z: 1.58, front: true, left: true },
      { x: -1.15, y: 0.26, z: 1.58, front: true, left: false },
      { x: 1.16, y: 0.26, z: -1.52, front: false, left: true },
      { x: -1.16, y: 0.26, z: -1.52, front: false, left: false }
    ];

    for (let i = 0; i < 4; i++) {
      const m = truckMounts[i];
      const sideSign = m.left ? 1 : -1;

      const steerPivot = new THREE.Group();
      steerPivot.position.set(m.x, m.y - 0.50, m.z);
      this.group.add(steerPivot);

      const spinGroup = this._createCyberWheel(m.left);
      steerPivot.add(spinGroup);

      const armPivotLocal = m.front
        ? new THREE.Vector3(sideSign * 0.42, 0.16, m.z)
        : new THREE.Vector3(sideSign * 0.62, 0.18, -0.34);

      const armGeo = new THREE.BoxGeometry(0.11, 0.10, 1.0);
      armGeo.translate(0, 0, 0.5);
      const armMesh = new THREE.Mesh(armGeo, this.steelMat);
      armMesh.position.copy(armPivotLocal);
      this.group.add(armMesh);

      const shockTopLocal = new THREE.Vector3(sideSign * 0.72, 0.88, m.z);
      const shockGroup = new THREE.Group();
      shockGroup.position.copy(shockTopLocal);
      shockGroup.add(new THREE.Mesh(a.coilSpringGeo, this.shockMat));

      const rodGeo = new THREE.CylinderGeometry(0.024, 0.024, 1.0, 8);
      rodGeo.rotateX(Math.PI / 2);
      rodGeo.translate(0, 0, 0.5);
      shockGroup.add(new THREE.Mesh(rodGeo, this.chromeMat));
      this.group.add(shockGroup);

      this.wheelNodes.push({
        mount: m,
        steerPivot,
        spinGroup,
        armMesh,
        armPivotLocal,
        shockGroup,
        shockTopLocal,
        sideSign
      });
    }

    const axleGeo = new THREE.CylinderGeometry(0.072, 0.072, 1.0, 10);
    axleGeo.rotateX(Math.PI / 2);
    axleGeo.translate(0, 0, 0.5);
    this.rearAxleMesh = new THREE.Mesh(axleGeo, this.steelMat);
    this.group.add(this.rearAxleMesh);

    this.rearDiffMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.20, 1), this.chromeMat);
    this.group.add(this.rearDiffMesh);

    const dsGeo = new THREE.CylinderGeometry(0.042, 0.042, 1.0, 8);
    dsGeo.rotateX(Math.PI / 2);
    dsGeo.translate(0, 0, 0.5);
    this.driveshaftMesh = new THREE.Mesh(dsGeo, this.chromeMat);
    this.group.add(this.driveshaftMesh);
  }

  sync(time) {
    const p = this.physics;
    if (this.brakeLightMat) {
      this.brakeLightMat.color.setHex(p.braking ? 0xff6242 : 0xe82b18);
    }

    if (this.flameMat) {
      if (p.boosting) {
        const flick = 0.72 + Math.sin(time * 75) * 0.24;
        this.flameMat.uniforms.uOpacity.value = 0.72 * flick;
        for (const fc of this.flameCones) {
          fc.scale.set(0.9 + Math.random() * 0.2, 0.9 + Math.random() * 0.2, 0.75 + Math.random() * 0.65);
        }
      } else {
        this.flameMat.uniforms.uOpacity.value = 0.0;
      }
    }

    const dir = new THREE.Vector3();
    let rlHubY = -0.25;
    let rrHubY = -0.25;

    for (let i = 0; i < 4; i++) {
      const w = p.wheels[i];
      const node = this.wheelNodes[i];
      const m = node.mount;

      const hubY = m.y - (p.truckRestLength - w.truckCompression);
      if (i === 2) rlHubY = hubY;
      if (i === 3) rrHubY = hubY;

      node.steerPivot.position.set(m.x, hubY, m.z);
      node.steerPivot.rotation.y = m.front ? p.truckSteerAngle : 0;
      node.spinGroup.rotation.x = w.spinAngle;

      dir.set(
        (m.x - node.sideSign * 0.24) - node.armPivotLocal.x,
        hubY - node.armPivotLocal.y,
        m.z - node.armPivotLocal.z
      );
      const armDist = dir.length();
      if (armDist > 0.05) {
        dir.divideScalar(armDist);
        node.armMesh.quaternion.setFromUnitVectors(_zAxis, dir);
        node.armMesh.scale.set(1, 1, armDist);
      }

      dir.set(
        (m.x - node.sideSign * 0.28) - node.shockTopLocal.x,
        (hubY + 0.06) - node.shockTopLocal.y,
        m.z - node.shockTopLocal.z
      );
      const shockDist = dir.length();
      if (shockDist > 0.05) {
        dir.divideScalar(shockDist);
        node.shockGroup.quaternion.setFromUnitVectors(_zAxis, dir);
        node.shockGroup.scale.set(1, 1, shockDist);
      }
    }

    const rlX = 1.16 - 0.24;
    const rrX = -1.16 + 0.24;
    const rearZ = -1.52;
    this.rearAxleMesh.position.set(rlX, rlHubY, rearZ);
    dir.set(rrX - rlX, rrHubY - rlHubY, 0);
    const axleLen = dir.length();
    if (axleLen > 0.1) {
      dir.divideScalar(axleLen);
      this.rearAxleMesh.quaternion.setFromUnitVectors(_zAxis, dir);
      this.rearAxleMesh.scale.set(1, 1, axleLen);
    }

    const diffY = (rlHubY + rrHubY) * 0.5;
    this.rearDiffMesh.position.set(0, diffY, rearZ);

    const dsOrigin = new THREE.Vector3(0, 0.24, -0.18);
    this.driveshaftMesh.position.copy(dsOrigin);
    dir.set(0, diffY - dsOrigin.y, rearZ - dsOrigin.z);
    const dsLen = dir.length();
    if (dsLen > 0.1) {
      dir.divideScalar(dsLen);
      this.driveshaftMesh.quaternion.setFromUnitVectors(_zAxis, dir);
      this.driveshaftMesh.scale.set(1, 1, dsLen);
    }
  }
}
