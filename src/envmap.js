import * as THREE from 'three';
import { lookUniforms, lookGLSL } from './look.js';

export const SUN = new THREE.Vector3(0.345,0.18,-0.92).normalize();

// A small linear HDR panorama. The disk is broader than the visible sun so it
// survives the PMREM prefilter and still reads on the brushed body panels.
export function createDesertEnvMap(renderer) {
  const w=256,h=128, pixels=new Uint16Array(w*h*4);
  const color=new THREE.Color(), blue=new THREE.Color(0x427793), horizon=new THREE.Color(0xffb777);
  const ocean=new THREE.Color(0x174354), sand=new THREE.Color(0xc9a381);
  const warm=new THREE.Color(1,0.83,0.61), glow=new THREE.Color();
  const addGlow=power=>color.add(glow.copy(warm).multiplyScalar(power));
  for(let j=0,k=0;j<h;j++){
    const lat=((j+0.5)/h-0.5)*Math.PI, y=Math.sin(lat), r=Math.cos(lat);
    for(let i=0;i<w;i++,k+=4) {
      const a=((i+0.5)/w-0.5)*Math.PI*2, x=Math.cos(a)*r, z=Math.sin(a)*r;
      const mu=Math.max(0,SUN.x*x+SUN.y*y+SUN.z*z);
      if(y>=0) {
        const cloud=Math.max(0,Math.sin(15*x+7*y)*Math.cos(21*z-8*y)+0.28*Math.sin(47*y+15*z));
        color.copy(horizon).lerp(blue,1-Math.exp(-4.5*y)).multiplyScalar(1.75);
        addGlow(0.38*cloud+0.9*mu**12+11*mu**480+52*mu**2600);
      } else {
        color.copy(ocean).lerp(sand,0.5-0.42*Math.sin(3*a+0.9*Math.cos(7*a))).multiplyScalar(0.35+0.8*r);
        addGlow(0.36*Math.exp(26*y)+0.16*Math.max(0,Math.sin(a*23))*r**18);
      }
      pixels[k]=THREE.DataUtils.toHalfFloat(color.r);
      pixels[k+1]=THREE.DataUtils.toHalfFloat(color.g);
      pixels[k+2]=THREE.DataUtils.toHalfFloat(color.b);
      pixels[k+3]=0x3c00;
    }
  }
  const src=new THREE.DataTexture(pixels,w,h,THREE.RGBAFormat,THREE.HalfFloatType);
  src.mapping=THREE.EquirectangularReflectionMapping;
  src.needsUpdate=true;
  const pmrem=new THREE.PMREMGenerator(renderer);
  const env=pmrem.fromEquirectangular(src);
  src.dispose(); pmrem.dispose();
  return env.texture;
}

// Per-material patch. Keep Three's other programs and the shadow pass intact.
export function installAtmosphere(scene) {
  const visited=new Set();
  scene.traverse(o=>{
    if(!o.material) return;
    for(const m of Array.isArray(o.material)?o.material:[o.material]){
      if (visited.has(m)||m.isShaderMaterial||!m.fog) continue;
      visited.add(m);
      const build=m.onBeforeCompile, key=m.customProgramCacheKey();
      m.customProgramCacheKey=()=>key+'-island-air-v1';
      m.onBeforeCompile=function(shader,renderer){
        build.call(this,shader,renderer);
        Object.assign(shader.uniforms,lookUniforms,{uAirLight:{value:SUN}});
        shader.vertexShader='varying vec3 vAirRay;\n'+shader.vertexShader.replace('#include <fog_vertex>',`
          #include <fog_vertex>
          vAirRay = mvPosition.xyz * mat3(viewMatrix);
        `);
        shader.fragmentShader=lookGLSL+'uniform vec3 uAirLight; varying vec3 vAirRay;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`
          #ifdef USE_FOG
            float airD = length(vAirRay);
            float airHeight = max(0.,cameraPosition.y + 0.5*vAirRay.y);
            float high = 1.0-exp(-airHeight*0.0021);
            float path = uLight.z * fogDensity * airD * mix(1.0,0.56,high);
            float haze = 1.0-exp(-path*(0.55+0.49*path));
            float towards = max(0., dot(vAirRay/max(airD,0.1),uAirLight));
            // A low layer of sea mist separates successive silhouettes.
            float marine=(1.-smoothstep(5.,146.,airHeight))*smoothstep(36.,650.,airD);
            haze+=marine*(.069+.11*pow(towards,6.))*(1.-haze)*min(uLight.z,1.38);
            vec3 mist = mix(vec3(.749,.694,.613),vec3(.414,.602,.734),high);
            mist += vec3(.256,.115,.022)*pow(towards,6.);
            mist=mix(mist,vec3(.72,.813,.89),uLight.y);
            mist=mix(mist,vec3(.087,.144,.229),uLight.x);
            gl_FragColor.rgb = mix(gl_FragColor.rgb,mist,haze);

          #endif
          gl_FragColor.rgb = filmGrade(gl_FragColor.rgb);
        `);
      };
    }
  });
}

export function makeSky(noise,clock) {
  const mat=new THREE.ShaderMaterial({
    side:THREE.BackSide, depthWrite:false, fog:false,
    uniforms:{...lookUniforms,uTime:clock,uNoise:{value:noise},uSun:{value:SUN}},
    vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir=position;
        vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=p.xyww;
      }
    `,
    fragmentShader:lookGLSL+`
      varying vec3 vDir;
      uniform vec3 uSun;
      uniform float uTime;
      uniform sampler2D uNoise;
      // Stable hemisphere coordinates avoid streaking near the zenith or a
      // vertical seam. Use the angular pixel width to soften subpixel stars.
      vec3 starlight(vec2 p,float freq,float density){
        vec2 cell=p*freq;
        vec2 i=floor(cell);
        vec3 v=fract(vec3(i.xyx)*vec3(.1031,.11369,.13787));
        v+=dot(v,v.yzx+19.19);
        vec3 h=fract((v.xxy+v.yxx)*v.zyx);
        vec2 off=fract(cell)-.16-.68*h.xy;
        float pixel=clamp(length(fwidth(cell)),.036,.29);
        float r=length(off)/pixel;
        float point=exp(-r*r*6.9)+.046*exp(-r*r*.78);
        float shine=step(1.-density,h.z)*pow(h.z,16.)*point;
        return mix(vec3(.51,.74,1.),vec3(1.,.81,.58),h.x)*shine;
      }
      void main(){
        vec3 d=normalize(vDir);
        float h=max(d.y,0.0), mu=clamp(dot(d,uSun),-1.,1.);
        float rayleigh=0.75*(1.+mu*mu);
        float g=.79, mie=(1.-g*g)/pow(max(.02,1.+g*g-2.*g*mu),1.5);
        float solar=pow(max(mu,0.),5.);
        vec3 horizon=vec3(.58,.437,.306)+vec3(.87,.269,.024)*solar;
        vec3 zenith=vec3(.026,.102,.174)*(.74+.26*rayleigh);
        vec3 sky=mix(horizon,zenith,1.-exp(-8.7*h));
        sky+=vec3(.94,.431,.133)*mie*.017;
        // Project the cloud deck to a high plane. Sample neighbouring optical
        // depths along the sun to give the underside and torn edges different light.
        vec2 uv=d.xz/(h+.095)*vec2(.107,.168)+uTime*vec2(.00035,.00019);
        vec2 flow=texture2D(uNoise,uv*.75).ba-.5;
        uv+=flow*.011;
        vec2 toSun=normalize(uSun.xz);
        vec4 layer=texture2D(uNoise,uv);
        float lo=layer.r, mid=texture2D(uNoise,uv*3.86).r;
        float hi=texture2D(uNoise,uv*14.74+uTime*.0007).r;
        float wisps=texture2D(uNoise,uv*vec2(37.,70.)).r;
        float mass=lo*.57+mid*.255+hi*.125+wisps*.05;
        float lighting=texture2D(uNoise,uv+toSun*.016).r*.70+
                       texture2D(uNoise,uv*3.86+toSun*.033).r*.30;
        float cloud=smoothstep(.487,.584,mass)*smoothstep(.021,.122,h);
        float shadow=smoothstep(.407,.633,lighting+.44*(mass-.49));
        float edge=clamp((mass-lighting)*4.+.14,0.,1.);
        vec3 vapor=mix(vec3(.298,.32,.331),vec3(.071,.109,.155),shadow);
        vapor+=vec3(.87,.503,.204)*(.14+solar)*edge;
        vapor+=vec3(.84,.357,.102)*solar*(1.-smoothstep(.49,.57,mass));
        vapor*=.79+hi*.45;
        sky=mix(sky,vapor,cloud*.9);
        float radius=length(d-uSun);
        float disk=1.-smoothstep(.011,.014,radius);
        sky+=vec3(1.,.633,.237)*(disk*18.+1.7*exp(-radius*21.)+.40*exp(-radius*5.5))*(1.-cloud*.93);
        float flare=exp(-abs(d.y-uSun.y)*118.)*exp(-radius*3.85);
        sky+=vec3(1.,.56,.24)*flare*.16;
        vec3 clearDay=mix(vec3(.58,.86,1.18),vec3(.033,.162,.439),1.-exp(-4.5*h));
        clearDay+=vec3(1.,.92,.76)*(.032*mie+disk*18.);
        clearDay=mix(clearDay,mix(vec3(1.68,1.77,1.9),vec3(.407,.51,.64),shadow),cloud*.85);
        sky=mix(sky,clearDay,uLight.y);
        if(uLight.x>.5) {
          vec2 starsUV=d.xz/(1.+max(h,0.));
          vec3 field=starlight(starsUV,103.,.064)+starlight(starsUV+.324,193.,.028)*.29;
          vec3 nocturne=mix(vec3(.018,.035,.072),vec3(.0018,.0036,.015),1.-exp(-6.2*h));
          float galaxy=pow(1.-clamp(abs(d.z*.45+d.y*.72-d.x*.48),0.,1.),9.);
          nocturne+=vec3(.007,.01,.021)*galaxy*(.36+hi)*uLight.w;
          nocturne+=field*(.52+galaxy)*smoothstep(.014,.21,h)*uLight.w;
          float moon=1.-smoothstep(.021,.023,radius);
          float maria=texture2D(uNoise,d.xz*11.).r;
          nocturne+=vec3(.64,.82,1.)*(moon*(.35+1.76*maria)+.119*exp(-radius*19.)+.024*exp(-radius*4.));
          vec3 nightCloud=vec3(.009,.014,.027)*(.39+edge+hi)+vec3(.075,.118,.182)*edge*pow(max(0.,mu),14.);
          sky=mix(nocturne,nightCloud,cloud*.65);
        }
        gl_FragColor=vec4(sky,1.);

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=filmGrade(gl_FragColor.rgb);
      }
    `
  });
  const sky=new THREE.Mesh(new THREE.SphereGeometry(7400,32,16),mat);
  sky.renderOrder=90;
  sky.frustumCulled=false;
  return sky;
}
