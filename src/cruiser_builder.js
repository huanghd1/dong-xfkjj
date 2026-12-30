import * as THREE from 'three';

let _sharedCruiserMaster = null;

function makeCanvasTex(size, draw, isSRGB = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  if (isSRGB) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Builds the signature "Raincloud Mothership" smoked-obsidian translucent glass-armor star cruiser.
 * Features:
 * - Lofted faceted wedge exoskeleton in smoked semi-transparent clearcoat glass (MeshPhysicalMaterial)
 * - Crisp pale ice-glass EdgesGeometry bevel outlines
 * - Visible glowing internal structural ribs & hundreds of luminous deck/interior micro-lights through the smoked glass
 * - 8 stepped command bridge blocks, 220+ armor greebles & antennas (batched into InstancedMesh for 60fps!)
 * - Dual machined LatheGeometry circular anti-gravity engines with concentric glowing halos, 48 radial vanes & feathered beams
 */
export function createSmokedGlassCruiserPrototype() {
  if (_sharedCruiserMaster) return _sharedCruiserMaster;

  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  let seed = 7;
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Procedural graded armor plate bump map (512x512 lightweight for instant zero-hitch boot!)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext('2d');
  const gray = (k) => `rgb(${k | 0},${k | 0},${k | 0})`;

  function plate(x, y, w, h, d) {
    if (d && (d > 4 || R() < 0.78)) {
      const s = 0.3 + R() * 0.4;
      if (w > h) {
        plate(x, y, w * s, h, d - 1);
        plate(x + w * s, y, w * (1 - s), h, d - 1);
      } else {
        plate(x, y, w, h * s, d - 1);
        plate(x, y + h * s, w, h * (1 - s), d - 1);
      }
      return;
    }
    bCtx.fillStyle = gray(138 + R() * 36);
    bCtx.fillRect(x, y, w, h);
    bCtx.strokeStyle = '#2A2A2A';
    bCtx.lineWidth = 1.2;
    bCtx.strokeRect(x, y, w, h);
  }
  plate(0, 0, 512, 512, 8);
  // Oxide seams, milled plate edges and fasteners read at grazing angles.
  for(let i=0;i<440;i++){
    const x=R()*512,y=R()*512,w=3+R()*26;
    bCtx.fillStyle=gray(85+R()*34);bCtx.fillRect(x,y,w,1);
    bCtx.fillStyle=gray(202);bCtx.fillRect(x,y+1,w,.7);
    bCtx.fillStyle=gray(75);bCtx.fillRect(x+2,y+3,1.5,1.5);
  }
  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;

  // Signature Smoked-Obsidian Translucent Glass-Armor Physical Materials!
  const makeGlassArmor = (hex, extra = {}) =>
    new THREE.MeshPhysicalMaterial({
      color: hex,
      metalness: 0.68,
      roughness: 0.11,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.75,
      bumpMap: bump,
      bumpScale: 0.04,
      flatShading: true,
      ...extra
    });

  // Translucent smoked dark-slate crystal hull so internal luminous ribs & decks gleam right through!
  const hullMat = makeGlassArmor(0x1f2b36, {
    transparent: true,
    opacity: 0.81,
    depthWrite: true
  });
  // Slight wear variation keeps the smoked hull reflective without making
  // its armour, seals and narrow framing share the same specular response.
  hullMat.roughnessMap=bump;
  hullMat.roughness=.485;
  hullMat.clearcoat=.33;
  hullMat.clearcoatRoughness=.17;
  hullMat.bumpScale=.065;
  hullMat.envMapIntensity=1.36;
  bump.anisotropy=4;
  hullMat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float facet=texture2D(roughnessMap,vRoughnessMapUv).r;
      float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      vec3 mirror=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      vec3 finish=mix(vec3(.016,.028,.034),vec3(.113,.167,.228),smoothstep(-.34,.59,mirror.y));
      float grazing=pow(max(0.,dot(mirror,uAirLight)),84.);
      vec3 sunTint=mix(vec3(.98,.65,.37),vec3(.92,.96,1.),uLight.y);
      sunTint=mix(sunTint,vec3(.19,.38,.74),uLight.x);
      outgoingLight*=.73+.41*facet;
      outgoingLight+=sunTint*grazing*(.12+.51*facet)*(.44+rim);
      outgoingLight+=finish*(.19+.54*rim)*(.57+facet)*(1.-.83*uLight.x);
      #include <opaque_fragment>
    `);
  };
  const darkMat = makeGlassArmor(0x131a22, { roughness: 0.34, clearcoat:.22, opacity: 0.94 });
  const metalMat = makeGlassArmor(0x4a5864, { side: THREE.DoubleSide, roughness: 0.32, clearcoat:.28 });
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xa8cbe4,
    transparent: true,
    opacity: 0.235
  });

  const makeLit = (hex) =>
    new THREE.MeshBasicMaterial({
      color: hex,
      toneMapped: false,
      side: THREE.DoubleSide
    });
  const glowMat = makeLit(0xf2f8ff);
  const dimMat = makeLit(0x8fa6bd);
  const warmMat = makeLit(0xffdfb0);

  const ship = new THREE.Group();

  function addMesh(geo, mat, x = 0, y = 0, z = 0) {
    const o = new THREE.Mesh(geo, mat);
    o.position.set(x, y, z);
    ship.add(o);
    return o;
  }

  // Faceted multi-level loft builder with crisp glass bevel edge wireframes
  function loft(outline, levels, mat) {
    const P = [];
    const U = [];
    const rs = levels.map((l) => outline.map(([x, z]) => V(x * l[0] + (l[3] || 0), l[2], z * l[1])));

    const tri = (a, b, c) => {
      const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
      const flat = Math.abs(n.y) > 0.45;
      [a, b, c].forEach((v) => {
        P.push(v.x, v.y, v.z);
        U.push((flat ? v.x : v.x + v.z) / 34, (flat ? v.z : v.y * 1.5) / 34);
      });
    };

    for (let k = 0; k < rs.length - 1; k++) {
      rs[k].forEach((a, i) => {
        const j = (i + 1) % outline.length;
        const b = rs[k][j];
        const c = rs[k + 1][j];
        const d = rs[k + 1][i];
        tri(a, c, b);
        tri(a, d, c);
      });
    }

    [0, rs.length - 1].forEach((k) => {
      const r = rs[k];
      const m = r.reduce((s, v) => s.add(v), V(0, 0, 0)).divideScalar(r.length);
      r.forEach((a, i) => {
        const b = r[(i + 1) % r.length];
        if (k) tri(m, b, a);
        else tri(m, a, b);
      });
    });

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.computeVertexNormals();
    addMesh(g, mat);
    ship.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 20), edgeMat));
    return rs;
  }

  // Primary sleek tapered wedge cruiser outline (total length 103 units, width 46 units)
  const half = [[-56, 0], [-34, 8], [-6, 19], [5, 23], [19, 17], [47, 0]];
  const OUT = half.concat(half.slice(1, -1).reverse().map(([x, z]) => [x, -z]));
  const BY = -4.6;
  const EX = 17;

  const L = loft(
    OUT,
    [
      [0.6, 0.6, 5],
      [0.78, 0.76, 3.6],
      [1, 1, 1.1],
      [0.965, 0.95, 0.85],
      [0.965, 0.95, -0.55],
      [1, 1, -0.8],
      [1, 1, -1.5],
      [0.78, 0.85, BY]
    ],
    hullMat
  );

  // 8 Stepped Command Bridge & Superstructure Hex-Blocks + Ventral Command Keel
  const HEX = [[-1, 0], [-0.6, 1], [0.7, 1], [1, 0], [0.7, -1], [-0.6, -1]];
  const blocks = [
    [4, 5, 21, 0.8, 8.5],
    [7, 5.8, 14, 0.9, 6.2],
    [10, 6.7, 9, 1.2, 4.4],
    [12, 7.9, 4.5, 1.1, 3],
    [12.5, 9, 2.6, 0.7, 4.6],
    [-15, 5, 9, 0.6, 3.6],
    [-12, 5.6, 4, 0.7, 2],
    [28, 5, 4, 0.6, 3]
  ].map(([x, y, l, h, w]) => loft(HEX, [[l * 0.86, w * 0.8, y + h, x], [l, w, y, x]], hullMat));
  loft(HEX, [[8, 5, BY, 0], [5, 2, BY - 2.4, 0]], darkMat);

  // Batched InstancedMesh Details: Exterior Windows, Internal Glowing Ribs & Lights visible through smoked glass!
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
  const dummy = new THREE.Object3D();
  const bins = new Map();

  function put(mat, p, q, s, geo = boxGeo) {
    const key = geo.uuid + mat.uuid;
    if (!bins.has(key)) bins.set(key, [geo, mat, []]);
    bins.get(key)[2].push([p, q, s]);
  }

  function face(rs, k, i, u, v) {
    const j = (i + 1) % rs[k].length;
    const a = rs[k][i];
    const b = rs[k][j];
    const c = rs[k + 1][j];
    const d = rs[k + 1][i];
    const top = a.clone().lerp(b, u);
    const bot = d.clone().lerp(c, u);
    const x = b.clone().sub(a).normalize();
    const n = bot.clone().sub(top).cross(x).normalize();
    return [
      top.lerp(bot, v),
      new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, n, x.clone().cross(n))),
      n
    ];
  }

  function windows(rs, k, v, chance) {
    rs[k].forEach((a, i) => {
      const len = a.distanceTo(rs[k][(i + 1) % rs[k].length]);
      for (let d = 0.8; d < len - 0.8; ) {
        if (R() < chance) {
          const m = R() < 0.55 ? glowMat : R() < 0.8 ? dimMat : warmMat;
          for (let n = (2 + R() * 9) | 0; n > 0 && d < len - 0.8; n--, d += 0.42) {
            const [p, q, o] = face(rs, k, i, d / len, v);
            put(m, p.addScaledVector(o, 0.04), q, V(0.22, 0.06, 0.1));
          }
        }
        d += 0.7 + R() * 2.2;
      }
    });
  }

  windows(L, 3, 0.28, 0.78);
  windows(L, 3, 0.72, 0.58);
  windows(L, 1, 0.86, 0.38);
  windows(L, 5, 0.5, 0.42);
  windows(L, 6, 0.3, 0.22);
  blocks.forEach((b) => windows(b, 0, 0.5, 0.55));

  // Long luminous side corridor light bars
  for (let t = 0; t < 32; t++) {
    const [p, q, n] = face(L, 3, (R() * OUT.length) | 0, 0.1 + R() * 0.8, 0.5);
    put(glowMat, p.addScaledVector(n, 0.05), q, V(0.9 + R() * 1.6, 0.06, 0.16));
  }

  // Raised dark smoked-glass armor skin plates
  for (let t = 0; t < 200; t++) {
    const [p, q] = face(L, [0, 1, 1, 6, 6][(R() * 5) | 0], (R() * OUT.length) | 0, 0.1 + R() * 0.8, 0.12 + R() * 0.76);
    put(darkMat, p, q, V(0.35 + R() * 1.6, 0.06 + R() * 0.12, 0.22 + R() * 0.7));
  }

  function inside(x, z) {
    let c = false;
    for (let i = 0, j = OUT.length - 1; i < OUT.length; j = i++) {
      const [a, b] = OUT[i];
      const [d, e] = OUT[j];
      if (b > z !== e > z && x < ((d - a) * (z - b)) / (e - b) + a) c = !c;
    }
    return c;
  }

  // INTERNAL GLOWING SKELETON RIBS & INTERIOR LIGHTS (shining mysteriously through the smoked black glass!)
  const flatQ = new THREE.Quaternion();
  for (let x = -42; x <= 36; x += 6) {
    let w = 0;
    while (inside(x / 0.62, (w + 1) / 0.62)) w++;
    put(dimMat, V(x, -1.6, 0), flatQ, V(0.16, 0.12, w * 2));
    [-w, w].forEach((z) => put(dimMat, V(x, 0.2, z), flatQ, V(0.16, 3.6, 0.16)));
  }
  put(glowMat, V(-4, -1.4, 0), flatQ, V(70, 0.16, 0.34));

  for (let i = 0; i < 320; i++) {
    const x = -44 + R() * 80;
    const z = (R() - 0.5) * 26;
    if (inside(x / 0.62, z / 0.62)) {
      put(R() < 0.6 ? dimMat : R() < 0.6 ? glowMat : warmMat, V(x, -3 + R() * 5, z), flatQ, V(0.28 + R() * 0.85, 0.1, 0.14));
    }
  }

  // Dorsal & ventral mechanical equipment greebles & tall bridge masts
  for (let t = 0; t < 160; t++) {
    const top = t % 3 > 0;
    const sx = top ? 0.58 : 0.74;
    const sz = top ? 0.57 : 0.8;
    const x = -56 * sx + R() * 103 * sx;
    const z = (R() * 46 - 23) * sz;
    const y = top ? 5 : BY;
    if (!inside(x / sx, z / sz) || (!top && Math.hypot(Math.abs(x) - EX, z) < 8.6)) continue;
    for (let n = (1 + R() * 5) | 0; n > 0; n--) {
      const h = 0.08 + R() * R() * 0.7;
      const w = 0.2 + R() * 1.1;
      put(darkMat, V(x + (R() - 0.5) * 2, y + (top ? h / 2 : -h / 2), z + (R() - 0.5) * 1.4), flatQ, V(w, h, R() < 0.2 ? w : 0.15 + R() * 0.5), R() < 0.2 ? cylGeo : boxGeo);
    }
  }
  [[12, 11.5, 0, 4], [14, 10.6, 2, 2.5], [11, 10.6, -2, 3], [-15, 7, 0, 3], [28, 7, 0, 2.5], [-33, 6, 0, 2]].forEach(
    ([x, y, z, h]) => put(darkMat, V(x, y, z), flatQ, V(0.15, h, 0.15), cylGeo)
  );

  // Segmented deck rails, vents and paired scanner spars. Reuse the existing
  // instance bins for all six airborne ships and the controllable craft.
  for(const z of [-1,1]){
    for(let j=0;j<10;j++){
      const x=3+j*1.7;
      put(metalMat,V(x,5.35,z*9.2),flatQ,V(.115,.65,.105));
      put(darkMat,V(-10-j*.72,5.12,z*5.2),flatQ,V(.34,.18,2.2));
    }
    put(metalMat,V(10.65,5.69,z*9.2),flatQ,V(15.5,.10,.095));
    put(metalMat,V(9,10.12,z*2.4),flatQ,V(.2,4,.2),cylGeo);
    put(dimMat,V(9,11.76,z*2.4),flatQ,V(1.75,.22,.24));
  }
  for(let i=0;i<4;i++)put(metalMat,V(12,10.1+i*.73,0),flatQ,V(.29,.12,6-i*.78));
  // DUAL MACHINED CIRCULAR ANTI-GRAVITY ENGINES (flush with flat ventral deck!)
  const haloTex = makeCanvasTex(256, (g, s) => {
    const halfS = s * 0.5;
    const r = g.createRadialGradient(halfS, halfS, 0, halfS, halfS, halfS);
    [[0, '#31404f'], [0.35, '#7f98b0'], [0.55, '#dcebf8'], [0.8, '#ffffff'], [1, '#7890a8']].forEach(([stop, col]) =>
      r.addColorStop(stop, col)
    );
    g.fillStyle = r;
    g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(30,45,62,0.55)';
    for (let i = 30; i < halfS - 4; i += 10) {
      g.lineWidth = 1 + R() * 2;
      g.beginPath();
      g.arc(halfS, halfS, i, 0, Math.PI * 2);
      g.stroke();
    }
  });
  const engineFaceMat = new THREE.MeshBasicMaterial({ map: haloTex, toneMapped: false, side: THREE.DoubleSide });

  const makeLathe = (pts) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 48);
  const collarGeo = makeLathe([[7.6, 0], [7.35, -0.55], [6.9, -0.65], [6.75, -1.05], [6.1, -1.15], [5.85, -0.8], [5.65, -0.1]]);
  const hubGeo = makeLathe([[2.1, 0], [1.9, -0.45], [1.1, -0.55], [0.8, -0.85], [0, -0.85]]);

  const spriteTex = makeCanvasTex(128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(220,238,255,0.75)');
    r.addColorStop(0.5, 'rgba(205,228,250,0.28)');
    r.addColorStop(1, 'rgba(200,225,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });
  const haloSpriteMat = new THREE.SpriteMaterial({
    map: spriteTex,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    opacity: 0.5
  });

  // Soft Fresnel + cubic-length-faded volumetric engine beam!
  const beamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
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
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.75);
        float vertical = pow(vUv.y, 2.8) * smoothstep(1.0, 0.90, vUv.y);
        float a = edge * vertical * 0.24;
        if (a <= 0.003) discard;
        gl_FragColor = vec4(0.80, 0.90, 1.0, a);
      }
    `
  });

  [-EX, EX].forEach((x) => {
    addMesh(collarGeo, metalMat, x, BY, 0);
    addMesh(hubGeo, metalMat, x, BY - 0.12, 0);

    const disc = addMesh(new THREE.CircleGeometry(5.7, 48), engineFaceMat, x, BY - 0.1, 0);
    disc.rotation.x = Math.PI / 2;

    const ring = addMesh(new THREE.TorusGeometry(5.1, 0.22, 10, 48), glowMat, x, BY - 0.45, 0);
    ring.rotation.x = Math.PI / 2;

    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const q = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), -a);
      put(darkMat, V(x + c * 7.05, BY - 0.65, s * 7.05), q, V(0.55, 0.22, 0.45));
      if (i % 2) put(darkMat, V(x + c * 3.4, BY - 0.25, s * 3.4), q, V(2.5, 0.16, 0.12));
    }

    const sp = new THREE.Sprite(haloSpriteMat);
    sp.position.set(x, BY - 1.6, 0);
    sp.scale.set(20, 10, 1);
    ship.add(sp);

    addMesh(new THREE.CylinderGeometry(5.5, 9.2, 26, 32, 1, true), beamMat, x, BY - 13.5, 0);
  });

  // Finalize all batched InstancedMeshes (minimal draw calls!)
  bins.forEach(([g, m, list]) => {
    const inst = new THREE.InstancedMesh(g, m, list.length);
    list.forEach(([p, q, s], idx) => {
      dummy.position.copy(p);
      dummy.quaternion.copy(q);
      dummy.scale.copy(s);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
    });
    inst.instanceMatrix.needsUpdate = true;
    ship.add(inst);
  });

  // Rotate +X prow -> +Z forward convention slightly bank-tilted for cinematic drama
  ship.rotation.z = -0.06;

  _sharedCruiserMaster = ship;
  return _sharedCruiserMaster;
}
