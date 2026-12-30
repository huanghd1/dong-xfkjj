import * as THREE from 'three';

// Index each static surface by cell. Draw neighbouring visible cells in one
// range, sharing the vertex/index buffers with the original mesh. No per-frame
// geometry copies. The water index still points at the same six-index slots
// that refineSea patches near the camera.
export function tileRanges(mesh,tiles) {
  const source=mesh.geometry;
  const pool=[];
  function make(){
    const g=new THREE.BufferGeometry();
    for(const name in source.attributes)g.setAttribute(name,source.attributes[name]);
    g.setIndex(source.index);
    g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),21000);
    const part=new THREE.Mesh(g,mesh.material);
    part.frustumCulled=false;
    part.renderOrder=mesh.renderOrder;
    part.receiveShadow=mesh.receiveShadow;
    part.name='Surface sector';
    mesh.add(part);
    pool.push(part);
    return part;
  }
  source.setDrawRange(0,0);
  return frustum=>{
    let n=0,start=0,end=0;
    for(let i=0;i<=tiles.length;i++){
      const tile=tiles[i];
      if(tile && !tile.length)continue;
      if(tile && frustum.intersectsBox(tile.box)){
        if(end===0)start=tile.start;
        end=tile.start+tile.length;
      }else if(end){
        const part=pool[n]||make();
        n++;
        part.visible=true;
        part.geometry.setDrawRange(start,end-start);
        end=0;
      }
    }
    for(;n<pool.length;n++)pool[n].visible=false;
  };
}

// Compact visible clusters into the existing instance streams. The original
// arrays remain immutable so shadow refreshes can request the complete set.
export function cluster(mesh,reach=Infinity,cell=220) {
  const groups=new Map(),m=mesh.instanceMatrix,c=mesh.instanceColor;
  const mat=m.array.slice(),rgb=c?.array.slice();
  const radius=mesh.userData.margin||6;
  for(let i=0;i<mesh.count;i++){
    const x=mat[i*16+12],z=mat[i*16+14];
    const key=Math.floor(x/cell)*1024+Math.floor(z/cell);
    if(!groups.has(key))groups.set(key,{ids:[],box:new THREE.Box3(),visible:true});
    const g=groups.get(key);
    g.ids.push(i);
    g.box.expandByPoint(new THREE.Vector3(x,mat[i*16+13],z));
  }
  const chunks=[...groups.values()];
  for(const g of chunks)g.box.expandByScalar(radius);
  m.setUsage(THREE.DynamicDrawUsage);
  if(c)c.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled=false;
  return (frustum,pos,full,eco)=>{
    let changed=false;
    for(const g of chunks){
      const visible=(full&&mesh.castShadow)||
        (frustum.intersectsBox(g.box)&&g.box.distanceToPoint(pos)<reach*(eco ? .76:1));
      if(visible!==g.visible)changed=true;
      g.visible=visible;
    }
    if(!changed)return;
    let n=0;
    for(const g of chunks){
      if(!g.visible)continue;
      for(const i of g.ids){
        for(let k=0;k<16;k++)m.array[16*n+k]=mat[16*i+k];
        if(c)for(let k=0;k<3;k++)c.array[3*n+k]=rgb[3*i+k];
        n++;
      }
    }
    mesh.visible=n>0;
    mesh.count=n;
    if(!n)return;
    m.clearUpdateRanges();m.addUpdateRange(0,n*16);m.needsUpdate=true;
    if(c){c.clearUpdateRanges();c.addUpdateRange(0,n*3);c.needsUpdate=true;}
  };
}

export function prepareVisibility(world){
  const frustum=new THREE.Frustum(),matrix=new THREE.Matrix4();
  const surfaces=[tileRanges(world.mesh,world.landTiles),tileRanges(world.water,world.waterTiles)];
  return (camera,full,eco)=>{
    frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    world.collectYachts(frustum,camera.position);
    for(const render of surfaces)render(frustum);
    for(const render of world.clusters)render(frustum,camera.position,full,eco);
  };
}
