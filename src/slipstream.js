import * as THREE from 'three';
import { lookUniforms,lookGLSL } from './look.js';

const N=31, STEPS=(N-1)*2;
const smooth=THREE.MathUtils.smoothstep;

// Counter-rotating cores attached to the two aft corners. Each sample keeps
// the pose at emission, so a turn or a climb bends the whole vapor sheet.
export class Vortices {
  constructor(world){
    this.history=Array.from({length:N},()=>({
      pos:new THREE.Vector3(),side:new THREE.Vector3(),up:new THREE.Vector3(),power:0
    }));
    const count=(STEPS+1)*4;
    const geo=new THREE.BufferGeometry();
    this.coords=new THREE.BufferAttribute(new Float32Array(count*3),3).setUsage(THREE.DynamicDrawUsage);
    this.params=new THREE.BufferAttribute(new Float32Array(count*3),3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position',this.coords);
    geo.setAttribute('aParam',this.params);
    const indices=[];
    for(let j=0;j<2;j++)for(let k=0;k<STEPS;k++){
      const a=(j*(STEPS+1)+k)*2;
      indices.push(a,a+1,a+2,a+2,a+1,a+3);
    }
    geo.setIndex(indices);
    const mat=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true,
      uniforms:{...lookUniforms,uNoise:{value:world.noise},uTime:world.clock},
      vertexShader:`
        attribute vec3 aParam;
        varying vec3 vParam;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          vParam=vec3(aParam.xy,aParam.z*smoothstep(1.6,4.3,-mv.z));
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader:lookGLSL+`
        varying vec3 vParam;
        uniform sampler2D uNoise;
        uniform float uTime;
        void main(){
          vec2 uv=vec2(vParam.x*.083,vParam.y*1.62-uTime*.81);
          vec4 wind=texture2D(uNoise,uv);
          float across=vParam.x+.38*(wind.r-.5)+.14*(wind.b-.5);
          float opacity=(.68*exp(-across*across*6.)+.32*exp(-across*across*39.))
            *vParam.z*smoothstep(.21,.69,wind.r+.18*wind.a);
          gl_FragColor=vec4(mix(vec3(.99,1.,1.03),vec3(.112,.189,.283),uLight.x),opacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb=filmGrade(gl_FragColor.rgb);
        }`
    });
    this.mesh=new THREE.Mesh(geo,mat);
    this.mesh.frustumCulled=false;
    this.mesh.renderOrder=4;
    world.scene.add(this.mesh);
    this.curve=Array.from({length:STEPS+1},()=>new THREE.Vector3());
    this.edge=new THREE.Vector3();
    this.view=new THREE.Vector3();
    this.reset();
  }

  reset(){
    this.size=this.first=this.thrust=this.phase=this.speed=0;
    this.mesh.visible=false;
  }

  record(v,dt){
    const speed=v.velocity.length();
    this.phase+=dt*4.6;
    this.speed=speed;
    const target=smooth(speed,11,52)*(v.boosting?1:.32*smooth(speed,44,98)*v.controls.throttle);
    this.thrust+=(target-this.thrust)*(1-Math.exp(-dt*(target>this.thrust?19:6)));
    this.first=(this.first+N-1)%N;
    const h=this.history[this.first];
    h.side.set(1,0,0).applyQuaternion(v.quaternion);
    h.up.set(0,1,0).applyQuaternion(v.quaternion);
    h.pos.set(0,v.vehicleMode==='truck' ? 0.39:.48,-2.34).applyQuaternion(v.quaternion).add(v.position);
    h.power=this.thrust;
    this.size=Math.min(N,this.size+1);
  }

  update(camera){
    let peak=0;
    for(let j=0;j<this.size;j++)peak=Math.max(peak,this.history[(this.first+j)%N].power);
    this.mesh.visible=peak>.02&&this.size>2;
    if(!this.mesh.visible)return;
    let i=0;
    const end=2*(this.size-1);
    for(let side=-1;side<=1;side+=2){
      for(let j=0;j<=STEPS;j++){
        const f=Math.min(j,end)*.5,k=Math.floor(f);
        const h=this.history[(this.first+k)%N],b=this.history[(this.first+Math.min(k+1,this.size-1))%N];
        const t=f/(N-1);
        const angle=t*(9.6+Math.min(19,this.speed*.16))+side*.23+Math.sin(t*19-this.phase)*.51;
        const roll=.16+1.04*(1-Math.exp(-t*7));
        const offset=side*(1.22+3.58*t+roll*Math.sin(angle));
        this.curve[j].lerpVectors(h.pos,b.pos,f-k)
          .addScaledVector(h.side,offset).addScaledVector(h.up,.78*t+roll*(.39-Math.cos(angle)));
      }
      for(let j=0;j<=STEPS;j++){
        const p=this.curve[j],t=j/STEPS;
        const h=this.history[(this.first+(j>>1))%N];
        const power=h.power*smooth(t,0,.088)*(1-smooth(t,.18,1))*smooth(end-j,0,5);
        this.view.subVectors(camera.position,p);
        this.edge.subVectors(this.curve[Math.min(j+1,STEPS)],this.curve[Math.max(j-1,0)])
          .cross(this.view).normalize().multiplyScalar(.142+1.28*t);
        for(let s=-1;s<=1;s+=2){
          this.coords.setXYZ(i,p.x+s*this.edge.x,p.y+s*this.edge.y,p.z+s*this.edge.z);
          this.params.setXYZ(i++,s,t,.58*power);
        }
      }
    }
    this.coords.needsUpdate=this.params.needsUpdate=true;
  }
}

// Only copy an already resolved colour buffer while a pressure front is
// crossing the lens. DOM instruments stay sharp. No permanent composer pass.
export class PressureLens {
  constructor(world){
    const mat=new THREE.ShaderMaterial({
      depthTest:false,depthWrite:false,transparent:true,blending:THREE.NoBlending,
      uniforms:{...lookUniforms,uFrame:{value:null},uNoise:{value:world.noise},
        uCenter:{value:new THREE.Vector2()},uAspect:{value:1},uAge:{value:0}},
      vertexShader:`
        varying vec2 vUv;
        void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
      `,
      fragmentShader:`
        uniform float uAge,uAspect;
        uniform sampler2D uFrame,uNoise;
        uniform vec2 uCenter;
        uniform vec4 uLight;
        varying vec2 vUv;
        void main(){
          vec2 scale=vec2(uAspect,1.);
          vec2 q=(vUv-uCenter)*scale;
          float r=length(q);
          vec2 axis=q/max(.001,r);
          float t=uAge, strength=1.-smoothstep(.26,1.,t);
          float radius=.028+t*(1.47-.48*t);
          float d=r-radius;
          float w=.034+.077*t;
          if(abs(d)>w*3.6 && t>.36)discard;
          vec4 air=texture2D(uNoise,axis*.41+q*.32+vec2(.19,t*.3));
          float edge=(d+.041*(air.r-.5))/w;
          float wave=exp(-edge*edge*1.31)*edge*2.12;
          float lens=wave-.42*exp(-pow(abs(edge+1.33),2.)*6.);
          vec2 uv=vUv+axis/scale*lens*strength*.026;
          vec3 col=texture2D(uFrame,uv).rgb;
          float mist=(.104*exp(-edge*edge*3.)+.33*exp(-abs(edge+.94)*1.45))
            *smoothstep(.14,.72,air.r+.22*air.b);
          mist+=.15*(1.-smoothstep(0.,.36,t))*smoothstep(.01,.54,r);
          vec3 steam=mix(vec3(.93,.97,1.),vec3(.71,.82,.94),uLight.x);
          gl_FragColor=vec4(mix(col,steam,mist*strength),1.);
        }`
    });
    const m=this.mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);
    m.renderOrder=9999;
    m.frustumCulled=false;
    this.point=new THREE.Vector3();
    m.onBeforeRender=renderer=>{
      const w=renderer.domElement.width,h=renderer.domElement.height;
      const frame=mat.uniforms.uFrame;
      if(frame.value?.image.width!==w || frame.value?.image.height!==h){
        frame.value?.dispose();
        frame.value=new THREE.FramebufferTexture(w,h);
        frame.value.magFilter=frame.value.minFilter=THREE.LinearFilter;
      }
      renderer.copyFramebufferToTexture(frame.value);
    };
    world.scene.add(m);
    this.reset();
  }

  reset(){this.age=1;this.mesh.visible=false;}
  fire(){this.age=0;}
  update(dt,v,camera){
    if(this.age>=1)return;
    this.age=Math.min(1,this.age+dt/.46);
    this.mesh.visible=this.age<1;
    camera.updateMatrixWorld();
    this.point.copy(v.position).project(camera);
    const u=this.mesh.material.uniforms;
    u.uCenter.value.set(.5+THREE.MathUtils.clamp(this.point.x,-.32,.32)*.5,
      .5+THREE.MathUtils.clamp(this.point.y,-.42,.24)*.5);
    u.uAspect.value=camera.aspect;
    u.uAge.value=this.age;
  }
}
