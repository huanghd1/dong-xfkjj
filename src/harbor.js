import * as THREE from 'three';

const box=new THREE.BoxGeometry(1,1,1), disk=new THREE.CylinderGeometry(1,1,1,16);
const rail=new THREE.MeshStandardMaterial({color:0x517585,metalness:.49,roughness:.14,transparent:true,opacity:.64});
function part(parent,material,x,y,z,w,h,d,geometry=box){
  const o=new THREE.Mesh(geometry,material);
  o.position.set(x,y,z); o.scale.set(w,h,d); parent.add(o);
  return o;
}

export function addCityDetails(world,blocks,stone,metal,light){
  const made=new Set();
  blocks.forEach((b,i)=>{
    const {w,h,d}=b;
    const round=b.arc?disk:box;
    const scale=b.arc ? .5:1;
    const base=new THREE.Group();
    base.position.set(b.x,b.y,b.z);base.rotation.y=b.yaw;
    world.scene.add(base);
    part(base,metal,0,h,0,(w+.75)*scale,.88,(d+.75)*scale,round);
    if(i%7!==0||made.has(b))return;
    const partner=blocks.find(c=> !made.has(c)&&Math.abs(c.z-b.z)<5&&c.x-b.x>30&&c.x-b.x<47);
    if(!partner)return;
    made.add(b);made.add(partner);
    const y=Math.min(h,partner.h)*.58+b.y;
    const dx=partner.x-b.x;
    part(world.scene,rail,b.x+dx/2,y,b.z,dx,4.6,5);
    world.obstacles.push({x:b.x+dx/2,z:b.z,radius:dx*.5,halfX:dx*.5,halfZ:2.8,
      minY:y-2.75,maxY:y+2.75,building:true});
    for(let i=-2;i<=2;i++)part(world.scene,metal,b.x+dx/2+2*i,y,b.z,.19,4.6,5.16);
    for(const dy of [-2.4,2.4]) part(world.scene,metal,b.x+dx/2,y+dy,b.z,dx,.52,5.5);
  });
}

export function addQuay(world,city,shore,stone,metal,light){
  const q=new THREE.Group(), angle=city.seaAngle;
  q.position.set(city.x+Math.cos(angle)*shore,0,city.z+Math.sin(angle)*shore);
  q.rotation.y=-angle;
  world.scene.add(q);
  const reef=new THREE.DodecahedronGeometry(1,0);
  // The original quayside sat offshore in the northern bay. Anchor a long
  // promenade to dry ground and keep pedestrian lamps on the pavement.
  part(q,stone,-58,-.6,0,94,8.12,249);
  const pier=new THREE.Vector3(80,0,0).applyQuaternion(q.quaternion).add(q.position);
  world.decks.push({x:pier.x,z:pier.z,cs:Math.cos(angle),sn:Math.sin(angle),w:105,d:11,y:3.8});
  const walk=new THREE.Vector3(-58,0,0).applyQuaternion(q.quaternion).add(q.position);
  world.decks.push({x:walk.x,z:walk.z,cs:Math.cos(angle),sn:Math.sin(angle),w:47,d:124.5,y:3.46});
  // Ferry concourse with overlapping folded roofs and a clear central lane.
  for(const side of [-1,1]){
    const z=side*78;
    const center=new THREE.Vector3(-53,0,z).applyQuaternion(q.quaternion).add(q.position);
    if(!world.obstacles.some(o=>Math.hypot(center.x-o.x,center.z-o.z)<o.radius+34)){
      world.obstacles.push({x:center.x,z:center.z,yaw:-angle,halfX:11,halfZ:29,
        radius:29,maxY:17,building:true});
      part(q,metal,-53,4.3,z,24,1.7,63);
      part(q,rail,-53,9.4,z,20,8.7,58);
      part(q,stone,-54,9,z,14,8.1,53);
      part(q,light,-43.2,12.4,z,.2,.29,58);
      for(let i=-6;i<=6;i++){
        const at=z+i*4.66;
        for(const x of [-64,-42])part(q,stone,x,9,at,.57,10.1,.52);
        const roof=part(q,stone,-52,14.51+1.37*Math.sin(i*.88),at,28,.63,4.95);
        roof.rotation.x=-.22*Math.cos(i*.88);
        roof.rotation.z=.051;
      }
    }
    for(let i=0;i<5;i++){
      const x=-29,z=side*(21+20*i);
      part(q,stone,x,3.96,z,6,.94,12);
      part(q,metal,x,4.5,z,5.42,.22,11.42);
    }
  }
  for(let s=-1;s<=1;s+=2){
    for(let i=0;i<7;i++){
      const z=s*(18+16*i);
      part(q,metal,-17,6.72,z,.23,6.54,.23);
      part(q,metal,-16,10,z,2.21,.23,.36);
      part(q,light,-15.27,9.77,z,.86,.26,.48);
      part(q,metal,-12.1,4.13,z,.22,1.49,.22);
    }
    for(let i=0;i<17;i++){
      const x=-17+i*11.6;
      part(q,metal,x,4.35,10.42*s,.27,1.26,.27);
      part(q,light,x,5.07,10.42*s,.33,.17,.33);
    }
    part(q,metal,76,4.96,10.42*s,191,.116,.116);
  }
  for (const sign of [-1,1]){
    for(let i=0;i<4;i++)
      part(q,stone,-24+i*3,-.52-i*.55,sign*66,25,8,116);
    part(q,rail,-11.8,4.1,sign*67,.18,1.45,115);
    part(q,metal,-11.8,4.88,sign*67,.22,.13,115);
    for(let i=0;i<27;i++){
      const b=part(q,stone,Math.cos(i*2.2)*2,.14,sign*(13+i*4.15),3.1,1.65,2.87,reef);
      b.rotation.set(.74*Math.sin(i),i*1.89,sign*.34);
    }
    part(q,rail,76,4.46,sign*10.42,191,1.13,.13);
    for(let i=0;i<5;i++){
      const x=26+i*31;
      part(q,metal,x,.4,sign*20,3.6,1.5,22);
      part(q,metal,x,2,sign*31,.38,2.75,.38);
      part(q,light,x,3.5,sign*31,.68,.4,.68);
    }
  }
}

export function addBeam(world,tower,metal){
  part(tower,metal,0,33.6,0,4.7,1,4.7,disk);
  const band=new THREE.MeshStandardMaterial({color:0x9a3729,roughness:.46,metalness:.16});
  for(const y of [7.4,20.8,29.7]){
    const r=4.88-y*.0647;
    part(tower,band,0,y,0,1,1,1,new THREE.CylinderGeometry(r-.115,r+.115,3.6,24));
  }
  for(const y of [5,12,17,23,28])for(let j=0;j<4;j++){
    const a=j*Math.PI/2, r=4.81-y*.0647;
    part(tower,metal,Math.cos(a)*r,y,Math.sin(a)*r,.27,1.8,.94).rotation.y=-a;
  }
  for(let j=0;j<16;j++){
    const a=j*Math.PI*.125;
    part(tower,metal,Math.cos(a)*4.42,34.62,Math.sin(a)*4.42,.116,1.35,.116);
    if(j%2===0)part(tower,metal,Math.cos(a)*3.17,36.28,Math.sin(a)*3.17,.22,4.9,.22);
  }
  for(const y of [34.7,35.23])part(tower,metal,0,y,0,1,1,1,new THREE.TorusGeometry(4.42,.082,5,24)).rotation.x=1.571;
  part(tower,metal,0,42.94,0,.092,4.6,.092);
  const geo=new THREE.ConeGeometry(7,116,12,1,true).translate(0,-58,0).rotateZ(Math.PI/2);
  const lamp=new THREE.Mesh(geo,new THREE.ShaderMaterial({
    transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
    vertexShader:`varying float power;
      void main(){power=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying float power;
      void main(){gl_FragColor=vec4(1.,.82,.56,.16*power*power);}`
  }));
  lamp.position.y=36.2;
  tower.add(lamp);
  world.rotors.push(lamp);
}

export function addStreetlights(world){
  const pole=new THREE.MeshStandardMaterial({color:0x524942,metalness:.62,roughness:.38});
  const lamp=new THREE.MeshBasicMaterial({color:0xffe3bc});
  const path=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,0,0),new THREE.Vector3(0,10,0),new THREE.Vector3(-3.8,10,0));
  const bend=new THREE.TubeGeometry(path,8,.112,5,false);
  for(let i=0;i<world.track.samples.length;i+=6){
    const s=world.track.samples[i];
    if(s.x<380)continue;
    const side=i%12===0?1:-1;
    const x=s.x+s.rx*side*35.4,z=s.z+s.rz*side*35.4, y=world.getHeight(x,z);
    if(y<1)continue;
    const group=new THREE.Group();
    group.position.set(x,y-.6,z);
    group.rotation.y=Math.atan2(-s.rz*side,s.rx*side);
    group.add(new THREE.Mesh(bend,pole));
    part(group,lamp,-3.82,9.94,0,1.55,.16,.46);
    world.scene.add(group);
  }
}

// A single additive point batch for roadway lamps and warm harbour glints.
// No point lights or full-frame bloom passes are required.
export function makeHarborLights(world){
  const stars=[];
  for(let i=0;i<world.track.samples.length;i+=6){
    const s=world.track.samples[i];
    if(s.x<380)continue;
    const side=i%12===0?1:-1;
    const x=s.x+s.rx*side*35.4,z=s.z+s.rz*side*35.4, y=world.getHeight(x,z);
    if(y>=1)stars.push(x-s.rx*side*3.8,y+9.36,z-s.rz*side*3.8);
  }
  for(const c of world.cities){
    const co=Math.cos(c.seaAngle),sn=Math.sin(c.seaAngle);
    for(let d=c.radius*.5;d<1100;d+=25){
      if(world.getHeight(c.x+co*d,c.z+sn*d)>=.3)continue;
      for(let i=0;i<17;i++)for(const sign of [-1,1]){
        const u=d-17+i*11.6;
        stars.push(c.x+co*u-sn*sign*10.42,5.07,c.z+sn*u+co*sign*10.42);
      }
      stars.push(c.x+co*(d+178.5),39.7,c.z+sn*(d+178.5));
      break;
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
  const glow=new THREE.Points(geo,new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      varying float vFade;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(4600./max(1.,-p.z),3.,60.);
        vFade=1.-smoothstep(380.,2250.,-p.z);
      }`,
    fragmentShader:`
      varying float vFade;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.69,.38,vFade*(.98*exp(-r*r*390.)+.38*exp(-r*8.)));
      }`
  }));
  glow.renderOrder=2;
  return glow;
}
