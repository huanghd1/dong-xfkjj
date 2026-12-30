import { touchDevice } from './device.js';
import * as THREE from 'three';

// Bake rigid transforms into one indexed buffer per material. Preserve hard edges,
// UV seams and mirrored parts. Source geometries can still be shared by clones.
function join(parts, lines) {
  let verts = 0, indices = 0;
  for (const { geometry: g } of parts) {
    verts += g.attributes.position.count;
    indices += g.index?.count ?? g.attributes.position.count;
  }
  const pos = new Float32Array(3 * verts);
  const nrm = lines ? null : new Float32Array(3 * verts);
  const tex = lines ? null : new Float32Array(2 * verts);
  const ix = verts > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  let base = 0, w = 0;
  for (const { geometry: g, matrix: m } of parts) {
    const { position, normal, uv } = g.attributes;
    nm.getNormalMatrix(m);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(m).toArray(pos, (base+i)*3);
      if (normal && nrm) v.fromBufferAttribute(normal, i).applyNormalMatrix(nm).toArray(nrm,(base+i)*3);
      if (uv && tex) {
        tex[(base+i)*2] = uv.getX(i);
        tex[(base+i)*2+1] = uv.getY(i);
      }
    }
    const flip = !lines && m.determinant() < 0;
    const count = g.index?.count ?? position.count;
    for (let j=0; j<count; j++) {
      const k = flip ? (j%3===0 ? j+1 : j%3===1 ? j-1 : j) : j;
      ix[w++] = base + (g.index ? g.index.getX(k) : k);
    }
    base += position.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  if (nrm) geo.setAttribute('normal',new THREE.BufferAttribute(nrm,3));
  if (tex) geo.setAttribute('uv',new THREE.BufferAttribute(tex,2));
  geo.setIndex(new THREE.BufferAttribute(ix,1));
  return geo;
}

export function bake(root, skip = new Set(), expand = false) {
  const bins = new Map(), local = new THREE.Matrix4();
  function walk(o, parent) {
    if (skip.has(o) || !o.visible || o.isSprite) return;
    o.updateMatrix();
    const m = new THREE.Matrix4().multiplyMatrices(parent, o.matrix);
    if ((o.isMesh || o.isLineSegments) && !Array.isArray(o.material) && (!o.isInstancedMesh || expand)) {
      if (!bins.has(o.material)) bins.set(o.material, []);
      const list = bins.get(o.material);
      if (o.isInstancedMesh) {
        for (let i=0; i<o.count; i++) {
          o.getMatrixAt(i,local);
          list.push({ object:o, geometry:o.geometry, matrix:m.clone().multiply(local) });
        }
      } else list.push({ object:o, geometry:o.geometry, matrix:m });
    }
    for (const child of o.children) walk(child, m);
  }
  const identity = new THREE.Matrix4();
  for (const child of root.children) walk(child,identity);
  const merged = [];
  for (const [material,list] of bins) {
    if (list.length < 2 && !expand) continue;
    const lines = list[0].object.isLineSegments;
    const geometry = join(list,lines);
    const mesh = lines ? new THREE.LineSegments(geometry,material) : new THREE.Mesh(geometry,material);
    mesh.castShadow = list.some(p=>p.object.castShadow);
    mesh.receiveShadow = list.some(p=>p.object.receiveShadow);
    for (const {object} of list) object.removeFromParent();
    root.add(mesh);
    merged.push(mesh);
  }
  return merged;
}

// Keep the original suspension, steering and wheel rotation nodes as drivers.
// Their identical meshes are rendered together in the local frame of the truck.
export function batchTruck(truck) {
  const rig = truck.group;
  const dynamic = new Set([truck.rearAxleMesh, truck.rearDiffMesh,truck.driveshaftMesh,...truck.flameCones]);
  const bins = new Map();
  for (const w of truck.wheelNodes) {
    dynamic.add(w.steerPivot);
    dynamic.add(w.shockGroup);
    dynamic.add(w.armMesh);
    for (const object of [...w.spinGroup.children, ...w.shockGroup.children, w.armMesh]) {
      if (!bins.has(object.material)) bins.set(object.material,[]);
      bins.get(object.material).push(object);
    }
  }
  bake(rig,dynamic);
  const parts = [];
  for (const [material,objects] of bins) {
    // Spokes and arms use the same steel but different geometry.
    const kinds = new Map();
    for (const o of objects) {
      const key = o.geometry.type+':'+JSON.stringify(o.geometry.parameters);
      if (!kinds.has(key)) kinds.set(key,[]);
      kinds.get(key).push(o);
    }
    for (const group of kinds.values()) {
      const source = group[0];
      const inst = new THREE.InstancedMesh(source.geometry, material, group.length);
      inst.castShadow = source.castShadow;
      inst.receiveShadow = source.receiveShadow;
      inst.boundingSphere = new THREE.Sphere(new THREE.Vector3(),5);
      inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      rig.add(inst);
      for (const o of group) o.visible=false;
      parts.push({inst,group});
    }
  }
  truck.flameMat.forceSinglePass = true;
  const m = new THREE.Matrix4();
  return () => {
    for (const w of truck.wheelNodes) {
      w.steerPivot.updateMatrix();
      w.spinGroup.updateMatrix();
      w.shockGroup.updateMatrix();
    }
    for (const {inst,group} of parts) {
      for(let i=0; i<group.length; i++) {
        const o=group[i];
        o.updateMatrix();
        m.copy(o.matrix);
        for(let p=o.parent; p!==rig; p=p.parent) m.premultiply(p.matrix);
        inst.setMatrixAt(i,m);
      }
      inst.instanceMatrix.needsUpdate=true;
    }
    for (const o of truck.flameCones) o.visible = truck.flameMat.uniforms.uOpacity.value > 0.001;
  };
}

// Render every visible ship from the same buffers. Keep the original deck lights,
// engines, ribs and glass. Only the ship transform changes at runtime.
export function batchFleet(scene, terrain, racers) {
  const ships = terrain.skyCruisers.map(s=>s.group).concat(racers.map(m=>m.chassis.children[0]));
  const template = ships[0];
  const sprites = template.children.filter(c=>c.isSprite);
  // At small projected sizes retain the actual hull, deck silhouette,
  // thruster discs and upper works. Drop interior ribs, lit rivets and vanes.
  const coarse=template.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&
    ['BufferGeometry','CircleGeometry'].includes(o.geometry.type));
  const farGeo=join(coarse.map(o=>{o.updateMatrix();return {geometry:o.geometry,matrix:o.matrix}}),false);
  const farMat=new THREE.MeshStandardMaterial({color:0x53616c,metalness:.58,roughness:.34,side:THREE.DoubleSide});
  const distant=new THREE.InstancedMesh(farGeo,farMat,ships.length);
  distant.frustumCulled=false;distant.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(distant);
  const layers = bake(template,new Set(),true);
  const batches = [];
  for (const s of ships) s.clear();
  for (const layer of layers) {
    if (layer.isLineSegments) {
      for (const s of ships) {
        s.userData.outline=layer.clone();
        s.add(s.userData.outline);
      }
      continue;
    }
    const mat = layer.material;
    if (mat.isShaderMaterial) {
      mat.vertexShader = mat.vertexShader
        .replace('modelViewMatrix * vec4(position','modelViewMatrix * instanceMatrix * vec4(position')
        .replace('normalMatrix * normal','normalMatrix * mat3(instanceMatrix) * normal');
      mat.forceSinglePass=true;
    }
    const mesh = new THREE.InstancedMesh(layer.geometry,mat,ships.length);
    if(mat.transparent && mat.isMeshPhysicalMaterial) {
      mesh.castShadow=true;
      mesh.layers.enable(2);
    }
    mesh.frustumCulled=false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    batches.push(mesh);
  }
  const spriteMat = sprites[0].material;
  const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1), new THREE.MeshBasicMaterial({
    map:spriteMat.map, transparent:true, opacity:spriteMat.opacity,
    blending:THREE.AdditiveBlending, depthWrite:false
  }),ships.length*sprites.length);
  halo.frustumCulled=false;
  scene.add(halo);
  for (const m of racers) m.flameMat.forceSinglePass=true;
  const frustum = new THREE.Frustum(), sphere = new THREE.Sphere(), mat = new THREE.Matrix4();
  const p = new THREE.Vector3(), size = new THREE.Vector3();
  return camera => {
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(mat.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    let n=0, h=0, f=0;
    for(const m of racers) for(const o of m.flameCones) o.visible=m.flameMat.uniforms.uOpacity.value>0.001;
    for (const ship of ships) {
      if (!ship.parent.visible) continue;
      ship.updateWorldMatrix(true,false);
      const scale = ship.matrixWorld.getMaxScaleOnAxis();
      sphere.center.setFromMatrixPosition(ship.matrixWorld);
      sphere.radius=58*scale;
      if (!frustum.intersectsSphere(sphere))continue;
      const ratio=sphere.radius*camera.projectionMatrix.elements[5]/Math.max(1,camera.position.distanceTo(sphere.center));
      const far=ratio<(touchDevice ? (ship.userData.coarse ? .39:.32) :
        (ship.userData.coarse ? .158:.133));
      ship.userData.coarse=far;
      if(ship.userData.outline)ship.userData.outline.visible=!far;
      if(far){
        distant.setMatrixAt(f++,ship.matrixWorld);
        continue;
      }
      for(const b of batches) b.setMatrixAt(n,ship.matrixWorld);
      for (const s of sprites) {
        p.copy(s.position).applyMatrix4(ship.matrixWorld);
        size.copy(s.scale).multiplyScalar(scale);
        halo.setMatrixAt(h++,mat.compose(p,camera.quaternion,size));
      }
      n++;
    }
    for(const b of batches) { b.count=n; b.instanceMatrix.needsUpdate=true; }
    distant.count=f;distant.visible=f>0;distant.instanceMatrix.needsUpdate=true;
    halo.count=h; halo.instanceMatrix.needsUpdate=true;
  };
}

export function animateInstances(scene, objects) {
  const mesh = new THREE.InstancedMesh(objects[0].geometry,objects[0].material,objects.length);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for (const o of objects) o.removeFromParent();
  scene.add(mesh);
  let first=true;
  return () => {
    for(let i=0;i<objects.length;i++) {
      objects[i].updateMatrix();
      mesh.setMatrixAt(i,objects[i].matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
    if(first){mesh.computeBoundingSphere(); mesh.boundingSphere.radius+=6;first=false;}
  };
}
