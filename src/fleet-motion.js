import * as THREE from 'three';

// Hull axes are local -X forward and +Z across the beam. Travel and pitch
// use the same axis on the outbound and reverse legs, without turning in place.
export function createPatrol(s,i,yaw,scale){
  const spans=[372,454,425,318,390,486],legs=[53,61,59,51,57,69];
  const duration=legs[i],pause=3.2+.32*i,span=spans[i];
  const start=duration*(.25+.023*i);
  const fwd=new THREE.Vector3(-Math.cos(yaw),0,Math.sin(yaw));
  Object.assign(s,{yaw,scale,span,duration,pause,start,fwd,cycle:2*(duration+pause)});
}
export function movePatrol(s,time){
  const {duration,pause,span,start,fwd,phase,yaw,group}=s;
  const t=(time+start)%s.cycle;
  const reverse=t>=duration+pause;
  const elapsed=reverse?t-duration-pause:t;
  const f=Math.min(1,elapsed/duration);
  const u=reverse?1-f:f;
  // Cosine ramps give both legs a long steady middle, with a smooth hold
  // at each end. Initial phases place all six on their outbound leg.
  s.travel=-.5*span*Math.cos(Math.PI*u);
  s.speed=(reverse?-1:1)*Math.PI*.5*span/duration*Math.sin(Math.PI*f);
  if(f>=1)s.speed=0;
  group.position.set(s.baseX+fwd.x*s.travel,s.baseY+1.52*Math.sin(time*.156+phase)+.42*Math.sin(time*.23+2*phase),
    s.baseZ+fwd.z*s.travel);
  const bank=-.017+.014*Math.sin(time*.087+phase);
  const tilt=.004*Math.sin(time*.17+phase)-.00074*s.speed;
  group.rotation.set(bank,yaw,tilt,'YXZ');
}

// A soft penumbra projected along the actual sun direction. All six shadows
// share one small map, updated at 6 Hz. No extra scene or shadow draw calls.
export function fleetShade(world){
  const n=256, scale=n/6600, pixels=new Uint8Array(n*n);
  const texture=new THREE.DataTexture(pixels,n,n,THREE.RedFormat);
  texture.minFilter=texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  let last=-1,oldSun=0;
  world.updatePatrols=time=>{
    for(const s of world.skyCruisers)movePatrol(s,time);
    const sun=world.sunDirection;
    if(time>last&&time-last<1/6&&oldSun===sun.y)return;
    oldSun=sun.y;last=time;
    pixels.fill(0);
    for(const s of world.skyCruisers){
      const p=s.group.position,d=(p.y-5)/Math.max(.12,sun.y);
      const cx=(p.x-d*sun.x)*scale+n*.5,cz=(p.z-d*sun.z)*scale+n*.5;
      const length=55*s.scale*scale,beam=23*s.scale*scale;
      const r=length+4,f=s.fwd;
      for(let j=Math.max(0,Math.floor(cz-r));j<=Math.min(n-1,cz+r);j++)
        for(let i=Math.max(0,Math.floor(cx-r));i<=Math.min(n-1,cx+r);i++){
          const x=i+.5-cx,z=j+.5-cz;
          const a=(x*f.x+z*f.z)/length;
          const b=(z*f.x-x*f.z)/beam;
          const k=Math.max(0,1-Math.sqrt(a*a+b*b*(.91+Math.max(0,a)*1.83))*.77);
          pixels[j*n+i]=Math.max(pixels[j*n+i],Math.min(255,440*k));
        }
    }
    texture.needsUpdate=true;
  };
  return texture;
}
