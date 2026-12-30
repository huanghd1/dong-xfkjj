import * as THREE from 'three';
import { cluster } from './visibility.js';

// The façade atlas represents 12 bays by 32 storeys. Keep window spacing
// consistent between penthouses and tall blocks. Non-instanced landmarks
// carry their own metric UVs.
export function curtainWall(mat,world){
  mat.onBeforeCompile=shader=>{
    shader.uniforms.clockCity=world.clock;
    shader.uniforms.uCityNoise={value:world.noise};
    shader.vertexShader='varying vec3 vBlock,vWindow;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec2 facade=uv;
      vWindow=(modelMatrix*vec4(position,1.)).xyz;
      vBlock=vec3(0.);
      #ifdef USE_INSTANCING
        vec3 ext=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vWindow=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        vec3 origin=instanceMatrix[3].xyz;
        vBlock=fract(vec3(.0137,.0619,.0349)*origin.xzx+origin.zxz*.031);
        float span=mix(ext.x,ext.z,abs(normal.x));
        float bays=max(4.,floor(span/(1.67+.54*vBlock.y)+.5));
        float floors=max(1.,floor(ext.y/(3.24+.42*vBlock.x)+.5));
        facade=(uv*vec2(bays,floors)+floor(vBlock.xy*vec2(12.,32.)))/vec2(12.,32.);
      #endif
      vMapUv=facade;
      vBumpMapUv=facade;
      vRoughnessMapUv=facade;
      vMetalnessMapUv=facade;
      vEmissiveMapUv=facade;
    `);
    shader.fragmentShader='uniform sampler2D uCityNoise; uniform float clockCity; varying vec3 vBlock,vWindow;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        vec3 rn=normalize(normal*mat3(viewMatrix));
        vec3 refl=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
        float glass=(1.-smoothstep(.24,.54,roughnessFactor))*(1.-smoothstep(.72,.94,abs(rn.y)));
        float elev=clamp(refl.y+.11,0.,1.);
        vec3 sky=mix(vec3(.24,.34,.39),vec3(.026,.12,.224),smoothstep(.0,.62,elev));
        vec2 az=refl.xz/(.31+abs(refl.y));
        vec4 cloud=texture2D(uCityNoise,az*.21+vBlock.xy*.014);
        sky+=vec3(.24,.204,.159)*smoothstep(.49,.7,cloud.r);
        sky=mix(sky,vec3(.61,.398,.234),.37*(1.-uLight.y)*(1.-smoothstep(.05,.45,elev)));
        vec3 ground=mix(vec3(.021,.047,.054),vec3(.073,.094,.103),cloud.b);
        vec3 tint=mix(vec3(.57,.8,.91),vec3(1.,.83,.66),vBlock.z*vBlock.z);
        vec3 mirror=mix(ground,sky,smoothstep(-.08,.11,refl.y));
        vec2 bay=fract(vMapUv*vec2(12.,32.));
        float nearPane=1.-smoothstep(90.,360.,length(vViewPosition));
        float louver=.84+.16*smoothstep(.02,.17,bay.y);
        vec2 paneUV=vMapUv*vec2(12.,32.);
        float office=texture2D(uCityNoise,floor(paneUV)*.083+vBlock.xy).b;
        vec3 officeTint=mix(vec3(.68,.73,.8),vec3(1.06,.95,.77),office);
        outgoingLight*=mix(1.,.48+.45*office,glass*nearPane*.49);
        // Planar panes reflect more of the sky at a grazing angle. Keep the
        // vertical seals and the overhang of the sill legible at close range.
        float glance=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
        float inset=smoothstep(.0,.066,min(bay.x,1.-bay.x))*smoothstep(.0,.18,1.-bay.y);
        float rebate=mix(1.,.74+.26*inset,nearPane);
        outgoingLight*=mix(1.,rebate,glass);
        outgoingLight+=mirror*tint*glass*mix(.70,1.13,office)*louver*rebate*
          (.8+.87*glance)*(1.-.953*uLight.x);
        outgoingLight+=totalEmissiveRadiance*officeTint*glass*uLight.x*.44;
        if(uLight.x>.5){
          // Broken highlights travel across individual panes, never across entire floor rings.
          float cycle=clockCity*.48;
          float key=dot(vWindow.xz,vec2(.72,.48));
          float blade=key*.064+vWindow.y*.019+cycle*.76+2.15*vBlock.x;
          float sweep=pow(max(0.,cos(blade)),12.);
          float tide=pow(max(0.,cos(.014*key-cycle*.83+.012*vWindow.y)),4.);
          float gates=smoothstep(.33,.83,office)*(.43+.57*nearPane);
          float facet=smoothstep(.11,.92,abs(dot(rn.xz,vec2(.68,.73))));
          float pane=glass*.6+.4*(1.-smoothstep(.51,.89,abs(rn.y)));
          float flash=(.18+.82*tide)*sweep*(.48+gates)*pane*(.49+.51*facet);
          float veil=pow(max(0.,cos(.018*key+cycle*.55+refl.x*1.19)),6.);
          vec3 hue=mix(vec3(.155,.408,.87),vec3(.82,.91,1.),.5+.5*cos(cycle*.41+key*.013));
          float tower=smoothstep(34.,131.,vWindow.y);
          outgoingLight+=hue*(flash*(.24+.82*tower)+veil*.041*glass);
          outgoingLight+=vec3(.096,.14,.21)*tower*glass*(.4+.6*office);
        }
        #include <opaque_fragment>
      `);
  };
}

// Joined rings let each city have its own silhouette, setbacks and roofline.
// Each point along a ring gets a separate height on the sloping sail.
function loft(group,material,sides,levels,phase=0){
  const p=[],tex=[],index=[];
  function point(l,i){
    const a=phase+2*Math.PI*i/sides;
    return [l[1]*Math.cos(a)+(l[3]||0),l[0]+(l[4]||0)*Math.sin(a),l[2]*Math.sin(a)];
  }
  for(let i=0;i<sides;i++)for(let k=1;k<levels.length;k++){
    const a=point(levels[k-1],i),b=point(levels[k-1],i+1),c=point(levels[k],i),d=point(levels[k],i+1);
    const n=p.length/3;
    p.push(...a,...b,...c,...d);
    const u=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[2]-b[2])/1.95))/12;
    tex.push(0,a[1]/110,u,b[1]/110,0,c[1]/110,u,d[1]/110);
    index.push(n,n+2,n+1,n+1,n+2,n+3);
  }
  const roof=levels.at(-1);
  for(let i=0;i<sides;i++){
    const n=p.length/3;
    p.push(roof[3]||0,roof[0],0,...point(roof,i+1),...point(roof,i));
    tex.push(0,0,0,0,0,0);
    index.push(n,n+1,n+2);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(tex,2));
  geo.setIndex(index);geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,material));
}
const cube=new THREE.BoxGeometry(1,1,1);
function piece(parent,mat,x,y,z,w,h,d){
  const m=new THREE.Mesh(cube,mat);
  m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m;
}
export function landmark(group,id,H,glass,steel,dark,light){
  piece(group,dark,0,1,0,46,9,46);
  piece(group,steel,0,6,0,47,.9,47);
  if(id===0){
    const rings=[[-6,22,23],[H*.34,21,22,1],[H*.66,16,19,4],[H*.84,12,15,7],[H*.966,6.5,11,10,17]];
    loft(group,glass,20,rings);
    for(const i of [1,2,3,4]){
      const [y,x,z,o,s]=rings[i];
      loft(group,steel,20,[[y-1.7,x+.85,z+.85,o,s],[y+.05,x+.85,z+.85,o,s]]);
      loft(group,i===4?light:dark,20,[[y+.11,x+.77,z+.77,o,s],[y+.65,x+.77,z+.77,o,s]]);
    }
    for(let i=0;i<20;i+=2){
      const a=i*Math.PI/10;
      let prev;
      for(const l of rings){
        const pos=new THREE.Vector3((l[1]+.5)*Math.cos(a)+(l[3]||0),l[0]+(l[4]||0)*Math.sin(a),(l[2]+.5)*Math.sin(a));
        if(prev){
          const mid=prev.clone().lerp(pos,.5);
          const fin=piece(group,steel,mid.x,mid.y,mid.z,.64,pos.distanceTo(prev)+.14,.91);
          fin.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),pos.clone().sub(prev).normalize());
        }
        prev=pos;
      }
    }
    piece(group,steel,10,H*.995,0,.73,54,.73);
    piece(group,light,10,H*.995+27,0,1.1,1.4,1.1);
  }else if(id===1){
    for(const sign of [-1,1]){
      const wing=new THREE.Group();
      wing.position.z=sign*14;
      group.add(wing);
      const top=sign===1?H:H*.83;
      loft(wing,glass,8,[[-5,19,10],[top*.61,16,10,-1],[top,13,8,-4]],Math.PI/8);
      for(const y of [.27,.61,.98])piece(wing,steel,-2,y*top,0,34,1.5,19);
      piece(wing,dark,-4,top+.6,0,25,1.3,15);
      piece(wing,light,-4,top+1.4,0,25,.36,15);
    }
    for(const y of [.26,.73]){
      piece(group,dark,-1,H*y,0,14,8,19);
      for(const dy of [-4,4])piece(group,steel,-1,H*y+dy,0,15,.66,19);
      piece(group,light,6.05,H*y,0,.2,.56,18);
    }
  }else{
    for(let i=0;i<6;i++){
      const y=i*H/6,w=21-i*1.9,d=23-i*2.1;
      loft(group,glass,12,[[y,w,d,-i*1.4],[y+H/6,w,d,-i*1.4]],Math.PI/12);
      loft(group,steel,12,[[y+H/6-1.8,w+1,d+1,-i*1.4],[y+H/6+.25,w+1,d+1,-i*1.4]],Math.PI/12);
    }
    piece(group,dark,-7,H+1.2,0,14,2.3,14);
    piece(group,light,-7,H+2.45,0,14,.34,14);
  }
}

// Low-cost, distance-limited streetscape. Materials are shared across all
// districts. Fine geometry doesn't redraw into the dynamic shadow maps.
export function districtDetails(world,blocks,stone,metal,light){
  const trim=new THREE.MeshStandardMaterial({color:0xc8bdac,metalness:.48,roughness:.42});
  const lobby=new THREE.MeshStandardMaterial({color:0x244454,metalness:.51,roughness:.23});
  lobby.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 vShop;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vShop=vec2(uv.x*12.,uv.y);
    `);
    shader.fragmentShader='varying vec2 vShop;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float frame=smoothstep(.018,.061,abs(fract(vShop.x)-.5));
      float shade=.14+.24*(1.-smoothstep(.12,.28,vShop.y));
      float shelf=smoothstep(.64,.69,vShop.y)*(1.-smoothstep(.71,.74,vShop.y));
      float inside=step(.21,fract(floor(vShop.x)*.32))*(.49+.15*sin(vShop.x*3.));
      outgoingLight+=vec3(.054,.11,.137)*frame*(1.-uLight.x);
      outgoingLight+=vec3(.71,.432,.19)*(shade+inside+shelf*.41)*frame*(.027+.56*uLight.x);
      #include <opaque_fragment>
    `);
  };
  const bronze=new THREE.MeshStandardMaterial({color:0x75513b,roughness:.52,metalness:.52});
  const bins=new Map(),dummy=new THREE.Object3D();
  let b,cs,sn;
  function unit(mat,x,y,z,w,h,d,turn=0){
    dummy.position.set(b.x+x*cs+z*sn,b.y+y,b.z+z*cs-x*sn);
    dummy.rotation.set(0,b.yaw+turn,0);
    dummy.scale.set(w,h,d);dummy.updateMatrix();
    if(!bins.has(mat))bins.set(mat,[]);
    bins.get(mat).push(dummy.matrix.clone());
  }
  for(let i=0;i<blocks.length;i++){
    b=blocks[i];cs=Math.cos(b.yaw);sn=Math.sin(b.yaw);
    const {w,d,h,style,arc}=b;
    const cap=b.cap||0;
    // Twin sidewalk luminaires and protected tree beds clear of the road.
    const px=13.85;
    for(const sign of [-1,1]){
      unit(metal,px,2.81,sign*10,.15,6.33,.15);
      unit(metal,px+.6,5.97,sign*10,1.43,.17,.22);
      unit(light,px+1.04,5.815,sign*10,.77,.14,.37);
      unit(stone,px,.2,sign*6,1.87,.53,3.98);
      unit(bronze,px,.54,sign*6,1.64,.27,3.78);
    }
    const accent=style===0?bronze:style===1?metal:trim;
    // Recessed retail glazing behind stone piers, entrance canopy and cornice.
    unit(lobby,0,2.05,0,w+.95,4.55,d+.95);
    unit(stone,0,.12,0,w+1.55,.38,d+1.55);
    unit(accent,0,4.49,0,w+1.43,.39,d+1.43);
    unit(trim,0,4.91,0,w+1.8,.46,d+1.8);
    for(const side of [-1,1]){
      for(let col=-2;col<=2;col++){
        unit(stone,side*(w*.5+.52),2.2,col*d*.245,.48,4.42,.54);
        unit(stone,col*w*.245,2.2,side*(d*.5+.52),.54,4.42,.48);
      }
      unit(accent,side*(w*.5+1.18),3.6,0,1.95,.32,6);
      unit(light,side*(w*.5+1.86),3.44,0,.18,.12,5.9);
      for(const j of [-1,1])unit(trim,side*(w*.5+.54),1.8,j*1.29,.25,3.5,.22);
      if(!arc){
        if(style===0 || style===3){
          for(let j=-1;j<=1;j++){
            unit(accent,side*(w*.5+.23),h*.5+2,j*d*.44,.49,h-4,.78);
            unit(accent,j*w*.44,h*.5+2,side*(d*.5+.23),.78,h-4,.49);
          }
        }else{
          for(let y=11;y<h-2;y+=style===1?7.1:14.2){
            if(side===1)unit(accent,0,y,0,w+1,.49,d+1);
          }
        }
      }
    }
    // Rooftop services, recessed plant deck and louvres.
    const W=cap?w*.66:w,D=cap?d*.66:d,Y=h+cap;
    if(!arc||cap)unit(trim,0,Y+.15,0,W+.48,.53,D+.48);
    if(cap){
      unit(accent,0,h+.59,0,W+1,1.3,D+1);
      for(const z of [-1,1])unit(accent,0,Y+1.17,z*D*.45,W,.98,.22);
    }
    for(let k=0;k<2;k++){
      const x=(k-.5)*W*.36;
      unit(stone,x,Y+1.08,0,W*.27,1.62,D*.36);
      unit(metal,x,Y+1.98,0,W*.24,.23,D*.32);
      for(const dz of [-.09,0,.09])unit(trim,x,Y+2.11,D*dz,W*.23,.09,.13);
    }
  }
  for(const [mat,transforms] of bins){
    const mesh=new THREE.InstancedMesh(cube,mat,transforms.length);
    transforms.forEach((m,i)=>mesh.setMatrixAt(i,m));
    mesh.userData.margin=mat===trim||mat===bronze||mat===metal?62:9;
    mesh.userData.fineCover=true;
    mesh.name='Street and roof details';
    world.scene.add(mesh);
    world.clusters.push(cluster(mesh,720,105));
  }
}
