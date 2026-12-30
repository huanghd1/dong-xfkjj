import {surge} from './surge.js';
import * as THREE from 'three';
import { lookGLSL, lookUniforms } from './look.js';
import { getBiomeBlend } from './terrain.js';
import { Vortices, PressureLens } from './slipstream.js';

const rand=Math.random;
const smooth=THREE.MathUtils.smoothstep;
const TAU=Math.PI*2;
const SAND=0, MIST=1, VAPOR=2, GRIT=3, DROP=4, MOTE=5;
const CLOUDS=520, BALLISTIC=1220, AIR=380;

// A single draw with three ranges, so churned spray cannot evict the lingering
// dust or the airborne specks. Only the live instances are transferred.
function makeSheet(world){
  const g=new THREE.InstancedBufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0],3));
  g.setIndex([0,1,2,0,2,3]);
  const data=new THREE.InstancedInterleavedBuffer(new Float32Array((CLOUDS+BALLISTIC+AIR)*12),12)
    .setUsage(THREE.DynamicDrawUsage);
  ['aCenter','aFlow','aLife'].forEach((name,i)=>g.setAttribute(name,new THREE.InterleavedBufferAttribute(data,4,4*i)));
  g.instanceCount=0;
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{...lookUniforms,uTime:world.clock,uSun:{value:world.sunDirection},
      uNoise:{value:world.noise},uPixels:{value:720},uVelocity:{value:new THREE.Vector3()}},
    vertexShader:`
      attribute vec4 aCenter,aFlow,aLife;
      uniform vec3 uSun,uVelocity;
      uniform float uTime,uPixels;
      varying vec4 vData;
      varying vec2 vUV;
      varying float vLight,vDepth,vAbove;
      void main(){
        vec3 pos=aCenter.xyz;
        float kind=aFlow.w, size=aCenter.w, opacity=aLife.x;
        vec4 view=viewMatrix*vec4(pos,1.);
        float z=max(.01,-view.z);
        vec2 offset=position.xy;
        vUV=offset;
        vAbove=4.;
        vLight=max(0.,dot(normalize(pos-cameraPosition),uSun));
        if(kind>2.5){
          // Short camera-relative shutter. Limit streak length so the air
          // retains individual glints rather than becoming straight speed lines.
          vec3 vel=mat3(viewMatrix)*(aFlow.xyz-uVelocity);
          vec2 dv=vel.xy+vel.z*view.xy/z;
          float m=length(dv);
          vec2 axis=m>.001 ? dv/m : vec2(1.,0.);
          float px=z/(uPixels*projectionMatrix[1][1]);
          float width=max(px*1.27,size);
          float lengthwise=width+min(m*.0017,width*4.8);
          offset=axis*offset.x*lengthwise+vec2(-axis.y,axis.x)*offset.y*width;
          opacity*=min(1.,size/width)*smoothstep(.65,2.9,z);
        }else{
          float angle=aLife.z+aLife.y*(aLife.w-.5)*3.;
          float c=cos(angle),s=sin(angle);
          offset=mat2(c,s,-s,c)*vec2(offset.x,offset.y*(.68+.26*aLife.w))*size;
          opacity*=smoothstep(.8,2.1+size*1.36,z);
          if(kind<1.5){
            float height=dot(offset,viewMatrix[1].xy);
            vAbove=(aFlow.x+height)/(.54+size*.32);
          }
        }
        vData=vec4(opacity,aLife.y,aLife.w,kind);
        vDepth=z;
        view.xy+=offset;
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader:lookGLSL+`
      uniform sampler2D uNoise;
      varying vec4 vData;
      varying vec2 vUV;
      varying float vLight,vDepth,vAbove;
      void main(){
        float rr=dot(vUV,vUV);
        if(rr>1. || vData.x<.004)discard;
        float alpha=vData.x, age=vData.y, seed=vData.z, kind=vData.w;
        float glint=pow(vLight,6.);
        vec3 col;
        if(kind<2.5){
          vec2 uv=vUV*.235+vec2(seed*6.,age*.115);
          vec4 a=texture2D(uNoise,uv);
          vec4 b=texture2D(uNoise,uv*3.17+a.ba*.038-vec2(age*.17,0.));
          float cloud=.64*a.r+.36*b.r+.09*(b.b-.5);
          float fray=texture2D(uNoise,uv*7.3+b.ba*.093).r;
          float shape=1.-smoothstep(.19,1.,rr);
          float density=smoothstep(.24,.72,cloud+.43*(fray-.5)+.14-.24*rr-.095*age);
          alpha*=density*shape*smoothstep(-.02,1.,vAbove+.21*(a.b-.5));
          if(alpha<.003)discard;
          float light=.44+.21*seed+.68*cloud+.89*glint+.26*(fray-.5);
          vec3 soil=mix(vec3(.39,.221,.104),vec3(.959,.722,.47),seed*.81+age*.17);
          vec3 steam=mix(vec3(.61,.77,.81),vec3(1.15,1.21,1.26),seed*.55+age*.26);
          if(kind>1.5)steam=vec3(1.12,1.2,1.26);
          col=(kind<.5?soil:steam)*light;
        }else{
          alpha*=(1.-rr)*(1.-.61*rr);
          vec3 grain=mix(vec3(.208,.123,.062),vec3(1.36,.91,.48),seed*seed);
          col=kind>4.5 ? vec3(1.21,.94,.65) :
            (kind>3.5 ? vec3(.69,.85,.91)*(.47+seed*seed*2.65) : grain);
          col*=1.+glint*2.;
        }
        col*=mix(vec3(1.12,.92,.76),vec3(1.),uLight.y);
        vec3 moon=kind<.5 ? vec3(.047,.078,.158) : vec3(.096,.172,.302);
        if(abs(kind-2.)<.1)moon=vec3(.225,.304,.438);
        col*=mix(vec3(1.),moon,uLight.x);
        alpha*=1.-smoothstep(95.,390.,vDepth);
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=filmGrade(gl_FragColor.rgb);
      }`
  });
  const mesh=new THREE.Mesh(g,mat);
  mesh.frustumCulled=false;
  mesh.renderOrder=5;
  world.scene.add(mesh);
  return {mesh,data};
}

// Same principal swells as the water shader. Compute once per contact patch
// instead of per droplet. Inland oases and shallow shorelines remain calm.
export function waterHeight(x,z,t,depth){
  const wave=(a,b,k,w)=>Math.sin((x*a+z*b)*k-t*w);
  return smooth(depth,.18,8)*(surge(x,z,t)+.78*wave(.894,.447,.037,.62)+.34*wave(-.48,.877,.063,.84)
    +.21*wave(.33,.944,.094,1.19)+.327*wave(.736,-.677,.055,.731)+.178*wave(.981,.194,.123,1.095)
    +.147*wave(.645,-.764,.52,2.26)+.19*wave(.957,.29,.266,1.62)+.295*wave(.75,.661,.39,1.93)+.115*wave(-.20,.98,.78,2.66));
}

export class DesertDustSystem {
  constructor(world){
    this.world=world;
    Object.assign(this,makeSheet(world));
    this.pool=Array.from({length:CLOUDS+BALLISTIC},()=>({age:10,life:0}));
    this.air=Array.from({length:AIR},()=>[rand()*30,rand()*16,rand()*30,rand()]);
    this.cloud=this.grain=this.airWeight=this.windTimer=0;
    this.oasis={};
    this.vortices=new Vortices(world);
    this.lens=new PressureLens(world);
    this.axis=new THREE.Vector3();
    this.cross=new THREE.Vector3();
    this.low=false;
  }

  reset(){
    this.windTimer=0;
    for(const p of this.pool)p.age=p.life;
    this.airWeight=0;
    this.world.wake.reset();
    this.vortices.reset();
    this.lens.reset();
  }

  spawn(kind,x,y,z,vx,vy,vz,r,expand,life,alpha,gravity=0){
    let i;
    if(kind<GRIT){
      i=this.cloud;
      this.cloud=(this.cloud+1)%CLOUDS;
    }else{
      i=CLOUDS+this.grain;
      this.grain=(this.grain+1)%BALLISTIC;
    }
    const p=this.pool[i];
    p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;
    p.kind=kind;p.r=r;p.expand=expand;p.age=0;p.life=life;p.alpha=alpha;
    p.seed=rand();p.rotation=rand()*TAU;p.gravity=gravity;p.roll=0;p.base=y-.37;
    return p;
  }

  emitLandingBurst(pos,intensity,water=false){
    const low=pos.y-Math.max(0,this.world.getHeight(pos.x,pos.z))<4.5;
    if(!low)return;
    for(let k=0;k<17;k++){
      const a=rand()*TAU, x=Math.cos(a),z=Math.sin(a), s=3+rand()*10*intensity;
      this.spawn(water?MIST:SAND,pos.x+x*1.4,pos.y-.9,pos.z+z*1.4,x*s,1.7+rand()*4.2,z*s,
        .54,water?1.6:3,.55+rand()*.65,.22+intensity*.18,water?8:1.1);
    }
  }

  emitWarpTunnel(start,end){
    this.world.wake.reset();
    this.vortices.reset();
    this.lens.fire();
    const axis=this.axis.subVectors(end,start).normalize();
    const side=this.cross.set(-axis.z,0,axis.x).normalize();
    const up=new THREE.Vector3().crossVectors(side,axis);
    for(const center of [start,end]){
      const floor=Math.max(0,this.world.getHeight(center.x,center.z));
      if(center.y-floor<6 && floor===0)this.world.wake.uniforms.uPulse.value.set(center.x,center.z,0);
      // Sudden condensation rolls outwards perpendicular to the jump.
      const exit=center===end;
      const count=exit?62:26;
      for(let k=0;k<count;k++){
        const a=k*TAU/count+rand()*.12, c=Math.cos(a),s=Math.sin(a);
        const x=side.x*c+up.x*s,y=up.y*s,z=side.z*c+up.z*s;
        const r=1.15+rand()*.85, speed=12+rand()*16, along=rand()*2.4-1.2;
        this.spawn(VAPOR,center.x+r*x+axis.x*along,center.y+.46+r*y+axis.y*along,center.z+r*z+axis.z*along,
          x*speed+axis.x*along*5,y*speed+axis.y*along*5,z*speed+axis.z*along*5,
          .49+rand()*.62,1.22+rand()*.93,.36+rand()*.42,.52+rand()*.32);
      }
    }
    // A hollow, ragged tube leaves a clear sight line through the centre.
    for(let k=0;k<76;k++){
      const f=1-Math.pow(rand(),1.65),a=rand()*TAU,r=1.3+rand()*1.9;
      const x=side.x*Math.cos(a)+up.x*Math.sin(a),y=up.y*Math.sin(a),z=side.z*Math.cos(a)+up.z*Math.sin(a);
      this.spawn(VAPOR,start.x+f*(end.x-start.x)+r*x,start.y+f*(end.y-start.y)+r*y,
        start.z+f*(end.z-start.z)+r*z,8*x,8*y,8*z,.68+rand(),2,.41+rand()*.31,.28+rand()*.24);
    }
  }


  // Physics calls this at 60 Hz even in 30 fps mode. Spread emissions across
  // each swept wheel path to avoid a string of beads at high speed.
  emitForVehicle(v,dt){
    const pos=v.position, vel=v.velocity, speed=Math.hypot(vel.x,vel.z);
    const truck=v.vehicleMode==='truck', power=Math.min(1,speed/85);
    const boost=v.boosting?1:0, slip=Math.min(1,v.totalSlip);
    const contact=1-smooth(v.altitude,truck ? 0.28:2.6,truck?1.8:7.5);
    const energy=smooth(speed,1,16)*contact;
    const biome=getBiomeBlend(pos.x,pos.z);
    if(v.isPlayer){
      this.world.wake.update(v,dt);
      this.vortices.record(v,dt);
      const airborne=(1-biome)*(1-smooth(v.altitude,7,37))*(v.overWater?0:1);
      this.airWeight+=(airborne-this.airWeight)*(1-Math.exp(-dt*3));
    }
    if(energy<.005)return;
    const dx=vel.x/speed, dz=vel.z/speed;
    const volume=v.isPlayer?1:(this.low ? 0.22:.36);
    for(let k=0;k<2;k++){
      const wheel=v.wheels[k+2];
      if(truck&&!wheel.grounded)continue;
      const side=k===0?1:-1, w=wheel.contactPoint;
      const water=wheel.inWater;
      const loose=water?1:Math.min(1,.8*(1-biome)+wheel.sandFactor*.48+.12+slip*.38);
      const strength=energy*loose*(water&&!v.isPlayer?.62:1);
      const surface=water?waterHeight(w.x,w.z,this.world.clock.value,-this.world.getHeight(w.x,w.z))
        *(1-smooth(this.world.getOasisInfo(w.x,w.z,this.oasis).weight,.1,.45)):w.y;
      const count=(.67+power*1.21+.42*boost+.29*slip)*volume*dt*60;
      if(v.isPlayer && (!this.low || rand()<.74)){
        // Fine suspended wash bridges the gap between bursts of heavy material.
        const fan=side*(2.8+power*10);
        this.spawn(water?MIST:SAND,w.x,surface+.31,w.z,
          dz*fan*.59-vel.x*.08,water?3.1+power*3.25:3.7+power*2.6,-dx*fan*.59-vel.z*.08,
          water ? 0.98:1.36,water?1.37:3.08,water ? 0.42:.79,strength*(water ? 0.24:.24),water?15:1.2);
      }
      for(let j=0;j<count;j++){
        if(j+rand()>count)break;
        const step=rand()*dt;
        const spread=side*(2.4+rand()*4.4+power*6+boost*2);
        const lift=water?(5+rand()*(4+power*9))*(v.isPlayer?.68:.55):1.8+rand()*(3+power*6+slip*3);
        const fine=rand()<.43;
        const drift=water?-.075:-.128;
        const puff=this.spawn(water?MIST:SAND,w.x+vel.x*step,surface+.24+rand()*.31,w.z+vel.z*step,
          dz*spread+vel.x*drift,lift,-dx*spread+vel.z*drift,
          (water ? 0.69:.92)+rand()*.71,water?1.35+rand()*1.9:2.48+rand()*2.62,
          water ? 0.36+rand()*.44:.87+rand()*1.11,strength*(water ? 0.398:.52)*(fine ? 0.62:1),
          water?13:1.11);
        if(!water){
          // Opposite rolls on the two flanks. Carry fine dust upward, then
          // fold the inner edge back over the heavier grains.
          puff.ax=side*dz;puff.az=-side*dx;
          puff.roll=(.45+power*.72+.39*boost)*(.7+rand()*.55);
          puff.vx*=.63;puff.vz*=.63;
          if(fine)puff.vy*=1.3;
        }
      }
      const grains=(water?19:7)*(this.low ? 0.65:1)*volume*(.18+power+.28*boost+.19*slip)*strength;
      for(let j=rand();j<grains;j++){
        const step=rand()*dt, spray=rand(), e=rand();
        const spread=side*(3+spray*(7+17*power)+3*rand());
        const lift=water?4+e*(7+power*16):1.5+e*(2+power*7);
        const back=-(.04+rand()*.29);
        this.spawn(water?DROP:GRIT,w.x+vel.x*step+(rand()-.5)*.7,surface+.18+rand()*.33,w.z+vel.z*step+(rand()-.5)*.7,
          dz*spread+vel.x*back,lift,-dx*spread+vel.z*back,
          (water ? 0.019:.008)+rand()**3*(water ? 0.047:.021),0,
          .17+rand()*(water ? 0.43:.34),.62+rand()*.36,water?40:29);
      }
    }
  }

  // Only nearby moving bows shed particles. Trails further away stay in the
  // water material, preserving the particle budget for the player's wake.
  launchSpray(dt,camera){
    const cp=camera.position;
    for(let i=0;i<this.world.underway;i++){
      const b=this.world.yachts[i],p=b.position,d=p.distanceToSquared(cp);
      if(d>168**2)continue;
      const f=b.heading,k=b.scale;
      const rate=(1-smooth(d,38**2,168**2))*dt*(this.low?36:57)*(b.fast?1.32+b.splash:1);
      for(const sign of [-1,1]){
        const dx=-sign*f.z,dz=sign*f.x;
        for(let n=rand();n<rate;n++){
          const a=k*(5.3+rand()*2.35),w=k*(2.18+.54*rand());
          const x=p.x+f.x*a+dx*w,z=p.z+f.z*a+dz*w;
          const y=p.y+.13;
          const u=4.9+rand()*2.8+(b.fast?2+b.splash:0);
          this.spawn(MIST,x,y,z,dx*u+f.x*2,1.7+rand()*2.8+(b.splash||0)*2,dz*u+f.z*2,
            .38+rand()*.61,1.39,.37+rand()*.19,.36,11);
          for(let j=0;j<4;j++){
            const a=rand()*8;
            this.spawn(DROP,x,y,z,dx*(a+3)+f.x*4.4,1.86+rand()*5,dz*(a+3)+f.z*4.4,
              .023+rand()*.037,0,.39,.64,22);
          }
        }
      }
    }
  }
  update(dt,v,camera){
    this.launchSpray(dt,camera);
    this.vortices.update(camera);
    this.lens.update(dt,v,camera);
    const cp=camera.position, clock=this.world.clock.value;
    // Low, patchy veils of fines cross the dunes even with the engine idle.
    this.windTimer-=dt;
    if(this.windTimer<=0 && this.airWeight>.21){
      this.windTimer=.097+rand()*.11;
      const theta=rand()*TAU;
      const radius=13+rand()*42;
      const x=v.position.x+v.velocity.x*.32+Math.cos(theta)*radius;
      const z=v.position.z+v.velocity.z*.32+Math.sin(theta)*radius;
      const h=this.world.getHeight(x,z);
      if(h>1)this.spawn(SAND,x,h+.9+rand()*1.1,z,8+rand()*4,.75,-2.6,
        2.6+rand()*3,4.5,2.6+rand(),.107*this.airWeight);
      if(h>2.3&&rand()<.72){
        for(let k=0;k<4;k++){
          const sx=x-k*2.9,sz=z+1.1*k;
          const sy=this.world.getHeight(sx,sz);
          this.spawn(SAND,sx,sy+.61,sz,8.7+1.5*rand(),.33+rand()*.31,-3.46,
            2.3+rand()*1.26,2.83,1.72+.93*rand(),.13*this.airWeight);
        }
      }
    }
    const a=this.data.array;
    let i=0;
    for(const p of this.pool){
      if(p.age>=p.life)continue;
      p.age+=dt;
      const t=p.age/p.life;
      if(t>=1)continue;
      const grit=p.kind>=GRIT, sand=p.kind===SAND;
      const drag=1-Math.exp(-dt*(grit?1.9:sand?2.6:1.35));
      p.vx+=((sand?3.6:1)-p.vx)*drag;
      p.vz+=(-1-p.vz)*drag;
      p.vy-=dt*p.gravity;
      if(!grit)p.vy*=1-drag*.71;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
      let x=p.x,y=p.y,z=p.z;
      if(sand&&p.roll){
        const r=p.roll*(1-Math.exp(-p.age*6));
        const angle=p.age*(6+p.seed*1.8);
        x+=p.ax*r*Math.sin(angle);z+=p.az*r*Math.sin(angle);
        y+=r*(1-Math.cos(angle));
      }
      if((p.kind===DROP || p.kind===MIST)&&y< -1.35)continue;
      const d2=(cp.x-x)**2+(cp.y-y)**2+(cp.z-z)**2;
      if(d2>(grit?6400:120000))continue;
      const alpha=p.alpha*(grit?1-smooth(t,.32,1):
        Math.min(1,p.age/(p.kind===VAPOR ? 0.043:.064))*(1-t)**1.42);
      if(alpha<.005)continue;
      a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=p.r+p.expand*t*(2-t);
      a[i++]=grit?p.vx:y-p.base;a[i++]=p.vy;a[i++]=p.vz;a[i++]=p.kind;
      a[i++]=alpha;a[i++]=t;a[i++]=p.rotation;a[i++]=p.seed;
    }
    // A wind-advected, world-locked volume wraps only beyond its fade region.
    // The specks move past the camera, even when it rotates independently.
    if(this.airWeight>.01){
      const limit=this.low?220:AIR;
      for(let j=0;j<limit;j++){
        const m=this.air[j],seed=m[3];
        let x=m[0]+clock*(2.6+seed)-cp.x;
        let y=m[1]+Math.sin(clock+seed*47)*.46-cp.y;
        let z=m[2]-clock*.91-cp.z;
        x-=30*Math.round(x/30);y-=16*Math.round(y/16);z-=30*Math.round(z/30);
        const falloff=1-smooth(Math.max(Math.abs(x),Math.abs(z),Math.abs(y)*1.875),9,15);
        if(falloff<.02)continue;
        a[i++]=cp.x+x;a[i++]=cp.y+y;a[i++]=cp.z+z;a[i++]=.009+.018*seed;
        a[i++]=3;a[i++]=0;a[i++]=-.91;a[i++]=MOTE;
        a[i++]=this.airWeight*falloff*(.33+.35*seed);a[i++]=0;a[i++]=0;a[i++]=seed;
      }
    }
    this.mesh.material.uniforms.uVelocity.value.copy(v.velocity);
    this.mesh.geometry.instanceCount=i/12;
    this.mesh.visible=i>0;
    if(i){
      this.data.clearUpdateRanges();
      this.data.addUpdateRange(0,i);
      this.data.needsUpdate=true;
    }
  }
}
