import * as THREE from 'three';
import {cluster} from './visibility.js';

// Wind builds a long gentle stoss face, then deposits sand behind the crest.
// Keep race banks, freshwater margins and the harbour terraces untouched.
export function duneHeight(x,z,trackDistance,coast,biome,oasis){
  if(biome>.81||oasis>.18||coast<175||trackDistance<61)return 0;
  const {smoothstep:S}=THREE.MathUtils;
  const m=S(trackDistance,61,167)*S(coast,175,435)*(1-S(biome,.03,.81))*(1-S(oasis,.012,.18));
  const u=.858*x+.514*z,v=.858*z-.514*x;
  const crest=.031*u+1.16*Math.sin(.0094*v)+.46*Math.sin(.022*v+.005*u)+.73*Math.sin(.015*u-.003*v);
  const face=.5+.5*Math.sin(crest+.48*Math.cos(crest+.57));
  const twin=.5+.5*Math.sin(.052*u+.78*Math.sin(v*.019)+.56*Math.sin(u*.003+v*.046));
  return m*(face*face*(8.6+7.3*(.5+.5*Math.cos(.006*v-.002*u)))+2.1*twin*twin-1.1);
}

// Tileable, packed height gradient and quartz scatter. Two wind directions
// branch into short ripples. Mips suppress moire on distant dunes.
export function sandSkin(){
  const n=512,bytes=new Uint8Array(n*n*4),h=new Float32Array(n*n);
  const sin=Math.sin,cos=Math.cos,TAU=2*Math.PI;
  let seed=71767;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i++){
    const x=TAU*k/n,y=TAU*j/n;
    const spread=sin(2*x+y)*.37+.46*cos(2*y-x)+.28*sin(5*x-2*y)+.15*sin(8*y+3*x);
    const a=24*x+1.68*spread+1.5*sin(2*x-y)+.54*sin(7*y+x);
    const b=19*x+3*y+2.9*spread+.71*sin(4*y);
    const blend=.51+.244*sin(2*y-x)+.18*cos(5*x+2*y);
    const layer=blend*sin(a+.31*cos(a))+(1-blend)*sin(b+.52*cos(b));
    h[i]=layer*.82+.15*sin(2*a+spread)+.073*sin(3*b-4*y);
  }
  for(let j=0,i=0;j<n;j++)for(let k=0;k<n;k++,i++){
    const dx=h[j*n+((k+1)%n)]-h[j*n+((k+n-1)%n)];
    const dz=h[((j+1)%n)*n+k]-h[((j+n-1)%n)*n+k];
    bytes[4*i]=THREE.MathUtils.clamp(128-151*dx,0,255);
    bytes[4*i+1]=THREE.MathUtils.clamp(128-232*dz,0,255);
    bytes[4*i+2]=THREE.MathUtils.clamp(128+106*h[i],0,255);
    bytes[4*i+3]=Math.floor(256*rand());
  }
  const tex=new THREE.DataTexture(bytes,n,n);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.generateMipmaps=true;tex.anisotropy=4;
  tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

// Bounded patch of wind-eroded scree grouped at the foot of existing rocks.
export function talus(world,rocks,rand){
  const geo=new THREE.IcosahedronGeometry(1,0);
  const mat=new THREE.MeshStandardMaterial({roughness:.91,flatShading:true});
  const packed=new THREE.InstancedMesh(geo,mat,rocks.length*31);
  const tmp=new THREE.Object3D(),tint=new THREE.Color();
  let n=0;
  for(const r of rocks){
    world.shade(r.x,r.z,r.sx*1.91,.72);
    for(let k=0;k<31;k++){
      const radius=r.sx*(.68+rand()*2.83),theta=rand()*6.283;
      const x=r.x+Math.cos(theta)*radius,z=r.z+Math.sin(theta)*radius*.61;
      const y=world.getHeight(x,z);
      if(y<.75||world.track.queryField(x,z).dist<41)continue;
      const s=.112+rand()**3*Math.min(1.65,r.sx*.23);
      tmp.position.set(x,y+s*.036,z);tmp.rotation.set(.17*rand(),theta,.22*rand());
      tmp.scale.set(s*(1.21+.65*rand()),s*(.29+.33*rand()),s*.85);
      tmp.updateMatrix();packed.setMatrixAt(n,tmp.matrix);
      tint.setHex(k%3===1?0x8c5f42:0xaf845e).multiplyScalar(.48+.66*rand());
      packed.setColorAt(n++,tint);
      if(s>.56)world.shade(x,z,s*2.2,.41);
    }
  }
  packed.count=n;packed.receiveShadow=true;packed.userData.margin=6;
  world.scene.add(packed);world.clusters.push(cluster(packed,426,155));
}


// World-locked, finite tyre impressions. A 96 m sliding window moves by whole
// pixels and copies only overlapping rows when the subject crosses a cell.
export function wheelMarks(world){
  const n=384,r=4,pixels=new Uint8Array(n*n),scratch=pixels.slice();
  const map=new THREE.DataTexture(pixels,n,n,THREE.RedFormat);
  map.minFilter=map.magFilter=THREE.LinearFilter;map.needsUpdate=true;
  const origin=new THREE.Vector2(0,0);
  const ax=new Float32Array(10),az=new Float32Array(10);
  const prev=new Uint8Array(10);
  let ox=0,oz=0,tick=0,marked=false,owner=null;
  function shift(x,z){
    const dx=x-ox,dz=z-oz;
    ox=x;oz=z;origin.set(ox/r,oz/r);
    if(!marked)return;
    scratch.fill(0);
    if(Math.abs(dx)<n&&Math.abs(dz)<n){
      const start=Math.max(0,dx),w=n-Math.abs(dx);
      for(let row=Math.max(0,dz);row<Math.min(n,n+dz);row++){
        const a=row*n+start;
        scratch.set(pixels.subarray(a,a+w),a-dz*n-dx);
      }
    }
    pixels.set(scratch);map.needsUpdate=true;
  }
  function stamp(x,z){
    const a=x-ox,b=z-oz;
    if(a<2||b<2||a>=n-2||b>=n-2)return;
    for(let y=Math.floor(b)-1;y<=Math.floor(b)+1;y++)
      for(let i=Math.floor(a)-1;i<=Math.floor(a)+1;i++){
        const w=1.17-.72*((i+.5-a)**2+(y+.5-b)**2);
        if(w>0)pixels[i+n*y]=Math.max(pixels[i+n*y],Math.min(255,w*241));
      }
  }
  world.recordRuts=(list,focus)=>{
    if(owner!==list){prev.fill(0);owner=list;}
    if(focus.vehicleMode!=='truck'||focus.position.x>320||focus.overWater){
      prev.fill(0);return;
    }
    const x=Math.floor(focus.position.x*r),z=Math.floor(focus.position.z*r);
    if(Math.abs(x-ox-n/2)>58||Math.abs(z-oz-n/2)>58)shift(x-n/2,z-n/2);
    let dirty=false;
    for(let i=0;i<list.length;i++)for(let side=0;side<2;side++){
      const b=list[i],w=b.wheels[side+2],k=2*i+side;
      if(b.vehicleMode!=='truck'||!w.grounded||w.inWater||Math.abs(b.speed)<.6){prev[k]=0;continue;}
      const x=w.contactPoint.x*r,z=w.contactPoint.z*r;
      const dx=x-ax[k],dz=z-az[k];
      const count=Math.ceil(Math.hypot(dx,dz)*1.47);
      if(prev[k]&&count<43){
        for(let j=1;j<=count;j++)stamp(ax[k]+dx*j/count,az[k]+dz*j/count);
      }else stamp(x,z);
      prev[k]=1;ax[k]=x;az[k]=z;dirty=marked=true;
    }
    if(dirty&&tick++%2===0)map.needsUpdate=true;
  };
  return {uRuts:{value:map},uRutsAt:{value:origin}};
}
