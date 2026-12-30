import * as THREE from 'three';
import {leafTexture} from './textures.js';
import {cluster} from './visibility.js';
import {SUN} from './envmap.js';

function canopy(kind) {
  const xyz=[], uv=[], index=[];
  function strip(a,width,length,base,lift,bend,offset=0,steps=1){
    const c=Math.cos(a),s=Math.sin(a);
    for(let k=0;k<=steps;k++){
      const t=k/steps, r=offset+length*t, j=xyz.length/3;
      for (const side of [-1,1]){
        const w=side*width*.5;
        xyz.push(r*c-s*w,base+lift*t-bend*t*t,r*s+c*w);
        uv.push((side+1)*.5,t);
      }
      if(k)index.push(j-2,j-1,j,j,j-1,j+1);
    }
  }
  if(kind==='palm'){
    // Fronds mature outwards. The dry lower skirt falls steeply while the
    // shorter crown leaves stand upright. Different bends avoid a flat rosette.
    for(let i=0;i<14;i++){
      const rise=(i%5)*.25;
      const length=4.93-2.36*rise+.43*Math.sin(i*3.71);
      const lift=2.96+4.6*rise+.5*Math.sin(i*1.7);
      strip(i*2.39996,1.71+.59*(1-rise),length,-.22+rise*.41,
        lift,6.85-2.38*rise+.41*Math.cos(i*4.53),0,4);
    }
  }else if(kind==='pine'){
    for(let i=0;i<3;i++)strip(i*2.094,12,1.25,3.2,22-i*.65,0,-1.25);
    for(let i=0;i<3;i++)strip(i*2.094+.53,8.6,3.1,9,7,0,-3.1);
  }else if(kind==='broad'){
    for(let i=0;i<4;i++)strip(i*1.57,13.9,4.5,5,12-i*.6,0,-4);
    strip(.2,12,12,13,4,4,-6,2);
  }else{
    strip(0,1.7,.35,0,1.16,0);
    strip(1.57,2,-.24,0,.98,0);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function leaves(kind,clock){
  const mat=new THREE.MeshLambertMaterial({map:leafTexture(kind),alphaTest:kind==='grass' ? .29 : .34,side:THREE.DoubleSide});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uTime=clock;
    shader.uniforms.uSun={value:SUN};
    shader.vertexShader='uniform float uTime; uniform vec3 uSun; varying vec2 vLeaf;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      float phase=dot(root.xz,vec2(.035,-.058))+uTime*1.57;
      float wind=.65*sin(phase)+.35*sin(phase*1.78+position.z*.65);
      float weight=uv.y*uv.y;
      transformed.xz+=wind*weight*vec2(.051,.034)*clamp(length(position)*.44,1.,6.);
      float back=pow(max(dot(normalize(root-cameraPosition),uSun),0.),3.);
      vLeaf=vec2(.58+.49*uv.y,back);
    `);
    shader.fragmentShader='varying vec2 vLeaf;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec4 sprig=texture2D(map,vMapUv);
        diffuseColor.rgb*=sprig.rgb/max(.46,sprig.a);
        diffuseColor.a*=sprig.a;
      `)
      .replace('#include <normal_fragment_maps>',`
        normal=normalize(normal*.63 + mat3(viewMatrix)*vec3(0.,.72,0.));
      `)
      .replace('#include <opaque_fragment>',`
        outgoingLight=(outgoingLight+diffuseColor.rgb*(vec3(.29,.32,.22)+vLeaf.y*vec3(1.25,.82,.22))*(1.-.91*uLight.x))*vLeaf.x;
        #include <opaque_fragment>
      `);
  };
  return mat;
}

export function plantGroves(world,palms,reeds,pines,trees,rand) {
  const stems=[], grass=[...reeds], pebbles=[];
  const dummy=new THREE.Object3D(), tint=new THREE.Color();
  function batch(list,geo,material,place){
    if(!list.length)return;
    const inst=new THREE.InstancedMesh(geo,material,list.length);
    list.forEach((t,i)=>{
      dummy.rotation.set(0,0,0);
      dummy.scale.setScalar(1);
      tint.set(0xffffff);
      place(t,i);
      dummy.updateMatrix();
      inst.setMatrixAt(i,dummy.matrix);
      inst.setColorAt(i,tint);
    });
    world.scene.add(inst);
    const small=geo.attributes.position.count===8||!material.isMeshLambertMaterial;
    inst.userData.margin=small?7:50;
    inst.userData.fineCover=small;
    world.clusters.push(cluster(inst,small?440:Infinity,small?120:225));
  }
  for(const [kind,list] of [['pine',pines],['broad',trees],['palm',palms]]){
    const palm=kind==='palm', pine=kind==='pine';
    const low=new THREE.Color(palm?0x435d32:pine?0x263f33:0x3f502d);
    const high=new THREE.Color(palm?0x9f9e56:pine?0x738864:0x939750);
    batch(list,canopy(kind),leaves(kind,world.clock),t=>{
      const s=palm?t.h/13:t.s, h=palm?t.h:(pine?17:12)*s;
      const dx=palm?t.leanX*h:0,dz=palm?t.leanZ*h:0;
      stems.push({x:t.x,y:t.y,z:t.z,dx,dz,h,r:(palm ? .33 : .59)*s});
      tint.copy(low).lerp(high,t.hueShift??rand());
      dummy.position.set(t.x+dx,t.y+(palm?h-.15:-.6),t.z+dz);
      dummy.rotation.y=t.ry;
      dummy.scale.set(s*(.94+.26*rand()),palm?s:s*(.81+.35*rand()),s);
      world.shade(t.x,t.z,6.6*s,.52);
      world.shade(t.x-h*.37,t.z+h,9*s,.24);
      if(!pine||rand()<.5) {
        for(let i=0;i<3;i++){
          const x=t.x+(rand()-.5)*12, z=t.z+(rand()-.5)*12;
          if(world.getCityMask(x,z)>.25 && (Math.abs(x-36*Math.round((x-18)/36)-18)<3.8 ||
             Math.abs(z-36*Math.round((z-18)/36)-18)<3.8))continue;
          grass.push({x,z,y:world.getHeight(x,z),s:1+rand()*2.1,rot:rand()*6.28});
        }
      }
    });
  }
  for(let i=0;i<world.track.samples.length;i++){
    const t=world.track.samples[i];
    for (const sign of [-1,1]){
      const amount=t.x<0 ? 1 : 3;
      for(let j=0;j<amount;j++){
        const r=(36.9+rand()*9)*sign, d=rand()*14;
        const x=t.x+t.rx*r+t.tx*d, z=t.z+t.rz*r+t.tz*d;
        const y=world.getHeight(x,z);
        if(y<1.15) continue;
        grass.push({x,y,z,s:.64+rand()*1.21,rot:rand()*6.28,dry:t.x<0});
      }
    }
  }
  const trunk=new THREE.CylinderGeometry(.51,1,1,5,1,true).translate(0,.5,0);
  const up=new THREE.Vector3(0,1,0), dir=new THREE.Vector3();
  batch(stems,trunk,new THREE.MeshLambertMaterial({color:0x634735}),t=>{
    dummy.position.set(t.x,t.y-1.15,t.z);
    dir.set(t.dx,t.h+1.15,t.dz);
    dummy.scale.set(t.r,dir.length(),t.r);
    dummy.quaternion.setFromUnitVectors(up,dir.normalize());
    tint.multiplyScalar(.7+.48*rand());
  });
  const clear=grass.filter(g=>!world.shops.some(b=>Math.abs(g.x-b.x)<14&&Math.abs(g.z-b.z)<12));
  batch(clear,canopy('grass'),leaves('grass',world.clock),t=>{
    dummy.position.set(t.x,t.y-.22,t.z);
    dummy.rotation.y=t.rot;
    dummy.scale.setScalar(t.s);
    tint.set(t.dry?0xc8a15b:t.y<1.6 ? 0xa5a352 : 0x87924a).multiplyScalar(.69+.54*rand());
  });
  for(const t of reeds)for(let i=0;i<4;i++){
    const x=t.x+rand()*6-3,z=t.z+rand()*6-3;
    pebbles.push({x,z,y:world.getHeight(x,z)});
  }
  batch(pebbles,new THREE.IcosahedronGeometry(1,0),new THREE.MeshStandardMaterial({roughness:.56}),t=>{
    dummy.position.set(t.x,t.y-.025,t.z);
    const s=.13+rand()*.49;
    dummy.scale.set(1.46*s,s*.65,s);
    dummy.rotation.y=rand()*6.28;
    tint.set(0xb19b82).multiplyScalar(.41+rand()*.65);
  });
}
