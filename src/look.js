import { touchDevice } from './device.js';
import * as THREE from 'three';

// Shared uniforms let the material, sea and sky respond in the same frame.
// Light: night weight, midday weight, fog density multiplier, stellar intensity.
// Grade: contrast, saturation and the red/blue balance.
export const lookUniforms={
  uLight:{value:new THREE.Vector4(0,0,1,1)},
  uGrade:{value:new THREE.Vector3(1,1,0)}
};

export const lookGLSL=`
  uniform vec4 uLight;
  uniform vec3 uGrade;
  vec3 filmGrade(vec3 c){
    float value=dot(c,vec3(.2126,.7152,.0722));
    vec3 balanced=mix(vec3(value),c,uGrade.y)+uGrade.z*vec3(.095,.013,-.089)*(.3+value);
    // Protect dark adaptation. Keep the contrast curve anchored in
    // the lower midtones at night so glass and dark water retain detail.
    float pivot=mix(.38,.108,uLight.x);
    vec3 graded=(balanced-pivot)*uGrade.x+pivot;
    return max(mix(vec3(0.),c*.62,uLight.x),graded);
  }
`;

const defaults={quality:'ultra',resolution:105,adaptive:true,phase:'dawn',grade:'naval',ev:.2,contrast:114,mist:70,stars:100};
if(touchDevice) Object.assign(defaults,{quality:'smooth',resolution:85});
const grades={film:[1.046,.95,.015],naval:[1.095,.84,-.43],neutral:[1,1,0],amber:[1.02,1.06,.52]};
const times={
  dawn:{dir:[-.53,.245,.81],sun:0xffd3ba,key:2.87,fill:1.08,hemi:.71,sky:0xb3d3ff,ibl:.34,ev:.9},
  day:{dir:[.49,.81,-.29],sun:0xfff2dc,key:2.48,fill:.98,hemi:.83,sky:0xa5ccff,ibl:.42,ev:.79},
  dusk:{dir:[.345,.18,-.92],sun:0xffd199,key:3.25,fill:1.35,hemi:.55,sky:0x94bbdc,ibl:.32,ev:.89},
  night:{dir:[.28,.215,-.937],sun:0x94baff,key:.58,fill:.22,hemi:.26,sky:0x6689c8,ibl:.061,ev:1.02}
};
const KEY=touchDevice?'dy480.graphics.touch.1':'dy480.graphics.2';
const el=id=>document.getElementById(id);
const phases=[...document.querySelectorAll('[data-phase]')];

export function hasGraphics(qualities=['eco','smooth','auto','high','ultra']){
  try {const p=JSON.parse(localStorage.getItem(KEY));return p&&qualities.includes(p.quality)}catch{return false}
}
function saved(){
  let input={};
  try { input=JSON.parse(localStorage.getItem(KEY))||{}; }catch{}
  const result={...defaults};
  for(const [k,def] of Object.entries(defaults)){
    const x=input[k], ctrl=el(k);
    if(typeof def==='number'&&Number.isFinite(x))result[k]=THREE.MathUtils.clamp(x,+ctrl.min,+ctrl.max);
    if(typeof def==='boolean'&&typeof x==='boolean')result[k]=x;
    if(typeof def==='string' && typeof x==='string' &&
      (k==='phase'?Object.hasOwn(times,x):[...ctrl.options].some(o=>o.value===x))) result[k]=x;
  }
  return result;
}

export function bindGraphics(game){
  const settings=game.settings=saved();

  if(new URLSearchParams(location.search).has('eco'))Object.assign(settings,{quality:'smooth',resolution:85,adaptive:true});
  const phase=new URLSearchParams(location.search).get('time');
  if(Object.hasOwn(times,phase)&&(!new URLSearchParams(location.search).has('smooth')||phase!=='dusk'||new URLSearchParams(location.search).has('scene'))) settings.phase=phase;
  const lit=new Set();
  game.scene.traverse(o=>{
    if(o.material?.emissiveMap)lit.add(o.material);
  });
  let lastTime, resizeTimer;
  const store=()=>{
    try{
      localStorage.setItem(KEY,JSON.stringify(settings));
      el('persist-info').textContent='已保存为下次启动的默认画质。';
    }catch{el('persist-info').textContent='浏览器未允许本地存储，设置只在本次有效。'}
  };
  function appearance(){
    const s=settings,t=times[s.phase],night=s.phase==='night',day=s.phase==='day';
    const [c,saturation,bias]=grades[s.grade];
    lookUniforms.uLight.value.set(+night,+day,s.mist*.01,s.stars*.01);
    lookUniforms.uGrade.value.set(s.contrast*c*.01,saturation,bias);
    game.renderer.toneMappingExposure=t.ev*Math.pow(2,s.ev);
    if(s.phase===lastTime)return;
    lastTime=s.phase;
    const sun=game.terrain.sunDirection;
    sun.set(...t.dir).normalize();
    game.islandSun.position.copy(sun).multiplyScalar(3600);
    game.islandSun.color.set(t.sun); game.islandSun.intensity=t.key;
    game.sunLight.color.set(t.sun); game.sunLight.intensity=t.fill;
    game.hemi.color.set(t.sky);game.hemi.intensity=t.hemi;
    game.hemi.groundColor.set(night?0x273144:0xd48a53);
    game.rim.intensity=night ? .1 : .24;
    game.scene.environmentIntensity=t.ibl;
    game.scene.fog.color.set(night?0x1b2c47:day?0xc5d6e6:0xe3dacf);
    const span=day?2560:1100;
    Object.assign(game.islandSun.shadow.camera,{top:span,bottom:-span});
    game.islandSun.shadow.camera.updateProjectionMatrix();
    game.islandSun.shadow.needsUpdate=true;
    game.shadowTick=0;
    for(const m of lit)m.emissiveIntensity=night ? 1.84 : day ? .075 : .18;
    game.terrain.lamps.visible=night;
    el('star-row').hidden=!night;
    phases.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.phase===s.phase)));
  }

  function label(key){
    const x=settings[key];
    el(key+'-val').textContent=key==='ev'?(x>0?'+':'')+x.toFixed(1)+' EV':x+'%';
  }
  function sync(){
    for(const [k,x] of Object.entries(settings)){
      if(k==='phase')continue;
      if(k==='adaptive') el(k).checked=x;
      else el(k).value=x;
      if(typeof x==='number')label(k);
    }
    appearance();
  }
  function applySize(){
    clearTimeout(resizeTimer);
    game.nextPaint=game.frameCount=game.frameSeconds=0;
    game.fastWindows=game.slowWindows=0;
    game.scale=1;
    game.limitMobile=false;
    game.slowMobile=0;
    game._onResize();
  }
  const tabs=[...document.querySelectorAll('[data-pane]')];
  for(const tab of tabs)tab.addEventListener('click',()=>{
    for(const b of tabs){
      el(b.dataset.pane).hidden=b!==tab;
      b.setAttribute('aria-pressed',String(b===tab));
    }
    tab.blur();
    el('sens-panel').scrollTop=0;
  });
  for(const b of phases)b.addEventListener('click',()=>{
    settings.phase=b.dataset.phase;
    appearance();store();b.blur();
  });
  for(const k of Object.keys(defaults)){
    if(k==='phase')continue;
    const control=el(k);
    if(typeof defaults[k]==='number'){
      control.addEventListener('input',()=>{
        settings[k]=+control.value;
        label(k);store();
        if(k==='resolution') {
          clearTimeout(resizeTimer);
          resizeTimer=setTimeout(applySize,180);
        }else appearance();
      });
    }
    control.addEventListener('change',()=>{
      if(k==='adaptive')settings[k]=control.checked;
      else if(typeof defaults[k]==='string')settings[k]=control.value;
      if(k==='quality'){
        settings.resolution={eco:80,smooth:85,auto:100,high:120,ultra:145}[settings.quality];
        el('resolution').value=settings.resolution;
        label('resolution');
      }
      if(['quality','resolution','adaptive'].includes(k))applySize();
      else appearance();
      if(control.tagName==='SELECT'||control.type==='checkbox')control.blur();
      store();
    });
    control.addEventListener('pointerup',()=>control.blur());
  }
  el('reset-video').onclick=()=>{
    for(const k of ['quality','resolution','adaptive'])settings[k]=defaults[k];
    sync();applySize();store();el('reset-video').blur();
  };
  el('reset-light').onclick=()=>{
    for(const k of ['phase','grade','ev','contrast','mist','stars'])settings[k]=defaults[k];
    sync();store();el('reset-light').blur();
  };
  sync();
}

export function videoSize(game,w,h){
  const s=game.settings, mobile=touchDevice;
  const budget={eco:800000,smooth:850000,auto:1550000,high:2360000,ultra:3700000}[s.quality];
  const maxPixels=mobile ? {eco:420000,smooth:680000,auto:860000,high:1080000,ultra:1300000}[s.quality] : budget;
  const request=Math.min(devicePixelRatio||1,2)*s.resolution/100;
  const maxDpr=Math.min(Math.sqrt(maxPixels/(w*h)),3200/Math.max(w,h));
  const dpr=Math.min(request,maxDpr)*game.scale;
  el('resolution-tip').textContent=request>maxDpr+.005 ?
    (s.quality==='ultra'||mobile?'已达到设备保护上限。':'已达到当前档位的像素上限。提高档位可增加细节。'):
    '比例按设备像素计算，界面文字始终保持清晰。';
  el('pixel-size').textContent=Math.floor(w*dpr)+' × '+Math.floor(h*dpr);
  return dpr;
}
