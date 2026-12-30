import * as THREE from 'three';
// Light shafts have depth-tested, feathered edges. Anchor each source in
// world space and compute its apparent width perpendicular to the viewer.
export function waterfront(w){
  const base=[],seeds=[],uv=[],ix=[],lights=[],hues=[];
  function lamp(x,y,z,t){
    lights.push(x,y,z);hues.push(t);
  }
  function beam(x,y,z,phase,az,h,tint){
    const n=base.length/3;
    for(let i=0;i<4;i++){
      base.push(x,y,z);seeds.push(phase,az,h,tint);
      uv.push(i&1?1:-1,i<2?0:1);
    }
    ix.push(n,n+1,n+2,n+2,n+1,n+3);lamp(x,y+.24,z,1);
  }
  for(const [i,c] of w.cities.entries()){
    const a=c.seaAngle,b=Math.cos(a),d=Math.sin(a);
    for(let j=-15;j<=15;j++){
      const along=j*18.6;
      let x,z,y;
      for(let k=580;k>0;k-=4){
        x=c.x+k*b-along*d;z=c.z+k*d+along*b;y=w.getHeight(x,z);
        if(y>.83)break;
      }
      if(j%9===0||j===-13||j===14)
        beam(x,y+.76,z,j*.31+i*1.84,a,165+50*Math.sin(j*.7),j%2?.82:.12);
      lamp(x,y+.89,z,.35);
    }
    const high=w.districts.filter(e=>Math.hypot(e.x-c.x,e.z-c.z)<c.radius).sort((a,b)=>b.h-a.h);
    high.forEach((e,k)=>{
      const y=e.y+e.h+(e.cap||0)+.72;
      if(k%2===0)lamp(e.x,y+(e.antenna||0),e.z,.75);
      if(k===2||k===7||k===11)beam(e.x,y,e.z,k*2+i*1.39,a+.52,170+.51*e.h,k===7?.18:.96);
    });
  }
  for(let k=0;k<w.track.samples.length;k+=11){
    const q=w.track.samples[k],s=k%2?1:-1;
    if(q.x>380)continue;
    const x=q.x+q.rx*s*34,z=q.z+q.rz*s*34,y=w.getHeight(x,z);
    if(y>1)lamp(x,y+1.12,z,.24);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(base,3));
  g.setAttribute('beam',new THREE.Float32BufferAttribute(seeds,4));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const mix={transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:w.clock}};
  const cones=new THREE.Mesh(g,new THREE.ShaderMaterial({
    ...mix,side:THREE.DoubleSide,forceSinglePass:true,
    vertexShader:`attribute vec4 beam;
      uniform float t;varying vec2 v;varying vec3 tint;
      void main(){
        float a=beam.y,phase=beam.x;
        float swing=.46*sin(t*.189+phase)+.16*sin(t*.31+phase*2.);
        vec3 axis=normalize(vec3(.31*cos(a)-swing*sin(a),1.,.31*sin(a)+swing*cos(a)));
        vec3 away=cameraPosition-position;
        vec3 side=normalize(cross(axis,away));
        vec3 p=position+axis*uv.y*beam.z+side*uv.x*(.84+.069*beam.z*uv.y);
        float f=.14+.86*pow(.5+.5*sin(.437*t+phase),2.);
        f*=smoothstep(4.,39.,length(away))*(1.-smoothstep(850.,2450.,length(away)));
        tint=mix(vec3(.21,.54,1.),vec3(.8,.91,1.),beam.w)*f;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        v=uv;
      }`,
    fragmentShader:`varying vec2 v;varying vec3 tint;
      void main(){
        float glow=exp(-4.5*v.x*v.x)*(.092+.39*exp(-4.6*v.y))*(1.-smoothstep(.31,1.,v.y));
        gl_FragColor=vec4(tint,glow);
      }`
  }));
  cones.frustumCulled=false;w.lamps.add(cones);
  const spots=new THREE.BufferGeometry();
  spots.setAttribute('position',new THREE.Float32BufferAttribute(lights,3));
  spots.setAttribute('hue',new THREE.Float32BufferAttribute(hues,1));
  const dots=new THREE.Points(spots,new THREE.ShaderMaterial({...mix,
    vertexShader:`attribute float hue;uniform float t;varying vec3 tint;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float f=.61+.33*sin(t*.62+dot(position.xz,vec2(.021,.014)));
        tint=mix(vec3(.52,.68,.92),vec3(.93,.96,1.),hue)*f*(1.-smoothstep(740.,2550.,-p.z));
        gl_PointSize=clamp(3200./max(1.,-p.z),3.8,31.);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`varying vec3 tint;void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,1.33*exp(-155.*r*r)+.34*exp(-6.7*r));
    }`
  }));
  w.lamps.add(dots);
}
