// The five nearest underway launches share a water pass. Project onto the
// osculating circle of each boat's route so foam bends to follow a turn.
export const launchWake = `
  uniform vec4 uLaunch[5];
  uniform vec4 uBend[5];
  uniform int uBoats;
  vec4 launchTrack(vec2 p){
    vec4 result=vec4(0.);
    float best=1.e5;
    for(int i=0;i<5;i++){
      if(i>=uBoats)break;
      vec2 d=p-uLaunch[i].xy;
      if(dot(d,d)>15000.)continue;
      vec4 shape=uBend[i];
      vec2 arc=uLaunch[i].zw;
      float k=shape.x;
      float x=-dot(d,arc);
      float y=dot(d,vec2(-arc.y,arc.x));
      if(x< -15.||x>108.)continue;
      float a=max(0.,x-4.);
      float bend=.5*k*a*a;
      float offset=(y-bend)*inversesqrt(1.+k*k*a*a);
      float score=abs(offset)+.072*abs(x);
      if(score<best){
        best=score;
        result=vec4(x/shape.y,offset/shape.y,shape.w,shape.z);
      }
    }
    return result;
  }
`;
export const launchFoam = `
  vec4 trail=launchTrack(p);
  float boatShade=0.;
  if(trail.z>.001){
    float x=trail.x;
    float y=abs(trail.y);
    float bow=smoothstep(-10.,-4.,x);
    float behind=max(0.,x-6.);
    float life=1.-smoothstep(18.,trail.w*4.95,behind);
    float noise=.41*(chop.r-.5)+.62*(mid.b-.5)+(cap.g-.5);
    float wing=y-2.25-.236*(x+5.)+noise*(1.2+behind*.068);
    float sheet=wing/(.62+.041*behind);
    float fan=exp(-sheet*sheet)+.42*exp(-1.5*abs(sheet+2.27));
    float foam=cap.a*.26+froth.a*.34+spray.b*.4;
    float veil=smoothstep(.3,.68,foam+.17*noise);
    float screw=exp(-abs(y-1.27+noise)/(.69+.045*behind))*smoothstep(6.2,9.85,x);
    float boil=smoothstep(5.,12.,x)*(1.-smoothstep(1.72,3.92+.122*behind,y+noise));
    float factor=trail.z*bow*life;
    float impact=exp(-abs(y-1.85-.13*(x+6.)+.42*noise)*1.64)*exp(-.046*(x+5.)*(x+5.));
    churn+=impact*trail.z*(.56+veil*.96);
    wash+=impact*.65;
    wash+=factor*(.87*screw+.73*boil+.26*fan);
    churn+=factor*(fan*(.31+1.19*veil)+(.43*boil+.95*screw)*(.29+veil));
    slope+=factor*(spray.rg-.5)*(.32*fan+.28*boil);
    boatShade=trail.z*exp(-.0071*x*x-.081*y*y)*smoothstep(-12.,-7.,x);
  }
`;
