import * as THREE from 'three';
import { addDisplayCraft, DisplayTrails, NUMBERS } from './display-fleet.js';
import { resolveCollisions } from './physics.js';
import { formatRaceTime } from './hud.js';

const V=THREE.Vector3;
const {smoothstep:smooth,clamp,lerp}=THREE.MathUtils;
const CAMERAS=['追拍','侧拍','俯拍','迎面'];
const xyz=(x,y,z)=>new V(x,y,z);
const roadSpacing=5.25;

// Five autonomous entrants. Their timing and positions are independent of the
// player, including during take-off, camera changes and subsequent laps.
export class Airshow {
  constructor(game,preview=false,observe=false){
    this.g=game;
    this.pilots=game.vehicles.slice(1);
    this.solo=[game.player];
    this.track=game.track;
    this.terrain=game.terrain;
    this.split=this.track.totalLength/3;
    this.cycle=1;
    this.clock=this.time=0;
    this.view=0;
    this.watching=null;
    this.trails=new DisplayTrails(game.scene);
    this.origin=new V();this.u=new V();this.right=new V();this.up=new V();
    this.look=new V();this.cam=new V();this.rot=new THREE.Euler(0,0,0,'YXZ');
    this.surf={};this.ahead=new V();this.behind=new V();
    this.racers=this.pilots.map((v,i)=>{
      addDisplayCraft(game.truckMeshes[i+1],i);
      return {i,v,lane:i-2,number:NUMBERS[i],last:new V(),cross:null};
    });
    this.buildRoute();
    this.startLap(0);
    if(preview){
      // Seek only the scalar road simulation, skipping graphics and particles.
      for(let i=0;i<2400;i++){
        this.time+=1/60;
        this.advanceRoad(1/60);
      }
      this.clock=this.time;
    }
    this.stepTeam(0);
    this.setupUi(observe);
  }

  buildRoute(){
    const point=(d,above)=>{
      const s=this.track.getSampleAt(d/this.track.totalLength);
      return xyz(s.x,Math.max(0,this.terrain.getHeight(s.x,s.z))+above,s.z);
    };
    // Match the road tangent at each end. Level out before the eastern
    // low pass, then stay offshore until the formation starts its pull-up.
    const pts=[
      point(this.split,.84),point(this.split+30,2.5),point(this.split+90,31),
      xyz(1120,152,-1302),xyz(1420,229,-1610),xyz(1820,205,-1850),
      xyz(2250,129,-1710),xyz(2550,46,-1280),xyz(2670,9,-951),
      xyz(2700,3.55,-754),xyz(2705,3.55,-510),xyz(2700,3.55,-80),
      xyz(2690,3.55,425),xyz(2650,3.55,752),xyz(2620,5.8,873),
      xyz(2530,34,1070),xyz(2190,133,1400),xyz(1560,211,1690),
      xyz(680,214,1960),xyz(-100,158,1990),xyz(-935,142,1690),
      xyz(-1610,148,1290),xyz(-2040,185,550),xyz(-1930,198,-310),
      xyz(-1310,276,-864),xyz(-790,282,-770),xyz(-280,308,-400),
      xyz(242,262,172),xyz(267,195,753),xyz(-60,132,1250),
      xyz(-474,80,1330),xyz(-612,61,1163),xyz(-512,42,1035),
      point(-200,22),point(-100,10),point(-49,4),point(-15,1.32),point(0,.84)
    ];
    this.path=new THREE.CatmullRomCurve3(pts,false,'centripetal');
    this.path.arcLengthDivisions=1800;
    this.length=this.path.getLength();
    const arcs=this.path.getLengths();
    const station=i=>arcs[Math.round((arcs.length-1)*i/(pts.length-1))];
    this.seaStart=station(9);this.seaEnd=station(13);
    this.g.hud.flyPath=this.path.getSpacedPoints(126);
    this.g.hud._minimapBackdrop=null;
  }

  startLap(initialSpeed){
    this.time=0;this.air=0;this.flying=false;this.winner=null;this.fold=0;
    this.trails.count=0;
    this.speed=initialSpeed;
    this.distance=0;
    for(const r of this.racers){
      r.s=0;r.speed=initialSpeed;r.cross=null;
      if(r.v.flightMode)this.burst(r.v);
      r.v.vehicleMode='truck';r.v.flightMode=false;r.v.lap=this.cycle;
      r.phase=r.i*1.256637+this.cycle*2.14;
    }
  }

  step(dt,input){
    const g=this.g,p=g.player;
    if(!input)this.waitForRelease=false;
    if(input&&this.watching&&!this.waitForRelease)this.watch(false);
    if(this.watching){
      Object.assign(p.controls,{steer:0,throttle:0,brake:0,ascend:false,descend:false,handbrake:false,boost:false,overdrive:false});
      input=false;
    }
    if(input&&!g.raceStarted){
      g.raceStarted=true;
      document.getElementById('trials').hidden=true;
    }
    if(g.raceStarted){
      g.raceTime+=dt;
      if (!this.watching) g._applyAim();
      else p.controls.aimActive=false;
      p.step(dt,this.terrain,true);
      resolveCollisions(this.solo,this.terrain.field);
      if(!this.watching){
        if(p.landingImpact>.14){
          g.dust.emitLandingBurst(p.position,p.landingImpact,p.overWater);
          g.audio.playLandingThud(p.landingImpact,p.overWater);
        }
        if(p.collisionImpact>.12)g.audio.playCollision(p.collisionImpact);
      }
      p.landingImpact=p.collisionImpact=0;
    }
    this.stepTeam(dt);
    if(!this.watching)g.dust.emitForVehicle(p,dt);
    else if(this.pass<.1)this.terrain.wake.update(this.pilots[2],dt);
    else this.terrain.wake.reset();
  }

  advanceRoad(dt){
    const s=this.track.getSampleAt(this.distance/this.track.totalLength);
    const corner=smooth(Math.abs(s.curvature),.14,.99);
    const target=105-32*corner;
    this.speed+=clamp(target-this.speed,-dt*14,dt*17);
    this.distance+=this.speed*dt;
    let best=-Infinity;
    for(const r of this.racers){
      const t=this.time,f=r.phase;
      // Driver-specific acceleration, corner exit and overtaking bursts.
      // Smooth periodic speed differences keep the grid competitive.
      const surge=3.3*Math.sin(t*.58+f)+1.85*Math.sin(t*.93-f*2)+.8*Math.cos(t*.29+f);
      r.speed=Math.max(0,this.speed+surge*smooth(t,0,1.35));
      r.s+=r.speed*dt;
      if(r.s>best){best=r.s;this.leader=r;}
    }
    if(best>=this.split){
      this.flying=true;
      this.air=best-this.split;
      this.winner=this.leader;
      for(const r of this.racers)r.lag=best-r.s;
    }
  }

  stepTeam(dt){
    this.clock+=dt;
    this.time+=dt;
    if(!this.flying){
      this.advanceRoad(dt);
    }else{
      const left=this.length-this.air;
      const pass=smooth(this.air,this.seaStart-1050,this.seaStart)*(1-smooth(this.air,this.seaEnd,this.seaEnd+930));
      const cruise=219-96*pass;
      const target=lerp(42,cruise,smooth(left,0,1750));
      this.speed+=clamp(target-this.speed,-37*dt,36*dt);
      // A distance-based approach schedule prevents an overshoot of the gate.
      this.speed=Math.min(this.speed,46+.156*left);
      this.air+=this.speed*dt;
      if(this.air>=this.length){
        this.previous={winner:this.winner.number,time:this.time,split:this.winner.cross};
        this.cycle++;
        this.startLap(this.speed);
        this.leader=this.racers[2];
      }
    }
    if(this.flying)this.airFrame();
    else {
      this.pass=0;this.join=0;this.returning=0;
      this.bank=0;this.pitch=0;
    }
    for(const r of this.racers){
      const v=r.v;
      r.last.copy(v.position);
      if(this.flying){
        r.s=this.split+this.air-r.lag*(1-this.join);
        r.speed=this.speed;
      }
      const jet=this.flying&&r.s>=this.split;
      if(jet&&r.cross===null){
        r.cross=this.time-(r.s-this.split)/Math.max(1,r.speed);
        v.vehicleMode='hover';v.flightMode=true;
        this.burst(v);
      }
      if(jet)this.placeJet(r);
      else this.placeTruck(r,dt);
      if(dt>0)v.velocity.subVectors(v.position,r.last).multiplyScalar(1/dt);
      else v.velocity.set(0,0,0);
      v.speed=v.velocity.length();
      v.speedKmh=Math.round(v.speed*3.6);
      v.gear=Math.min(6,1+Math.floor(v.speed/17));
      v.rpm=jet?5600+v.speed*7:1550+v.speed*42;
      v.boosting=jet&&this.air<660;
      v.controls.throttle=.84;
      v.controls.ascend=jet&&this.pitch<-.05;
      v.raceProgress=this.cycle-1+(jet?1/3+this.air/this.length*2/3:r.s/this.track.totalLength);
      if(dt&&(this.watching||v.position.distanceToSquared(this.g.player.position)<380**2))
        this.g.dust.emitForVehicle(v,dt);
    }
    if(this.flying)this.trails.record(this.pilots);
  }

  burst(v){
    if(!this.watching&&this.g.player.position.distanceToSquared(v.position)>300**2)return;
    for(let j=0;j<19;j++){
      const a=2*Math.PI*j/19;
      this.g.dust.spawn(2,v.position.x,v.position.y+.36,v.position.z,
        v.velocity.x*.54+Math.cos(a)*10,Math.random()*5,v.velocity.z*.54+Math.sin(a)*10,
        .74,2.6,.42,.4);
    }
  }

  placeTruck(r,dt){
    const v=r.v,t=r.s/this.track.totalLength;
    v.deployed=0;
    const s=this.track.getSampleAt(t);
    const drift=smooth(r.s,0,110)*(1-smooth(r.s,this.split-130,this.split));
    const lane=r.lane*roadSpacing+drift*(.62*Math.sin(r.s*.015+r.phase)-s.curvature*1.36);
    const x=s.x+lane*s.rx,z=s.z+lane*s.rz;
    const ground=this.terrain.sampleSurface(x,z,this.surf);
    let front=0,side=0,height=0;
    for(const w of v.wheels){
      const px=x+s.tx*w.tz-s.rx*w.tx,pz=z+s.tz*w.tz-s.rz*w.tx;
      const h=Math.max(0,this.terrain.getHeight(px,pz));
      height+=h;front+=w.front?h:-h;side+=w.left?h:-h;
      w.contactPoint.set(px,h,pz);
      w.spinAngle+=r.speed*dt/v.wheelRadius;
      w.grounded=true;w.inWater=ground.isWater;w.sandFactor=ground.sandFactor;
      w.truckCompression=.26+.018*Math.sin(2.8*r.s+r.i);
      w.compressionRatio=.5;
    }
    v.truckSteerAngle=-.12*s.curvature;
    v.position.set(x,height*.25+.83,z);
    v.quaternion.setFromEuler(this.rot.set(-Math.atan(front/6.2),Math.atan2(s.tx,s.tz),Math.atan(side/4.6)));
    v.trackT=t;v.overWater=ground.isWater;v.altitude=0;
    v.totalSlip=Math.abs(s.curvature)*.62;
  }

  sample(d,out){
    this.path.getPointAt(clamp(d/this.length,0,1),out);
    out.y=Math.max(out.y,3.5);
    return out;
  }

  airFrame(){
    const d=this.air, remaining=this.length-d;
    this.sample(d,this.origin);
    this.sample(d+4,this.ahead);this.sample(d-4,this.behind);
    this.u.subVectors(this.ahead,this.behind).normalize();
    this.yaw=Math.atan2(this.u.x,this.u.z);
    this.pitch=-Math.asin(this.u.y);
    this.right.set(-this.u.z,0,this.u.x).normalize();
    this.up.crossVectors(this.right,this.u).normalize();
    const turn=this.sample(d+65,this.ahead).sub(this.origin).dot(this.right);
    this.join=smooth(d,32,405);
    this.returning=1-smooth(remaining,4,500);
    this.pass=smooth(d,this.seaStart-610,this.seaStart)*(1-smooth(d,this.seaEnd,this.seaEnd+700));
    this.bank=clamp(turn*.132,-.84,.84)*this.join*(1-this.returning)*(1-this.pass);
    this.fold=this.join*(1-this.returning);
    this.echelon=smooth(d,this.seaEnd+670,this.seaEnd+1600)*(1-smooth(d,this.seaEnd+3530,this.seaEnd+4450));
    this.diamond=smooth(d,this.seaEnd+4600,this.seaEnd+5330)*smooth(remaining,1250,2200);
  }

  placeJet(r){
    const v=r.v,i=r.lane,a=Math.abs(i);
    const d=this.air,rem=this.length-d;
    const lane=i*lerp(roadSpacing,10.6+1.4*this.pass,this.fold);
    // Bring the outer panels in before closing the spacing on final approach.
    const deploy=this.fold;
    const model=this.g.truckMeshes[r.i+1].displayCraft;
    v.deployed=smooth(r.s-this.split,0,32)*smooth(rem,0,14);
    const k=v.deployed;
    model.scale.set((.53+.47*deploy)*(.39+.61*k),(.86+.14*deploy)*(.32+.68*k),
      (.56+.44*deploy)*(.57+.43*k));
    const sweep=lerp(-a*8.6,-i*7.2,this.echelon);
    const back=lerp(sweep,a===1?-10:-3,this.diamond)*(1-this.pass);
    const trail=lerp(-r.lag,back,this.join)*(1-this.returning);
    const cant=this.bank*.64;
    const rise=this.fold*(a*1.2+this.diamond*(a===2?-3.5:0))*(1-this.pass);
    v.position.copy(this.origin)
      .addScaledVector(this.right,lane*Math.cos(cant))
      .addScaledVector(this.up,rise-lane*Math.sin(cant))
      .addScaledVector(this.u,trail);
    const surf=this.terrain.sampleSurface(v.position.x,v.position.z,this.surf);
    const plane=surf.supportHeight+.84;
    if(d<120||rem<100){
      const w=1-smooth(Math.min(d,rem),0,100);
      // Ground-relative flare over the gently sloping finish line.
      const base=lerp(.84,14,smooth(Math.min(d,rem),0,95));
      v.position.y=lerp(v.position.y,plane+base-.84,w);
    }
    v.position.y=Math.max(v.position.y,plane);
    v.quaternion.setFromEuler(this.rot.set(this.pitch,this.yaw,this.bank));
    v.altitude=v.position.y-surf.supportHeight;
    v.overWater=surf.isWater;
    for(const w of v.wheels){
      w.contactPoint.set(v.position.x-this.right.x*w.tx-this.u.x*2.8,surf.supportHeight,
        v.position.z-this.right.z*w.tx-this.u.z*2.8);
      w.grounded=false;w.inWater=v.overWater;w.sandFactor=surf.sandFactor;
    }
  }

  setupUi(observe){
    const g=this.g,h=g.hud;
    this.button=document.getElementById('btn-watch');
    this.button.hidden=false;
    this.button.addEventListener('click',()=>{
      this.button.blur();g.audio.unlock();this.watch(!this.watching);
    });
    h.callbacks.onWatch=()=>this.watch(!this.watching);
    this.label=h.elPos.previousElementSibling;
    this.progress=document.getElementById('fly-progress');
    this.title=document.getElementById('fly-title');
    this.caption=document.getElementById('fly-caption');
    this.info=document.getElementById('fly-info');
    this.watch(observe);
  }

  watch(value){
    const g=this.g,h=g.hud;
    if(value===this.watching)return;
    const initial=this.watching===null;
    this.watching=value;
    if(value)g.marinaView=false;
    this.waitForRelease=value&&h.applyPlayerControls(g.player);
    document.body.classList.toggle('observing',value);
    if (!initial) h._clearTouch();
    this.info.hidden=!value;
    this.button.setAttribute('aria-pressed',String(value));
    this.button.textContent=value?'自由驾驶':document.documentElement.classList.contains('phone')?'观赛':'观赛 F';
    h.btnMode.hidden=h.btnReset.hidden=value;
    this.label.textContent=value?'领跑':'模式';
    h.elLap.previousElementSibling.textContent=value?'编队圈数':'车队';
    h.elTime.previousElementSibling.textContent=value?'本圈用时':'航展圈数';
    g.dust.reset();g.camInitialized=false;g.camPitch=0;g.orbitZoom=1;g.hasUserAim=false;
    g.harborView=false;g.camShake=g.warpFovPunch=0;
    h.elToast.classList.remove('is-visible');h.toastTimer=0;
    g.camYaw=value?0:Math.atan2(2*(g.player.quaternion.w*g.player.quaternion.y+g.player.quaternion.x*g.player.quaternion.z),
      1-2*(g.player.quaternion.x**2+g.player.quaternion.y**2));
    h.setVehicleModeLabel(g.player.vehicleMode);
    h.setCameraLabel(value?CAMERAS[this.view]:['广角','低空','高空','舱首'][g.camModeIdx]);
    if(value){
      h.elHint.classList.remove('is-faded');
      h.elHint.textContent='C 换机位　·　拖动环视　·　F 自由驾驶';
    }else{
      h.elHint.classList.toggle('is-faded',h.hasDriven);
      if(!initial)h.showToast(document.documentElement.classList.contains('phone')?'已回到自由驾驶':'自由驾驶 · F 随时返回观赛',1.5);
    }
    g.hudTime=1;
  }

  cycleCamera(){
    this.view=(this.view+1)%CAMERAS.length;
    this.g.camYaw=this.g.camPitch=0;
    this.g.orbitZoom=1;
    this.g.hud.setCameraLabel(CAMERAS[this.view]);
  }

  camera(dt){
    const g=this.g,c=g.camera;
    this.look.set(0,0,0);
    for(const v of this.pilots)this.look.addScaledVector(v.position,.2);
    let yaw=this.yaw;
    if(!this.flying){
      const center=this.track.getSampleAt(this.distance/this.track.totalLength);
      yaw=Math.atan2(center.tx,center.tz);
    }
    const road=this.flying?1-this.fold:1;
    const t=this.view;
    const z=g.zoomFocus||0;
    this.look.lerp(this.pilots[2].position,z);
    const orbit=(g.rearView?Math.PI:[0,1.14,-.15,Math.PI-.28][t])+g.camYaw;
    const angle=yaw+orbit;
    const elevation=clamp([.32+.029*road-.094*this.pass,.23,1.18,.21][t]+g.camPitch,.045,1.49);
    let spread=0;
    for(const v of this.pilots)spread=Math.max(spread,v.position.distanceTo(this.look));
    const full=lerp(34,23,road);
    const optimal=Math.max(full,spread*1.94+2);
    // Fit the nearest outer wing as well as the leader at the front.
    const safety=(t===0||t===3)?1.07:1.21;
    const scale=Math.max(1,1.58/c.aspect);
    const distance=lerp(optimal*safety*[1,1.04,1.39,1.07][t],this.flying?21:16,z)*g.orbitZoom*scale;
    const pitch=elevation+(this.flying?this.pitch:0)*Math.cos(orbit)*.64;
    this.cam.set(-Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),-Math.cos(angle)*Math.cos(pitch))
      .multiplyScalar(distance).add(this.look);
    this.cam.y=Math.max(this.cam.y,Math.max(0,this.terrain.getHeight(this.cam.x,this.cam.z))+1.35);
    this.terrain.field.clipCamera(this.look,this.cam);
    this.look.y+=distance*(t===2?.02:.041);
    // Damp local camera vibration while letting the reference frame travel
    // with the formation. Fixed world-space smoothing lags by 20 m at cruise.
    const a=g.camInitialized?1-Math.exp(-dt*9):1;
    if(!this.lastLook)this.lastLook=new V();
    g.camPos.add(this.look).sub(this.lastLook).lerp(this.cam,a);
    this.lastLook.copy(this.look);
    g.camPos.y=Math.max(g.camPos.y,Math.max(0,this.terrain.getHeight(g.camPos.x,g.camPos.z))+1.15);
    g.camInitialized=true;
    c.position.copy(g.camPos);
    c.lookAt(this.look);
    c.fov=53-z*13;
    c.updateProjectionMatrix();
    g.sunLight.position.copy(this.look).addScaledVector(this.terrain.sunDirection,175);
    g.sunLight.target.position.copy(this.look);g.sunLight.target.updateMatrixWorld();
    this.terrain.skyMesh.position.copy(c.position);
  }

  render(){
    const d=this.air;
    this.terrain.squadWake.value=this.flying ? .77*this.pass*(1-smooth(this.origin.y,3.6,8)):0;
    this.trails.render(this.g.camera,this.pilots,this.flying?
      smooth(d,38,165)*smooth(this.length-d,75,270)*(.92-.72*this.pass):0);
  }

  get phase(){
    if(!this.flying)return '五车竞速';
    if(this.air<385)return '变形起飞';
    if(this.length-this.air<1100)return '返场降落';
    if(this.pass>.67)return '海面低飞';
    if(this.echelon>.5)return '斜列编队';
    if(this.diamond>.5)return '双雁编队';
    return 'F-22 楔形编队';
  }

  get focus(){return this.watching?this.pilots[2]:this.g.player;}

  hud(){
    const h=this.g.hud,lead=this.winner||this.leader;
    h.elPos.textContent=this.watching?'#'+lead.number:'自由';
    this.label.textContent=this.watching?(this.flying?'头名':'领跑'):'模式';
    h.elLap.textContent=String(this.cycle).padStart(2,'0');
    h.elTime.textContent=formatRaceTime(this.time);
    if(!this.watching){
      h.elLap.textContent=this.phase;
      h.elTime.textContent=String(this.cycle).padStart(2,'0');
    }
    this.title.textContent=this.phase;
    const distance=this.flying?this.length-this.air:this.split-lead.s;
    const info=distance>1000?(distance/1000).toFixed(2)+' km':Math.ceil(distance)+' m';
    this.caption.textContent=(this.flying?'距返场 ':'距起飞 ')+info;
    this.progress.style.transform='scaleX('+clamp(lead.v.raceProgress-this.cycle+1,0,1)+')';
    if(this.watching){
      h.elGear.textContent=this.flying?'编队':'竞速';
      h.elSpeed.textContent=String(this.flying?Math.round(this.speed*3.6):lead.v.speedKmh).padStart(3,'0');
    }
  }

  state(){
    return {observing:this.watching,lap:this.cycle,time:this.time,phase:this.phase,split:this.split,
      distance:this.distance,air:this.air,length:this.length,previous:this.previous,
      entrants:this.racers.map(r=>({number:r.number,road:Math.min(r.s,this.split),takeoff:r.cross,
        ship:r.v.flightMode,position:r.v.position.toArray(),speed:r.v.speedKmh}))};
  }
}
