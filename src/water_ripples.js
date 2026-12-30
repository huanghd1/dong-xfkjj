import * as THREE from 'three';

// Track positions in world space, with one continuously moving sample at the bow.
// The same history drives displacement, reflected light, and foam on both sea meshes.
const COUNT = 15;
export class Wake {
  constructor() {
    this.path = Array.from({length:COUNT},()=>new THREE.Vector4());
    this.uniforms = {
      uTrack:{value:this.path},
      uCount:{value:0},
      uPulse:{value:new THREE.Vector3(0,0,9)}
    };
  }

  reset(){
    this.uniforms.uCount.value=0;
    this.uniforms.uPulse.value.z=9;
  }

  update(v,dt){
    const u=this.uniforms, p=this.path, pos=v.position;
    u.uPulse.value.z+=dt;
    let n=u.uCount.value;
    for(let i=0;i<n;i++)p[i].z+=dt;
    const speed=Math.hypot(v.velocity.x,v.velocity.z);
    const force=THREE.MathUtils.smoothstep(speed,1,22)*
      (.59+.41*Math.min(1,speed/86))*(1-THREE.MathUtils.smoothstep(pos.y,2.5,7.8));
    if(!n && (!v.overWater || force<.001))return;
    if(!n){
      p[0].set(pos.x,pos.z,0,0);
      p[1].copy(p[0]);
      n=2;
    }
    const len=Math.hypot(p[1].x-pos.x,p[1].y-pos.z);
    if(p[1].z>.116 || len>6.2){
      n=Math.min(COUNT,n+1);
      for(let i=n-1;i>0;i--)p[i].copy(p[i-1]);
    }
    p[0].set(pos.x,pos.z,0,v.overWater?force:0);
    let active=false;
    for(let i=0;i<n;i++)if(p[i].w>.001)active=true;
    u.uCount.value=active?n:0;
  }
}

// xy = signed offset from the path, z = age, w = pressure. A bounded segment
// projection follows skids and tight turns without rotating old wash with the hull.
export const wakeGLSL = `
  uniform vec4 uTrack[${COUNT}];
  uniform int uCount;
  uniform vec3 uPulse;
  uniform vec4 uPlayer;
  uniform vec2 uMotion;
  uniform float uSquad;
  uniform vec4 uUnit[6];
  // Each jet makes an independent, narrow fan of aerated water. At the low
  // pass the flight path is nearly straight over the 65 m lifetime of a crest.
  vec4 flightWake(vec2 p){
    vec4 w=vec4(0.);
    if(uSquad<.002 || distance(p,uUnit[3].xy)>97.)return w;
    float best=1e4;
    float force=uSquad;
    for(int j=1;j<6;j++){
      vec4 body=uUnit[j];
      vec2 axis=body.zw;
      vec2 d=p-body.xy;
      float aft=-dot(axis,d);
      vec2 side=d+axis*aft;
      float dist=dot(side,side);
      if(aft>0. && aft<69. && dist<best){
        best=dist;
        w=vec4(side,aft*.0026,force*(1.-smoothstep(17.,68.,aft)));
      }
    }
    return w;
  }
  vec4 traceWake(vec2 p){
    vec4 path=flightWake(p);
    if(uCount<2 || distance(p,uPlayer.xy)>114.) return path;
    float best=676.;
    vec4 team=path;
    vec4 a=uTrack[0];
    for(int i=1;i<${COUNT};i++){
      if(i>=uCount)break;
      vec4 b=uTrack[i];
      vec2 q=p-a.xy, axis=b.xy-a.xy;
      float t=clamp(dot(q,axis)/max(.00001,dot(axis,axis)),0.,1.);
      vec2 d=q-axis*t;
      float r2=dot(d,d);
      if(r2<best){
        best=r2;
        vec2 s=mix(a.zw,b.zw,t);
        float fade=1.-smoothstep(.52,1.,(float(i-1)+t)/${COUNT-1}.);
        float w=s.y*fade*(1.-smoothstep(.68,1.57,s.x));
        path=w>team.w?vec4(d,s.x,w):team;
      }
      a=b;
    }
    return path;
  }
  float spread(vec4 w){
    return 1.08+2.55*(1.-exp(-w.z*8.))+(6.+12.*w.w)*w.z;
  }
  float pulse(vec2 p){
    if(uPulse.z>1.03)return 0.;
    float r=distance(p,uPulse.xy)-2.-uPulse.z*(39.-13.*uPulse.z);
    return exp(-.49*r*r)*sin(r*2.45)*(1.-smoothstep(.1,1.03,uPulse.z));
  }
`;

// Foam entrains air under the crest, then breaks up into strands. All detail
// comes from the water spectrum already sampled for lighting.
export const wakeDetail = `
    vec4 path=traceWake(p);
    float churn=0.,wash=0.;
    if(path.w>.001){
      float age=path.z, r=length(path.xy), width=spread(path);
      float turbulence=(chop.b-.5)*1.12+(cap.a-.5)*.82+(mid.r-.5)*2.3;
      float d=r-width+turbulence*(.73+age*1.38);
      float line=1./(.49+age*1.64);
      float face=exp(-d*d*line*line);
      float ridge=exp(-abs(d+1.15+age*1.85)*line*1.55);
      float bore=1.-smoothstep(.63,1.19,r/(width+.3));
      float born=smoothstep(0.,.021,age);
      float e=path.w*born;
      float bubbles=cap.b*.25+spray.a*.41+froth.b*.34;
      float air=smoothstep(.43,.68,bubbles+.18*(fine.g-.5));
      float roil=.5+.5*sin(6.7*r+8.*turbulence-age*21.);
      float jet=exp(-abs(r-.75-age*1.1)*1.25);
      float braid=smoothstep(.31,.72,.5+.5*sin(r*3.9+chop.b*3.1+mid.r*8.+turbulence));
      float feather=exp(-abs(d-1.43-age*2.6)*1.49);
      wash=e*(bore*.52+face*.35+.27*jet+.14*roil*bore);
      churn=e*((1.06*face+.38*ridge+.27*feather)*(.20+1.23*air)+
        bore*(.036+air*(.31+jet*.81+braid*.28+roil*.22))*(1.-smoothstep(.12,1.05,age)));
      vec2 dir=path.xy/max(.08,r);
      slope+=e*dir*(.52*face*line*d-.17*ridge);
      slope+=wash*((spray.rg-.5)*.67+(froth.rg-.5)*.41);
    }
    float front=pulse(p);
    vec2 dp=p-uPlayer.xy;
    float gap=1.-smoothstep(2.6,7.8,uMotion.y);
    if(dot(dp,dp)<132. && gap>0.){
      float r=length(dp);
      float hover=gap*(1.-smoothstep(1.,15.,uMotion.x))*exp(-.075*(r-2.)*(r-2.));
      slope+=dp/max(.1,r)*hover*.085*cos(r*4.2-uTime*6.+cap.r*1.7);
      churn+=hover*.24*smoothstep(.41,.74,cap.a*.43+spray.b*.57);
    }
    if(abs(front)>.001){
      vec2 outDir=p-uPulse.xy;
      slope+=outDir/max(.1,length(outDir))*front*.31;
      churn+=abs(front)*(.11+froth.a)*smoothstep(.32,.62,mid.r*.48+cap.b*.52);
    }
`;
