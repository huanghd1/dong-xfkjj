// Static obstacle index. Every cell owns all shapes within the largest
// query radius, including footprints crossing its edges. No per-step lists.
const CELL=72, empty=[];
const code=(x,z)=>x+512*z;
const hit={nx:0,nz:0,depth:0};
export class CollisionField {
  constructor(objects) {
    this.cells=new Map();
    for(const o of objects){
      o.cs=Math.cos(o.yaw||0);o.sn=Math.sin(o.yaw||0);
      const r=(o.halfX?Math.hypot(o.halfX,o.halfZ):o.radius)+7;
      for(let x=Math.floor((o.x-r)/CELL);x<=Math.floor((o.x+r)/CELL);x++)
        for(let z=Math.floor((o.z-r)/CELL);z<=Math.floor((o.z+r)/CELL);z++){
          const k=code(x,z);
          if(!this.cells.has(k))this.cells.set(k,[]);
          this.cells.get(k).push(o);
        }
    }
  }
  // Moving hulls share the obstacle index with the fixed piers. Reindex only
  // on a cell boundary, including the safety margin used by a warp landing.
  moveBoat(o){
    const r=o.radius+7;
    const x0=Math.floor((o.x-r)/CELL),x1=Math.floor((o.x+r)/CELL);
    const z0=Math.floor((o.z-r)/CELL),z1=Math.floor((o.z+r)/CELL);
    if(o.x0===x0&&o.x1===x1&&o.z0===z0&&o.z1===z1)return;
    for(const k of o.keys){
      const list=this.cells.get(k);
      const i=list.indexOf(o);
      if(i>=0)list.splice(i,1);
      if(!list.length)this.cells.delete(k);
    }
    o.keys.length=0;o.x0=x0;o.x1=x1;o.z0=z0;o.z1=z1;
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
      const k=code(x,z);
      if(!this.cells.has(k))this.cells.set(k,[]);
      this.cells.get(k).push(o);o.keys.push(k);
    }
  }

  near(x,z){return this.cells.get(code(Math.floor(x/CELL),Math.floor(z/CELL)))||empty;}
  blocked(x,y,z,r,buildingsOnly=false){
    for(const o of this.near(x,z)){
      if(buildingsOnly&&!o.building)continue;
      if(contact(o,x,y,z,r))return true;
    }
    return false;
  }

  // Clip the sight line against occupied floors, leaving the open space
  // below a bridge passable. Shorten immediately and let the chase spring
  // ease back to its normal length on exit.
  clipCamera(pos,cam){
    const dx=cam.x-pos.x,dy=cam.y-pos.y-.72,dz=cam.z-pos.z;
    const steps=Math.min(70,Math.ceil(Math.hypot(dx,dy,dz)/1.18));
    for(let i=1;i<=steps;i++){
      const t=i/steps;
      if(!this.blocked(pos.x+dx*t,pos.y+.72+dy*t,pos.z+dz*t,.61,true))continue;
      const f=Math.max(.01,(i-1)/steps);
      cam.set(pos.x+dx*f,pos.y+.72+dy*f,pos.z+dz*f);
      break;
    }
  }
}

// Closest point on an oriented box, or on an existing round prop.
// A centre inside a footprint is pushed to the nearest face.
export function contact(o,x,y,z,r){
  const pad=r<1 ? .3:.88;
  if(y+pad*2<o.minY||y-pad>Math.max(o.maxY??Infinity,o.tip||0,o.capTop||0))return null;
  let dx=x-o.x,dz=z-o.z,limit=r+o.radius;
  if(o.halfX){
    let w=o.halfX,d=o.halfZ;
    if(o.capTop!==undefined&&y-pad>o.maxY){
      if(y-pad>o.capTop)w=d=.78;
      else {w*=.69;d*=.69;}
    }
    const u=dx*o.cs-dz*o.sn,v=dx*o.sn+dz*o.cs;
    if(Math.abs(u)>=w+r||Math.abs(v)>=d+r)return null;
    let a=u-Math.max(-w,Math.min(w,u)),b=v-Math.max(-d,Math.min(d,v));
    if(a===0&&b===0){
      if(w-Math.abs(u)<d-Math.abs(v)){a=u<0?-1:1;hit.depth=r+w-Math.abs(u);}
      else {b=v<0?-1:1;hit.depth=r+d-Math.abs(v);}
      hit.nx=a*o.cs+b*o.sn;hit.nz=b*o.cs-a*o.sn;
      return hit;
    }
    dx=a*o.cs+b*o.sn;dz=b*o.cs-a*o.sn;limit=r;
  }
  const sq=dx*dx+dz*dz;
  if(sq>=limit*limit)return null;
  const distance=Math.sqrt(sq);
  hit.nx=distance?dx/distance:1;
  hit.nz=distance?dz/distance:0;
  hit.depth=limit-distance;
  return hit;
}
