import { touchDevice } from './device.js';
import {sandSkin,wheelMarks} from './sand.js';
import {launchWake,launchFoam} from './launch-wake.js';
import { Wake, wakeGLSL, wakeDetail } from './water_ripples.js';
import * as THREE from 'three';
import { waveSpectrum } from './textures.js';
import { lookGLSL, lookUniforms } from './look.js';
import { SUN } from './envmap.js';

const SIDE=5650, N=336, AO=1024;

// A single grid and diagonal convention for both sides of the waterline.
// Cull dry water faces and the invisible part of the deep seabed at startup.
export function buildGrid(world,biome) {
  const land=new THREE.PlaneGeometry(SIDE,SIDE,N,N).rotateX(-Math.PI/2);
  const pos=land.attributes.position, count=pos.count;
  const floor=new Float32Array(count*4),road=new Float32Array(count*2);
  const waterPos=new Float32Array(count*3), waterData=new Float32Array(count*2);
  const q={}, oa={};
  const far=r=>Math.abs(r)>SIDE*.499 ? Math.sign(r)*13600 :
    r+Math.sign(r)*Math.pow(Math.max(0,Math.abs(r)-2630)/180,2)*1000;
  for(let i=0;i<count;i++){
    const x=pos.getX(i), z=pos.getZ(i);
    const h=world.getHeight(x,z);
    pos.setY(i,h);
    world.getOasisInfo(x,z,oa);
    world.track.queryField(x,z,q);
    floor.set([biome(x,z),world.getCityMask(x,z),oa.weight,oa.islet],4*i);
    road[2*i]=q.dist<110 ? q.offset : 150 * Math.sign(q.offset || 1);
    road[2*i+1]=world.track.roadLengthAt(x,z);
    // Extend the outer boundary to the horizon without a second overlapping ring.
    waterPos[i*3]=far(x);
    waterPos[i*3+2]=far(z);
    waterData[i*2]=-h;
    waterData[i*2+1]=oa.weight;
  }
  // Read the same two triangles the GPU sees under the tyres. The analytical
  // height may otherwise put a wheel inside a steep lee slope between samples.
  world.sandBed=(x,z)=>{
    const u=(x/SIDE+.5)*N,v=(z/SIDE+.5)*N;
    const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;
    const at=j*(N+1)+i;
    const b0=pos.getY(at),b1=pos.getY(at+1),b2=pos.getY(at+N+1);
    if(a+b<=1)return b0*(1-a-b)+b1*a+b2*b;
    return pos.getY(at+N+2)*(a+b-1)+b1*(1-b)+b2*(1-a);
  };
  land.computeVertexNormals();
  const ix=land.index.array, bottom=new Uint32Array(ix.length),top=new Uint32Array(ix.length);
  const cells=world.waterOffsets=new Int32Array(count).fill(-1);
  let a=0,b=0;
  world.landTiles=[];world.waterTiles=[];
  const divisions=touchDevice?12:6;
  const step=N/divisions;
  for(let row=0;row<divisions;row++)for(let col=0;col<divisions;col++){
    const x0=col*step,z0=row*step;
    const box=(x,z,dx,dz)=>new THREE.Box3(new THREE.Vector3(x-2,-60,z-2),new THREE.Vector3(dx+2,110,dz+2));
    const x=pos.getX(x0),z=pos.getZ(z0*(N+1));
    const X=pos.getX(x0+step),Z=pos.getZ((z0+step)*(N+1));
    const start=a,wet=b;
    for(let j=z0;j<z0+step;j++)for(let i=(j*N+x0)*6;i<(j*N+x0+step)*6;i+=3){
    const u=ix[i],v=ix[i+1],w=ix[i+2],x=pos.getY(u),y=pos.getY(v),z=pos.getY(w);
    if(Math.max(x,y,z)>-8) {bottom[a++]=u;bottom[a++]=v;bottom[a++]=w;}
    if(i%6===0 && Math.max(x,y,z,pos.getY(u+N+2))<0) cells[u]=b;
    if(Math.min(x,y,z)<0.08) {top[b++]=u;top[b++]=v;top[b++]=w;}
  }
    world.landTiles.push({start,length:a-start,box:box(x,z,X,Z)});
    world.waterTiles.push({start:wet,length:b-wet,box:box(far(x),far(z),far(X),far(Z))});
  }
  land.setIndex(new THREE.BufferAttribute(bottom.slice(0,a),1));
  land.deleteAttribute('uv');
  land.setAttribute('aRegion',new THREE.BufferAttribute(floor,4));
  // Sign changes at distant medial axes must never draw false roads.
  const dist=new Float32Array(count);
  for(let i=0;i<count;i++) dist[i]=Math.abs(road[2*i]);
  land.setAttribute('aDistance',new THREE.BufferAttribute(dist,1));
  land.setAttribute('aRoute',new THREE.BufferAttribute(road,2));
  const water=new THREE.BufferGeometry();
  water.setAttribute('position',new THREE.BufferAttribute(waterPos,3));
  water.setAttribute('aBasin',new THREE.BufferAttribute(waterData,2));
  water.setIndex(new THREE.BufferAttribute(top.slice(0,b),1));
  return {land,water};
}

export function makeGround(world,geo) {
  // Bake soft ambient and directional contact shadows. The moving vehicle and
  // close geometry use a small, separate local directional shadow map.
  const buffer=new Uint8Array(AO*AO).fill(255);
  world.shade=(x,z,r,power=.45)=>{
    const cx=(x/SIDE+.5)*AO,cy=(z/SIDE+.5)*AO,rad=Math.max(1.2,r*AO/SIDE);
    for(let j=Math.max(0,Math.floor(cy-rad));j<=Math.min(AO-1,cy+rad);j++)
      for(let i=Math.max(0,Math.floor(cx-rad));i<=Math.min(AO-1,cx+rad);i++){
        const t=Math.max(0,1-((i+.5-cx)**2+(j+.5-cy)**2)/(rad*rad));
        buffer[j*AO+i]=Math.max(57,buffer[j*AO+i]*(1-power*t*t));
      }
  };
  const contact=new THREE.DataTexture(buffer,AO,AO,THREE.RedFormat);
  contact.magFilter=THREE.LinearFilter; contact.minFilter=THREE.LinearMipmapLinearFilter;
  contact.generateMipmaps=true;contact.needsUpdate=true;
  world.contacts=Array.from({length:6},()=>new THREE.Vector4());
  world.axes=Array.from({length:6},()=>new THREE.Vector3());
  world.lift=new Float32Array(6).fill(999);
  const markUniforms=wheelMarks(world);
  const ripples=sandSkin();
  const mat=new THREE.MeshStandardMaterial({roughness:.9,metalness:0});
  if(touchDevice)mat.defines.HANDHELD=1;
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{...markUniforms,uSandLight:{value:SUN},uDunes:{value:ripples},uEclipse:{value:world.skyShade},uNoise:{value:world.noise},uContact:{value:contact},uCar:{value:world.contacts},uLift:{value:world.lift},uTime:world.clock});
    shader.vertexShader=`
      attribute vec4 aRegion;
      attribute vec2 aRoute;
      attribute float aDistance;
      varying vec4 vRegion;
      varying vec3 vRoute, vGround;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vGround=position; vRegion=aRegion; vRoute=vec3(aRoute,aDistance);
    `);
    shader.fragmentShader=`
      uniform sampler2D uNoise,uContact,uDunes,uRuts,uEclipse;
      uniform vec2 uRutsAt;
      uniform vec3 uSandLight;
      uniform vec4 uCar[6];
      uniform float uLift[6];
      uniform float uTime;
      varying vec4 vRegion;
      varying vec3 vGround,vRoute;
      float stripe(float offset,float halfWidth,float aa){
        return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(offset));
      }
    `+shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 p=vGround.xz;
      float h=vGround.y;
      float range=length(cameraPosition-vGround);
      vec4 big=texture2D(uNoise,p*.00116);
      vec4 medium=texture2D(uNoise,mat2(.013,-.009,.009,.013)*p+.026*big.ba);
      vec4 fine=texture2D(uNoise,p*.113+medium.ba*.032);
      vec4 grit=texture2D(uNoise,p*.079);
      vec4 dust=texture2D(uNoise,p*.0185);
      float speckle=texture2D(uNoise,p*.182).g-.5;
      float stone=1.-smoothstep(.055,.134,length(grit.ba-.49));
      float rutNoise=dust.r-.5+grit.r*.3-.15;
      float broad=big.r-.5, fleck=medium.r-.5, grain=(grit.g-.5)+.57*speckle;
      float detail=1.-smoothstep(30.,175.,range);
      float lake=smoothstep(.02,.25,vRegion.z);
      float meadow=max(vRegion.x,max(lake,vRegion.w));
      float city=smoothstep(.06,.94,vRegion.y+fleck*.13);
      float coast=1.-smoothstep(2.3,5.6,h+broad*2.+fleck);
      float swash=.054*sin(dot(p,vec2(.09,.12))+.82*uTime+medium.r*4.);
      float wet=(1.-smoothstep(.14,1.23,h+broad*.36+swash))*(.70+.30*max(meadow,lake));
      float width=34.;
      float side=abs(vRoute.x);
      float asphalt=smoothstep(.24,.77,max(vRegion.x,city));
      float track=(1.-smoothstep(width-1.,width+mix(4.5,.15,asphalt),side+fleck*(1.-asphalt)*4.))
                 *(1.-smoothstep(43.,54.,vRoute.z))*smoothstep(.25,1.45,h);
      float wind=dot(p,vec2(3.81,2.29))+medium.r*5.+big.b*11.+1.81*sin(dot(p,vec2(.27,.11))+dust.b);
      float ridges=sin(wind+sin(wind*.53)*.5)*detail*(1.-smoothstep(1.2,3.5,fwidth(wind)));
      ridges*=.38+.98*smoothstep(.23,.67,medium.r*.65+big.a*.35);
      vec2 air=mat2(.858,-.514,.514,.858)*p;
      vec2 shifted=air+vec2((medium.r-.5)*1.12+(big.r-.5)*3.8,(dust.r-.5)*2.31);
      vec4 drift=texture2D(uDunes,shifted*vec2(.107,.079));
      vec4 ripple=texture2D(uDunes,(air+big.ba*7.7)*vec2(.034,.021));
      float vein=texture2D(uNoise,vec2(air.x*.0027,air.y*.00046)+big.ba*.047).a;
      float lamina=mix(drift.b-.5,ripple.b-.5,.36+.41*fine.r);
      float minerals=smoothstep(.31,.77,vein*.58+grit.r*.31+medium.r*.32-.05);
      vec3 dune=mix(vec3(.395,.183,.081),vec3(.794,.526,.273),
        clamp(.32+.014*h+1.46*broad+minerals*.35,0.,1.));
      dune*=1.+lamina*.21+.081*(drift.a-.5)+.176*(vein-.5);
      float winnow=smoothstep(.57,.81,.63*medium.b+.42*big.r+.15*fine.r);
      dune=mix(dune,dune*vec3(.74,.72,.67),winnow*(.51+.49*stone));
      float grains=smoothstep(.59,.87,fine.b*.33+grit.g*.53+.14*dust.r);
      dune*=1.+.21*fleck+.073*ridges+.14*grain-.117*grains*detail;
      vec3 moss=mix(vec3(.034,.076,.025),vec3(.205,.244,.056),smoothstep(.22,.79,big.r+fleck*.67));
      moss*=.97+.44*(fine.b-.5)+.35*grain;
      vec3 soil=mix(dune,moss,smoothstep(.03,.98,meadow+fleck*.26));
      float rill=1.-smoothstep(.016,.09,abs(h-.084+swash+grit.b*.048));

      float tideline=abs(h-.84+.31*(medium.g-.5)+.15*(grit.r-.49));
      float wrack=(1.-smoothstep(.04,.43,tideline))*smoothstep(.21,.74,dust.b*.34+fine.b*.66);
      float shell=stone*detail*(1.-smoothstep(1.42,3.5,h));
      vec3 beach=mix(vec3(.77,.56,.35),vec3(.223,.147,.092),wet);
      beach*=1.-.34*wrack-.39*shell+.09*ridges*detail;
      beach+=vec3(.23,.19,.138)*shell*step(.56,grit.g);
      soil=mix(soil,beach*(1.+.24*fleck+.25*grain),coast*(1.-.68*lake*smoothstep(.5,2.2,h)));
      soil+=vec3(.39,.38,.34)*rill*(.28+.72*fine.a)*(1.-lake);
      vec2 cell=p*vec2(.44,.76);
      vec2 joint=abs(fract(cell)-.5);
      float grout=1.-smoothstep(.428,.495,max(joint.x,joint.y));
      vec3 plaza=vec3(.29,.252,.206)*(.8+.2*grout*detail+fleck*.53+grain*.34);
      // Towers sit on a 36 m block grid. Narrow access lanes, kerbs and
      // paint identify the blocks and continue the street down to the quay.
      vec2 block=abs(mod(p,36.)-18.);
      float border=min(block.x,block.y);
      float distanceAA=clamp(fwidth(border),.06,1.45);
      float laneMask=1.-smoothstep(2.34-distanceAA,2.48+distanceAA,border);
      // Grass courtyards in lots without buildings use the baked contact mask.
      float vacant=smoothstep(.93,.994,texture2D(uContact,p/5650.+.5).r);
      float garden=vacant*smoothstep(5.,6.36,border)*smoothstep(.41,.87,city);
      plaza=mix(plaza,moss*1.15,garden*.89);
      float kerb=stripe(border-2.71,.22,distanceAA);
      vec3 stoneRoad=vec3(.064,.071,.074)*(1.+grain*.43+fleck*.31);
      float ticks=stripe(border,.095,distanceAA)*step(.49,fract(max(block.x,block.y)*.19));
      stoneRoad+=vec3(.32,.252,.18)*ticks*(1.-smoothstep(60.,220.,range));
      float crosswalk=stripe(max(block.x,block.y)-4.55,1.05,distanceAA);
      float zebra=stripe(fract(min(block.x,block.y)*1.63)-.5,.24,min(distanceAA*1.63,.49));
      stoneRoad+=vec3(.48,.46,.38)*zebra*crosswalk*(1.-smoothstep(28.,132.,range));
      float paving=stripe(fract(p.x)-.5,.022,distanceAA)+stripe(fract(p.y)-.5,.022,distanceAA);
      plaza*=1.-.21*detail*paving;
      plaza=mix(plaza,stoneRoad,laneMask)+kerb*.074;
      soil=mix(soil,plaza,city*smoothstep(.5,3.4,h));
      float aa=clamp(fwidth(vRoute.x),.035,.55);
      float lane=abs(mod(vRoute.x+.52*sin(vRoute.y*.022)+rutNoise*.35+4.,8.)-4.)-1.14;
      float tread=stripe(lane,.32,.13);
      float groove=sin(lane*54.+fleck*1.65);
      float scuff=sin(vRoute.y*35.+abs(lane)*14.)*tread;
      float treadDetail=1.-smoothstep(.14,.74,fwidth(lane));
      scuff*=treadDetail; groove*=treadDetail;
      vec3 clay=vec3(.49,.254,.127)*clamp(1.+.56*fleck+.62*broad+.52*grain+.49*rutNoise
        +detail*(tread*(-.19+.071*groove)+.076*scuff-.213*stone+.06*ridges),.31,1.7);
      float shoulder=smoothstep(width-3.,width-.8,side);
      vec3 tar=vec3(.066,.072,.075)*(.93+grain*.75+.5*fleck+.23*broad+.41*shoulder+.5*rutNoise-.16*tread*detail);
      float edge=stripe(side-31.,.19,aa);
      float dash=1.-smoothstep(2.7,3.25,abs(mod(vRoute.y,15.)-7.5));
      float lanes=stripe(side-15.6,.14,aa)*dash;
      float center=stripe(side-.29,.095,aa);
      float wear=(.62+grain*.45+fleck*.38)*(1.-smoothstep(75.,370.,range));
      tar=mix(tar,vec3(.83,.796,.681),max(edge,lanes)*wear);
      tar=mix(tar,vec3(.85,.53,.18),center*wear);
      clay*=1.+.12*lamina+.085*(vein-.5);
      soil=mix(soil,mix(clay,tar,asphalt),track);
      vec2 prints=(p-uRutsAt)/96.;
      float pressed=0.;
      if(all(lessThan(abs(prints-.5),vec2(.497)))){
        pressed=texture2D(uRuts,prints).r*detail*(1.-asphalt);
        soil*=1.-.52*pressed;
      }
      if(h<0.){
        float lines=abs(fine.r+texture2D(uNoise,p*.089+uTime*vec2(.015,-.008)).r-1.);
        soil=mix(soil,vec3(.38,.366,.201),smoothstep(0.,1.6,-h));
        soil*=1.+(1.-smoothstep(.005,.068,lines))*.76*detail;
      }
      float shade=texture2D(uContact,p/5650.+.5).r;
      float cloudShadow=smoothstep(.28,.62,texture2D(uNoise,p*.00042+uTime*vec2(.00048,-.0003)).r);
      shade*=.67+.38*cloudShadow;
      float sail=texture2D(uEclipse,p/6600.+.5).r;
      shade*=1.-.49*sail*(1.-uLight.x);
      float dustStrip=texture2D(uNoise,air*vec2(.007,.033)+uTime*vec2(-.019,.004)).r;
      float gust=smoothstep(.53,.706,dustStrip+.16*(medium.r-.5));
      soil=mix(soil,vec3(.79,.564,.337),.26*gust*(1.-meadow)*(1.-city)*(1.-wet));
      for(int k=0;k<6;k++){
        vec2 dp=p-uCar[k].xy, axis=uCar[k].zw;
        float gap=uLift[k];
        vec2 coord=vec2(dot(dp,vec2(-axis.y,axis.x)),dot(dp,axis));
        vec2 under=coord/(vec2(1.6,3.)+gap*.23);
        float ambient=exp(-1.28*dot(under,under))*exp(-.21*gap);
        shade*=1.-.91*ambient;
      }
      diffuseColor.rgb=soil*shade;
      float sand=(1.-meadow)*(1.-city)*(1.-track)*(1.-wet);
      vec2 slope=(grit.ba-.5)*mix(.157,.242,meadow)*(1.-.48*track*asphalt);
      float loose=(1.-meadow)*(1.-city)*(1.-wet)*(1.-asphalt*track);
      slope+=sand*vec2(.043,.027)*ridges;
      slope+=mat2(.858,.514,-.514,.858)*((drift.rg-.5)*.58+(ripple.rg-.5)*.49)
              *loose*(1.-.68*track)*(1.-.65*pressed);
      slope+=coast*(shell*.53+.26*wrack)*(fine.ba-.5);
      slope+=meadow*(fine.ba-.5)*.19*(1.-track);
      slope+=vec2(.032,.048)*tread*track*(1.-asphalt)*groove;
      float sparkle=smoothstep(.89,.997,drift.a)*sand*detail;
      #ifndef HANDHELD
        // Angle-dependent glints from quartz, plus a shallow wet film at the tide line.
        vec3 groundEye=normalize(cameraPosition-vGround);
        vec3 faceN=normalize(cross(dFdx(vGround),dFdy(vGround)));
        vec3 grainN=normalize(faceN+vec3(slope.x,0.,slope.y)*detail);
        vec3 halfSun=normalize(groundEye+uSandLight);
        float polished=clamp(dot(halfSun,grainN),0.,1.);
        float visibleSun=clamp(dot(uSandLight,grainN),0.,1.);
        float glint=pow(polished,86.)*sparkle*1.6;
        float wetGlint=(.093*pow(polished,13.)+.88*pow(polished,113.))*wet*coast;
        float diffuseRim=pow(1.-max(0.,dot(faceN,groundEye)),3.)*sand*(.047+.04*drift.b);
        totalEmissiveRadiance+=mix(vec3(1.,.68,.38),vec3(1.,.94,.81),uLight.y)
          *(glint+wetGlint+diffuseRim)*visibleSun*shade*(1.-uLight.x);
        diffuseColor.rgb*=1.-sand*detail*.126*smoothstep(.2,.85,.5-drift.r+.35*(ripple.g-.5));
      #else
        totalEmissiveRadiance+=vec3(.22,.17,.12)*sparkle*(1.-uLight.x);
      #endif
      if(uLight.x>.5){
        vec3 moonDir=normalize(vec3(.28,.215,-.937));
        vec3 eyeRay=normalize(cameraPosition-vGround);
        vec3 duneN=normalize(cross(dFdx(vGround),dFdy(vGround)));
        vec3 relief=normalize(duneN+vec3(slope.x,0.,slope.y)*(.24+.54*detail));
        float moonAngle=max(0.,dot(moonDir,relief));
        float reflection=max(0.,dot(relief,normalize(eyeRay+moonDir)));
        float gritGlance=pow(reflection,27.)*(.36+.64*drift.b);
        float rimLight=pow(reflection,96.)*(.52+max(0.,speckle));
        float shoreMask=coast*(.28+.72*wet);
        float washLight=moonAngle*(.11*loose+.22*shoreMask);
        washLight+=gritGlance*(.091*loose+.39*shoreMask)+rimLight*.62*shoreMask;
        washLight+=sparkle*.18*moonAngle*detail;
        totalEmissiveRadiance+=vec3(.38,.63,1.)*washLight*shade;
        float paint=track*asphalt*max(edge,max(lanes,center))*wear;
        totalEmissiveRadiance+=vec3(.123,.102,.067)*paint;
        totalEmissiveRadiance+=vec3(.061,.042,.019)*kerb*city;
        vec2 curb=vec2(min(block.x,block.y),max(block.x,block.y));
        vec2 pool=curb-vec2(3.6,8.);
        float streetLamp=exp(-.052*dot(pool,pool));
        totalEmissiveRadiance+=city*vec3(.081,.045,.021)*streetLamp*(.48+.86*grain+.5*laneMask);
      }
    `).replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=mix(.88+.055*meadow,.16+.116*smoothstep(0.,2.2,h),wet);
      roughnessFactor=mix(roughnessFactor,.69,city*(1.-wet));
      roughnessFactor=mix(roughnessFactor,mix(.91,.71,asphalt)+grain*.065,track);
    `).replace('#include <normal_fragment_maps>',`
      normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*detail);
    `);
  };
  const mesh=new THREE.Mesh(geo,mat);
  mesh.receiveShadow=true;
  return mesh;
}

// Analytic reflections for the four oasis monuments, sampled along a perturbed
// reflected viewing ray. No reflection camera or per-frame render target.
export function makeWater(world,geo) {
  world.wake=new Wake();
  world.motion={value:new THREE.Vector2()};
  world.squadWake={value:0};
  world.subject={value:world.contacts[0]};
  const mat=new THREE.ShaderMaterial({
    transparent:true, depthWrite:false,
    defines:touchDevice?{HANDHELD:1}:{},
    uniforms:{...lookUniforms,...world.wake.uniforms,
      uEclipse:{value:world.skyShade},uBoats:{value:0},uLaunch:{value:Array.from({length:5},()=>new THREE.Vector4())},
      uBend:{value:Array.from({length:5},()=>new THREE.Vector4())},uNoise:{value:world.noise},uSpectrum:{value:waveSpectrum()},uTime:world.clock,uSun:{value:SUN},uPlayer:world.subject,uSquad:world.squadWake,uUnit:{value:world.contacts},uMotion:world.motion},
    vertexShader:wakeGLSL+`
      uniform float uTime;
      attribute vec2 aBasin;
      varying vec2 vBasin,vTilt;
      varying vec3 vWater;
      void swell(vec2 dir, float k, float amp, float rate, inout vec3 p){
        float phi=dot(position.xz,dir)*k-uTime*rate;
        p.y+=sin(phi)*amp;
        p.xz+=dir*(cos(phi)*amp*.45);
        vTilt-=dir*cos(phi)*(amp*k);
      }
      void main(){
        vec3 p=position;
        vBasin=aBasin;
        float shore=smoothstep(.18,8.,aBasin.x)*(1.-smoothstep(.1,.45,aBasin.y)*.94);
        vTilt=vec2(0.);
        swell(vec2(.894,.447),.037,.78*shore,.62,p);
        swell(vec2(-.48,.877),.063,.34*shore,.84,p);
        swell(vec2(.33,.944),.094,.21*shore,1.19,p);
        // Independent oblique wave trains prevent parallel conveyor-belt crests.
        swell(vec2(.736,-.677),.055,.327*shore,.731,p);
        swell(vec2(.981,.194),.123,.178*shore,1.095,p);
        float along=dot(position.xz,vec2(-.946,.324));
        float pack=max(0.,cos(along*.0127-uTime*.186+.67*sin(position.z*.008)));
        float weight=shore*pow(pack,6.);
        float angle=along*.126-uTime*1.131+.41*sin(position.z*.026+uTime*.31);
        p.y+=weight*(.92*sin(angle)-.18*cos(2.*angle));
        vTilt-=vec2(-.946,.324)*weight*.126*(.92*cos(angle)+.36*sin(2.*angle));
        float closeWave=shore*(1.-smoothstep(10.,49.,length(cameraPosition-position)));
        if(closeWave>.001){
          swell(vec2(.75,.661),.39,.295*closeWave,1.93,p);
          swell(vec2(-.20,.98),.78,.115*closeWave,2.66,p);
          swell(vec2(.95,-.312),1.56,.046*closeWave,3.92,p);
          swell(vec2(.645,-.764),.52,.147*closeWave,2.26,p);
          swell(vec2(.957,.29),.266,.19*closeWave,1.62,p);
        }
        vec4 path=traceWake(p.xz);
        if(path.w>.001){
          float edge=(length(path.xy)-spread(path))/(.84+path.z*1.92);
          float force=path.w*smoothstep(0.,.042,path.z);
          p.y+=force*(.36*exp(-edge*edge)-.14*exp(-.69*(edge+1.56)*(edge+1.56)));
        }
        p.y+=pulse(p.xz)*.27;
        vWater=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:lookGLSL+`
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform vec3 uSun;
      ${wakeGLSL}
      ${launchWake}
      uniform sampler2D uSpectrum,uEclipse;
      varying vec3 vWater;
      varying vec2 vBasin,vTilt;

      float arch(vec2 pos,vec3 ray,vec2 origin,vec2 axis,float radius){
        vec2 n=vec2(-axis.y,axis.x);
        float t=dot(origin-pos,n)/(dot(ray.xz,n)+.0001);
        vec2 local=vec2(dot(pos+t*ray.xz-origin,axis),ray.y*t+2.);
        return (1.-smoothstep(2.3,4.5,abs(length(local)-radius)))*step(0.,t)*step(t,420.);
      }
      void main(){
        vec2 p=vWater.xz;
        float depth=max(0.,vBasin.x+vWater.y);
        float lake=smoothstep(.1,.42,vBasin.y);
        vec3 delta=cameraPosition-vWater;
        float dist=length(delta);
        vec3 viewDir=delta/max(.01,dist);
        vec2 time=vec2(.008,-.004)*uTime;
        vec4 roll=texture2D(uNoise,p*.009+time*.4);
        vec4 mid=texture2D(uNoise,p*vec2(.056,.114)-time+roll.ba*.023);
        vec4 fine=texture2D(uNoise,mat2(.23,.18,-.19,.46)*p+time*2.);
        vec2 wind=vec2(-.014,-.007)*uTime;
        vec4 swell=texture2D(uSpectrum,p*.0066+wind);
        vec4 chop=texture2D(uSpectrum,mat2(.021,-.014,.014,.021)*p+wind*1.85+swell.rg*.023,-.38);
        vec4 cap=texture2D(uSpectrum,mat2(.068,.041,-.041,.068)*p+wind*2.86+chop.rg*.013);
        float ocean=(1.-lake)*smoothstep(.08,6.2,depth);
        float showFine=1.-smoothstep(35.,380.,dist);
        vec2 ripple=(swell.rg-.5)*.435+(chop.rg-.5)*.287+(cap.rg-.5)*.2*showFine;
        vec4 froth=texture2D(uSpectrum,mat2(.377,-.218,.218,.377)*p+wind*7.+cap.rg*.083);
        #ifdef HANDHELD
          vec4 spray=vec4(mid.ba,cap.ar);
        #else
          vec4 spray=texture2D(uSpectrum,mat2(.93,.69,-.69,.93)*p+wind*12.+froth.rg*.071);
        #endif
        ripple+=(fine.ba-.5)*.077+(mid.ba-.5)*.118;
        ripple+=((froth.rg-.5)*.358+(spray.rg-.5)*.235)*showFine;
        #ifndef HANDHELD
        vec2 shortWaves=texture2D(uSpectrum,p*.127+wind*4.+swell.rg*.066,-.85).rg;
        ripple+=(shortWaves-.5)*.29;
        // Capillary glints follow a different current from the large swells.
        vec2 crossWind=mat2(-.063,.068,-.068,-.063)*p+vec2(.035,-.058)*uTime;
        vec4 windlets=texture2D(uSpectrum,crossWind+(swell.gr+chop.rg)*.04,-.67);
        ripple+=vec2(windlets.g-.5,.5-windlets.r)*.295*showFine;
        #else
        vec4 windlets=chop.gbar;
        ripple+=(cap.rg-.5)*.22*showFine;
        #endif
        float breakerZone=(1.-lake)*(1.-smoothstep(1.3,3.7,depth));
        float washPhase=depth*7.36+1.37*uTime+(roll.r-.5)*6.7+1.41*sin(dot(p,vec2(.068,-.093)));
        washPhase+=.64*(swell.b-.48)+.43*sin(.77*uTime+roll.b*4.8);
        float set=sin(washPhase+.4*sin(washPhase-.53));
        float breakerWind=breakerZone*smoothstep(.06,.57,depth);
        ripple+=breakerWind*normalize(p+vec2(.001))*cos(washPhase)*.26;
        vec2 slope=vTilt+ripple*mix(mix(.71,.27,lake),1.,ocean)*(1.-.66*smoothstep(240.,1900.,dist));
        ${wakeDetail}
        ${launchFoam}
        #ifndef HANDHELD
          // Resolve tiny crosswind ripples only while their projected area is visible.
          float band=(1.-smoothstep(.025,.105,length(fwidth(p))))*showFine;
          vec2 flake=texture2D(uSpectrum,mat2(.52,-1.04,1.04,.52)*p-wind*7.8+chop.gr*.07).rg;
          slope+=(flake-.5)*.167*band*(.41+.59*ocean);
        #endif
        vec3 n=normalize(vec3(slope.x,1.,slope.y));
        vec3 ray=reflect(-viewDir,n);
        float f=.023+.88*pow(1.-clamp(dot(n,viewDir),0.,1.),5.);
        f*=.82+.18*smoothstep(-.23,.11,ray.y);
        vec3 absorb=exp(-vec3(.6,.314,.23)*depth);
        vec3 sea=mix(vec3(.003,.038,.068),vec3(.006,.076,.068),lake);
        sea+=vec3(.071,.249,.21)*absorb;
        sea*=.97+.39*(roll.r-.5)+.21*(mid.r-.5);
        float shoal=(1.-lake)*(1.-smoothstep(1.9,7.,depth));
        sea+=vec3(.012,.057,.041)*shoal*smoothstep(.26,.78,cap.b*.65+mid.b*.35);
        float sunlace=abs((cap.b-.5)*.76+(windlets.a-.5)*.58+(mid.g-.5)*.52);
        float caustic=1.-smoothstep(.011,.078,sunlace);
        float litSand=smoothstep(.08,1.28,depth)*(1.-smoothstep(1.6,6.7,depth));
        sea+=vec3(.06,.162,.119)*caustic*litSand*showFine;
        sea*=max(.46,.796+.55*swell.b+.27*vWater.y+.24*chop.b);
        sea+=vec3(.002,.037,.034)*smoothstep(.02,.32,-slope.y)*ocean;
        float forward=max(0.,dot(ray,uSun));
        vec3 seaHorizon=mix(vec3(.183,.246,.283),vec3(.87,.49,.256),pow(forward,6.));
        vec3 sky=mix(seaHorizon,vec3(.035,.119,.212),smoothstep(-.06,.48,ray.y));
        sky*=.77+.32*roll.r+.16*mid.r;
        // Long-distance marine haze softens the horizon under backlight.
        sky=mix(sky,seaHorizon,.25*smoothstep(80.,650.,dist));
        if(lake>.07 && dist<750.){
          vec2 center=vec2(-180.,320.);
          float height=64., width=19.;
          if(p.x < -1350. && p.y < 190.) {center=vec2(-1560.,-240.);width=7.;height=68.;}
          else if(p.x < -800.) {center=vec2(-1190.,740.);width=16.;height=32.;}
          float t=dot(center-p,ray.xz)/max(.001,dot(ray.xz,ray.xz));
          float h=ray.y*t;
          float r=length(p+ray.xz*t-center);
          float tower=(1.-smoothstep(width-1.,width+1.,r+max(h-height*.5,0.)*.5))*step(0.,t)*step(h,height);
          float stone=arch(p,ray,vec2(-325.,235.),vec2(.939,.343),48.);
          stone+=arch(p,ray,vec2(-325.,405.),vec2(.939,-.343),48.);
          stone+=arch(p,ray,vec2(-460.,1295.),vec2(.961,-.276),58.);
          sky=mix(sky,mix(vec3(.201,.149,.094),vec3(.022,.048,.061),step(24.,h)),tower*.82);
          sky=mix(sky,vec3(.422,.328,.197),min(1.,stone));
        }
        sky=mix(sky,vec3(.275,.496,.714),uLight.y*.64);
        // Broken skyline on the east harbour water. Project the reflection
        // onto the quay before testing a row of irregular tower silhouettes.
        if(p.x>2160. && p.x<2780. && abs(p.y+120.)<790. && ray.x<-.08){
          float hop=(p.x-2130.)/(-ray.x);
          float z=p.y+hop*ray.z;
          float h=ray.y*hop;
          float density=1.-smoothstep(120.,399.,abs(z+129.));
          float lot=floor(z/31.);
          float stories=.25+.75*fract(sin(lot*173.4)*321.);
          float ridge=1.-smoothstep(1.,11.,h-(29.+137.*stories)*density);
          float block=smoothstep(.02,.09,fract(z/31.))*density*ridge;
          vec3 facade=mix(vec3(.048,.075,.098),vec3(.16,.18,.17),stories);
          sky=mix(sky,facade,.7*block*(1.-smoothstep(270.,710.,hop)));
        }
        vec3 color=mix(sea,sky,f*mix(1.,.89,ocean));
        float light=max(0.,dot(n,normalize(viewDir+uSun)));
        // Broaden unresolved sun glitter at distance to suppress shimmering.
        float glintWidth=smoothstep(.003,.065,fwidth(light));
        float sunTrail=pow(light,66.)*.41+pow(light,mix(745.,188.,glintWidth))*mix(7.9,1.98,glintWidth);
        float glitter=pow(light,1360.)*17.*smoothstep(.47,.72,windlets.a)*(1.-glintWidth);
        color+=mix(vec3(1.,.672,.334),vec3(1.,.935,.86),uLight.y)*(sunTrail+glitter);
        float finer=1.-smoothstep(31.,180.,dist);
        color+=vec3(.062,.085,.079)*finer*ocean*max(0.,chop.a-.52);
        float height=vWater.y+.94*(swell.b-.5)+.55*(chop.b-.5);
        float crest=smoothstep(.08,1.07,height+roll.r-.48);
        color+=vec3(.006,.117,.109)*crest*(.34+.66*forward);
        color+=vec3(.003,.042,.04)*smoothstep(.42,.94,chop.b+froth.b-.51)*ocean;
        color+=vec3(.96,.86,.72)*pow(forward,1250.)*.82;
        color+=vec3(.016,.33,.243)*crest*pow(max(0.,dot(-viewDir,uSun)),4.);
        #ifndef HANDHELD
          float sunward=max(0.,dot(-viewDir.xz,normalize(uSun.xz)));
          float transmitted=pow(sunward,5.)*smoothstep(.18,1.2,height)
            *smoothstep(.04,.48,-dot(n.xz,uSun.xz));
          color+=vec3(.013,.211,.17)*transmitted*ocean;
        #endif
        float shift=roll.r*1.7+mid.r*.51+sin(p.x*.083+p.y*.051+uTime)*.23;
        float runup=.31+.19*sin(uTime*.89+shift*2.6);
        float surf=1.-smoothstep(.028,.32,abs(depth-runup+shift*.63-.85));
        surf+=.63*(1.-smoothstep(.04,.23,abs(depth*1.3+shift-2.7+.32*sin(uTime*1.5))));
        float foam=clamp(surf*smoothstep(.39,.63,mid.r*.71+fine.r*.29),0.,1.)*(1.-.89*lake);
        float breaker=height*.37+swell.b*.72+chop.a*.35+cap.a*.32+mid.g*.18;
        float streak=smoothstep(1.13,1.63,breaker)*smoothstep(.31,.68,cap.b+froth.r-.48);
        streak*=.32+.68*smoothstep(.27,.72,spray.a*.57+froth.a*.43);
        foam*=.4+.76*smoothstep(.27,.70,froth.b*.48+cap.a*.52);
        float fizz=smoothstep(.33,.72,.38*spray.a+.31*cap.b+.31*froth.a);
        float lacing=1.-smoothstep(.02,.183,abs(froth.b+.46*mid.g-.774));
        float curl=smoothstep(.35,.97,set+chop.r-.51)*breakerWind;
        float residue=smoothstep(.04,.79,set*.49+.26)*breakerZone;
        float spill=1.-smoothstep(1.06,2.75,depth);
        float frag=.22+.78*smoothstep(.28,.69,mid.r*.41+roll.b*.32+cap.a*.27);
        float tidal=spill*frag*clamp(curl*(.22+.84*fizz)+residue*(.34*lacing+.28*fizz),0.,1.);
        float whitecap=smoothstep(.82,1.19,breaker+.19*(windlets.b-.5))*
           smoothstep(.49,.81,spray.b*.37+chop.a*.37+windlets.a*.26);
        float rolling=smoothstep(1.09,2.18,height+windlets.b*.36)*smoothstep(.28,.71,mid.r+.38*cap.g-.12);
        foam=clamp(rolling*.39*ocean+foam*.44+tidal*.77+(streak*.39+.34*whitecap)*ocean,0.,1.);
        color+=vec3(.013,.084,.062)*curl*spill;
        color*=1.-.13*ocean*smoothstep(.52,.88,roll.r+chop.b*.24);
        vec2 hull=vec2(dot(dp,vec2(-uPlayer.w,uPlayer.z)),dot(dp,uPlayer.zw));
        color*=1.-.61*gap*exp(-dot(hull*hull,vec2(.36,.106)));
        color=mix(color,vec3(.019,.235,.24)+.13*chop.b,clamp(wash*.59,0.,.85));
        foam=clamp(foam+churn,0.,1.);
        vec3 white=vec3(.72,.87,.93)*(.65+.60*spray.b+.24*cap.a);
        white+=vec3(.26,.125,.06)*(1.-uLight.y);
        white*=.92+.18*lacing;
        color=mix(color,white,foam*.93);
        if(uLight.x>.5){
          vec3 moonSea=vec3(.001,.005,.014)+vec3(.002,.019,.027)*absorb;
          moonSea+=vec3(.013,.025,.05)*f+vec3(.002,.015,.015)*crest;
          moonSea+=vec3(.46,.693,1.)*(pow(forward,610.)*.64+pow(light,178.)*.079);
          moonSea*=1.-.56*gap*exp(-dot(hull*hull,vec2(.36,.106)));
          moonSea+=vec3(.014,.061,.092)*wash+vec3(.103,.192,.265)*foam*(.51+spray.b);
          // Broken columns of harbour light, restricted to water looking shoreward.
          float bank=pow(max(0.,dot(viewDir.xz,normalize(p+vec2(.1)))),3.);
          float broken=smoothstep(.61,.88,chop.a*.31+cap.b*.69);
          float column=pow(max(0.,cos(69.*atan(viewDir.z,viewDir.x)+slope.x*3.)),8.);
          moonSea+=vec3(.283,.116,.026)*column*broken*bank*(1.-lake);
          vec2 pier=vec2(2110.,-121.);
          if(p.y< -1030.)pier=vec2(1320.,-1800.);
          if(p.y>880.)pier=vec2(1770.,1490.);
          vec2 fromPier=p-pier;
          float arc=length(fromPier);
          float facing=pow(max(0.,dot(normalize(fromPier),normalize(viewDir.xz))),5.);
          float spots=atan(fromPier.y,fromPier.x)*16.+slope.x*1.6+chop.b*.52;
          float lightBar=pow(max(0.,cos(spots+.45*sin(.33*uTime+spots))),15.);
          float pulse=.42+.58*pow(.5+.5*cos(spots*.33-.62*uTime),3.);
          float ripples=smoothstep(.41,.78,.54*cap.b+.46*chop.a);
          moonSea+=vec3(.32,.59,1.)*lightBar*ripples*facing*pulse*(1.-smoothstep(310.,985.,arc))*(1.-lake);
          color=moonSea;
        }
        float sail=texture2D(uEclipse,p/6600.+.5).r;
        color*=1.-.45*sail*(1.-uLight.x);
        // A soft pool of scattered light follows the small hover engines.
        float downwash=gap*exp(-dot(hull*hull,vec2(.29,.186)));
        color*=1.-.70*boatShade;
        #ifndef HANDHELD
          // Place a soft moving shadow under each aircraft on the sea pass.
          if (uSquad>.004 && distance(p,uUnit[3].xy)<72.) {
            vec2 sunOffset=uSun.xz*(3.55/max(.18,uSun.y));
            float jetShade=0.;
            for(int j=1;j<6;j++){
              vec2 r=p-uUnit[j].xy+sunOffset+slope*.53;
              vec2 dir=uUnit[j].zw;
              vec2 local=vec2(dot(r,vec2(-dir.y,dir.x)),dot(r,dir));
              float bodyMask=exp(-dot(local*local,vec2(.55,.063)));
              local.y+=.6+.45*abs(local.x);
              float wingMask=exp(-dot(local*local,vec2(.113,.43)));
              jetShade=max(jetShade,max(bodyMask,wingMask));
            }
            color*=1.-.55*uSquad*jetShade*(1.-.7*uLight.x);
          }
        #endif
        color+=vec3(.033,.135,.198)*downwash*(.12+.88*uLight.x)*(.39+cap.b);
        float alpha=mix(.19,1.,1.-exp(-depth*mix(1.01,.33,lake)));
        alpha=mix(alpha,1.,clamp(boatShade*2.+f+foam+smoothstep(6.,7.8,depth),0.,1.));
        gl_FragColor=vec4(color,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float fog=1.-exp(-pow(.00053*uLight.z*dist,1.43));
        vec3 haze=mix(vec3(.748,.69,.601),vec3(.953,.782,.591),pow(max(0.,dot(-viewDir,uSun)),6.));
        haze=mix(haze,vec3(.712,.816,.898),uLight.y);
        haze=mix(haze,vec3(.086,.146,.228),uLight.x);
        gl_FragColor.rgb=filmGrade(mix(gl_FragColor.rgb,haze,fog));
      }
    `
  });
  const water=new THREE.Mesh(geo,mat);
  water.renderOrder=-1;
  nearWaves(world,water,world.waterOffsets);
  return water;
}

// Tessellate only a 5x5 patch near a low camera. Boundary vertices collapse
// onto the existing grid corners, so no T-junctions open as crests move.
// Buffers are fixed in size and only rewritten on a grid-cell crossing.
function nearWaves(world,water,offsets) {
  const source=water.geometry, base=source.attributes.position, depth=source.attributes.aBasin;
  const stride=N+1, n=touchDevice?14:32, side=5, limit=side*side*(n+1)*(n+1);
  const pos=new THREE.BufferAttribute(new Float32Array(limit*3),3);
  const basin=new THREE.BufferAttribute(new Float32Array(limit*2),2);
  const index=new THREE.BufferAttribute(new Uint16Array(side*side*n*n*6),1);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',pos);g.setAttribute('aBasin',basin);g.setIndex(index);
  const mesh=new THREE.Mesh(g,water.material);
  mesh.frustumCulled=false; mesh.visible=false;mesh.renderOrder=water.renderOrder;
  world.scene.add(mesh);
  const old=[], cells=new Set();
  let last=-1;
  function locate(x){
    let lo=0,hi=N;
    while(hi-lo>1){
      const mid=(lo+hi)>>1;
      if(base.getX(mid)<x)lo=mid;else hi=mid;
    }
    return lo;
  }
  function patch(i,remove){
    const a=offsets[i];
    const ix=source.index;
    ix.setXYZ(a,i,remove?i:i+stride,remove?i:i+1);
    ix.setXYZ(a+3,remove?i:i+stride,remove?i:i+stride+1,remove?i:i+1);
    ix.addUpdateRange(a,6);
  }
  world.refineSea=cam=>{
    const id=cam.y>85 ? -1 : locate(cam.x)+stride*locate(cam.z);
    if(id===last)return;
    last=id;
    if(old.length)source.index.needsUpdate=true;
    for(const i of old) patch(i,false);
    old.length=0;cells.clear();
    mesh.visible=false;
    if(id<0)return;
    for(let dz=-2;dz<=2;dz++) for(let dx=-2;dx<=2;dx++){
      const i=id+dx+dz*stride;
      if(i<stride||i>=stride*(N-1)||i%stride<1||i%stride>=N-1||offsets[i]<0)continue;
      if(Math.min(depth.getX(i),depth.getX(i+1),depth.getX(i+stride),depth.getX(i+stride+1))>1.5 && depth.getY(i)<.18)cells.add(i);
    }
    if(!cells.size)return;
    let k=0,w=0;
    for(const i of cells){
      old.push(i);patch(i,true);
      const left=!cells.has(i-1),right=!cells.has(i+1),top=!cells.has(i-stride),bottom=!cells.has(i+stride);
      const x=base.getX(i),z=base.getZ(i),dx=base.getX(i+1)-x,dz=base.getZ(i+stride)-z;
      for(let j=0;j<=n;j++)for(let l=0;l<=n;l++,k++){
        let u=l/n,v=j/n;
        if((top&&j===0)||(bottom&&j===n)) u=Math.round(u);
        if((left&&l===0)||(right&&l===n)) v=Math.round(v);
        pos.setXYZ(k,x+dx*u,0,z+dz*v);
        const a=depth.getX(i)*(1-u)+depth.getX(i+1)*u;
        const b=depth.getX(i+stride)*(1-u)+depth.getX(i+stride+1)*u;
        basin.setXY(k,a*(1-v)+b*v,0);
        if(j&&l){
          index.setXYZ(w,k-n-2,k-1,k-n-1);
          index.setXYZ(w+3,k-1,k,k-n-1); w+=6;
        }
      }
    }
    g.setDrawRange(0,w);
    source.index.needsUpdate=pos.needsUpdate=basin.needsUpdate=index.needsUpdate=true;
    mesh.visible=true;
  };
}
