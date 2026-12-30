import * as THREE from 'three';
import {cluster} from './visibility.js';

// Near-field surface detail in metres. One world-space noise atlas supplies
// stains in plaster, pores in concrete, roughness and seams in timber.
export function finish(world,kind,base={}){
  const mat=new THREE.MeshStandardMaterial({roughness:.72,...base});
  const type={stucco:0,wood:1,roof:2,glass:3,concrete:4,enamel:5,windscreen:6}[kind];
  mat.defines={SHORE_MATERIAL:type};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uSalt={value:world.noise};
    shader.vertexShader='varying vec3 vShore;varying vec3 vShoreLocal;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 q=vec4(position,1.);
      vShoreLocal=position;
      #ifdef USE_INSTANCING
        q=instanceMatrix*q;
        vShoreLocal*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      #endif
      vShore=(modelMatrix*q).xyz;`);
    shader.fragmentShader='uniform sampler2D uSalt; varying vec3 vShore;varying vec3 vShoreLocal;\n'+shader.fragmentShader
      .replace('#include <map_fragment>', `
        #include <map_fragment>
        vec3 loc=vShoreLocal;
        vec2 surf=vec2(vShore.x+vShore.z*.84,vShore.y+vShore.z*.24-vShore.x*.21);
        float clarity=1.-smoothstep(58.,260.,length(vViewPosition));
        vec4 coarse=texture2D(uSalt,surf*.0312);
        vec4 grain=texture2D(uSalt,surf*.27);
        float rub=coarse.g-.5;
        float stain=.09*rub+.19*(grain.g-.5)*clarity;
        float ledge=1.-smoothstep(.1,2.88,vShore.y);
        #if SHORE_MATERIAL==0 || SHORE_MATERIAL==4
          vec2 tile=vec2(vShore.x+vShore.z,vShore.y)*vec2(.39,.96);
          tile.x+=.5*mod(floor(tile.y),2.);
          vec2 gap=abs(fract(tile)-.5);
          float joint=smoothstep(.469,.497,max(gap.x,gap.y));
          vec4 aged=texture2D(uSalt,vec2(surf.x*.125,vShore.y*.016));
          diffuseColor.rgb*=1.+stain-.22*ledge-.14*aged.r;
          #if SHORE_MATERIAL==4
            diffuseColor.rgb*=1.-.22*joint*clarity-.22*ledge*(.3+aged.r);
          #endif
        #elif SHORE_MATERIAL==1
          vec2 plank=loc.xz+loc.y*vec2(.42,1.);
          float slat=plank.y/.215;
          vec4 knot=texture2D(uSalt,plank*vec2(.058,.88));
          float gap=smoothstep(.435,.493,abs(fract(slat)-.5));
          float tone=fract(sin(floor(slat)*4.3)*191.);
          diffuseColor.rgb*=.85+.29*tone+.4*(knot.g-.5)+stain-gap*.43*clarity;
        #elif SHORE_MATERIAL==2
          vec2 tiled=loc.xz*vec2(3.3,4.8);
          float lip=smoothstep(.36,.48,abs(fract(tiled.x)-.5));
          float cap=cos(tiled.y*6.2832);
          diffuseColor.rgb*=.92+stain*1.6+clarity*(.095*cap-.24*lip);
        #elif SHORE_MATERIAL==5
          diffuseColor.rgb*=1.+.45*stain;
        #endif
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        #if SHORE_MATERIAL!=3 && SHORE_MATERIAL!=6
          float fine=SHORE_MATERIAL==5 ? .009 : .079;
          normal=normalize(normal+vec3(grain.ba-.5,0.)*clarity*fine);
        #endif
      `).replace('#include <opaque_fragment>',`
        #if SHORE_MATERIAL==3 || SHORE_MATERIAL==6
          vec3 ref=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
          float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
          vec3 sky=mix(vec3(.059,.107,.133),vec3(.36,.52,.64),smoothstep(-.48,.27,ref.y));
          vec2 ray=ref.xz/(.2+abs(ref.y));
          float clouds=smoothstep(.37,.736,texture2D(uSalt,ray*.115).r);
          sky+=clouds*vec3(.32,.236,.158);
          #if SHORE_MATERIAL==6
            float cabin=step(.76,loc.y)*step(loc.y,4.74);
            float strip=fract(loc.x*.66+loc.z*.12);
            float lamp=.028+.33*smoothstep(.15,.41,strip)*(1.-smoothstep(.79,.95,strip));
            float blinds=.58+.42*step(.12,fract(loc.y*6.8));
            outgoingLight+=sky*(.12+.21*rim)*(1.-.95*uLight.x);
            outgoingLight+=vec3(1.,.58,.21)*uLight.x*lamp*cabin*blinds;
          #else
            // A recessed window, narrow Venetian blinds and pools of warm light.
            float along=loc.z+loc.x*.13;
            float bay=fract(along*.6667+.5);
            float slot=fract((loc.y+.24)*7.7);
            float curtain=smoothstep(.042,.23,bay)*(1.-smoothstep(.8,.98,bay));
            float louvre=.49+.51*smoothstep(.07,.26,slot);
            float lamp=clamp(.86-.28*abs(loc.y-.34),.24,.99);
            float room=.31+.69*smoothstep(.21,.76,.14*coarse.g+.39+.16*sin(floor(along*.6667+.5)*2.6));
            float blind=mix(.94,louvre,smoothstep(.07,.87,loc.y+.45));
            float counter=1.-.86*smoothstep(.41,.52,-loc.y);
            float depth=(.33+.67*curtain)*lamp*room*blind*counter;
            outgoingLight*=.74;
            outgoingLight+=sky*(.124+.39*rim)*(1.-.92*uLight.x);
            outgoingLight+=vec3(.9,.467,.18)*depth*(.088+.81*uLight.x);
          #endif
        #elif SHORE_MATERIAL==5
          float seam=smoothstep(.468,.499,abs(fract(loc.x*.43)-.5));
          outgoingLight+=vec3(.043,.071,.093)*(1.-uLight.x)*(.66+coarse.r);
          outgoingLight*=1.-.15*seam*clarity;
          outgoingLight+=vec3(.018,.035,.048)*uLight.x;
        #elif SHORE_MATERIAL==0 || SHORE_MATERIAL==1
          float porch=exp(-.36*abs(vShore.y-3.9));
          outgoingLight+=vec3(.101,.049,.015)*porch*uLight.x*(.51+coarse.r);
        #endif
        #include <opaque_fragment>
      `);
  };
  return mat;
}

function signAtlas(){
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=512;
  const ctx=canvas.getContext('2d');
  const words=['海 岸 咖 啡    /    CAFÉ','灯 塔 旅 店    /    INN','帆 船 俱 乐 部','渔 人 餐 厅    /    FISH','浪 花 潜 店    /    DIVE','海 风 商 店    /    SHOP','游 艇 码 头    /    PIER','蓝 湾 民 宿    /    BAY'];
  ctx.fillStyle='#14232a';ctx.fillRect(0,0,512,512);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 30px "Microsoft YaHei",sans-serif';
  words.forEach((word,i)=>{
    ctx.fillStyle='#fbe4b7';ctx.fillText(word,256,i*64+33);
    ctx.fillStyle='#bc995c';ctx.fillRect(16,i*64+4,480,2);ctx.fillRect(16,i*64+58,480,2);
  });
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const mat=new THREE.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffc27a});
  mat.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      float row=mod(floor(abs(instanceMatrix[3].x)+.5),8.);
      vMapUv.y=(vMapUv.y+row)/8.;
      vEmissiveMapUv=vMapUv;
    `);
  };
  return mat;
}

function gable(){
  // Solid triangular attic with a gap-free joint under the two roof slabs.
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute([
    -.5,0,-.5, .5,0,-.5, 0,1,-.5, -.5,0,.5, .5,0,.5, 0,1,.5
  ],3));
  geo.setIndex([0,2,1,3,4,5,0,1,4,0,4,3,2,0,3,2,3,5,1,2,5,1,5,4]);
  const shape=geo.toNonIndexed();shape.computeVertexNormals();return shape;
}

export function addSeafront(world){
  const stone=finish(world,'stucco'),wood=finish(world,'wood'),roof=finish(world,'roof'),
    panes=finish(world,'glass',{metalness:.46,roughness:.19}),
    concrete=finish(world,'concrete'),sign=signAtlas();
  const metal=new THREE.MeshStandardMaterial({metalness:.58,roughness:.36});
  const cloth=new THREE.MeshStandardMaterial({roughness:.83,side:THREE.DoubleSide});
  const warm=new THREE.MeshBasicMaterial({color:0xffdfaa,toneMapped:false});
  const box=new THREE.BoxGeometry(),prism=gable(),boulder=new THREE.DodecahedronGeometry(.5,0);
  const disc=new THREE.CylinderGeometry(.5,.5,1,10),shade=new THREE.ConeGeometry(.5,1,10,1,true);
  const plane=new THREE.PlaneGeometry();
  const batches=new Map(),frame=new THREE.Object3D(),piece=new THREE.Object3D();
  const shops=world.shops=[];
  function put(mat,tint,x,y,z,w,h,d,geo=box,pitch=0,turn=0,tilt=0){
    const key=mat.id+'/'+geo.id;
    if(!batches.has(key))batches.set(key,{mat,geo,parts:[]});
    piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.set(pitch,turn,tilt,'YXZ');
    piece.updateMatrix();
    batches.get(key).parts.push([piece.matrix.clone().premultiply(frame.matrix),tint]);
  }
  const wall=[0xf3e5ce,0xe0bc90,0xcad3ce,0xd7a187,0xece8de];
  const paint=[0x22525b,0x335575,0x895437,0x385c50,0xac5c42];
  const tile=[0x954831,0x92432d,0x384e53,0xbb6342,0x73574a];
  const brown=0x996743,trim=0xeee4ce,iron=0x39484d,blue=0x243c44;
  // Follow the actual terrain, including waterfront terraces. Reject high
  // ground, developed blocks and areas too close to the existing course.
  const mainPiers=world.decks.slice();
  const towns=[[.041,9],[-.173,7],[.287,8],[-.772,8],[.862,7],[1.395,6],[-1.553,6],[2.84,5]];
  const q={};
  for(const [angle,n] of towns)for(let j=0;j<n;j++){
    const a=angle+(j-(n-1)/2)*.0095;
    const ax=Math.cos(a),az=Math.sin(a);
    let r=2810;
    while(r>1610&&world.getHeight(r*ax,r*az)<1.42)r-=2;
    if(r<1612)continue;
    r-=6+((j*7)%5);
    const x=r*ax,z=r*az,y=world.getHeight(x,z);
    if(y<.55||y>5.4||world.track.queryField(x,z,q).dist<87)continue;
    if(world.obstacles.some(o=>Math.hypot(x-o.x,z-o.z)<o.radius+14))continue;
    if(mainPiers.some(o=>Math.abs((x-o.x)*o.cs+(z-o.z)*o.sn)<o.w+21&&
      Math.abs((z-o.z)*o.cs-(x-o.x)*o.sn)<o.d+13))continue;
    // Keep neighbouring deck corners apart, including around coves.
    if(shops.some(b=>Math.hypot(x-b.x,z-b.z)<19.25))continue;
    const i=shops.length,facade=wall[i%5],accent=paint[(i*7+2)%5];
    const h=i%3===0?4.4:i%4===0?10.85:7.85;
    const w=11.6+1.3*(j%3),D=10.8+(j%2)*1.4;
    const f=D/2,side=w/2,base=y+.48;
    const dx=world.getHeight(x-5,z)-world.getHeight(x+5,z);
    const dz=world.getHeight(x,z-5)-world.getHeight(x,z+5);
    const slope=Math.atan2(dz,dx);
    const rot=a+THREE.MathUtils.clamp(Math.sin(slope-a),-.31,.31);
    const cs=Math.cos(rot),sn=Math.sin(rot);
    shops.push({x,z,base,rot,h});
    world.shade(x+(f+3)*cs,z+(f+3)*sn,10,.45);
    frame.position.set(x,base,z);frame.rotation.y=-rot;frame.updateMatrix();
    const pitched=i%4!==1;
    world.obstacles.push({x,z,radius:Math.hypot(f,side),halfX:f+.32,halfZ:side+.24,
      yaw:-rot,maxY:base+h+(pitched?2.44:.79),building:true});
    world.shade(x,z,17,.78);
    for(const side of [-1,1]){
      world.shade(x+cs*6-sn*5*side,z+sn*6+cs*5*side,9,.46);
      world.shade(x-3.6+cs*2-sn*5*side,z+6.4+sn*2+cs*5*side,12,.36);
    }
    const deck=(u,v,width,depth,top)=>{
      const bx=x+u*cs-v*sn,bz=z+u*sn+v*cs;
      world.decks.push({x:bx,z:bz,w:width/2,d:depth/2,cs,sn,y:base+top});
    };
    // Recessed lobby, side walls and projecting lintels.
    put(concrete,0x96938a,2.2,-2.35,0,D+6.7,4.45,w+2.35);
    deck(2.2,0,D+6.7,w+2.35,-.12);
    put(stone,facade,-.5,h/2-.12,0,D-1,h+.25,w);
    put(wood,0xc28c5d,f+2.4,-.042,0,5.92,.21,w+2.42);
    deck(f+2.4,0,5.92,w+2.42,.06);
    put(panes,blue,f-.74,1.94,0,.62,3.48,w-.92);
    for(const s of [-1,1]){
      put(stone,facade,f-.28,1.88,s*(side-.3),1.56,3.96,.64);
      put(wood,brown,f-.36,1.39,s*.91,.26,2.83,.15);
      put(metal,iron,f-.31,1.93,s*side*.61,.13,3.78,.087);
      put(warm,0xffffff,f+.61,2.65,s*(side-.29),.18,.37,.21);
      put(metal,iron,f+.61,2.9,s*(side-.29),.27,.12,.31);
    }
    put(wood,accent,f-.04,3.86,0,1.33,.69,w+.25);
    put(sign,0xffffff,f+.64,3.88,0,5.18,.627,1,plane,0,Math.PI/2);
    for(let k=0;k<15;k++){
      const width=(w-1.3)/15;
      const z=(k-7)*width;
      put(cloth,k%2?trim:accent,f+.91,3.07,z,2.91,.073,width+.01,box,0,0,-.29);
      put(cloth,k%2?trim:accent,f+2.29,2.55,z,.077,.24,width+.01);
    }
    for(let floor=0;floor<Math.round((h-4)/3.5);floor++){
      const u=5.63+3.19*floor;
      put(stone,facade,f-.39,u+.36,0,1.19,3.52,w);
      put(stone,trim,f+.86,u-1.28,0,2.29,.22,w+.3);
      put(metal,iron,f+1.89,u-.32,0,.09,.074,w+.21);
      for(let k=-3;k<=3;k++){
        put(metal,iron,f+1.91,u-.79,k*(w-.58)/6,.076,1.02,.071);
        put(wood,accent,f+1.91,u-.72,k*(w-.58)/6,.075,.09,w/6);
      }
      for(const s of [-1,0,1]){
        const slot=s*w*.285;
        put(panes,blue,f+.22,u,slot,.11,2.46,2.4);
        for(const m of [-1,1])put(wood,accent,f+.31,u,slot+m*1.43,.16,2.51,.44);
        put(wood,trim,f+.29,u,slot,.085,2.5,.071);
        for(const m of [-1,1]){
          put(panes,blue,s*D*.302-.38,u,m*side,1.66,1.72,.095);
          put(stone,trim,s*D*.302-.38,u-.91,m*side,1.94,.16,.38);
        }
      }
    }
    put(stone,trim,0,h+.11,0,D+.73,.34,w+.83);
    if(pitched){
      put(stone,facade,0,h+.26,0,D,2.05,w,prism);
      const angle=Math.atan2(2.1,f);
      for(const s of [-1,1])put(roof,tile[(i*3)%5],s*f*.54,h+1.19,0,
        Math.hypot(f,2.1)+.89,.27,w+1.2,box,0,0,-s*angle);
      put(roof,tile[(i*3)%5],0,h+2.38,0,.51,.28,w+1.32);
      put(stone,trim,-1.94,h+2.05,w*.27,1.14,2.08,1.07);
      put(metal,iron,-1.94,h+3.12,w*.27,1.27,.16,1.22);
    }else{
      put(stone,facade,-1,h+1.02,1,4,1.78,5);
      for(let k=0;k<2;k++)put(metal,0xb3aca0,2,h+.55,-4+k*1.66,1.8,.72,1);
    }

    // Tables, parasols, breakwater and small landing stages.
    for(const s of [-1,1]){
      const u=f+3.64,v=s*w*.272;
      put(wood,brown,u,.49,v,.195,.94,.195,disc);
      put(metal,iron,u,.14,v,.74,.11,.74,disc);
      put(wood,0xcc9f72,u,1,v,1.54,.12,1.54,disc);
      put(metal,iron,u,1.9,v,.063,1.87,.063);
      put(cloth,s===1?0xf9e1b4:accent,u,2.53,v,3.46,.68,3.46,shade);
      put(metal,iron,u,2.86,v,.12,.18,.12);
      for(const e of [-1,1]){
        put(wood,brown,u,.59,v+e*1.23,.69,.12,.68);
        for(const foot of [-1,1])put(metal,iron,u+.276*foot,.31,v+e*1.23,.066,.56,.48);
        put(wood,accent,u,.87,v+e*1.57,.69,.53,.09);
      }
      for(let k=0;k<4;k++){
        const u=f+5.4+.72*Math.sin(i*1.5+k);
        const height=world.getHeight(x+u*cs-(k+3)*sn*s,z+u*sn+(k+3)*cs*s)-base;
        put(concrete,0x79766f,u,height+.28,(k+3)*s,1.61,1.2,1.74,boulder,k,1.78*i,k*.43);
      }
    }
    if(j%4===1){
      const span=27.5;
      put(wood,0xae7e4f,f+5.32+span*.5,-.34,0,span,.56,3.85);
      deck(f+5.32+span*.5,0,span,3.85,-.06);
      for(let k=0;k<=6;k++)for(const s of [-1,1]){
        const u=f+5.35+k*4.55;
        put(wood,0x644a38,u,-2.39,1.86*s,.33,6.42,.33);
        put(metal,iron,u,.89,1.86*s,.38,.18,.38);
        if(k%2===1)put(warm,0xffffff,u,1.06,1.86*s,.23,.21,.23);
      }
    }else{
      for(let k=0;k<5;k++)put(concrete,0xbca897,f+5.36+.6*k,-1.04-.2*k,0,.66,1.96,4.75);
    }
    // A staggered line of planters and bollards breaks up the sandy edge.
    for(const s of [-1,1]){
      const u=f+3.34,v=s*side;
      put(stone,0xb8a18a,u,.37,v,1.14,.68,1.94);
      for(let k=0;k<4;k++){
        put(cloth,k%2?0x4c652e:0x687340,u+.17*Math.cos(k),.89+.09*(k%2),v-.73+k*.45,.77,.82,.76,boulder,.72,k,.45);
      }
      put(metal,iron,f+5.2,.68,s*(side+.24),.13,1.48,.13);
      put(warm,0xffffff,f+5.2,1.46,s*(side+.24),.25,.39,.25);
      put(metal,iron,f+5.2,1.71,s*(side+.24),.34,.12,.34);
    }
    const px=x-side*sn*1.31,pz=z+side*cs*1.31,py=world.getHeight(px,pz);
    if(py>.2)world.palms.push({x:px,y:py,z:pz,h:9+i%4,leanX:.083*cs,leanZ:.081*sn,ry:2.9*i});
  }
  for(const {mat,geo,parts} of batches.values()){
    const m=new THREE.InstancedMesh(geo,mat,parts.length);
    const tint=new THREE.Color();
    for(let i=0;i<parts.length;i++){
      m.setMatrixAt(i,parts[i][0]);m.setColorAt(i,tint.setHex(parts[i][1]));
    }
    m.name='Shorefront';m.userData.margin=18;
    m.castShadow=m.receiveShadow=mat!==warm&&mat!==sign;
    world.scene.add(m);
    const reach=mat===warm?1050:mat===sign||mat===metal||mat===cloth?575:1640;
    world.clusters.push(cluster(m,reach,104));
  }
}
