import * as THREE from 'three';
import { PALETTE } from './palette.js';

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

function makeCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Seamless wind-rippled desert sand & micro-gravel PBR detail maps.
 */
export function createSandTextures() {
  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');
  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rand = mulberry32(48011);

  const tau = Math.PI * 2;
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const w1 = Math.sin((u * 7 + v * 2 + Math.sin(v * tau * 2) * 0.14) * tau);
      const w2 = Math.sin((u * 15 - v * 3 + Math.cos(u * tau * 3) * 0.08) * tau) * 0.42;
      const macro = Math.sin((u * 2 + v * 2) * tau) * 0.22;
      const grain = (rand() - 0.5) * 0.5;
      const pebble = rand() > 0.982 ? -0.4 : 0;

      const h = Math.max(0, Math.min(1, 0.52 + w1 * 0.19 + w2 * 0.11 + macro * 0.08 + grain * 0.24 + pebble));
      const lum = Math.round(206 + h * 46);
      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.min(255, lum + 5);
      cImg.data[idx + 1] = Math.min(255, lum);
      cImg.data[idx + 2] = Math.max(0, lum - 7);
      cImg.data[idx + 3] = 255;

      const bVal = Math.round(h * 255);
      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;
    }
  }
  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(72, 72);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(72, 72);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Stratified desert sandstone for mesas & canyon boulders strictly within our 5-color palette.
 */
export function createSandstoneTextures() {
  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');
  const rand = mulberry32(48029);

  let y = 0;
  while (y < size) {
    const h = 3 + Math.floor(rand() * 7);
    const base=167+Math.round(rand()*25);
    cCtx.fillStyle='rgb('+base+','+(base-27)+','+(base-52)+')';
    cCtx.fillRect(0, y, size, h);

    cCtx.fillStyle = 'rgba(39, 31, 21, 0.14)';
    cCtx.fillRect(0, y, size, 1 + Math.floor(rand() * 2));

    const bShade = 127 + Math.floor(rand() * 30);
    bCtx.fillStyle = `rgb(${bShade},${bShade},${bShade})`;
    bCtx.fillRect(0, y, size, h);
    bCtx.fillStyle = 'rgb(96,96,96)';
    bCtx.fillRect(0, y, size, 2);
    for(let i=0;i<256;i+=7+Math.floor(rand()*12)){
      cCtx.fillStyle='rgba(42,30,23,.18)';cCtx.fillRect(i,y,1,h);
      bCtx.fillStyle='rgb(82,82,82)';bCtx.fillRect(i,y,1,h);
    }
    y += h;
  }

  for (let i = 0; i < 2600; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const r = 1 + rand() * 3.5;
    cCtx.fillStyle = rand() > 0.5 ? 'rgba(211, 196, 182, 0.16)' : 'rgba(19, 23, 30, 0.16)';
    cCtx.fillRect(px, py, r * 2, r);
    const bv = rand() > 0.5 ? 215 : 48;
    bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.35)`;
    bCtx.fillRect(px, py, r * 2, r);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

/**
 * Heavy knobby Baja off-road tire tread with sand dust packed into grooves.
 */
export function createTireTextures() {
  const size = 256;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');

  // Dusty rubber grooves
  cCtx.fillStyle = '#4B3E33';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#1E1E1E';
  bCtx.fillRect(0, 0, size, size);

  const rows = 18;
  const rowH = size / rows;
  for (let i = 0; i < rows; i++) {
    const y = i * rowH;
    cCtx.fillStyle = PALETTE.OBSIDIAN;
    bCtx.fillStyle = '#F0F0F0';

    // Aggressive chevron shoulder blocks
    cCtx.fillRect(4, y + 2, 52, rowH - 4);
    cCtx.fillRect(size - 56, y + 2, 52, rowH - 4);
    bCtx.fillRect(4, y + 2, 52, rowH - 4);
    bCtx.fillRect(size - 56, y + 2, 52, rowH - 4);

    // Staggered off-road center mud-terrain lugs
    const offset = (i % 2) * 16;
    cCtx.fillRect(68 + offset, y + 2, 48, rowH - 4);
    cCtx.fillRect(140 - offset, y + 2, 48, rowH - 4);
    bCtx.fillRect(68 + offset, y + 2, 48, rowH - 4);
    bCtx.fillRect(140 - offset, y + 2, 48, rowH - 4);

    // Sand silt settled in tread edges
    cCtx.fillStyle = 'rgba(201, 163, 129, 0.34)';
    cCtx.fillRect(0, y, size, 2);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 3);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 3);

  return { map, bumpMap };
}

/**
 * Brushed metal / weathered satin paint bump & roughness grain (eliminates plastic sheen).
 */
export function createBrushedMetalTexture() {
  const size = 128;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(48063);

  ctx.fillStyle = '#B0B0B0';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const y = rand() * size;
    const v = 125 + Math.floor(rand() * 90);
    ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
    ctx.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 360; i++) {
    const v = 90 + Math.floor(rand() * 130);
    ctx.fillStyle = `rgba(${v},${v},${v},0.18)`;
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Perforated desert radiator mesh grille texture.
 */
export function createGrilleTexture() {
  const size = 128;
  const canvas = makeCanvas(size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0D1015';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#333842';
  ctx.lineWidth = 2;
  const step = 12;
  for (let y = 0; y <= size; y += step) {
    for (let x = 0; x <= size; x += step) {
      const ox = (Math.floor(y / step) % 2) * (step * 0.5);
      ctx.strokeRect(x + ox - 4, y - 4, 8, 8);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Detailed Baja 1000 side-panel livery with weathered desert grime, panel seams, rivets & crisp race number.
 */
export function createLiveryTexture(numberText, bodyColor, stripeColor, textColor, teamName = 'BAJA 480') {
  const w = 512;
  const h = 256;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(numberText.charCodeAt(0) * 137 + 480);

  // Matte satin base coat
  ctx.fillStyle = bodyColor;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal brushed metallic sheen & fiberglass texture
  for (let i = 0; i < 650; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(19,23,30,0.04)';
    ctx.fillRect(rand() * w, rand() * h, 14 + rand() * 48, 1.5);
  }

  // Aggressive swept Baja racing stripes
  ctx.fillStyle = stripeColor;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.62);
  ctx.lineTo(w * 0.68, h * 0.34);
  ctx.lineTo(w, h * 0.34);
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(w * 0.72, h * 0.56);
  ctx.lineTo(0, h * 0.84);
  ctx.closePath();
  ctx.fill();

  // Secondary dark tactical slash stripe
  ctx.fillStyle = PALETTE.OBSIDIAN;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.55);
  ctx.lineTo(w * 0.64, h * 0.28);
  ctx.lineTo(w * 0.67, h * 0.33);
  ctx.lineTo(0, h * 0.61);
  ctx.closePath();
  ctx.fill();

  // Panel door seam lines & micro rivets
  ctx.strokeStyle = 'rgba(19, 23, 30, 0.38)';
  ctx.lineWidth = 2;
  ctx.strokeRect(w * 0.30, h * 0.08, w * 0.36, h * 0.82);

  // High-contrast Baja door number box
  ctx.fillStyle = PALETTE.OBSIDIAN;
  ctx.fillRect(w * 0.35, h * 0.19, w * 0.26, h * 0.44);
  ctx.strokeStyle = PALETTE.HIGHLIGHT;
  ctx.lineWidth = 3;
  ctx.strokeRect(w * 0.35, h * 0.19, w * 0.26, h * 0.44);

  ctx.fillStyle = PALETTE.HIGHLIGHT;
  ctx.font = '900 72px Bahnschrift, Impact, Arial Narrow, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(numberText, w * 0.48, h * 0.42);

  // Crisp small desert team stencil on rear quarter
  ctx.fillStyle = textColor;
  ctx.font = '700 20px Cascadia Mono, Consolas, monospace';
  ctx.fillText(teamName, w * 0.80, h * 0.46);

  // Realistic desert sand/silt splash gradient along lower rocker panel
  const grime = ctx.createLinearGradient(0, h * 0.64, 0, h);
  grime.addColorStop(0, 'rgba(201, 163, 129, 0)');
  grime.addColorStop(0.55, 'rgba(178, 139, 110, 0.45)');
  grime.addColorStop(1, 'rgba(166, 121, 92, 0.82)');
  ctx.fillStyle = grime;
  ctx.fillRect(0, h * 0.64, w, h * 0.36);

  // Fine sand-blast splatter dots along bottom half
  for (let i = 0; i < 620; i++) {
    const px = rand() * w;
    const py = h * (0.48 + rand() * 0.52);
    const sz = 1 + rand() * 3.2;
    ctx.fillStyle = rand() > 0.35 ? 'rgba(201, 163, 129, 0.28)' : 'rgba(166, 121, 92, 0.34)';
    ctx.fillRect(px, py, sz * 1.6, sz);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Crisp rear tailgate plate canvas texture (shows race number + BAJA 1000 mark).
 */
export function createPlateTexture(numberText, accentColor) {
  const w = 256;
  const h = 96;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = PALETTE.OBSIDIAN;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, w, 10);
  ctx.fillRect(0, h - 10, w, 10);
  ctx.strokeStyle = PALETTE.HIGHLIGHT;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = PALETTE.HIGHLIGHT;
  ctx.font = '900 54px Bahnschrift, Impact, Arial Narrow, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`#${numberText}`, w * 0.5, h * 0.53);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * High-detail sci-fi armored star-cruiser hull plating, panel seams, greeble ribs & pinpoint deck lights.
 * Eliminates smooth flat gray slabs on both player hover-cruiser and colossal sky fleet ships.
 */
export function createCruiserArmorTexture() {
  const size = 512;
  const colorCanvas = makeCanvas(size);
  const bumpCanvas = makeCanvas(size);
  const emissiveCanvas = makeCanvas(size);
  const cCtx = colorCanvas.getContext('2d');
  const bCtx = bumpCanvas.getContext('2d');
  const eCtx = emissiveCanvas.getContext('2d');
  const rand = mulberry32(48881);

  // Dark gunmetal steel base
  cCtx.fillStyle = '#252B34';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, size, size);

  // Layered stepped armor plates with varied metallic values
  for (let i = 0; i < 110; i++) {
    const px = Math.floor(rand() * 32) * 16;
    const py = Math.floor(rand() * 32) * 16;
    const pw = (1 + Math.floor(rand() * 5)) * 16;
    const ph = (1 + Math.floor(rand() * 3)) * 16;
    const shade = 28 + Math.floor(rand() * 32);
    cCtx.fillStyle = `rgb(${shade}, ${shade + 5}, ${shade + 12})`;
    cCtx.fillRect(px, py, pw, ph);
    cCtx.strokeStyle = 'rgba(10, 13, 18, 0.82)';
    cCtx.lineWidth = 2;
    cCtx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);

    // Subtle sunlit top-edge highlight bevel
    cCtx.fillStyle = 'rgba(211, 196, 182, 0.10)';
    cCtx.fillRect(px + 2, py + 2, pw - 4, 2);

    const bVal = 90 + Math.floor(rand() * 120);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(px + 2, py + 2, pw - 4, ph - 4);
    bCtx.strokeStyle = '#181818';
    bCtx.lineWidth = 2;
    bCtx.strokeRect(px + 1, py + 1, pw - 2, ph - 2);
  }

  // Fine hull deck-corridor micro-windows & warm tactical pinpoint lights
  for (let row = 0; row < 28; row++) {
    if (rand() > 0.55) continue;
    const y = 8 + row * 18;
    const xStart = Math.floor(rand() * 240);
    const segs = 4 + Math.floor(rand() * 16);
    for (let s = 0; s < segs; s++) {
      if (rand() > 0.62) continue;
      const lx = (xStart + s * 11) % (size - 8);
      eCtx.fillStyle = rand() > 0.25 ? '#DCEEF4' : '#F2DEC8';
      eCtx.fillRect(lx, y, 5, 2);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.repeat.set(2, 2);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;

  return { map, bumpMap, emissiveMap };
}

/**
 * Architectural PBR Curtain-Wall Glass & Warm Limestone Coastal Skyscraper Facade Textures.
 * Zero cheap neon — crisp mullions, subtle sky-reflective panes & warm architectural depth.
 */
export function createCityFacadeTextures() {
  const makeFacade = (mode) => {
    const w = 256;
    const h = 512;
    const cCanvas = makeCanvas(w, h);
    const bCanvas = makeCanvas(w, h);
    const eCanvas = makeCanvas(w, h);
    // Pack both physical maps into one linear texture (G roughness, B metalness).
    const surface = makeCanvas(w,h);
    const sCtx = surface.getContext('2d');
    sCtx.fillStyle = mode === 'glass' ? '#ff9941' : '#ffd50c';
    sCtx.fillRect(0,0,w,h);
    const cCtx = cCanvas.getContext('2d');
    const bCtx = bCanvas.getContext('2d');
    const eCtx = eCanvas.getContext('2d');
    const rand = mulberry32(mode === 'glass' ? 48701 : 48709);

    // Base structural facade tone
    cCtx.fillStyle = mode === 'glass' ? '#14212B' : '#BEB1A1';
    cCtx.fillRect(0, 0, w, h);
    bCtx.fillStyle = '#909090';
    bCtx.fillRect(0, 0, w, h);
    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, w, h);

    const floors = 32;
    const cols = 12;
    const floorH = h / floors;
    const colW = w / cols;

    for (let r = 0; r < floors; r++) {
      const y = r * floorH;
      const isMechFloor = (r === 10 || r === 22);

      // Horizontal floor slab / concrete spandrel band
      cCtx.fillStyle = mode === 'glass' ? '#273842' : '#B3A89C';
      cCtx.fillRect(0, y, w, isMechFloor ? floorH * 0.65 : floorH * 0.28);
      bCtx.fillStyle = '#EAEAEA';
      bCtx.fillRect(0, y, w, isMechFloor ? floorH * 0.65 : floorH * 0.28);

      if (isMechFloor) continue;

      for (let c = 0; c < cols; c++) {
        const x = c * colW;
        const padX = mode === 'glass' ? 1.5 : 2.5;
        const winX = x + padX;
        const winY = y + floorH * 0.30;
        const winW = colW - padX * 2;
        const winH = floorH * 0.64;

        const shade = rand();
        if (mode === 'glass') {
          const rCol = Math.floor(38 + shade * 32);
          const gCol = Math.floor(54 + shade * 38);
          const bCol = Math.floor(68 + shade * 42);
          cCtx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
        } else {
          const v = Math.floor(26 + shade * 24);
          cCtx.fillStyle = `rgb(${v},${v + 8},${v + 16})`;
        }
        cCtx.fillRect(winX, winY, winW, winH);
        cCtx.fillStyle='rgba(4,14,22,.51)';
        cCtx.fillRect(winX,winY,winW,1.5);
        cCtx.fillRect(winX,winY,1.3,winH);
        if(shade>.69){
          cCtx.fillStyle='rgba(185,176,143,.3)';
          cCtx.fillRect(winX,winY+1.5,winW,winH*(shade-.54));
        }
        cCtx.fillStyle='rgba(196,208,212,.38)';
        cCtx.fillRect(winX+1,winY+winH-1,winW-1,.75);
        sCtx.fillStyle = 'rgb(255,' + Math.round(23+shade*28) + ',' + Math.round(132+shade*65) + ')';
        sCtx.fillRect(winX,winY,winW,winH);

        // Recessed window depth in bump map
        bCtx.fillStyle = '#383838';
        bCtx.fillRect(winX, winY, winW, winH);

        // Subtle sunlit warm-ivory or soft ice-white interior offices (~18% of panes)
        if (rand() < 0.132) {
          eCtx.fillStyle = rand() > 0.35 ? '#E8C6A0' : '#A4BED9';
          eCtx.globalAlpha=.22+rand()*.76;
          eCtx.fillRect(winX+1,winY+1,winW-2,winH-2);
          eCtx.fillStyle='#000000';eCtx.globalAlpha=.61;
          eCtx.fillRect(winX+winW*.63,winY,.9,winH);
          eCtx.fillRect(winX,winY+winH*.7,winW,winH*.24);
        }
      }
    }

    // Crisp vertical architectural fins / mullions
    cCtx.fillStyle = mode === 'glass' ? '#566470' : '#BFA892';
    for (let c = 0; c < cols; c += 3) {
      cCtx.fillRect(c * colW, 0, 2.2, h);
      bCtx.fillStyle = '#FFFFFF';
      bCtx.fillRect(c * colW, 0, 2.2, h);
      sCtx.fillStyle='#ff956d';
      sCtx.fillRect(c*colW,0,2.2,h);
    }

    const map = new THREE.CanvasTexture(cCanvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;

    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

    const emissiveMap = new THREE.CanvasTexture(eCanvas);
    emissiveMap.wrapS = emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.colorSpace = THREE.SRGBColorSpace;

    const orm = new THREE.CanvasTexture(surface);
    orm.wrapS = orm.wrapT = THREE.RepeatWrapping;
    orm.anisotropy=2;
    return { map, bumpMap, emissiveMap, roughnessMap:orm, metalnessMap:orm };
  };

  return {
    glass: makeFacade('glass'),
    limestone: makeFacade('limestone')
  };
}

// One tileable texture shared by the ground, water and sky. R: fBm, G: grain,
// BA: a pair of independent, band-limited perturbations. No per-pixel noise loops.
export function makeWeatherNoise() {
  const n=256, rng=mulberry32(80480), bytes=new Uint8Array(n*n*4);
  function field(size) {
    const grid=Float32Array.from({length:size*size},rng);
    return (x,y)=>{
      const u=x*size/n, v=y*size/n, i=u|0, j=v|0, ii=(i+1)%size, jj=(j+1)%size;
      const a=(u-i)**2*(3-2*(u-i)), b=(v-j)**2*(3-2*(v-j));
      return (1-b)*((1-a)*grid[j*size+i]+a*grid[j*size+ii])+b*((1-a)*grid[jj*size+i]+a*grid[jj*size+ii]);
    };
  }
  const octaves=[4,8,16,32,64,128].map(field), f=field(32),g=field(40);
  for(let y=0,k=0;y<n;y++) for(let x=0;x<n;x++,k+=4){
    let sum=0;
    for(let i=0;i<octaves.length;i++) sum+=octaves[i](x,y)*[0.36,0.26,0.16,0.11,0.07,0.04][i];
    bytes[k]=Math.round(sum*255);
    bytes[k+1]=rng()*256;
    bytes[k+2]=255*f(x,y);
    bytes[k+3]=255*g(x,y);
  }
  const tex=new THREE.DataTexture(bytes,n,n);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.generateMipmaps=true;
  tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

// Seeded cutout atlases with open silhouettes, sunlit tips and dark inner twigs.
export function leafTexture(kind) {
  const c=makeCanvas(256), g=c.getContext('2d'), rng=mulberry32(5737+kind.length*91);
  function blade(x,y,X,Y,w,l) {
    const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)||1;
    const a=dy*w/len,b=-dx*w/len,m=(x+X)*0.5,n=(y+Y)*0.5;
    g.fillStyle='rgb('+l+','+l+','+Math.floor(l*0.90)+')';
    g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(m+a,n+b,X,Y);
    g.quadraticCurveTo(m-a,n-b,x,y);g.fill();
  }
  if(kind==='palm') {
    blade(128,256,128,0,6,185);
    for(let i=0;i<46;i++) for(const sign of [-1,1]){
      const y=242-i*5.1;
      const w=112*Math.sin(Math.PI*(y+10)/278)**0.72*(0.78+rng()*0.26);
        const endY=Math.max(0,y-14-rng()*37);
      blade(128,y,128+sign*w,endY,3.7+rng()*3.3,112+rng()*134);
      blade(128,y,128+sign*w*.68,endY+6,1.16,137+rng()*105);
    }
  } else if(kind==='grass') {
    for(let i=0;i<92;i++){
      const x=40+rng()*176;
      blade(x,256,x+(x-128)*rng()*0.45,12+rng()*159+Math.abs(x-128)*0.45,3+rng()*7,90+rng()*160);
    }
  } else if(kind==='pine') {
    blade(128,255,128,4,8,100);
    for(let j=0;j<23;j++) for(const s of [-1,1]){
      const y=7+j*9.6, span=(12+j*4.9)*(0.71+rng()*0.29);
      const drop=13+20*rng();
      blade(128,y,128+span*s,y+drop,4,102);
      for(let k=0;k<26;k++){
        const t=rng(),x=128+span*s*t,v=y+t*drop;
        blade(x,v,x+s*(4+13*rng()),v-21+32*rng(),3+rng()*6,100+rng()*148);
      }
    }
  } else {
    for(let j=0;j<80;j++){
      const a=rng()*Math.PI*2,r=Math.sqrt(rng())*98;
      const x=128+Math.sin(a)*r,y=128+Math.cos(a)*r*0.91;
      blade(128,212,x,y,5,95);
      for(let k=0;k<28;k++){
        const px=x+rng()*29-14, py=y+rng()*29-14;
        blade(px,py,px+rng()*32-16,py-6-rng()*17,6+rng()*10,108+rng()*116+(110-y)*0.23);
      }
    }
  }
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace;
  return tex;
}

// Periodic directional wave spectrum. Precompute slopes and crest compression
// at load time instead of evaluating dozens of trig functions per water pixel.
export function waveSpectrum() {
  const n=256, rng=mulberry32(17048), rgba=new Uint8Array(n*n*4);
  const cos=new Float32Array(n), sin=new Float32Array(n);
  const xSlope=new Float32Array(n*n), zSlope=new Float32Array(n*n);
  const peak=new Float32Array(n*n), breakUp=new Float32Array(n*n);
  for(let i=0;i<n;i++){
    cos[i]=Math.cos(2*Math.PI*i/n);sin[i]=Math.sin(2*Math.PI*i/n);
  }
  for(let wave=0;wave<44;wave++){
    const a=(rng()-.5)*1.77+.32, k=3*Math.pow(22,wave/44), p=~~(rng()*256);
    const u=Math.round(Math.cos(a)*k),v=Math.round(Math.sin(a)*k);
    const dx=u/k,dz=v/k, damp=1/(1+.035*k);
    for(let z=0,i=0;z<n;z++) for(let x=0;x<n;x++,i++){
      const f=(u*x+v*z+p)&255;
      const slope=cos[f]*damp*(1+.48*sin[f]);
      xSlope[i]+=dx*slope;
      zSlope[i]+=dz*slope;
      peak[i]+=sin[f]*damp;
      breakUp[i]+=sin[f]*(1-damp);
    }
  }
  const byte=x=>Math.min(255,Math.max(0,128+x));
  for(let i=0,j=0;i<n*n;i++,j+=4){
    rgba[j]=byte(xSlope[i]*18);
    rgba[j+1]=byte(zSlope[i]*24);
    rgba[j+2]=byte(peak[i]*18);
    rgba[j+3]=byte(breakUp[i]*27);
  }
  const tex=new THREE.DataTexture(rgba,n,n);
  tex.anisotropy=2;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.generateMipmaps=true;
  tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}
