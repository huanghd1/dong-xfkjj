import {bytes,retryAsset} from './load.js';
import { touchDevice } from './device.js';
import * as THREE from 'three';
const V=THREE.Vector3;
export const NUMBERS=['14','77','92','31','06'];
let shared;
const path=n=>new URL('../assets/raptor'+n,import.meta.url).href;
async function geometryData(){
  const name=touchDevice?'-mobile':'';
  if (typeof DecompressionStream==='function') {
    try {
      const packed=await bytes(path(name+'.pack'));
      const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
      const result=await new Response(stream).arrayBuffer();
      const [vertices,indices]=new Uint32Array(result,0,2);
      if(vertices && indices && result.byteLength===40+vertices*44+indices*2)return result;
    } catch { /* The original uncompressed mesh also works on older WebKit. */ }
  }
  return retryAsset(()=>bytes(path(name+'.bin')));
}

// Geometry can fly as soon as it is decoded. The two paint maps bind later,
// sharing the same texture objects across all five aircraft.
function livery(name,flipY){
  const base=document.createElement('canvas');
  base.width=base.height=1;
  const ctx=base.getContext('2d');
  ctx.fillStyle='#bac1c6';ctx.fillRect(0,0,1,1);
  const tex=new THREE.Texture(base);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.flipY=flipY;tex.anisotropy=touchDevice?2:4;tex.needsUpdate=true;
  const loader=new THREE.ImageLoader();
  retryAsset(()=>loader.loadAsync(path(name))).then(image=>{
    tex.image=image;tex.needsUpdate=true;
  }).catch(()=>console.warn('Aircraft paint unavailable',name));
  return tex;
}
async function prototype(){
  const data=await geometryData();
  const paint=livery('-0.png',false),tail=livery('-1.png',true);
  const [count,n,...ranges]=new Uint32Array(data,0,10);
  const buffer=new THREE.InterleavedBuffer(new Float32Array(data,40,count*11),11);
  const g=new THREE.BufferGeometry();
  for(const [name,size,offset] of [['position',3,0],['normal',3,3],['uv',2,6],['color',3,8]])
    g.setAttribute(name,new THREE.InterleavedBufferAttribute(buffer,size,offset));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(data,40+count*44,n),1));
  for(let i=0;i<4;i++)g.addGroup(ranges[2*i],ranges[2*i+1],i);
  const body=(map,roughness,metalness)=>new THREE.MeshStandardMaterial({
    map,roughness,metalness,vertexColors:true,side:THREE.DoubleSide,envMapIntensity:1.18
  });
  const mats=[body(paint,.56,.32),body(tail,.55,.27),body(null,.57,.39),body(null,.14,.54)];
  mats[3].color.setRGB(.41,.52,.66);mats[3].envMapIntensity=1.9;
  // Fine, anti-aliased service seams and the greyer leading edge catch grazing sunlight.
  for(const m of [mats[0],mats[2]])m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 localPanel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPanel=position;');
    s.fragmentShader='varying vec3 localPanel;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 a=vec2(abs(localPanel.x),localPanel.z);
      vec2 grid=vec2(a.x*2.8,(a.y+.91*a.x)*1.48);
      vec2 fw=max(fwidth(grid),vec2(.0001));
      vec2 d=abs(fract(grid)-.5);
      vec2 seam=1.-smoothstep(fw*.13,fw*.94+vec2(.009),d);
      float f=(1.-smoothstep(.049,.27,fw.x))*(1.-smoothstep(1.9,3.4,a.y));
      diffuseColor.rgb*=1.-f*(seam.x*.21+seam.y*.14);
      diffuseColor.rgb*=.97+.045*sin(floor(grid.x+.5)*9.7+floor(grid.y+.5));
    `);
  };
  const jet=new THREE.Group(),bodyMesh=new THREE.Mesh(g,mats);
  bodyMesh.castShadow=bodyMesh.receiveShadow=true;
  jet.add(bodyMesh);
  // Recessed rectangular twin nozzles, one draw for the pair.
  const core=new THREE.PlaneGeometry(.59,.164).rotateY(Math.PI).translate(0,0,-4.81);
  const hot=new THREE.MeshBasicMaterial({color:0xffb374,side:THREE.DoubleSide});
  for(const s of [-1,1]){
    const o=new THREE.Mesh(core,hot);
    o.position.x=s*.404;jet.add(o);
  }
  for(const part of jet.children)part.layers.enable(2);
  return jet;
}
export function addDisplayCraft(mesh,i){
  const craft=mesh.displayCraft=new THREE.Group();
  craft.name='F-22 · '+NUMBERS[i];craft.visible=false;mesh.root.add(craft);
  shared??=prototype();
  craft.ready=shared.then(m=>{craft.add(m.clone());craft.loaded=true}).catch(e=>console.error('F-22',e));
}

// Bounded world-space smoke ribbons. Discard old samples as the formation
// turns. The two sides face the camera, even in a steep bank or side shot.
const N=68;
export class DisplayTrails{
  constructor(scene){
    this.history=Array.from({length:5},()=>Array.from({length:N},()=>new V()));
    this.head=0;this.count=0;this.tick=0;
    this.p=new V();this.eye=new V();this.side=new V();
    const geom=new THREE.BufferGeometry(),ix=[],uv=[],colors=[];
    const arr=this.arr=new THREE.BufferAttribute(new Float32Array(N*5*6),3);
    arr.setUsage(THREE.DynamicDrawUsage);
    const hues=[0xd5cfc9,0xf8f4ef,0xfaf9f7,0xe0edf6,0xc8dcee];
    for(let i=0;i<5;i++)for(let k=0;k<N;k++){
      const j=2*(i*N+k);
      if(k)ix.push(j-2,j-1,j,j,j-1,j+1);
      uv.push(-1,k/(N-1),1,k/(N-1));
      const col=new THREE.Color(hues[i]);colors.push(...col,...col);
    }
    geom.setAttribute('position',arr);
    geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geom.setAttribute('tint',new THREE.Float32BufferAttribute(colors,3));
    geom.setIndex(ix);
    this.strength={value:0};
    const material=new THREE.ShaderMaterial({
      uniforms:{intensity:this.strength},transparent:true,depthWrite:false,
      side:THREE.DoubleSide,forceSinglePass:true,
      vertexShader:`attribute vec3 tint;
        varying vec2 st; varying vec3 dye;varying vec3 w;
        void main(){ st=uv;dye=tint;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader:`uniform float intensity;
        varying vec2 st; varying vec3 dye;varying vec3 w;
        void main(){
          float ripple=sin(dot(w,vec3(.73,.44,.39)))+.54*sin(dot(w,vec3(1.18,.32,-.92)));
          float edge=st.x+.09*ripple;
          float a=exp(-4.3*edge*edge)*(1.-smoothstep(.04,1.,st.y))*(.49+.13*ripple);
          gl_FragColor=vec4(dye,a*intensity*smoothstep(0.,.03,st.y));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    this.mesh=new THREE.Mesh(geom,material);
    this.mesh.visible=false;this.mesh.frustumCulled=false;scene.add(this.mesh);
  }
  record(pilots){
    if(this.tick++%2)return;
    this.head=(this.head+1)%N;this.count=Math.min(N,this.count+1);
    for(let i=0;i<5;i++){
      const v=pilots[i];
      this.history[i][this.head].set(0,.01,-4.76).applyQuaternion(v.quaternion).add(v.position);
    }
  }
  render(camera,pilots,intensity){
    this.mesh.visible=intensity>.001&&this.count>=3&&camera.position.distanceToSquared(pilots[2].position)<1400**2;
    if(!this.mesh.visible)return;
    this.strength.value=intensity;
    const {arr,p,side,eye}=this;
    for(let i=0;i<5;i++){
      const row=this.history[i],v=pilots[i];
      for(let k=0;k<N;k++){
        const f=k/(N-1),b=(this.head+N-Math.min(k,this.count-1))%N;
        if(!k)p.set(0,.01,-4.76).applyQuaternion(v.quaternion).add(v.position);
        else p.copy(row[b]);
        const next=row[(b+N-1)%N];
        eye.subVectors(camera.position,p);
        side.subVectors(p,next).cross(eye).normalize().multiplyScalar(.46+f*4.3);
        const j=2*(i*N+k);
        arr.setXYZ(j,p.x-side.x,p.y-side.y,p.z-side.z);
        arr.setXYZ(j+1,p.x+side.x,p.y+side.y,p.z+side.z);
      }
    }
    arr.needsUpdate=true;
  }
}
