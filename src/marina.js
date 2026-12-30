import { touchDevice } from './device.js';
import {surge} from './surge.js';
import * as THREE from 'three';
import {finish} from './seafront.js';
import {bake} from './batches.js';

const V=THREE.Vector3;
const TAU=2*Math.PI;
const {smoothstep:smooth}=THREE.MathUtils;

// Longitudinal hull sections. The waterline narrows into a high flared bow.
// The launch, deck house and pilothouse use the same section loft.
function loft(lines){
  const g=new THREE.BufferGeometry(),pos=[],ix=[];
  for(const [x,w0,w1,base,top] of lines){
    const i=pos.length/3;
    pos.push(x,base,-w0,x,top,-w1,x,top,w1,x,base,w0);
    if(!i)continue;
    for(let j=0;j<4;j++){
      const a=i+j,b=i+(j+1)%4;
      ix.push(a-4,b-4,b,a-4,b,a);
    }
  }
  const n=pos.length/3-4;
  ix.push(0,2,1,0,3,2,n,n+1,n+2,n,n+2,n+3);
  // Hard edges on the chines keep the white boot stripe separate from
  // the darker lower paint, even when the sun is near the horizon.
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);
  const flat=g.toNonIndexed();flat.computeVertexNormals();return flat;
}
function yachtModel(world){
  const root=new THREE.Group();
  const keel=new THREE.MeshStandardMaterial({color:0x1e3442,roughness:.43,metalness:.23,side:THREE.DoubleSide});
  const box=new THREE.BoxGeometry(),sphere=new THREE.SphereGeometry(1,10,6);
  const white=finish(world,'enamel',{color:0xf0f3f0,roughness:.295,metalness:.14,side:THREE.DoubleSide});
  const glass=finish(world,'windscreen',{color:0x233e50,roughness:.134,metalness:.56,side:THREE.DoubleSide,envMapIntensity:1.95});
  const teak=finish(world,'wood',{color:0xa7774a,roughness:.68,side:THREE.DoubleSide});
  const rail=new THREE.MeshStandardMaterial({color:0xb3c2c6,roughness:.27,metalness:.8});
  const glow=new THREE.MeshBasicMaterial({color:0xffdfaa,toneMapped:false});
  const put=(mat,x,y,z,w=1,h=1,d=1,geo=box)=>{
    const o=new THREE.Mesh(geo,mat);
    o.position.set(x,y,z);o.scale.set(w,h,d);
    o.castShadow=o.receiveShadow=mat!==glow;root.add(o);
    return o;
  };
  const section=(mat,pts)=>put(mat,0,0,0,1,1,1,loft(pts));
  const sides=[[-10,2.04,2.36,1.18],[-8.1,2.42,2.79,1.47],[-3,2.67,2.93,1.54],
    [2,2.61,2.94,1.62],[5.45,2.23,2.69,1.82],[8.34,1.15,1.86,2.16],[10.2,.11,.76,2.47],[10.96,.013,.033,2.63]];
  section(keel,sides.map(([x,b,t,h])=>[x,b*.79,b,-1.42,.29+h*.12]));
  section(white,sides.map(([x,b,t,h])=>[x,b,t,.27+h*.12,h]));
  section(rail,sides.map(([x,b,t,h])=>[x,t+.015,t+.03,h-.075,h-.013]));
  section(teak,sides.map(([x,b,t,h])=>[x,t,t,h,h+.075]));
  section(white,[[-6,2.32,2.24,1.47,2.91],[-3,2.45,2.39,1.48,2.96],[2.65,2.43,2.13,1.56,3.04],[5.86,1.66,1.48,1.86,2.38]]);
  section(glass,[[-6.08,2.37,2.17,2.86,4.13],[-3.1,2.46,2.25,2.89,4.21],[2.93,2.28,1.98,2.91,4.23],[4.78,1.92,1.85,2.69,3.02]]);
  section(white,[[-7.63,2.42,2.32,4.05,4.28],[-1.37,2.55,2.41,4.13,4.5],[2.94,2.16,2.09,4.14,4.43]]);
  section(glass,[[-3.4,1.79,1.62,4.46,5.24],[.57,1.85,1.55,4.42,5.29],[1.88,1.52,1.39,4.42,4.58]]);
  put(white,-1.97,5.28,0,5.14,.14,3.68);
  put(white,-10.5,.45,0,1.65,.27,4.29);
  put(teak,-10.49,.62,0,1.73,.12,4.19);
  put(white,-8.28,1.84,0,.64,.61,3.83);
  put(white,6.72,2.16,0,2.32,.33,2.62).rotation.z=.11;
  put(white,-2.45,5.92,0,.28,1.4,.21).rotation.z=.31;
  put(glass,-2.6,6.68,0,1.89,.13,.35);
  put(rail,-2.68,7.2,0,.047,1.65,.047);
  put(glow,-2.68,8.08,0,.12,.15,.12);
  for(const s of [-1,1]){
    put(rail,-4.72,4.89,s*1.73,.064,.83,.069);
    put(rail,-3.65,5.32,s*1.86,3.76,.071,.072);
    put(rail,-3.65,5.1,s*1.86,3.76,.042,.042);
    put(rail,-1.89,4.9,s*1.86,.065,.98,.062);
    put(rail,-3.6,4.9,s*1.86,.065,.98,.062);
    put(rail,-5.45,4.9,s*1.86,.065,.98,.062);
    put(white,-3.12,5.69,s*1.16,.38,.42,.38,sphere);
    put(white,-5.81,3.49,s*2.25,.24,1.36,.16).rotation.z=-.32;
    for(let i=0;i<4;i++){
      put(white,-4+i*1.87,3.55,s*(2.36-i*.031),.09,1.25,.14).rotation.z=.28;
      put(glass,-4.28+i*2.18,1.04,s*2.775,1.78,.37,.17);
    }
    put(glow,-2.15,2.97,s*2.44,6.95,.046,.039);
    put(teak,-7.22,2.24,s*2.31,2.36,.11,.51);
    for(let k=0;k<3;k++){
      put(rail,-8.74+k*.85,2.27,s*2.26,.06,.92,.061);
    }
    put(rail,-8.03,2.71,s*2.26,1.92,.075,.075);
    put(white,-7.22,1.91,s*2.31,2.36,.58,.45);
    put(rail,-6.53,3.18,s*2.15,.092,2.01,.098);
    put(rail,-7.53,3.18,s*2.15,.092,2.01,.098);
    put(white,-4.13,4.64,s*1.86,2.32,.62,.21);
    put(rail,-7.14,2.62,s*2.34,2.38,.069,.073);
    put(glow,-6.96,4.025,s*1.87,1.21,.04,.07);
    for(let i=0;i<3;i++)put(rail,-4.34+2.4*i,5.11,s*1.58,.062,.79,.09);
    for(let k=2;k<=6;k++){
      const [x,,w,h]=sides[k], [a,,b,c]=sides[k-1];
      put(rail,x,h+.41,s*w,.047,.83,.047);
      const line=put(rail,(a+x)/2,(c+h)/2+.81,s*(w+b)/2,Math.hypot(x-a,h-c,w-b),.058,.058);
      line.rotation.set(0,-Math.atan2(s*(w-b),x-a),Math.atan2(h-c,x-a),'YXZ');
    }
  }
  put(keel,-6.06,2.36,0,.13,1.34,3.28);
  for(const z of [-1.42,0,1.42])put(rail,-6.22,2.92,z,.083,2.31,.076);
  put(keel,-10.1,1.16,0,.15,.64,3.94);
  for(let k=0;k<4;k++)put(white,-10.06+k*.29,.75+.17*k,0,.36,.19,1.44);
  return bake(root,new Set(),true);
}

// The deck and keel share the yacht's local +X axis and waterline so the
// collision hull, visible wake and spray have the same coordinates.
function offshore(world){
  const root=new THREE.Group(),box=new THREE.BoxGeometry();
  const skin=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.36,metalness:.29,side:THREE.DoubleSide});
  const glass=finish(world,'windscreen',{color:0x253749,roughness:.12,metalness:.64,side:THREE.DoubleSide,envMapIntensity:1.9});
  const colors=[];
  function add(col,geo,x=0,y=0,z=0){
    const o=new THREE.Mesh(geo,col===glass?glass:skin);
    if(col!==glass){
      const c=new THREE.Color(col);
      for(let i=0;i<geo.attributes.position.count;i++)colors.push(c.r,c.g,c.b);
    }
    o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;root.add(o);return o;
  }
  const white=0xe8e9e8,carbon=0x172533,steel=0x485d70,silver=0xa7b1b8,navy=0x205470;
  const line=[[-9.1,2.38,1.58],[-5,2.83,1.83],[1,2.92,2.01],[5.6,2.17,2.3],[9,.97,2.52],[11,.03,2.73]];
  const section=(col,pts)=>add(col,loft(pts));
  section(carbon,line.map(([x,w,h])=>[x,.13*w,.89*w,-1.6,h-.91]));
  section(white,line.map(([x,w,h])=>[x,.89*w,w,h-.93,h]));
  section(navy,line.map(([x,w,h])=>[x,.934*w,.996*w,h-.61,h-.16]));
  section(silver,line.map(([x,w,h])=>[x,w,w*1.01,h-.13,h+.04]));
  section(white,line.map(([x,w,h])=>[x,w,.75*w,h+.04,h+.21]));
  section(glass,[[-5.7,2.28,1.89,1.98,2.24],[-3.7,2.29,1.68,2.08,3.39],[.35,2.37,1.53,2.17,3.56],[3.9,1.57,1.4,2.35,2.44]]);
  section(steel,[[-4.8,1.47,1.34,2.7,2.97],[-3.71,1.81,1.71,3.35,3.51],[.37,1.61,1.54,3.52,3.65],[1.4,1.36,1.21,3.14,3.23]]);
  function part(c,x,y,z,w,h,d,angle=0){const m=add(c,box,x,y,z);m.scale.set(w,h,d);m.rotation.z=angle;return m}
  for(const s of [-1,1]){
    part(carbon,-9.63,.8,s*.97,1.4,2.91,1.31,-.17);
    part(steel,-9.82,2.23,s*.97,1.45,.69,1.25,-.14);
    part(silver,-10.3,2.35,s*.97,.56,.19,1.33);
    part(white,-2.73,2.74,s*1.99,.25,1.69,.12,-.42).rotation.x=-s*.39;
    part(steel,-6.65,2.04,s*.96,2.27,.41,1.71);
    for(let j=0;j<5;j++)part(carbon,-7.41+j*.36,2.26,s*.96,.14,.04,1.29);
    part(silver,4.14,2.57,s*1.37,3.38,.09,.088,.083);
  }
  const all=bake(root,new Set(),true);
  all.find(m=>m.material===skin).geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  return all;
}

function circuit(world,cx,cz,angle,rx,rz,count,speed,offset,direction=1,scales=[1,.81,1.13]){
  const cs=Math.cos(angle),sn=Math.sin(angle);
  const curve=new THREE.CatmullRomCurve3(Array.from({length:24},(_,i)=>{
    const t=TAU*i/24,x=rx*Math.cos(t),z=rz*Math.sin(t);
    return new V(cx+cs*x-sn*z,0,cz+sn*x+cs*z);
  }),true);
  curve.arcLengthDivisions=360;
  const points=curve.getSpacedPoints(120);
  for(const p of points){
    if(world.getHeight(p.x,p.z)>-1.36)return false;
    for(const deck of world.decks){
      const x=p.x-deck.x,z=p.z-deck.z;
      if(Math.abs(x*deck.cs+z*deck.sn)<deck.w+14&&Math.abs(z*deck.cs-x*deck.sn)<deck.d+14)return false;
    }
  }
  const path={curve,length:curve.getLength(),speed:speed*direction,points};
  world.cruises.push(path);
  for(let i=0;i<count;i++)world.yachts.push({
    path,phase:offset+i/count,scale:scales[i%scales.length],position:new V(),heading:new V()
  });
  return true;
}
function wave(x,z,t,shore){
  return shore*(surge(x,z,t)+.78*Math.sin((x*.894+z*.447)*.037-t*.62)+.34*Math.sin((z*.877-x*.48)*.063-t*.84)+
    .21*Math.sin((x*.33+z*.944)*.094-t*1.19)+.327*Math.sin((x*.736-z*.677)*.055-t*.731)
    +.178*Math.sin((x*.981+z*.194)*.123-t*1.095));
}

export function buildYachts(world,spots){
  world.cruises=[];world.yachts=[];
  // Each circuit has its own arc-length clock. Spacing stays constant even
  // through the tighter turn at the end of a breakwater.
  circuit(world,2403,96,.02,105,39,3,12.4,.315,-1,[1.19,.83,1.02]);
  circuit(world,2510,-428,-.18,102,63,2,17,.1);
  circuit(world,2494,695,.4,68,184,3,19,.2,-1);
  for(const c of world.cities.slice(1)){
    const cs=Math.cos(c.seaAngle),sn=Math.sin(c.seaAngle);
    const pier=world.decks[world.cities.indexOf(c)*2];
    for(let d=272;d<=540;d+=30)
      if(circuit(world,pier.x+cs*d,pier.z+sn*d,c.seaAngle,72,189,3,16,.19))break;
  }
  const first=world.yachts.length;
  function sprint(cx,cz,a,w,d,count,speed,phase,dir){
    const n=world.yachts.length;
    if(!circuit(world,cx,cz,a,w,d,count,speed,phase,dir,[.52,.46,.49]))return;
    for(let i=n;i<world.yachts.length;i++)world.yachts[i].fast=true;
  }
  sprint(2584,48,-.018,48,320,3,34,.265,1);
  sprint(2825,-215,.011,62,630,3,39,.41,-1);
  for(const city of world.cities.slice(1)){
    const a=city.seaAngle;
    sprint(city.x+Math.cos(a)*823,city.z+Math.sin(a)*823,a,70,252,2,32,.33,1);
  }
  world.sprinters=world.yachts.slice(first);
  world.underway=world.yachts.length;
  for(const s of spots){
    if(world.cruises.some(route=>route.points.some(p=>Math.hypot(s.x-p.x,s.z-p.z)<37)))continue;
    if(world.decks.some(o=>Math.abs((s.x-o.x)*o.cs+(s.z-o.z)*o.sn)<o.w+13&&
       Math.abs((s.z-o.z)*o.cs-(s.x-o.x)*o.sn)<o.d+13))continue;
    if(world.yachts.some(b=>!b.path&&Math.hypot(s.x-b.position.x,s.z-b.position.z)<32))continue;
    world.yachts.push({...s,position:new V(s.x,0,s.z),heading:new V(Math.cos(s.yaw),0,-Math.sin(s.yaw))});
  }
  const boats=world.yachts, pose=new THREE.Object3D();
  const makeLayer=(parts,fast)=>parts.map(o=>{
    const mesh=new THREE.InstancedMesh(o.geometry,o.material,boats.length);
    mesh.name=fast?'Offshore racing':'Harbour launches';mesh.fast=fast;mesh.frustumCulled=false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow=o.castShadow;mesh.receiveShadow=o.receiveShadow;
    mesh.layers.enable(2);
    world.scene.add(mesh);return mesh;
  });
  const layers=[...makeLayer(yachtModel(world),false),...makeLayer(offshore(world),true)];
  const ahead=new V(),back=new V(),axis=new V(),eye=new V();
  const horizon=new THREE.Sphere(new V(),19);
  const visible=[],racing=[],near=[];
  for(const b of boats){
    b.pose=new THREE.Matrix4();
    b.hit={x:0,z:0,halfX:9.6*b.scale,halfZ:2.73*b.scale,radius:10.4*b.scale,
      minY:-1,maxY:5,building:true,boat:true,keys:[]};
    b.roll=0;
  }
  world.syncBoats=time=>{
    for(const b of boats){
      const {path,position:p,heading:f,scale:k}=b;
      let turn=0;
      if(path){
        const t=b.phase+time*path.speed/path.length,delta=2*Math.sign(path.speed)/path.length;
        path.curve.getPointAt(t-Math.floor(t),p);
        path.curve.getPointAt(t+delta-Math.floor(t+delta),ahead);
        path.curve.getPointAt(t-delta-Math.floor(t-delta),back);
        f.subVectors(ahead,back).normalize();
        axis.addVectors(ahead,back).addScaledVector(p,-2);
        turn=(-axis.x*f.z+axis.z*f.x)*.25;
      }
      const shore=smooth(-world.getHeight(p.x,p.z),.18,8);
      const front=wave(p.x+7*f.x,p.z+7*f.z,time,shore),rear=wave(p.x-7*f.x,p.z-7*f.z,time,shore);
      const ramp=surge(p.x,p.z,time);
      const kick=b.fast?Math.max(0,ramp+.31*Math.sin(time*4.1+b.phase*23)-.41)*shore:0;
      const pitch=Math.atan2(front-rear,14)+(b.fast?.082+.084*kick:path ? .026:0);
      p.y=(front+rear)*.5+.056*Math.sin(time*1.45+b.phase*9)+(b.fast?.165+kick*.63:path ? .097:0);
      b.splash=b.fast?Math.min(1.5,kick*1.93):0;
      b.roll=.026*Math.sin(time*1.04+b.phase*18)-Math.atan(turn*(b.fast?2.35:.94));
      pose.position.copy(p);pose.rotation.set(b.roll,-Math.atan2(f.z,f.x),pitch,'YXZ');
      pose.scale.setScalar(k);pose.updateMatrix();b.pose.copy(pose.matrix);b.turn=turn;
      const hit=b.hit;
      hit.x=p.x;hit.z=p.z;hit.maxY=p.y+5.31*k;
      hit.cs=f.x;hit.sn=-f.z;
      world.field?.moveBoat(hit);
    }
  };
  world.collectYachts=(frustum,camera)=>{
    visible.length=racing.length=near.length=0;
    eye.copy(camera);
    for(const b of boats){
      const d=b.position.distanceToSquared(eye);
      b.dist=d;
      if(b.path&&d<610*610)near.push(b);
      horizon.center.copy(b.position);horizon.radius=14*b.scale;
      if(d<1780**2&&frustum.intersectsSphere(horizon))(b.fast?racing:visible).push(b);
    }
    for(const m of layers){
      const group=m.fast?racing:visible;
      m.count=group.length;m.visible=m.count>0;
      if(!m.count)continue;
      for(let i=0;i<m.count;i++)m.setMatrixAt(i,group[i].pose);
      m.instanceMatrix.needsUpdate=true;
    }
    near.sort((a,b)=>a.dist-b.dist);
    const u=world.water.material.uniforms;
    const n=u.uBoats.value=Math.min(touchDevice?3:5,near.length);
    for(let i=0;i<n;i++){
      const b=near[i],p=b.position,h=b.heading;
      u.uLaunch.value[i].set(p.x,p.z,h.x,h.z);
      u.uBend.value[i].set(b.turn,b.scale,Math.abs(b.path.speed),1-smooth(Math.sqrt(b.dist),350,610));
    }
  };
  world.syncBoats(0);
}
