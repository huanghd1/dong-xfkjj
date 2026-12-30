import { bindDisplay, rotateLayout, touchDevice } from './device.js';
import * as THREE from 'three';
import { bindGraphics, hasGraphics, videoSize } from './look.js';
import { Airshow } from './airshow.js';
import { HEX } from './palette.js';
import { batchFleet, batchTruck } from './batches.js';
import { createDesertEnvMap, installAtmosphere } from './envmap.js';
import { DesertTrack } from './track.js';
import { DesertTerrain } from './terrain.js';
import { BajaVehiclePhysics, resolveCollisions } from './physics.js';
import { BajaTruckMesh } from './vehicle.js';
import { BajaAIDriver } from './ai.js';
import { DesertDustSystem,waterHeight } from './particles.js';
import {drivingView} from './driving-view.js';
import { BajaAudioEngine } from './audio.js';
import { RaceHUDAndInput } from './hud.js';

const FIXED_DT = 1 / 60;
const TOTAL_LAPS = 3;
const CAMERA_MODES = ['WIDE', 'LOW', 'HELI', 'PROW'];
const CAMERA_LABELS_ZH = { WIDE: '广角', LOW: '低空', HELI: '高空', PROW: '舱首' };

class BajaGame {
  constructor() {
    this.slowMobile = 0;
    this.limitMobile = false;
    this.lowMemory = touchDevice || new URLSearchParams(location.search).has('eco') || hasGraphics(['eco','smooth']);
    this.canvas = document.getElementById('game-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.lowMemory,
      powerPreference: 'default'
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.89;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.quality = document.getElementById('quality');
    this.scale = 1;
    this.warmup=true;
    this.slowWindows = 0;
    this.fastWindows = 0;
    this.frameCount = 0;
    this.frameSeconds = 0;
    this.hidden = false;
    this.lost = false;
    this.shadowTick = 0;
    this.nextPaint = 0;
    this.renderer.shadowMap.autoUpdate = false;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(HEX.SAND_BASE);
    this.scene.fog = new THREE.FogExp2(0xe3dacf, 0.00034);
    this.scene.environment = createDesertEnvMap(this.renderer);
    this.scene.environmentIntensity = 0.32;

    // Ultra-wide cinema lens with 8400m far view distance across open ocean & dual biomes
    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.3, 8400);
    this.camModeIdx = 0;
    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.camInitialized = false;
    this.camShake = 0;
    this.warpFovPunch = 0;

    // Unified World-Space Aim Camera (Left-Mouse Drag steers 3D flight in SKIM, horizontal only in CYBER!)
    this.camYaw = Math.PI;
    this.camPitch = 0;
    this.camSensX = 1.8;
    this.camSensY = 1.6;
    this.camInvertY = false;
    this.orbitZoom = 1.0;
    this.isOrbitDragging = false;
    this.orbitPointerId = null;
    this.orbitLastX = 0;
    this.orbitLastY = 0;
    this.hasUserAim = false;
    this.userAimTimer = 0;
    this._bindCameraOrbit();

    // Core 6900m island continent & ocean simulation systems
    this.track = new DesertTrack();
    this.terrain = new DesertTerrain(this.track, this.scene);
    this.dust = new DesertDustSystem(this.terrain);
    this.audio = new BajaAudioEngine();


    this.vehicles = [];
    this.truckMeshes = [];
    this.aiDrivers = [];
    const query=new URLSearchParams(location.search);
    this.showMode=!query.has('classic');
    this._createVehicles();
    this.soloRuts=[this.player];
    // Keep fixed-step physics independent of irregular display refresh intervals.
    this.pose=this.vehicles.map(()=>({last:new THREE.Vector3(),next:new THREE.Vector3(),
      previous:new THREE.Quaternion(),current:new THREE.Quaternion(),ready:false}));
    for (const m of this.truckMeshes) m.updateParts = batchTruck(m.truckVisual);
    this._setupLighting();
    this.updateFleet = batchFleet(this.scene,this.terrain,this.truckMeshes);
    installAtmosphere(this.scene);

    this.hud = new RaceHUDAndInput(this.track, {
      onFirstInteraction: () => this.audio.unlock(),
      onToggleVehicleMode: (targetMode) => this.toggleVehicleMode(targetMode),
      onWarpBlink: () => this.triggerWarpBlink(),
      onCycleCamera: () => this.cycleCamera(),
      onResetTruck: () => this.resetPlayerToTrack(),
      onToggleMute: () => this.audio.toggleMute(),
      onRestartRace: () => this.restartRace(),
      onSensitivityChange: (s) => {
        this.camSensX = s.x;
        this.camSensY = s.y;
        this.camInvertY = s.invertY;
      }
    });

    this.raceStarted = false;
    this.raceTime = 0;
    this.elapsedTime = 0;
    this.accumulator = 0;
    this.lastFrameTime = performance.now();
    this.hudTime = 1;
    this.currentFps = 0;
    this.wasOverWater = false;

    drivingView(this);
    this.zoomFocus=0;this.rearView=false;
    bindGraphics(this);
    this.restartRace(false);
    if(this.showMode){
      const trial=['city','dunes','harbor','fleet'].some(k=>query.has(k));
      const preview=!trial&&query.get('show')==='flight';
      const observe=!trial&&(preview||query.has('watch'));
      this.show=new Airshow(this,preview,observe);
      if(!trial&&!observe)this.launchMarina();
    }
    if(this.show){
      const back=document.getElementById('return-port');
      back.hidden=false;
      this.hud.callbacks.onPort=()=>{
        this.hud._closeSensPanel();
        this.show.watch(false);
        this.launchMarina();
        this.hud.showToast('已返回东岸港湾 · 车队仍在比赛',1.55);
      };
      back.addEventListener('click',this.hud.callbacks.onPort);
    }
    const swap=document.getElementById('swap-mode');
    swap.textContent=this.showMode?'进入经典三圈赛':'观看五车航展';
    swap.addEventListener('click',()=>{
      const query=new URLSearchParams(location.search);
      for(const k of ['classic','show','harbor','dunes','city','fleet','watch'])query.delete(k);
      query.set(this.showMode?'classic':'show','1');
      location.search=query;
    });
    const start=new URLSearchParams(location.search);
    if(start.has('fleet'))this.launchFleet();
    else if(start.has('harbor')) this.launchHarbor();
    else if(start.has('dunes')) this.launchDunes();
    else if(start.has('city')) this.launchCity();
    document.getElementById('fleet-trial').addEventListener('click',()=>{
      this.hud._closeSensPanel();this.show?.watch(false);this.launchFleet();
    });
    document.getElementById('city-trial').addEventListener('click',()=>{
      this.hud._closeSensPanel();
      this.show?.watch(false);
      this.launchCity();
    });
    document.getElementById('sand-trial').addEventListener('click',()=>{
      this.hud._closeSensPanel();
      this.show?.watch(false);
      this.launchDunes();
    });
    document.getElementById('sea-trial').addEventListener('click',()=>{
      this.hud._closeSensPanel();
      this.show?.watch(false);
      this.launchHarbor();
    });
    this._onResize();
    document.getElementById('fps-meter').textContent='测量中';
    bindDisplay(this);
    let resizeFrame = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => this._onResize());
    });

    document.addEventListener('visibilitychange', () => {
      this.hidden = document.hidden;
      this.lastFrameTime = performance.now();
      this.nextPaint = 0;
      this.accumulator = this.frameSeconds = this.frameCount = 0;
      this._clearPoses();
      if (this.hidden) this.audio.suspendForBackground();
      else this.audio.resumeFromBackground();
    });
    this.canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      this.lost = true;
      this.hud.showToast('显卡正在恢复，已暂停渲染', 5);
    });
    this.canvas.addEventListener('webglcontextrestored', () => {
      this.scene.environment?.dispose();
      this.scene.environment = createDesertEnvMap(this.renderer);
      this.islandSun.shadow.needsUpdate=true;
      this.scale = 0.72;
      this._onResize();
      this.lastFrameTime = performance.now();
      this.lost = false;
      this.hud.showToast('画面已恢复', 1.5);
    });

    window.__DY480 = {
      getState: () => ({
        airshow:this.show?.state(),
        fleet:this.terrain.skyCruisers.map(s=>({position:s.group.position.toArray(),
          along:s.travel,speed:s.speed,period:s.cycle})),
        marina:{speedboats:this.terrain.sprinters.length,launches:this.terrain.underway,buildings:this.terrain.shops?.length,
          boats:this.terrain.yachts.slice(0,this.terrain.underway).map(b=>b.position.toArray())},
        fps: Math.round(this.currentFps),
        calls: this.renderer.info.render.calls,
        triangles: this.renderer.info.render.triangles,
        pixels: [this.canvas.width,this.canvas.height],
        quality: this.quality.value,
        graphics: { ...this.settings },
        raceStarted: this.raceStarted,
        raceTime: Number(this.raceTime.toFixed(2)),
        vehicleMode: this.player.vehicleMode,
        cameraMode: CAMERA_MODES[this.camModeIdx],
        fov: Math.round(this.camera.fov),
        camYaw: Number(this.camYaw.toFixed(2)),
        camPitch: Number(this.camPitch.toFixed(2)),
        player: {
          speedKmh: this.player.speedKmh,
          altitude: Number(this.player.altitude.toFixed(1)),
          flightMode: this.player.flightMode,
          drifting: this.player.drifting,
          overWater: this.player.overWater,
          lap: this.player.lap,
          boost: Number(this.player.boostFuel.toFixed(2)),
          pos: [
            Number(this.player.position.x.toFixed(1)),
            Number(this.player.position.y.toFixed(1)),
            Number(this.player.position.z.toFixed(1))
          ]
        }
      }),
      toggleVehicleMode: (m) => this.toggleVehicleMode(m),
      warpBlink: () => this.triggerWarpBlink(),
      cycleCamera: () => this.cycleCamera(),
      resetPlayer: () => this.resetPlayerToTrack()
    };

    // A harbour start faces away from every AI truck. Queue the player's
    // hidden truck materials as well, before the first V press. Do not wait on
    // a blocking shader-status query when parallel compilation is available.
    const truck=this.truckMeshes[0].truckVisual.group;
    this.renderer.compileAsync(truck,this.camera,this.scene).catch(e=>console.warn('材质预热',e));
    requestAnimationFrame((t) => this._loop(t));
  }

  _setupLighting() {
    const hemi = new THREE.HemisphereLight(0x94bbdc, 0xd48a53, 0.55);
    this.hemi=hemi;
    this.scene.add(hemi);

    const isSmall = this.lowMemory || window.innerWidth < 768;
    // Static sunlight is rendered once on layer 1. Only the local map follows play.
    const key = new THREE.DirectionalLight(0xffd199,3.25);
    key.position.copy(this.terrain.sunDirection).multiplyScalar(3600);
    key.castShadow = true;
    const size = this.lowMemory ? 1024 : isSmall ? 1536 : 2560;
    key.shadow.mapSize.set(size,size);
    Object.assign(key.shadow.camera,{left:-2770,right:2770,top:915,bottom:-915,near:30,far:7000});
    key.shadow.camera.layers.set(1);
    key.shadow.bias=-.00018;
    key.shadow.normalBias=.43;
    key.shadow.radius=1.16;
    key.shadow.autoUpdate=false;
    key.shadow.needsUpdate=true;
    this.islandSun=key;
    this.scene.add(key,key.target);
    this.terrain.staticGroup.traverse(o=>{
      if(!o.isMesh || o.material.isShaderMaterial || o.material.isMeshBasicMaterial) return;
      o.layers.enable(1);
      o.receiveShadow=true;
      if(!o.material.transparent&&!o.userData.fineCover) o.castShadow=true;
      if(o.material.isMeshLambertMaterial||o.material.map===this.terrain.cityTex.glass.map||
          o.material.map===this.terrain.cityTex.limestone.map) o.layers.disable(2);
      else o.layers.enable(2);
    });
    for (const m of this.truckMeshes) m.root.traverse(o=>o.layers.enable(2));
    const sun = new THREE.DirectionalLight(0xffdbad, 1.35);
    sun.shadow.camera.layers.set(2);
    sun.castShadow = true;
    const mapSize = touchDevice ? 512 : isSmall ? 768 : 1536;
    sun.shadow.mapSize.set(mapSize, mapSize);
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 420;
    const extent = 74;
    sun.shadow.camera.left = -extent;
    sun.shadow.camera.right = extent;
    sun.shadow.camera.top = extent;
    sun.shadow.camera.bottom = -extent;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.05;
    this.sunLight = sun;
    this.scene.add(sun);
    this.scene.add(sun.target);

    const rim = new THREE.DirectionalLight('#9DBBCE', 0.24);
    rim.position.set(-90, 45, 110);
    this.rim=rim;
    this.scene.add(rim);
  }

  _createVehicles() {
    const aiProfiles = [
      { id: 'ai-14', pace: 0.94, lane: 7.0, phase: 0.4, mode: 'hover' },
      { id: 'ai-77', pace: 0.92, lane: -6.8, phase: 2.1, mode: 'truck' },
      { id: 'ai-92', pace: 0.88, lane: 1.8, phase: 4.3, mode: 'hover' }
    ];

    if(this.showMode){
      aiProfiles.push({id:'ai-31'}, {id:'ai-06'});
      for(const profile of aiProfiles)profile.mode='truck';
    }
    const playerPhys = new BajaVehiclePhysics({ id: 'player-480', isPlayer: true, vehicleMode: 'hover' });
    const playerMesh = new BajaTruckMesh(playerPhys, 0);
    this.scene.add(playerMesh.root);
    this.player = playerPhys;
    this.vehicles.push(playerPhys);
    this.truckMeshes.push(playerMesh);

    aiProfiles.forEach((prof, idx) => {
      const phys = new BajaVehiclePhysics({ id: prof.id, isPlayer: false, vehicleMode: prof.mode });
      const mesh = new BajaTruckMesh(phys, idx + 1);
      this.scene.add(mesh.root);
      this.vehicles.push(phys);
      this.truckMeshes.push(mesh);
      if(!this.showMode)this.aiDrivers.push(new BajaAIDriver(phys, this.track, prof));
    });
  }

  _getAimVector() {
    const cp = Math.cos(this.camPitch);
    return new THREE.Vector3(
      Math.sin(this.camYaw) * cp,
      Math.sin(this.camPitch),
      Math.cos(this.camYaw) * cp
    ).normalize();
  }

  triggerWarpBlink() {
    this.show?.watch(false);
    this.audio.unlock();
    const aimDir = this._getAimVector();
    if (this.hud.moveStick.amount > 0) {
      const yaw = this._stickHeading();
      aimDir.set(Math.sin(yaw),0,Math.cos(yaw));
    }
    const res = this.player.executeWarpBlink(this.terrain, this.terrain.field, aimDir);
    if (!res) {
      if (this.player.boostFuel < 0.32) {
        this.hud.showToast(touchDevice?'瞬移充能中 · 漂移可加快充能':'瞬移充能中 · 按回车漂移快速充能', 0.95);
      }else if(this.player.warpCooldown<=0){
        this.hud.showToast('前方没有安全落点，请转向或升高',1.05);
      }
      return;
    }

    if (!this.raceStarted) {
      this.raceStarted = true;
      document.getElementById('trials').hidden=true;
    }

    this._clearPoses();
    this.dust.emitWarpTunnel(res.startPos,res.endPos);
    this.audio.playWarpBlink();
    this.warpFovPunch = 24.0;
    this.camShake = Math.min(1.0, this.camShake + 0.52);
    this.hud.showToast(`向前瞬移 · +${res.dist}米`, 1.15);
  }

  toggleVehicleMode(forceMode) {
    this.show?.watch(false);
    this.harborView=false;
    const next = forceMode || (this.player.vehicleMode === 'hover' ? 'truck' : 'hover');
    if (this.player.vehicleMode === next) return;
    this.dust.vortices.reset();
    this._clearPoses();
    this.player.setVehicleMode(next, this.terrain);
    this.hud.setVehicleModeLabel(next);
    if (next === 'truck') {
      this.camPitch = THREE.MathUtils.clamp(this.camPitch, -0.35, 0.25);
    }
    this.camShake = Math.min(0.6, this.camShake + 0.22);
    this.dust.emitLandingBurst(this.player.position, 0.55, this.player.overWater);
    this.hud.showToast(next === 'truck' ? '已切换载具 · 银色赛博皮卡' : '已切换载具 · 黑透玻璃雨云主舰', 1.4);
  }

  restartRace(autoStart = false) {
    this.dust.reset();
    this._clearPoses();
    this.harborView=false;
    const slotOrder = [2, 0, 1, 3, 4, 5];
    let playerStartYaw = Math.PI;
    this.vehicles.forEach((v, idx) => {
      const grid = this.track.getStartGrid(slotOrder[idx]);
      if(this.showMode&&v===this.player){
        const s=this.track.getSampleAt(.994);
        Object.assign(grid,{x:s.x+s.rx*21,z:s.z+s.rz*21,t:.994,yaw:Math.atan2(s.tx,s.tz)});
      }
      if (v === this.player) playerStartYaw = grid.yaw;
      v.reset(grid.x, grid.z, grid.yaw, this.terrain, grid.t);
      v.lap = 1;
      v.nextCheckpoint = 1;
      v.raceProgress = -0.02 + idx * 0.001;
      v.finished = false;
      v.finishTime = 0;
      v.bestLap = Infinity;
      v.currentLapStart = 0;
      v.boostFuel = 1.0;v.warpCooldown=0;
    });

    this.camShake=this.warpFovPunch=0;
    for(const ai of this.aiDrivers)ai.stuckTimer=0;
    this.raceStarted = autoStart;
    document.getElementById('trials').hidden=autoStart;
    this.raceTime = 0;
    this.camYaw = playerStartYaw;
    this.camPitch = 0;
    this.orbitZoom = 1.0;
    this.hasUserAim = false;
    this.userAimTimer = 0;
    this.camInitialized = false;
    this.wasOverWater = false;
    this.hud.hideFinish();
    this.hud.setCameraLabel(CAMERA_LABELS_ZH[CAMERA_MODES[this.camModeIdx]]);
    this.hud.setVehicleModeLabel(this.player.vehicleMode);

    for (const m of this.truckMeshes) {
      m.sync(0);
    }
    this._updateCamera(1 / 60, true);
  }

  launchMarina(){
    const x=2450,z=166,yaw=-2.27;
    this.raceStarted=false;
    this.warpFovPunch=this.camShake=0;
    this._clearPoses();this.dust.reset();
    document.getElementById('trials').hidden=false;
    this.player.setVehicleMode('hover',this.terrain);
    this.hud.setVehicleModeLabel('hover');this.hud.setCameraLabel(CAMERA_LABELS_ZH.WIDE);
    this.hud.hasDriven=false;
    this.hud.elHint.classList.remove('is-faded');
    const p=this.player;
    p.reset(x,z,yaw,this.terrain,this.track.findNearestT(x,z));
    this.harborView=false;this.marinaView=true;
    this.camModeIdx=0;this.camYaw=yaw;this.camPitch=0;
    this.orbitZoom=1;this.hasUserAim=false;this.camInitialized=false;this.wasOverWater=true;
    this.hud.elHint.textContent='W 前进　·　拖动转向　·　E / Q 升降　·　F 观赛　·　H 回港';
    this._updateCamera(1/60,true);
  }

  launchFleet(){
    if(this.raceStarted)return;
    const x=2075,z=-816,yaw=-.98;
    this.dust.reset();this._clearPoses();
    this.player.setVehicleMode('hover',this.terrain);
    this.player.reset(x,z,yaw,this.terrain,this.track.findNearestT(x,z));
    this.player.position.y=263;
    this.player.altitude=263-this.terrain.sampleSurface(x,z).supportHeight;
    this.player.flightMode=true;this.player.overWater=false;
    this.harborView=false;this.marinaView=true;
    this.camModeIdx=0;this.camYaw=yaw;this.camPitch=.124;
    this.hasUserAim=false;this.orbitZoom=1;this.camInitialized=false;
    this.hud.setCameraLabel(CAMERA_LABELS_ZH.WIDE);this.hud.setVehicleModeLabel('hover');
    this.hud.elHint.textContent='东湾巨舰　·　W 伴飞　·　拖动转向　·　E / Q 升降　·　H 回港';
    this._updateCamera(1/60,true);
  }

  launchCity() {
    this.marinaView=false;
    if(this.raceStarted)return;
    this.dust.reset();
    this._clearPoses();
    this.harborView=this.hasUserAim=this.wasOverWater=false;
    this.camPitch=0;
    const x=2290,z=-162,yaw=-Math.PI/2;
    this.player.setVehicleMode('hover',this.terrain);
    this.hud.setVehicleModeLabel('hover');
    this.player.reset(x,z,yaw,this.terrain,this.track.findNearestT(x,z));
    this.player.position.y=56;
    this.player.altitude=56-this.terrain.sampleSurface(x,z).supportHeight;
    this.player.flightMode=true;
    this.player.overWater=false;
    this.camYaw=yaw;this.camModeIdx=0;this.orbitZoom=1;
    this.hud.setCameraLabel(CAMERA_LABELS_ZH.WIDE);
    this._updateCamera(1/60,true);
    this.camera.fov=68;this.camera.updateProjectionMatrix();
    this.hud.showToast('东岸港城 · W 穿行楼群，E 升高，Q 降低',2.7);
  }

  launchDunes() {
    this.marinaView=false;
    if(this.raceStarted)return;
    this.harborView=this.hasUserAim=this.wasOverWater=false;
    this.camPitch=0;
    const x=-632,z=-379,yaw=-1.32;
    this.dust.reset();
    this._clearPoses();
    this.player.reset(x,z,yaw,this.terrain,this.track.findNearestT(x,z));
    this.camYaw=yaw;
    this._updateCamera(1/60,true);
    this.hud.showToast('西部沙丘 · W 前进，长按 Caps Lock 超速',2.5);
  }

  launchHarbor() {
    this.marinaView=false;
    // Before the race only. R still returns to the nearest section of track.
    if(this.raceStarted) return;
    const x=2700, z=532, yaw=-2.53;
    this.dust.reset();
    this._clearPoses();
    this.player.reset(x,z,yaw,this.terrain,this.track.findNearestT(x,z));
    this.harborView=true;
    this.harborStart=this.elapsedTime;
    this.camYaw=yaw; this.camPitch=0;
    this.camInitialized=this.hasUserAim=false;
    this.camModeIdx=0;
    this.hud.setCameraLabel(CAMERA_LABELS_ZH.WIDE);
    this.wasOverWater=true;
    this._updateCamera(1/60,true);
    this.hud.showToast('东岸外海 · 操控接管镜头，重置返回赛道',2.1);
  }

  resetPlayerToTrack() {
    this.marinaView=false;
    this.show?.watch(false);
    this.warpFovPunch=0;
    this.dust.reset();
    this._clearPoses();
    this.harborView=false;
    this.camInitialized=false;
    const t = this.track.findNearestT(this.player.position.x, this.player.position.z);
    const s = this.track.getSampleAt(t);
    const yaw = Math.atan2(s.tx, s.tz);
    this.player.reset(s.x, s.z, yaw, this.terrain, t);
    this.camYaw = yaw;
    this.camPitch = 0;
    this.hasUserAim = false;
    this.camShake = 0.2;
    this.hud.showToast('已重置回主赛道', 1.1);
  }

  _bindCameraOrbit() {
    const cv = this.canvas;
    if (!cv) return;

    cv.addEventListener('pointerdown', (e) => {
      if (this.isOrbitDragging || (e.pointerType === 'mouse' && e.button !== 0)) return;
      this.audio?.unlock();
      this.harborView=false;
      this.isOrbitDragging = true;
      this.orbitPointerId = e.pointerId;
      this.orbitLastX = e.clientX;
      this.orbitLastY = e.clientY;
      this.hasUserAim = true;
      this.userAimTimer = 4.0;
      cv.classList.add('is-dragging');
      try { cv.setPointerCapture(e.pointerId); } catch {}
    });

    cv.addEventListener('pointermove', (e) => {
      if (!this.isOrbitDragging || e.pointerId !== this.orbitPointerId) return;
      let dx = e.clientX - this.orbitLastX;
      let dy = e.clientY - this.orbitLastY;
      if (this.rotated) [dx,dy] = [dy,-dx];
      this.orbitLastX = e.clientX;
      this.orbitLastY = e.clientY;

      // High-responsiveness camera aiming controlled live by 左右/上下灵敏度 sliders!
      const yawStep = 0.0086 * this.camSensX;
      const pitchStep = 0.0074 * this.camSensY * (this.camInvertY ? -1 : 1);
      this.camYaw -= dx * yawStep;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch - dy * pitchStep, -0.68, 0.92);
      this.hasUserAim = true;
      this.userAimTimer = 4.0;
    });

    const endDrag = (e) => {
      if (this.orbitPointerId !== null && e.pointerId !== undefined && e.pointerId !== this.orbitPointerId) return;
      this.isOrbitDragging = false;
      this.orbitPointerId = null;
      cv.classList.remove('is-dragging');
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('lostpointercapture', endDrag);
    window.addEventListener('blur',endDrag);
    document.addEventListener('visibilitychange', () => { if(document.hidden) endDrag({}); });

    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.harborView=false;
      this.orbitZoom = THREE.MathUtils.clamp(this.orbitZoom * Math.exp(e.deltaY * 0.0009), 0.52, 2.65);
    }, { passive: false });

    cv.addEventListener('dblclick', () => {
      if(this.show?.watching){this.camYaw=this.camPitch=0;this.orbitZoom=1;return;}
      const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(this.player.quaternion);
      this.camYaw = Math.atan2(fwd.x, fwd.z);
      this.camPitch = 0;
      this.orbitZoom = 1.0;
      this.hasUserAim = false;
      this.hud?.showToast('视角已回正', 0.9);
    });
  }

  cycleCamera() {
    if(this.show?.watching)return this.show.cycleCamera();
    this.harborView=false;
    this.camModeIdx = (this.camModeIdx + 1) % CAMERA_MODES.length;
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(this.player.quaternion);
    this.camYaw = Math.atan2(fwd.x, fwd.z);
    this.camPitch = 0;
    this.orbitZoom = 1.0;
    this.hasUserAim = false;
    const label = CAMERA_LABELS_ZH[CAMERA_MODES[this.camModeIdx]];
    this.hud.setCameraLabel(label);
    this.hud.showToast(`视角 · ${label}`, 1.0);
  }

  _onResize() {
    const rotated = rotateLayout();
    if (this.rotated !== undefined && rotated !== this.rotated) {
      this.hud._clearTouch();
      this.isOrbitDragging = false;
      this.orbitPointerId = null;
      this.canvas.classList.remove('is-dragging');
    }
    this.rotated = rotated;
    const w = Math.max(1,this.canvas.clientWidth), h = Math.max(1,this.canvas.clientHeight);
    const dpr=videoSize(this,w,h);
    if (this.canvas.width !== Math.floor(w*dpr) || this.canvas.height !== Math.floor(h*dpr))
      this.renderer.setDrawingBufferSize(w,h,dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.dust.mesh.material.uniforms.uPixels.value=this.canvas.height;
    this.dust.low=this.quality.value==='eco'||this.quality.value==='smooth'||this.scale<.84;
    this.shadowTick = 0;
  }

  _sampleFrame(seconds) {
    this.frameCount++;
    this.frameSeconds += seconds;
    if (this.frameSeconds < 1) return;
    // Discard the one-off shader compilation window, not any later slow frames.
    if(this.warmup){
      this.warmup=false;
      this.frameCount=this.frameSeconds=0;
      return;
    }
    this.currentFps = this.frameCount / this.frameSeconds;
    document.getElementById('fps-meter').textContent=Math.round(this.currentFps)+' 帧/秒';
    this.frameCount = this.frameSeconds = 0;
    if (!this.settings.adaptive) return;
    // If reducing fill rate cannot keep up, hold a steady cadence until
    // the user changes quality. Physics still advances at 60 Hz.
    if (touchDevice && !this.limitMobile && this.quality.value !== 'eco') {
      this.slowMobile = this.currentFps < 39 ? this.slowMobile + 1 : 0;
      if (this.slowMobile >= 4) {
        this.limitMobile = true;
        this.fastWindows = this.slowWindows = this.nextPaint = 0;
      }
    }
    const target = this.quality.value === 'eco' || this.limitMobile ? 30 : 60;
    this.slowWindows = this.currentFps < target*0.82 ? this.slowWindows+1 : 0;
    this.fastWindows = this.currentFps > target*0.95 ? this.fastWindows+1 : 0;
    // Hysteresis prevents oscillating framebuffer allocations.
    if (this.slowWindows>=2 && this.scale>0.58) {
      this.scale = Math.max(0.58,this.scale-0.14);
    } else if (this.fastWindows>=9 && this.scale<1) {
      this.scale = Math.min(1,this.scale+0.07);
    } else return;
    this.fastWindows = this.slowWindows = 0;
    this._onResize();
  }

  prepareFrame() {
    this.updateFleet(this.camera);
    this.terrain.refineSea(this.camera.position);
    this.terrain.prepareVisibility(this.camera,this.islandSun.shadow.needsUpdate,this.dust.low);
    for(let i=0;i<this.vehicles.length;i++) {
      const v=this.vehicles[i], heading=this.terrain.axes[i].set(0,0,1).applyQuaternion(v.quaternion);
      this.terrain.contacts[i].set(v.position.x,v.position.z,heading.x,heading.z);
      this.terrain.lift[i]=Math.max(0,v.position.y-this.terrain.getHeight(v.position.x,v.position.z));
    }
    const subject=this.show?.focus||this.player;
    this.terrain.subject.value=this.terrain.contacts[this.vehicles.indexOf(subject)];
    this.terrain.motion.value.set(subject.velocity.length(),subject.position.y);
    const eco = this.dust.low;
    this.renderer.shadowMap.needsUpdate = this.islandSun.shadow.needsUpdate ||
      this.shadowTick++ % (touchDevice && eco ? 3 : eco ? 2 : 1) === 0;
  }

  _stickHeading() {
    const stick=this.hud.moveStick;
    return this.camYaw - Math.atan2(stick.x,-stick.y);
  }

  _applyAim() {
    const ctrl = this.player.controls;
    if (Math.abs(ctrl.steer) > .05 && !this.isOrbitDragging) this.hasUserAim=false;
    ctrl.aimActive = ctrl.analog || this.hasUserAim;
    ctrl.aimYaw = ctrl.analog ? this._stickHeading() : this.camYaw;
    // Keep altitude independent of looking around while driving with a thumb.
    ctrl.aimPitch = ctrl.analog ? 0 : this.camPitch;
  }

  _stepPhysics(dt) {
    const playerInputActive = this.hud.applyPlayerControls(this.player);
    const look = this.hud.lookStick;
    if (look.amount > 0) {
      this.harborView = false;
      this.hasUserAim = true;
      const gain = (.42 + .58*look.amount) * dt;
      this.camYaw -= look.x * 1.52 * this.camSensX * gain;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch - look.y * .95 * this.camSensY *
        (this.camInvertY ? -1 : 1) * gain, -.83, .92);
    }
    // Hold the viewing axis stable while the ship turns under it.
    if (this.player.controls.analog) this.hasUserAim = true;
    if (this.show) return this.show.step(dt,playerInputActive);
    this._applyAim();

    if (!this.raceStarted && playerInputActive) {
      this.raceStarted = true;
      document.getElementById('trials').hidden=true;
      if(this.hud.toastTimer<=0)this.hud.showToast(touchDevice?'左杆移动 · 右杆环视':'W 前进 · Shift 瞬移 · C 切换视角',1.35);
    }

    if (this.raceStarted) {
      this.raceTime += dt;
    }

    for (const ai of this.aiDrivers) {
      if (this.raceStarted) {
        ai.update(dt, this.elapsedTime, this.vehicles, this.player.raceProgress, this.terrain);
      } else {
        ai.physics.controls.throttle = 0;
        ai.physics.controls.brake = 0;
        ai.physics.controls.steer = 0;
        ai.physics.controls.ascend = false;
        ai.physics.controls.descend = false;
        ai.physics.controls.handbrake = false;
        ai.physics.controls.boost = false;
      }
    }

    for (const v of this.vehicles) {
      v.step(dt, this.terrain, this.raceStarted);
    }

    resolveCollisions(this.vehicles, this.terrain.field);

    if (this.raceStarted && this.player.overWater && !this.wasOverWater) {
      const inOasis = this.terrain.getOasisInfo(this.player.position.x, this.player.position.z).weight > 0.2;
      this.hud.showToast(inOasis ? '进入沙漠绿洲水面掠飞' : '进入外围海域海面掠飞', 1.25);
    }
    this.wasOverWater = this.player.overWater;

    for (const v of this.vehicles) {
      this._updateRaceProgress(v);
      this.dust.emitForVehicle(v, dt);

      if (v.landingImpact > 0.14) {
        this.dust.emitLandingBurst(v.position, v.landingImpact, v.overWater);
        if (v.isPlayer) {
          this.audio.playLandingThud(v.landingImpact, v.overWater);
          this.camShake = Math.min(1.0, this.camShake + v.landingImpact * 0.5);
        }
        v.landingImpact = 0;
      }

      if (v.collisionImpact > 0.12) {
        if (v.isPlayer) {
          this.audio.playCollision(v.collisionImpact);
          this.camShake = Math.min(1.0, this.camShake + v.collisionImpact * 0.42);
        }
        v.collisionImpact = 0;
      }
    }
  }

  _updateRaceProgress(v) {
    const newT = this.track.findNearestT(v.position.x, v.position.z, v.trackT);
    v.trackT = newT;

    if(v.finished)return;
    const cp = this.track.checkpoints[v.nextCheckpoint];
    const dist = Math.hypot(v.position.x - cp.x, v.position.z - cp.z);
    if (this.raceStarted && dist < 115) {
      if (v.nextCheckpoint === 0) {
        const lapDur = this.raceTime - v.currentLapStart;
        if (lapDur > 15 && lapDur < v.bestLap) {
          v.bestLap = lapDur;
        }
        v.currentLapStart = this.raceTime;
        v.lap++;

        if (v.lap > TOTAL_LAPS && !v.finished) {
          v.finished = true;
          v.finishTime = this.raceTime;
          if (v.isPlayer) {
            this.audio.playCheckpoint(true);
            const rank = this._computePlayerRank();
            this.hud.showFinish(rank, v.finishTime, v.bestLap);
          }
        } else if (v.isPlayer) {
          this.audio.playCheckpoint(true);
          this.hud.showToast(v.lap === TOTAL_LAPS ? '最后一圈' : `第 ${v.lap} / ${TOTAL_LAPS} 圈`, 1.6);
        }
      } else if (v.isPlayer && v.nextCheckpoint % 3 === 0) {
        this.audio.playCheckpoint(false);
      }

      v.nextCheckpoint = (v.nextCheckpoint + 1) % this.track.checkpointCount;
    }

    // Bound ranking to the verified checkpoint interval. On a lap wrap,
    // the line may be awarded while the vehicle is still just before t=1.
    const count=this.track.checkpointCount;
    const index=(v.nextCheckpoint+count-1)%count;
    const left=index/count,right=(index+1)/count;
    let along=newT;
    if(index===0 && along>.85)along--;
    if(index===count-1 && along<.15)along++;
    v.raceProgress=v.finished?TOTAL_LAPS:v.lap-1+
      THREE.MathUtils.clamp(along,left-.012,right-.0121);
  }

  _computePlayerRank() {
    let rank = 1;
    for (const v of this.vehicles) {
      if (v === this.player || (this.player.finished&&!v.finished)) continue;
      if (v.finished && !this.player.finished) {
        rank++;
      } else if (v.finished && this.player.finished) {
        if (v.finishTime < this.player.finishTime) rank++;
      } else if (v.raceProgress > this.player.raceProgress) {
        rank++;
      }
    }
    return rank;
  }

  _updateCamera(dt, snap = false) {
    const rear=this.hud.keys.has('KeyB')||!!this.hud.touchState.rear;
    if(this.rearView!==rear){this.rearView=rear;this.camInitialized=false;}
    this.zoomFocus+=(Number(this.hud.keys.has('KeyZ')||!!this.hud.touchState.zoom)-this.zoomFocus)*(1-Math.exp(-dt*6.8));
    if(this.show?.watching)return this.show.camera(dt);
    const p = this.player;
    const mode = CAMERA_MODES[this.camModeIdx];

    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(p.quaternion);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(p.quaternion);
    const vehYaw = Math.atan2(fwd.x, fwd.z);
    const velSpd = Math.hypot(p.velocity.x, p.velocity.z);

    // When driving via keyboard A/D without dragging mouse, camera crisply follows vehicle heading!
    if (!this.isOrbitDragging && !this.hasUserAim && velSpd > 1.2) {
      const yawDiff = Math.atan2(Math.sin(vehYaw - this.camYaw), Math.cos(vehYaw - this.camYaw));
      this.camYaw += yawDiff * (1 - Math.exp(-dt * 8.6));
      this.camPitch *= Math.exp(-dt * 3.0);
    }

    const aimDir = this._getAimVector();
    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();
    let targetFov = 80;

    if(this.raceStarted)this.harborView=this.marinaView=false;
    if(this.marinaView&&(this.hasUserAim||this.camModeIdx!==0||p.vehicleMode!=='hover'))this.marinaView=false;
    if(this.marinaView){
      const angle=this.camYaw-(p.position.y>100 ? .12:.255);
      const rear=9.36*Math.max(1,1.24/this.camera.aspect)*this.orbitZoom;
      desiredPos.set(p.position.x-Math.sin(angle)*rear,p.position.y+2.86,p.position.z-Math.cos(angle)*rear);
      desiredLook.copy(p.position).addScaledVector(aimDir,4.65);
      desiredLook.y+=p.position.y>100?2.34:2.45;
      targetFov=52;
      if(snap)this.camera.fov=targetFov;
    } else if (this.harborView) {
      const a=1.59+.4*Math.sin((this.elapsedTime-this.harborStart)*.14);
      const dist=8.2*Math.max(1,1.28/this.camera.aspect);
      desiredPos.set(p.position.x+Math.cos(a)*dist,p.position.y+1.95,p.position.z+Math.sin(a)*dist);
      desiredLook.set(p.position.x,p.position.y+1.35,p.position.z);
      targetFov=48;
      if(snap)this.camera.fov=targetFov;
    } else if (mode !== 'PROW') {
      let baseDist = 8.4;
      let baseHeight = 2.45;
      if (mode === 'WIDE') {
        baseDist = 7.4 + Math.min(2.8, velSpd * 0.025) + (p.overdrive ? 1.4 : 0);
        baseHeight = 2.24;
        targetFov = 68 + Math.min(14, velSpd * 0.14) + (p.overdrive ? 10.5 : 0);
      } else if (mode === 'LOW') {
        baseDist = 8.2;
        baseHeight = 1.25;
        targetFov = 88 + Math.min(10, velSpd * 0.10) + (p.overdrive ? 8.0 : 0);
      } else {
        baseDist = 23.0;
        baseHeight = 12.0;
        targetFov = 74 + Math.min(10, velSpd * 0.09) + (p.overdrive ? 6.0 : 0);
      }

      const dist = Math.max(6.24,baseDist * this.orbitZoom);
      desiredPos.copy(p.position)
        .addScaledVector(aimDir, -dist)
        .add(new THREE.Vector3(0, baseHeight * (1 - Math.max(0, this.camPitch) * 0.45), 0));

      const lookDist = 11.0 + Math.min(15, velSpd*.85);
      desiredLook.copy(p.position)
        .addScaledVector(aimDir, lookDist)
        .add(new THREE.Vector3(0, 0.58, 0));
    } else {
      desiredPos.copy(p.position)
        .addScaledVector(fwd, 1.5)
        .addScaledVector(up, 1.1);
      desiredLook.copy(desiredPos).addScaledVector(aimDir, 42.0);
      targetFov = 92 + Math.min(10, velSpd * 0.10) + (p.overdrive ? 8.0 : 0);
    }

    if(rear){
      const dist=Math.max(8.64,10.2*this.orbitZoom);
      desiredPos.copy(p.position).addScaledVector(fwd,dist);
      desiredPos.y=p.position.y+2.06;
      desiredLook.copy(p.position).addScaledVector(fwd,-4.9);desiredLook.y+=1.02;
      targetFov=57;
    }else if(mode!=='PROW'&&this.zoomFocus>.001){
      desiredLook.lerp(p.position.clone().add(new THREE.Vector3(0,.55,0)),.9*this.zoomFocus);
    }
    targetFov*=1.-.39*this.zoomFocus;
    // Keep exterior camera safely above dunes & oasis water surface
    if (mode !== 'PROW') {
      const camSurf = this.terrain.sampleSurface(desiredPos.x, desiredPos.z);
      const minCamY = camSurf.supportHeight + (this.camPitch > 0.15 || mode === 'LOW' ? 0.72 : 1.55);
      if (desiredPos.y < minCamY) {
        desiredPos.y = minCamY;
      }
    }

    // Apply lateral chase damping in the moving vehicle's frame. Otherwise
    // a fast reverse view loses a full vehicle length to camera lag.
    if(!this.chaseAnchor)this.chaseAnchor=new THREE.Vector3();
    if(!snap&&this.camInitialized&&this.chaseAnchor.distanceToSquared(p.position)<15*15){
      const delta=this.chaseAnchor.subVectors(p.position,this.chaseAnchor);
      delta.y*=.48;
      this.camPos.add(delta);
      this.camLook.add(delta);
    }
    this.chaseAnchor.copy(p.position);
    if (snap || !this.camInitialized) {
      this.camPos.copy(desiredPos);
      this.camLook.copy(desiredLook);
      this.camInitialized = true;
    } else {
      // Ultra-agile zero-lag camera tracking during drag & smooth pursuit while cruising
      const posRate = mode === 'PROW' ? 38 : (this.isOrbitDragging ? 38 : 14.5);
      const lookRate = mode === 'PROW' ? 42 : (this.isOrbitDragging ? 44 : 19.0);
      this.camPos.lerp(desiredPos, 1 - Math.exp(-dt * posRate));
      this.camLook.lerp(desiredLook, 1 - Math.exp(-dt * lookRate));
    }

    if (p.overdrive && velSpd > 35) {
      this.camShake = Math.max(this.camShake, 0.12);
    }

    this.camShake *= Math.exp(-dt * 10.5);
    this.warpFovPunch *= Math.exp(-dt * 5.2);
    const sx = (Math.random() - 0.5) * this.camShake * 0.46;
    const sy = (Math.random() - 0.5) * this.camShake * 0.36;

    if(mode!=='PROW'&&!this.harborView){
      this.terrain.field.clipCamera(p.position,this.camPos);
      this.camPos.y=Math.max(this.camPos.y,.71+Math.max(0,this.terrain.getHeight(this.camPos.x,this.camPos.z)));
    }
    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.lookAt(this.camLook);

    const finalFov = Math.min(116, targetFov + this.warpFovPunch);
    this.camera.fov += (finalFov - this.camera.fov) * Math.min(1, dt * 8.5);
    this.camera.updateProjectionMatrix();

    // Keep sunlight shadows & 4200m sky dome smoothly centered around player
    this.sunLight.position.copy(p.position).addScaledVector(this.terrain.sunDirection, 175);
    this.sunLight.target.position.copy(p.position);
    this.sunLight.target.updateMatrixWorld();
    this.terrain.skyMesh.position.copy(this.camera.position);
  }

  _clearPoses(){
    for(const p of this.pose)p.ready=false;
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));

    if (this.hidden || this.lost || document.hidden) return;
    const elapsed = (now-this.lastFrameTime)*0.001;
    const target = this.quality.value==='eco' || this.limitMobile ? 30 : 60;
    // Preserve unused time on 75/90/144 Hz displays. An elapsed-only check
    // locks a 90 Hz display to 45 fps and triggers false resolution reductions.
    const period=1000/target;
    if (now+0.7 < this.nextPaint) return;
    if (!this.nextPaint || now-this.nextPaint >= period) this.nextPaint=now;
    this.nextPaint+=period;
    this.lastFrameTime = now;
    this._sampleFrame(Math.max(0.001,elapsed));
    const rawDt = Math.max(0.001,Math.min(0.066,elapsed));
    this.elapsedTime += rawDt;

    this.accumulator += rawDt;
    let substeps = 0;
    while (this.accumulator >= FIXED_DT && substeps < 4) {
      for(let i=0;i<this.vehicles.length;i++){
        const v=this.vehicles[i],p=this.pose[i];
        p.last.copy(v.position);p.previous.copy(v.quaternion);p.ready=true;
      }
      this._stepPhysics(FIXED_DT);
      const convoy=this.show?.watching;
      this.terrain.recordRuts(convoy?this.show.pilots:this.soloRuts,convoy?this.show.focus:this.player);
      this.accumulator -= FIXED_DT;
      substeps++;
    }

    // Interpolate only the render pose. Never feed interpolation error back
    // into collision checks or sample a line through a reset or teleport.
    const alpha=this.accumulator/FIXED_DT;
    for(let i=0;i<this.vehicles.length;i++){
      const v=this.vehicles[i],p=this.pose[i];
      p.next.copy(v.position);p.current.copy(v.quaternion);
      if(!p.ready||v.position.distanceToSquared(p.last)>100)continue;
      v.position.lerpVectors(p.last,p.next,alpha);
      v.quaternion.slerpQuaternions(p.previous,p.current,alpha);
    }
    for (const m of this.truckMeshes) {
      m.sync(this.elapsedTime);
      if(m.physics.isPlayer&&m.physics.vehicleMode==='hover'&&m.physics.overWater&&m.physics.altitude<7){
        const v=m.physics,x=v.position.x,z=v.position.z;
        // Cosmetic sea response only. Never inject wave energy into the solver.
        const ocean=THREE.MathUtils.smoothstep(Math.hypot(x,z),1820,2180);
        const level=waterHeight(x,z,this.elapsedTime,-this.terrain.getHeight(x,z));
        m.root.position.y+=level*.43*ocean*(1-THREE.MathUtils.smoothstep(v.altitude,2.6,7));
      }
      if (m.truckVisual.group.visible) m.updateParts();
    }
    this.terrain.update(this.elapsedTime);
    const focus=this.show?.focus||this.player;
    this._updateCamera(rawDt, false);
    this.audio.update(focus,this.camera,this.show);
    this.show?.render();
    this.dust.update(rawDt,focus,this.camera);
    this.hudTime += rawDt;
    if (this.hudTime >= 0.049) {
      this.hud.update(this.hudTime, {
        player: focus,
        vehicles: this.vehicles,
        rank: this._computePlayerRank(),
        totalLaps: TOTAL_LAPS,
        raceTime: this.player.finished?this.player.finishTime:this.raceTime
      });
      this.show?.hud();
      this.drawFlight();
      this.hudTime = 0;
    }
    this.prepareFrame();
    this.renderer.render(this.scene, this.camera);
    if (!this.ready) {
      this.ready=true;
      document.getElementById('loading')?.remove();
    }
    for(let i=0;i<this.vehicles.length;i++){
      const v=this.vehicles[i],p=this.pose[i];
      v.position.copy(p.next);v.quaternion.copy(p.current);
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  try {
    new BajaGame();
  } catch (error) {
    console.error(error);
    document.querySelector('#loading span').textContent =
      '无法启动 3D 画面，请用支持 WebGL 2 的新版浏览器打开';
  }
});
