import * as THREE from 'three';
import { createSmokedGlassCruiserPrototype } from './cruiser_builder.js';
import { BajaTrophyTruckVisual } from './vehicle_truck.js';

function createSoftImpulseMat(colorHex = '#E4F4FA') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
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

/**
 * Dual-Mode Playable Vehicle Wrapper:
 * - Mode 1 (`hover` / `SKIM`): Driveable & Flyable Translucent Smoked-Glass "Raincloud Mothership" Cruiser!
 * - Mode 2 (`truck` / `CYBER`): Brushed Stainless-Steel Tesla Cybertruck Baja Off-Road Edition!
 */
export class BajaTruckMesh {
  constructor(physics, liveryIndex = 0) {
    this.physics = physics;
    this.root = new THREE.Group();

    // 1. Playable Translucent Smoked-Obsidian Glass "Raincloud Mothership" Cruiser
    this.chassis = new THREE.Group();
    const cruiserClone = createSmokedGlassCruiserPrototype().clone();
    // Native prototype has long sharp prow at -X (x = -56) and stepped bridge at +X (x = +12.5).
    // Rotating Y by +PI/2 aligns -X prow straight along +Z forward and puts the glass bridge cleanly ahead of chase cam!
    cruiserClone.rotation.set(0, Math.PI / 2, 0);
    cruiserClone.scale.setScalar(0.074); // ~7.6m sleek playable smoked-glass stealth cruiser
    cruiserClone.position.set(0, 0.56, 0.15);
    this.chassis.add(cruiserClone);

    // Subtle dynamic rear afterburner impulse plumes & crimson braking indicator bar at stern
    this.flameMat = createSoftImpulseMat('#DCEFF8');
    this.flameCones = [];
    const flameGeo = new THREE.ConeGeometry(0.22, 2.2, 12, 1, true);
    flameGeo.rotateX(-Math.PI / 2);
    flameGeo.translate(0, 0, -1.1);

    for (const sx of [-0.62, 0, 0.62]) {
      const cone = new THREE.Mesh(flameGeo, this.flameMat);
      cone.position.set(sx, 0.48, -2.51);
      this.chassis.add(cone);
      this.flameCones.push(cone);
    }

    this.brakeLightMat = new THREE.MeshBasicMaterial({
      color: '#F24830',
      transparent: true,
      opacity: 0.25,
      toneMapped: false
    });
    const sternBar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.039, 0.06), this.brakeLightMat);
    sternBar.position.set(0, 0.55, -2.52);
    this.chassis.add(sternBar);

    this.root.add(this.chassis);

    // 2. Pre-mounted Brushed Stainless-Steel Cybertruck Baja for instant 0ms V-key / HUD switching!
    this.truckVisual = new BajaTrophyTruckVisual(physics, liveryIndex);
    this.truckVisual.group.visible = physics.vehicleMode === 'truck';
    this.chassis.visible = physics.vehicleMode !== 'truck';
    this.root.add(this.truckVisual.group);
  }

  sync(time) {
    const p = this.physics;
    this.root.position.copy(p.position);
    this.root.quaternion.copy(p.quaternion);

    const isTruck = p.vehicleMode === 'truck';
    this.chassis.visible = !isTruck && !this.displayCraft?.loaded;
    if(this.displayCraft){
      const k=this.displayCraft.loaded?(p.deployed||0):0;
      this.displayCraft.visible=k>.005;
      this.truckVisual.group.scale.set(1-.69*k,1-.82*k,1-.4*k);
      this.truckVisual.group.visible=this.displayCraft.loaded?k<.995:isTruck;
    }else this.truckVisual.group.visible=isTruck;

    if (this.truckVisual.group.visible) {
      this.truckVisual.sync(time);
      return;
    }

    if(this.displayCraft)return;

    // Dynamic braking stern glow & rear afterburner plasma thrust response for the playable Raincloud Cruiser
    if (this.brakeLightMat) {
      this.brakeLightMat.opacity = p.braking ? 0.95 : 0.065;
    }

    const thrust = Math.max(0, p.controls.throttle) * (p.boosting ? 1.65 : 0.72) + (p.controls.ascend ? 0.35 : 0);
    if (this.flameMat) {
      this.flameMat.uniforms.uOpacity.value = thrust > 0.08 ? Math.min(0.82, 0.20 + thrust * 0.42) : 0.0;
    }
    for (let i = 0; i < this.flameCones.length; i++) {
      const fc = this.flameCones[i];
      const jitter = 0.88 + Math.sin(time * 65 + i * 2.1) * 0.14;
      const len = Math.max(0.05, thrust * 1.15 * jitter);
      fc.scale.set(0.85 + thrust * 0.2, 0.85 + thrust * 0.2, len);
    }
  }
}
