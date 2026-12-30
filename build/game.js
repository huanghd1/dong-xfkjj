function Ju(s){let{canvas:t,hud:e}=s,i=e.moveStick,n=document.getElementById("touch-boost"),r=document.getElementById("btn-clear"),a=document.querySelector(".hud-layer"),o=new Map,c=null,l=null,h=null;function u(x){e._closeSensPanel(),e._clearTouch(),a.classList.toggle("clear-screen",x),a.inert=x,h=null,r.blur()}r.hidden=!1,r.addEventListener("click",()=>u(!0)),e.resetGestures=()=>{o.clear(),c=l=h=null,i.x=i.y=i.amount=0,s.isOrbitDragging=!1};function d(x){if(x.pointerType==="mouse"&&x.currentTarget===t)return;x.preventDefault();let p=x.currentTarget===n,g=t.getBoundingClientRect(),y=s.rotated?x.clientY<g.top+g.height/2:x.clientX<g.left+g.width/2,_=!p&&y&&!s.show?.watching;if((_?c:l)!==null)return;_?c=x.pointerId:l=x.pointerId;let v=Math.min(66,Math.max(39,t.clientHeight*.128));o.set(x.pointerId,{drive:_,pedal:p,x:x.clientX,y:x.clientY,at:x.timeStamp,radius:v,moving:!1,previousX:0,previousY:0});try{x.currentTarget.setPointerCapture(x.pointerId)}catch{}s.audio.unlock()}function f(x){let p=o.get(x.pointerId);if(!p)return;let g=x.clientX-p.x,y=x.clientY-p.y;s.rotated&&([g,y]=[y,-g]);let _=Math.hypot(g,y),v=p.pedal?8:5;if(!(!p.moving&&_<=v)){if(s.harborView=!1,p.drive){let b=Math.min(1,Math.max(0,(_-v)/(p.radius-v)));i.x=g*b/Math.max(_,.001),i.y=y*b/Math.max(_,.001),i.amount=b}else{let b=p.moving?1:1-v/_,S=(g-p.previousX)*b,M=(y-p.previousY)*b,E=Math.PI/Math.max(350,t.clientWidth*.49);s.camYaw-=S*E*s.camSensX*.78;let C=s.camInvertY?-1:1,w=s.camPitch-M*E*s.camSensY*.49*C;s.camPitch=Math.max(-.83,Math.min(.92,w)),s.isOrbitDragging=s.hasUserAim=!0}p.previousX=g,p.previousY=y,p.moving=!0}}function m(x){let p=o.get(x.pointerId);p&&(o.delete(x.pointerId),p.drive?(c=null,i.x=i.y=i.amount=0):(l=null,s.isOrbitDragging=!1),!(p.pedal||p.moving||x.type!=="pointerup"||x.timeStamp-p.at>360)&&(a.classList.contains("clear-screen")?u(!1):p.drive||(h&&p.at-h.at<330&&Math.hypot(p.x-h.x,p.y-h.y)<35?(s.recenterCamera(),h=null):h=p)))}for(let x of[t,n]){x.addEventListener("pointerdown",d),x.addEventListener("pointermove",f);for(let p of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(p,m);x.addEventListener("contextmenu",p=>p.preventDefault())}}var Ce=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(hover: hover)").matches,Ka=document.documentElement;Ka.classList.toggle("phone",Ce);function Ol(){let s=Ce&&innerHeight>innerWidth;return Ka.classList.toggle("rotated",s),s}Ol();function Ku(s){if(!Ce)return;Ju(s);let t=document.getElementById("btn-fullscreen"),e=()=>{let r=!!document.fullscreenElement;if(t.textContent=r?"\u9000\u51FA":"\u5168\u5C4F",t.setAttribute("aria-label",r?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u6A2A\u5411\u6E38\u73A9"),!r)try{screen.orientation?.unlock?.()}catch{}requestAnimationFrame(()=>s._onResize())};document.fullscreenEnabled&&Ka.requestFullscreen&&(t.hidden=!1,t.addEventListener("click",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await Ka.requestFullscreen({navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}}}catch{s.hud.showToast("\u5F53\u524D\u6D4F\u89C8\u5668\u9650\u5236\u5168\u5C4F\uFF0C\u6A2A\u63E1\u624B\u673A\u5373\u53EF\u6E38\u73A9",2)}t.blur()}),document.addEventListener("fullscreenchange",e));let i,n=()=>{clearTimeout(i),i=setTimeout(()=>s._onResize(),110)};window.visualViewport?.addEventListener("resize",n),screen.orientation?.addEventListener("change",n),window.addEventListener("pageshow",n)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gd=0,Th=1,Wd=2;var Es=1,Xd=2,fr=3,Jn=0,ui=1,le=2,Dn=0,pr=1,di=2,Rh=3,Ah=4,qd=5;var ws=100,Yd=101,Zd=102,$d=103,Jd=104,Kd=200,jd=201,Qd=202,tf=203,Ch=204,Ih=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,cf=212,lf=213,hf=214,Oo=0,Ho=1,Vo=2,js=3,Go=4,Wo=5,Xo=6,qo=7,bc=0,uf=1,df=2,pn=0,Ph=1,Lh=2,Dh=3,Ma=4,Fh=5,Nh=6,Uh=7;var zh=300,Fn=301,Kn=302,Ts=303,_a=304,Ze=1e3,hn=1001,Yo=1002,ke=1003,Ec=1004;var Bh=1005;var Fe=1006,ff=1007;var Ri=1008;var Ai=1009,kh=1010,Oh=1011,mr=1012,wc=1013,tn=1014,Di=1015,Fi=1016,Tc=1017,Rc=1018,Rs=1020,Hh=35902,Vh=35899,Gh=1021,Wh=1022,Ni=1023,un=1026,mn=1027,gn=1028,Ac=1029,jn=1030,Cc=1031;var Ic=1033,Sa=33776,ba=33777,Ea=33778,wa=33779,Pc=35840,Lc=35841,Dc=35842,Fc=35843,Nc=36196,Uc=37492,zc=37496,Bc=37488,kc=37489,Ta=37490,Oc=37491,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,$c=37816,Jc=37817,Kc=37818,jc=37819,Qc=37820,tl=37821,el=36492,il=36494,nl=36495,sl=36283,rl=36284,Ra=36285,al=36286;var Or=2300,Zo=2301,zo=2302,mh=2303,gh=2400,xh=2401,vh=2402;var pf=3200;var Aa=0,mf=1,Nn="",Ee="srgb",Hr="srgb-linear",Vr="linear",Ae="srgb";var Bo=7680;var gf=519,xf=512,vf=513,yf=514,Xh=515,Mf=516,_f=517,qh=518,Yh=519,Zh=35044,si=35048;var $h="300 es",Bi=2e3,Qs=2001;function wm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function Rm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sf(){let s=tr("canvas");return s.style.display="block",s}var ju={},er=null;function Gr(...s){let t="THREE."+s.shift();er?er("log",t,...s):console.log(t,...s)}function bf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Jt(...s){s=bf(s);let t="THREE."+s.shift();if(er)er("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=bf(s);let t="THREE."+s.shift();if(er)er("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ki(...s){let t=s.join(" ");t in ju||(ju[t]=!0,Jt(...s))}function Ef(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wf={[Oo]:Oo,[Vo]:Xo,[Go]:Go,[js]:Wo,[Ho]:Ho,[Xo]:Vo,[qo]:qo,[Wo]:js},dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,Js=Math.PI/180,ir=180/Math.PI;function Un(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[s&255]+xi[s>>8&255]+xi[s>>16&255]+xi[s>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function Jh(s,t){return(s%t+t)%t}function Am(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Cm(s,t,e){return s!==t?(e-s)/(t-s):0}function zr(s,t,e){return(1-e)*s+e*t}function Im(s,t,e,i){return zr(s,t,1-Math.exp(-e*i))}function Pm(s,t=1){return t-Math.abs(Jh(s,t*2)-t)}function Lm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Dm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Fm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Nm(s,t){return s+Math.random()*(t-s)}function Um(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(Qu=s);let t=Qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bm(s){return s*Js}function km(s){return s*ir}function Om(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Hm(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ca(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Vm(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ol(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Qt={DEG2RAD:Js,RAD2DEG:ir,generateUUID:Un,clamp:ce,euclideanModulo:Jh,mapLinear:Am,inverseLerp:Cm,lerp:zr,damp:Im,pingpong:Pm,smoothstep:Lm,smootherstep:Dm,randInt:Fm,randFloat:Nm,randFloatSpread:Um,seededRandom:zm,degToRad:Bm,radToDeg:km,isPowerOfTwo:Om,ceilPowerOfTwo:Hm,floorPowerOfTwo:Ca,setQuaternionFromProperEuler:Vm,normalize:jh,denormalize:Kh},su=class su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};su.prototype.isVector2=!0;var ut=su,We=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),f=c(n/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ru=class ru{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ru.prototype.isVector3=!0;var A=ru,Hl=new A,td=new We,au=class au{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],y=n[1],_=n[4],v=n[7],b=n[2],S=n[5],M=n[8];return r[0]=a*x+o*y+c*b,r[3]=a*p+o*_+c*S,r[6]=a*g+o*v+c*M,r[1]=l*x+h*y+u*b,r[4]=l*p+h*_+u*S,r[7]=l*g+h*v+u*M,r[2]=d*x+f*y+m*b,r[5]=d*p+f*_+m*S,r[8]=d*g+f*v+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var ne=au,Vl=new ne,ed=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let s={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(n.r=Ks(n.r),n.g=Ks(n.g),n.b=Ks(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Nn?Vr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Hr]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),s}var ge=Gm();function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ps,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ps===void 0&&(Ps=tr("canvas")),Ps.width=t.width,Ps.height=t.height;let n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wm=0,fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Gl(n[a].image)):r.push(Gl(n[a]))}else r=Gl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$o.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Xm=0,Wl=new A,ii=class s extends dn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=hn,n=hn,r=Fe,a=Ri,o=Ni,c=Ai,l=s.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Un(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ze:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ze:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=zh;ii.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(f+1)/2,b=(g+1)/2,S=(h+d)/4,M=(u+x)/4,E=(m+p)/4;return _>v&&_>b?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):v>b?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=S/n,r=E/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=M/r,n=E/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var _e=ou,Jo=class extends dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wr=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sc=class Sc{constructor(t,e,i,n,r,a,o,c,l,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,f,m,x,p)}set(t,e,i,n,r,a,o,c,l,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qm,t,Ym)}lookAt(t,e,i){let n=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Gn.crossVectors(i,Ci),Gn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Gn.crossVectors(i,Ci)),Gn.normalize(),ja.crossVectors(Ci,Gn),n[0]=Gn.x,n[4]=ja.x,n[8]=Ci.x,n[1]=Gn.y,n[5]=ja.y,n[9]=Ci.y,n[2]=Gn.z,n[6]=ja.z,n[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],_=i[7],v=i[11],b=i[15],S=n[0],M=n[4],E=n[8],C=n[12],w=n[1],I=n[5],D=n[9],L=n[13],z=n[2],U=n[6],X=n[10],k=n[14],G=n[3],F=n[7],$=n[11],rt=n[15];return r[0]=a*S+o*w+c*z+l*G,r[4]=a*M+o*I+c*U+l*F,r[8]=a*E+o*D+c*X+l*$,r[12]=a*C+o*L+c*k+l*rt,r[1]=h*S+u*w+d*z+f*G,r[5]=h*M+u*I+d*U+f*F,r[9]=h*E+u*D+d*X+f*$,r[13]=h*C+u*L+d*k+f*rt,r[2]=m*S+x*w+p*z+g*G,r[6]=m*M+x*I+p*U+g*F,r[10]=m*E+x*D+p*X+g*$,r[14]=m*C+x*L+p*k+g*rt,r[3]=y*S+_*w+v*z+b*G,r[7]=y*M+_*I+v*U+b*F,r[11]=y*E+_*D+v*X+b*$,r[15]=y*C+_*L+v*k+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=c*f-l*d,_=o*f-l*u,v=o*d-c*u,b=a*f-l*h,S=a*d-c*h,M=a*u-o*h;return e*(x*y-p*_+g*v)-i*(m*y-p*b+g*S)+n*(m*_-x*b+g*M)-r*(m*v-x*S+p*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*o-i*a,_=e*c-n*a,v=e*l-r*a,b=i*c-n*o,S=i*l-r*o,M=n*l-r*c,E=h*x-u*m,C=h*p-d*m,w=h*g-f*m,I=u*p-d*x,D=u*g-f*x,L=d*g-f*p,z=y*L-_*D+v*I+b*w-S*C+M*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return t[0]=(o*L-c*D+l*I)*U,t[1]=(n*D-i*L-r*I)*U,t[2]=(x*M-p*S+g*b)*U,t[3]=(d*S-u*M-f*b)*U,t[4]=(c*w-a*L-l*C)*U,t[5]=(e*L-n*w+r*C)*U,t[6]=(p*v-m*M-g*_)*U,t[7]=(h*M-d*v+f*_)*U,t[8]=(a*D-o*w+l*E)*U,t[9]=(i*w-e*D-r*E)*U,t[10]=(m*S-x*v+g*y)*U,t[11]=(u*v-h*S-f*y)*U,t[12]=(o*C-a*I-c*E)*U,t[13]=(e*I-i*C+n*E)*U,t[14]=(x*_-m*b-p*y)*U,t[15]=(h*b-u*_+d*y)*U,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,y=c*l,_=c*h,v=c*u,b=i.x,S=i.y,M=i.z;return n[0]=(1-(x+g))*b,n[1]=(f+v)*b,n[2]=(m-_)*b,n[3]=0,n[4]=(f-v)*S,n[5]=(1-(d+g))*S,n[6]=(p+y)*S,n[7]=0,n[8]=(m+_)*M,n[9]=(p-y)*M,n[10]=(1-(d+x))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ls.set(n[0],n[1],n[2]).length(),o=Ls.set(n[4],n[5],n[6]).length(),c=Ls.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Yi.copy(this);let l=1/a,h=1/o,u=1/c;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Bi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Bi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Bi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Bi)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Sc.prototype.isMatrix4=!0;var oe=Sc,Ls=new A,Yi=new oe,qm=new A(0,0,0),Ym=new A(1,1,1),Gn=new A,ja=new A,Ci=new A,nd=new oe,sd=new We,Je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,rd=new A,Ds=new We,Sn=new oe,Qa=new A,Tr=new A,$m=new A,Jm=new We,ad=new A(1,0,0),od=new A(0,1,0),cd=new A(0,0,1),ld={type:"added"},Km={type:"removed"},Fs={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,Se=class s extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Je,i=new We,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new ne}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(od,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(od,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qa.copy(t):Qa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Tr,Qa,this.up):Sn.lookAt(Qa,Tr,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),Ds.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,$m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=t}};Se.DEFAULT_UP=new A(0,1,0);var ae=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},os={h:0,s:0,l:0};function Zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ge.workingColorSpace){if(t=Jh(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return ge.colorSpaceToWorking(this,n),this}setStyle(t,e=Ee){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ge.workingToColorSpace(vi.copy(this),t),Math.round(ce(vi.r*255,0,255))*65536+Math.round(ce(vi.g*255,0,255))*256+Math.round(ce(vi.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(vi.copy(this),e);let i=vi.r,n=vi.g,r=vi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Ee){ge.workingToColorSpace(vi.copy(this),t);let e=vi.r,i=vi.g,n=vi.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(os),Zi.s===0&&(Zi.h=os.h),os.s===0&&(os.h=Zi.h);let i=zr(Zi.h,os.h,e),n=zr(Zi.s,os.s,e),r=zr(Zi.l,os.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new Bt;Bt.NAMES=Tf;var qr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new A,bn=new A,$l=new A,En=new A,Ns=new A,Us=new A,hd=new A,Jl=new A,Kl=new A,jl=new A,Ql=new _e,th=new _e,eh=new _e,ps=class s{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$i.subVectors(t,e),n.cross($i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){$i.subVectors(n,e),bn.subVectors(i,e),$l.subVectors(t,e);let a=$i.dot($i),o=$i.dot(bn),c=$i.dot($l),l=bn.dot(bn),h=bn.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(a,En.y),c.addScaledVector(o,En.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ql.setScalar(0),th.setScalar(0),eh.setScalar(0),Ql.fromBufferAttribute(t,e),th.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(th,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(t,e,i,n){return $i.subVectors(i,e),bn.subVectors(t,e),$i.cross(bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),$i.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ns.subVectors(n,i),Us.subVectors(r,i),Jl.subVectors(t,i);let c=Ns.dot(Jl),l=Us.dot(Jl);if(c<=0&&l<=0)return e.copy(i);Kl.subVectors(t,n);let h=Ns.dot(Kl),u=Us.dot(Kl);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Ns,a);jl.subVectors(t,r);let f=Ns.dot(jl),m=Us.dot(jl);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(Us,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return hd.subVectors(r,n),o=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(hd,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ji):Ji.fromBufferAttribute(r,a),Ji.applyMatrix4(t.matrixWorld),this.expandByPoint(Ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ji),Ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),eo.subVectors(this.max,Rr),zs.subVectors(t.a,Rr),Bs.subVectors(t.b,Rr),ks.subVectors(t.c,Rr),!ih(Qm,zs,Bs,ks,eo)))return!1;Wn.subVectors(Bs,zs),Xn.subVectors(ks,Bs),cs.subVectors(zs,ks);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-cs.z,cs.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,cs.z,0,-cs.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-cs.y,cs.x,0];return ih(e,zs,Bs,ks,eo)?(io.crossVectors(Wn,Xn),e=[io.x,io.y,io.z],ih(e,zs,Bs,ks,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wn=[new A,new A,new A,new A,new A,new A,new A,new A],Ji=new A,to=new Ti,zs=new A,Bs=new A,ks=new A,Wn=new A,Xn=new A,cs=new A,Rr=new A,eo=new A,io=new A,ls=new A,Qm=[1,0,0,0,1,0,0,0,1];function ih(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ls.fromArray(s,r);let o=n.x*Math.abs(ls.x)+n.y*Math.abs(ls.y)+n.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ye=new A,no=new ut,t0=0,Me=class extends dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Zr=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}},e0=new Ti,Ar=new A,nh=new A,oi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):e0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(nh)),this.expandByPoint(Ar.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i0=0,zi=new oe,sh=new Se,Os=new A,Ii=new Ti,Cr=new Ti,cn=new A,so=new A,ro=new A,jt=class s extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,Ii.min),ro.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(Ii.min,Cr.min),ro.addVectors(Ii.max,Cr.max),Ii.expandByPoint(so),Ii.expandByPoint(ro)):(Ii.expandByPoint(Cr.min),Ii.expandByPoint(Cr.max))}Ii.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)cn.fromBufferAttribute(o,l),c&&(Os.fromBufferAttribute(t,l),cn.add(Os)),n=Math.max(n,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new A,c[C]=new A;let h=new A,u=new A,d=new A,f=new ut,m=new ut,x=new ut,p=new A,g=new A;function y(C,w,I){l[C]=l[w]=l[I]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),o[C].add(p),o[w].add(p),o[I].add(p),c[C].add(g),c[w].add(g),c[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,w=_.length;C<w;++C){let I=_[C],D=I.start,L=I.count;for(let z=D,U=Math.min(t.count,D+L);z<U;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new A,b=new A,S=new A,M=new A;function E(C){S.fromBufferAttribute(n,C),M.copy(S);let w=o[C];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(M.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(M,v).normalize()),b.crossVectors(M,w);let D=b.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,w=i.count;C<w;++C)l[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new Me(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ud(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ud(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Un()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var _i=new A,Cn=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?ol(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyMatrix4(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.applyNormalMatrix(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_i.fromBufferAttribute(this,e),_i.transformDirection(t),this.setXYZ(e,_i.x,_i.y,_i.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.data.array)}},rh=new A,n0=new A,s0=new ne,Ki=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=rh.subVectors(i,e).cross(n0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(rh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s0.getNormalMatrix(t),n=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,Oi=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=pr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sr=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hs,Ir=new A,Vs=new A,Gs=new A,Ws=new ut,Pr=new ut,Rf=new oe,ao=new A,Lr=new A,oo=new A,dd=new ut,ah=new ut,fd=new ut,Jr=class extends Se{constructor(t=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ms(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new Cn(i,3,0,!1)),Hs.setAttribute("uv",new Cn(i,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Gs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;co(ao.set(-.5,-.5,0),Gs,a,Vs,n,r),co(Lr.set(.5,-.5,0),Gs,a,Vs,n,r),co(oo.set(.5,.5,0),Gs,a,Vs,n,r),dd.set(0,0),ah.set(1,0),fd.set(1,1);let o=t.ray.intersectTriangle(ao,Lr,oo,!1,Ir);if(o===null&&(co(Lr.set(-.5,.5,0),Gs,a,Vs,n,r),ah.set(0,1),o=t.ray.intersectTriangle(ao,oo,Lr,!1,Ir),o===null))return;let c=t.ray.origin.distanceTo(Ir);c<t.near||c>t.far||e.push({distance:c,point:Ir.clone(),uv:ps.getInterpolation(Ir,ao,Lr,oo,dd,ah,fd,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function co(s,t,e,i,n,r){Ws.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Pr.x=r*Ws.x-n*Ws.y,Pr.y=n*Ws.x+r*Ws.y):Pr.copy(Ws),s.copy(t),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(Rf)}var Tn=new A,oh=new A,lo=new A,ho=new A,rr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){oh.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=ho.dot(this.direction),c=-ho.dot(lo),l=ho.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(oh).addScaledVector(lo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let i=Tn.dot(this.direction),n=Tn.dot(Tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,y=i.y-a.y,_=i.z-a.z,v=Math.abs(c),b=Math.abs(l),S=Math.abs(h),M,E,C,w,I,D,L,z,U,X,k,G;if(v>=b&&v>=S?(C=c,D=u,U=m,G=g,c>=0?(M=l,E=h,w=d,I=f,L=x,z=p,X=y,k=_):(M=h,E=l,w=f,I=d,L=p,z=x,X=_,k=y)):b>=S?(C=l,D=d,U=x,G=y,l>=0?(M=h,E=c,w=f,I=u,L=p,z=m,X=_,k=g):(M=c,E=h,w=u,I=f,L=m,z=p,X=g,k=_)):(C=h,D=f,U=p,G=_,h>=0?(M=c,E=l,w=u,I=d,L=m,z=x,X=g,k=y):(M=l,E=c,w=d,I=u,L=x,z=m,X=y,k=g)),C===0)return null;let F=M/C,$=E/C,rt=1/C,et=w-F*D,pt=I-$*D,V=L-F*U,at=z-$*U,Mt=X-F*G,Et=k-$*G,B=Mt*at-Et*V,W=et*Et-pt*Mt,ct=V*pt-at*et;if(n){if(B<0||W<0||ct<0)return null}else if((B<0||W<0||ct<0)&&(B>0||W>0||ct>0))return null;let J=B+W+ct;if(J===0)return null;let lt=rt*(B*D+W*U+ct*G);return(J>0?lt<0:lt>0)?null:this.at(lt/J,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pd=new oe,hs=new rr,uo=new oi,md=new A,fo=new A,po=new A,mo=new A,gd=new A,xd=new A,vd=new A,go=new ut,xo=new ut,vo=new ut,ch=new _e,yo=new _e,yd=new A,Mo=new A,Q=class extends Se{constructor(t=new jt,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){yo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(ch.fromBufferAttribute(a[l],e),o?yo.addScaledVector(ch,u):yo.addScaledVector(ch.sub(i),u))}i.add(yo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(uo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(uo,md)===null||hs.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),hs.copy(t.ray).applyMatrix4(pd),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let S=o.getX(v),M=o.getX(v+1),E=o.getX(v+2);n=_o(this,g,t,i,l,h,u,S,M,E),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=o.getX(p),_=o.getX(p+1),v=o.getX(p+2);n=_o(this,a,t,i,l,h,u,y,_,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let S=v,M=v+1,E=v+2;n=_o(this,g,t,i,l,h,u,S,M,E),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,_=p+1,v=p+2;n=_o(this,a,t,i,l,h,u,y,_,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function a0(s,t,e,i,n,r,a,o){let c;if(t.side===ui?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===Jn,o),c===null)return null;Mo.copy(o),Mo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:s}}function _o(s,t,e,i,n,r,a,o,c,l){s.getVertexAttribute("position",o,fo),s.getVertexAttribute("position",c,po),s.getVertexAttribute("position",l,mo);let h=a0(s,t,e,i,fo,po,mo,yd);if(h){let u=new A;ps.getBarycoord(yd,fo,po,mo,u),n&&(s.getVertexAttribute("uv",o,go),s.getVertexAttribute("uv",c,xo),s.getVertexAttribute("uv",l,vo),h.uv=new ut().addScaledVector(go,u.x).addScaledVector(xo,u.y).addScaledVector(vo,u.z)),r&&(s.getVertexAttribute("uv1",o,go),s.getVertexAttribute("uv1",c,xo),s.getVertexAttribute("uv1",l,vo),h.uv1=new ut().addScaledVector(go,u.x).addScaledVector(xo,u.y).addScaledVector(vo,u.z)),a&&(s.getVertexAttribute("normal",o,gd),s.getVertexAttribute("normal",c,xd),s.getVertexAttribute("normal",l,vd),h.normal=new A().addScaledVector(gd,u.x).addScaledVector(xd,u.y).addScaledVector(vd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new A,materialIndex:0};ps.getNormal(fo,po,mo,d.normal),h.face=d,h.barycoord=u}return h}var ci=class extends ii{constructor(t=null,e=1,i=1,n,r,a,o,c,l=ke,h=ke,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends Me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new oe,Md=new oe,So=[],_d=new Ti,o0=new oe,Dr=new Q,Fr=new oi,Pe=class extends Q{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,o0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),_d.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(_d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xs),Fr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Xs),Md.multiplyMatrices(i,Xs),Dr.matrixWorld=Md,Dr.raycast(t,So);for(let a=0,o=So.length;a<o;a++){let c=So[a];c.instanceId=r,c.object=this,e.push(c)}So.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(n*this.count),n,this.count,gn,Di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new oi,c0=new ut(.5,.5),bo=new A,Hi=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,r=new Ki,a=new Ki){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-a,f-h,g-m,b-y).normalize(),n[1].setComponents(l+a,f+h,g+m,b+y).normalize(),n[2].setComponents(l+o,f+u,g+x,b+_).normalize(),n[3].setComponents(l-o,f-u,g-x,b-_).normalize(),i)n[4].setComponents(c,d,p,v).normalize(),n[5].setComponents(l-c,f-d,g-p,b-v).normalize();else if(n[4].setComponents(l-c,f-d,g-p,b-v).normalize(),e===Bi)n[5].setComponents(l+c,f+d,g+p,b+v).normalize();else if(e===Qs)n[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=c0.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(bo.x=n.normal.x>0?t.max.x:t.min.x,bo.y=n.normal.y>0?t.max.y:t.min.y,bo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new oe,jo=class s{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Hi),i[n].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Hi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ji=class extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new A,tc=new A,bd=new oe,Nr=new rr,Eo=new oi,lh=new A,Ed=new A,ec=class extends Se{constructor(t=new jt,e=new ji){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Qo.fromBufferAttribute(e,n-1),tc.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Qo.distanceTo(tc);t.setAttribute("lineDistance",new Ot(i,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(n),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;bd.copy(n).invert(),Nr.copy(t.ray).applyMatrix4(bd);let o=r/n.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){let g=h.getX(x),y=h.getX(x+1),_=wo(this,t,Nr,c,g,y,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=wo(this,t,Nr,c,x,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){let g=wo(this,t,Nr,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=wo(this,t,Nr,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wo(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Qo.fromBufferAttribute(o,n),tc.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,tc,lh,Ed)>i)return;lh.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(lh);if(!(l<t.near||l>t.far))return{distance:l,point:Ed.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var wd=new A,Td=new A,li=class extends ec{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)wd.fromBufferAttribute(e,n),Td.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wd.distanceTo(Td);t.setAttribute("lineDistance",new Ot(i,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ic=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rd=new oe,yh=new rr,To=new oi,Ro=new A,gs=class extends Se{constructor(t=new jt,e=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(n),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Rd.copy(n).invert(),yh.copy(t.ray).applyMatrix4(Rd);let o=r/n.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=l.getX(m);Ro.fromBufferAttribute(u,p),Ad(Ro,p,c,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Ro.fromBufferAttribute(u,m),Ad(Ro,m,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ad(s,t,e,i,n,r,a){let o=yh.distanceSqToPoint(s);if(o<e){let c=new A;yh.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends ii{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ke,this.minFilter=ke,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this}};var Qr=class extends ii{constructor(t=[],e=Fn,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ne=class extends ii{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends ii{constructor(t,e,i=tn,n,r,a,o=ke,c=ke,l,h=un,u=1){if(h!==un&&h!==mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends In{constructor(t,e=tn,i=Fn,n,r,a=ke,o=ke,c,l=un){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yt=class s extends jt{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(x,p,g,y,_,v,b,S,M,E,C){let w=v/M,I=b/E,D=v/2,L=b/2,z=S/2,U=M+1,X=E+1,k=0,G=0,F=new A;for(let $=0;$<X;$++){let rt=$*I-L;for(let et=0;et<U;et++){let pt=et*w-D;F[x]=pt*y,F[p]=rt*_,F[g]=z,l.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[g]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(et/M),u.push(1-$/E),k+=1}}for(let $=0;$<E;$++)for(let rt=0;rt<M;rt++){let et=d+rt+U*$,pt=d+rt+U*($+1),V=d+(rt+1)+U*($+1),at=d+(rt+1)+U*$;c.push(et,pt,at),c.push(pt,V,at),G+=6}o.addGroup(f,G,C),f+=G,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class s extends jt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new A,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class s extends jt{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=i/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function y(){let v=new A,b=new A,S=0,M=(e-t)/i;for(let E=0;E<=r;E++){let C=[],w=E/r,I=w*(e-t)+t;for(let D=0;D<=n;D++){let L=D/n,z=L*c+o,U=Math.sin(z),X=Math.cos(z);b.x=I*U,b.y=-w*i+p,b.z=I*X,u.push(b.x,b.y,b.z),v.set(U,M,X).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-w),C.push(m++)}x.push(C)}for(let E=0;E<n;E++)for(let C=0;C<r;C++){let w=x[C][E],I=x[C+1][E],D=x[C+1][E+1],L=x[C][E+1];(t>0||C!==0)&&(h.push(w,I,L),S+=3),(e>0||C!==r-1)&&(h.push(I,D,L),S+=3)}l.addGroup(g,S,0),g+=S}function _(v){let b=m,S=new ut,M=new A,E=0,C=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=n;D++){let z=D/n*c+o,U=Math.cos(z),X=Math.sin(z);M.x=C*X,M.y=p*w,M.z=C*U,u.push(M.x,M.y,M.z),d.push(0,w,0),S.x=U*.5+.5,S.y=X*.5*w+.5,f.push(S.x,S.y),m++}for(let D=0;D<n;D++){let L=b+D,z=I+D;v===!0?h.push(z,z+1,L):h.push(z+1,z,L),E+=3}l.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ni=class s extends ue{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class s extends jt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),l(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new A,v=new A,b=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],v),f(e[S+2],b),c(_,v,b,y)}function c(y,_,v,b){let S=b+1,M=[];for(let E=0;E<=S;E++){M[E]=[];let C=y.clone().lerp(v,E/S),w=_.clone().lerp(v,E/S),I=S-E;for(let D=0;D<=I;D++)D===0&&E===S?M[E][D]=C:M[E][D]=C.clone().lerp(w,D/I)}for(let E=0;E<S;E++)for(let C=0;C<2*(S-E)-1;C++){let w=Math.floor(C/2);C%2===0?(d(M[E][w+1]),d(M[E+1][w]),d(M[E][w])):(d(M[E][w+1]),d(M[E+1][w+1]),d(M[E+1][w]))}}function l(y){let _=new A;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new A;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=p(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;a.push(v,1-b)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],b=a[y+4],S=Math.max(_,v,b),M=Math.min(_,v,b);S>.9&&M<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new A,_=new A,v=new A,b=new A,S=new ut,M=new ut,E=new ut;for(let C=0,w=0;C<r.length;C+=9,w+=6){y.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),S.set(a[w+0],a[w+1]),M.set(a[w+2],a[w+3]),E.set(a[w+4],a[w+5]),b.copy(y).add(_).add(v).divideScalar(3);let I=p(b);x(S,w+0,y,I),x(M,w+2,_,I),x(E,w+4,v,I)}}function x(y,_,v,b){b<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Qi=class s extends ar{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ao=new A,Co=new A,hh=new A,Io=new ps,bi=class extends jt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(Js*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:p,c:g}=Io;if(x.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Io.getNormal(hh),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],b=u[_],S=Io[h[y]],M=Io[h[_]],E=`${v}_${b}`,C=`${b}_${v}`,w=d.get(C);w?(hh.dot(w.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(M.x,M.y,M.z)),d.set(C,null)):d.has(E)||d.set(E,{index0:l[y],index1:l[_],normal:hh.clone()})}}for(let m of d.values())if(m){let{index0:x,index1:p}=m;Ao.fromBufferAttribute(o,x),Co.fromBufferAttribute(o,p),f.push(Ao.x,Ao.y,Ao.z),f.push(Co.x,Co.y,Co.z)}this.setAttribute("position",new Ot(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new ut:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],r=[],a=[],o=new A,c=new oe;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ce(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Ei{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends or{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Cd=new A,Id=new A,uh=new Qh,dh=new Qh,fh=new Qh,fn=class extends Ei{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%r]:(Id.subVectors(n[0],n[1]).add(n[0]),l=Id);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Cd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),uh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,p),dh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,p),fh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),dh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),fh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(uh.calc(c),dh.calc(c),fh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function l0(s,t){let e=1-s;return e*e*t}function h0(s,t){return 2*(1-s)*s*t}function u0(s,t){return s*s*t}function Br(s,t,e,i){return l0(s,t)+h0(s,e)+u0(s,i)}function d0(s,t){let e=1-s;return e*e*e*t}function f0(s,t){let e=1-s;return 3*e*e*s*t}function p0(s,t){return 3*(1-s)*s*s*t}function m0(s,t){return s*s*s*t}function kr(s,t,e,i,n){return d0(s,t)+f0(s,e)+p0(s,i)+m0(s,n)}var na=class extends Ei{constructor(t=new ut,e=new ut,i=new ut,n=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ut){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(kr(t,n.x,r.x,a.x,o.x),kr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Ei{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(kr(t,n.x,r.x,a.x,o.x),kr(t,n.y,r.y,a.y,o.y),kr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Ei{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Ei{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Ei{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Br(t,n.x,r.x,a.x),Br(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xs=class extends Ei{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Br(t,n.x,r.x,a.x),Br(t,n.y,r.y,a.y),Br(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Pd(o,c.x,l.x,h.x,u.x),Pd(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ut().fromArray(n))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:fn,CubicBezierCurve:na,CubicBezierCurve3:sc,EllipseCurve:or,LineCurve:sa,LineCurve3:rc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:xs,SplineCurve:aa}),oc=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ac[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},oa=class extends oc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new sa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new ra(this.currentPoint.clone(),new ut(t,e),new ut(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new na(this.currentPoint.clone(),new ut(t,e),new ut(i,n),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,a,o,c),this}absellipse(t,e,i,n,r,a,o,c){let l=new or(t,e,i,n,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends oa{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new oa().fromJSON(n))}return this}};function g0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Af(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=_0(s,t,r,e)),s.length>80*e){o=s[0],c=s[1];let h=o,u=c;for(let d=e;d<n;d+=e){let f=s[d],m=s[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ca(r,a,e,o,c,l,0),a}function Af(s,t,e,i,n){let r;if(n===L0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ld(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ld(a/i|0,s[a],s[a+1],r);return r&&cr(r,r.next)&&(ha(r),r=r.next),r}function ys(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(cr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ca(s,t,e,i,n,r,a){if(!s)return;!a&&r&&T0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?v0(s,i,n,r):x0(s)){t.push(c.i,s.i,l.i),ha(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=y0(ys(s),t),ca(s,t,e,i,n,r,2)):a===2&&M0(s,t,e,i,n,r):ca(ys(s),t,e,i,n,r,1);break}}}function x0(s){let t=s.prev,e=s,i=s.next;if(Oe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),d=Math.max(n,r,a),f=Math.max(o,c,l),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ur(n,o,r,c,a,l,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Oe(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),x=Math.max(o,c,l),p=Math.max(h,u,d),g=Mh(f,m,t,e,i),y=Mh(x,p,t,e,i),_=s.prevZ,v=s.nextZ;for(;_&&_.z>=g&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&Ur(o,h,c,u,l,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==n&&v!==a&&Ur(o,h,c,u,l,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==n&&_!==a&&Ur(o,h,c,u,l,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=p&&v!==n&&v!==a&&Ur(o,h,c,u,l,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function y0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!cr(i,n)&&If(i,e,e.next,n)&&la(i,n)&&la(n,i)&&(t.push(i.i,e.i,n.i),ha(e),ha(e.next),e=s=n),e=e.next}while(e!==s);return ys(e)}function M0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&C0(a,o)){let c=Pf(a,o);a=ys(a,a.next),c=ys(c,c.next),ca(a,t,e,i,n,r,0),ca(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function _0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=Af(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(A0(l))}n.sort(S0);for(let r=0;r<n.length;r++)e=b0(n[r],e);return e}function S0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function b0(s,t){let e=E0(s,t);if(!e)return t;let i=Pf(e,s);return ys(i,i.next),ys(e,e.next)}function E0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(cr(s,e))return e;do{if(cr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Cf(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);la(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&w0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function w0(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function T0(s,t,e,i){let n=s;do n.z===0&&(n.z=Mh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,R0(n)}function R0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Mh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function A0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ur(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Cf(s,t,e,i,n,r,a,o)}function C0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!I0(s,t)&&(la(s,t)&&la(t,s)&&P0(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||cr(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function cr(s,t){return s.x===t.x&&s.y===t.y}function If(s,t,e,i){let n=Lo(Oe(s,t,e)),r=Lo(Oe(s,t,i)),a=Lo(Oe(e,i,s)),o=Lo(Oe(e,i,t));return!!(n!==r&&a!==o||n===0&&Po(s,e,t)||r===0&&Po(s,i,t)||a===0&&Po(e,s,i)||o===0&&Po(e,t,i))}function Po(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Lo(s){return s>0?1:s<0?-1:0}function I0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function la(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function P0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Pf(s,t){let e=_h(s.i,s.x,s.y),i=_h(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ld(s,t,e,i){let n=_h(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ha(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _h(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Sh=class{static triangulate(t,e,i=2){return g0(t,e,i)}},ds=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Dd(t),Fd(i,t);let a=t.length;e.forEach(Dd);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,Fd(i,e[c]);let o=Sh.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Dd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var lr=class s extends jt{constructor(t=new vs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ot(n,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:D0,_,v=!1,b,S,M,E;if(g){_=g.getSpacedPoints(h),v=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,K),S=new A,M=new A,E=new A}d||(p=0,f=0,m=0,x=0);let C=o.extractPoints(l),w=C.shape,I=C.holes;!ds.isClockWise(w)&&(w=w.reverse());for(let K=0,ot=I.length;K<ot;K++){let it=I[K];ds.isClockWise(it)&&(I[K]=it.reverse())}function L(K){let it=10000000000000001e-36,gt=K[0];for(let dt=1;dt<=K.length;dt++){let St=dt%K.length,It=K[St],Dt=It.x-gt.x,se=It.y-gt.y,ve=Dt*Dt+se*se,O=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(gt.x),Math.abs(gt.y)),bt=it*O*O;if(ve<=bt){K.splice(St,1),dt--;continue}gt=It}}L(w),I.forEach(L);let z=I.length,U=w;for(let K=0;K<z;K++){let ot=I[K];w=w.concat(ot)}function X(K,ot,it){return ot||Kt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ot,it)}let k=w.length;function G(K,ot,it){let gt,dt,St,It=K.x-ot.x,Dt=K.y-ot.y,se=it.x-K.x,ve=it.y-K.y,O=It*It+Dt*Dt,bt=It*ve-Dt*se;if(Math.abs(bt)>Number.EPSILON){let Lt=Math.sqrt(O),qt=Math.sqrt(se*se+ve*ve),ft=ot.x-Dt/Lt,ye=ot.y+It/Lt,Zt=it.x-ve/qt,te=it.y+se/qt,P=((Zt-ft)*ve-(te-ye)*se)/(It*ve-Dt*se);gt=ft+It*P-K.x,dt=ye+Dt*P-K.y;let T=gt*gt+dt*dt;if(T<=2)return new ut(gt,dt);St=Math.sqrt(T/2)}else{let Lt=!1;It>Number.EPSILON?se>Number.EPSILON&&(Lt=!0):It<-Number.EPSILON?se<-Number.EPSILON&&(Lt=!0):Math.sign(Dt)===Math.sign(ve)&&(Lt=!0),Lt?(gt=-Dt,dt=It,St=Math.sqrt(O)):(gt=It,dt=Dt,St=Math.sqrt(O/2))}return new ut(gt/St,dt/St)}let F=[];for(let K=0,ot=U.length,it=ot-1,gt=K+1;K<ot;K++,it++,gt++)it===ot&&(it=0),gt===ot&&(gt=0),F[K]=G(U[K],U[it],U[gt]);let $=[],rt,et=F.concat();for(let K=0,ot=z;K<ot;K++){let it=I[K];rt=[];for(let gt=0,dt=it.length,St=dt-1,It=gt+1;gt<dt;gt++,St++,It++)St===dt&&(St=0),It===dt&&(It=0),rt[gt]=G(it[gt],it[St],it[It]);$.push(rt),et=et.concat(rt)}let pt;if(p===0)pt=ds.triangulateShape(U,I);else{let K=[],ot=[];for(let it=0;it<p;it++){let gt=it/p,dt=f*Math.cos(gt*Math.PI/2),St=m*Math.sin(gt*Math.PI/2)+x;for(let It=0,Dt=U.length;It<Dt;It++){let se=X(U[It],F[It],St);W(se.x,se.y,-dt),gt===0&&K.push(se)}for(let It=0,Dt=z;It<Dt;It++){let se=I[It];rt=$[It];let ve=[];for(let O=0,bt=se.length;O<bt;O++){let Lt=X(se[O],rt[O],St);W(Lt.x,Lt.y,-dt),gt===0&&ve.push(Lt)}gt===0&&ot.push(ve)}}pt=ds.triangulateShape(K,ot)}let V=pt.length,at=m+x;for(let K=0;K<k;K++){let ot=d?X(w[K],et[K],at):w[K];v?(M.copy(b.normals[0]).multiplyScalar(ot.x),S.copy(b.binormals[0]).multiplyScalar(ot.y),E.copy(_[0]).add(M).add(S),W(E.x,E.y,E.z)):W(ot.x,ot.y,0)}for(let K=1;K<=h;K++)for(let ot=0;ot<k;ot++){let it=d?X(w[ot],et[ot],at):w[ot];v?(M.copy(b.normals[K]).multiplyScalar(it.x),S.copy(b.binormals[K]).multiplyScalar(it.y),E.copy(_[K]).add(M).add(S),W(E.x,E.y,E.z)):W(it.x,it.y,u/h*K)}for(let K=p-1;K>=0;K--){let ot=K/p,it=f*Math.cos(ot*Math.PI/2),gt=m*Math.sin(ot*Math.PI/2)+x;for(let dt=0,St=U.length;dt<St;dt++){let It=X(U[dt],F[dt],gt);W(It.x,It.y,u+it)}for(let dt=0,St=I.length;dt<St;dt++){let It=I[dt];rt=$[dt];for(let Dt=0,se=It.length;Dt<se;Dt++){let ve=X(It[Dt],rt[Dt],gt);v?W(ve.x,ve.y+_[h-1].y,_[h-1].x+it):W(ve.x,ve.y,u+it)}}}Mt(),Et();function Mt(){let K=n.length/3;if(d){let ot=0,it=k*ot;for(let gt=0;gt<V;gt++){let dt=pt[gt];ct(dt[2]+it,dt[1]+it,dt[0]+it)}ot=h+p*2,it=k*ot;for(let gt=0;gt<V;gt++){let dt=pt[gt];ct(dt[0]+it,dt[1]+it,dt[2]+it)}}else{for(let ot=0;ot<V;ot++){let it=pt[ot];ct(it[2],it[1],it[0])}for(let ot=0;ot<V;ot++){let it=pt[ot];ct(it[0]+k*h,it[1]+k*h,it[2]+k*h)}}i.addGroup(K,n.length/3-K,0)}function Et(){let K=n.length/3,ot=0;B(U,ot),ot+=U.length;for(let it=0,gt=I.length;it<gt;it++){let dt=I[it];B(dt,ot),ot+=dt.length}i.addGroup(K,n.length/3-K,1)}function B(K,ot){let it=K.length;for(;--it>=0;){let gt=it,dt=it-1;dt<0&&(dt=K.length-1);for(let St=0,It=h+p*2;St<It;St++){let Dt=k*St,se=k*(St+1),ve=ot+gt+Dt,O=ot+dt+Dt,bt=ot+dt+se,Lt=ot+gt+se;J(ve,O,bt,Lt)}}}function W(K,ot,it){c.push(K),c.push(ot),c.push(it)}function ct(K,ot,it){lt(K),lt(ot),lt(it);let gt=n.length/3,dt=y.generateTopUV(i,n,gt-3,gt-2,gt-1);mt(dt[0]),mt(dt[1]),mt(dt[2])}function J(K,ot,it,gt){lt(K),lt(ot),lt(gt),lt(ot),lt(it),lt(gt);let dt=n.length/3,St=y.generateSideWallUV(i,n,dt-6,dt-3,dt-2,dt-1);mt(St[0]),mt(St[1]),mt(St[3]),mt(St[1]),mt(St[2]),mt(St[3])}function lt(K){n.push(c[K*3+0]),n.push(c[K*3+1]),n.push(c[K*3+2])}function mt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return F0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ac[n.type]().fromJSON(n)),new s(i,t.options)}},D0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new ut(r,a),new ut(o,c),new ut(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],m=t[n*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-u),new ut(d,1-m),new ut(x,1-g)]:[new ut(o,1-c),new ut(h,1-u),new ut(f,1-m),new ut(p,1-g)]}};function F0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pn=class s extends ar{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ms=class s extends jt{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ce(n,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new A,d=new ut,f=new A,m=new A,x=new A,p=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let y=0;y<=e;y++){let _=i+y*h*n,v=Math.sin(_),b=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*b,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let M=c[3*S+0]*v,E=c[3*S+1],C=c[3*S+0]*b;l.push(M,E,C)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,b=v,S=v+t.length,M=v+t.length+1,E=v+1;r.push(b,S,E),r.push(M,E,S)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},hr=class s extends ar{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},hi=class s extends jt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let _=0;_<l;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),p.push(_/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let _=y+l*g,v=y+l*(g+1),b=y+1+l*(g+1),S=y+1+l*g;f.push(_,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ln=class s extends jt{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let y=[],_=g/i,v=a+_*o,b=t*Math.cos(v),S=Math.sqrt(t*t-b*b),M=0;g===0&&a===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let C=E/e,w=n+C*r;u.x=-S*Math.cos(w),u.y=b,u.z=S*Math.sin(w),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+M,1-_),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let _=h[g][y+1],v=h[g][y],b=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(_,v,S),(g!==i-1||c<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ke=class s extends jt{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new A,f=new A,m=new A;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let g=(n+1)*x+p-1,y=(n+1)*(x-1)+p-1,_=(n+1)*(x-1)+p,v=(n+1)*x+p;c.push(g,y,v),c.push(y,_,v)}this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _s=class s extends jt{constructor(t=new xs(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new ut,h=new A,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function x(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),y(),g()}function p(_){h=t.getPointAt(_/e,h);let v=a.normals[_],b=a.binormals[_];for(let S=0;S<=n;S++){let M=S/n*Math.PI*2,E=Math.sin(M),C=-Math.cos(M);c.x=C*v.x+E*b.x,c.y=C*v.y+E*b.y,c.z=C*v.z+E*b.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let v=1;v<=n;v++){let b=(n+1)*(_-1)+(v-1),S=(n+1)*_+(v-1),M=(n+1)*_+v,E=(n+1)*(_-1)+v;m.push(b,S,E),m.push(S,M,E)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=n;v++)l.x=_/e,l.y=v/n,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function As(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Nd(n))n.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Nd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function yi(s){let t={};for(let e=0;e<s.length;e++){let i=As(s[e]);for(let n in i)t[n]=i[n]}return t}function Nd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function N0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Lf={clone:As,merge:yi},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Bt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new A().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},re=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends re{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ur=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Do(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Yn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=t,o=2*e-i;break;case vh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xh:a=t,c=2*i-e;break;case vh:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*p+(1.5+f)*x+.5*m,v=f*p-f*x;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+y*a[l+b]+_*a[c+b]+v*a[u+b];return r}},dc=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},fc=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends Yn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[l+m],p=a[c+m],g=f*d+m*2,y=u[g],_=u[g+1],v=t*d+m*2,b=h[v],S=h[v+1],M=k0(i,e,y,b,n);r[m]=Df(M,x,_,S,p)}return r}};function Df(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function B0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function k0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Df(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=B0(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Do(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Do(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Do(this.settings)&&(zd(this.settings.inTangents,t),zd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Rm(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Do(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ud(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function zd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Zo;var Zn=class extends Li{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Or;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};mc.prototype.ValueTypeName="color";var gc=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};gc.prototype.ValueTypeName="number";var xc=class extends Yn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)We.slerpFlat(r,0,a,l-o,a,l,c);return r}},ua=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Li{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Or;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Li{constructor(t,e,i,n){super(t,e,i,n)}};vc.prototype.ValueTypeName="vector";var ko={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Bd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Bd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Bd(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yc=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new yc,da=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,fa=class extends da{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ko.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ys.get(a);u===void 0&&(u=[],Ys.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=tr("img");function c(){h(),e&&e(this);let u=Ys.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),ko.remove(`image:${t}`);let d=Ys.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ko.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var pa=class extends Se{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ma=class extends pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ph=new oe,kd=new A,Od=new A,Mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(kd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ph,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new A,No=new We,ln=new A,ga=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,No,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,No,ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fo,No,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,No,ln.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},qn=new A,Hd=new ut,Vd=new ut,Si=class extends ga{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Hd,Vd),e.subVectors(Vd,Hd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xa=class extends ga{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends Mc{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var va=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ya=class extends ms{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Zs=-90,$s=1,dr=class extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Si(Zs,$s,t,e);n.layers=this.layers,this.add(n);let r=new Si(Zs,$s,t,e);r.layers=this.layers,this.add(r);let a=new Si(Zs,$s,t,e);a.layers=this.layers,this.add(a);let o=new Si(Zs,$s,t,e);o.layers=this.layers,this.add(o);let c=new Si(Zs,$s,t,e);c.layers=this.layers,this.add(c);let l=new Si(Zs,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},_c=class extends Si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",O0=new RegExp("["+eu+"]","g"),iu="[^"+eu+"]",H0="[^"+eu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",iu),G0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),q0=new RegExp("^"+V0+G0+W0+X0+"$"),Y0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Y0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(i)||Uo.includes(e.objectIndex)||Uo.includes(n)||Uo.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Eh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);var cu=class cu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};cu.prototype.isMatrix2=!0;var wh=cu;var Rn=Z0();function Z0(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,n[c]=24,n[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,n[c]=-l-1,n[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,n[c]=13,n[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,n[c]=24,n[c|256]=24):(i[c]=31744,i[c|256]=64512,n[c]=13,n[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function $0(s){Math.abs(s)>65504&&Jt("DataUtils.toHalfFloat(): Value out of range."),s=ce(s,-65504,65504),Rn.floatView[0]=s;let t=Rn.uint32View[0],e=t>>23&511;return Rn.baseTable[e]+((t&8388607)>>Rn.shiftTable[e])}function J0(s){let t=s>>10;return Rn.uint32View[0]=Rn.mantissaTable[Rn.offsetTable[t]+(s&1023)]+Rn.exponentTable[t],Rn.floatView[0]}var bs=class{static toHalfFloat(t){return $0(t)}static fromHalfFloat(t){return J0(t)}};function nu(s,t,e,i){let n=K0(i);switch(e){case Gh:return s*t;case gn:return s*t/n.components*n.byteLength;case Ac:return s*t/n.components*n.byteLength;case jn:return s*t*2/n.components*n.byteLength;case Cc:return s*t*2/n.components*n.byteLength;case Wh:return s*t*3/n.components*n.byteLength;case Ni:return s*t*4/n.components*n.byteLength;case Ic:return s*t*4/n.components*n.byteLength;case Sa:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ea:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Fc:return Math.max(s,16)*Math.max(t,8)/4;case Pc:case Dc:return Math.max(s,8)*Math.max(t,8)/2;case Nc:case Uc:case Bc:case kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zc:case Ta:case Oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case el:case il:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ra:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(s){switch(s){case Ai:case kh:return{byteLength:1,components:1};case mr:case Oh:case Fi:return{byteLength:2,components:1};case Tc:case Rc:return{byteLength:2,components:4};case tn:case wc:case Di:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ip(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Q0(s){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(s.bindBuffer(h,c),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,a1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,c1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,M1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,E1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ig,alphamap_pars_fragment:ng,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:ag,aomap_pars_fragment:og,batching_pars_vertex:cg,batching_vertex:lg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:dg,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:yg,color_pars_fragment:Mg,color_pars_vertex:_g,color_vertex:Sg,common:bg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Rg,emissivemap_pars_fragment:Ag,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Xg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:zg,fog_fragment:Bg,fog_pars_fragment:kg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Hg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Zg,lights_phong_pars_fragment:$g,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:cx,map_particle_pars_fragment:lx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:dx,morphcolor_vertex:fx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:vx,normal_pars_fragment:yx,normal_pars_vertex:Mx,normal_vertex:_x,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Tx,opaque_fragment:Rx,packing:Ax,premultiplied_alpha_fragment:Cx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:zx,shadowmask_pars_fragment:Bx,skinbase_vertex:kx,skinning_pars_vertex:Ox,skinning_vertex:Hx,skinnormal_vertex:Vx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:Zx,uv_pars_fragment:$x,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Qx,background_frag:t1,backgroundCube_vert:e1,backgroundCube_frag:i1,cube_vert:n1,cube_frag:s1,depth_vert:r1,depth_frag:a1,distance_vert:o1,distance_frag:c1,equirect_vert:l1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:f1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:_1,meshphong_frag:S1,meshphysical_vert:b1,meshphysical_frag:E1,meshtoon_vert:w1,meshtoon_frag:T1,points_vert:R1,points_frag:A1,shadow_vert:C1,shadow_frag:I1,sprite_vert:P1,sprite_frag:L1},La=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Yt(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Dn});r.uniforms.tEquirect.value=e;let a=new Q(n,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Fe),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Q(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(s,t,e){return new La(s,{minFilter:Ri,generateMipmaps:t,type:Fi,colorSpace:Hr,depthBuffer:e})}function vr(s,t,e){return new we({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:ui,blending:Dn,depthTest:!1,depthWrite:!1})}function Nf(s){return vr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uf(s){return vr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,zf=256,F1=512,uu=class{constructor(t){this._cubeMapGenerator=new hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ca(6/r),16),D1),o=Math.min(2*a,zf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ul(a,!1,!1),i.texture.minFilter=Fe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Fn||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(n),zf),F1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function N1(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ut={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},vn={basic:{uniforms:yi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:yi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:yi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:yi([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:yi([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Bt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:yi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:yi([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:yi([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:yi([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:yi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:yi([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:yi([Ut.common,Ut.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:yi([Ut.lights,Ut.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};vn.physical={uniforms:yi([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var cl={r:0,b:0,g:0},U1=new oe,np=new ne;np.set(-1,0,0,0,1,0,0,0,1);function z1(s,t,e,i,n,r){let a=new Bt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function x(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let M=S.mapping;(M===Fn||M===Kn||M===Ts||M===_a)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(b):S=t.get(S)}return S}function p(b){let S=b.background,M=f.get(b);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},f.set(b,M));let E=b.backgroundBlurriness;if(M.texture!==S||M.version!==S.pmremVersion||M.blurriness!==E){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new uu(s)),M.renderTarget=m.fromTexture(S,E,M.renderTarget),M.texture!==S&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),S.addEventListener("dispose",M.onTextureDispose),M.texture=S),M.version=S.pmremVersion,M.blurriness=E}return M.renderTarget.texture}function g(b){let S=!1,M=x(b);M===null?_(a,o):M&&M.isColor&&(_(M,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(b,S){let M=x(S);M&&M.isCubeTexture?(l===void 0&&(l=new Q(new Yt(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:As(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(np),l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Ae,(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Q(new hi(2,2),new we({name:"BackgroundMaterial",uniforms:As(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ge.getTransfer(M.colorSpace)!==Ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function _(b,S){b.getRGB(cl,tu(s)),e.buffers.color.setClear(cl.r,cl.g,cl.b,S,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,_(a,o)},render:g,addToRenderList:y,dispose:v}}function B1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(I,D,L,z,U){let X=!1,k=u(I,z,L,D);r!==k&&(r=k,l(r.object)),X=f(I,z,L,U),X&&m(I,z,L,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(I,D,L,z),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,D,L,z){let U=z.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let k=I.isInstancedMesh===!0?I.id:0,G=X[k];G===void 0&&(G={},X[k]=G);let F=G[L.id];F===void 0&&(F={},G[L.id]=F);let $=F[U];return $===void 0&&($=d(c()),F[U]=$),$}function d(I){let D=[],L=[],z=[];for(let U=0;U<e;U++)D[U]=0,L[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:z,object:I,attributes:{},index:null}}function f(I,D,L,z){let U=r.attributes,X=D.attributes,k=0,G=L.getAttributes();for(let F in G)if(G[F].location>=0){let rt=U[F],et=X[F];if(et===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),rt===void 0||rt.attribute!==et||et&&rt.data!==et.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function m(I,D,L,z){let U={},X=D.attributes,k=0,G=L.getAttributes();for(let F in G)if(G[F].location>=0){let rt=X[F];rt===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));let et={};et.attribute=rt,rt&&rt.data&&(et.data=rt.data),U[F]=et,k++}r.attributes=U,r.attributesNum=k,r.index=z}function x(){let I=r.newAttributes;for(let D=0,L=I.length;D<L;D++)I[D]=0}function p(I){g(I,0)}function g(I,D){let L=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;L[I]=1,z[I]===0&&(s.enableVertexAttribArray(I),z[I]=1),U[I]!==D&&(s.vertexAttribDivisor(I,D),U[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let L=0,z=D.length;L<z;L++)D[L]!==I[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function _(I,D,L,z,U,X,k){k===!0?s.vertexAttribIPointer(I,D,L,U,X):s.vertexAttribPointer(I,D,L,z,U,X)}function v(I,D,L,z){x();let U=z.attributes,X=L.getAttributes(),k=D.defaultAttributeValues;for(let G in X){let F=X[G];if(F.location>=0){let $=U[G];if($===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let rt=$.normalized,et=$.itemSize,pt=t.get($);if(pt===void 0)continue;let V=pt.buffer,at=pt.type,Mt=pt.bytesPerElement,Et=at===s.INT||at===s.UNSIGNED_INT||$.gpuType===wc;if($.isInterleavedBufferAttribute){let B=$.data,W=B.isInterleavedBuffer===!0?B.stride:B.itemSize,ct=$.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)g(F.location+J,B.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<F.locationSize;J++)p(F.location+J);s.bindBuffer(s.ARRAY_BUFFER,V);for(let J=0;J<F.locationSize;J++)_(F.location+J,et/F.locationSize,at,rt,W*Mt,(ct+et/F.locationSize*J)*Mt,Et)}else{if($.isInstancedBufferAttribute){for(let B=0;B<F.locationSize;B++)g(F.location+B,$.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let B=0;B<F.locationSize;B++)p(F.location+B);s.bindBuffer(s.ARRAY_BUFFER,V);for(let B=0;B<F.locationSize;B++)_(F.location+B,et/F.locationSize,at,rt,et*Mt,et/F.locationSize*B*Mt,Et)}}else if(k!==void 0){let rt=k[G];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(F.location,rt);break;case 3:s.vertexAttrib3fv(F.location,rt);break;case 4:s.vertexAttrib4fv(F.location,rt);break;default:s.vertexAttrib1fv(F.location,rt)}}}}y()}function b(){C();for(let I in i){let D=i[I];for(let L in D){let z=D[L];for(let U in z){let X=z[U];for(let k in X)h(X[k].object),delete X[k];delete z[U]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let L in D){let z=D[L];for(let U in z){let X=z[U];for(let k in X)h(X[k].object),delete X[k];delete z[U]}}delete i[I.id]}function M(I){for(let D in i){let L=i[D];for(let z in L){let U=L[z];if(U[I.id]===void 0)continue;let X=U[I.id];for(let k in X)h(X[k].object),delete X[k];delete U[I.id]}}}function E(I){for(let D in i){let L=i[D],z=I.isInstancedMesh===!0?I.id:0,U=L[z];if(U!==void 0){for(let X in U){let k=U[X];for(let G in k)h(k[G].object),delete k[G];delete U[X]}delete L[z],Object.keys(L).length===0&&delete i[D]}}}function C(){w(),a=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function k1(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(M){return!(M!==Ni&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let E=M===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ai&&M!==Di&&!E&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:b,samples:S}}function H1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ki,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:i,_=y*4,v=g.clippingState||null;c.value=v,v=h(m,d,_,f);for(let b=0;b!==_;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,v=f;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Bf=256,V1=3,G1=20,sp=256,rp=16,W1=3,X1=new A,q1=new Bt,xr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=X1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(q1));let p=new dr(i,n,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Ca(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===Kn?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ul(t,!1,!1),i=Math.log2(t)-V1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=Z1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-W1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(sp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Y1(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z1(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $1(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function J1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ts||f===_a)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new La(m.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ts||f===_a,x=f===Fn||f===Kn;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new xr(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new xr(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Ts?d.mapping=Fn:f===_a&&(d.mapping=Kn),d}function c(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function K1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ki("WebGLRenderer: "+i+" extension not supported."),n}}}function j1(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,_=p.count>=65535?$r:Zr,v=new _(Math.ceil(y/3)*6,1),b=v.array;if(x!==null){let M=x.array;g=x.version;for(let E=0,C=0;E<y;E+=3){let w=M[E+0],I=M[E+1],D=M[E+2];b[C++]=w,b[C++]=I,b[C++]=I,b[C++]=D,b[C++]=D,b[C++]=w}}else{g=p.version;for(let M=0,E=0;M<y;M+=3){let C=M+0,w=M+1,I=M+2;b[E++]=C,b[E++]=w,b[E++]=w,b[E++]=I,b[E++]=I,b[E++]=C}}v.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in n){let x=n[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Q1(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function tv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ev(s,t,e){let i=new WeakMap,n=new _e;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*u),M=new Wr(S,v,b,u);M.type=Di,M.needsUpdate=!0;let E=_*4;for(let w=0;w<u;w++){let I=p[w],D=g[w],L=y[w],z=v*b*4*w;for(let U=0;U<I.count;U++){let X=U*E;f===!0&&(n.fromBufferAttribute(I,U),S[z+X+0]=n.x,S[z+X+1]=n.y,S[z+X+2]=n.z,S[z+X+3]=0),m===!0&&(n.fromBufferAttribute(D,U),S[z+X+4]=n.x,S[z+X+5]=n.y,S[z+X+6]=n.z,S[z+X+7]=0),x===!0&&(n.fromBufferAttribute(L,U),S[z+X+8]=n.x,S[z+X+9]=n.y,S[z+X+10]=n.z,S[z+X+11]=L.itemSize===4?n.w:1)}}d={count:u,texture:M,size:new ut(v,b)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var nv={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function sv(s,t,e,i,n,r){let a=new Pi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new jt;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Q(h,u),f=new xa(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,_=[],v=!1,b=performance.now();this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),c!==null&&c.setSize(S,M);for(let E=0;E<_.length;E++){let C=_[E];C.setSize&&C.setSize(S,M)}},this.setEffects=function(S){_=S,v=_.length>0&&_[0].isRenderPass===!0;let M=a.width,E=a.height;_.length>0&&o===null&&(o=new Pi(M,E,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new Pi(M,E,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&_.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new In(M,E),r===!0&&(l.format=mn,l.type=Rs)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<_.length;w++){let I=_[w];I.setSize&&I.setSize(M,E),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(S,M){if(p||S.toneMapping===pn&&_.length===0)return!1;if(y=M,M!==null){let E=M.width,C=M.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=pn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,p=!0;let M=performance.now(),E=(M-b)/1e3;b=M;let C=a,w=o;for(let I=0;I<_.length;I++){let D=_[I];D.enabled!==!1&&(D.render(S,w,C,E),D.needsSwap!==!1&&(C=w,w=w===o?c:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},ge.getTransfer(m)===Ae&&(u.defines.SRGB_TRANSFER="");let I=nv[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ap=new ii,op=new In(1,1),cp=new ta(1),lp=new Wr,hp=new Ko,up=new Qr,kf=[],Of=[],Hf=new Float32Array(16),Vf=new Float32Array(9),Gf=new Float32Array(4);function yr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=kf[n];if(r===void 0&&(r=new Float32Array(n),kf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function fl(s,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function cv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function lv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Gf.set(i),s.uniformMatrix2fv(this.addr,!1,Gf),Qe(e,i)}}function hv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Vf.set(i),s.uniformMatrix3fv(this.addr,!1,Vf),Qe(e,i)}}function uv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Hf.set(i),s.uniformMatrix4fv(this.addr,!1,Hf),Qe(e,i)}}function dv(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function pl(s){return s.version===0&&(s.compareFunction=Yh,s.needsUpdate=!0),s}function Mv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=pl(op):r=ap,e.setTexture2D(t||r,n)}function _v(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||hp,n)}function Sv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=pl(cp):r=up,e.setTextureCube(t||r,n)}function bv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||lp,n)}function Ev(s){switch(s){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(s,t){s.uniform1fv(this.addr,t)}function Tv(s,t){let e=yr(t,this.size,2);s.uniform2fv(this.addr,e)}function Rv(s,t){let e=yr(t,this.size,3);s.uniform3fv(this.addr,e)}function Av(s,t){let e=yr(t,this.size,4);s.uniform4fv(this.addr,e)}function Cv(s,t){let e=yr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Iv(s,t){let e=yr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pv(s,t){let e=yr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lv(s,t){s.uniform1iv(this.addr,t)}function Dv(s,t){s.uniform2iv(this.addr,t)}function Fv(s,t){s.uniform3iv(this.addr,t)}function Nv(s,t){s.uniform4iv(this.addr,t)}function Uv(s,t){s.uniform1uiv(this.addr,t)}function zv(s,t){s.uniform2uiv(this.addr,t)}function Bv(s,t){s.uniform3uiv(this.addr,t)}function kv(s,t){s.uniform4uiv(this.addr,t)}function Ov(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=pl(op):a=ap;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Hv(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||hp,r[a])}function Vv(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=pl(cp):a=up;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Gv(s,t,e){let i=this.cache,n=t.length,r=fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||lp,r[a])}function Wv(s){switch(s){case 5126:return wv;case 35664:return Tv;case 35665:return Rv;case 35666:return Av;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return Fv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return zv;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}var du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ev(e.type)}},fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wv(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Wf(s,t){s.seq.push(t),s.map[t.id]=t}function Xv(s,t,e){let i=s.name,n=i.length;for(lu.lastIndex=0;;){let r=lu.exec(i),a=lu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Wf(e,l===void 0?new du(o,s,t):new fu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new pu(o),Wf(e,u)),e=u}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Xv(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Xf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var qv=37297,Yv=0;function Zv(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var qf=new ne;function $v(s){ge._getMatrix(qf,ge.workingColorSpace,s);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Vr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Yf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zv(s.getShaderSource(t),o)}else return r}function Jv(s,t){let e=$v(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kv={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Ma]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Fh]:"Custom"};function jv(s,t){let e=Kv[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new A;function Qv(){ge.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function ey(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function iy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Pa(s){return s!==""}function Zf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(s){return s.replace(ny,sy)}function sy(s,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(ry,ay)}function ay(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Kf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var oy={[Es]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function cy(s){return oy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Kn]:"ENVMAP_MODE_REFRACTION"};function hy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[bc]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function dy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":uy[s.combine]||"ENVMAP_BLENDING_NONE"}function fy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=cy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hy(e),u=dy(e),d=ty(e),f=ey(r),m=n.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?fe.tonemapping_pars_fragment:"",e.toneMapping!==pn?jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),Qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=mu(a),a=Zf(a,e),a=$f(a,e),o=mu(o),o=Zf(o,e),o=$f(o,e),a=Jf(a),o=Jf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+a,_=g+p+o,v=Xf(n,n.VERTEX_SHADER,y),b=Xf(n,n.FRAGMENT_SHADER,_);n.attachShader(m,v),n.attachShader(m,b),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(w){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(v)||"",L=n.getShaderInfoLog(b)||"",z=I.trim(),U=D.trim(),X=L.trim(),k=!0,G=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,v,b);else{let F=Yf(n,v,"vertex"),$=Yf(n,b,"fragment");Kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+F+`
`+$)}else z!==""?Jt("WebGLProgram: Program Info Log:",z):(U===""||X==="")&&(G=!1);G&&(w.diagnostics={runnable:k,programLog:z,vertexShader:{log:U,prefix:x},fragmentShader:{log:X,prefix:p}})}n.deleteShader(v),n.deleteShader(b),M=new gr(n,m),E=iy(n,m)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,qv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var py=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}};function my(s){return s===jn||s===Ta||s===Ra}function gy(s,t,e,i,n,r){let a=new Xr,o=new gu,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,E,C,w,I,D){let L=w.fog,z=I.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=t.get(M.envMap||U,X),G=d[M.type],F=i.precision;M.precision!==null&&(F=i.getMaxPrecision(M.precision),F!==M.precision&&Jt("WebGLProgram.getParameters:",M.precision,"not supported, using",F,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=$!==void 0?$.length:0,et=0;z.morphAttributes.position!==void 0&&(et=1),z.morphAttributes.normal!==void 0&&(et=2),z.morphAttributes.color!==void 0&&(et=3);let pt,V,at,Mt;if(G){let Nt=vn[G];pt=Nt.vertexShader,V=Nt.fragmentShader}else{pt=M.vertexShader,V=M.fragmentShader;let Nt=o.getVertexShaderStage(M),de=o.getFragmentShaderStage(M);o.update(M,Nt,de),at=Nt.id,Mt=de.id}let Et=s.getRenderTarget(),B=s.state.buffers.depth.getReversed(),W=I.isInstancedMesh===!0,ct=I.isBatchedMesh===!0,J=!!M.map,lt=!!M.matcap,mt=!!k,K=mt&&k.isPMREMTexture===!0,ot=!!M.aoMap,it=!!M.lightMap,gt=!!M.bumpMap&&M.wireframe===!1,dt=!!M.normalMap,St=!!M.displacementMap,It=!!M.emissiveMap,Dt=!!M.metalnessMap,se=!!M.roughnessMap,ve=M.anisotropy>0,O=M.clearcoat>0,bt=M.diffuseRoughness>0,Lt=M.dispersion>0,qt=M.retroreflectivity>0,ft=M.iridescence>0,ye=M.sheen>0,Zt=M.transmission>0,te=ve&&!!M.anisotropyMap,P=O&&!!M.clearcoatMap,T=O&&!!M.clearcoatNormalMap,q=O&&!!M.clearcoatRoughnessMap,xt=bt&&!!M.diffuseRoughnessMap,ht=ft&&!!M.iridescenceMap,wt=ft&&!!M.iridescenceThicknessMap,Rt=ye&&!!M.sheenColorMap,nt=ye&&!!M.sheenRoughnessMap,st=!!M.specularMap,Tt=!!M.specularColorMap,Ht=!!M.specularIntensityMap,N=Zt&&!!M.transmissionMap,tt=Zt&&!!M.thicknessMap,vt=!!M.gradientMap,_t=!!M.alphaMap,Pt=M.alphaTest>0,Ft=!!M.alphaHash,ee=!!M.extensions,yt=pn;M.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(yt=s.toneMapping);let he=K?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xt={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:pt,fragmentShader:V,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:F,batching:ct,batchingColor:ct&&I._colorsTexture!==null,instancing:W,instancingColor:W&&I.instanceColor!==null,instancingMorph:W&&I.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:J,matcap:lt,envMap:mt,envMapMode:mt&&k.mapping,envMapPMREM:K,envMapMaxLod:K?he.length-1:null,envMapSize:K?he[0].width:null,aoMap:ot,lightMap:it,bumpMap:gt,normalMap:dt,displacementMap:St,emissiveMap:It,normalMapObjectSpace:dt&&M.normalMapType===mf,normalMapTangentSpace:dt&&M.normalMapType===Aa,packedNormalMap:dt&&M.normalMapType===Aa&&my(M.normalMap.format),metalnessMap:Dt,roughnessMap:se,anisotropy:ve,anisotropyMap:te,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:bt,diffuseRoughnessMap:xt,dispersion:Lt,retroreflection:qt,iridescence:ft,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:ye,sheenColorMap:Rt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:Tt,specularIntensityMap:Ht,transmission:Zt,transmissionMap:N,thicknessMap:tt,gradientMap:vt,opaque:M.transparent===!1&&M.blending===pr&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Ft,combine:M.combine,mapUv:J&&f(M.map.channel),aoMapUv:ot&&f(M.aoMap.channel),lightMapUv:it&&f(M.lightMap.channel),bumpMapUv:gt&&f(M.bumpMap.channel),normalMapUv:dt&&f(M.normalMap.channel),displacementMapUv:St&&f(M.displacementMap.channel),emissiveMapUv:It&&f(M.emissiveMap.channel),metalnessMapUv:Dt&&f(M.metalnessMap.channel),roughnessMapUv:se&&f(M.roughnessMap.channel),anisotropyMapUv:te&&f(M.anisotropyMap.channel),clearcoatMapUv:P&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(M.sheenRoughnessMap.channel),specularMapUv:st&&f(M.specularMap.channel),specularColorMapUv:Tt&&f(M.specularColorMap.channel),specularIntensityMapUv:Ht&&f(M.specularIntensityMap.channel),transmissionMapUv:N&&f(M.transmissionMap.channel),thicknessMapUv:tt&&f(M.thicknessMap.channel),alphaMapUv:_t&&f(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(dt||ve),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(J||_t),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&dt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:B,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:yt,decodeVideoTexture:J&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:It&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===le,flipSided:M.side===ui,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ee&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&M.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function x(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(p(E,M),g(E,M)),E.push(M.customProgramCacheKey),E.join()}function p(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function y(M){let E=d[M.type],C;if(E){let w=vn[E];C=Lf.clone(w.uniforms)}else C=M.uniforms;return C}function _(M,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new fy(s,E,M,n),l.push(C),h.set(E,C)),C}function v(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){o.remove(M)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:S}}function xy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function vy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function jf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function c(d,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let _=o(d,f,m,x,p,g);m.transmission>0?i.push(_):m.transparent===!0?n.push(_):e.push(_)}function l(d,f,m,x,p,g){let y=o(d,f,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||vy),i.length>1&&i.sort(f||jf),n.length>1&&n.sort(f||jf)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function yy(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Qf,s.set(i,[a])):n>=r.length?(a=new Qf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function My(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Bt};break;case"SpotLight":e={position:new A,direction:new A,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function _y(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Sy=0;function by(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ey(s){let t=new My,e=_y(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new A,r=new oe,a=new oe;function o(l){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,g=0,y=0,_=0,v=0,b=0,S=0,M=0,E=0,C=0;l.sort(by);for(let I=0,D=l.length;I<D;I++){let L=l[I],z=L.color,U=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===jn?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*U,u+=z.g*U,d+=z.b*U;else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,$=e.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=k;let rt=F.getViewportCount();for(let et=0;et<rt;et++)i.sunShadowMatrix[x+et]=F.getMatrix(et),i.sunShadowCascade[x+et]=F._cascadeData[et];x+=rt,m++}i.sun[f]=G,f++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,$=e.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=L.shadow.matrix,b++}i.directional[p]=G,p++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(z).multiplyScalar(U),G.distance=X,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,i.spot[y]=G;let F=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,F.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=F.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=k,M++}y++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(z).multiplyScalar(U),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=G,_++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let F=L.shadow,$=e.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,$.shadowCameraNear=F.camera.near,$.shadowCameraFar=F.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=G,g++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(U),G.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[v]=G,v++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==_||w.hemiLength!==v||w.numSunShadows!==m||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==M||w.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=p,w.pointLength=g,w.spotLength=y,w.rectAreaLength=_,w.hemiLength=v,w.numSunShadows=m,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=M,w.numSpotMaps=E,i.version=Sy++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let v=l[y];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),d++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function tp(s){let t=new Ey(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function wy(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new tp(s),t.set(n,[o])):r>=a.length?(o=new tp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ay=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],Cy=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],ep=new oe,Ia=new A,hu=new A;function Iy(s,t,e){let i=new Hi,n=new ut,r=new ut,a=new _e,o=new lc,c=new hc,l={},h=e.maxTextureSize,u={[Jn]:ui,[ui]:Jn,[le]:le},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ty,fragmentShader:Ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Q(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(S,M,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Xd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Dn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(U=>U.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,U=S.length;z<U;z++){let X=S[z],k=X.shadow;if(k===void 0){Jt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let G=k.getFrameExtents();n.multiply(G),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/G.x),n.x=r.x*G.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/G.y),n.y=r.y*G.y,k.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===fr){if(X.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pi(n.x,n.y,{format:jn,type:Fi,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new In(n.x,n.y,Di),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=un,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke}else X.isPointLight?(k.map=new La(n.x),k.map.depthTexture=new ta(n.x,tn)):(k.map=new Pi(n.x,n.y),k.map.depthTexture=new In(n.x,n.y,tn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=un,this.type===Es?(k.map.depthTexture.compareFunction=F?qh:Xh,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ke,k.map.depthTexture.magFilter=ke);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,E);let rt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let et=0;et<$;et++){let pt=k.getCamera(et);if(X.isPointLight){let V=k.camera,at=k.matrix,Mt=X.distance||V.far;Mt!==V.far&&(V.far=Mt,V.updateProjectionMatrix()),Ia.setFromMatrixPosition(X.matrixWorld),V.position.copy(Ia),hu.copy(V.position),hu.add(Ay[et]),V.up.copy(Cy[et]),V.lookAt(hu),V.updateMatrixWorld(),at.makeTranslation(-Ia.x,-Ia.y,-Ia.z),ep.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ep,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,et),s.clear();else{et===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(et);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(a)}i=k.getFrustum(et),v(M,E,pt,X,rt,this.type)}k.isPointLightShadow!==!0&&this.type===fr&&y(k,E),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(C,w,I)};function y(S,M){let E=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pi(n.x,n.y,{format:jn,type:Fi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(M,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(M,null,E,f,x,null)}function _(S,M,E,C){let w=null,I=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=E.isPointLight===!0?c:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let D=w.uuid,L=M.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let U=z[L];U===void 0&&(U=w.clone(),z[L]=U,M.addEventListener("dispose",b)),w=U}if(w.visible=M.visible,w.wireframe=M.wireframe,C===fr?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:u[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=E}return w}function v(S,M,E,C,w,I){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===fr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let z=t.update(S),U=S.material;if(Array.isArray(U)){let X=z.groups;for(let k=0,G=X.length;k<G;k++){let F=X[k],$=U[F.materialIndex];if($&&$.visible){let rt=_(S,$,C,I);S.onBeforeShadow(s,S,M,E,z,rt,F),s.renderBufferDirect(E,null,z,rt,S,F),S.onAfterShadow(s,S,M,E,z,rt,F)}}}else if(U.visible){let X=_(S,U,C,I);S.onBeforeShadow(s,S,M,E,z,X,null),s.renderBufferDirect(E,null,z,X,S,null),S.onAfterShadow(s,S,M,E,z,X,null)}}let L=S.children;for(let z=0,U=L.length;z<U;z++)v(L[z],M,E,C,w,I)}function b(S){S.target.removeEventListener("dispose",b);for(let E in l){let C=l[E],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function Py(s,t){function e(){let N=!1,tt=new _e,vt=null,_t=new _e(0,0,0,0);return{setMask:function(Pt){vt!==Pt&&!N&&(s.colorMask(Pt,Pt,Pt,Pt),vt=Pt)},setLocked:function(Pt){N=Pt},setClear:function(Pt,Ft,ee,yt,he){he===!0&&(Pt*=yt,Ft*=yt,ee*=yt),tt.set(Pt,Ft,ee,yt),_t.equals(tt)===!1&&(s.clearColor(Pt,Ft,ee,yt),_t.copy(tt))},reset:function(){N=!1,vt=null,_t.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,vt=null,_t=null,Pt=null;return{setReversed:function(Ft){if(tt!==Ft){let ee=t.get("EXT_clip_control");Ft?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),tt=Ft;let yt=Pt;Pt=null,this.setClear(yt)}},getReversed:function(){return tt},setTest:function(Ft){Ft?B(s.DEPTH_TEST):W(s.DEPTH_TEST)},setMask:function(Ft){vt!==Ft&&!N&&(s.depthMask(Ft),vt=Ft)},setFunc:function(Ft){if(tt&&(Ft=wf[Ft]),_t!==Ft){switch(Ft){case Oo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Vo:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case Go:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case Xo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=Ft}},setLocked:function(Ft){N=Ft},setClear:function(Ft){Pt!==Ft&&(Pt=Ft,tt&&(Ft=1-Ft),s.clearDepth(Ft))},reset:function(){N=!1,vt=null,_t=null,Pt=null,tt=!1}}}function n(){let N=!1,tt=null,vt=null,_t=null,Pt=null,Ft=null,ee=null,yt=null,he=null;return{setTest:function(Xt){N||(Xt?B(s.STENCIL_TEST):W(s.STENCIL_TEST))},setMask:function(Xt){tt!==Xt&&!N&&(s.stencilMask(Xt),tt=Xt)},setFunc:function(Xt,Nt,de){(vt!==Xt||_t!==Nt||Pt!==de)&&(s.stencilFunc(Xt,Nt,de),vt=Xt,_t=Nt,Pt=de)},setOp:function(Xt,Nt,de){(Ft!==Xt||ee!==Nt||yt!==de)&&(s.stencilOp(Xt,Nt,de),Ft=Xt,ee=Nt,yt=de)},setLocked:function(Xt){N=Xt},setClear:function(Xt){he!==Xt&&(s.clearStencil(Xt),he=Xt)},reset:function(){N=!1,tt=null,vt=null,_t=null,Pt=null,Ft=null,ee=null,yt=null,he=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,v=null,b=null,S=null,M=null,E=new Bt(0,0,0),C=0,w=!1,I=null,D=null,L=null,z=null,U=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=G>=2);let $=null,rt={},et=s.getParameter(s.SCISSOR_BOX),pt=s.getParameter(s.VIEWPORT),V=new _e().fromArray(et),at=new _e().fromArray(pt);function Mt(N,tt,vt,_t){let Pt=new Uint8Array(4),Ft=s.createTexture();s.bindTexture(N,Ft),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ee=0;ee<vt;ee++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(tt+ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Ft}let Et={};Et[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(s.DEPTH_TEST),a.setFunc(js),dt(!1),St(Th),B(s.CULL_FACE),it(Dn);function B(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function W(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ct(N,tt){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===tt&&d[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),d[s.DRAW_FRAMEBUFFER]=tt,d[s.READ_FRAMEBUFFER]=tt,!0):d[N]===tt?!1:(s.bindFramebuffer(N,tt),d[N]=tt,!0)}function J(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function lt(N,tt){let vt=m,_t=!1;if(N){vt=f.get(tt),vt===void 0&&(vt=[],f.set(tt,vt));let Pt=N.textures;if(vt.length!==Pt.length||vt[0]!==s.COLOR_ATTACHMENT0){for(let Ft=0,ee=Pt.length;Ft<ee;Ft++)vt[Ft]=s.COLOR_ATTACHMENT0+Ft;vt.length=Pt.length,_t=!0}}else vt[0]!==s.BACK&&(vt[0]=s.BACK,_t=!0);_t&&s.drawBuffers(vt)}function mt(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let K={[ws]:s.FUNC_ADD,[Yd]:s.FUNC_SUBTRACT,[Zd]:s.FUNC_REVERSE_SUBTRACT};K[$d]=s.MIN,K[Jd]=s.MAX;let ot={[Kd]:s.ZERO,[jd]:s.ONE,[Qd]:s.SRC_COLOR,[Ch]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[ef]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[Ih]:s.ONE_MINUS_SRC_ALPHA,[rf]:s.ONE_MINUS_DST_COLOR,[nf]:s.ONE_MINUS_DST_ALPHA,[of]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[lf]:s.CONSTANT_ALPHA,[hf]:s.ONE_MINUS_CONSTANT_ALPHA};function it(N,tt,vt,_t,Pt,Ft,ee,yt,he,Xt){if(N===Dn){p===!0&&(W(s.BLEND),p=!1);return}if(p===!1&&(B(s.BLEND),p=!0),N!==qd){if(N!==g||Xt!==w){if((y!==ws||b!==ws)&&(s.blendEquation(s.FUNC_ADD),y=ws,b=ws),Xt)switch(N){case pr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case di:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}_=null,v=null,S=null,M=null,E.set(0,0,0),C=0,g=N,w=Xt}return}Pt=Pt||tt,Ft=Ft||vt,ee=ee||_t,(tt!==y||Pt!==b)&&(s.blendEquationSeparate(K[tt],K[Pt]),y=tt,b=Pt),(vt!==_||_t!==v||Ft!==S||ee!==M)&&(s.blendFuncSeparate(ot[vt],ot[_t],ot[Ft],ot[ee]),_=vt,v=_t,S=Ft,M=ee),(yt.equals(E)===!1||he!==C)&&(s.blendColor(yt.r,yt.g,yt.b,he),E.copy(yt),C=he),g=N,w=!1}function gt(N,tt){N.side===le?W(s.CULL_FACE):B(s.CULL_FACE);let vt=N.side===ui;tt&&(vt=!vt),dt(vt),N.blending===pr&&N.transparent===!1?it(Dn):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let _t=N.stencilWrite;o.setTest(_t),_t&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?B(s.SAMPLE_ALPHA_TO_COVERAGE):W(s.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function St(N){N!==Gd?(B(s.CULL_FACE),N!==D&&(N===Th?s.cullFace(s.BACK):N===Wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):W(s.CULL_FACE),D=N}function It(N){N!==L&&(k&&s.lineWidth(N),L=N)}function Dt(N,tt,vt){N?(B(s.POLYGON_OFFSET_FILL),(z!==tt||U!==vt)&&(z=tt,U=vt,a.getReversed()&&(tt=-tt,vt=-vt),s.polygonOffset(tt,vt))):W(s.POLYGON_OFFSET_FILL)}function se(N){N?B(s.SCISSOR_TEST):W(s.SCISSOR_TEST)}function ve(N){N===void 0&&(N=s.TEXTURE0+X-1),$!==N&&(s.activeTexture(N),$=N)}function O(N,tt,vt){vt===void 0&&($===null?vt=s.TEXTURE0+X-1:vt=$);let _t=rt[vt];_t===void 0&&(_t={type:void 0,texture:void 0},rt[vt]=_t),(_t.type!==N||_t.texture!==tt)&&($!==vt&&(s.activeTexture(vt),$=vt),s.bindTexture(N,tt||Et[N]),_t.type=N,_t.texture=tt)}function bt(){let N=rt[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Lt(){try{s.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function qt(){try{s.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ft(){try{s.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ye(){try{s.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function P(){try{s.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function q(){try{s.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function xt(){try{s.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ht(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function wt(N,tt){u[N]!==tt&&(s.pixelStorei(N,tt),u[N]=tt)}function Rt(N){V.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),V.copy(N))}function nt(N){at.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function st(N,tt){let vt=l.get(tt);vt===void 0&&(vt=new WeakMap,l.set(tt,vt));let _t=vt.get(N);_t===void 0&&(_t=s.getUniformBlockIndex(tt,N.name),s.uniformBlockBinding(tt,_t,_t),vt.set(N,_t))}function Tt(N,tt,vt){let Pt=l.get(tt).get(N);c[Pt]!==vt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,vt),c[Pt]=vt)}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,rt={},d={},c={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,v=null,b=null,S=null,M=null,E=new Bt(0,0,0),C=0,w=!1,I=null,D=null,L=null,z=null,U=null,V.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:W,bindFramebuffer:ct,getBoundFramebuffer:J,drawBuffers:lt,useProgram:mt,setBlending:it,setMaterial:gt,setFlipSided:dt,setCullFace:St,setLineWidth:It,setPolygonOffset:Dt,setScissorTest:se,activeTexture:ve,bindTexture:O,unbindTexture:bt,compressedTexImage2D:Lt,compressedTexImage3D:qt,texImage2D:q,texImage3D:xt,pixelStorei:wt,getParameter:ht,updateUBOMapping:st,uniformBlockBinding:Tt,texStorage2D:P,texStorage3D:T,texSubImage2D:ft,texSubImage3D:ye,compressedTexSubImage2D:Zt,compressedTexSubImage3D:te,scissor:Rt,viewport:nt,reset:Ht}}function Ly(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):tr("canvas")}function y(P,T,q){let xt=1,ht=te(P);if((ht.width>q||ht.height>q)&&(xt=q/Math.max(ht.width,ht.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(xt*ht.width),Rt=Math.floor(xt*ht.height);d===void 0&&(d=g(wt,Rt));let nt=T?g(wt,Rt):d;return nt.width=wt,nt.height=Rt,nt.getContext("2d").drawImage(P,0,0,wt,Rt),Jt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Rt+")."),nt}else return"data"in P&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function _(P){return P.type===Di&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,q,xt,ht,wt=!1){if(P!==null){if(s[P]!==void 0)return s[P];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Rt;xt&&(Rt=t.get("EXT_texture_norm16"),Rt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===s.RED&&(q===s.FLOAT&&(nt=s.R32F),q===s.HALF_FLOAT&&(nt=s.R16F),q===s.UNSIGNED_BYTE&&(nt=s.R8),q===s.UNSIGNED_SHORT&&Rt&&(nt=Rt.R16_EXT),q===s.SHORT&&Rt&&(nt=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.R8UI),q===s.UNSIGNED_SHORT&&(nt=s.R16UI),q===s.UNSIGNED_INT&&(nt=s.R32UI),q===s.BYTE&&(nt=s.R8I),q===s.SHORT&&(nt=s.R16I),q===s.INT&&(nt=s.R32I)),T===s.RG&&(q===s.FLOAT&&(nt=s.RG32F),q===s.HALF_FLOAT&&(nt=s.RG16F),q===s.UNSIGNED_BYTE&&(nt=s.RG8),q===s.UNSIGNED_SHORT&&Rt&&(nt=Rt.RG16_EXT),q===s.SHORT&&Rt&&(nt=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RG8UI),q===s.UNSIGNED_SHORT&&(nt=s.RG16UI),q===s.UNSIGNED_INT&&(nt=s.RG32UI),q===s.BYTE&&(nt=s.RG8I),q===s.SHORT&&(nt=s.RG16I),q===s.INT&&(nt=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),q===s.UNSIGNED_INT&&(nt=s.RGB32UI),q===s.BYTE&&(nt=s.RGB8I),q===s.SHORT&&(nt=s.RGB16I),q===s.INT&&(nt=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),q===s.UNSIGNED_INT&&(nt=s.RGBA32UI),q===s.BYTE&&(nt=s.RGBA8I),q===s.SHORT&&(nt=s.RGBA16I),q===s.INT&&(nt=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGB16_EXT),q===s.SHORT&&Rt&&(nt=Rt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),T===s.RGBA){let st=wt?Vr:ge.getTransfer(ht);q===s.FLOAT&&(nt=s.RGBA32F),q===s.HALF_FLOAT&&(nt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(nt=st===Ae?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGBA16_EXT),q===s.SHORT&&Rt&&(nt=Rt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(P,T){let q;return P?T===null||T===tn||T===Rs?q=s.DEPTH24_STENCIL8:T===Di?q=s.DEPTH32F_STENCIL8:T===mr&&(q=s.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===tn||T===Rs?q=s.DEPTH_COMPONENT24:T===Di?q=s.DEPTH_COMPONENT32F:T===mr&&(q=s.DEPTH_COMPONENT16),q}function E(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==Fe?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,m.add(T),x.register(P,T,T)}function w(P){let T=i.get(P).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function I(P){L(P.target)}function D(P){z(P.target)}function L(P){P.removeEventListener("dispose",I),w(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function z(P){P.removeEventListener("dispose",D),w(P),G(P)}function U(){for(let P of m){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}m.clear(),u.clear()}function X(P){let T=i.get(P);if(T.__webglInit===void 0)return;let q=P.source,xt=f.get(q);if(xt){let ht=xt[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&k(P),Object.keys(xt).length===0&&f.delete(q)}i.remove(P)}function k(P){let T=i.get(P);s.deleteTexture(T.__webglTexture);let q=P.source,xt=f.get(q);delete xt[T.__cacheKey],a.memory.textures--}function G(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&L(q),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let wt=0;wt<T.__webglFramebuffer[ht].length;wt++)s.deleteFramebuffer(T.__webglFramebuffer[ht][wt]);else s.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)s.deleteFramebuffer(T.__webglFramebuffer[ht]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xt=P.textures;for(let ht=0,wt=xt.length;ht<wt;ht++){let Rt=i.get(xt[ht]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),i.remove(xt[ht])}i.remove(P)}let F=0;function $(){F=0}function rt(){return F}function et(P){F=P}function pt(){let P=F;return P>=n.maxTextures&&Jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),F+=1,P}function V(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function at(P,T){let q=i.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let xt=P.image;if(xt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,P,T);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function Mt(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,T);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function Et(P,T){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){it(q,P,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function B(P,T){let q=i.get(P);if(P.version>0&&q.__version!==P.version){gt(q,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let W={[Ze]:s.REPEAT,[hn]:s.CLAMP_TO_EDGE,[Yo]:s.MIRRORED_REPEAT},ct={[ke]:s.NEAREST,[Ec]:s.NEAREST_MIPMAP_NEAREST,[Bh]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[ff]:s.LINEAR_MIPMAP_NEAREST,[Ri]:s.LINEAR_MIPMAP_LINEAR},J={[xf]:s.NEVER,[Yh]:s.ALWAYS,[vf]:s.LESS,[Xh]:s.LEQUAL,[yf]:s.EQUAL,[qh]:s.GEQUAL,[Mf]:s.GREATER,[_f]:s.NOTEQUAL};function lt(P,T){let q=T.magFilter,xt=T.minFilter;if(T.type===Di&&T.format!==un&&T.format!==mn&&t.has("OES_texture_float_linear")===!1&&((q!==ke||xt!==ke&&xt!==Ec)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=ke,xt=xt!==ke&&xt!==Fe&&T.mipmaps.length>0?Ec:ke),s.texParameteri(P,s.TEXTURE_WRAP_S,W[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,W[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,W[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ct[q]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ct[xt]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Bh&&T.minFilter!==Ri||T.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function mt(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let xt=T.source,ht=f.get(xt);ht===void 0&&(ht={},f.set(xt,ht));let wt=V(T);if(wt!==P.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ht[wt].usedTimes++;let Rt=ht[P.__cacheKey];Rt!==void 0&&(ht[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&k(T)),P.__cacheKey=wt,P.__webglTexture=ht[wt].texture}return q}function K(P,T,q){return Math.floor(Math.floor(P/q)/T)}function ot(P,T,q,xt){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,xt,T.data);else{wt.sort((Ht,N)=>Ht.start-N.start);let Rt=0;for(let Ht=1;Ht<wt.length;Ht++){let N=wt[Rt],tt=wt[Ht],vt=N.start+N.count,_t=K(tt.start,T.width,4),Pt=K(N.start,T.width,4);tt.start<=vt+1&&_t===Pt&&K(tt.start+tt.count-1,T.width,4)===_t?N.count=Math.max(N.count,tt.start+tt.count-N.start):(++Rt,wt[Rt]=tt)}wt.length=Rt+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ht=0,N=wt.length;Ht<N;Ht++){let tt=wt[Ht],vt=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),Pt=vt%T.width,Ft=Math.floor(vt/T.width),ee=_t,yt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Ft,ee,yt,q,xt,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function it(P,T,q){let xt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xt=s.TEXTURE_3D);let ht=mt(P,T),wt=T.source;e.bindTexture(xt,P.__webglTexture,s.TEXTURE0+q);let Rt=i.get(wt);if(wt.version!==Rt.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let yt=ge.getPrimaries(ge.workingColorSpace),he=T.colorSpace===Nn?null:ge.getPrimaries(T.colorSpace),Xt=T.colorSpace===Nn||yt===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let st=y(T.image,!1,n.maxTextureSize);st=Zt(T,st);let Tt=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),N=S(T.internalFormat,Tt,Ht,T.normalized,T.colorSpace,T.isVideoTexture);lt(xt,T);let tt,vt=T.mipmaps,_t=T.isVideoTexture!==!0,Pt=Rt.__version===void 0||ht===!0,Ft=wt.dataReady,ee=E(T,st);if(T.isDepthTexture)N=M(T.format===mn,T.type),Pt&&(_t?e.texStorage2D(s.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,N,st.width,st.height,0,Tt,Ht,null));else if(T.isDataTexture)if(vt.length>0){_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,ee,N,vt[0].width,vt[0].height);for(let yt=0,he=vt.length;yt<he;yt++)tt=vt[yt],_t?Ft&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,tt.width,tt.height,Tt,Ht,tt.data):e.texImage2D(s.TEXTURE_2D,yt,N,tt.width,tt.height,0,Tt,Ht,tt.data);T.generateMipmaps=!1}else _t?(Pt&&e.texStorage2D(s.TEXTURE_2D,ee,N,st.width,st.height),Ft&&ot(T,st,Tt,Ht)):e.texImage2D(s.TEXTURE_2D,0,N,st.width,st.height,0,Tt,Ht,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_t&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ee,N,vt[0].width,vt[0].height,st.depth);for(let yt=0,he=vt.length;yt<he;yt++)if(tt=vt[yt],T.format!==Ni)if(Tt!==null)if(_t){if(Ft)if(T.layerUpdates.size>0){let Xt=nu(tt.width,tt.height,T.format,T.type);for(let Nt of T.layerUpdates){let de=tt.data.subarray(Nt*Xt/tt.data.BYTES_PER_ELEMENT,(Nt+1)*Xt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,Nt,tt.width,tt.height,1,Tt,de)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,tt.width,tt.height,st.depth,Tt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,yt,N,tt.width,tt.height,st.depth,0,tt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,yt,0,0,0,tt.width,tt.height,st.depth,Tt,Ht,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,yt,N,tt.width,tt.height,st.depth,0,Tt,Ht,tt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_t&&Pt&&e.texStorage2D(s.TEXTURE_2D,ee,N,vt[0].width,vt[0].height);for(let yt=0,he=vt.length;yt<he;yt++)tt=vt[yt],T.format!==Ni?Tt!==null?_t?Ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,yt,0,0,tt.width,tt.height,Tt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,yt,N,tt.width,tt.height,0,tt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ft&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,tt.width,tt.height,Tt,Ht,tt.data):e.texImage2D(s.TEXTURE_2D,yt,N,tt.width,tt.height,0,Tt,Ht,tt.data)}else if(T.isDataArrayTexture)if(_t){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ee,N,st.width,st.height,st.depth),Ft)if(T.layerUpdates.size>0){let yt=nu(st.width,st.height,T.format,T.type);for(let he of T.layerUpdates){let Xt=st.data.subarray(he*yt/st.data.BYTES_PER_ELEMENT,(he+1)*yt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,st.width,st.height,1,Tt,Ht,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Tt,Ht,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,Tt,Ht,st.data);else if(T.isData3DTexture)_t?(Pt&&e.texStorage3D(s.TEXTURE_3D,ee,N,st.width,st.height,st.depth),Ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Tt,Ht,st.data)):e.texImage3D(s.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,Tt,Ht,st.data);else if(T.isFramebufferTexture){if(Pt)if(_t)e.texStorage2D(s.TEXTURE_2D,ee,N,st.width,st.height);else{let yt=st.width,he=st.height;for(let Xt=0;Xt<ee;Xt++)e.texImage2D(s.TEXTURE_2D,Xt,N,yt,he,0,Tt,Ht,null),yt>>=1,he>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let yt=s.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==yt){yt.appendChild(st),u.add(T),yt.onpaint=de=>{let qe=de.changedElements;for(let Xi of u)qe.includes(Xi.image)&&(Xi.needsUpdate=!0)},yt.requestPaint();return}let he;try{he=yt.getElementImageDefaultSize(st)}catch(de){if(de.name!=="InvalidStateError")throw de;yt.requestPaint();return}let Xt=Math.ceil(he.width),Nt=Math.ceil(he.height);if(Xt===0||Nt===0)return;(Pt||P.__width!==Xt||P.__height!==Nt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Xt,Nt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Xt,P.__height=Nt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Xt,height:Nt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(vt.length>0){if(_t&&Pt){let yt=te(vt[0]);e.texStorage2D(s.TEXTURE_2D,ee,N,yt.width,yt.height)}for(let yt=0,he=vt.length;yt<he;yt++)tt=vt[yt],_t?Ft&&e.texSubImage2D(s.TEXTURE_2D,yt,0,0,Tt,Ht,tt):e.texImage2D(s.TEXTURE_2D,yt,N,Tt,Ht,tt);T.generateMipmaps=!1}else if(_t){if(Pt){let yt=te(st);e.texStorage2D(s.TEXTURE_2D,ee,N,yt.width,yt.height)}Ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Ht,st)}else e.texImage2D(s.TEXTURE_2D,0,N,Tt,Ht,st);_(T)&&T.mipmapsAutoUpdate===!0&&v(xt),Rt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function gt(P,T,q){if(T.image.length!==6)return;let xt=mt(P,T),ht=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let wt=i.get(ht);if(ht.version!==wt.__version||xt===!0){e.activeTexture(s.TEXTURE0+q);let Rt=ge.getPrimaries(ge.workingColorSpace),nt=T.colorSpace===Nn?null:ge.getPrimaries(T.colorSpace),st=T.colorSpace===Nn||Rt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ht=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Nt=0;Nt<6;Nt++)!Tt&&!Ht?N[Nt]=y(T.image[Nt],!0,n.maxCubemapSize):N[Nt]=Ht?T.image[Nt].image:T.image[Nt],N[Nt]=Zt(T,N[Nt]);let tt=N[0],vt=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),Pt=S(T.internalFormat,vt,_t,T.normalized,T.colorSpace),Ft=T.isVideoTexture!==!0,ee=wt.__version===void 0||xt===!0,yt=ht.dataReady,he=E(T,tt);lt(s.TEXTURE_CUBE_MAP,T);let Xt;if(T.isDepthTexture){if(Pt=M(T.format===mn,T.type),ee)if(Ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,tt.width,tt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,tt.width,tt.height,0,vt,_t,null)}else if(Tt){Ft&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Pt,tt.width,tt.height);for(let Nt=0;Nt<6;Nt++){Xt=N[Nt].mipmaps;for(let de=0;de<Xt.length;de++){let qe=Xt[de];T.format!==Ni?vt!==null?Ft?yt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,qe.width,qe.height,vt,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,Pt,qe.width,qe.height,0,qe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,0,0,qe.width,qe.height,vt,_t,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de,Pt,qe.width,qe.height,0,vt,_t,qe.data)}}}else{if(Xt=T.mipmaps,Ft&&ee){Xt.length>0&&he++;let Nt=te(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,Pt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ht){Ft?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,N[Nt].width,N[Nt].height,vt,_t,N[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,N[Nt].width,N[Nt].height,0,vt,_t,N[Nt].data);for(let de=0;de<Xt.length;de++){let Xi=Xt[de].image[Nt].image;Ft?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,Xi.width,Xi.height,vt,_t,Xi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,Pt,Xi.width,Xi.height,0,vt,_t,Xi.data)}}else{Ft?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,vt,_t,N[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,vt,_t,N[Nt]);for(let de=0;de<Xt.length;de++){let qe=Xt[de];Ft?yt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,0,0,vt,_t,qe.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,de+1,Pt,vt,_t,qe.image[Nt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),wt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function dt(P,T,q,xt,ht,wt){let Rt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),st=S(q.internalFormat,Rt,nt,q.normalized,q.colorSpace),Tt=i.get(T),Ht=i.get(q);if(Ht.__renderTarget=T,!Tt.__hasExternalTextures){let N=Math.max(1,T.width>>wt),tt=Math.max(1,T.height>>wt);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,st,N,tt,T.depth,0,Rt,nt,null):e.texImage2D(ht,wt,st,N,tt,0,Rt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,ht,Ht.__webglTexture,0,qt(T)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,ht,Ht.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(P,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let xt=T.depthTexture,ht=xt&&xt.isDepthTexture?xt.type:null,wt=M(T.stencilBuffer,ht),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt(T),wt,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt(T),wt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,wt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,P)}else{let xt=T.textures;for(let ht=0;ht<xt.length;ht++){let wt=xt[ht],Rt=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),st=S(wt.internalFormat,Rt,nt,wt.normalized,wt.colorSpace);ft(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt(T),st,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt(T),st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(P,T,q){let xt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(T.depthTexture);ht.__renderTarget=T;let wt=xt?T.depthTexture.image[0]:T.depthTexture.image;(!ht.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),xt?B(T.depthTexture,0):at(T.depthTexture,0);let Rt=ht.__webglTexture,nt=qt(T),st=xt?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Tt=T.depthTexture.format===mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===un)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,st,Rt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,st,Rt,0);else if(T.depthTexture.format===mn)ft(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,st,Rt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,st,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(P){let T=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xt){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xt.removeEventListener("dispose",ht)};xt.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=xt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let xt=0;xt<6;xt++)It(T.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?It(T.__webglFramebuffer[0],P,0):It(T.__webglFramebuffer,P,0);else if(q){T.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[xt]),T.__webglDepthbuffer[xt]===void 0)T.__webglDepthbuffer[xt]=s.createRenderbuffer(),St(T.__webglDepthbuffer[xt],P,!1);else{let ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),St(T.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,wt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(P,T,q){let xt=i.get(P);T!==void 0&&dt(xt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Dt(P)}function ve(P){let T=P.texture,q=i.get(P),xt=i.get(T);P.addEventListener("dispose",D),C(P);let ht=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=T.version,a.memory.textures++),wt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let st=0;st<T.mipmaps.length;st++)q.__webglFramebuffer[nt][st]=s.createFramebuffer()}else q.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)q.__webglFramebuffer[nt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let nt=0,st=ht.length;nt<st;nt++){let Tt=i.get(ht[nt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&ft(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<ht.length;nt++){let st=ht[nt];q.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let Tt=r.convert(st.format,st.colorSpace),Ht=r.convert(st.type),N=S(st.internalFormat,Tt,Ht,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),tt=qt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,N,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),St(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),lt(s.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)dt(q.__webglFramebuffer[nt][st],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else dt(q.__webglFramebuffer[nt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let nt=0,st=ht.length;nt<st;nt++){let Tt=ht[nt],Ht=i.get(Tt),N=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ht.__webglTexture),lt(N,Tt),dt(q.__webglFramebuffer,P,Tt,s.COLOR_ATTACHMENT0+nt,N,0),_(Tt)&&v(N)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,xt.__webglTexture),lt(nt,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)dt(q.__webglFramebuffer[st],P,T,s.COLOR_ATTACHMENT0,nt,st);else dt(q.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,nt,0);_(T)?v(nt):T.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Dt(P)}function O(P){let T=P.textures;for(let q=0,xt=T.length;q<xt;q++){let ht=T[q];if(_(ht)&&ht.mipmapsAutoUpdate===!0){let wt=b(P),Rt=i.get(ht).__webglTexture;e.bindTexture(wt,Rt),v(wt),e.unbindTexture()}}}let bt=[];function Lt(P){if(P.samples>0){if(ft(P)===!1){let T=P.textures,q=P.width,xt=P.height,ht=s.COLOR_BUFFER_BIT,wt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(P),nt=T.length>1;if(nt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Ht=i.get(T[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,q,xt,0,0,q,xt,ht,s.NEAREST),c===!0&&(bt.length=0,bt.push(s.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(wt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Ht=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function qt(P){return Math.min(n.maxSamples,P.samples)}function ft(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Zt(P,T){let q=P.colorSpace,xt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Hr&&q!==Nn&&(ge.getTransfer(q)===Ae?(xt!==Ni||ht!==Ai)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",q)),T}function te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=pt,this.resetTextureUnits=$,this.getTextureUnits=rt,this.setTextureUnits=et,this.setTexture2D=at,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=B,this.rebindTextures=se,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ft,this.dispose=U}function Dy(s,t){function e(i,n=Nn){let r,a=ge.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return s.BYTE;if(i===Oh)return s.SHORT;if(i===mr)return s.UNSIGNED_SHORT;if(i===wc)return s.INT;if(i===tn)return s.UNSIGNED_INT;if(i===Di)return s.FLOAT;if(i===Fi)return s.HALF_FLOAT;if(i===Gh)return s.ALPHA;if(i===Wh)return s.RGB;if(i===Ni)return s.RGBA;if(i===un)return s.DEPTH_COMPONENT;if(i===mn)return s.DEPTH_STENCIL;if(i===gn)return s.RED;if(i===Ac)return s.RED_INTEGER;if(i===jn)return s.RG;if(i===Cc)return s.RG_INTEGER;if(i===Ic)return s.RGBA_INTEGER;if(i===Sa||i===ba||i===Ea||i===wa)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Uc||i===zc||i===Bc||i===kc||i===Ta||i===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===Uc)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ta)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===il||i===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===Ra||i===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:Fy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends dn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new vu,g={},y=e.getContextAttributes(),_=null,v=null,b=[],S=[],M=new ut,E=null,C=null,w=new Si;w.viewport=new _e;let I=new Si;I.viewport=new _e;let D=[w,I],L=new _c,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let at=b[V];return at===void 0&&(at=new nr,b[V]=at),at.getTargetRaySpace()},this.getControllerGrip=function(V){let at=b[V];return at===void 0&&(at=new nr,b[V]=at),at.getGripSpace()},this.getHand=function(V){let at=b[V];return at===void 0&&(at=new nr,b[V]=at),at.getHandSpace()};function X(V){let at=S.indexOf(V.inputSource);if(at===-1)return;let Mt=b[at];Mt!==void 0&&(Mt.update(V.inputSource,V.frame,l||a),Mt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",G);for(let V=0;V<b.length;V++){let at=S[V];at!==null&&(S[V]=null,b[V].disconnect(at))}z=null,U=null,p.reset();for(let V in g)delete g[V];if(t.setRenderTarget(_),f=null,d=null,u=null,n=null,v=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",k),n.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Et=null,B=null;y.depth&&(B=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?mn:un,Et=y.stencil?Rs:tn);let W={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(W),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Pi(d.textureWidth,d.textureHeight,{format:Ni,type:Ai,depthTexture:new In(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Pi(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),pt.setContext(n),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(V){for(let at=0;at<V.removed.length;at++){let Mt=V.removed[at],Et=S.indexOf(Mt);Et>=0&&(S[Et]=null,b[Et].disconnect(Mt))}for(let at=0;at<V.added.length;at++){let Mt=V.added[at],Et=S.indexOf(Mt);if(Et===-1){for(let W=0;W<b.length;W++)if(W>=S.length){S.push(Mt),Et=W;break}else if(S[W]===null){S[W]=Mt,Et=W;break}if(Et===-1)break}let B=b[Et];B&&B.connect(Mt)}}function F(V,at){at===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(at.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let at=V.near,Mt=V.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),L.near=I.near=w.near=at,L.far=I.far=w.far=Mt,(z!==L.near||U!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,U=L.far),L.layers.mask=V.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Et=V.parent,B=L.cameras;F(L,Et);for(let W=0;W<B.length;W++)F(B[W],Et);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),$(V,L,Et)};function $(V,at,Mt){Mt===null?V.matrix.copy(at.matrixWorld):(V.matrix.copy(Mt.matrixWorld),V.matrix.invert(),V.matrix.multiply(at.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(at.projectionMatrix),V.projectionMatrixInverse.copy(at.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ir*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(V){return g[V]};let rt=null;function et(V,at){if(h=at.getViewerPose(l||a),m=at,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Et=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let J=0;J<Mt.length;J++){let lt=Mt[J],mt=null;if(f!==null)mt=f.getViewport(lt);else{let ot=u.getViewSubImage(d,lt);mt=ot.viewport,J===0&&(t.setRenderTargetTextures(v,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(v))}let K=D[J];K===void 0&&(K=new Si,K.layers.enable(J),K.viewport=new _e,D[J]=K),K.matrix.fromArray(lt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(lt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(mt.x,mt.y,mt.width,mt.height),J===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(K)}let B=n.enabledFeatures;if(B&&B.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let J=u.getDepthInformation(Mt[0]);J&&J.isValid&&J.texture&&p.init(J,n.renderState)}if(B&&B.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let J=0;J<Mt.length;J++){let lt=Mt[J].camera;if(lt){let mt=g[lt];mt||(mt=new ea,g[lt]=mt);let K=u.getCameraImage(lt);mt.sourceTexture=K}}}}for(let Mt=0;Mt<b.length;Mt++){let Et=S[Mt],B=b[Mt];Et!==null&&B!==void 0&&B.update(Et,at,l||a)}rt&&rt(V,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let pt=new ip;pt.setAnimationLoop(et),this.setAnimationLoop=function(V){rt=V},this.dispose=function(){}}},Uy=new oe,dp=new ne;dp.set(-1,0,0,0,1,0,0,0,1);function zy(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,tu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,_,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,y,_):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ui&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ui&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,v=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function By(s,t,e,i){let n={},r={};function a(y,_){let v=_.program;i.uniformBlockBinding(y,v,n[y.id])}function o(y,_){let v=n[y.id];v===void 0&&(m(y),v=c(y),n[y.id]=v,y.addEventListener("dispose",p));let b=_.program;i.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let _=s.createBuffer(),v=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,v,b),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(y){let _=n[y.id],v=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,M=v.length;S<M;S++){let E=v[S];if(Array.isArray(E))for(let C=0,w=E.length;C<w;C++)h(E[C],S,C,b);else h(E,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,v,b){if(d(y,_,v,b)===!0){let S=y.__offset,M=y.value;if(Array.isArray(M)){let E=0;for(let C=0;C<M.length;C++){let w=M[C],I=x(w,!0);u(w,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function d(y,_,v,b){let S=y.value,M=_+"_"+v;if(Array.isArray(S)){b[M]===void 0&&(b[M]=[]);let E=b[M],C=!1;for(let w=0;w<S.length;w++)f(S[w],E,w)===!0&&(C=!0);return C}return f(S,b,M)}function f(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let b=_[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){let _=y.uniforms,v=0,b=16;for(let M=0,E=_.length;M<E;M++){let C=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,I=C.length;w<I;w++){let D=C[w],L=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(_[M])||Array.isArray(D.value),U=v;for(let k=0,G=L.length;k<G;k++){let F=L[k],$=x(F,z),rt=v%b,et=rt%$.boundary,pt=rt+et;v+=et,pt!==0&&b-pt<$.storage&&(v+=b-pt),k===0&&(U=v),v+=$.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((v-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let _=y.target;_.removeEventListener("dispose",p),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var ky=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xn=null;function Oy(){return xn===null&&(xn=new ci(ky,16,16,jn,Fi),xn.name="DFG_LUT",xn.minFilter=Fe,xn.magFilter=Fe,xn.wrapS=hn,xn.wrapT=hn,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}var dl=class{constructor(t={}){let{canvas:e=Sf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Ic,Cc,Ac]),g=new Set([Ai,tn,mr,Rs,Tc,Rc]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,M=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,D=null,L=null,z=null,U=null;this._outputColorSpace=Ee;let X=0,k=0,G=null,F=-1,$=null,rt=new _e,et=new _e,pt=null,V=new Bt(0),at=0,Mt=e.width,Et=e.height,B=1,W=null,ct=null,J=new _e(0,0,Mt,Et),lt=new _e(0,0,Mt,Et),mt=!1,K=new Hi,ot=new jo,it=!1,gt=!1,dt=new oe,St=new A,It=new _e,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ve(){return G===null?B:1}let O=i;function bt(R,H){return e.getContext(R,H)}let Lt,qt,ft,ye,Zt,te,P,T,q,xt,ht,wt,Rt,nt,st,Tt,Ht,N,tt,vt,_t,Pt,Ft;try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),O===null){let H="webgl2";if(O=bt(H,R),O===null)throw bt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(R){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Kt("WebGLRenderer: "+R.message),R}function ee(){Lt=new K1(O),Lt.init(),_t=new Dy(O,Lt),qt=new O1(O,Lt,t,_t),ft=new Py(O,Lt),qt.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),L=O.createFramebuffer(),z=O.createFramebuffer(),U=O.createFramebuffer(),ye=new tv(O),Zt=new xy,te=new Ly(O,Lt,ft,Zt,qt,_t,ye),P=new J1(w),T=new Q0(O),Pt=new B1(O,T),q=new j1(O,T,ye,Pt),xt=new iv(O,q,T,Pt,ye),N=new ev(O,qt,te),st=new H1(Zt),ht=new gy(w,P,Lt,qt,Pt,st),wt=new zy(w,Zt),Rt=new yy,nt=new wy(Lt),Ht=new z1(w,P,ft,xt,m,c),Tt=new Iy(w,xt,qt),Ft=new By(O,ye,qt,ft),tt=new k1(O,Lt,ye),vt=new Q1(O,Lt,ye),ye.programs=ht.programs,w.capabilities=qt,w.extensions=Lt,w.properties=Zt,w.renderLists=Rt,w.shadowMap=Tt,w.state=ft,w.info=ye}x!==Ai&&(C=new sv(x,e.width,e.height,o,n,r));let yt=new yu(w,O);this.xr=yt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R===void 0||R===B||(B=R,this.setSize(Mt,Et,!1))},this.getSize=function(R){return R.set(Mt,Et)},this.setSize=function(R,H,j=!0){if(yt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Et=H,e.width=Math.floor(R*B),e.height=Math.floor(H*B),j===!0&&(e.style.width=R+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(Mt*B,Et*B).floor()},this.setDrawingBufferSize=function(R,H,j){Mt=R,Et=H,B=j,e.width=Math.floor(R*j),e.height=Math.floor(H*j),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(x===Ai){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(rt)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,H,j,Y){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,H,j,Y),ft.viewport(rt.copy(J).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(lt)},this.setScissor=function(R,H,j,Y){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,H,j,Y),ft.scissor(et.copy(lt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(R){ft.setScissorTest(mt=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let Y=0;if(R){let Z=!1;if(G!==null){let At=G.texture.format;Z=p.has(At)}if(Z){let At=G.texture.type,Vt=g.has(At),Ct=Ht.getClearColor(),zt=Ht.getClearAlpha(),$t=Ct.r,ie=Ct.g,me=Ct.b;Vt?(y[0]=$t,y[1]=ie,y[2]=me,y[3]=zt,O.clearBufferuiv(O.COLOR,0,y)):(_[0]=$t,_[1]=ie,_[2]=me,_[3]=zt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}H&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),C!==null&&C.dispose(),Ht.dispose(),Rt.dispose(),nt.dispose(),te.dispose(),Zt.dispose(),P.dispose(),xt.dispose(),q.dispose(),Pt.dispose(),Ft.dispose(),ht.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Ou),yt.removeEventListener("sessionend",Hu),ss.stop()};function he(R){R.preventDefault(),Gr("WebGLRenderer: Context Lost."),I=!0}function Xt(){Gr("WebGLRenderer: Context Restored."),I=!1;let R=ye.autoReset,H=Tt.enabled,j=Tt.autoUpdate,Y=Tt.needsUpdate,Z=Tt.type;ee(),ye.autoReset=R,Tt.enabled=H,Tt.autoUpdate=j,Tt.needsUpdate=Y,Tt.type=Z}function Nt(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){let H=R.target;H.removeEventListener("dispose",de),qe(H)}function qe(R){Xi(R),Zt.remove(R)}function Xi(R){let H=Zt.get(R).programs;H!==void 0&&(H.forEach(function(j){ht.releaseProgram(j)}),(R.isShaderMaterial||R.isNodeMaterial)&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,Y,Z,At){H===null&&(H=Dt);let Vt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=Sm(R,H,j,Y,Z);ft.setMaterial(Y,Vt);let zt=j.index,$t=1;if(Y.wireframe===!0){if(zt=q.getWireframeAttribute(j),zt===void 0)return;$t=2}let ie=j.drawRange,me=j.attributes.position,Wt=ie.start*$t,pe=(ie.start+ie.count)*$t;At!==null&&(Wt=Math.max(Wt,At.start*$t),pe=Math.min(pe,(At.start+At.count)*$t)),zt!==null?(Wt=Math.max(Wt,0),pe=Math.min(pe,zt.count)):me!=null&&(Wt=Math.max(Wt,0),pe=Math.min(pe,me.count));let Ve=pe-Wt;if(Ve<0||Ve===1/0)return;Pt.setup(Z,Y,Ct,j,zt);let Ue,De=tt;if(zt!==null&&(Ue=T.get(zt),De=vt,De.setIndex(Ue)),Z.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*ve()),De.setMode(O.LINES)):De.setMode(O.TRIANGLES);else if(Z.isLine){let mi=Y.linewidth;mi===void 0&&(mi=1),ft.setLineWidth(mi*ve()),Z.isLineSegments?De.setMode(O.LINES):Z.isLineLoop?De.setMode(O.LINE_LOOP):De.setMode(O.LINE_STRIP)}else Z.isPoints?De.setMode(O.POINTS):Z.isSprite&&De.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))De.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let mi=Z._multiDrawStarts,Gt=Z._multiDrawCounts,Mi=Z._multiDrawCount,Te=zt?T.get(zt).bytesPerElement:1,rs=Zt.get(Y).currentProgram.getUniforms();for(let gi=0;gi<Mi;gi++)rs.setValue(O,"_gl_DrawID",gi),De.render(mi[gi]/Te,Gt[gi])}else if(Z.isInstancedMesh)De.renderInstances(Wt,Ve,Z.count);else if(j.isInstancedBufferGeometry){let mi=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,mi);De.renderInstances(Wt,Ve,Gt)}else De.render(Wt,Ve)};function ku(R,H,j,Y){D!==null&&R.isNodeMaterial&&D.setObject(Y,R),it===!0&&st.setState(R,j,!1),R.transparent===!0&&R.side===le&&R.forceSinglePass===!1?(R.side=ui,R.needsUpdate=!0,wr(R,H,Y),R.side=Jn,R.needsUpdate=!0,wr(R,H,Y),R.side=le):wr(R,H,Y)}this.compile=function(R,H,j=null){j===null&&(j=R),D!==null&&D.renderStart(R,H,j),S=nt.get(j),S.init(H),E.push(S),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),gt=this.localClippingEnabled,it=st.init(this.clippingPlanes,gt),it===!0&&st.setGlobalState(this.clippingPlanes,H),D!==null&&Tt.render(S.state.shadowsArray,j,H);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Vt=0;Vt<At.length;Vt++){let Ct=At[Vt];ku(Ct,j,H,Z),Y.add(Ct)}else ku(At,j,H,Z),Y.add(At)}),S=E.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(R,H,j=null){let Y=this.compile(R,H,j);return new Promise(Z=>{function At(){if(Y.forEach(function(Vt){let zt=Zt.get(Vt).currentProgram;(zt===void 0||zt.isReady())&&Y.delete(Vt)}),Y.size===0){Z(R);return}setTimeout(At,10)}Lt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Bl=null;function Mm(R){Bl&&Bl(R)}function Ou(){ss.stop()}function Hu(){ss.start()}let ss=new ip;ss.setAnimationLoop(Mm),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(R){Bl=R,yt.setAnimationLoop(R),R===null?ss.stop():ss.start()},yt.addEventListener("sessionstart",Ou),yt.addEventListener("sessionend",Hu),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(R,H);let j=yt.enabled===!0&&yt.isPresenting===!0,Y=C!==null&&(G===null||j)&&C.begin(w,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(H),H=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,H,G),S=nt.get(R,E.length),S.init(H),S.state.textureUnits=te.getTextureUnits(),E.push(S),dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ot.setFromArrayCamera(H):K.setFromProjectionMatrix(dt,Bi,H.reversedDepth),gt=this.localClippingEnabled,it=st.init(this.clippingPlanes,gt),b=Rt.get(R,M.length),b.init(),M.push(b),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Vt=w.xr.getDepthSensingMesh();Vt!==null&&kl(Vt,H,-1/0,w.sortObjects)}kl(R,H,0,w.sortObjects),b.finish(),D!==null&&D.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(W,ct),se=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,se&&Ht.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),it===!0&&st.beginShadows();let Z=S.state.shadowsArray;if(Tt.render(Z,R,H),it===!0&&st.endShadows(),(Y&&C.hasRenderPass())===!1){let Vt=b.opaque,Ct=b.transmissive;if(S.setupLights(),H.isArrayCamera){let zt=H.cameras;if(Ct.length>0)for(let $t=0,ie=zt.length;$t<ie;$t++){let me=zt[$t];Gu(Vt,Ct,R,me)}se&&Ht.render(R);for(let $t=0,ie=zt.length;$t<ie;$t++){let me=zt[$t];Vu(b,R,me,me.viewport)}}else Ct.length>0&&Gu(Vt,Ct,R,H),se&&Ht.render(R),Vu(b,R,H)}G!==null&&k===0&&(te.updateMultisampleRenderTarget(G),te.updateRenderTargetMipmap(G)),Y&&C.end(w),R.isScene===!0&&R.onAfterRender(w,R,H),Pt.resetDefaultState(),F=-1,$=null,E.pop(),E.length>0?(S=E[E.length-1],te.setTextureUnits(S.state.textureUnits),it===!0&&st.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,D!==null&&D.renderEnd()};function kl(R,H,j,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Vt=H.isArrayCamera?ot:K;if(!R.frustumCulled||R.intersectsFrustum(Vt)){Y&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let Ct=xt.update(R),zt=R.material;zt.visible&&b.push(R,Ct,zt,j,It.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Vt=H.isArrayCamera?ot:K;if(!R.frustumCulled||R.intersectsFrustum(Vt)){let Ct=xt.update(R),zt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),It.copy(Ct.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(zt)){let $t=Ct.groups;for(let ie=0,me=$t.length;ie<me;ie++){let Wt=$t[ie],pe=zt[Wt.materialIndex];pe&&pe.visible&&b.push(R,Ct,pe,j,It.z,Wt,H)}}else zt.visible&&b.push(R,Ct,zt,j,It.z,null,H)}}}let At=R.children;for(let Vt=0,Ct=At.length;Vt<Ct;Vt++)kl(At[Vt],H,j,Y)}function Vu(R,H,j,Y){let{opaque:Z,transmissive:At,transparent:Vt}=R;S.setupLightsView(j),it===!0&&st.setGlobalState(w.clippingPlanes,j),Y&&ft.viewport(rt.copy(Y)),Z.length>0&&$a(Z,H,j),At.length>0&&$a(At,H,j),Vt.length>0&&$a(Vt,H,j),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Gu(R,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Wt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Pi(1,1,{generateMipmaps:!0,type:Wt?Fi:Ai,minFilter:Ri,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let At=S.state.transmissionRenderTarget[Y.id],Vt=Y.viewport||rt;At.setSize(Vt.z*w.transmissionResolutionScale,Vt.w*w.transmissionResolutionScale);let Ct=w.getRenderTarget(),zt=w.getActiveCubeFace(),$t=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(V),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),se&&Ht.render(j);let ie=w.toneMapping;w.toneMapping=pn;let me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),it===!0&&st.setGlobalState(w.clippingPlanes,Y),$a(R,j,Y),te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let pe=0,Ve=H.length;pe<Ve;pe++){let Ue=H[pe],{object:De,geometry:mi,material:Gt,group:Mi}=Ue;if(Gt.side===le&&De.layers.test(Y.layers)){let Te=Gt.side;Gt.side=ui,Gt.needsUpdate=!0,Wu(De,j,Y,mi,Gt,Mi),Gt.side=Te,Gt.needsUpdate=!0,Wt=!0}}Wt===!0&&(te.updateMultisampleRenderTarget(At),te.updateRenderTargetMipmap(At))}w.setRenderTarget(Ct,zt,$t),w.setClearColor(V,at),me!==void 0&&(Y.viewport=me),w.toneMapping=ie}function $a(R,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,At=R.length;Z<At;Z++){let Vt=R[Z],{object:Ct,geometry:zt,group:$t}=Vt,ie=Vt.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),Ct.layers.test(j.layers)&&Wu(Ct,H,j,zt,ie,$t)}}function Wu(R,H,j,Y,Z,At){D!==null&&Z.isNodeMaterial&&D.setObject(R,Z),R.onBeforeRender(w,H,j,Y,Z,At),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(w,H,j,Y,R,At),Z.transparent===!0&&Z.side===le&&Z.forceSinglePass===!1?(Z.side=ui,Z.needsUpdate=!0,w.renderBufferDirect(j,H,Y,Z,R,At),Z.side=Jn,Z.needsUpdate=!0,w.renderBufferDirect(j,H,Y,Z,R,At),Z.side=le):w.renderBufferDirect(j,H,Y,Z,R,At),R.onAfterRender(w,H,j,Y,Z,At)}function Xu(R){let H=0;for(let j of R)j.texture!==null&&H++;return H}function wr(R,H,j){H.isScene!==!0&&(H=Dt);let Y=Zt.get(R),Z=S.state.lights,At=S.state.shadowsArray,Vt=Z.state.version,Ct=ht.getParameters(R,Z.state,At,H,j,S.state.lightProbeGridArray),zt=ht.getProgramCacheKey(Ct),$t=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=P.get(R.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",de),$t=new Map,Y.programs=$t,Y.programVariants=new Map);let me=$t.get(zt);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===Vt)return Yu(R,Ct),me}else Ct.uniforms=ht.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,j,Ct),R.onBeforeCompile(Ct,w),me=ht.acquireProgram(Ct,zt),$t.set(zt,me),Y.uniforms=Ct.uniforms;let Wt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=st.uniform),Yu(R,Ct),Y.needsLights=Em(R),Y.lightsStateVersion=Vt,Y.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.sunLights.value=Z.state.sun,Wt.sunLightShadows.value=Z.state.sunShadow,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Wt.sunShadowCascade.value=Z.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Xu(S.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function _m(R,H,j,Y,Z){let At=Zt.get(R),Vt=At.currentProgram.id+","+Y+","+Z,Ct=At.programVariants.get(Vt);return Ct===void 0?(Ct=wr(R,H,j),At.programVariants.set(Vt,Ct)):(At.currentProgram=Ct,At.uniformsList=null,At.outputColorSpace=Y,At.toneMapping=Z),Ct}function qu(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=gr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Yu(R,H){let j=Zt.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Sm(R,H,j,Y,Z){H.isScene!==!0&&(H=Dt),te.resetTextureUnits();let At=H.fog,Vt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Ct=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ge.workingColorSpace,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$t=P.get(Y.envMap||Vt,zt),ie=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,me=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Wt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Ve=!!j.morphAttributes.color,Ue=pn;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ue=w.toneMapping);let De=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mi=De!==void 0?De.length:0,Gt=Zt.get(Y),Mi=S.state.lights;if(it===!0&&(gt===!0||R!==$)){let ze=R===$&&Y.id===F;st.setState(Y,R,ze)}let Te=!1,rs=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Mi.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==$t||Y.fog===!0&&Gt.fog!==At||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==ie||Gt.vertexTangents!==me||Gt.morphTargets!==Wt||Gt.morphNormals!==pe||Gt.morphColors!==Ve||Gt.morphTargetsCount!==mi||Gt.numLightProbeGrids!==Xu(S.state.lightProbeGridArray)?Te=!0:(Gt.outputColorSpace!==Ct||Gt.toneMapping!==Ue)&&(rs=!0):(Te=!0,Gt.__version=Y.version);let gi=Gt.currentProgram;(Te===!0||rs===!0)&&(gi=rs===!0?_m(Y,H,Z,Ct,Ue):wr(Y,H,Z),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,gi,Gt));let Ja=!1,Vn=!1,as=!1,be=gi.getUniforms(),ei=Gt.uniforms;if(ft.useProgram(gi.program)&&(Ja=!0,Vn=!0,as=!0),Y.id!==F&&(F=Y.id,Vn=!0),Ja||$!==R){ft.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(O,"projectionMatrix",R.projectionMatrix),be.setValue(O,"viewMatrix",R.matrixWorldInverse);let $e=be.map.cameraPosition;$e!==void 0&&$e.setValue(O,St.setFromMatrixPosition(R.matrixWorld)),qt.logarithmicDepthBuffer&&be.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&be.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,Vn=!0,as=!0)}if(Gt.needsLights&&(Mi.state.sunShadowMap.length>0&&be.setValue(O,"sunShadowMap",Mi.state.sunShadowMap,te),Mi.state.directionalShadowMap.length>0&&be.setValue(O,"directionalShadowMap",Mi.state.directionalShadowMap,te),Mi.state.spotShadowMap.length>0&&be.setValue(O,"spotShadowMap",Mi.state.spotShadowMap,te),Mi.state.pointShadowMap.length>0&&be.setValue(O,"pointShadowMap",Mi.state.pointShadowMap,te)),Z.isSkinnedMesh){be.setOptional(O,Z,"bindMatrix"),be.setOptional(O,Z,"bindMatrixInverse");let ze=Z.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),be.setValue(O,"boneTexture",ze.boneTexture,te))}Z.isBatchedMesh&&(be.setOptional(O,Z,"batchingTexture"),be.setValue(O,"batchingTexture",Z._matricesTexture,te),be.setOptional(O,Z,"batchingIdTexture"),be.setValue(O,"batchingIdTexture",Z._indirectTexture,te),be.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&be.setValue(O,"batchingColorTexture",Z._colorsTexture,te));let qi=j.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&N.update(Z,j,gi),(Vn||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,be.setValue(O,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(ei.envMapIntensity.value=H.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=Oy()),Vn){if(be.setValue(O,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&bm(ei,as),At&&Y.fog===!0&&wt.refreshFogUniforms(ei,At),wt.refreshMaterialUniforms(ei,Y,B,Et,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let ze=v,$e=0;for(let on of S.state.lightProbeGridArray)on.texture!==null&&(ze.textures[$e]=on.texture,ze.min[$e]=on.boundingBox.min,ze.max[$e]=on.boundingBox.max,ze.resolution[$e]=on.resolution,ze.intensity[$e]=on.intensity,$e++);for(let on in ze)ze[on].length=$e;ei.probesSH.value=ze.textures,ei.probesMin.value=ze.min,ei.probesMax.value=ze.max,ei.probesResolution.value=ze.resolution,ei.probesIntensity.value=ze.intensity}gr.upload(O,qu(Gt),ei,te)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(gr.upload(O,qu(Gt),ei,te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&be.setValue(O,"center",Z.center),be.setValue(O,"modelViewMatrix",Z.modelViewMatrix),be.setValue(O,"normalMatrix",Z.normalMatrix),be.setValue(O,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let ze=Y.uniformsGroups;for(let $e=0,on=ze.length;$e<on;$e++){let $u=ze[$e];Ft.update($u,gi),Ft.bind($u,gi)}}return gi}function bm(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Em(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,H,j){let Y=Zt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Zt.get(R.texture).__webglTexture=H,Zt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=Zt.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){G=R,X=H,k=j;let Y=null,Z=!1,At=!1;if(R){let Ct=Zt.get(R);if(Ct.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,Ct.__webglFramebuffer),rt.copy(R.viewport),et.copy(R.scissor),pt=R.scissorTest,ft.viewport(rt),ft.scissor(et),ft.setScissorTest(pt),F=-1;return}else if(Ct.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Ct.__hasExternalTextures)te.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ie=R.depthTexture;if(Ct.__boundDepthTexture!==ie){if(ie!==null&&Zt.has(ie)&&(R.width!==ie.image.width||R.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(At=!0);let $t=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[H])?Y=$t[H][j]:Y=$t[H],Z=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?Y=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?Y=$t[j]:Y=$t,rt.copy(R.viewport),et.copy(R.scissor),pt=R.scissorTest}else rt.copy(J).multiplyScalar(B).round(),et.copy(lt).multiplyScalar(B).round(),pt=mt;if(j!==0&&(Y=L),ft.bindFramebuffer(O.FRAMEBUFFER,Y)&&ft.drawBuffers(R,Y),ft.viewport(rt),ft.scissor(et),ft.setScissorTest(pt),Z){let Ct=Zt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,j)}else if(At){let Ct=H;for(let zt=0;zt<R.textures.length;zt++){let $t=Zt.get(R.textures[zt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+zt,$t.__webglTexture,j,Ct)}}else if(R!==null&&j!==0){let Ct=Zt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,j)}F=-1};function Zu(R){let H=Zt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=qt.textureFormatReadable(R.format),H.__typeReadable=qt.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,j,Y,Z,At,Vt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),Array.isArray(zt)&&(zt=zt[0]),zt){let $t=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,zt);try{let ie=R.textures[Ct],me=ie.format,Wt=ie.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let pe=Zu(ie);if(pe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&j>=0&&j<=R.height-Z&&O.readPixels(H,j,Y,Z,_t.convert(me),_t.convert(Wt),At)}finally{ft.bindFramebuffer(O.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,Y,Z,At,Vt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(zt=zt[Vt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(H>=0&&H<=R.width-Y&&j>=0&&j<=R.height-Z){let $t=ft.getBoundFramebuffer(O.READ_FRAMEBUFFER);ft.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let ie=R.textures[Ct],me=ie.format,Wt=ie.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let pe=Zu(ie);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels(H,j,Y,Z,_t.convert(me),_t.convert(Wt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(O.READ_FRAMEBUFFER,$t);let Ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ef(O,Ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ve),O.deleteSync(Ue),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let Y=Math.pow(2,-j),Z=Math.floor(R.image.width*Y),At=Math.floor(R.image.height*Y),Vt=H!==null?H.x:0,Ct=H!==null?H.y:0;te.setTexture2D(R,0),ft.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Vt,Ct,Z,At),ft.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,Y=null,Z=0,At=0){let Vt,Ct,zt,$t,ie,me,Wt,pe,Ve,Ue=R.isCompressedTexture?R.mipmaps[At]:R.image;if(j!==null)Vt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,$t=j.min.x,ie=j.min.y,me=j.isBox3?j.min.z:0;else{let be=Math.pow(2,-Z);Vt=Math.floor(R.width*be),Ct=Math.floor(R.height*be),R.isDataArrayTexture?zt=Ue.depth:R.isData3DTexture?zt=Math.floor(Ue.depth*be):zt=1,$t=0,ie=0,me=0}Y!==null?(Wt=Y.x,pe=Y.y,Ve=Y.z):(Wt=0,pe=0,Ve=0);let De=_t.convert(H.format),mi=_t.convert(H.type),Gt;H.isData3DTexture?(te.setTexture3D(H,0),Gt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),Gt=O.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),Gt=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Mi=ft.getParameter(O.UNPACK_ROW_LENGTH),Te=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),rs=ft.getParameter(O.UNPACK_SKIP_PIXELS),gi=ft.getParameter(O.UNPACK_SKIP_ROWS),Ja=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Ue.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,$t),ft.pixelStorei(O.UNPACK_SKIP_ROWS,ie),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,me);let Vn=R.isDataArrayTexture||R.isData3DTexture,as=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let be=Zt.get(R),ei=Zt.get(H),qi=Zt.get(be.__renderTarget),ze=Zt.get(ei.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,qi.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let $e=0;$e<zt;$e++)Vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,Z,me+$e),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(H).__webglTexture,At,Ve+$e)),O.blitFramebuffer($t,ie,$t+Vt,ie+Ct,Wt,pe,Wt+Vt,pe+Ct,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Zt.has(R)){let be=Zt.get(R),ei=Zt.get(H);ft.bindFramebuffer(O.READ_FRAMEBUFFER,z),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let qi=0;qi<zt;qi++)Vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.__webglTexture,Z,me+qi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,Z),as?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ei.__webglTexture,At,Ve+qi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ei.__webglTexture,At),Z!==0?O.blitFramebuffer($t,ie,$t+Vt,ie+Ct,Wt,pe,Wt+Vt,pe+Ct,O.COLOR_BUFFER_BIT,O.NEAREST):as?O.copyTexSubImage3D(Gt,At,Wt,pe,Ve+qi,$t,ie,Vt,Ct):O.copyTexSubImage2D(Gt,At,Wt,pe,$t,ie,Vt,Ct);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else as?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Gt,At,Wt,pe,Ve,Vt,Ct,zt,De,mi,Ue.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,At,Wt,pe,Ve,Ue.width,Ue.height,zt,De,Ue.data):O.texSubImage3D(Gt,At,Wt,pe,Ve,Vt,Ct,zt,De,mi,Ue):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,Wt,pe,Vt,Ct,De,mi,Ue.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,Wt,pe,Ue.width,Ue.height,De,Ue.data):O.texSubImage2D(O.TEXTURE_2D,At,Wt,pe,Vt,Ct,De,mi,Ue);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Mi),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,rs),ft.pixelStorei(O.UNPACK_SKIP_ROWS,gi),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,Ja),At===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&O.generateMipmap(Gt),ft.unbindTexture()},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){X=0,k=0,G=null,ft.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Vi={uLight:{value:new _e(0,0,1,1)},uGrade:{value:new A(1,1,0)}},zn=`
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
`,Qn={quality:"ultra",resolution:105,adaptive:!0,phase:"dawn",grade:"naval",ev:.2,contrast:114,mist:70,stars:100};Ce&&Object.assign(Qn,{quality:"smooth",resolution:85});var Hy={film:[1.046,.95,.015],naval:[1.095,.84,-.43],neutral:[1,1,0],amber:[1.02,1.06,.52]},Mu={dawn:{dir:[-.53,.245,.81],sun:16765882,key:2.87,fill:1.08,hemi:.71,sky:11785215,ibl:.34,ev:.9},day:{dir:[.49,.81,-.29],sun:16773852,key:2.48,fill:.98,hemi:.83,sky:10865919,ibl:.42,ev:.79},dusk:{dir:[.345,.18,-.92],sun:16765337,key:3.25,fill:1.35,hemi:.55,sky:9747420,ibl:.32,ev:.89},night:{dir:[.28,.215,-.937],sun:9747199,key:.58,fill:.22,hemi:.26,sky:6719944,ibl:.061,ev:1.02}},_u=Ce?"dy480.graphics.touch.1":"dy480.graphics.2",fi=s=>document.getElementById(s),fp=[...document.querySelectorAll("[data-phase]")];function pp(s=["eco","smooth","auto","high","ultra"]){try{let t=JSON.parse(localStorage.getItem(_u));return t&&s.includes(t.quality)}catch{return!1}}function Vy(){let s={};try{s=JSON.parse(localStorage.getItem(_u))||{}}catch{}let t={...Qn};for(let[e,i]of Object.entries(Qn)){let n=s[e],r=fi(e);typeof i=="number"&&Number.isFinite(n)&&(t[e]=Qt.clamp(n,+r.min,+r.max)),typeof i=="boolean"&&typeof n=="boolean"&&(t[e]=n),typeof i=="string"&&typeof n=="string"&&(e==="phase"?Object.hasOwn(Mu,n):[...r.options].some(a=>a.value===n))&&(t[e]=n)}return t}function mp(s){let t=s.settings=Vy();new URLSearchParams(location.search).has("eco")&&Object.assign(t,{quality:"smooth",resolution:85,adaptive:!0});let e=new URLSearchParams(location.search).get("time");Object.hasOwn(Mu,e)&&(!new URLSearchParams(location.search).has("smooth")||e!=="dusk"||new URLSearchParams(location.search).has("scene"))&&(t.phase=e);let i=new Set;s.scene.traverse(d=>{d.material?.emissiveMap&&i.add(d.material)});let n,r,a=()=>{try{localStorage.setItem(_u,JSON.stringify(t)),fi("persist-info").textContent="\u5DF2\u4FDD\u5B58\u4E3A\u4E0B\u6B21\u542F\u52A8\u7684\u9ED8\u8BA4\u753B\u8D28\u3002"}catch{fi("persist-info").textContent="\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u50A8\uFF0C\u8BBE\u7F6E\u53EA\u5728\u672C\u6B21\u6709\u6548\u3002"}};function o(){let d=t,f=Mu[d.phase],m=d.phase==="night",x=d.phase==="day",[p,g,y]=Hy[d.grade];if(Vi.uLight.value.set(+m,+x,d.mist*.01,d.stars*.01),Vi.uGrade.value.set(d.contrast*p*.01,g,y),s.renderer.toneMappingExposure=f.ev*Math.pow(2,d.ev),d.phase===n)return;n=d.phase;let _=s.terrain.sunDirection;_.set(...f.dir).normalize(),s.islandSun.position.copy(_).multiplyScalar(3600),s.islandSun.color.set(f.sun),s.islandSun.intensity=f.key,s.sunLight.color.set(f.sun),s.sunLight.intensity=f.fill,s.hemi.color.set(f.sky),s.hemi.intensity=f.hemi,s.hemi.groundColor.set(m?2568516:13929043),s.rim.intensity=m?.1:.24,s.scene.environmentIntensity=f.ibl,s.scene.fog.color.set(m?1780807:x?12965606:14932687);let v=x?2560:1100;Object.assign(s.islandSun.shadow.camera,{top:v,bottom:-v}),s.islandSun.shadow.camera.updateProjectionMatrix(),s.islandSun.shadow.needsUpdate=!0,s.shadowTick=0;for(let b of i)b.emissiveIntensity=m?1.84:x?.075:.18;s.terrain.lamps.visible=m,fi("star-row").hidden=!m,fp.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.phase===d.phase)))}function c(d){let f=t[d];fi(d+"-val").textContent=d==="ev"?(f>0?"+":"")+f.toFixed(1)+" EV":f+"%"}function l(){for(let[d,f]of Object.entries(t))d!=="phase"&&(d==="adaptive"?fi(d).checked=f:fi(d).value=f,typeof f=="number"&&c(d));o()}function h(){clearTimeout(r),s.nextPaint=s.frameCount=s.frameSeconds=0,s.fastWindows=s.slowWindows=0,s.scale=1,s.limitMobile=!1,s.slowMobile=0,s._onResize()}let u=[...document.querySelectorAll("[data-pane]")];for(let d of u)d.addEventListener("click",()=>{for(let f of u)fi(f.dataset.pane).hidden=f!==d,f.setAttribute("aria-pressed",String(f===d));d.blur(),fi("sens-panel").scrollTop=0});for(let d of fp)d.addEventListener("click",()=>{t.phase=d.dataset.phase,o(),a(),d.blur()});for(let d of Object.keys(Qn)){if(d==="phase")continue;let f=fi(d);typeof Qn[d]=="number"&&f.addEventListener("input",()=>{t[d]=+f.value,c(d),a(),d==="resolution"?(clearTimeout(r),r=setTimeout(h,180)):o()}),f.addEventListener("change",()=>{d==="adaptive"?t[d]=f.checked:typeof Qn[d]=="string"&&(t[d]=f.value),d==="quality"&&(t.resolution={eco:80,smooth:85,auto:100,high:120,ultra:145}[t.quality],fi("resolution").value=t.resolution,c("resolution")),["quality","resolution","adaptive"].includes(d)?h():o(),(f.tagName==="SELECT"||f.type==="checkbox")&&f.blur(),a()}),f.addEventListener("pointerup",()=>f.blur())}fi("reset-video").onclick=()=>{for(let d of["quality","resolution","adaptive"])t[d]=Qn[d];l(),h(),a(),fi("reset-video").blur()},fi("reset-light").onclick=()=>{for(let d of["phase","grade","ev","contrast","mist","stars"])t[d]=Qn[d];l(),a(),fi("reset-light").blur()},l()}function gp(s,t,e){let i=s.settings,n=Ce,r={eco:8e5,smooth:85e4,auto:155e4,high:236e4,ultra:37e5}[i.quality],a=n?{eco:42e4,smooth:68e4,auto:86e4,high:108e4,ultra:13e5}[i.quality]:r,o=Math.min(devicePixelRatio||1,2)*i.resolution/100,c=Math.min(Math.sqrt(a/(t*e)),3200/Math.max(t,e)),l=Math.min(o,c)*s.scale;return fi("resolution-tip").textContent=o>c+.005?i.quality==="ultra"||n?"\u5DF2\u8FBE\u5230\u8BBE\u5907\u4FDD\u62A4\u4E0A\u9650\u3002":"\u5DF2\u8FBE\u5230\u5F53\u524D\u6863\u4F4D\u7684\u50CF\u7D20\u4E0A\u9650\u3002\u63D0\u9AD8\u6863\u4F4D\u53EF\u589E\u52A0\u7EC6\u8282\u3002":"\u6BD4\u4F8B\u6309\u8BBE\u5907\u50CF\u7D20\u8BA1\u7B97\uFF0C\u754C\u9762\u6587\u5B57\u59CB\u7EC8\u4FDD\u6301\u6E05\u6670\u3002",fi("pixel-size").textContent=Math.floor(t*l)+" \xD7 "+Math.floor(e*l),l}async function Da(s){try{return await s()}catch{return await new Promise(t=>setTimeout(t,750)),s()}}async function Fa(s){let t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{let i=await fetch(s,{signal:t.signal});if(!i.ok)throw Error("Unavailable asset "+i.status);return await i.arrayBuffer()}finally{clearTimeout(e)}}var ml=A,bu=["14","77","92","31","06"],xp,Su=s=>new URL("../assets/raptor"+s,import.meta.url).href;async function Gy(){let s=Ce?"-mobile":"";if(typeof DecompressionStream=="function")try{let t=await Fa(Su(s+".pack")),e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")),i=await new Response(e).arrayBuffer(),[n,r]=new Uint32Array(i,0,2);if(n&&r&&i.byteLength===40+n*44+r*2)return i}catch{}return Da(()=>Fa(Su(s+".bin")))}function vp(s,t){let e=document.createElement("canvas");e.width=e.height=1;let i=e.getContext("2d");i.fillStyle="#bac1c6",i.fillRect(0,0,1,1);let n=new ii(e);n.colorSpace=Ee,n.flipY=t,n.anisotropy=Ce?2:4,n.needsUpdate=!0;let r=new fa;return Da(()=>r.loadAsync(Su(s))).then(a=>{n.image=a,n.needsUpdate=!0}).catch(()=>console.warn("Aircraft paint unavailable",s)),n}async function Wy(){let s=await Gy(),t=vp("-0.png",!1),e=vp("-1.png",!0),[i,n,...r]=new Uint32Array(s,0,10),a=new ms(new Float32Array(s,40,i*11),11),o=new jt;for(let[m,x,p]of[["position",3,0],["normal",3,3],["uv",2,6],["color",3,8]])o.setAttribute(m,new Cn(a,x,p));o.setIndex(new Me(new Uint16Array(s,40+i*44,n),1));for(let m=0;m<4;m++)o.addGroup(r[2*m],r[2*m+1],m);let c=(m,x,p)=>new re({map:m,roughness:x,metalness:p,vertexColors:!0,side:le,envMapIntensity:1.18}),l=[c(t,.56,.32),c(e,.55,.27),c(null,.57,.39),c(null,.14,.54)];l[3].color.setRGB(.41,.52,.66),l[3].envMapIntensity=1.9;for(let m of[l[0],l[2]])m.onBeforeCompile=x=>{x.vertexShader=`varying vec3 localPanel;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPanel=position;`),x.fragmentShader=`varying vec3 localPanel;
`+x.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 a=vec2(abs(localPanel.x),localPanel.z);
      vec2 grid=vec2(a.x*2.8,(a.y+.91*a.x)*1.48);
      vec2 fw=max(fwidth(grid),vec2(.0001));
      vec2 d=abs(fract(grid)-.5);
      vec2 seam=1.-smoothstep(fw*.13,fw*.94+vec2(.009),d);
      float f=(1.-smoothstep(.049,.27,fw.x))*(1.-smoothstep(1.9,3.4,a.y));
      diffuseColor.rgb*=1.-f*(seam.x*.21+seam.y*.14);
      diffuseColor.rgb*=.97+.045*sin(floor(grid.x+.5)*9.7+floor(grid.y+.5));
    `)};let h=new ae,u=new Q(o,l);u.castShadow=u.receiveShadow=!0,h.add(u);let d=new hi(.59,.164).rotateY(Math.PI).translate(0,0,-4.81),f=new Ie({color:16757620,side:le});for(let m of[-1,1]){let x=new Q(d,f);x.position.x=m*.404,h.add(x)}for(let m of h.children)m.layers.enable(2);return h}function yp(s,t){let e=s.displayCraft=new ae;e.name="F-22 \xB7 "+bu[t],e.visible=!1,s.root.add(e),xp??(xp=Wy()),e.ready=xp.then(i=>{e.add(i.clone()),e.loaded=!0}).catch(i=>console.error("F-22",i))}var wi=68,gl=class{constructor(t){this.history=Array.from({length:5},()=>Array.from({length:wi},()=>new ml)),this.head=0,this.count=0,this.tick=0,this.p=new ml,this.eye=new ml,this.side=new ml;let e=new jt,i=[],n=[],r=[],a=this.arr=new Me(new Float32Array(wi*5*6),3);a.setUsage(si);let o=[14012361,16315631,16447991,14740982,13163758];for(let l=0;l<5;l++)for(let h=0;h<wi;h++){let u=2*(l*wi+h);h&&i.push(u-2,u-1,u,u,u-1,u+1),n.push(-1,h/(wi-1),1,h/(wi-1));let d=new Bt(o[l]);r.push(...d,...d)}e.setAttribute("position",a),e.setAttribute("uv",new Ot(n,2)),e.setAttribute("tint",new Ot(r,3)),e.setIndex(i),this.strength={value:0};let c=new we({uniforms:{intensity:this.strength},transparent:!0,depthWrite:!1,side:le,forceSinglePass:!0,vertexShader:`attribute vec3 tint;
        varying vec2 st; varying vec3 dye;varying vec3 w;
        void main(){ st=uv;dye=tint;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float intensity;
        varying vec2 st; varying vec3 dye;varying vec3 w;
        void main(){
          float ripple=sin(dot(w,vec3(.73,.44,.39)))+.54*sin(dot(w,vec3(1.18,.32,-.92)));
          float edge=st.x+.09*ripple;
          float a=exp(-4.3*edge*edge)*(1.-smoothstep(.04,1.,st.y))*(.49+.13*ripple);
          gl_FragColor=vec4(dye,a*intensity*smoothstep(0.,.03,st.y));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new Q(e,c),this.mesh.visible=!1,this.mesh.frustumCulled=!1,t.add(this.mesh)}record(t){if(!(this.tick++%2)){this.head=(this.head+1)%wi,this.count=Math.min(wi,this.count+1);for(let e=0;e<5;e++){let i=t[e];this.history[e][this.head].set(0,.01,-4.76).applyQuaternion(i.quaternion).add(i.position)}}}render(t,e,i){if(this.mesh.visible=i>.001&&this.count>=3&&t.position.distanceToSquared(e[2].position)<1400**2,!this.mesh.visible)return;this.strength.value=i;let{arr:n,p:r,side:a,eye:o}=this;for(let c=0;c<5;c++){let l=this.history[c],h=e[c];for(let u=0;u<wi;u++){let d=u/(wi-1),f=(this.head+wi-Math.min(u,this.count-1))%wi;u?r.copy(l[f]):r.set(0,.01,-4.76).applyQuaternion(h.quaternion).add(h.position);let m=l[(f+wi-1)%wi];o.subVectors(t.position,r),a.subVectors(r,m).cross(o).normalize().multiplyScalar(.46+d*4.3);let x=2*(c*wi+u);n.setXYZ(x,r.x-a.x,r.y-a.y,r.z-a.z),n.setXYZ(x+1,r.x+a.x,r.y+a.y,r.z+a.z)}}n.needsUpdate=!0}};var Xy=[],Eu=(s,t)=>s+512*t,Bn={nx:0,nz:0,depth:0},xl=class{constructor(t){this.cells=new Map;for(let e of t){e.cs=Math.cos(e.yaw||0),e.sn=Math.sin(e.yaw||0);let i=(e.halfX?Math.hypot(e.halfX,e.halfZ):e.radius)+7;for(let n=Math.floor((e.x-i)/72);n<=Math.floor((e.x+i)/72);n++)for(let r=Math.floor((e.z-i)/72);r<=Math.floor((e.z+i)/72);r++){let a=Eu(n,r);this.cells.has(a)||this.cells.set(a,[]),this.cells.get(a).push(e)}}}moveBoat(t){let e=t.radius+7,i=Math.floor((t.x-e)/72),n=Math.floor((t.x+e)/72),r=Math.floor((t.z-e)/72),a=Math.floor((t.z+e)/72);if(!(t.x0===i&&t.x1===n&&t.z0===r&&t.z1===a)){for(let o of t.keys){let c=this.cells.get(o),l=c.indexOf(t);l>=0&&c.splice(l,1),c.length||this.cells.delete(o)}t.keys.length=0,t.x0=i,t.x1=n,t.z0=r,t.z1=a;for(let o=i;o<=n;o++)for(let c=r;c<=a;c++){let l=Eu(o,c);this.cells.has(l)||this.cells.set(l,[]),this.cells.get(l).push(t),t.keys.push(l)}}}near(t,e){return this.cells.get(Eu(Math.floor(t/72),Math.floor(e/72)))||Xy}blocked(t,e,i,n,r=!1){for(let a of this.near(t,i))if(!(r&&!a.building)&&wu(a,t,e,i,n))return!0;return!1}clipCamera(t,e){let i=e.x-t.x,n=e.y-t.y-.72,r=e.z-t.z,a=Math.min(70,Math.ceil(Math.hypot(i,n,r)/1.18));for(let o=1;o<=a;o++){let c=o/a;if(!this.blocked(t.x+i*c,t.y+.72+n*c,t.z+r*c,.61,!0))continue;let l=Math.max(.01,(o-1)/a);e.set(t.x+i*l,t.y+.72+n*l,t.z+r*l);break}}};function wu(s,t,e,i,n){let r=n<1?.3:.88;if(e+r*2<s.minY||e-r>Math.max(s.maxY??1/0,s.tip||0,s.capTop||0))return null;let a=t-s.x,o=i-s.z,c=n+s.radius;if(s.halfX){let u=s.halfX,d=s.halfZ;s.capTop!==void 0&&e-r>s.maxY&&(e-r>s.capTop?u=d=.78:(u*=.69,d*=.69));let f=a*s.cs-o*s.sn,m=a*s.sn+o*s.cs;if(Math.abs(f)>=u+n||Math.abs(m)>=d+n)return null;let x=f-Math.max(-u,Math.min(u,f)),p=m-Math.max(-d,Math.min(d,m));if(x===0&&p===0)return u-Math.abs(f)<d-Math.abs(m)?(x=f<0?-1:1,Bn.depth=n+u-Math.abs(f)):(p=m<0?-1:1,Bn.depth=n+d-Math.abs(m)),Bn.nx=x*s.cs+p*s.sn,Bn.nz=p*s.cs-x*s.sn,Bn;a=x*s.cs+p*s.sn,o=p*s.cs-x*s.sn,c=n}let l=a*a+o*o;if(l>=c*c)return null;let h=Math.sqrt(l);return Bn.nx=h?a/h:1,Bn.nz=h?o/h:0,Bn.depth=c-h,Bn}var vl=22,Tu=new A,hb=new A,qy=new A,Yy=new A,Mp=new We,Na=new A(0,1,0),Ru=new A(0,0,1),ub=new A(1,0,0),Zy=[{id:"FL",x:1.38,y:0,z:1.72,tx:1.14,ty:.26,tz:1.58,front:!0,left:!0},{id:"FR",x:-1.38,y:0,z:1.72,tx:-1.14,ty:.26,tz:1.58,front:!0,left:!1},{id:"RL",x:1.44,y:0,z:-1.68,tx:1.16,ty:.26,tz:-1.52,front:!1,left:!0},{id:"RR",x:-1.44,y:0,z:-1.68,tx:-1.16,ty:.26,tz:-1.52,front:!1,left:!1}],Ua=class{constructor(t={}){this.id=t.id||"player",this.isPlayer=!!t.isPlayer,this.vehicleMode=t.vehicleMode||"hover",this.mass=1550,this.invMass=1/this.mass,this.invInertia=new A(1/2500,1/2900,1/1280),this.hoverHeight=2.25,this.cushionReach=4.6,this.kHover=24e3,this.cHoverBump=5200,this.cHoverRebound=4400,this.wheelRadius=.56,this.truckRestLength=.78,this.truckMaxComp=.62,this.kTruckSpring=32500,this.cTruckBump=4500,this.cTruckRebound=5900,this.kAntiRoll=7800,this.position=new A,this.velocity=new A,this.quaternion=new We,this.angularVelocity=new A,this.controls={throttle:0,brake:0,steer:0,ascend:!1,descend:!1,handbrake:!1,boost:!1,overdrive:!1,analog:!1,aimActive:!1,aimYaw:0,aimPitch:0},this.steerAngle=0,this.truckSteerAngle=0,this.speed=0,this.speedKmh=0,this.rpm=1400,this.gear=1,this.boostFuel=1,this.boosting=!1,this.overdrive=!1,this.drifting=!1,this.warpCooldown=0,this.groundedCount=4,this.altitude=2.2,this.flightMode=!1,this.overWater=!1,this.airTime=0,this.lastAirTime=0,this.landingImpact=0,this.collisionImpact=0,this.totalSlip=0,this.sandFactor=0,this.braking=!1,this.trackT=0,this.lap=1,this.nextCheckpoint=1,this.raceProgress=0,this.finished=!1,this.finishTime=0,this.bestLap=1/0,this.currentLapStart=0,this.wheels=Zy.map(e=>({...e,localMount:new A(e.x,e.y,e.z),truckMount:new A(e.tx,e.ty,e.tz),worldMount:new A,contactPoint:new A,contactNormal:new A(0,1,0),compression:.4,prevCompression:.4,truckCompression:.26,prevTruckCompression:.26,compressionRatio:.4,grounded:!0,inWater:!1,spinAngle:0,spinVel:0,slipIntensity:0,sandFactor:0,loadForce:0})),this._surfBuf={}}setVehicleMode(t,e){if(t!=="hover"&&t!=="truck"||this.vehicleMode===t)return;this.vehicleMode=t;let i=e.sampleSurface(this.position.x,this.position.z,this._surfBuf);if(t==="hover")this.position.y<i.supportHeight+1.8&&(this.position.y=i.supportHeight+2.05,this.velocity.y=Math.max(this.velocity.y,2.2)),this.angularVelocity.set(0,0,0);else{this.flightMode=!1,this.angularVelocity.multiplyScalar(.25);let n=new Je().setFromQuaternion(this.quaternion,"YXZ");this.quaternion.setFromEuler(new Je(n.x*.4,n.y,0,"YXZ"));for(let r of this.wheels)r.truckCompression=.25,r.prevTruckCompression=.25}}reset(t,e,i,n,r=0){let a=n.sampleSurface(t,e,this._surfBuf),o=this.vehicleMode==="truck"?1.12:this.hoverHeight;this.position.set(t,a.supportHeight+o,e),this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.quaternion.setFromAxisAngle(Na,i),this.steerAngle=0,this.truckSteerAngle=0,this.speed=0,this.speedKmh=0,this.rpm=1300,this.gear=1,this.altitude=o,this.flightMode=!1,this.overWater=a.isWater,this.airTime=0,this.landingImpact=0,this.collisionImpact=this.lastAirTime=this.totalSlip=0,this.overdrive=this.boosting=this.braking=this.drifting=!1,this.trackT=r;for(let c of this.wheels)c.compression=.45,c.prevCompression=.45,c.truckCompression=.26,c.prevTruckCompression=.26,c.compressionRatio=.42,c.grounded=!0,c.inWater=a.isWater,c.slipIntensity=0,c.spinVel=0}executeWarpBlink(t,e,i=null){if(this.warpCooldown>0||this.boostFuel<.32)return null;let n=this.position.clone(),r=this.vehicleMode!=="truck",a=r?135:115,o=new A;i&&i.lengthSq()>.01?o.copy(i):o.copy(Ru).applyQuaternion(this.quaternion),r||(o.y=0),o.lengthSq()<.001&&o.set(0,0,-1),o.normalize();let c,l,h,u,d=!1;for(let x=a;x>=15;x-=4)if(c=n.x+o.x*x,h=n.z+o.z*x,!(c*c+h*h>3317*3317)&&(u=t.sampleSurface(c,h,this._surfBuf),l=u.supportHeight+(r?Qt.clamp(n.y+o.y*x-u.supportHeight,this.hoverHeight,280):1.35),!e.blocked(c,l,h,4.25))){d=!0;break}if(!d)return null;this.altitude=l-u.supportHeight-(r?0:.85),this.overWater=u.isWater&&this.altitude<(r?11:2.4),this.position.set(c,l,h),this.boostFuel=Math.max(0,this.boostFuel-.34),this.warpCooldown=.38;let f=Math.atan2(o.x,o.z);if(r){let x=Math.asin(Qt.clamp(-o.y,-.55,.55));this.quaternion.setFromEuler(new Je(x,f,0,"YXZ"));let p=Math.max(54,this.velocity.length()+14);this.velocity.copy(o).multiplyScalar(Math.min(88,p)),this.flightMode=l-u.supportHeight>5}else{this.quaternion.setFromEuler(new Je(0,f,0,"YXZ"));let x=Math.max(44,this.velocity.length()+12);this.velocity.set(o.x*Math.min(72,x),-2.2,o.z*Math.min(72,x)),this.angularVelocity.set(0,0,0),this.landingImpact=Math.max(this.landingImpact,.55)}let m=this.position.clone();return{startPos:n,endPos:m,dist:Math.round(n.distanceTo(m)),isWater:u.isWater}}step(t,e,i=!0){this.warpCooldown>0&&(this.warpCooldown=Math.max(0,this.warpCooldown-t)),this.vehicleMode==="truck"?this._stepTruck(t,e,i):this._stepHover(t,e,i)}_stepHover(t,e,i){let n=this.controls,r=i?Math.max(0,Math.min(1,n.throttle)):0,a=i?Math.max(0,Math.min(1,n.brake)):0,o=i?Math.max(-1,Math.min(1,n.steer)):0,c=i&&!!n.handbrake,l=i&&!!n.ascend,h=i&&!!n.descend;this.drifting=c&&this.speed>10;let d=new Je().setFromQuaternion(this.quaternion,"YXZ").y,f=o,m=0;if(i&&n.aimActive&&r>.05&&Math.abs(o)<.1){let pt=Math.atan2(Math.sin(n.aimYaw-d),Math.cos(n.aimYaw-d));m=pt,f=Qt.clamp(pt*1.85,-1,1)}let x=i&&n.aimActive&&r>.05?n.aimPitch:0,p=l||x>.07,g=h||x<-.07,y=Tu.copy(Ru).applyQuaternion(this.quaternion).normalize(),_=new A(y.x,0,y.z);_.lengthSq()<.001&&_.set(0,0,-1),_.normalize();let v=new A().crossVectors(Na,_).normalize();this.speed=this.velocity.dot(_);let b=this.velocity.dot(v),S=Math.abs(this.speed);this.speedKmh=Math.round(this.velocity.length()*3.6),this.braking=a>.15&&this.speed>2.5,this.steerAngle+=(f-this.steerAngle)*Math.min(1,15.5*t),this.overdrive=i&&!!n.overdrive,this.boosting=this.overdrive&&r>.05;let M=this.overdrive?2.3:1,E=.14+(this.drifting?.25:0)+(this.totalSlip>.3?.1:0)+(this.flightMode?.06:0);this.boostFuel=Math.min(1,this.boostFuel+t*E);let C=e.sampleSurface(this.position.x,this.position.z,this._surfBuf);this.altitude=Math.max(0,this.position.y-C.supportHeight),this.overWater=C.isWater&&this.altitude<11,p?this.flightMode=!0:this.altitude<4.4&&!p&&(this.flightMode=!1);let w=new A(0,-this.mass*vl,0),I=0,D=0,L=new A;for(let pt=0;pt<4;pt++){let V=this.wheels[pt];V.prevCompression=V.compression,V.worldMount.copy(V.localMount).applyQuaternion(this.quaternion).add(this.position);let at=e.sampleSurface(V.worldMount.x,V.worldMount.z,this._surfBuf),Mt=V.worldMount.y-at.supportHeight;if(V.contactPoint.set(V.worldMount.x,at.supportHeight,V.worldMount.z),V.contactNormal.set(at.nx,at.ny,at.nz),V.inWater=at.isWater,V.sandFactor=at.sandFactor,Mt<this.cushionReach){V.grounded=!0,I++,D+=at.sandFactor,L.add(V.contactNormal);let Et=Math.max(0,this.cushionReach-Mt);if(V.compression=Et,V.compressionRatio=Math.min(1,Et/(this.cushionReach*.72)),!this.flightMode||Mt<this.hoverHeight+.6){let B=this.cushionReach-this.hoverHeight,W=Et-B,ct=(Et-V.prevCompression)/t,J=ct>0?this.cHoverBump:this.cHoverRebound,lt=this.mass*vl*.25+W*(this.kHover*.55)+ct*(J*.42);Mt<1.15&&(lt+=(1.15-Mt)*46e3),V.loadForce=Math.max(0,Math.min(42e3,lt)),p||(w.y+=V.loadForce)}else V.loadForce=0}else V.grounded=!1,V.compression=Math.max(0,V.compression-t*2.5),V.compressionRatio=Math.min(1,V.compression/(this.cushionReach*.72)),V.loadForce=0;V.slipIntensity=Math.min(1,Math.abs(b)/14+(this.drifting?.65:0))}if(I===0)this.airTime+=t;else{if(this.groundedCount===0&&this.airTime>.6){let pt=Math.max(0,-this.velocity.y),V=Math.min(1,pt/20);V>.14&&(this.landingImpact=Math.max(this.landingImpact,V),this.lastAirTime=this.airTime)}this.airTime=0}if(this.groundedCount=I,this.sandFactor=I>0?D/I:0,this.totalSlip=Math.min(1,Math.abs(b)/14+(this.drifting?.55:0)),p){let V=Math.max(0,1-Math.max(0,this.altitude-230)/50),Mt=(l?36*(this.overdrive?1.45:1):Math.sin(Math.max(.08,x))*Math.max(32,S*.95))*V;w.y=this.mass*(Mt-this.velocity.y)*9.5}else if(g){let pt=h?-36:Math.sin(Math.min(-.08,x))*Math.max(30,S*.9),V=this.altitude>3.8?pt:Math.max(-8,pt*.4);w.y=Math.max(-this.mass*34,this.mass*(V-this.velocity.y)*8.8),this.altitude<3.6&&(this.flightMode=!1)}else this.flightMode?(w.y=this.mass*(-this.velocity.y*6.5),this.altitude<5&&(this.flightMode=!1)):I===0&&(w.y=-this.mass*(vl*.82));let z=66*M;if(i){if(r>.01){let Et=Math.max(0,1-Math.max(0,this.speed)/z),B=c?.95:1,W=n.analog?.14+.86*Math.max(0,Math.cos(m)):1;w.addScaledVector(_,54e3*M*(.42+.58*Et)*B*r*W)}if(a>.01)if(this.speed>2)w.addScaledVector(_,-a*64e3);else{let Et=Math.max(0,1-Math.max(0,-this.speed)/28);w.addScaledVector(_,-a*32e3*Et)}let pt=this.flightMode?4.4:this.overWater?4.6:5.2,V=c?.96:pt;w.addScaledVector(v,-b*this.mass*V);let at=this.velocity.length(),Mt=this.overdrive?.048:.19;at>.1&&w.addScaledVector(this.velocity,-(Mt*at*at)/at)}this.velocity.addScaledVector(w,this.invMass*t),i||(this.velocity.x*=.72,this.velocity.z*=.72,Math.hypot(this.velocity.x,this.velocity.z)<.1&&(this.velocity.x=0,this.velocity.z=0));let U=this.overdrive?162:95;if(this.velocity.length()>U&&this.velocity.setLength(U),this.position.addScaledVector(this.velocity,t),i){let pt=.94+.35*Math.min(1,S/26),V=c?1.55:1;if(n.analog&&Math.abs(o)<.1){let at=(2.95+1.1*r)*V*t;d+=Qt.clamp(m*(1-Math.exp(-8*t)),-at,at)/Math.min(1,t*13.5)}else d+=this.steerAngle*2.85*pt*V*t}let X=0;if(I>0&&!this.flightMode)L.divideScalar(I).normalize(),X=Math.asin(Qt.clamp(-L.dot(_),-.45,.45))*.75-r*.045+a*.09-(this.overdrive?.05:0);else{let pt=Qt.clamp(-this.velocity.y*.015,-.48,.48),V=n.aimActive&&r>.05?-Qt.clamp(n.aimPitch*.78,-.54,.54):0;X=(pt+V)*.62+(l?-.22:0)+(h?.24:0)}let k=Math.min(1,.44+S/30),G=-this.steerAngle*(c?.66:.48)*k,F=i?0:Math.sin(performance.now()*.0022+this.position.x)*.025,$=new We().setFromEuler(new Je(X,d,G+F,"YXZ"));this.quaternion.slerp($,Math.min(1,t*13.5));let et=e.sampleSurface(this.position.x,this.position.z,this._surfBuf).supportHeight+.78;if(this.position.y<et){let pt=Math.max(0,-this.velocity.y);pt>6&&(this.landingImpact=Math.max(this.landingImpact,Math.min(1,pt/22))),this.position.y=et,this.velocity.y<0&&(this.velocity.y*=-.15)}this._clampBasinBoundary(),this._updateTelemetry(t,r,p,!0)}_stepTruck(t,e,i){let n=this.controls,r=i?Math.max(0,Math.min(1,n.throttle)):0,a=i?Math.max(0,Math.min(1,n.brake)):.4,o=i?Math.max(-1,Math.min(1,n.steer)):0,c=i?!!n.handbrake:!0;this.drifting=c&&this.speed>8;let l=Tu.copy(Ru).applyQuaternion(this.quaternion).normalize(),h=qy.copy(Na).applyQuaternion(this.quaternion).normalize();this.speed=this.velocity.dot(l);let u=Math.abs(this.speed);this.speedKmh=Math.round(this.velocity.length()*3.6),this.braking=a>.15&&this.speed>1.8,this.flightMode=!1;let d=o;if(i&&n.aimActive&&r>.05&&Math.abs(o)<.1){let G=Math.atan2(l.x,l.z),F=Math.atan2(Math.sin(n.aimYaw-G),Math.cos(n.aimYaw-G));d=Qt.clamp(F*1.95,-1,1)}let f=Math.min(1,u/78),m=Qt.lerp(.58,c?.42:.3,f*f),x=d*m;this.truckSteerAngle+=(x-this.truckSteerAngle)*Math.min(1,16.5*t),this.steerAngle=this.truckSteerAngle,this.overdrive=i&&!!n.overdrive,this.boosting=this.overdrive&&r>.05;let p=this.overdrive?2.3:1,g=.14+(this.drifting?.26:0)+(this.totalSlip>.32?.1:0)+(this.groundedCount===0?.12:0);this.boostFuel=Math.min(1,this.boostFuel+t*g);let y=e.sampleSurface(this.position.x,this.position.z,this._surfBuf);this.altitude=Math.max(0,this.position.y-y.supportHeight-.85),this.overWater=y.isWater&&this.altitude<2.4;let _=new A(0,-this.mass*vl,0),v=new A(0,0,0),b=0,S=0;for(let G=0;G<4;G++){let F=this.wheels[G];F.prevTruckCompression=F.truckCompression,F.worldMount.copy(F.truckMount).applyQuaternion(this.quaternion).add(this.position);let $=F.worldMount.x-h.x*(this.truckRestLength+this.wheelRadius*.3),rt=F.worldMount.z-h.z*(this.truckRestLength+this.wheelRadius*.3),et=e.sampleSurface($,rt,this._surfBuf),pt=et.isWater?Math.max(et.height,et.supportHeight-.14):et.height,V=F.worldMount.y-pt,at=this.truckRestLength+this.wheelRadius;if(F.inWater=et.isWater,F.sandFactor=et.sandFactor,V<at&&h.y>.15){F.grounded=!0,b++,S+=et.sandFactor;let Mt=at-V;F.truckCompression=Math.max(0,Math.min(this.truckMaxComp+.12,Mt)),F.compressionRatio=Math.min(1,F.truckCompression/this.truckMaxComp),F.contactPoint.set($,et.isWater?et.supportHeight:pt,rt),F.contactNormal.set(et.nx,et.ny,et.nz);let Et=(F.truckCompression-F.prevTruckCompression)/t,B=Et>0?this.cTruckBump:this.cTruckRebound,W=this.kTruckSpring*F.truckCompression+B*Et;F.truckCompression>this.truckMaxComp*.78&&(W+=(F.truckCompression-this.truckMaxComp*.78)*72e3),F.loadForce=Math.max(0,Math.min(54e3,W))}else F.grounded=!1,F.truckCompression=Math.max(0,F.truckCompression-t*3.8),F.compressionRatio=Math.min(1,F.truckCompression/this.truckMaxComp),F.loadForce=0,F.slipIntensity=0}if(b===0)this.airTime+=t;else{if(this.groundedCount===0&&this.airTime>.25){let G=Math.max(0,-this.velocity.y),F=Math.min(1,G/15*Math.min(1.5,this.airTime*1.35));F>.14&&(this.landingImpact=Math.max(this.landingImpact,F),this.lastAirTime=this.airTime)}this.airTime=0}this.groundedCount=b,this.sandFactor=b>0?S/b:0;for(let[G,F]of[[0,1],[2,3]]){let $=this.wheels[G],rt=this.wheels[F];if($.grounded&&rt.grounded){let et=($.truckCompression-rt.truckCompression)*this.kAntiRoll;$.loadForce=Math.max(0,$.loadForce+et),rt.loadForce=Math.max(0,rt.loadForce-et)}}let M=0,E=56*p;for(let G=0;G<4;G++){let F=this.wheels[G];if(!F.grounded){F.spinVel*=Math.max(0,1-t*1.5),r>.1&&(F.spinVel+=r*30*t),F.spinAngle+=F.spinVel*t;continue}let $=Yy.copy(F.contactPoint).sub(this.position);$.y*=.56;let et=new A().copy(F.contactNormal).lerp(h,.35).normalize().multiplyScalar(F.loadForce);_.add(et),v.add(new A().crossVectors($,et));let pt=new A().crossVectors(this.angularVelocity,$).add(this.velocity),V=l.clone();F.front&&V.applyAxisAngle(h,this.truckSteerAngle),V.addScaledVector(F.contactNormal,-V.dot(F.contactNormal)).normalize();let at=new A().crossVectors(F.contactNormal,V).normalize(),Mt=pt.dot(V),Et=pt.dot(at),B=F.inWater?.9:Qt.lerp(1.12,.88,F.sandFactor),W=Math.min(18e3,F.loadForce),ct=F.front?.38:.62,J=0;if(r>.01){let St=Math.max(0,1-Math.max(0,this.speed)/E);J+=r*29500*p*(.45+.55*St)*ct*B}if(a>.01)if(this.speed>1.5)J-=a*3e4*(F.front?.58:.42);else{let St=Math.max(0,1-Math.max(0,-this.speed)/22);J-=a*16500*St*ct}c&&!F.front&&(J-=Math.sign(Mt)*Math.min(Math.abs(Mt)*2600,7500));let lt=F.inWater?.026:Qt.lerp(.01,.02,F.sandFactor);J-=Mt*lt*W*.06;let mt=B*(F.front?1.42:1.24);c&&!F.front&&(mt*=.3),!F.front&&r>.6&&u>15&&(mt*=.9);let K=W*mt*1.28,ot=K*Math.tanh(-Et*W*.42*mt/(K+1)),it=new A().addScaledVector(V,J).addScaledVector(at,ot);_.add(it);let gt=$.clone();gt.y*=.3,v.add(new A().crossVectors(gt,it)),F.slipIntensity=Math.min(1,Math.abs(Et)/11.5+(c&&!F.front?.55:0)+(this.overdrive?.4:0)),M+=F.slipIntensity;let dt=Mt/this.wheelRadius+r*(this.overdrive?26:10)*(1-Math.min(1,u/32));F.spinVel=c&&!F.front?0:dt,F.spinAngle+=F.spinVel*t}if(this.totalSlip=b>0?M/b:0,i&&b>=2&&Math.abs(d)>.04&&u>2.5){let G=Math.sign(this.speed)||1,F=c?6800:4200,$=Math.min(1,u/14);v.addScaledVector(h,d*G*F*$)}let C=this.velocity.lengthSq();if(C>.01){let G=Math.sqrt(C),F=this.overdrive?.08:.26;_.addScaledVector(this.velocity,-(F*C)/G),_.y-=(this.overdrive?.36:.26)*C}if(b===0){this.angularVelocity.multiplyScalar(Math.max(0,1-t*1.45));let G=new A().crossVectors(h,Na);v.addScaledVector(G,2600)}else{let G=this.angularVelocity.clone().applyQuaternion(this.quaternion.clone().invert());if(G.x*=Math.max(0,1-t*2.6),G.y*=Math.max(0,1-t*(c?2.4:3.2)),G.z*=Math.max(0,1-t*3.4),this.angularVelocity.copy(G.applyQuaternion(this.quaternion)),h.y<.55){let F=new A().crossVectors(h,Na);v.addScaledVector(F,12e3)}}this.velocity.addScaledVector(_,this.invMass*t),i||(this.velocity.x*=.65,this.velocity.z*=.65,Math.hypot(this.velocity.x,this.velocity.z)<.15&&(this.velocity.x=0,this.velocity.z=0),this.angularVelocity.y*=.65);let w=this.overdrive?142:84;this.velocity.length()>w&&this.velocity.setLength(w),this.position.addScaledVector(this.velocity,t);let I=this.quaternion.clone().invert(),D=v.clone().applyQuaternion(I),L=new A(D.x*this.invInertia.x,D.y*this.invInertia.y,D.z*this.invInertia.z);this.angularVelocity.addScaledVector(L.applyQuaternion(this.quaternion),t),this.angularVelocity.length()>4.2&&this.angularVelocity.setLength(4.2);let z=this.angularVelocity.length();if(z>1e-5){let G=Tu.copy(this.angularVelocity).divideScalar(z);Mp.setFromAxisAngle(G,z*t),this.quaternion.premultiply(Mp).normalize()}let U=e.sampleSurface(this.position.x,this.position.z,this._surfBuf),k=(U.isWater?Math.max(U.height,U.supportHeight-.14):U.height)+.6;if(this.position.y<k){let G=Math.max(0,-this.velocity.y);G>5&&(this.landingImpact=Math.max(this.landingImpact,Math.min(1,G/17))),this.position.y=k,this.velocity.y<0&&(this.velocity.y*=-.12)}this._clampBasinBoundary(),this._updateTelemetry(t,r,!1,!1)}_clampBasinBoundary(){let t=Math.hypot(this.position.x,this.position.z);if(t>3320){let e=this.position.x/t,i=this.position.z/t;this.position.x=e*3320,this.position.z=i*3320;let n=this.velocity.x*e+this.velocity.z*i;n>0&&(this.velocity.x-=e*n*1.3,this.velocity.z-=i*n*1.3)}}_updateTelemetry(t,e,i,n){let r=Math.abs(this.speed)*3.6,a=n?[0,55,110,165,220,320]:[0,42,84,130,178,260],o=1;for(let d=1;d<=5;d++)r>=a[d-1]*.9&&(o=d);this.gear=this.speed<-1.5?0:o;let c=a[Math.max(0,o-1)],l=a[Math.min(5,o)],u=1250+(n?Math.min(1,r/280):Math.max(0,Math.min(1,(r-c*.7)/Math.max(20,l-c*.7))))*5200+e*650+(i?900:0)+(this.boosting?1e3:0);this.rpm+=(Math.min(8200,u)-this.rpm)*Math.min(1,t*10)}};function yl(s,t){for(let i=0;i<s.length;i++)for(let n=i+1;n<s.length;n++){let r=s[i],a=s[n];if(Math.abs(r.position.y-a.position.y)>2.8)continue;let o=a.position.x-r.position.x,c=a.position.z-r.position.z,l=2.4*2,h=o*o+c*c;if(h<l*l){let u=Math.sqrt(h),d=u?o/u:1,f=u?c/u:0,m=(l-u)*.52;r.position.x-=d*m,r.position.z-=f*m,a.position.x+=d*m,a.position.z+=f*m;let x=a.velocity.x-r.velocity.x,p=a.velocity.z-r.velocity.z,g=x*d+p*f;if(g<0){let y=-.65*g;r.velocity.x-=d*y,r.velocity.z-=f*y,a.velocity.x+=d*y,a.velocity.z+=f*y;let _=Math.min(1,Math.abs(g)/22);_>.12&&(r.collisionImpact=Math.max(r.collisionImpact,_),a.collisionImpact=Math.max(a.collisionImpact,_))}}}for(let i=0;i<s.length;i++){let n=s[i];for(let r=0;r<3;r++){let a=!1;for(let o of t.near(n.position.x,n.position.z)){let c=wu(o,n.position.x,n.position.y,n.position.z,2.4);if(!c)continue;let{nx:l,nz:h,depth:u}=c;n.position.x+=l*(u+.001),n.position.z+=h*(u+.001),a=!0;let d=n.velocity.x*l+n.velocity.z*h;if(d<0){let f=o.building?1.17:1.4;n.velocity.x-=l*d*f,n.velocity.z-=h*d*f;let m=Math.min(1,-d/20);m>.1&&(n.velocity.multiplyScalar(.92),n.collisionImpact=Math.max(n.collisionImpact,m))}}if(!a)break}}}var ti=Object.freeze({SAND_BASE:"#C9A381",HIGHLIGHT:"#D3C4B6",ACCENT:"#A6795C",OCHRE:"#B28B6E",OBSIDIAN:"#13171E"}),kn=Object.freeze({SAND_BASE:13214593,HIGHLIGHT:13878454,ACCENT:10910044,OCHRE:11701102,OBSIDIAN:1251102});function _p(s){let t=[],e=[],i=[],n=[],r=[],a=[];function o(m,x,p,g){r.push(m,x,p),a.push(g)}function c(m,x,p,g,y,_,v){let b=t.length/3;for(let S=0;S<4;S++)t.push(m,x,p),e.push(g,y,_,v),i.push(S&1?1:-1,S<2?0:1);n.push(b,b+1,b+2,b+2,b+1,b+3),o(m,x+.24,p,1)}for(let[m,x]of s.cities.entries()){let p=x.seaAngle,g=Math.cos(p),y=Math.sin(p);for(let v=-15;v<=15;v++){let b=v*18.6,S,M,E;for(let C=580;C>0&&(S=x.x+C*g-b*y,M=x.z+C*y+b*g,E=s.getHeight(S,M),!(E>.83));C-=4);(v%9===0||v===-13||v===14)&&c(S,E+.76,M,v*.31+m*1.84,p,165+50*Math.sin(v*.7),v%2?.82:.12),o(S,E+.89,M,.35)}s.districts.filter(v=>Math.hypot(v.x-x.x,v.z-x.z)<x.radius).sort((v,b)=>b.h-v.h).forEach((v,b)=>{let S=v.y+v.h+(v.cap||0)+.72;b%2===0&&o(v.x,S+(v.antenna||0),v.z,.75),(b===2||b===7||b===11)&&c(v.x,S,v.z,b*2+m*1.39,p+.52,170+.51*v.h,b===7?.18:.96)})}for(let m=0;m<s.track.samples.length;m+=11){let x=s.track.samples[m],p=m%2?1:-1;if(x.x>380)continue;let g=x.x+x.rx*p*34,y=x.z+x.rz*p*34,_=s.getHeight(g,y);_>1&&o(g,_+1.12,y,.24)}let l=new jt;l.setAttribute("position",new Ot(t,3)),l.setAttribute("beam",new Ot(e,4)),l.setAttribute("uv",new Ot(i,2)),l.setIndex(n);let h={transparent:!0,depthWrite:!1,blending:di,uniforms:{t:s.clock}},u=new Q(l,new we({...h,side:le,forceSinglePass:!0,vertexShader:`attribute vec4 beam;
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
      }`,fragmentShader:`varying vec2 v;varying vec3 tint;
      void main(){
        float glow=exp(-4.5*v.x*v.x)*(.092+.39*exp(-4.6*v.y))*(1.-smoothstep(.31,1.,v.y));
        gl_FragColor=vec4(tint,glow);
      }`}));u.frustumCulled=!1,s.lamps.add(u);let d=new jt;d.setAttribute("position",new Ot(r,3)),d.setAttribute("hue",new Ot(a,1));let f=new gs(d,new we({...h,vertexShader:`attribute float hue;uniform float t;varying vec3 tint;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float f=.61+.33*sin(t*.62+dot(position.xz,vec2(.021,.014)));
        tint=mix(vec3(.52,.68,.92),vec3(.93,.96,1.),hue)*f*(1.-smoothstep(740.,2550.,-p.z));
        gl_PointSize=clamp(3200./max(1.,-p.z),3.8,31.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec3 tint;void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(tint,1.33*exp(-155.*r*r)+.34*exp(-6.7*r));
    }`}));s.lamps.add(f)}function Sp(s,t,e,i){let n=[372,454,425,318,390,486],a=[53,61,59,51,57,69][t],o=3.2+.32*t,c=n[t],l=a*(.25+.023*t),h=new A(-Math.cos(e),0,Math.sin(e));Object.assign(s,{yaw:e,scale:i,span:c,duration:a,pause:o,start:l,fwd:h,cycle:2*(a+o)})}function $y(s,t){let{duration:e,pause:i,span:n,start:r,fwd:a,phase:o,yaw:c,group:l}=s,h=(t+r)%s.cycle,u=h>=e+i,d=u?h-e-i:h,f=Math.min(1,d/e),m=u?1-f:f;s.travel=-.5*n*Math.cos(Math.PI*m),s.speed=(u?-1:1)*Math.PI*.5*n/e*Math.sin(Math.PI*f),f>=1&&(s.speed=0),l.position.set(s.baseX+a.x*s.travel,s.baseY+1.52*Math.sin(t*.156+o)+.42*Math.sin(t*.23+2*o),s.baseZ+a.z*s.travel);let x=-.017+.014*Math.sin(t*.087+o),p=.004*Math.sin(t*.17+o)-74e-5*s.speed;l.rotation.set(x,c,p,"YXZ")}function bp(s){let e=.03878787878787879,i=new Uint8Array(256*256),n=new ci(i,256,256,gn);n.minFilter=n.magFilter=Fe,n.needsUpdate=!0;let r=-1,a=0;return s.updatePatrols=o=>{for(let l of s.skyCruisers)$y(l,o);let c=s.sunDirection;if(!(o>r&&o-r<1/6&&a===c.y)){a=c.y,r=o,i.fill(0);for(let l of s.skyCruisers){let h=l.group.position,u=(h.y-5)/Math.max(.12,c.y),d=(h.x-u*c.x)*e+256*.5,f=(h.z-u*c.z)*e+256*.5,m=55*l.scale*e,x=23*l.scale*e,p=m+4,g=l.fwd;for(let y=Math.max(0,Math.floor(f-p));y<=Math.min(255,f+p);y++)for(let _=Math.max(0,Math.floor(d-p));_<=Math.min(255,d+p);_++){let v=_+.5-d,b=y+.5-f,S=(v*g.x+b*g.z)/m,M=(b*g.x-v*g.z)/x,E=Math.max(0,1-Math.sqrt(S*S+M*M*(.91+Math.max(0,S)*1.83))*.77);i[y*256+_]=Math.max(i[y*256+_],Math.min(255,440*E))}}n.needsUpdate=!0}},n}function Ep(s,t){let e=s.geometry,i=[];function n(){let r=new jt;for(let o in e.attributes)r.setAttribute(o,e.attributes[o]);r.setIndex(e.index),r.boundingSphere=new oi(new A,21e3);let a=new Q(r,s.material);return a.frustumCulled=!1,a.renderOrder=s.renderOrder,a.receiveShadow=s.receiveShadow,a.name="Surface sector",s.add(a),i.push(a),a}return e.setDrawRange(0,0),r=>{let a=0,o=0,c=0;for(let l=0;l<=t.length;l++){let h=t[l];if(!(h&&!h.length)){if(h&&r.intersectsBox(h.box))c===0&&(o=h.start),c=h.start+h.length;else if(c){let u=i[a]||n();a++,u.visible=!0,u.geometry.setDrawRange(o,c-o),c=0}}}for(;a<i.length;a++)i[a].visible=!1}}function en(s,t=1/0,e=220){let i=new Map,n=s.instanceMatrix,r=s.instanceColor,a=n.array.slice(),o=r?.array.slice(),c=s.userData.margin||6;for(let h=0;h<s.count;h++){let u=a[h*16+12],d=a[h*16+14],f=Math.floor(u/e)*1024+Math.floor(d/e);i.has(f)||i.set(f,{ids:[],box:new Ti,visible:!0});let m=i.get(f);m.ids.push(h),m.box.expandByPoint(new A(u,a[h*16+13],d))}let l=[...i.values()];for(let h of l)h.box.expandByScalar(c);return n.setUsage(si),r&&r.setUsage(si),s.frustumCulled=!1,(h,u,d,f)=>{let m=!1;for(let p of l){let g=d&&s.castShadow||h.intersectsBox(p.box)&&p.box.distanceToPoint(u)<t*(f?.76:1);g!==p.visible&&(m=!0),p.visible=g}if(!m)return;let x=0;for(let p of l)if(p.visible)for(let g of p.ids){for(let y=0;y<16;y++)n.array[16*x+y]=a[16*g+y];if(r)for(let y=0;y<3;y++)r.array[3*x+y]=o[3*g+y];x++}s.visible=x>0,s.count=x,x&&(n.clearUpdateRanges(),n.addUpdateRange(0,x*16),n.needsUpdate=!0,r&&(r.clearUpdateRanges(),r.addUpdateRange(0,x*3),r.needsUpdate=!0))}}function wp(s){let t=new Hi,e=new oe,i=[Ep(s.mesh,s.landTiles),Ep(s.water,s.waterTiles)];return(n,r,a)=>{t.setFromProjectionMatrix(e.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),s.collectYachts(t,n.position);for(let o of i)o(t);for(let o of s.clusters)o(t,n.position,r,a)}}function Tp(s,t,e,i,n,r){if(n>.81||r>.18||i<175||e<61)return 0;let{smoothstep:a}=Qt,o=a(e,61,167)*a(i,175,435)*(1-a(n,.03,.81))*(1-a(r,.012,.18)),c=.858*s+.514*t,l=.858*t-.514*s,h=.031*c+1.16*Math.sin(.0094*l)+.46*Math.sin(.022*l+.005*c)+.73*Math.sin(.015*c-.003*l),u=.5+.5*Math.sin(h+.48*Math.cos(h+.57)),d=.5+.5*Math.sin(.052*c+.78*Math.sin(l*.019)+.56*Math.sin(c*.003+l*.046));return o*(u*u*(8.6+7.3*(.5+.5*Math.cos(.006*l-.002*c)))+2.1*d*d-1.1)}function Rp(){let t=new Uint8Array(1048576),e=new Float32Array(512*512),i=Math.sin,n=Math.cos,r=2*Math.PI,a=71767,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let l=0,h=0;l<512;l++)for(let u=0;u<512;u++,h++){let d=r*u/512,f=r*l/512,m=i(2*d+f)*.37+.46*n(2*f-d)+.28*i(5*d-2*f)+.15*i(8*f+3*d),x=24*d+1.68*m+1.5*i(2*d-f)+.54*i(7*f+d),p=19*d+3*f+2.9*m+.71*i(4*f),g=.51+.244*i(2*f-d)+.18*n(5*d+2*f),y=g*i(x+.31*n(x))+(1-g)*i(p+.52*n(p));e[h]=y*.82+.15*i(2*x+m)+.073*i(3*p-4*f)}for(let l=0,h=0;l<512;l++)for(let u=0;u<512;u++,h++){let d=e[l*512+(u+1)%512]-e[l*512+(u+512-1)%512],f=e[(l+1)%512*512+u]-e[(l+512-1)%512*512+u];t[4*h]=Qt.clamp(128-151*d,0,255),t[4*h+1]=Qt.clamp(128-232*f,0,255),t[4*h+2]=Qt.clamp(128+106*e[h],0,255),t[4*h+3]=Math.floor(256*o())}let c=new ci(t,512,512);return c.wrapS=c.wrapT=Ze,c.generateMipmaps=!0,c.anisotropy=4,c.minFilter=Ri,c.magFilter=Fe,c.needsUpdate=!0,c}function Ap(s,t,e){let i=new Pn(1,0),n=new re({roughness:.91,flatShading:!0}),r=new Pe(i,n,t.length*31),a=new Se,o=new Bt,c=0;for(let l of t){s.shade(l.x,l.z,l.sx*1.91,.72);for(let h=0;h<31;h++){let u=l.sx*(.68+e()*2.83),d=e()*6.283,f=l.x+Math.cos(d)*u,m=l.z+Math.sin(d)*u*.61,x=s.getHeight(f,m);if(x<.75||s.track.queryField(f,m).dist<41)continue;let p=.112+e()**3*Math.min(1.65,l.sx*.23);a.position.set(f,x+p*.036,m),a.rotation.set(.17*e(),d,.22*e()),a.scale.set(p*(1.21+.65*e()),p*(.29+.33*e()),p*.85),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.setHex(h%3===1?9199426:11502686).multiplyScalar(.48+.66*e()),r.setColorAt(c++,o),p>.56&&s.shade(f,m,p*2.2,.41)}}r.count=c,r.receiveShadow=!0,r.userData.margin=6,s.scene.add(r),s.clusters.push(en(r,426,155))}function Cp(s){let i=new Uint8Array(147456),n=i.slice(),r=new ci(i,384,384,gn);r.minFilter=r.magFilter=Fe,r.needsUpdate=!0;let a=new ut(0,0),o=new Float32Array(10),c=new Float32Array(10),l=new Uint8Array(10),h=0,u=0,d=0,f=!1,m=null;function x(g,y){let _=g-h,v=y-u;if(h=g,u=y,a.set(h/4,u/4),!!f){if(n.fill(0),Math.abs(_)<384&&Math.abs(v)<384){let b=Math.max(0,_),S=384-Math.abs(_);for(let M=Math.max(0,v);M<Math.min(384,384+v);M++){let E=M*384+b;n.set(i.subarray(E,E+S),E-v*384-_)}}i.set(n),r.needsUpdate=!0}}function p(g,y){let _=g-h,v=y-u;if(!(_<2||v<2||_>=382||v>=382))for(let b=Math.floor(v)-1;b<=Math.floor(v)+1;b++)for(let S=Math.floor(_)-1;S<=Math.floor(_)+1;S++){let M=1.17-.72*((S+.5-_)**2+(b+.5-v)**2);M>0&&(i[S+384*b]=Math.max(i[S+384*b],Math.min(255,M*241)))}}return s.recordRuts=(g,y)=>{if(m!==g&&(l.fill(0),m=g),y.vehicleMode!=="truck"||y.position.x>320||y.overWater){l.fill(0);return}let _=Math.floor(y.position.x*4),v=Math.floor(y.position.z*4);(Math.abs(_-h-384/2)>58||Math.abs(v-u-384/2)>58)&&x(_-384/2,v-384/2);let b=!1;for(let S=0;S<g.length;S++)for(let M=0;M<2;M++){let E=g[S],C=E.wheels[M+2],w=2*S+M;if(E.vehicleMode!=="truck"||!C.grounded||C.inWater||Math.abs(E.speed)<.6){l[w]=0;continue}let I=C.contactPoint.x*4,D=C.contactPoint.z*4,L=I-o[w],z=D-c[w],U=Math.ceil(Math.hypot(L,z)*1.47);if(l[w]&&U<43)for(let X=1;X<=U;X++)p(o[w]+L*X/U,c[w]+z*X/U);else p(I,D);l[w]=1,o[w]=I,c[w]=D,b=f=!0}b&&d++%2===0&&(r.needsUpdate=!0)},{uRuts:{value:r},uRutsAt:{value:a}}}function Gi(s,t,e={}){let i=new re({roughness:.72,...e}),n={stucco:0,wood:1,roof:2,glass:3,concrete:4,enamel:5,windscreen:6}[t];return i.defines={SHORE_MATERIAL:n},i.onBeforeCompile=r=>{r.uniforms.uSalt={value:s.noise},r.vertexShader=`varying vec3 vShore;varying vec3 vShoreLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 q=vec4(position,1.);
      vShoreLocal=position;
      #ifdef USE_INSTANCING
        q=instanceMatrix*q;
        vShoreLocal*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
      #endif
      vShore=(modelMatrix*q).xyz;`),r.fragmentShader=`uniform sampler2D uSalt; varying vec3 vShore;varying vec3 vShoreLocal;
`+r.fragmentShader.replace("#include <map_fragment>",`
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
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        #if SHORE_MATERIAL!=3 && SHORE_MATERIAL!=6
          float fine=SHORE_MATERIAL==5 ? .009 : .079;
          normal=normalize(normal+vec3(grain.ba-.5,0.)*clarity*fine);
        #endif
      `).replace("#include <opaque_fragment>",`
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
      `)},i}function Jy(){let s=document.createElement("canvas");s.width=512,s.height=512;let t=s.getContext("2d"),e=["\u6D77 \u5CB8 \u5496 \u5561    /    CAF\xC9","\u706F \u5854 \u65C5 \u5E97    /    INN","\u5E06 \u8239 \u4FF1 \u4E50 \u90E8","\u6E14 \u4EBA \u9910 \u5385    /    FISH","\u6D6A \u82B1 \u6F5C \u5E97    /    DIVE","\u6D77 \u98CE \u5546 \u5E97    /    SHOP","\u6E38 \u8247 \u7801 \u5934    /    PIER","\u84DD \u6E7E \u6C11 \u5BBF    /    BAY"];t.fillStyle="#14232a",t.fillRect(0,0,512,512),t.textAlign="center",t.textBaseline="middle",t.font='600 30px "Microsoft YaHei",sans-serif',e.forEach((r,a)=>{t.fillStyle="#fbe4b7",t.fillText(r,256,a*64+33),t.fillStyle="#bc995c",t.fillRect(16,a*64+4,480,2),t.fillRect(16,a*64+58,480,2)});let i=new Ne(s);i.colorSpace=Ee,i.anisotropy=4;let n=new re({map:i,emissiveMap:i,emissive:16761466});return n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      float row=mod(floor(abs(instanceMatrix[3].x)+.5),8.);
      vMapUv.y=(vMapUv.y+row)/8.;
      vEmissiveMapUv=vMapUv;
    `)},n}function Ky(){let s=new jt;s.setAttribute("position",new Ot([-.5,0,-.5,.5,0,-.5,0,1,-.5,-.5,0,.5,.5,0,.5,0,1,.5],3)),s.setIndex([0,2,1,3,4,5,0,1,4,0,4,3,2,0,3,2,3,5,1,2,5,1,5,4]);let t=s.toNonIndexed();return t.computeVertexNormals(),t}function Ip(s){let t=Gi(s,"stucco"),e=Gi(s,"wood"),i=Gi(s,"roof"),n=Gi(s,"glass",{metalness:.46,roughness:.19}),r=Gi(s,"concrete"),a=Jy(),o=new re({metalness:.58,roughness:.36}),c=new re({roughness:.83,side:le}),l=new Ie({color:16768938,toneMapped:!1}),h=new Yt,u=Ky(),d=new Qi(.5,0),f=new ue(.5,.5,1,10),m=new ni(.5,1,10,1,!0),x=new hi,p=new Map,g=new Se,y=new Se,_=s.shops=[];function v(U,X,k,G,F,$,rt,et,pt=h,V=0,at=0,Mt=0){let Et=U.id+"/"+pt.id;p.has(Et)||p.set(Et,{mat:U,geo:pt,parts:[]}),y.position.set(k,G,F),y.scale.set($,rt,et),y.rotation.set(V,at,Mt,"YXZ"),y.updateMatrix(),p.get(Et).parts.push([y.matrix.clone().premultiply(g.matrix),X])}let b=[15984078,14728336,13292494,14131591,15526110],S=[2249307,3364213,8999991,3693648,11295810],M=[9783345,9585453,3690067,12280642,7558986],E=10053443,C=15656142,w=3754061,I=2374724,D=s.decks.slice(),L=[[.041,9],[-.173,7],[.287,8],[-.772,8],[.862,7],[1.395,6],[-1.553,6],[2.84,5]],z={};for(let[U,X]of L)for(let k=0;k<X;k++){let G=U+(k-(X-1)/2)*.0095,F=Math.cos(G),$=Math.sin(G),rt=2810;for(;rt>1610&&s.getHeight(rt*F,rt*$)<1.42;)rt-=2;if(rt<1612)continue;rt-=6+k*7%5;let et=rt*F,pt=rt*$,V=s.getHeight(et,pt);if(V<.55||V>5.4||s.track.queryField(et,pt,z).dist<87||s.obstacles.some(bt=>Math.hypot(et-bt.x,pt-bt.z)<bt.radius+14)||D.some(bt=>Math.abs((et-bt.x)*bt.cs+(pt-bt.z)*bt.sn)<bt.w+21&&Math.abs((pt-bt.z)*bt.cs-(et-bt.x)*bt.sn)<bt.d+13)||_.some(bt=>Math.hypot(et-bt.x,pt-bt.z)<19.25))continue;let at=_.length,Mt=b[at%5],Et=S[(at*7+2)%5],B=at%3===0?4.4:at%4===0?10.85:7.85,W=11.6+1.3*(k%3),ct=10.8+k%2*1.4,J=ct/2,lt=W/2,mt=V+.48,K=s.getHeight(et-5,pt)-s.getHeight(et+5,pt),ot=s.getHeight(et,pt-5)-s.getHeight(et,pt+5),it=Math.atan2(ot,K),gt=G+Qt.clamp(Math.sin(it-G),-.31,.31),dt=Math.cos(gt),St=Math.sin(gt);_.push({x:et,z:pt,base:mt,rot:gt,h:B}),s.shade(et+(J+3)*dt,pt+(J+3)*St,10,.45),g.position.set(et,mt,pt),g.rotation.y=-gt,g.updateMatrix();let It=at%4!==1;s.obstacles.push({x:et,z:pt,radius:Math.hypot(J,lt),halfX:J+.32,halfZ:lt+.24,yaw:-gt,maxY:mt+B+(It?2.44:.79),building:!0}),s.shade(et,pt,17,.78);for(let bt of[-1,1])s.shade(et+dt*6-St*5*bt,pt+St*6+dt*5*bt,9,.46),s.shade(et-3.6+dt*2-St*5*bt,pt+6.4+St*2+dt*5*bt,12,.36);let Dt=(bt,Lt,qt,ft,ye)=>{let Zt=et+bt*dt-Lt*St,te=pt+bt*St+Lt*dt;s.decks.push({x:Zt,z:te,w:qt/2,d:ft/2,cs:dt,sn:St,y:mt+ye})};v(r,9868170,2.2,-2.35,0,ct+6.7,4.45,W+2.35),Dt(2.2,0,ct+6.7,W+2.35,-.12),v(t,Mt,-.5,B/2-.12,0,ct-1,B+.25,W),v(e,12749917,J+2.4,-.042,0,5.92,.21,W+2.42),Dt(J+2.4,0,5.92,W+2.42,.06),v(n,I,J-.74,1.94,0,.62,3.48,W-.92);for(let bt of[-1,1])v(t,Mt,J-.28,1.88,bt*(lt-.3),1.56,3.96,.64),v(e,E,J-.36,1.39,bt*.91,.26,2.83,.15),v(o,w,J-.31,1.93,bt*lt*.61,.13,3.78,.087),v(l,16777215,J+.61,2.65,bt*(lt-.29),.18,.37,.21),v(o,w,J+.61,2.9,bt*(lt-.29),.27,.12,.31);v(e,Et,J-.04,3.86,0,1.33,.69,W+.25),v(a,16777215,J+.64,3.88,0,5.18,.627,1,x,0,Math.PI/2);for(let bt=0;bt<15;bt++){let Lt=(W-1.3)/15,qt=(bt-7)*Lt;v(c,bt%2?C:Et,J+.91,3.07,qt,2.91,.073,Lt+.01,h,0,0,-.29),v(c,bt%2?C:Et,J+2.29,2.55,qt,.077,.24,Lt+.01)}for(let bt=0;bt<Math.round((B-4)/3.5);bt++){let Lt=5.63+3.19*bt;v(t,Mt,J-.39,Lt+.36,0,1.19,3.52,W),v(t,C,J+.86,Lt-1.28,0,2.29,.22,W+.3),v(o,w,J+1.89,Lt-.32,0,.09,.074,W+.21);for(let qt=-3;qt<=3;qt++)v(o,w,J+1.91,Lt-.79,qt*(W-.58)/6,.076,1.02,.071),v(e,Et,J+1.91,Lt-.72,qt*(W-.58)/6,.075,.09,W/6);for(let qt of[-1,0,1]){let ft=qt*W*.285;v(n,I,J+.22,Lt,ft,.11,2.46,2.4);for(let ye of[-1,1])v(e,Et,J+.31,Lt,ft+ye*1.43,.16,2.51,.44);v(e,C,J+.29,Lt,ft,.085,2.5,.071);for(let ye of[-1,1])v(n,I,qt*ct*.302-.38,Lt,ye*lt,1.66,1.72,.095),v(t,C,qt*ct*.302-.38,Lt-.91,ye*lt,1.94,.16,.38)}}if(v(t,C,0,B+.11,0,ct+.73,.34,W+.83),It){v(t,Mt,0,B+.26,0,ct,2.05,W,u);let bt=Math.atan2(2.1,J);for(let Lt of[-1,1])v(i,M[at*3%5],Lt*J*.54,B+1.19,0,Math.hypot(J,2.1)+.89,.27,W+1.2,h,0,0,-Lt*bt);v(i,M[at*3%5],0,B+2.38,0,.51,.28,W+1.32),v(t,C,-1.94,B+2.05,W*.27,1.14,2.08,1.07),v(o,w,-1.94,B+3.12,W*.27,1.27,.16,1.22)}else{v(t,Mt,-1,B+1.02,1,4,1.78,5);for(let bt=0;bt<2;bt++)v(o,11775136,2,B+.55,-4+bt*1.66,1.8,.72,1)}for(let bt of[-1,1]){let Lt=J+3.64,qt=bt*W*.272;v(e,E,Lt,.49,qt,.195,.94,.195,f),v(o,w,Lt,.14,qt,.74,.11,.74,f),v(e,13410162,Lt,1,qt,1.54,.12,1.54,f),v(o,w,Lt,1.9,qt,.063,1.87,.063),v(c,bt===1?16376244:Et,Lt,2.53,qt,3.46,.68,3.46,m),v(o,w,Lt,2.86,qt,.12,.18,.12);for(let ft of[-1,1]){v(e,E,Lt,.59,qt+ft*1.23,.69,.12,.68);for(let ye of[-1,1])v(o,w,Lt+.276*ye,.31,qt+ft*1.23,.066,.56,.48);v(e,Et,Lt,.87,qt+ft*1.57,.69,.53,.09)}for(let ft=0;ft<4;ft++){let ye=J+5.4+.72*Math.sin(at*1.5+ft),Zt=s.getHeight(et+ye*dt-(ft+3)*St*bt,pt+ye*St+(ft+3)*dt*bt)-mt;v(r,7960175,ye,Zt+.28,(ft+3)*bt,1.61,1.2,1.74,d,ft,1.78*at,ft*.43)}}if(k%4===1){v(e,11435599,J+5.32+27.5*.5,-.34,0,27.5,.56,3.85),Dt(J+5.32+27.5*.5,0,27.5,3.85,-.06);for(let Lt=0;Lt<=6;Lt++)for(let qt of[-1,1]){let ft=J+5.35+Lt*4.55;v(e,6572600,ft,-2.39,1.86*qt,.33,6.42,.33),v(o,w,ft,.89,1.86*qt,.38,.18,.38),Lt%2===1&&v(l,16777215,ft,1.06,1.86*qt,.23,.21,.23)}}else for(let bt=0;bt<5;bt++)v(r,12363927,J+5.36+.6*bt,-1.04-.2*bt,0,.66,1.96,4.75);for(let bt of[-1,1]){let Lt=J+3.34,qt=bt*lt;v(t,12099978,Lt,.37,qt,1.14,.68,1.94);for(let ft=0;ft<4;ft++)v(c,ft%2?5006638:6845248,Lt+.17*Math.cos(ft),.89+.09*(ft%2),qt-.73+ft*.45,.77,.82,.76,d,.72,ft,.45);v(o,w,J+5.2,.68,bt*(lt+.24),.13,1.48,.13),v(l,16777215,J+5.2,1.46,bt*(lt+.24),.25,.39,.25),v(o,w,J+5.2,1.71,bt*(lt+.24),.34,.12,.34)}let se=et-lt*St*1.31,ve=pt+lt*dt*1.31,O=s.getHeight(se,ve);O>.2&&s.palms.push({x:se,y:O,z:ve,h:9+at%4,leanX:.083*dt,leanZ:.081*St,ry:2.9*at})}for(let{mat:U,geo:X,parts:k}of p.values()){let G=new Pe(X,U,k.length),F=new Bt;for(let rt=0;rt<k.length;rt++)G.setMatrixAt(rt,k[rt][0]),G.setColorAt(rt,F.setHex(k[rt][1]));G.name="Shorefront",G.userData.margin=18,G.castShadow=G.receiveShadow=U!==l&&U!==a,s.scene.add(G);let $=U===l?1050:U===a||U===o||U===c?575:1640;s.clusters.push(en(G,$,104))}}function za(s,t,e){let i=s*-.946+t*.324,n=Math.max(0,Math.cos(i*.0127-e*.186+.67*Math.sin(t*.008))),r=i*.126-e*1.131+.41*Math.sin(t*.026+e*.31);return n**6*(Math.sin(r)*.92-.18*Math.cos(2*r))}function Pp(s,t){let e=0,i=0;for(let{geometry:f}of s)e+=f.attributes.position.count,i+=f.index?.count??f.attributes.position.count;let n=new Float32Array(3*e),r=t?null:new Float32Array(3*e),a=t?null:new Float32Array(2*e),o=e>65535?new Uint32Array(i):new Uint16Array(i),c=new A,l=new ne,h=0,u=0;for(let{geometry:f,matrix:m}of s){let{position:x,normal:p,uv:g}=f.attributes;l.getNormalMatrix(m);for(let v=0;v<x.count;v++)c.fromBufferAttribute(x,v).applyMatrix4(m).toArray(n,(h+v)*3),p&&r&&c.fromBufferAttribute(p,v).applyNormalMatrix(l).toArray(r,(h+v)*3),g&&a&&(a[(h+v)*2]=g.getX(v),a[(h+v)*2+1]=g.getY(v));let y=!t&&m.determinant()<0,_=f.index?.count??x.count;for(let v=0;v<_;v++){let b=y?v%3===0?v+1:v%3===1?v-1:v:v;o[u++]=h+(f.index?f.index.getX(b):b)}h+=x.count}let d=new jt;return d.setAttribute("position",new Me(n,3)),r&&d.setAttribute("normal",new Me(r,3)),a&&d.setAttribute("uv",new Me(a,2)),d.setIndex(new Me(o,1)),d}function Cs(s,t=new Set,e=!1){let i=new Map,n=new oe;function r(c,l){if(t.has(c)||!c.visible||c.isSprite)return;c.updateMatrix();let h=new oe().multiplyMatrices(l,c.matrix);if((c.isMesh||c.isLineSegments)&&!Array.isArray(c.material)&&(!c.isInstancedMesh||e)){i.has(c.material)||i.set(c.material,[]);let u=i.get(c.material);if(c.isInstancedMesh)for(let d=0;d<c.count;d++)c.getMatrixAt(d,n),u.push({object:c,geometry:c.geometry,matrix:h.clone().multiply(n)});else u.push({object:c,geometry:c.geometry,matrix:h})}for(let u of c.children)r(u,h)}let a=new oe;for(let c of s.children)r(c,a);let o=[];for(let[c,l]of i){if(l.length<2&&!e)continue;let h=l[0].object.isLineSegments,u=Pp(l,h),d=h?new li(u,c):new Q(u,c);d.castShadow=l.some(f=>f.object.castShadow),d.receiveShadow=l.some(f=>f.object.receiveShadow);for(let{object:f}of l)f.removeFromParent();s.add(d),o.push(d)}return o}function Lp(s){let t=s.group,e=new Set([s.rearAxleMesh,s.rearDiffMesh,s.driveshaftMesh,...s.flameCones]),i=new Map;for(let a of s.wheelNodes){e.add(a.steerPivot),e.add(a.shockGroup),e.add(a.armMesh);for(let o of[...a.spinGroup.children,...a.shockGroup.children,a.armMesh])i.has(o.material)||i.set(o.material,[]),i.get(o.material).push(o)}Cs(t,e);let n=[];for(let[a,o]of i){let c=new Map;for(let l of o){let h=l.geometry.type+":"+JSON.stringify(l.geometry.parameters);c.has(h)||c.set(h,[]),c.get(h).push(l)}for(let l of c.values()){let h=l[0],u=new Pe(h.geometry,a,l.length);u.castShadow=h.castShadow,u.receiveShadow=h.receiveShadow,u.boundingSphere=new oi(new A,5),u.instanceMatrix.setUsage(si),t.add(u);for(let d of l)d.visible=!1;n.push({inst:u,group:l})}}s.flameMat.forceSinglePass=!0;let r=new oe;return()=>{for(let a of s.wheelNodes)a.steerPivot.updateMatrix(),a.spinGroup.updateMatrix(),a.shockGroup.updateMatrix();for(let{inst:a,group:o}of n){for(let c=0;c<o.length;c++){let l=o[c];l.updateMatrix(),r.copy(l.matrix);for(let h=l.parent;h!==t;h=h.parent)r.premultiply(h.matrix);a.setMatrixAt(c,r)}a.instanceMatrix.needsUpdate=!0}for(let a of s.flameCones)a.visible=s.flameMat.uniforms.uOpacity.value>.001}}function Dp(s,t,e){let i=t.skyCruisers.map(_=>_.group).concat(e.map(_=>_.chassis.children[0])),n=i[0],r=n.children.filter(_=>_.isSprite),a=n.children.filter(_=>_.isMesh&&!_.isInstancedMesh&&["BufferGeometry","CircleGeometry"].includes(_.geometry.type)),o=Pp(a.map(_=>(_.updateMatrix(),{geometry:_.geometry,matrix:_.matrix})),!1),c=new re({color:5464428,metalness:.58,roughness:.34,side:le}),l=new Pe(o,c,i.length);l.frustumCulled=!1,l.instanceMatrix.setUsage(si),s.add(l);let h=Cs(n,new Set,!0),u=[];for(let _ of i)_.clear();for(let _ of h){if(_.isLineSegments){for(let S of i)S.userData.outline=_.clone(),S.add(S.userData.outline);continue}let v=_.material;v.isShaderMaterial&&(v.vertexShader=v.vertexShader.replace("modelViewMatrix * vec4(position","modelViewMatrix * instanceMatrix * vec4(position").replace("normalMatrix * normal","normalMatrix * mat3(instanceMatrix) * normal"),v.forceSinglePass=!0);let b=new Pe(_.geometry,v,i.length);v.transparent&&v.isMeshPhysicalMaterial&&(b.castShadow=!0,b.layers.enable(2)),b.frustumCulled=!1,b.instanceMatrix.setUsage(si),s.add(b),u.push(b)}let d=r[0].material,f=new Pe(new hi(1,1),new Ie({map:d.map,transparent:!0,opacity:d.opacity,blending:di,depthWrite:!1}),i.length*r.length);f.frustumCulled=!1,s.add(f);for(let _ of e)_.flameMat.forceSinglePass=!0;let m=new Hi,x=new oi,p=new oe,g=new A,y=new A;return _=>{_.updateMatrixWorld(),m.setFromProjectionMatrix(p.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let v=0,b=0,S=0;for(let M of e)for(let E of M.flameCones)E.visible=M.flameMat.uniforms.uOpacity.value>.001;for(let M of i){if(!M.parent.visible)continue;M.updateWorldMatrix(!0,!1);let E=M.matrixWorld.getMaxScaleOnAxis();if(x.center.setFromMatrixPosition(M.matrixWorld),x.radius=58*E,!m.intersectsSphere(x))continue;let w=x.radius*_.projectionMatrix.elements[5]/Math.max(1,_.position.distanceTo(x.center))<(Ce?M.userData.coarse?.39:.32:M.userData.coarse?.158:.133);if(M.userData.coarse=w,M.userData.outline&&(M.userData.outline.visible=!w),w){l.setMatrixAt(S++,M.matrixWorld);continue}for(let I of u)I.setMatrixAt(v,M.matrixWorld);for(let I of r)g.copy(I.position).applyMatrix4(M.matrixWorld),y.copy(I.scale).multiplyScalar(E),f.setMatrixAt(b++,p.compose(g,_.quaternion,y));v++}for(let M of u)M.count=v,M.instanceMatrix.needsUpdate=!0;l.count=S,l.visible=S>0,l.instanceMatrix.needsUpdate=!0,f.count=b,f.instanceMatrix.needsUpdate=!0}}function Fp(s,t){let e=new Pe(t[0].geometry,t[0].material,t.length);e.instanceMatrix.setUsage(si);for(let n of t)n.removeFromParent();s.add(e);let i=!0;return()=>{for(let n=0;n<t.length;n++)t[n].updateMatrix(),e.setMatrixAt(n,t[n].matrix);e.instanceMatrix.needsUpdate=!0,i&&(e.computeBoundingSphere(),e.boundingSphere.radius+=6,i=!1)}}var yn=A,jy=2*Math.PI,{smoothstep:Np}=Qt;function zp(s){let t=new jt,e=[],i=[];for(let[a,o,c,l,h]of s){let u=e.length/3;if(e.push(a,l,-o,a,h,-c,a,h,c,a,l,o),!!u)for(let d=0;d<4;d++){let f=u+d,m=u+(d+1)%4;i.push(f-4,m-4,m,f-4,m,f)}}let n=e.length/3-4;i.push(0,2,1,0,3,2,n,n+1,n+2,n,n+2,n+3),t.setAttribute("position",new Ot(e,3)),t.setIndex(i);let r=t.toNonIndexed();return r.computeVertexNormals(),r}function Qy(s){let t=new ae,e=new re({color:1979458,roughness:.43,metalness:.23,side:le}),i=new Yt,n=new Ln(1,10,6),r=Gi(s,"enamel",{color:15791088,roughness:.295,metalness:.14,side:le}),a=Gi(s,"windscreen",{color:2309712,roughness:.134,metalness:.56,side:le,envMapIntensity:1.95}),o=Gi(s,"wood",{color:10975050,roughness:.68,side:le}),c=new re({color:11780806,roughness:.27,metalness:.8}),l=new Ie({color:16768938,toneMapped:!1}),h=(f,m,x,p,g=1,y=1,_=1,v=i)=>{let b=new Q(v,f);return b.position.set(m,x,p),b.scale.set(g,y,_),b.castShadow=b.receiveShadow=f!==l,t.add(b),b},u=(f,m)=>h(f,0,0,0,1,1,1,zp(m)),d=[[-10,2.04,2.36,1.18],[-8.1,2.42,2.79,1.47],[-3,2.67,2.93,1.54],[2,2.61,2.94,1.62],[5.45,2.23,2.69,1.82],[8.34,1.15,1.86,2.16],[10.2,.11,.76,2.47],[10.96,.013,.033,2.63]];u(e,d.map(([f,m,x,p])=>[f,m*.79,m,-1.42,.29+p*.12])),u(r,d.map(([f,m,x,p])=>[f,m,x,.27+p*.12,p])),u(c,d.map(([f,m,x,p])=>[f,x+.015,x+.03,p-.075,p-.013])),u(o,d.map(([f,m,x,p])=>[f,x,x,p,p+.075])),u(r,[[-6,2.32,2.24,1.47,2.91],[-3,2.45,2.39,1.48,2.96],[2.65,2.43,2.13,1.56,3.04],[5.86,1.66,1.48,1.86,2.38]]),u(a,[[-6.08,2.37,2.17,2.86,4.13],[-3.1,2.46,2.25,2.89,4.21],[2.93,2.28,1.98,2.91,4.23],[4.78,1.92,1.85,2.69,3.02]]),u(r,[[-7.63,2.42,2.32,4.05,4.28],[-1.37,2.55,2.41,4.13,4.5],[2.94,2.16,2.09,4.14,4.43]]),u(a,[[-3.4,1.79,1.62,4.46,5.24],[.57,1.85,1.55,4.42,5.29],[1.88,1.52,1.39,4.42,4.58]]),h(r,-1.97,5.28,0,5.14,.14,3.68),h(r,-10.5,.45,0,1.65,.27,4.29),h(o,-10.49,.62,0,1.73,.12,4.19),h(r,-8.28,1.84,0,.64,.61,3.83),h(r,6.72,2.16,0,2.32,.33,2.62).rotation.z=.11,h(r,-2.45,5.92,0,.28,1.4,.21).rotation.z=.31,h(a,-2.6,6.68,0,1.89,.13,.35),h(c,-2.68,7.2,0,.047,1.65,.047),h(l,-2.68,8.08,0,.12,.15,.12);for(let f of[-1,1]){h(c,-4.72,4.89,f*1.73,.064,.83,.069),h(c,-3.65,5.32,f*1.86,3.76,.071,.072),h(c,-3.65,5.1,f*1.86,3.76,.042,.042),h(c,-1.89,4.9,f*1.86,.065,.98,.062),h(c,-3.6,4.9,f*1.86,.065,.98,.062),h(c,-5.45,4.9,f*1.86,.065,.98,.062),h(r,-3.12,5.69,f*1.16,.38,.42,.38,n),h(r,-5.81,3.49,f*2.25,.24,1.36,.16).rotation.z=-.32;for(let m=0;m<4;m++)h(r,-4+m*1.87,3.55,f*(2.36-m*.031),.09,1.25,.14).rotation.z=.28,h(a,-4.28+m*2.18,1.04,f*2.775,1.78,.37,.17);h(l,-2.15,2.97,f*2.44,6.95,.046,.039),h(o,-7.22,2.24,f*2.31,2.36,.11,.51);for(let m=0;m<3;m++)h(c,-8.74+m*.85,2.27,f*2.26,.06,.92,.061);h(c,-8.03,2.71,f*2.26,1.92,.075,.075),h(r,-7.22,1.91,f*2.31,2.36,.58,.45),h(c,-6.53,3.18,f*2.15,.092,2.01,.098),h(c,-7.53,3.18,f*2.15,.092,2.01,.098),h(r,-4.13,4.64,f*1.86,2.32,.62,.21),h(c,-7.14,2.62,f*2.34,2.38,.069,.073),h(l,-6.96,4.025,f*1.87,1.21,.04,.07);for(let m=0;m<3;m++)h(c,-4.34+2.4*m,5.11,f*1.58,.062,.79,.09);for(let m=2;m<=6;m++){let[x,,p,g]=d[m],[y,,_,v]=d[m-1];h(c,x,g+.41,f*p,.047,.83,.047),h(c,(y+x)/2,(v+g)/2+.81,f*(p+_)/2,Math.hypot(x-y,g-v,p-_),.058,.058).rotation.set(0,-Math.atan2(f*(p-_),x-y),Math.atan2(g-v,x-y),"YXZ")}}h(e,-6.06,2.36,0,.13,1.34,3.28);for(let f of[-1.42,0,1.42])h(c,-6.22,2.92,f,.083,2.31,.076);h(e,-10.1,1.16,0,.15,.64,3.94);for(let f=0;f<4;f++)h(r,-10.06+f*.29,.75+.17*f,0,.36,.19,1.44);return Cs(t,new Set,!0)}function tM(s){let t=new ae,e=new Yt,i=new re({vertexColors:!0,roughness:.36,metalness:.29,side:le}),n=Gi(s,"windscreen",{color:2438985,roughness:.12,metalness:.64,side:le,envMapIntensity:1.9}),r=[];function a(p,g,y=0,_=0,v=0){let b=new Q(g,p===n?n:i);if(p!==n){let S=new Bt(p);for(let M=0;M<g.attributes.position.count;M++)r.push(S.r,S.g,S.b)}return b.position.set(y,_,v),b.castShadow=b.receiveShadow=!0,t.add(b),b}let o=15264232,c=1516851,l=4742512,h=10990008,u=2118768,d=[[-9.1,2.38,1.58],[-5,2.83,1.83],[1,2.92,2.01],[5.6,2.17,2.3],[9,.97,2.52],[11,.03,2.73]],f=(p,g)=>a(p,zp(g));f(c,d.map(([p,g,y])=>[p,.13*g,.89*g,-1.6,y-.91])),f(o,d.map(([p,g,y])=>[p,.89*g,g,y-.93,y])),f(u,d.map(([p,g,y])=>[p,.934*g,.996*g,y-.61,y-.16])),f(h,d.map(([p,g,y])=>[p,g,g*1.01,y-.13,y+.04])),f(o,d.map(([p,g,y])=>[p,g,.75*g,y+.04,y+.21])),f(n,[[-5.7,2.28,1.89,1.98,2.24],[-3.7,2.29,1.68,2.08,3.39],[.35,2.37,1.53,2.17,3.56],[3.9,1.57,1.4,2.35,2.44]]),f(l,[[-4.8,1.47,1.34,2.7,2.97],[-3.71,1.81,1.71,3.35,3.51],[.37,1.61,1.54,3.52,3.65],[1.4,1.36,1.21,3.14,3.23]]);function m(p,g,y,_,v,b,S,M=0){let E=a(p,e,g,y,_);return E.scale.set(v,b,S),E.rotation.z=M,E}for(let p of[-1,1]){m(c,-9.63,.8,p*.97,1.4,2.91,1.31,-.17),m(l,-9.82,2.23,p*.97,1.45,.69,1.25,-.14),m(h,-10.3,2.35,p*.97,.56,.19,1.33),m(o,-2.73,2.74,p*1.99,.25,1.69,.12,-.42).rotation.x=-p*.39,m(l,-6.65,2.04,p*.96,2.27,.41,1.71);for(let g=0;g<5;g++)m(c,-7.41+g*.36,2.26,p*.96,.14,.04,1.29);m(h,4.14,2.57,p*1.37,3.38,.09,.088,.083)}let x=Cs(t,new Set,!0);return x.find(p=>p.material===i).geometry.setAttribute("color",new Ot(r,3)),x}function Ba(s,t,e,i,n,r,a,o,c,l=1,h=[1,.81,1.13]){let u=Math.cos(i),d=Math.sin(i),f=new fn(Array.from({length:24},(p,g)=>{let y=jy*g/24,_=n*Math.cos(y),v=r*Math.sin(y);return new yn(t+u*_-d*v,0,e+d*_+u*v)}),!0);f.arcLengthDivisions=360;let m=f.getSpacedPoints(120);for(let p of m){if(s.getHeight(p.x,p.z)>-1.36)return!1;for(let g of s.decks){let y=p.x-g.x,_=p.z-g.z;if(Math.abs(y*g.cs+_*g.sn)<g.w+14&&Math.abs(_*g.cs-y*g.sn)<g.d+14)return!1}}let x={curve:f,length:f.getLength(),speed:o*l,points:m};s.cruises.push(x);for(let p=0;p<a;p++)s.yachts.push({path:x,phase:c+p/a,scale:h[p%h.length],position:new yn,heading:new yn});return!0}function Up(s,t,e,i){return i*(za(s,t,e)+.78*Math.sin((s*.894+t*.447)*.037-e*.62)+.34*Math.sin((t*.877-s*.48)*.063-e*.84)+.21*Math.sin((s*.33+t*.944)*.094-e*1.19)+.327*Math.sin((s*.736-t*.677)*.055-e*.731)+.178*Math.sin((s*.981+t*.194)*.123-e*1.095))}function Bp(s,t){s.cruises=[],s.yachts=[],Ba(s,2403,96,.02,105,39,3,12.4,.315,-1,[1.19,.83,1.02]),Ba(s,2510,-428,-.18,102,63,2,17,.1),Ba(s,2494,695,.4,68,184,3,19,.2,-1);for(let p of s.cities.slice(1)){let g=Math.cos(p.seaAngle),y=Math.sin(p.seaAngle),_=s.decks[s.cities.indexOf(p)*2];for(let v=272;v<=540&&!Ba(s,_.x+g*v,_.z+y*v,p.seaAngle,72,189,3,16,.19);v+=30);}let e=s.yachts.length;function i(p,g,y,_,v,b,S,M,E){let C=s.yachts.length;if(Ba(s,p,g,y,_,v,b,S,M,E,[.52,.46,.49]))for(let w=C;w<s.yachts.length;w++)s.yachts[w].fast=!0}i(2584,48,-.018,48,320,3,34,.265,1),i(2825,-215,.011,62,630,3,39,.41,-1);for(let p of s.cities.slice(1)){let g=p.seaAngle;i(p.x+Math.cos(g)*823,p.z+Math.sin(g)*823,g,70,252,2,32,.33,1)}s.sprinters=s.yachts.slice(e),s.underway=s.yachts.length;for(let p of t)s.cruises.some(g=>g.points.some(y=>Math.hypot(p.x-y.x,p.z-y.z)<37))||s.decks.some(g=>Math.abs((p.x-g.x)*g.cs+(p.z-g.z)*g.sn)<g.w+13&&Math.abs((p.z-g.z)*g.cs-(p.x-g.x)*g.sn)<g.d+13)||s.yachts.some(g=>!g.path&&Math.hypot(p.x-g.position.x,p.z-g.position.z)<32)||s.yachts.push({...p,position:new yn(p.x,0,p.z),heading:new yn(Math.cos(p.yaw),0,-Math.sin(p.yaw))});let n=s.yachts,r=new Se,a=(p,g)=>p.map(y=>{let _=new Pe(y.geometry,y.material,n.length);return _.name=g?"Offshore racing":"Harbour launches",_.fast=g,_.frustumCulled=!1,_.instanceMatrix.setUsage(si),_.castShadow=y.castShadow,_.receiveShadow=y.receiveShadow,_.layers.enable(2),s.scene.add(_),_}),o=[...a(Qy(s),!1),...a(tM(s),!0)],c=new yn,l=new yn,h=new yn,u=new yn,d=new oi(new yn,19),f=[],m=[],x=[];for(let p of n)p.pose=new oe,p.hit={x:0,z:0,halfX:9.6*p.scale,halfZ:2.73*p.scale,radius:10.4*p.scale,minY:-1,maxY:5,building:!0,boat:!0,keys:[]},p.roll=0;s.syncBoats=p=>{for(let g of n){let{path:y,position:_,heading:v,scale:b}=g,S=0;if(y){let z=g.phase+p*y.speed/y.length,U=2*Math.sign(y.speed)/y.length;y.curve.getPointAt(z-Math.floor(z),_),y.curve.getPointAt(z+U-Math.floor(z+U),c),y.curve.getPointAt(z-U-Math.floor(z-U),l),v.subVectors(c,l).normalize(),h.addVectors(c,l).addScaledVector(_,-2),S=(-h.x*v.z+h.z*v.x)*.25}let M=Np(-s.getHeight(_.x,_.z),.18,8),E=Up(_.x+7*v.x,_.z+7*v.z,p,M),C=Up(_.x-7*v.x,_.z-7*v.z,p,M),w=za(_.x,_.z,p),I=g.fast?Math.max(0,w+.31*Math.sin(p*4.1+g.phase*23)-.41)*M:0,D=Math.atan2(E-C,14)+(g.fast?.082+.084*I:y?.026:0);_.y=(E+C)*.5+.056*Math.sin(p*1.45+g.phase*9)+(g.fast?.165+I*.63:y?.097:0),g.splash=g.fast?Math.min(1.5,I*1.93):0,g.roll=.026*Math.sin(p*1.04+g.phase*18)-Math.atan(S*(g.fast?2.35:.94)),r.position.copy(_),r.rotation.set(g.roll,-Math.atan2(v.z,v.x),D,"YXZ"),r.scale.setScalar(b),r.updateMatrix(),g.pose.copy(r.matrix),g.turn=S;let L=g.hit;L.x=_.x,L.z=_.z,L.maxY=_.y+5.31*b,L.cs=v.x,L.sn=-v.z,s.field?.moveBoat(L)}},s.collectYachts=(p,g)=>{f.length=m.length=x.length=0,u.copy(g);for(let v of n){let b=v.position.distanceToSquared(u);v.dist=b,v.path&&b<610*610&&x.push(v),d.center.copy(v.position),d.radius=14*v.scale,b<1780**2&&p.intersectsSphere(d)&&(v.fast?m:f).push(v)}for(let v of o){let b=v.fast?m:f;if(v.count=b.length,v.visible=v.count>0,!!v.count){for(let S=0;S<v.count;S++)v.setMatrixAt(S,b[S].pose);v.instanceMatrix.needsUpdate=!0}}x.sort((v,b)=>v.dist-b.dist);let y=s.water.material.uniforms,_=y.uBoats.value=Math.min(Ce?3:5,x.length);for(let v=0;v<_;v++){let b=x[v],S=b.position,M=b.heading;y.uLaunch.value[v].set(S.x,S.z,M.x,M.z),y.uBend.value[v].set(b.turn,b.scale,Math.abs(b.path.speed),1-Np(Math.sqrt(b.dist),350,610))}},s.syncBoats(0)}function Au(s,t){s.onBeforeCompile=e=>{e.uniforms.clockCity=t.clock,e.uniforms.uCityNoise={value:t.noise},e.vertexShader=`varying vec3 vBlock,vWindow;
`+e.vertexShader.replace("#include <uv_vertex>",`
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
    `),e.fragmentShader=`uniform sampler2D uCityNoise; uniform float clockCity; varying vec3 vBlock,vWindow;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}}function Mr(s,t,e,i,n=0){let r=[],a=[],o=[];function c(u,d){let f=n+2*Math.PI*d/e;return[u[1]*Math.cos(f)+(u[3]||0),u[0]+(u[4]||0)*Math.sin(f),u[2]*Math.sin(f)]}for(let u=0;u<e;u++)for(let d=1;d<i.length;d++){let f=c(i[d-1],u),m=c(i[d-1],u+1),x=c(i[d],u),p=c(i[d],u+1),g=r.length/3;r.push(...f,...m,...x,...p);let y=Math.max(1,Math.round(Math.hypot(f[0]-m[0],f[2]-m[2])/1.95))/12;a.push(0,f[1]/110,y,m[1]/110,0,x[1]/110,y,p[1]/110),o.push(g,g+2,g+1,g+1,g+2,g+3)}let l=i.at(-1);for(let u=0;u<e;u++){let d=r.length/3;r.push(l[3]||0,l[0],0,...c(l,u+1),...c(l,u)),a.push(0,0,0,0,0,0),o.push(d,d+1,d+2)}let h=new jt;h.setAttribute("position",new Ot(r,3)),h.setAttribute("uv",new Ot(a,2)),h.setIndex(o),h.computeVertexNormals(),s.add(new Q(h,t))}var kp=new Yt(1,1,1);function Ui(s,t,e,i,n,r,a,o){let c=new Q(kp,t);return c.position.set(e,i,n),c.scale.set(r,a,o),s.add(c),c}function Op(s,t,e,i,n,r,a){if(Ui(s,r,0,1,0,46,9,46),Ui(s,n,0,6,0,47,.9,47),t===0){let o=[[-6,22,23],[e*.34,21,22,1],[e*.66,16,19,4],[e*.84,12,15,7],[e*.966,6.5,11,10,17]];Mr(s,i,20,o);for(let c of[1,2,3,4]){let[l,h,u,d,f]=o[c];Mr(s,n,20,[[l-1.7,h+.85,u+.85,d,f],[l+.05,h+.85,u+.85,d,f]]),Mr(s,c===4?a:r,20,[[l+.11,h+.77,u+.77,d,f],[l+.65,h+.77,u+.77,d,f]])}for(let c=0;c<20;c+=2){let l=c*Math.PI/10,h;for(let u of o){let d=new A((u[1]+.5)*Math.cos(l)+(u[3]||0),u[0]+(u[4]||0)*Math.sin(l),(u[2]+.5)*Math.sin(l));if(h){let f=h.clone().lerp(d,.5);Ui(s,n,f.x,f.y,f.z,.64,d.distanceTo(h)+.14,.91).quaternion.setFromUnitVectors(new A(0,1,0),d.clone().sub(h).normalize())}h=d}}Ui(s,n,10,e*.995,0,.73,54,.73),Ui(s,a,10,e*.995+27,0,1.1,1.4,1.1)}else if(t===1){for(let o of[-1,1]){let c=new ae;c.position.z=o*14,s.add(c);let l=o===1?e:e*.83;Mr(c,i,8,[[-5,19,10],[l*.61,16,10,-1],[l,13,8,-4]],Math.PI/8);for(let h of[.27,.61,.98])Ui(c,n,-2,h*l,0,34,1.5,19);Ui(c,r,-4,l+.6,0,25,1.3,15),Ui(c,a,-4,l+1.4,0,25,.36,15)}for(let o of[.26,.73]){Ui(s,r,-1,e*o,0,14,8,19);for(let c of[-4,4])Ui(s,n,-1,e*o+c,0,15,.66,19);Ui(s,a,6.05,e*o,0,.2,.56,18)}}else{for(let o=0;o<6;o++){let c=o*e/6,l=21-o*1.9,h=23-o*2.1;Mr(s,i,12,[[c,l,h,-o*1.4],[c+e/6,l,h,-o*1.4]],Math.PI/12),Mr(s,n,12,[[c+e/6-1.8,l+1,h+1,-o*1.4],[c+e/6+.25,l+1,h+1,-o*1.4]],Math.PI/12)}Ui(s,r,-7,e+1.2,0,14,2.3,14),Ui(s,a,-7,e+2.45,0,14,.34,14)}}function Hp(s,t,e,i,n){let r=new re({color:13155756,metalness:.48,roughness:.42}),a=new re({color:2376788,metalness:.51,roughness:.23});a.onBeforeCompile=m=>{m.vertexShader=`varying vec2 vShop;
`+m.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vShop=vec2(uv.x*12.,uv.y);
    `),m.fragmentShader=`varying vec2 vShop;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
      float frame=smoothstep(.018,.061,abs(fract(vShop.x)-.5));
      float shade=.14+.24*(1.-smoothstep(.12,.28,vShop.y));
      float shelf=smoothstep(.64,.69,vShop.y)*(1.-smoothstep(.71,.74,vShop.y));
      float inside=step(.21,fract(floor(vShop.x)*.32))*(.49+.15*sin(vShop.x*3.));
      outgoingLight+=vec3(.054,.11,.137)*frame*(1.-uLight.x);
      outgoingLight+=vec3(.71,.432,.19)*(shade+inside+shelf*.41)*frame*(.027+.56*uLight.x);
      #include <opaque_fragment>
    `)};let o=new re({color:7688507,roughness:.52,metalness:.52}),c=new Map,l=new Se,h,u,d;function f(m,x,p,g,y,_,v,b=0){l.position.set(h.x+x*u+g*d,h.y+p,h.z+g*u-x*d),l.rotation.set(0,h.yaw+b,0),l.scale.set(y,_,v),l.updateMatrix(),c.has(m)||c.set(m,[]),c.get(m).push(l.matrix.clone())}for(let m=0;m<t.length;m++){h=t[m],u=Math.cos(h.yaw),d=Math.sin(h.yaw);let{w:x,d:p,h:g,style:y,arc:_}=h,v=h.cap||0,b=13.85;for(let w of[-1,1])f(i,b,2.81,w*10,.15,6.33,.15),f(i,b+.6,5.97,w*10,1.43,.17,.22),f(n,b+1.04,5.815,w*10,.77,.14,.37),f(e,b,.2,w*6,1.87,.53,3.98),f(o,b,.54,w*6,1.64,.27,3.78);let S=y===0?o:y===1?i:r;f(a,0,2.05,0,x+.95,4.55,p+.95),f(e,0,.12,0,x+1.55,.38,p+1.55),f(S,0,4.49,0,x+1.43,.39,p+1.43),f(r,0,4.91,0,x+1.8,.46,p+1.8);for(let w of[-1,1]){for(let I=-2;I<=2;I++)f(e,w*(x*.5+.52),2.2,I*p*.245,.48,4.42,.54),f(e,I*x*.245,2.2,w*(p*.5+.52),.54,4.42,.48);f(S,w*(x*.5+1.18),3.6,0,1.95,.32,6),f(n,w*(x*.5+1.86),3.44,0,.18,.12,5.9);for(let I of[-1,1])f(r,w*(x*.5+.54),1.8,I*1.29,.25,3.5,.22);if(!_)if(y===0||y===3)for(let I=-1;I<=1;I++)f(S,w*(x*.5+.23),g*.5+2,I*p*.44,.49,g-4,.78),f(S,I*x*.44,g*.5+2,w*(p*.5+.23),.78,g-4,.49);else for(let I=11;I<g-2;I+=y===1?7.1:14.2)w===1&&f(S,0,I,0,x+1,.49,p+1)}let M=v?x*.66:x,E=v?p*.66:p,C=g+v;if((!_||v)&&f(r,0,C+.15,0,M+.48,.53,E+.48),v){f(S,0,g+.59,0,M+1,1.3,E+1);for(let w of[-1,1])f(S,0,C+1.17,w*E*.45,M,.98,.22)}for(let w=0;w<2;w++){let I=(w-.5)*M*.36;f(e,I,C+1.08,0,M*.27,1.62,E*.36),f(i,I,C+1.98,0,M*.24,.23,E*.32);for(let D of[-.09,0,.09])f(r,I,C+2.11,E*D,M*.23,.09,.13)}}for(let[m,x]of c){let p=new Pe(kp,m,x.length);x.forEach((g,y)=>p.setMatrixAt(y,g)),p.userData.margin=m===r||m===o||m===i?62:9,p.userData.fineCover=!0,p.name="Street and roof details",s.scene.add(p),s.clusters.push(en(p,720,105))}}var Vp=new Yt(1,1,1),Gp=new ue(1,1,1,16),Ml=new re({color:5338501,metalness:.49,roughness:.14,transparent:!0,opacity:.64});function xe(s,t,e,i,n,r,a,o,c=Vp){let l=new Q(c,t);return l.position.set(e,i,n),l.scale.set(r,a,o),s.add(l),l}function Wp(s,t,e,i,n){let r=new Set;t.forEach((a,o)=>{let{w:c,h:l,d:h}=a,u=a.arc?Gp:Vp,d=a.arc?.5:1,f=new ae;if(f.position.set(a.x,a.y,a.z),f.rotation.y=a.yaw,s.scene.add(f),xe(f,i,0,l,0,(c+.75)*d,.88,(h+.75)*d,u),o%7!==0||r.has(a))return;let m=t.find(g=>!r.has(g)&&Math.abs(g.z-a.z)<5&&g.x-a.x>30&&g.x-a.x<47);if(!m)return;r.add(a),r.add(m);let x=Math.min(l,m.h)*.58+a.y,p=m.x-a.x;xe(s.scene,Ml,a.x+p/2,x,a.z,p,4.6,5),s.obstacles.push({x:a.x+p/2,z:a.z,radius:p*.5,halfX:p*.5,halfZ:2.8,minY:x-2.75,maxY:x+2.75,building:!0});for(let g=-2;g<=2;g++)xe(s.scene,i,a.x+p/2+2*g,x,a.z,.19,4.6,5.16);for(let g of[-2.4,2.4])xe(s.scene,i,a.x+p/2,x+g,a.z,p,.52,5.5)})}function Xp(s,t,e,i,n,r){let a=new ae,o=t.seaAngle;a.position.set(t.x+Math.cos(o)*e,0,t.z+Math.sin(o)*e),a.rotation.y=-o,s.scene.add(a);let c=new Qi(1,0);xe(a,i,-58,-.6,0,94,8.12,249);let l=new A(80,0,0).applyQuaternion(a.quaternion).add(a.position);s.decks.push({x:l.x,z:l.z,cs:Math.cos(o),sn:Math.sin(o),w:105,d:11,y:3.8});let h=new A(-58,0,0).applyQuaternion(a.quaternion).add(a.position);s.decks.push({x:h.x,z:h.z,cs:Math.cos(o),sn:Math.sin(o),w:47,d:124.5,y:3.46});for(let u of[-1,1]){let d=u*78,f=new A(-53,0,d).applyQuaternion(a.quaternion).add(a.position);if(!s.obstacles.some(m=>Math.hypot(f.x-m.x,f.z-m.z)<m.radius+34)){s.obstacles.push({x:f.x,z:f.z,yaw:-o,halfX:11,halfZ:29,radius:29,maxY:17,building:!0}),xe(a,n,-53,4.3,d,24,1.7,63),xe(a,Ml,-53,9.4,d,20,8.7,58),xe(a,i,-54,9,d,14,8.1,53),xe(a,r,-43.2,12.4,d,.2,.29,58);for(let m=-6;m<=6;m++){let x=d+m*4.66;for(let g of[-64,-42])xe(a,i,g,9,x,.57,10.1,.52);let p=xe(a,i,-52,14.51+1.37*Math.sin(m*.88),x,28,.63,4.95);p.rotation.x=-.22*Math.cos(m*.88),p.rotation.z=.051}}for(let m=0;m<5;m++){let p=u*(21+20*m);xe(a,i,-29,3.96,p,6,.94,12),xe(a,n,-29,4.5,p,5.42,.22,11.42)}}for(let u=-1;u<=1;u+=2){for(let d=0;d<7;d++){let f=u*(18+16*d);xe(a,n,-17,6.72,f,.23,6.54,.23),xe(a,n,-16,10,f,2.21,.23,.36),xe(a,r,-15.27,9.77,f,.86,.26,.48),xe(a,n,-12.1,4.13,f,.22,1.49,.22)}for(let d=0;d<17;d++){let f=-17+d*11.6;xe(a,n,f,4.35,10.42*u,.27,1.26,.27),xe(a,r,f,5.07,10.42*u,.33,.17,.33)}xe(a,n,76,4.96,10.42*u,191,.116,.116)}for(let u of[-1,1]){for(let d=0;d<4;d++)xe(a,i,-24+d*3,-.52-d*.55,u*66,25,8,116);xe(a,Ml,-11.8,4.1,u*67,.18,1.45,115),xe(a,n,-11.8,4.88,u*67,.22,.13,115);for(let d=0;d<27;d++)xe(a,i,Math.cos(d*2.2)*2,.14,u*(13+d*4.15),3.1,1.65,2.87,c).rotation.set(.74*Math.sin(d),d*1.89,u*.34);xe(a,Ml,76,4.46,u*10.42,191,1.13,.13);for(let d=0;d<5;d++){let f=26+d*31;xe(a,n,f,.4,u*20,3.6,1.5,22),xe(a,n,f,2,u*31,.38,2.75,.38),xe(a,r,f,3.5,u*31,.68,.4,.68)}}}function qp(s,t,e){xe(t,e,0,33.6,0,4.7,1,4.7,Gp);let i=new re({color:10106665,roughness:.46,metalness:.16});for(let a of[7.4,20.8,29.7]){let o=4.88-a*.0647;xe(t,i,0,a,0,1,1,1,new ue(o-.115,o+.115,3.6,24))}for(let a of[5,12,17,23,28])for(let o=0;o<4;o++){let c=o*Math.PI/2,l=4.81-a*.0647;xe(t,e,Math.cos(c)*l,a,Math.sin(c)*l,.27,1.8,.94).rotation.y=-c}for(let a=0;a<16;a++){let o=a*Math.PI*.125;xe(t,e,Math.cos(o)*4.42,34.62,Math.sin(o)*4.42,.116,1.35,.116),a%2===0&&xe(t,e,Math.cos(o)*3.17,36.28,Math.sin(o)*3.17,.22,4.9,.22)}for(let a of[34.7,35.23])xe(t,e,0,a,0,1,1,1,new Ke(4.42,.082,5,24)).rotation.x=1.571;xe(t,e,0,42.94,0,.092,4.6,.092);let n=new ni(7,116,12,1,!0).translate(0,-58,0).rotateZ(Math.PI/2),r=new Q(n,new we({transparent:!0,blending:di,depthWrite:!1,vertexShader:`varying float power;
      void main(){power=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float power;
      void main(){gl_FragColor=vec4(1.,.82,.56,.16*power*power);}`}));r.position.y=36.2,t.add(r),s.rotors.push(r)}function Yp(s){let t=new re({color:5392706,metalness:.62,roughness:.38}),e=new Ie({color:16769980}),i=new xs(new A(0,0,0),new A(0,10,0),new A(-3.8,10,0)),n=new _s(i,8,.112,5,!1);for(let r=0;r<s.track.samples.length;r+=6){let a=s.track.samples[r];if(a.x<380)continue;let o=r%12===0?1:-1,c=a.x+a.rx*o*35.4,l=a.z+a.rz*o*35.4,h=s.getHeight(c,l);if(h<1)continue;let u=new ae;u.position.set(c,h-.6,l),u.rotation.y=Math.atan2(-a.rz*o,a.rx*o),u.add(new Q(n,t)),xe(u,e,-3.82,9.94,0,1.55,.16,.46),s.scene.add(u)}}function Zp(s){let t=[];for(let n=0;n<s.track.samples.length;n+=6){let r=s.track.samples[n];if(r.x<380)continue;let a=n%12===0?1:-1,o=r.x+r.rx*a*35.4,c=r.z+r.rz*a*35.4,l=s.getHeight(o,c);l>=1&&t.push(o-r.rx*a*3.8,l+9.36,c-r.rz*a*3.8)}for(let n of s.cities){let r=Math.cos(n.seaAngle),a=Math.sin(n.seaAngle);for(let o=n.radius*.5;o<1100;o+=25)if(!(s.getHeight(n.x+r*o,n.z+a*o)>=.3)){for(let c=0;c<17;c++)for(let l of[-1,1]){let h=o-17+c*11.6;t.push(n.x+r*h-a*l*10.42,5.07,n.z+a*h+r*l*10.42)}t.push(n.x+r*(o+178.5),39.7,n.z+a*(o+178.5));break}}let e=new jt;e.setAttribute("position",new Ot(t,3));let i=new gs(e,new we({transparent:!0,depthWrite:!1,blending:di,vertexShader:`
      varying float vFade;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(4600./max(1.,-p.z),3.,60.);
        vFade=1.-smoothstep(380.,2250.,-p.z);
      }`,fragmentShader:`
      varying float vFade;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,.69,.38,vFade*(.98*exp(-r*r*390.)+.38*exp(-r*8.)));
      }`}));return i.renderOrder=2,i}function _r(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function nn(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function $p(){let t=nn(256),e=nn(256),i=t.getContext("2d"),n=e.getContext("2d"),r=_r(48029),a=0;for(;a<256;){let l=3+Math.floor(r()*7),h=167+Math.round(r()*25);i.fillStyle="rgb("+h+","+(h-27)+","+(h-52)+")",i.fillRect(0,a,256,l),i.fillStyle="rgba(39, 31, 21, 0.14)",i.fillRect(0,a,256,1+Math.floor(r()*2));let u=127+Math.floor(r()*30);n.fillStyle=`rgb(${u},${u},${u})`,n.fillRect(0,a,256,l),n.fillStyle="rgb(96,96,96)",n.fillRect(0,a,256,2);for(let d=0;d<256;d+=7+Math.floor(r()*12))i.fillStyle="rgba(42,30,23,.18)",i.fillRect(d,a,1,l),n.fillStyle="rgb(82,82,82)",n.fillRect(d,a,1,l);a+=l}for(let l=0;l<2600;l++){let h=r()*256,u=r()*256,d=1+r()*3.5;i.fillStyle=r()>.5?"rgba(211, 196, 182, 0.16)":"rgba(19, 23, 30, 0.16)",i.fillRect(h,u,d*2,d);let f=r()>.5?215:48;n.fillStyle=`rgba(${f},${f},${f},0.35)`,n.fillRect(h,u,d*2,d)}let o=new Ne(t);o.wrapS=o.wrapT=Ze,o.repeat.set(2,2),o.colorSpace=Ee;let c=new Ne(e);return c.wrapS=c.wrapT=Ze,c.repeat.set(2,2),{map:o,bumpMap:c}}function Jp(){let t=nn(256),e=nn(256),i=t.getContext("2d"),n=e.getContext("2d");i.fillStyle="#4B3E33",i.fillRect(0,0,256,256),n.fillStyle="#1E1E1E",n.fillRect(0,0,256,256);let r=18,a=256/r;for(let l=0;l<r;l++){let h=l*a;i.fillStyle=ti.OBSIDIAN,n.fillStyle="#F0F0F0",i.fillRect(4,h+2,52,a-4),i.fillRect(200,h+2,52,a-4),n.fillRect(4,h+2,52,a-4),n.fillRect(200,h+2,52,a-4);let u=l%2*16;i.fillRect(68+u,h+2,48,a-4),i.fillRect(140-u,h+2,48,a-4),n.fillRect(68+u,h+2,48,a-4),n.fillRect(140-u,h+2,48,a-4),i.fillStyle="rgba(201, 163, 129, 0.34)",i.fillRect(0,h,256,2)}let o=new Ne(t);o.wrapS=o.wrapT=Ze,o.repeat.set(1,3),o.colorSpace=Ee;let c=new Ne(e);return c.wrapS=c.wrapT=Ze,c.repeat.set(1,3),{map:o,bumpMap:c}}function Kp(){let t=nn(128),e=t.getContext("2d"),i=_r(48063);e.fillStyle="#B0B0B0",e.fillRect(0,0,128,128);for(let r=0;r<420;r++){let a=i()*128,o=125+Math.floor(i()*90);e.fillStyle=`rgba(${o},${o},${o},0.28)`,e.fillRect(0,a,128,1)}for(let r=0;r<360;r++){let a=90+Math.floor(i()*130);e.fillStyle=`rgba(${a},${a},${a},0.18)`,e.fillRect(i()*128,i()*128,2,2)}let n=new Ne(t);return n.wrapS=n.wrapT=Ze,n.repeat.set(2,2),n}function jp(s,t){let n=nn(256,96),r=n.getContext("2d");r.fillStyle=ti.OBSIDIAN,r.fillRect(0,0,256,96),r.fillStyle=t,r.fillRect(0,0,256,10),r.fillRect(0,86,256,10),r.strokeStyle=ti.HIGHLIGHT,r.lineWidth=3,r.strokeRect(4,4,248,88),r.fillStyle=ti.HIGHLIGHT,r.font="900 54px Bahnschrift, Impact, Arial Narrow, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(`#${s}`,256*.5,96*.53);let a=new Ne(n);return a.colorSpace=Ee,a}function Qp(){let s=t=>{let n=nn(256,512),r=nn(256,512),a=nn(256,512),o=nn(256,512),c=o.getContext("2d");c.fillStyle=t==="glass"?"#ff9941":"#ffd50c",c.fillRect(0,0,256,512);let l=n.getContext("2d"),h=r.getContext("2d"),u=a.getContext("2d"),d=_r(t==="glass"?48701:48709);l.fillStyle=t==="glass"?"#14212B":"#BEB1A1",l.fillRect(0,0,256,512),h.fillStyle="#909090",h.fillRect(0,0,256,512),u.fillStyle="#000000",u.fillRect(0,0,256,512);let f=32,m=12,x=512/f,p=256/m;for(let b=0;b<f;b++){let S=b*x,M=b===10||b===22;if(l.fillStyle=t==="glass"?"#273842":"#B3A89C",l.fillRect(0,S,256,M?x*.65:x*.28),h.fillStyle="#EAEAEA",h.fillRect(0,S,256,M?x*.65:x*.28),!M)for(let E=0;E<m;E++){let C=E*p,w=t==="glass"?1.5:2.5,I=C+w,D=S+x*.3,L=p-w*2,z=x*.64,U=d();if(t==="glass"){let X=Math.floor(38+U*32),k=Math.floor(54+U*38),G=Math.floor(68+U*42);l.fillStyle=`rgb(${X},${k},${G})`}else{let X=Math.floor(26+U*24);l.fillStyle=`rgb(${X},${X+8},${X+16})`}l.fillRect(I,D,L,z),l.fillStyle="rgba(4,14,22,.51)",l.fillRect(I,D,L,1.5),l.fillRect(I,D,1.3,z),U>.69&&(l.fillStyle="rgba(185,176,143,.3)",l.fillRect(I,D+1.5,L,z*(U-.54))),l.fillStyle="rgba(196,208,212,.38)",l.fillRect(I+1,D+z-1,L-1,.75),c.fillStyle="rgb(255,"+Math.round(23+U*28)+","+Math.round(132+U*65)+")",c.fillRect(I,D,L,z),h.fillStyle="#383838",h.fillRect(I,D,L,z),d()<.132&&(u.fillStyle=d()>.35?"#E8C6A0":"#A4BED9",u.globalAlpha=.22+d()*.76,u.fillRect(I+1,D+1,L-2,z-2),u.fillStyle="#000000",u.globalAlpha=.61,u.fillRect(I+L*.63,D,.9,z),u.fillRect(I,D+z*.7,L,z*.24))}}l.fillStyle=t==="glass"?"#566470":"#BFA892";for(let b=0;b<m;b+=3)l.fillRect(b*p,0,2.2,512),h.fillStyle="#FFFFFF",h.fillRect(b*p,0,2.2,512),c.fillStyle="#ff956d",c.fillRect(b*p,0,2.2,512);let g=new Ne(n);g.wrapS=g.wrapT=Ze,g.colorSpace=Ee,g.anisotropy=4;let y=new Ne(r);y.wrapS=y.wrapT=Ze;let _=new Ne(a);_.wrapS=_.wrapT=Ze,_.colorSpace=Ee;let v=new Ne(o);return v.wrapS=v.wrapT=Ze,v.anisotropy=2,{map:g,bumpMap:y,emissiveMap:_,roughnessMap:v,metalnessMap:v}};return{glass:s("glass"),limestone:s("limestone")}}function tm(){let t=_r(80480),e=new Uint8Array(256*256*4);function i(c){let l=Float32Array.from({length:c*c},t);return(h,u)=>{let d=h*c/256,f=u*c/256,m=d|0,x=f|0,p=(m+1)%c,g=(x+1)%c,y=(d-m)**2*(3-2*(d-m)),_=(f-x)**2*(3-2*(f-x));return(1-_)*((1-y)*l[x*c+m]+y*l[x*c+p])+_*((1-y)*l[g*c+m]+y*l[g*c+p])}}let n=[4,8,16,32,64,128].map(i),r=i(32),a=i(40);for(let c=0,l=0;c<256;c++)for(let h=0;h<256;h++,l+=4){let u=0;for(let d=0;d<n.length;d++)u+=n[d](h,c)*[.36,.26,.16,.11,.07,.04][d];e[l]=Math.round(u*255),e[l+1]=t()*256,e[l+2]=255*r(h,c),e[l+3]=255*a(h,c)}let o=new ci(e,256,256);return o.wrapS=o.wrapT=Ze,o.generateMipmaps=!0,o.minFilter=Ri,o.magFilter=Fe,o.needsUpdate=!0,o}function em(s){let t=nn(256),e=t.getContext("2d"),i=_r(5737+s.length*91);function n(a,o,c,l,h,u){let d=c-a,f=l-o,m=Math.hypot(d,f)||1,x=f*h/m,p=-d*h/m,g=(a+c)*.5,y=(o+l)*.5;e.fillStyle="rgb("+u+","+u+","+Math.floor(u*.9)+")",e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(g+x,y+p,c,l),e.quadraticCurveTo(g-x,y-p,a,o),e.fill()}if(s==="palm"){n(128,256,128,0,6,185);for(let a=0;a<46;a++)for(let o of[-1,1]){let c=242-a*5.1,l=112*Math.sin(Math.PI*(c+10)/278)**.72*(.78+i()*.26),h=Math.max(0,c-14-i()*37);n(128,c,128+o*l,h,3.7+i()*3.3,112+i()*134),n(128,c,128+o*l*.68,h+6,1.16,137+i()*105)}}else if(s==="grass")for(let a=0;a<92;a++){let o=40+i()*176;n(o,256,o+(o-128)*i()*.45,12+i()*159+Math.abs(o-128)*.45,3+i()*7,90+i()*160)}else if(s==="pine"){n(128,255,128,4,8,100);for(let a=0;a<23;a++)for(let o of[-1,1]){let c=7+a*9.6,l=(12+a*4.9)*(.71+i()*.29),h=13+20*i();n(128,c,128+l*o,c+h,4,102);for(let u=0;u<26;u++){let d=i(),f=128+l*o*d,m=c+d*h;n(f,m,f+o*(4+13*i()),m-21+32*i(),3+i()*6,100+i()*148)}}}else for(let a=0;a<80;a++){let o=i()*Math.PI*2,c=Math.sqrt(i())*98,l=128+Math.sin(o)*c,h=128+Math.cos(o)*c*.91;n(128,212,l,h,5,95);for(let u=0;u<28;u++){let d=l+i()*29-14,f=h+i()*29-14;n(d,f,d+i()*32-16,f-6-i()*17,6+i()*10,108+i()*116+(110-h)*.23)}}let r=new Ne(t);return r.colorSpace=Ee,r}function im(){let t=_r(17048),e=new Uint8Array(256*256*4),i=new Float32Array(256),n=new Float32Array(256),r=new Float32Array(256*256),a=new Float32Array(256*256),o=new Float32Array(256*256),c=new Float32Array(256*256);for(let u=0;u<256;u++)i[u]=Math.cos(2*Math.PI*u/256),n[u]=Math.sin(2*Math.PI*u/256);for(let u=0;u<44;u++){let d=(t()-.5)*1.77+.32,f=3*Math.pow(22,u/44),m=~~(t()*256),x=Math.round(Math.cos(d)*f),p=Math.round(Math.sin(d)*f),g=x/f,y=p/f,_=1/(1+.035*f);for(let v=0,b=0;v<256;v++)for(let S=0;S<256;S++,b++){let M=x*S+p*v+m&255,E=i[M]*_*(1+.48*n[M]);r[b]+=g*E,a[b]+=y*E,o[b]+=n[M]*_,c[b]+=n[M]*(1-_)}}let l=u=>Math.min(255,Math.max(0,128+u));for(let u=0,d=0;u<256*256;u++,d+=4)e[d]=l(r[u]*18),e[d+1]=l(a[u]*24),e[d+2]=l(o[u]*18),e[d+3]=l(c[u]*27);let h=new ci(e,256,256);return h.anisotropy=2,h.wrapS=h.wrapT=Ze,h.generateMipmaps=!0,h.minFilter=Ri,h.magFilter=Fe,h.needsUpdate=!0,h}var Wi=new A(.345,.18,-.92).normalize();function Cu(s){let i=new Uint16Array(131072),n=new Bt,r=new Bt(4355987),a=new Bt(16758647),o=new Bt(1524564),c=new Bt(13214593),l=new Bt(1,.83,.61),h=new Bt,u=x=>n.add(h.copy(l).multiplyScalar(x));for(let x=0,p=0;x<128;x++){let g=((x+.5)/128-.5)*Math.PI,y=Math.sin(g),_=Math.cos(g);for(let v=0;v<256;v++,p+=4){let b=((v+.5)/256-.5)*Math.PI*2,S=Math.cos(b)*_,M=Math.sin(b)*_,E=Math.max(0,Wi.x*S+Wi.y*y+Wi.z*M);if(y>=0){let C=Math.max(0,Math.sin(15*S+7*y)*Math.cos(21*M-8*y)+.28*Math.sin(47*y+15*M));n.copy(a).lerp(r,1-Math.exp(-4.5*y)).multiplyScalar(1.75),u(.38*C+.9*E**12+11*E**480+52*E**2600)}else n.copy(o).lerp(c,.5-.42*Math.sin(3*b+.9*Math.cos(7*b))).multiplyScalar(.35+.8*_),u(.36*Math.exp(26*y)+.16*Math.max(0,Math.sin(b*23))*_**18);i[p]=bs.toHalfFloat(n.r),i[p+1]=bs.toHalfFloat(n.g),i[p+2]=bs.toHalfFloat(n.b),i[p+3]=15360}}let d=new ci(i,256,128,Ni,Fi);d.mapping=Ts,d.needsUpdate=!0;let f=new xr(s),m=f.fromEquirectangular(d);return d.dispose(),f.dispose(),m.texture}function nm(s){let t=new Set;s.traverse(e=>{if(e.material)for(let i of Array.isArray(e.material)?e.material:[e.material]){if(t.has(i)||i.isShaderMaterial||!i.fog)continue;t.add(i);let n=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-island-air-v1",i.onBeforeCompile=function(a,o){n.call(this,a,o),Object.assign(a.uniforms,Vi,{uAirLight:{value:Wi}}),a.vertexShader=`varying vec3 vAirRay;
`+a.vertexShader.replace("#include <fog_vertex>",`
          #include <fog_vertex>
          vAirRay = mvPosition.xyz * mat3(viewMatrix);
        `),a.fragmentShader=zn+`uniform vec3 uAirLight; varying vec3 vAirRay;
`+a.fragmentShader.replace("#include <fog_fragment>",`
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
        `)}}})}function sm(s,t){let e=new we({side:ui,depthWrite:!1,fog:!1,uniforms:{...Vi,uTime:t,uNoise:{value:s},uSun:{value:Wi}},vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir=position;
        vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=p.xyww;
      }
    `,fragmentShader:zn+`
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
    `}),i=new Q(new Ln(7400,32,16),e);return i.renderOrder=90,i.frustumCulled=!1,i}function rm(s){let t=[],e=[],i=[];function n(a,o,c,l,h,u,d=0,f=1){let m=Math.cos(a),x=Math.sin(a);for(let p=0;p<=f;p++){let g=p/f,y=d+c*g,_=t.length/3;for(let v of[-1,1]){let b=v*o*.5;t.push(y*m-x*b,l+h*g-u*g*g,y*x+m*b),e.push((v+1)*.5,g)}p&&i.push(_-2,_-1,_,_,_-1,_+1)}}if(s==="palm")for(let a=0;a<14;a++){let o=a%5*.25,c=4.93-2.36*o+.43*Math.sin(a*3.71),l=2.96+4.6*o+.5*Math.sin(a*1.7);n(a*2.39996,1.71+.59*(1-o),c,-.22+o*.41,l,6.85-2.38*o+.41*Math.cos(a*4.53),0,4)}else if(s==="pine"){for(let a=0;a<3;a++)n(a*2.094,12,1.25,3.2,22-a*.65,0,-1.25);for(let a=0;a<3;a++)n(a*2.094+.53,8.6,3.1,9,7,0,-3.1)}else if(s==="broad"){for(let a=0;a<4;a++)n(a*1.57,13.9,4.5,5,12-a*.6,0,-4);n(.2,12,12,13,4,4,-6,2)}else n(0,1.7,.35,0,1.16,0),n(1.57,2,-.24,0,.98,0);let r=new jt;return r.setAttribute("position",new Ot(t,3)),r.setAttribute("uv",new Ot(e,2)),r.setIndex(i),r.computeVertexNormals(),r}function am(s,t){let e=new ur({map:em(s),alphaTest:s==="grass"?.29:.34,side:le});return e.onBeforeCompile=i=>{i.uniforms.uTime=t,i.uniforms.uSun={value:Wi},i.vertexShader=`uniform float uTime; uniform vec3 uSun; varying vec2 vLeaf;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      float phase=dot(root.xz,vec2(.035,-.058))+uTime*1.57;
      float wind=.65*sin(phase)+.35*sin(phase*1.78+position.z*.65);
      float weight=uv.y*uv.y;
      transformed.xz+=wind*weight*vec2(.051,.034)*clamp(length(position)*.44,1.,6.);
      float back=pow(max(dot(normalize(root-cameraPosition),uSun),0.),3.);
      vLeaf=vec2(.58+.49*uv.y,back);
    `),i.fragmentShader=`varying vec2 vLeaf;
`+i.fragmentShader.replace("#include <map_fragment>",`
        vec4 sprig=texture2D(map,vMapUv);
        diffuseColor.rgb*=sprig.rgb/max(.46,sprig.a);
        diffuseColor.a*=sprig.a;
      `).replace("#include <normal_fragment_maps>",`
        normal=normalize(normal*.63 + mat3(viewMatrix)*vec3(0.,.72,0.));
      `).replace("#include <opaque_fragment>",`
        outgoingLight=(outgoingLight+diffuseColor.rgb*(vec3(.29,.32,.22)+vLeaf.y*vec3(1.25,.82,.22))*(1.-.91*uLight.x))*vLeaf.x;
        #include <opaque_fragment>
      `)},e}function om(s,t,e,i,n,r){let a=[],o=[...e],c=[],l=new Se,h=new Bt;function u(p,g,y,_){if(!p.length)return;let v=new Pe(g,y,p.length);p.forEach((S,M)=>{l.rotation.set(0,0,0),l.scale.setScalar(1),h.set(16777215),_(S,M),l.updateMatrix(),v.setMatrixAt(M,l.matrix),v.setColorAt(M,h)}),s.scene.add(v);let b=g.attributes.position.count===8||!y.isMeshLambertMaterial;v.userData.margin=b?7:50,v.userData.fineCover=b,s.clusters.push(en(v,b?440:1/0,b?120:225))}for(let[p,g]of[["pine",i],["broad",n],["palm",t]]){let y=p==="palm",_=p==="pine",v=new Bt(y?4414770:_?2506547:4149293),b=new Bt(y?10460758:_?7571556:9672528);u(g,rm(p),am(p,s.clock),S=>{let M=y?S.h/13:S.s,E=y?S.h:(_?17:12)*M,C=y?S.leanX*E:0,w=y?S.leanZ*E:0;if(a.push({x:S.x,y:S.y,z:S.z,dx:C,dz:w,h:E,r:(y?.33:.59)*M}),h.copy(v).lerp(b,S.hueShift??r()),l.position.set(S.x+C,S.y+(y?E-.15:-.6),S.z+w),l.rotation.y=S.ry,l.scale.set(M*(.94+.26*r()),y?M:M*(.81+.35*r()),M),s.shade(S.x,S.z,6.6*M,.52),s.shade(S.x-E*.37,S.z+E,9*M,.24),!_||r()<.5)for(let I=0;I<3;I++){let D=S.x+(r()-.5)*12,L=S.z+(r()-.5)*12;s.getCityMask(D,L)>.25&&(Math.abs(D-36*Math.round((D-18)/36)-18)<3.8||Math.abs(L-36*Math.round((L-18)/36)-18)<3.8)||o.push({x:D,z:L,y:s.getHeight(D,L),s:1+r()*2.1,rot:r()*6.28})}})}for(let p=0;p<s.track.samples.length;p++){let g=s.track.samples[p];for(let y of[-1,1]){let _=g.x<0?1:3;for(let v=0;v<_;v++){let b=(36.9+r()*9)*y,S=r()*14,M=g.x+g.rx*b+g.tx*S,E=g.z+g.rz*b+g.tz*S,C=s.getHeight(M,E);C<1.15||o.push({x:M,y:C,z:E,s:.64+r()*1.21,rot:r()*6.28,dry:g.x<0})}}}let d=new ue(.51,1,1,5,1,!0).translate(0,.5,0),f=new A(0,1,0),m=new A;u(a,d,new ur({color:6506293}),p=>{l.position.set(p.x,p.y-1.15,p.z),m.set(p.dx,p.h+1.15,p.dz),l.scale.set(p.r,m.length(),p.r),l.quaternion.setFromUnitVectors(f,m.normalize()),h.multiplyScalar(.7+.48*r())});let x=o.filter(p=>!s.shops.some(g=>Math.abs(p.x-g.x)<14&&Math.abs(p.z-g.z)<12));u(x,rm("grass"),am("grass",s.clock),p=>{l.position.set(p.x,p.y-.22,p.z),l.rotation.y=p.rot,l.scale.setScalar(p.s),h.set(p.dry?13148507:p.y<1.6?10855250:8884810).multiplyScalar(.69+.54*r())});for(let p of e)for(let g=0;g<4;g++){let y=p.x+r()*6-3,_=p.z+r()*6-3;c.push({x:y,z:_,y:s.getHeight(y,_)})}u(c,new Pn(1,0),new re({roughness:.56}),p=>{l.position.set(p.x,p.y-.025,p.z);let g=.13+r()*.49;l.scale.set(1.46*g,g*.65,g),l.rotation.y=r()*6.28,h.set(11639682).multiplyScalar(.41+r()*.65)})}var cm=`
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
`,lm=`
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
`;var ka=15,_l=class{constructor(){this.path=Array.from({length:ka},()=>new _e),this.uniforms={uTrack:{value:this.path},uCount:{value:0},uPulse:{value:new A(0,0,9)}}}reset(){this.uniforms.uCount.value=0,this.uniforms.uPulse.value.z=9}update(t,e){let i=this.uniforms,n=this.path,r=t.position;i.uPulse.value.z+=e;let a=i.uCount.value;for(let u=0;u<a;u++)n[u].z+=e;let o=Math.hypot(t.velocity.x,t.velocity.z),c=Qt.smoothstep(o,1,22)*(.59+.41*Math.min(1,o/86))*(1-Qt.smoothstep(r.y,2.5,7.8));if(!a&&(!t.overWater||c<.001))return;a||(n[0].set(r.x,r.z,0,0),n[1].copy(n[0]),a=2);let l=Math.hypot(n[1].x-r.x,n[1].y-r.z);if(n[1].z>.116||l>6.2){a=Math.min(ka,a+1);for(let u=a-1;u>0;u--)n[u].copy(n[u-1])}n[0].set(r.x,r.z,0,t.overWater?c:0);let h=!1;for(let u=0;u<a;u++)n[u].w>.001&&(h=!0);i.uCount.value=h?a:0}},Iu=`
  uniform vec4 uTrack[${ka}];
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
    for(int i=1;i<${ka};i++){
      if(i>=uCount)break;
      vec4 b=uTrack[i];
      vec2 q=p-a.xy, axis=b.xy-a.xy;
      float t=clamp(dot(q,axis)/max(.00001,dot(axis,axis)),0.,1.);
      vec2 d=q-axis*t;
      float r2=dot(d,d);
      if(r2<best){
        best=r2;
        vec2 s=mix(a.zw,b.zw,t);
        float fade=1.-smoothstep(.52,1.,(float(i-1)+t)/${ka-1}.);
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
`,hm=`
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
`;var ts=5650,pi=336,sn=1024;function um(s,t){let e=new hi(ts,ts,pi,pi).rotateX(-Math.PI/2),i=e.attributes.position,n=i.count,r=new Float32Array(n*4),a=new Float32Array(n*2),o=new Float32Array(n*3),c=new Float32Array(n*2),l={},h={},u=S=>Math.abs(S)>ts*.499?Math.sign(S)*13600:S+Math.sign(S)*Math.pow(Math.max(0,Math.abs(S)-2630)/180,2)*1e3;for(let S=0;S<n;S++){let M=i.getX(S),E=i.getZ(S),C=s.getHeight(M,E);i.setY(S,C),s.getOasisInfo(M,E,h),s.track.queryField(M,E,l),r.set([t(M,E),s.getCityMask(M,E),h.weight,h.islet],4*S),a[2*S]=l.dist<110?l.offset:150*Math.sign(l.offset||1),a[2*S+1]=s.track.roadLengthAt(M,E),o[S*3]=u(M),o[S*3+2]=u(E),c[S*2]=-C,c[S*2+1]=h.weight}s.sandBed=(S,M)=>{let E=(S/ts+.5)*pi,C=(M/ts+.5)*pi,w=Math.floor(E),I=Math.floor(C),D=E-w,L=C-I,z=I*(pi+1)+w,U=i.getY(z),X=i.getY(z+1),k=i.getY(z+pi+1);return D+L<=1?U*(1-D-L)+X*D+k*L:i.getY(z+pi+2)*(D+L-1)+X*(1-L)+k*(1-D)},e.computeVertexNormals();let d=e.index.array,f=new Uint32Array(d.length),m=new Uint32Array(d.length),x=s.waterOffsets=new Int32Array(n).fill(-1),p=0,g=0;s.landTiles=[],s.waterTiles=[];let y=Ce?12:6,_=pi/y;for(let S=0;S<y;S++)for(let M=0;M<y;M++){let E=M*_,C=S*_,w=(k,G,F,$)=>new Ti(new A(k-2,-60,G-2),new A(F+2,110,$+2)),I=i.getX(E),D=i.getZ(C*(pi+1)),L=i.getX(E+_),z=i.getZ((C+_)*(pi+1)),U=p,X=g;for(let k=C;k<C+_;k++)for(let G=(k*pi+E)*6;G<(k*pi+E+_)*6;G+=3){let F=d[G],$=d[G+1],rt=d[G+2],et=i.getY(F),pt=i.getY($),V=i.getY(rt);Math.max(et,pt,V)>-8&&(f[p++]=F,f[p++]=$,f[p++]=rt),G%6===0&&Math.max(et,pt,V,i.getY(F+pi+2))<0&&(x[F]=g),Math.min(et,pt,V)<.08&&(m[g++]=F,m[g++]=$,m[g++]=rt)}s.landTiles.push({start:U,length:p-U,box:w(I,D,L,z)}),s.waterTiles.push({start:X,length:g-X,box:w(u(I),u(D),u(L),u(z))})}e.setIndex(new Me(f.slice(0,p),1)),e.deleteAttribute("uv"),e.setAttribute("aRegion",new Me(r,4));let v=new Float32Array(n);for(let S=0;S<n;S++)v[S]=Math.abs(a[2*S]);e.setAttribute("aDistance",new Me(v,1)),e.setAttribute("aRoute",new Me(a,2));let b=new jt;return b.setAttribute("position",new Me(o,3)),b.setAttribute("aBasin",new Me(c,2)),b.setIndex(new Me(m.slice(0,g),1)),{land:e,water:b}}function dm(s,t){let e=new Uint8Array(sn*sn).fill(255);s.shade=(c,l,h,u=.45)=>{let d=(c/ts+.5)*sn,f=(l/ts+.5)*sn,m=Math.max(1.2,h*sn/ts);for(let x=Math.max(0,Math.floor(f-m));x<=Math.min(sn-1,f+m);x++)for(let p=Math.max(0,Math.floor(d-m));p<=Math.min(sn-1,d+m);p++){let g=Math.max(0,1-((p+.5-d)**2+(x+.5-f)**2)/(m*m));e[x*sn+p]=Math.max(57,e[x*sn+p]*(1-u*g*g))}};let i=new ci(e,sn,sn,gn);i.magFilter=Fe,i.minFilter=Ri,i.generateMipmaps=!0,i.needsUpdate=!0,s.contacts=Array.from({length:6},()=>new _e),s.axes=Array.from({length:6},()=>new A),s.lift=new Float32Array(6).fill(999);let n=Cp(s),r=Rp(),a=new re({roughness:.9,metalness:0});Ce&&(a.defines.HANDHELD=1),a.onBeforeCompile=c=>{Object.assign(c.uniforms,{...n,uSandLight:{value:Wi},uDunes:{value:r},uEclipse:{value:s.skyShade},uNoise:{value:s.noise},uContact:{value:i},uCar:{value:s.contacts},uLift:{value:s.lift},uTime:s.clock}),c.vertexShader=`
      attribute vec4 aRegion;
      attribute vec2 aRoute;
      attribute float aDistance;
      varying vec4 vRegion;
      varying vec3 vRoute, vGround;
    `+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vGround=position; vRegion=aRegion; vRoute=vec3(aRoute,aDistance);
    `),c.fragmentShader=`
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
    `+c.fragmentShader.replace("#include <map_fragment>",`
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
    `).replace("#include <roughnessmap_fragment>",`
      float roughnessFactor=mix(.88+.055*meadow,.16+.116*smoothstep(0.,2.2,h),wet);
      roughnessFactor=mix(roughnessFactor,.69,city*(1.-wet));
      roughnessFactor=mix(roughnessFactor,mix(.91,.71,asphalt)+grain*.065,track);
    `).replace("#include <normal_fragment_maps>",`
      normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*detail);
    `)};let o=new Q(t,a);return o.receiveShadow=!0,o}function fm(s,t){s.wake=new _l,s.motion={value:new ut},s.squadWake={value:0},s.subject={value:s.contacts[0]};let e=new we({transparent:!0,depthWrite:!1,defines:Ce?{HANDHELD:1}:{},uniforms:{...Vi,...s.wake.uniforms,uEclipse:{value:s.skyShade},uBoats:{value:0},uLaunch:{value:Array.from({length:5},()=>new _e)},uBend:{value:Array.from({length:5},()=>new _e)},uNoise:{value:s.noise},uSpectrum:{value:im()},uTime:s.clock,uSun:{value:Wi},uPlayer:s.subject,uSquad:s.squadWake,uUnit:{value:s.contacts},uMotion:s.motion},vertexShader:Iu+`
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
    `,fragmentShader:zn+`
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform vec3 uSun;
      ${Iu}
      ${cm}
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
        ${hm}
        ${lm}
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
    `}),i=new Q(t,e);return i.renderOrder=-1,eM(s,i,s.waterOffsets),i}function eM(s,t,e){let i=t.geometry,n=i.attributes.position,r=i.attributes.aBasin,a=pi+1,o=Ce?14:32,c=5,l=c*c*(o+1)*(o+1),h=new Me(new Float32Array(l*3),3),u=new Me(new Float32Array(l*2),2),d=new Me(new Uint16Array(c*c*o*o*6),1),f=new jt;f.setAttribute("position",h),f.setAttribute("aBasin",u),f.setIndex(d);let m=new Q(f,t.material);m.frustumCulled=!1,m.visible=!1,m.renderOrder=t.renderOrder,s.scene.add(m);let x=[],p=new Set,g=-1;function y(v){let b=0,S=pi;for(;S-b>1;){let M=b+S>>1;n.getX(M)<v?b=M:S=M}return b}function _(v,b){let S=e[v],M=i.index;M.setXYZ(S,v,b?v:v+a,b?v:v+1),M.setXYZ(S+3,b?v:v+a,b?v:v+a+1,b?v:v+1),M.addUpdateRange(S,6)}s.refineSea=v=>{let b=v.y>85?-1:y(v.x)+a*y(v.z);if(b===g)return;g=b,x.length&&(i.index.needsUpdate=!0);for(let E of x)_(E,!1);if(x.length=0,p.clear(),m.visible=!1,b<0)return;for(let E=-2;E<=2;E++)for(let C=-2;C<=2;C++){let w=b+C+E*a;w<a||w>=a*(pi-1)||w%a<1||w%a>=pi-1||e[w]<0||Math.min(r.getX(w),r.getX(w+1),r.getX(w+a),r.getX(w+a+1))>1.5&&r.getY(w)<.18&&p.add(w)}if(!p.size)return;let S=0,M=0;for(let E of p){x.push(E),_(E,!0);let C=!p.has(E-1),w=!p.has(E+1),I=!p.has(E-a),D=!p.has(E+a),L=n.getX(E),z=n.getZ(E),U=n.getX(E+1)-L,X=n.getZ(E+a)-z;for(let k=0;k<=o;k++)for(let G=0;G<=o;G++,S++){let F=G/o,$=k/o;(I&&k===0||D&&k===o)&&(F=Math.round(F)),(C&&G===0||w&&G===o)&&($=Math.round($)),h.setXYZ(S,L+U*F,0,z+X*$);let rt=r.getX(E)*(1-F)+r.getX(E+1)*F,et=r.getX(E+a)*(1-F)+r.getX(E+a+1)*F;u.setXY(S,rt*(1-$)+et*$,0),k&&G&&(d.setXYZ(M,S-o-2,S-1,S-o-1),d.setXYZ(M+3,S-1,S,S-o-1),M+=6)}}f.setDrawRange(0,M),i.index.needsUpdate=h.needsUpdate=u.needsUpdate=d.needsUpdate=!0,m.visible=!0}}var Sl=null;function pm(s,t,e=!0){let i=document.createElement("canvas");i.width=i.height=s,t(i.getContext("2d"),s);let n=new Ne(i);return e&&(n.colorSpace=Ee),n}function bl(){if(Sl)return Sl;let s=(B,W,ct)=>new A(B,W,ct),t=7,e=()=>(t=t*16807%2147483647)/2147483647,i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d"),r=B=>`rgb(${B|0},${B|0},${B|0})`;function a(B,W,ct,J,lt){if(lt&&(lt>4||e()<.78)){let mt=.3+e()*.4;ct>J?(a(B,W,ct*mt,J,lt-1),a(B+ct*mt,W,ct*(1-mt),J,lt-1)):(a(B,W,ct,J*mt,lt-1),a(B,W+J*mt,ct,J*(1-mt),lt-1));return}n.fillStyle=r(138+e()*36),n.fillRect(B,W,ct,J),n.strokeStyle="#2A2A2A",n.lineWidth=1.2,n.strokeRect(B,W,ct,J)}a(0,0,512,512,8);for(let B=0;B<440;B++){let W=e()*512,ct=e()*512,J=3+e()*26;n.fillStyle=r(85+e()*34),n.fillRect(W,ct,J,1),n.fillStyle=r(202),n.fillRect(W,ct+1,J,.7),n.fillStyle=r(75),n.fillRect(W+2,ct+3,1.5,1.5)}let o=new Ne(i);o.wrapS=o.wrapT=Ze;let c=(B,W={})=>new Xe({color:B,metalness:.68,roughness:.11,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.75,bumpMap:o,bumpScale:.04,flatShading:!0,...W}),l=c(2042678,{transparent:!0,opacity:.81,depthWrite:!0});l.roughnessMap=o,l.roughness=.485,l.clearcoat=.33,l.clearcoatRoughness=.17,l.bumpScale=.065,l.envMapIntensity=1.36,o.anisotropy=4,l.onBeforeCompile=B=>{B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
      float facet=texture2D(roughnessMap,vRoughnessMapUv).r;
      float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      vec3 mirror=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      vec3 finish=mix(vec3(.016,.028,.034),vec3(.113,.167,.228),smoothstep(-.34,.59,mirror.y));
      float grazing=pow(max(0.,dot(mirror,uAirLight)),84.);
      vec3 sunTint=mix(vec3(.98,.65,.37),vec3(.92,.96,1.),uLight.y);
      sunTint=mix(sunTint,vec3(.19,.38,.74),uLight.x);
      outgoingLight*=.73+.41*facet;
      outgoingLight+=sunTint*grazing*(.12+.51*facet)*(.44+rim);
      outgoingLight+=finish*(.19+.54*rim)*(.57+facet)*(1.-.83*uLight.x);
      #include <opaque_fragment>
    `)};let h=c(1251874,{roughness:.34,clearcoat:.22,opacity:.94}),u=c(4872292,{side:le,roughness:.32,clearcoat:.28}),d=new ji({color:11062244,transparent:!0,opacity:.235}),f=B=>new Ie({color:B,toneMapped:!1,side:le}),m=f(15923455),x=f(9414333),p=f(16768944),g=new ae;function y(B,W,ct=0,J=0,lt=0){let mt=new Q(B,W);return mt.position.set(ct,J,lt),g.add(mt),mt}function _(B,W,ct){let J=[],lt=[],mt=W.map(it=>B.map(([gt,dt])=>s(gt*it[0]+(it[3]||0),it[2],dt*it[1]))),K=(it,gt,dt)=>{let St=gt.clone().sub(it).cross(dt.clone().sub(it)).normalize(),It=Math.abs(St.y)>.45;[it,gt,dt].forEach(Dt=>{J.push(Dt.x,Dt.y,Dt.z),lt.push((It?Dt.x:Dt.x+Dt.z)/34,(It?Dt.z:Dt.y*1.5)/34)})};for(let it=0;it<mt.length-1;it++)mt[it].forEach((gt,dt)=>{let St=(dt+1)%B.length,It=mt[it][St],Dt=mt[it+1][St],se=mt[it+1][dt];K(gt,Dt,It),K(gt,se,Dt)});[0,mt.length-1].forEach(it=>{let gt=mt[it],dt=gt.reduce((St,It)=>St.add(It),s(0,0,0)).divideScalar(gt.length);gt.forEach((St,It)=>{let Dt=gt[(It+1)%gt.length];it?K(dt,Dt,St):K(dt,St,Dt)})});let ot=new jt;return ot.setAttribute("position",new Ot(J,3)),ot.setAttribute("uv",new Ot(lt,2)),ot.computeVertexNormals(),y(ot,ct),g.add(new li(new bi(ot,20),d)),mt}let v=[[-56,0],[-34,8],[-6,19],[5,23],[19,17],[47,0]],b=v.concat(v.slice(1,-1).reverse().map(([B,W])=>[B,-W])),S=-4.6,M=17,E=_(b,[[.6,.6,5],[.78,.76,3.6],[1,1,1.1],[.965,.95,.85],[.965,.95,-.55],[1,1,-.8],[1,1,-1.5],[.78,.85,S]],l),C=[[-1,0],[-.6,1],[.7,1],[1,0],[.7,-1],[-.6,-1]],w=[[4,5,21,.8,8.5],[7,5.8,14,.9,6.2],[10,6.7,9,1.2,4.4],[12,7.9,4.5,1.1,3],[12.5,9,2.6,.7,4.6],[-15,5,9,.6,3.6],[-12,5.6,4,.7,2],[28,5,4,.6,3]].map(([B,W,ct,J,lt])=>_(C,[[ct*.86,lt*.8,W+J,B],[ct,lt,W,B]],l));_(C,[[8,5,S,0],[5,2,S-2.4,0]],h);let I=new Yt(1,1,1),D=new ue(.5,.5,1,10),L=new Se,z=new Map;function U(B,W,ct,J,lt=I){let mt=lt.uuid+B.uuid;z.has(mt)||z.set(mt,[lt,B,[]]),z.get(mt)[2].push([W,ct,J])}function X(B,W,ct,J,lt){let mt=(ct+1)%B[W].length,K=B[W][ct],ot=B[W][mt],it=B[W+1][mt],gt=B[W+1][ct],dt=K.clone().lerp(ot,J),St=gt.clone().lerp(it,J),It=ot.clone().sub(K).normalize(),Dt=St.clone().sub(dt).cross(It).normalize();return[dt.lerp(St,lt),new We().setFromRotationMatrix(new oe().makeBasis(It,Dt,It.clone().cross(Dt))),Dt]}function k(B,W,ct,J){B[W].forEach((lt,mt)=>{let K=lt.distanceTo(B[W][(mt+1)%B[W].length]);for(let ot=.8;ot<K-.8;){if(e()<J){let it=e()<.55?m:e()<.8?x:p;for(let gt=2+e()*9|0;gt>0&&ot<K-.8;gt--,ot+=.42){let[dt,St,It]=X(B,W,mt,ot/K,ct);U(it,dt.addScaledVector(It,.04),St,s(.22,.06,.1))}}ot+=.7+e()*2.2}})}k(E,3,.28,.78),k(E,3,.72,.58),k(E,1,.86,.38),k(E,5,.5,.42),k(E,6,.3,.22),w.forEach(B=>k(B,0,.5,.55));for(let B=0;B<32;B++){let[W,ct,J]=X(E,3,e()*b.length|0,.1+e()*.8,.5);U(m,W.addScaledVector(J,.05),ct,s(.9+e()*1.6,.06,.16))}for(let B=0;B<200;B++){let[W,ct]=X(E,[0,1,1,6,6][e()*5|0],e()*b.length|0,.1+e()*.8,.12+e()*.76);U(h,W,ct,s(.35+e()*1.6,.06+e()*.12,.22+e()*.7))}function G(B,W){let ct=!1;for(let J=0,lt=b.length-1;J<b.length;lt=J++){let[mt,K]=b[J],[ot,it]=b[lt];K>W!=it>W&&B<(ot-mt)*(W-K)/(it-K)+mt&&(ct=!ct)}return ct}let F=new We;for(let B=-42;B<=36;B+=6){let W=0;for(;G(B/.62,(W+1)/.62);)W++;U(x,s(B,-1.6,0),F,s(.16,.12,W*2)),[-W,W].forEach(ct=>U(x,s(B,.2,ct),F,s(.16,3.6,.16)))}U(m,s(-4,-1.4,0),F,s(70,.16,.34));for(let B=0;B<320;B++){let W=-44+e()*80,ct=(e()-.5)*26;G(W/.62,ct/.62)&&U(e()<.6?x:e()<.6?m:p,s(W,-3+e()*5,ct),F,s(.28+e()*.85,.1,.14))}for(let B=0;B<160;B++){let W=B%3>0,ct=W?.58:.74,J=W?.57:.8,lt=-56*ct+e()*103*ct,mt=(e()*46-23)*J,K=W?5:S;if(!(!G(lt/ct,mt/J)||!W&&Math.hypot(Math.abs(lt)-M,mt)<8.6))for(let ot=1+e()*5|0;ot>0;ot--){let it=.08+e()*e()*.7,gt=.2+e()*1.1;U(h,s(lt+(e()-.5)*2,K+(W?it/2:-it/2),mt+(e()-.5)*1.4),F,s(gt,it,e()<.2?gt:.15+e()*.5),e()<.2?D:I)}}[[12,11.5,0,4],[14,10.6,2,2.5],[11,10.6,-2,3],[-15,7,0,3],[28,7,0,2.5],[-33,6,0,2]].forEach(([B,W,ct,J])=>U(h,s(B,W,ct),F,s(.15,J,.15),D));for(let B of[-1,1]){for(let W=0;W<10;W++){let ct=3+W*1.7;U(u,s(ct,5.35,B*9.2),F,s(.115,.65,.105)),U(h,s(-10-W*.72,5.12,B*5.2),F,s(.34,.18,2.2))}U(u,s(10.65,5.69,B*9.2),F,s(15.5,.1,.095)),U(u,s(9,10.12,B*2.4),F,s(.2,4,.2),D),U(x,s(9,11.76,B*2.4),F,s(1.75,.22,.24))}for(let B=0;B<4;B++)U(u,s(12,10.1+B*.73,0),F,s(.29,.12,6-B*.78));let $=pm(256,(B,W)=>{let ct=W*.5,J=B.createRadialGradient(ct,ct,0,ct,ct,ct);[[0,"#31404f"],[.35,"#7f98b0"],[.55,"#dcebf8"],[.8,"#ffffff"],[1,"#7890a8"]].forEach(([lt,mt])=>J.addColorStop(lt,mt)),B.fillStyle=J,B.fillRect(0,0,W,W),B.strokeStyle="rgba(30,45,62,0.55)";for(let lt=30;lt<ct-4;lt+=10)B.lineWidth=1+e()*2,B.beginPath(),B.arc(ct,ct,lt,0,Math.PI*2),B.stroke()}),rt=new Ie({map:$,toneMapped:!1,side:le}),et=B=>new Ms(B.map(([W,ct])=>new ut(W,ct)),48),pt=et([[7.6,0],[7.35,-.55],[6.9,-.65],[6.75,-1.05],[6.1,-1.15],[5.85,-.8],[5.65,-.1]]),V=et([[2.1,0],[1.9,-.45],[1.1,-.55],[.8,-.85],[0,-.85]]),at=pm(128,B=>{let W=B.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(220,238,255,0.75)"),W.addColorStop(.5,"rgba(205,228,250,0.28)"),W.addColorStop(1,"rgba(200,225,255,0)"),B.fillStyle=W,B.fillRect(0,0,128,128)}),Mt=new sr({map:at,blending:di,transparent:!0,depthWrite:!1,opacity:.5}),Et=new we({transparent:!0,depthWrite:!1,blending:di,side:le,vertexShader:`
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = -mv.xyz;
        vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.75);
        float vertical = pow(vUv.y, 2.8) * smoothstep(1.0, 0.90, vUv.y);
        float a = edge * vertical * 0.24;
        if (a <= 0.003) discard;
        gl_FragColor = vec4(0.80, 0.90, 1.0, a);
      }
    `});return[-M,M].forEach(B=>{y(pt,u,B,S,0),y(V,u,B,S-.12,0);let W=y(new ia(5.7,48),rt,B,S-.1,0);W.rotation.x=Math.PI/2;let ct=y(new Ke(5.1,.22,10,48),m,B,S-.45,0);ct.rotation.x=Math.PI/2;for(let lt=0;lt<40;lt++){let mt=lt/40*Math.PI*2,K=Math.cos(mt),ot=Math.sin(mt),it=new We().setFromAxisAngle(s(0,1,0),-mt);U(h,s(B+K*7.05,S-.65,ot*7.05),it,s(.55,.22,.45)),lt%2&&U(h,s(B+K*3.4,S-.25,ot*3.4),it,s(2.5,.16,.12))}let J=new Jr(Mt);J.position.set(B,S-1.6,0),J.scale.set(20,10,1),g.add(J),y(new ue(5.5,9.2,26,32,1,!0),Et,B,S-13.5,0)}),z.forEach(([B,W,ct])=>{let J=new Pe(B,W,ct.length);ct.forEach(([lt,mt,K],ot)=>{L.position.copy(lt),L.quaternion.copy(mt),L.scale.copy(K),L.updateMatrix(),J.setMatrixAt(ot,L.matrix)}),J.instanceMatrix.needsUpdate=!0,g.add(J)}),g.rotation.z=-.06,Sl=g,Sl}function Oa(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ri(s,t,e){let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)}var He=0;function Is(s){return 2380+Math.sin(s*2+.35)*165+Math.cos(s*3+.65)*135+Math.sin(s*5+1.35)*65}function es(s,t){let e=Math.sin(t*8e-4+.4)*150+Math.cos(t*.0015-.5)*60;return ri(10,390,s+e)}var rn=[{name:"\u6D77\u5E02\u8703\u697C\u5723\u6E56",x:-180,z:320,rx:380,rz:305,waterY:He,isletR:48,style:"sanctuary"},{name:"\u795E\u6BBF\u5723\u6CC9\u7EFF\u6D32",x:-720,z:-660,rx:325,rz:255,waterY:He,isletR:0,style:"temple"},{name:"\u65B0\u6708\u6CC9\u7EFF\u6D32",x:-1190,z:740,rx:305,rz:240,waterY:He,isletR:34,style:"crescent"},{name:"\u7FE1\u7FE0\u6E7E\u7EFF\u6D32",x:-1560,z:-240,rx:275,rz:245,waterY:He,isletR:32,style:"spire"},{name:"\u6C99\u6D77\u660E\u73E0\u7EFF\u6D32",x:-460,z:1320,rx:255,rz:210,waterY:He,isletR:0,style:"arch"}],Mn=[{name:"\u4E1C\u5CB8\u6469\u5929\u6D77\u6E2F\u57CE",x:1890,z:-120,radius:345,towers:76,heroH:238,seaAngle:-.05},{name:"\u5317\u6E7E\u73BB\u7483\u6E2F\u57CE",x:1180,z:-1620,radius:280,towers:50,heroH:172,seaAngle:-.92},{name:"\u5357\u5CAC\u6EE8\u6D77\u65B0\u57CE",x:1580,z:1310,radius:295,towers:54,heroH:164,seaAngle:.72}],El=class{constructor(t,e){this.track=t,this.scene=e,this.oases=rn,this.cities=Mn,this.obstacles=[],this.decks=[],this.flags=[],this.clock={value:0},this._oasis={},this.rotors=[],this.live=[],this.skyCruisers=[],this.landmarkSpinners=[],this._qBuf={dist:999,offset:0,curvature:0,whoops:0,jump:0},this.skyShade=bp(this),this.noise=tm(),this.rockTex=$p(),this.metalBump=Kp(),this.cityTex=Qp(),this.clusters=[],this._buildSkyDome(),this._buildTerrainMesh(),this._buildOceanAndOasisWater(),this._buildOasisFlora();let i=this.staticGroup=new ae;this.scene.add(i),this.scene=i,this._buildSymbolicOasisArchitecture(),this._buildCoastalCities(),Ip(this),this.deckCells=new Map,this.noDecks=[];for(let n of this.decks){let r=Math.hypot(n.w,n.d);for(let a=Math.floor((n.x-r)/96);a<=Math.floor((n.x+r)/96);a++)for(let o=Math.floor((n.z-r)/96);o<=Math.floor((n.z+r)/96);o++){let c=a+o*256;this.deckCells.has(c)||this.deckCells.set(c,[]),this.deckCells.get(c).push(n)}}this._buildForestBiome(),this._buildIconicDesertLandmarks(),this._buildSubtleDesertRocksAndScrub(),this._buildTrackGatesAndStakes(),this.live.push(Fp(this.scene,this.flags.map(n=>n.mesh))),Cs(i,new Set([...this.landmarkSpinners,...this.rotors])),this.scene=e,Bp(this,this.moorings),this.field=new xl(this.obstacles),this.syncBoats(0),this.prepareVisibility=wp(this),this._buildSkyFleet(),this.lamps=Zp(this),e.add(this.lamps),_p(this)}getOasisInfo(t,e,i={}){let n=0,r=0;for(let a=0;a<rn.length;a++){let o=rn[a],c=(t-o.x)/o.rx,l=(e-o.z)/o.rz;if(c*c+l*l>2.55)continue;let h=Math.atan2(l,c),u=1+Math.sin(h*3+a*2.1)*.11+Math.cos(h*5-a)*.06,d=Math.hypot(c,l)/u;if(d<1.35){let f=1-ri(.3,1.24,d);if(f>n)if(n=f,o.isletR>0){let m=Math.hypot(t-o.x,e-o.z);r=1-ri(o.isletR*.55,o.isletR*1.45,m)}else r=0}}return i.weight=n,i.islet=r,i}getCityMask(t,e){let i=0;for(let n=0;n<Mn.length;n++){let r=Mn[n],a=t-r.x,o=e-r.z;if(Math.abs(a)>r.radius*1.45||Math.abs(o)>r.radius*1.45)continue;let c=Math.sqrt(a*a+o*o);if(c<r.radius*1.45){let l=1-ri(r.radius*.78,r.radius*1.4,c);l>i&&(i=l)}}return i}getHeight(t,e){let i=this.track.queryField(t,e,this._qBuf),n=this.getOasisInfo(t,e,this._oasis),r=es(t,e),a=this.getCityMask(t,e),o=Math.hypot(t,e),c=Math.atan2(e,t),h=Is(c)-o,d=-14.5+ri(-320,440,h)*24,f=ri(-10,380,h),m=Math.sin(t*.0028+.4)*Math.cos(e*.0026-.3)*6.8+Math.sin(t*.0052-e*.0044+1.1)*3.8,x=Math.sin(t*.0085+e*.0072)*2.2,p=Math.sin(t*.017+e*.011+x*.55),g=(1-Math.abs(p))*4-1.5,y=Math.cos(t*.032-e*.028)*1.05,_=m+g+y,v=Math.sin(t*.0024-.7)*Math.cos(e*.0025+.5)*9.8+Math.sin(t*.0048+e*.0041)*4.5+Math.cos(t*.0095-e*.0088)*1.6,b=Qt.lerp(_,v,r)*f,S=1-ri(this.track.trackHalfWidth*.74,this.track.trackHalfWidth+24,i.dist),M=Math.max(-20,Math.min(20,i.offset)),E=-i.curvature*M*.13*S,C=1-ri(.14,.55,n.weight),w=Math.sin(t*.3+e*.3)*.52*i.whoops*S*C*(1-r*.75),I=i.jump*S*C,D=d+b*(1-S*.65)+E+w+I;if(D+=Tp(t,e,i.dist,h,r,n.weight),a>.001){let L=6.2+Math.sin(t*.006+e*.006)*.65;D=Qt.lerp(D,L,a*.88*f)}if(n.weight>.001){let L=He-4.4*ri(.18,.82,n.weight)+1.3*(1-n.weight);n.islet>.001&&(L=Qt.lerp(L,2.65,n.islet)),D=Qt.lerp(D,L,ri(0,.74,n.weight))}if(D<0&&t>2200&&Math.abs(e)<480){let L=ri(2200,2350,t)*(1-ri(200,480,Math.abs(e)));D-=4.45*L*ri(.04,1.65,-D)*(1-ri(4,10,-D))}return D}sampleSurface(t,e,i={}){let n=this.getHeight(t,e),a=t<192&&Math.abs(t)<2760&&Math.abs(e)<2760&&n>1&&this._qBuf.dist>50&&this._oasis.weight<.15?ri(50,77,this._qBuf.dist)*ri(1,3.6,n)*(1-ri(.025,.15,this._oasis.weight)):0;a>0&&(n+=a*(this.sandBed(t,e)-n));let o=!1;if(n<6.35){let p=this.deckCells?this.deckCells.get(Math.floor(t/96)+Math.floor(e/96)*256)||this.noDecks:this.decks;for(let g of p){let y=t-g.x,_=e-g.z;Math.abs(y)>152||Math.abs(_)>152||g.y<=n||Math.abs(y*g.cs+_*g.sn)<=g.w&&Math.abs(_*g.cs-y*g.sn)<=g.d&&(n=g.y,o=!0)}}let c=n<He+.08,l=c?He:n,h=0,u=1,d=0;if(!c&&!o){let g=a===1?0:this.getHeight(t+.72,e),y=a===1?0:this.getHeight(t,e+.72);a>0&&(g+=a*(this.sandBed(t+.72,e)-g),y+=a*(this.sandBed(t,e+.72)-y)),h=n-g,u=.72,d=n-y;let _=1/Math.hypot(h,u,d);h*=_,u*=_,d*=_}let f=this.track.queryField(t,e,this._qBuf),m=1-ri(this.track.trackHalfWidth*.85,this.track.trackHalfWidth+6,f.dist),x=es(t,e);return i.height=n,i.supportHeight=l,i.isWater=c,i.waterDepth=c?Math.max(0,He-n):0,i.nx=h,i.ny=u,i.nz=d,i.onTrack=m,i.biome=x,i.sandFactor=c||o?0:(1-m)*(1-x*.65),i}_buildSkyDome(){this.sunDirection=Wi,this.skyMesh=sm(this.noise,this.clock),this.scene.add(this.skyMesh)}_buildTerrainMesh(){let t=um(this,es);this.waterGeometry=t.water,this.mesh=dm(this,t.land),this.scene.add(this.mesh)}_buildOceanAndOasisWater(){this.water=fm(this,this.waterGeometry),this.scene.add(this.water)}_buildOasisFlora(){let t=Oa(48123),e=[],i=[],n={dist:999};for(let r of rn){for(let a=0;a<62;a++){let o=t()*Math.PI*2,c=r.isletR>0&&a<10,l=c?r.x+Math.cos(o)*(r.isletR*(.48+t()*.36)):r.x+Math.cos(o)*r.rx*(.64+t()*.4),h=c?r.z+Math.sin(o)*(r.isletR*(.48+t()*.36)):r.z+Math.sin(o)*r.rz*(.64+t()*.4),u=this.getHeight(l,h);u<He+.35||u>He+11||(this.track.queryField(l,h,n),!(n.dist<this.track.trackHalfWidth+7.5)&&e.push({x:l,y:u,z:h,h:9+t()*8,leanX:(t()-.5)*.22,leanZ:(t()-.5)*.22,ry:t()*Math.PI*2}))}for(let a=0;a<120;a++){let o=t()*Math.PI*2,c=.5+t()*.44,l=r.x+Math.cos(o)*r.rx*c,h=r.z+Math.sin(o)*r.rz*c,u=this.getHeight(l,h);u<He-.55||u>He+2.8||(this.track.queryField(l,h,n),!(n.dist<this.track.trackHalfWidth+2.5)&&i.push({x:l,y:Math.max(u,He-.35),z:h,s:1.1+t()*1.4,rot:t()*Math.PI*2}))}}for(let r=0;r<110;r++){let a=t()*Math.PI*2,c=Is(a)-(115+t()*95),l=Math.cos(a)*c,h=Math.sin(a)*c,u=this.getHeight(l,h);u<.7||u>5.8||(this.track.queryField(l,h,n),!(n.dist<this.track.trackHalfWidth+10)&&(this.getCityMask(l,h)>.45||e.push({x:l,y:u,z:h,h:8.5+t()*6.5,leanX:(t()-.5)*.24,leanZ:(t()-.5)*.24,ry:t()*Math.PI*2})))}this.palms=e,this.reeds=i}_buildSymbolicOasisArchitecture(){let t=new re({color:"#D5C7B6",map:this.rockTex.map,bumpMap:this.rockTex.bumpMap,bumpScale:.9,roughness:.78,metalness:.06}),e=new Xe({color:2110786,metalness:.72,roughness:.12,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.9,transparent:!0,opacity:.78}),i=new Xe({color:14278629,metalness:.92,roughness:.16,clearcoat:1}),n=new Ie({color:16050907,toneMapped:!1});{let r=rn[0],a=new ae,o=this.getHeight(r.x,r.z);a.position.set(r.x,o,r.z);let c=new Q(new ue(24,30,5.5,12),t);c.position.y=1.6,a.add(c);for(let x=0;x<8;x++){let p=x/8*Math.PI*2,g=new Q(new ue(1.15,1.45,22,8),t);g.position.set(Math.cos(p)*18.5,14.5,Math.sin(p)*18.5),a.add(g)}let l=new Q(new Ke(18.5,1.6,8,24),i);l.rotation.x=Math.PI/2,l.position.y=25.5,a.add(l);let h=new Ln(18.2,32,14,0,Math.PI*2,0,Math.PI*.54),u=new Q(h,e);u.position.y=25.5,a.add(u);let d=new Ke(18.34,.125,4,18,Math.PI);for(let x=0;x<8;x++){let p=new Q(d,i);p.position.y=25.5,p.rotation.y=x*Math.PI/8,a.add(p)}for(let x=0;x<3;x++){let p=new Q(new ue(30-x*2.5,31-x*2.5,1.1,32),t);p.position.y=.35+x*1.31,a.add(p)}let f=new Q(new ni(1.8,18,6),i);f.position.y=51;let m=new Q(new hr(4.2,0),n);m.position.y=14,a.add(f,m),this.landmarkSpinners.push(m),this.scene.add(a),this.obstacles.push({x:r.x,z:r.z,radius:27,maxY:o+56});for(let x of[-1,1]){let p=new Q(new Ke(48,2.4,8,24,Math.PI),t);p.position.set(r.x-145,He-1.5,r.z+x*85),p.rotation.y=x*.35,this.scene.add(p)}}{let r=rn[2],a=this.getHeight(r.x,r.z),o=new ae;o.position.set(r.x,a,r.z);let c=new Q(new ue(16,21,5,8),t);c.position.y=1.5;let l=new Q(new ni(17.5,14,8),e);l.position.y=22;let h=new Q(new ue(2,3.2,18,6),n);h.position.y=11.5,o.add(c,l,h);for(let u=0;u<6;u++){let d=u/6*Math.PI*2,f=new Q(new ue(.9,1.1,16,6),i);f.position.set(Math.cos(d)*13,11,Math.sin(d)*13),o.add(f)}this.scene.add(o),this.obstacles.push({x:r.x,z:r.z,radius:19,maxY:a+30})}{let r=rn[3],a=this.getHeight(r.x,r.z),o=new ae;o.position.set(r.x,a,r.z);let c=new Q(new ue(14,20,6,8),t);c.position.y=2;let l=new Q(new ni(7.5,58,6),e);l.position.y=33;let h=new Q(new Ke(13.5,1.1,6,24),i);h.position.y=38,h.rotation.x=Math.PI/2+.25;let u=new Q(new hr(3.2,0),n);u.position.y=65,o.add(c,l,h,u),this.landmarkSpinners.push(h),this.scene.add(o),this.obstacles.push({x:r.x,z:r.z,radius:17,maxY:a+68})}{let r=rn[4],a=new Q(new Ke(58,3.2,8,28,Math.PI),t);a.position.set(r.x,He-2,r.z-25),a.rotation.y=.28;let o=new Q(new Ke(54.8,.9,6,28,Math.PI),n);o.position.copy(a.position),o.rotation.copy(a.rotation),this.scene.add(a,o)}}_buildForestBiome(){let t=Oa(48917),e={dist:999},i=[],n=[],r=0;for(;i.length+n.length<2160&&r<14e3;){r++;let c=-120+t()*2550,l=(t()-.5)*4400;if(es(c,l)<.3)continue;let u=Math.hypot(c,l),d=Is(Math.atan2(l,c));if(u>d-140||this.getCityMask(c,l)>.12)continue;let f=this.getHeight(c,l);if(f<2.2||(this.track.queryField(c,l,e),e.dist<this.track.trackHalfWidth+14)||Math.sin(c*.0055+l*.0042)*Math.cos(l*.0061-c*.0033)<-.42&&t()>.25)continue;let x=t()<.62,p={x:c,y:f,z:l,s:.78+t()*1.15,ry:t()*Math.PI*2,hueShift:t()};x?i.push(p):n.push(p)}for(let c=0;c<560;c++){let l=i[c%i.length],h=t()*Math.PI*2,u=6+t()*18,d=l.x+Math.cos(h)*u,f=l.z+Math.sin(h)*u,m=this.getHeight(d,f);m<2.2||this.track.queryField(d,f,e).dist<41||this.getCityMask(d,f)>.18||n.push({x:d,y:m,z:f,s:.23+t()*.48,ry:h,hueShift:t()})}let a=(c,l,h)=>{let u=this.getHeight(c,l);u<.18||this.track.queryField(c,l,e).dist<39||this.getCityMask(c,l)>.24&&Math.max(Math.abs(c-36*Math.round(c/36)),Math.abs(l-36*Math.round(l/36)))>14.6||this.palms.push({x:c,y:u,z:l,h,leanX:(t()-.5)*.17,leanZ:(t()-.5)*.17,ry:6.28*t()})};for(let c of Mn){let l=Math.cos(c.seaAngle),h=Math.sin(c.seaAngle);for(let u=-230;u<=230;u+=16)for(let d=770;d>0;d-=7){let f=c.x+l*d-h*u,m=c.z+h*d+l*u;if(!(this.getHeight(f,m)<1.76)){(this.getCityMask(f,m)<.66||Math.abs(u)>c.radius*.45)&&a(f,m,9+t()*5.3);break}}}for(let c of rn)for(let l=0;l<45;l++){let h=t()*Math.PI*2;for(let u=0;u<24;u++){let d=.49+.023*u,f=c.x+Math.cos(h)*c.rx*d,m=c.z+Math.sin(h)*c.rz*d;if(!(this.getHeight(f,m)<.67)){a(f,m,7.8+t()*8.2),l%3===0&&a(f+4,m+6,6+t()*6);break}}}for(let c of Mn)for(let l=0;l<175;l++){let h=t()*Math.PI*2,u=c.radius*Math.sqrt(t()),d=36*Math.round((c.x+Math.cos(h)*u)/36)+13.8,f=36*Math.round((c.z+Math.sin(h)*u)/36)+13;this.getHeight(d,f)<1.85||(l%4===0?a(d,f,8+t()*3.5):n.push({x:d,y:this.getHeight(d,f),z:f,s:.39+t()*.24,ry:h,hueShift:t()}))}for(let c of Mn){let l=36*Math.round(c.x/36),h=36*Math.round(c.z/36);for(let u=-288;u<=288;u+=36)for(let d=-288;d<=288;d+=36){let f=l+u,m=h+d;if(!(u*u+d*d>c.radius*c.radius||t()<.24||this.getHeight(f,m)<3.9)&&!(this.track.queryField(f,m,e).dist<61||this.obstacles.some(x=>Math.hypot(f-x.x,m-x.z)<x.radius+16)))for(let x=0;x<4;x++){let p=f+(x%2?6:-6)+(t()-.5)*5,g=m+(x<2?6:-6)+(t()-.5)*5;n.push({x:p,y:this.getHeight(p,g),z:g,s:.34+t()*.36,ry:t()*6.28,hueShift:t()})}}}let o=c=>!this.shops.some(l=>Math.hypot(l.x-c.x,l.z-c.z)<8.85);om(this,this.palms.filter(o),this.reeds,i.filter(o),n.filter(o),t)}_buildCoastalCities(){let t=Oa(48661);Yp(this);let e=new Se,i={dist:999},n=new re({...this.cityTex.glass,bumpScale:.067,emissive:16768952,emissiveIntensity:.19,metalness:1,roughness:1,envMapIntensity:1.52}),r=new re({...this.cityTex.limestone,bumpScale:.085,emissive:16769981,emissiveIntensity:.18,metalness:1,roughness:1,envMapIntensity:1.12});Au(n,this),Au(r,this);let a=new Xe({color:14212838,metalness:.92,roughness:.18,clearcoat:1}),o=new re({color:kn.OBSIDIAN,roughness:.42,metalness:.74}),c=Gi(this,"concrete",{color:"#B9AEA1",roughness:.85,metalness:.05}),l=new Ie({color:16249058,toneMapped:!1}),h=[],u=[],d=[],f=[],m=[],x=[],p=[];for(let b=0;b<Mn.length;b++){let S=Mn[b],M=Math.cos(S.seaAngle),E=Math.sin(S.seaAngle);{let B=S.x+M*35,W=S.z+E*35,ct=this.getHeight(B,W),J=new ae;J.position.set(B,ct,W),J.rotation.y=-S.seaAngle;let lt=S.heroH;Op(J,b,lt,n,a,o,l),this.scene.add(J),this.obstacles.push({x:B,z:W,radius:24,halfX:23,halfZ:24,yaw:-S.seaAngle,building:!0,maxY:ct+lt*.82,capTop:ct+lt+(b===0?9:3),tip:ct+lt+(b===0?27:3)})}let C=[],w=0;for(;C.length<S.towers&&w<S.towers*16;){w++;let B=t()*Math.PI*2,W=Math.pow(t(),.65)*S.radius,ct=S.x+Math.cos(B)*W,J=S.z+Math.sin(B)*W,lt=Math.round(ct/36)*36,mt=Math.round(J/36)*36;if(Math.hypot(lt-(S.x+M*35),mt-(S.z+E*35))<48)continue;let K=!1;for(let se=0;se<C.length;se++)if(Math.hypot(lt-C[se].x,mt-C[se].z)<31){K=!0;break}if(K||(this.track.queryField(lt,mt,i),i.dist<this.track.trackHalfWidth+32))continue;let ot=this.getHeight(lt,mt);if(ot<1.8)continue;let it=1-Math.min(1,W/S.radius),gt=16+t()*8,dt=16+t()*8,St=28+it*it*(S.heroH*.62)+t()*52,It=t()<.55?0:Math.PI*.5,Dt={x:lt,y:ot,z:mt,w:gt,h:St,d:dt,yaw:It,style:w%4};C.push(Dt),this.shade(lt,mt,gt*1.33,.63),t()<.66?(Dt.arc=C.length%4===0,(Dt.arc?u:d).push(Dt)):f.push(Dt),St>58&&Dt.style!==3&&(Dt.cap=5+t()*10,m.push({x:lt,y:ot+St,z:mt,w:gt*.66,h:Dt.cap,d:dt*.66,yaw:It})),St>98&&t()<.45&&(Dt.antenna=10+t()*18,x.push({x:lt,y:ot+St+(Dt.cap||0),z:mt,h:Dt.antenna})),this.obstacles.push({x:lt,z:mt,radius:Math.max(gt,dt)*.54,halfX:gt*.5+.65,halfZ:dt*.5+.65,yaw:It,building:!0,maxY:ot+St+.52,capTop:ot+St+(Dt.cap||0)+2.24,tip:ot+St+(Dt.cap||0)+(Dt.antenna||0)})}h.push(...C),Wp(this,C,c,o,l);let I=S.radius*.7;for(let B=S.radius*.5;B<1100;B+=25){let W=S.x+M*B,ct=S.z+E*B;if(this.getHeight(W,ct)<He+.3){I=B;break}}Xp(this,S,I,c,o,l);let D=210,L=I+80,z=S.x+M*L,U=S.z+E*L,X=new Q(new Yt(D,5.2,22),c);X.position.set(z,He+1.2,U),X.rotation.y=-S.seaAngle,X.receiveShadow=!0,this.scene.add(X);let k=new Q(new Yt(D-6,.34,.49),o);k.position.set(0,2.68,10.2);let G=k.clone();G.position.z=-10.2,X.add(k,G);let F=I+D*.85,$=S.x+M*F,rt=S.z+E*F,et=new ae;et.position.set($,He+3.5,rt);let pt=new Q(new ue(2.6,4.8,34,24),c);pt.position.y=17;let V=new Q(new ue(3.2,3.2,4.8,10),l);V.position.y=36.2;let at=new Q(new ni(4,5.2,10),o);at.position.y=41.2,et.add(pt,V,at),qp(this,et,o),this.scene.add(et),this.obstacles.push({x:$,z:rt,radius:5.1,building:!0,maxY:He+46});let Mt=-E,Et=M;for(let B=0;B<9;B++){let W=B%2===0?1:-1,ct=I+45+B*28+t()*35,J=W*(48+t()*145),lt=S.x+M*ct+Mt*J,mt=S.z+E*ct+Et*J;this.getHeight(lt,mt)>He-1.2||p.push({x:lt,z:mt,yaw:-S.seaAngle+(t()-.5)*.65,scale:.85+t()*.75,phase:t()*Math.PI*2})}}let g=new Yt(1,1,1);g.translate(0,.5,0);let y=new ue(.47,.5,1,20).translate(0,.5,0),_=y.attributes.uv;for(let b=0;b<_.count;b++)_.setX(b,_.getX(b)*3);let v=(b,S,M=g)=>{if(!b.length)return;let E=new Pe(M,S,b.length);E.castShadow=!0,E.receiveShadow=!0,b.forEach((C,w)=>{let I=b===m?0:8;e.position.set(C.x,C.y-I,C.z),e.rotation.set(0,C.yaw,0),e.scale.set(C.w,C.h+I,C.d),e.updateMatrix(),E.setMatrixAt(w,e.matrix)}),E.instanceMatrix.needsUpdate=!0,this.scene.add(E)};if(v(d,n),v(f,r),v(u,n,y),v(m,n),x.length>0){let b=new ue(.25,1.1,1,5);b.translate(0,.5,0);let S=new Pe(b,a,x.length);x.forEach((M,E)=>{e.position.set(M.x,M.y,M.z),e.rotation.set(0,0,0),e.scale.set(1,M.h,1),e.updateMatrix(),S.setMatrixAt(E,e.matrix)}),S.instanceMatrix.needsUpdate=!0,this.scene.add(S)}this.districts=h,Hp(this,h,c,o,l),this.moorings=p}_buildIconicDesertLandmarks(){let t=new re({map:this.rockTex.map,bumpMap:this.rockTex.bumpMap,bumpScale:1.4,roughness:.88,metalness:.08,flatShading:!0}),e=new Xe({color:1910836,metalness:.72,roughness:.11,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.85,transparent:!0,opacity:.76,flatShading:!0}),i=new Xe({color:14212580,metalness:.92,roughness:.16,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.9,flatShading:!0}),n=new Xe({color:1580840,metalness:.65,roughness:.34,clearcoat:.7,flatShading:!0}),r=new ji({color:11062244,transparent:!0,opacity:.38}),a=new Ie({color:15923455,toneMapped:!1}),o=[{x:-1080,z:-980,baseR:185,h:210,yaw:.38},{x:-740,z:-1240,baseR:132,h:150,yaw:.38},{x:-1340,z:-690,baseR:98,h:112,yaw:.38}];for(let c of o){let l=new ae,h=this.getHeight(c.x,c.z),u=42,d=c.h*.8+u,f=new ue(c.baseR*.2,c.baseR*1.15,d,4,1),m=f.attributes.uv;for(let b=0;b<m.count;b++)m.setXY(b,m.getX(b)*7,m.getY(b)*2.5);let x=new Q(f,t);x.position.y=d*.5-u,x.receiveShadow=!0,l.add(x);let p=c.h*.24,g=new ni(c.baseR*.23,p,4),y=new Q(g,e);y.position.y=c.h*.79+p*.5,l.add(y,new li(new bi(g,15),r).translateY(y.position.y));let _=new ue(c.baseR*.22,c.baseR*.25,4.5,4),v=new Q(_,i);v.position.y=c.h*.79,l.add(v),l.position.set(c.x,h,c.z),l.rotation.y=c.yaw,this.scene.add(l),this.obstacles.push({x:c.x,z:c.z,radius:c.baseR*.76,maxY:h+c.h})}{let h=this.getHeight(-195,-115),u=new ae;u.position.set(-195,h,-115),u.rotation.y=.34;let d=84,f=new Ke(d,11.5,8,36),m=new Q(f,n);m.position.y=d*.86,u.add(m,new li(new bi(f,18),r).translateY(d*.86));let x=new Ke(d-8.5,3.2,8,36),p=new Q(x,i);p.position.y=d*.86,u.add(p);let g=new Ke(d-11.2,1.15,6,48),y=new Q(g,a);y.position.y=d*.86,u.add(y);for(let _ of[-76,76]){let v=new Q(new ue(16,26,95,6),t);v.position.set(_,12,0),u.add(v);let b=-195+Math.cos(.34)*_,S=-115-Math.sin(.34)*_;this.obstacles.push({x:b,z:S,radius:22,maxY:h+65})}this.scene.add(u)}{let h=this.getHeight(-1120,180),u=new ae;u.position.set(-1120,h,180);let d=new Q(new ue(34,52,56,8),t);d.position.y=4,u.add(d);let f=220,m=new ue(4.5,24,f,8),x=new Q(m,e);x.position.y=22+f*.5,u.add(x,new li(new bi(m,14),r).translateY(x.position.y));let p=new Q(new ue(2.2,5.5,f*.92,6),a);p.position.y=22+f*.48,u.add(p);for(let v=0;v<4;v++){let b=v/4*Math.PI*2+Math.PI/4,S=new Q(new Yt(3.8,168,14),i);S.position.set(Math.cos(b)*19,104,Math.sin(b)*19),S.rotation.y=-b,u.add(S)}let g=new ae;g.position.y=232;let y=new Q(new Ke(28,2.2,8,32),i);y.rotation.x=Math.PI/2+.22;let _=new Q(new Ke(25.2,.85,6,32),a);_.rotation.x=Math.PI/2+.22,g.add(y,_),u.add(g),this.landmarkSpinners.push(g),this.scene.add(u),this.obstacles.push({x:-1120,z:180,radius:42,maxY:h+250})}{let c=new ue(2.8,3.6,34,8),l=new Yt(8.5,2.8,8.5),h=new Yt(6.2,4,38);for(let u=0;u<5;u++){let d=880-u*38,f=-180;for(let m of[-1,1]){let x=f+m*48,p=this.getHeight(x,d),g=u===2&&m===1?.68:1,y=new Q(c,t);if(y.scale.y=g,y.position.set(x,p+14*g-4,d),y.castShadow=!0,y.receiveShadow=!0,this.scene.add(y),g>.9){let _=new Q(l,i);_.position.set(x,p+27,d),this.scene.add(_)}this.obstacles.push({x,z:d,radius:4,maxY:p+32*g})}if(u<4&&u!==1)for(let m of[-1,1]){if(u===2&&m===1)continue;let x=f+m*48,p=d-19,g=this.getHeight(x,p),y=new Q(h,t);y.position.set(x,g+29.5,p),this.scene.add(y)}}}}_buildSubtleDesertRocksAndScrub(){let t=Oa(48077),e=new Se,i=new Qi(1,1),n=i.attributes.position;for(let m=0;m<n.count;m++){let x=n.getX(m),p=n.getY(m),g=n.getZ(m),y=.8+.3*Math.sin(x*3.1+p*2.7)*Math.cos(g*3.4);n.setXYZ(m,x*y*1.15,p*y*.62,g*y*1.08)}i.computeVertexNormals();let r=new re({map:this.rockTex.map,bumpMap:this.rockTex.bumpMap,bumpScale:.7,roughness:.92,metalness:.03,flatShading:!0}),a=[],o={dist:999},c=0;for(;a.length<75&&c<2200;){c++;let m=-2300+t()*2450,x=(t()-.5)*4200;if(es(m,x)>.35||Math.hypot(m,x)>Is(Math.atan2(x,m))-180)continue;this.track.queryField(m,x,o);let p=2.6+t()*5.4;if(o.dist<this.track.trackHalfWidth+p+12)continue;let g=this.getHeight(m,x);g<He+1.5||(a.push({x:m,y:g,z:x,sx:p*(.9+t()*.45),sy:p*(.52+t()*.38),sz:p*(.9+t()*.45),ry:t()*Math.PI*2}),this.obstacles.push({x:m,z:x,radius:p*.85,maxY:g+p*.95}))}if(a.length>0){let m=new Pe(i,r,a.length);m.castShadow=!0,m.receiveShadow=!0,a.forEach((x,p)=>{e.position.set(x.x,x.y+x.sy*.12,x.z),e.rotation.set((t()-.5)*.2,x.ry,(t()-.5)*.2),e.scale.set(x.sx,x.sy,x.sz),e.updateMatrix(),m.setMatrixAt(p,e.matrix)}),m.instanceMatrix.needsUpdate=!0,this.scene.add(m),Ap(this,a,Oa(71837)),m.userData.margin=16,this.clusters.push(en(m))}let l=new Pn(.85,0),h=new re({color:"#5E5542",roughness:.95,metalness:0,flatShading:!0}),u=210,d=new Pe(l,h,u),f=0;for(c=0;f<u&&c<2600;){c++;let m=-2250+t()*2400,x=(t()-.5)*4100;if(es(m,x)>.42||Math.hypot(m,x)>Is(Math.atan2(x,m))-150||(this.track.queryField(m,x,o),o.dist<this.track.trackHalfWidth+5))continue;let p=this.getHeight(m,x);if(p<He+1.4)continue;let g=.85+t()*1.35;e.position.set(m,p+g*.25,x),e.rotation.set(0,t()*Math.PI*2,0),e.scale.set(g*1.35,g*.7,g*1.35),e.updateMatrix(),d.setMatrixAt(f,e.matrix),f++}d.count=f,d.receiveShadow=!0,d.instanceMatrix.needsUpdate=!0,this.scene.add(d),this.clusters.push(en(d,750))}_buildTrackGatesAndStakes(){let t=new re({color:kn.OBSIDIAN,bumpMap:this.metalBump,bumpScale:.02,roughness:.45,metalness:.72}),e=new re({color:kn.ACCENT,roughness:.75,metalness:.15,side:le}),i=new re({color:kn.HIGHLIGHT,emissive:"#EDE0D2",emissiveIntensity:1.5,roughness:.25});for(let o of this.track.checkpoints){let c=Math.atan2(o.tx,o.tz),l=this.track.trackHalfWidth+3,h=this.sampleSurface(o.x,o.z);if(o.isStartFinish){let u=new ae;u.position.set(o.x,h.supportHeight,o.z),u.rotation.y=c;let d=new Yt(1.1,20,1.3),f=new Q(d,t);f.position.set(l,9.2,0),f.rotation.z=-.08,f.castShadow=!0;let m=new Q(d,t);m.position.set(-l,9.2,0),m.rotation.z=.08,m.castShadow=!0;let x=document.createElement("canvas");x.width=2048,x.height=96;let p=x.getContext("2d");p.fillStyle="#13171e",p.fillRect(0,0,2048,96),p.fillStyle=ti.ACCENT,p.fillRect(0,0,2048,6),p.fillRect(0,90,2048,6),p.textAlign="center",p.textBaseline="middle",p.fillStyle="#f4e5ca",p.font='bold 55px Bahnschrift, "Microsoft YaHei", sans-serif',p.fillText("D Y \u2013 4 8 0     /     \u7EFF \u6D32 \u68EE \u6797 \u6D77 \u6EE8 \u73AF \u5C9B",1024,51);for(let w of[-1,1])for(let I=0;I<12;I++){let D=1024+w*(550+I*34);p.fillStyle=I%4===0?"#f3deb3":"#a6795c",p.beginPath(),p.moveTo(D,20),p.lineTo(D+16,20),p.lineTo(D+3,76),p.lineTo(D-13,76),p.fill()}let g=new Ne(x);g.colorSpace=Ee,g.anisotropy=4;let y=new Ie({map:g,toneMapped:!1}),_=new Q(new Yt(l*2-1.2,2.4,1.1),y),v=_.geometry.attributes.uv;for(let w=0;w<16;w++)v.setXY(w,.05,.15);_.position.set(0,17.5,0),_.castShadow=!0;let b=new Q(new Yt(l*1.8,.22,.3),i);b.position.set(0,16.15,0);let S=new Yt(l*2-.6,.19,.3),M=new Yt(.17,3.25,.25),E=new Yt(1.18,.48,1.4),C=new Q(S,t);C.position.y=14.42,u.add(C);for(let w=0;w<28;w++){let I=new Q(M,t);I.rotation.z=(w%2===0?1:-1)*.953,I.position.set(-35.1+w*2.6,15.35,0),u.add(I)}for(let w of[f,m])for(let I=0;I<5;I++){let D=new Q(E,I===4?i:e);D.position.y=-6+I*.89,w.add(D)}u.add(f,m,_,b),this.scene.add(u),this.obstacles.push({x:o.x+o.rx*l,z:o.z+o.rz*l,radius:1.5,maxY:h.supportHeight+20},{x:o.x-o.rx*l,z:o.z-o.rz*l,radius:1.5,maxY:h.supportHeight+20})}else for(let u of[-1,1]){let d=o.x+o.rx*(l+1.5)*u,f=o.z+o.rz*(l+1.5)*u,m=this.sampleSurface(d,f),x=new Q(new ue(.22,.44,15.5,6),t);x.position.set(d,m.supportHeight+7.2,f),x.castShadow=!0,this.scene.add(x);let p=new Q(new ue(.32,.32,.85,8),i);p.position.set(d,m.supportHeight+14.9,f),this.scene.add(p);let g=new hi(4.2,1.9,4,1);g.translate(2.1,0,0);let y=new Q(g,e);y.position.set(d,m.supportHeight+12.8,f),y.rotation.y=c+(u>0?.35:-.35),this.scene.add(y),this.flags.push({mesh:y,baseYaw:y.rotation.y,phase:o.index*1.1+u})}}let n=new Yt(.38,2.6,.22),r=new Yt(.65,.55,.28),a=[];for(let o=0;o<this.track.sampleCount;o+=8){let c=this.track.samples[o];if(Math.abs(c.curvature)>.11){let l=c.curvature>0?-1:1,h=this.track.trackHalfWidth+2.8,u=c.x+c.rx*h*l,d=c.z+c.rz*h*l,f=this.sampleSurface(u,d);a.push({x:u,y:f.supportHeight,z:d,yaw:Math.atan2(c.tx,c.tz)})}}if(a.length>0){let o=new Pe(n,t,a.length),c=new Pe(r,i,a.length),l=new Se;a.forEach((h,u)=>{l.position.set(h.x,h.y+1.2,h.z),l.rotation.set(0,h.yaw,0),l.scale.set(1,1,1),l.updateMatrix(),o.setMatrixAt(u,l.matrix),l.position.set(h.x,h.y+2.35,h.z),l.updateMatrix(),c.setMatrixAt(u,l.matrix)}),o.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,this.scene.add(o,c)}}_buildSkyFleet(){let t=bl(),e=[{x:-340,y:185,z:40,scale:3.5,yaw:.44,phase:.2},{x:1600,y:331,z:-497,scale:3.9,yaw:-.52,phase:1.7},{x:260,y:255,z:-1240,scale:3.25,yaw:.35,phase:3.1},{x:-1380,y:215,z:360,scale:3,yaw:-.28,phase:4.5},{x:1120,y:343,z:1420,scale:4.2,yaw:-1.1,phase:2.4},{x:-1280,y:270,z:-1560,scale:3.6,yaw:.72,phase:5.2}];for(let i of e){let n=t.clone();n.position.set(i.x,i.y,i.z),n.rotation.set(0,i.yaw,-.07),n.scale.setScalar(i.scale),this.scene.add(n),this.skyCruisers.push({group:n,baseX:i.x,baseY:i.y,baseZ:i.z,phase:i.phase});let r=this.skyCruisers.length-1;Sp(this.skyCruisers[r],r,i.yaw,i.scale)}}update(t){this.clock.value=t;for(let e=0;e<this.flags.length;e++){let i=this.flags[e];i.mesh.rotation.y=i.baseYaw+Math.sin(t*4.5+i.phase)*.24}for(let e of this.rotors)e.rotation.y=t*.63;for(let e of this.live)e();this.updatePatrols(t);for(let e=0;e<this.landmarkSpinners.length;e++)this.landmarkSpinners[e].rotation.y=t*.45;this.syncBoats&&this.syncBoats(t)}};var mm="dy480_cam_sens_v1",wl=Object.freeze({x:2,y:2,invertY:!1});function Ha(s){if(!Number.isFinite(s)||s<0)return"00:00.0";let t=Math.floor(s/60),e=Math.floor(s%60),i=Math.floor(s*10%10);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${i}`}var Tl=class{constructor(t,e={}){this.track=t,this.callbacks=e,this.keys=new Set,this.touchState={},this.moveStick={x:0,y:0,amount:0},this.hasDriven=!1,this.toastTimer=0,this.elPos=document.getElementById("hud-pos"),this.elLap=document.getElementById("hud-lap"),this.elTime=document.getElementById("hud-time"),this.elAlt=document.getElementById("hud-alt"),this.elSpeed=document.getElementById("hud-speed"),this.elGear=document.getElementById("hud-gear"),this.elBoostFill=document.getElementById("hud-boost-fill"),this.warpPad=document.getElementById("touch-warp"),this.elSuspBars=[document.getElementById("susp-fl"),document.getElementById("susp-fr"),document.getElementById("susp-rl"),document.getElementById("susp-rr")],this.elHint=document.getElementById("hud-hint"),this.elToast=document.getElementById("hud-toast"),this.elFinish=document.getElementById("hud-finish"),this.elFinishRank=document.getElementById("finish-rank"),this.elFinishTime=document.getElementById("finish-time"),this.elFinishBest=document.getElementById("finish-best"),this.elSuspLabel=document.getElementById("susp-label"),this.btnMode=document.getElementById("btn-mode"),this.btnCam=document.getElementById("btn-cam"),this.btnSens=document.getElementById("btn-sens"),this.btnReset=document.getElementById("btn-reset"),this.btnMute=document.getElementById("btn-mute"),this.btnRestart=document.getElementById("btn-restart"),this.sensPanel=document.getElementById("sens-panel"),this.inpSensX=document.getElementById("sens-x"),this.inpSensY=document.getElementById("sens-y"),this.valSensX=document.getElementById("sens-x-val"),this.valSensY=document.getElementById("sens-y-val"),this.chkInvertY=document.getElementById("sens-invert-y"),this.btnSensReset=document.getElementById("btn-sens-reset"),this.minimapCanvas=document.getElementById("hud-minimap"),this.minimapCtx=this.minimapCanvas?this.minimapCanvas.getContext("2d"):null,this._minimapBounds=this._computeTrackBounds(),this.sensitivity=this._loadSensitivity(),this._bindKeyboard(),this._bindButtons(),this._bindSensitivityPanel(),this._bindTouchPads(),this.callbacks.onSensitivityChange?.({...this.sensitivity})}_loadSensitivity(){try{let t=localStorage.getItem(mm);if(t){let e=JSON.parse(t);return{x:Math.max(.4,Math.min(4,Number(e.x)||wl.x)),y:Math.max(.4,Math.min(4,Number(e.y)||wl.y)),invertY:!!e.invertY}}}catch{}return{...wl}}_saveSensitivity(){try{localStorage.setItem(mm,JSON.stringify(this.sensitivity))}catch{}}_syncSensitivityUI(){this.inpSensX&&(this.inpSensX.value=this.sensitivity.x.toFixed(1)),this.inpSensY&&(this.inpSensY.value=this.sensitivity.y.toFixed(1)),this.valSensX&&(this.valSensX.textContent=`${this.sensitivity.x.toFixed(1)}\xD7`),this.valSensY&&(this.valSensY.textContent=`${this.sensitivity.y.toFixed(1)}\xD7`),this.chkInvertY&&(this.chkInvertY.checked=this.sensitivity.invertY)}_bindSensitivityPanel(){this._syncSensitivityUI();let t=i=>{if(!this.sensPanel||!this.btnSens)return;let n=i!==void 0?i:this.sensPanel.hidden;!n&&this.sensPanel.contains(document.activeElement)&&document.activeElement.blur(),n&&this._clearTouch(),this.sensPanel.hidden=!n,this.btnSens.setAttribute("aria-expanded",n?"true":"false")};this.btnSens?.addEventListener("click",i=>{i.stopPropagation(),this.btnSens.blur(),this.callbacks.onFirstInteraction?.(),t()}),this.sensPanel?.addEventListener("pointerdown",i=>i.stopPropagation()),window.addEventListener("pointerdown",i=>{!this.sensPanel||this.sensPanel.hidden||!this.sensPanel.contains(i.target)&&i.target!==this.btnSens&&!this.btnSens?.contains(i.target)&&t(!1)});let e=()=>{this._syncSensitivityUI(),this._saveSensitivity(),this.callbacks.onSensitivityChange?.({...this.sensitivity})};this.inpSensX?.addEventListener("input",()=>{this.sensitivity.x=Number(this.inpSensX.value),e()}),this.inpSensX?.addEventListener("pointerup",()=>this.inpSensX.blur()),this.inpSensY?.addEventListener("input",()=>{this.sensitivity.y=Number(this.inpSensY.value),e()}),this.inpSensY?.addEventListener("pointerup",()=>this.inpSensY.blur()),this.chkInvertY?.addEventListener("change",()=>{this.sensitivity.invertY=this.chkInvertY.checked,this.chkInvertY.blur(),e()}),this.btnSensReset?.addEventListener("click",()=>{this.btnSensReset.blur(),this.sensitivity={...wl},e(),this.showToast("\u955C\u5934\u7075\u654F\u5EA6\u5DF2\u6062\u590D\u9ED8\u8BA4",1)}),this._closeSensPanel=()=>t(!1)}_computeTrackBounds(){return{minX:-2780,maxX:2780,minZ:-2780,maxZ:2780}}_bindKeyboard(){let t=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter","NumpadEnter"]);window.addEventListener("keydown",e=>{if(e.code==="Escape"&&this.sensPanel&&!this.sensPanel.hidden){this._closeSensPanel?.();return}e.target instanceof Element&&e.target.closest("#sens-panel")||(t.has(e.code)&&e.preventDefault(),this.callbacks.onFirstInteraction?.(),e.repeat||((e.code==="ShiftLeft"||e.code==="ShiftRight")&&this.callbacks.onWarpBlink?.(),e.code==="KeyH"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&this.callbacks.onPort?.(),e.code==="KeyF"&&!e.ctrlKey&&!e.metaKey&&this.callbacks.onWatch?.(),e.code==="KeyV"&&this.callbacks.onToggleVehicleMode?.(),e.code==="KeyC"&&this.callbacks.onCycleCamera?.(),e.code==="KeyR"&&this.callbacks.onResetTruck?.(),e.code==="KeyJ"&&!e.ctrlKey&&!e.metaKey&&this.callbacks.compact?.(),e.code==="KeyM"&&this._handleMuteToggle()),!e.ctrlKey&&!e.metaKey&&this.keys.add(e.code))}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this._clearTouch()})}_bindButtons(){this.btnMode?.addEventListener("click",()=>{this.btnMode.blur(),this.callbacks.onFirstInteraction?.(),this.callbacks.onToggleVehicleMode?.()}),this.btnCam?.addEventListener("click",()=>{this.btnCam.blur(),this.callbacks.onFirstInteraction?.(),this.callbacks.onCycleCamera?.()}),this.btnReset?.addEventListener("click",()=>{this.btnReset.blur(),this.callbacks.onFirstInteraction?.(),this.callbacks.onResetTruck?.()}),this.btnMute?.addEventListener("click",()=>{this.btnMute.blur(),this._handleMuteToggle()}),this.btnRestart?.addEventListener("click",()=>{this.btnRestart.blur(),this.callbacks.onFirstInteraction?.(),this.hideFinish(),this.callbacks.onRestartRace?.()})}_handleMuteToggle(){let t=this.callbacks.onToggleMute?.();this.btnMute&&(this.btnMute.dataset.muted=t?"true":"false",this.btnMute.setAttribute("aria-pressed",t?"true":"false"),this.btnMute.querySelector(".btn-text").textContent=t?"\u9759\u97F3":"\u97F3\u6548")}_bindTouchPads(){this.padPointers=new Map;for(let t of document.querySelectorAll(".touch-pad")){let e=t.id.slice(6),i=new Set;this.padPointers.set(t,i),this.touchState[e]=!1;let n=()=>{this.touchState[e]=i.size>0,t.dataset.active=String(i.size>0)},r=a=>{i.delete(a.pointerId)&&n()};t.addEventListener("pointerdown",a=>{a.preventDefault(),this.callbacks.onFirstInteraction?.();try{t.setPointerCapture(a.pointerId)}catch{}e==="warp"&&!i.size&&this.callbacks.onWarpBlink?.(),i.add(a.pointerId),n()});for(let a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,r);t.addEventListener("contextmenu",a=>a.preventDefault())}document.addEventListener("visibilitychange",()=>{document.hidden&&(this.keys.clear(),this._clearTouch())}),window.addEventListener("pagehide",()=>this._clearTouch())}_clearTouch(){this.resetGestures?.();for(let[t,e]of this.padPointers)e.clear(),t.dataset.active="false";for(let t of Object.keys(this.touchState))this.touchState[t]=!1}applyPlayerControls(t){let e=this.keys,i=this.touchState,n=t.vehicleMode==="truck",r=i.boost?1:this.moveStick.amount,a=e.has("KeyW")||e.has("ArrowUp")?1:i.brake?0:r;t.controls.analog=r>0&&!i.brake;let o=e.has("KeyS")||e.has("ArrowDown")||i.brake?1:0,c=e.has("KeyA")||e.has("ArrowLeft")?1:0,l=e.has("KeyD")||e.has("ArrowRight")?1:0,h=e.has("Enter")||e.has("NumpadEnter")||e.has("Space")||!!i.drift,u=!n&&e.has("KeyE"),d=!n&&e.has("KeyQ"),f=e.has("CapsLock")||!!i.boost&&!i.brake;t.controls.throttle=a,t.controls.brake=o,t.controls.steer=c-l,t.controls.ascend=u,t.controls.descend=d,t.controls.handbrake=h,t.controls.boost=f,t.controls.overdrive=f;let m=a>0||o>0||c>0||l>0||u||d||h||f;return!this.hasDriven&&m&&(this.hasDriven=!0,this.elHint?.classList.add("is-faded")),m}setVehicleModeLabel(t){let e=t==="truck";document.body.classList.toggle("truck",e),this.btnMode&&(this.btnMode.querySelector(".btn-text").textContent=e?"\u76AE\u5361":"\u4E3B\u8230"),this.elSuspLabel&&(this.elSuspLabel.textContent=e?"\u60AC\u67B6":"\u6C14\u57AB"),this.elHint&&(this.elHint.textContent=e?"W/S \u884C\u9A76 \xB7 \u5DE6\u952E\u62D6\u52A8\u8F6C\u5411 \xB7 \u56DE\u8F66 \u6F02\u79FB \xB7 Shift \u77AC\u79FB \xB7 \u957F\u6309Caps 2.3\u500D\u901F \xB7 V \u5207\u4E3B\u8230":"W/S \u98DE\u884C \xB7 \u5DE6\u952E\u62D6\u52A83D\u63A7\u5411 \xB7 \u56DE\u8F66 \u6F02\u79FB \xB7 Shift \u77AC\u79FB \xB7 \u957F\u6309Caps 2.3\u500D\u901F \xB7 V \u5207\u76AE\u5361")}setCameraLabel(t){this.btnCam&&(this.btnCam.querySelector(".btn-text").textContent=t)}showToast(t,e=1.6){this.elToast&&(this.elToast.textContent=t,this.elToast.classList.add("is-visible"),this.toastTimer=e)}showFinish(t,e,i){this.elFinish&&(this.elFinishRank&&(this.elFinishRank.textContent=`\u7B2C ${t} \u540D`),this.elFinishTime&&(this.elFinishTime.textContent=Ha(e)),this.elFinishBest&&(this.elFinishBest.textContent=Number.isFinite(i)?Ha(i):"--:--.-"),this.elFinish.hidden=!1)}hideFinish(){this.elFinish&&(this.elFinish.hidden=!0)}update(t,e){let{player:i,vehicles:n,rank:r,totalLaps:a,raceTime:o}=e;this.elPos&&(this.elPos.textContent=`${r}/${n.length}`),this.elLap&&(this.elLap.textContent=`${Math.min(i.lap,a)}/${a}`),this.elTime&&(this.elTime.textContent=Ha(o)),this.elAlt&&(this.elAlt.textContent=`${String(Math.round(i.altitude)).padStart(2,"0")}\u7C73`),this.elSpeed&&(this.elSpeed.textContent=String(i.speedKmh).padStart(3,"0")),this.elGear&&(i.overdrive?this.elGear.textContent="2.3\u500D":i.drifting?this.elGear.textContent="\u6F02\u79FB":i.vehicleMode==="truck"?this.elGear.textContent=i.gear===0?"\u5012\u6321":`${i.gear}\u6863`:this.elGear.textContent=i.flightMode?"\u98DE\u884C":i.gear===0?"\u5012\u6321":`${i.gear}\u6863`);let c=i.boostFuel<.32||i.warpCooldown>0;this.warpCharging!==c&&(this.warpCharging=c,this.warpPad.classList.toggle("charging",c)),this.elBoostFill&&(this.elBoostFill.style.transform=`scaleX(${i.boostFuel.toFixed(3)})`);for(let l=0;l<4;l++){let h=this.elSuspBars[l];if(!h)continue;let u=i.wheels[l],d=i.flightMode?i.controls.ascend?1:.45:u.grounded?Math.max(.15,Math.min(1,u.compressionRatio)):.08;h.style.transform=`scaleY(${d.toFixed(2)})`,h.dataset.air=i.flightMode||!u.grounded?"true":"false"}this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.elToast&&this.elToast.classList.remove("is-visible")),this._renderMinimap(n,i)}_buildMinimapBackdrop(t,e,i,n,r){let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");o.fillStyle="rgba(20, 52, 70, 0.72)",o.fillRect(0,0,t,e);let c=()=>{o.beginPath();let d=64;for(let f=0;f<=d;f++){let m=f/d*Math.PI*2,x=Is(m)-95,p=i(Math.cos(m)*x),g=n(Math.sin(m)*x);f===0?o.moveTo(p,g):o.lineTo(p,g)}o.closePath()};o.save(),c(),o.clip();let l=o.createLinearGradient(i(-420),0,i(420),0);l.addColorStop(0,"rgba(201, 163, 129, 0.56)"),l.addColorStop(1,"rgba(67, 108, 63, 0.62)"),o.fillStyle=l,o.fillRect(0,0,t,e);for(let d of rn)o.beginPath(),o.ellipse(i(d.x),n(d.z),Math.max(2.2,d.rx*r*.85),Math.max(2,d.rz*r*.85),0,0,Math.PI*2),o.fillStyle="rgba(54, 134, 118, 0.82)",o.fill();for(let d of Mn){let f=i(d.x),m=n(d.z),x=Math.max(3.6,d.radius*r*.85);o.beginPath(),o.arc(f,m,x,0,Math.PI*2),o.fillStyle="rgba(211, 196, 182, 0.55)",o.fill(),o.strokeStyle="rgba(240, 234, 224, 0.78)",o.lineWidth=.9,o.stroke()}o.restore(),c(),o.strokeStyle="rgba(213, 186, 152, 0.45)",o.lineWidth=1.1,o.stroke(),o.beginPath();let h=this.track.samples;for(let d=0;d<h.length;d+=4){let f=i(h[d].x),m=n(h[d].z);d===0?o.moveTo(f,m):o.lineTo(f,m)}if(o.closePath(),o.strokeStyle="rgba(211, 196, 182, 0.62)",o.lineWidth=2.2,o.stroke(),this.flyPath){o.beginPath();for(let d of this.flyPath)o.lineTo(i(d.x),n(d.z));o.strokeStyle="rgba(157,228,250,.9)",o.setLineDash([2,1.4]),o.lineWidth=1.3,o.stroke(),o.setLineDash([]),o.beginPath();for(let d=0;d<=h.length/3;d+=4)o.lineTo(i(h[d].x),n(h[d].z));o.strokeStyle="#ebac60",o.lineWidth=2,o.stroke()}let u=this.track.checkpoints[0];return o.fillStyle=ti.HIGHLIGHT,o.fillRect(i(u.x)-3.2,n(u.z)-1.4,6.4,2.8),a}_renderMinimap(t,e){let i=this.minimapCtx;if(!i)return;let n=this.minimapCanvas.width,r=this.minimapCanvas.height,a=this._minimapBounds,o=(n-8)/(a.maxX-a.minX),c=(r-8)/(a.maxZ-a.minZ),l=Math.min(o,c),h=(n-(a.maxX-a.minX)*l)*.5,u=(r-(a.maxZ-a.minZ)*l)*.5,d=p=>h+(p-a.minX)*l,f=p=>u+(p-a.minZ)*l;this._minimapBackdrop||(this._minimapBackdrop=this._buildMinimapBackdrop(n,r,d,f,l)),i.clearRect(0,0,n,r),i.drawImage(this._minimapBackdrop,0,0);for(let p of t)p!==e&&(i.beginPath(),i.arc(d(p.position.x),f(p.position.z),2.5,0,Math.PI*2),i.fillStyle=ti.ACCENT,i.fill());let m=d(e.position.x),x=f(e.position.z);i.beginPath(),i.arc(m,x,3.8,0,Math.PI*2),i.fillStyle=ti.HIGHLIGHT,i.fill(),i.lineWidth=1.3,i.strokeStyle=ti.OBSIDIAN,i.stroke()}};var an=A,{smoothstep:Ge,clamp:Sr,lerp:On}=Qt,Pu=["\u8FFD\u62CD","\u4FA7\u62CD","\u4FEF\u62CD","\u8FCE\u9762"],Re=(s,t,e)=>new an(s,t,e),gm=5.25,Rl=class{constructor(t,e=!1,i=!1){if(this.g=t,this.pilots=t.vehicles.slice(1),this.solo=[t.player],this.track=t.track,this.terrain=t.terrain,this.split=this.track.totalLength/3,this.cycle=1,this.clock=this.time=0,this.view=0,this.watching=null,this.trails=new gl(t.scene),this.origin=new an,this.u=new an,this.right=new an,this.up=new an,this.look=new an,this.cam=new an,this.rot=new Je(0,0,0,"YXZ"),this.surf={},this.ahead=new an,this.behind=new an,this.racers=this.pilots.map((n,r)=>(yp(t.truckMeshes[r+1],r),{i:r,v:n,lane:r-2,number:bu[r],last:new an,cross:null})),this.buildRoute(),this.startLap(0),e){for(let n=0;n<2400;n++)this.time+=1/60,this.advanceRoad(1/60);this.clock=this.time}this.stepTeam(0),this.setupUi(i)}buildRoute(){let t=(r,a)=>{let o=this.track.getSampleAt(r/this.track.totalLength);return Re(o.x,Math.max(0,this.terrain.getHeight(o.x,o.z))+a,o.z)},e=[t(this.split,.84),t(this.split+30,2.5),t(this.split+90,31),Re(1120,152,-1302),Re(1420,229,-1610),Re(1820,205,-1850),Re(2250,129,-1710),Re(2550,46,-1280),Re(2670,9,-951),Re(2700,3.55,-754),Re(2705,3.55,-510),Re(2700,3.55,-80),Re(2690,3.55,425),Re(2650,3.55,752),Re(2620,5.8,873),Re(2530,34,1070),Re(2190,133,1400),Re(1560,211,1690),Re(680,214,1960),Re(-100,158,1990),Re(-935,142,1690),Re(-1610,148,1290),Re(-2040,185,550),Re(-1930,198,-310),Re(-1310,276,-864),Re(-790,282,-770),Re(-280,308,-400),Re(242,262,172),Re(267,195,753),Re(-60,132,1250),Re(-474,80,1330),Re(-612,61,1163),Re(-512,42,1035),t(-200,22),t(-100,10),t(-49,4),t(-15,1.32),t(0,.84)];this.path=new fn(e,!1,"centripetal"),this.path.arcLengthDivisions=1800,this.length=this.path.getLength();let i=this.path.getLengths(),n=r=>i[Math.round((i.length-1)*r/(e.length-1))];this.seaStart=n(9),this.seaEnd=n(13),this.g.hud.flyPath=this.path.getSpacedPoints(126),this.g.hud._minimapBackdrop=null}startLap(t){this.time=0,this.air=0,this.flying=!1,this.winner=null,this.fold=0,this.trails.count=0,this.speed=t,this.distance=0;for(let e of this.racers)e.s=0,e.speed=t,e.cross=null,e.v.flightMode&&this.burst(e.v),e.v.vehicleMode="truck",e.v.flightMode=!1,e.v.lap=this.cycle,e.phase=e.i*1.256637+this.cycle*2.14}step(t,e){let i=this.g,n=i.player;e||(this.waitForRelease=!1),e&&this.watching&&!this.waitForRelease&&this.watch(!1),this.watching&&(Object.assign(n.controls,{steer:0,throttle:0,brake:0,ascend:!1,descend:!1,handbrake:!1,boost:!1,overdrive:!1}),e=!1),e&&!i.raceStarted&&(i.raceStarted=!0,document.getElementById("trials").hidden=!0),i.raceStarted&&(i.raceTime+=t,this.watching?n.controls.aimActive=!1:i._applyAim(),n.step(t,this.terrain,!0),yl(this.solo,this.terrain.field),this.watching||(n.landingImpact>.14&&(i.dust.emitLandingBurst(n.position,n.landingImpact,n.overWater),i.audio.playLandingThud(n.landingImpact,n.overWater)),n.collisionImpact>.12&&i.audio.playCollision(n.collisionImpact)),n.landingImpact=n.collisionImpact=0),this.stepTeam(t),this.watching?this.pass<.1?this.terrain.wake.update(this.pilots[2],t):this.terrain.wake.reset():i.dust.emitForVehicle(n,t)}advanceRoad(t){let e=this.track.getSampleAt(this.distance/this.track.totalLength),n=105-32*Ge(Math.abs(e.curvature),.14,.99);this.speed+=Sr(n-this.speed,-t*14,t*17),this.distance+=this.speed*t;let r=-1/0;for(let a of this.racers){let o=this.time,c=a.phase,l=3.3*Math.sin(o*.58+c)+1.85*Math.sin(o*.93-c*2)+.8*Math.cos(o*.29+c);a.speed=Math.max(0,this.speed+l*Ge(o,0,1.35)),a.s+=a.speed*t,a.s>r&&(r=a.s,this.leader=a)}if(r>=this.split){this.flying=!0,this.air=r-this.split,this.winner=this.leader;for(let a of this.racers)a.lag=r-a.s}}stepTeam(t){if(this.clock+=t,this.time+=t,!this.flying)this.advanceRoad(t);else{let e=this.length-this.air,n=219-96*(Ge(this.air,this.seaStart-1050,this.seaStart)*(1-Ge(this.air,this.seaEnd,this.seaEnd+930))),r=On(42,n,Ge(e,0,1750));this.speed+=Sr(r-this.speed,-37*t,36*t),this.speed=Math.min(this.speed,46+.156*e),this.air+=this.speed*t,this.air>=this.length&&(this.previous={winner:this.winner.number,time:this.time,split:this.winner.cross},this.cycle++,this.startLap(this.speed),this.leader=this.racers[2])}this.flying?this.airFrame():(this.pass=0,this.join=0,this.returning=0,this.bank=0,this.pitch=0);for(let e of this.racers){let i=e.v;e.last.copy(i.position),this.flying&&(e.s=this.split+this.air-e.lag*(1-this.join),e.speed=this.speed);let n=this.flying&&e.s>=this.split;n&&e.cross===null&&(e.cross=this.time-(e.s-this.split)/Math.max(1,e.speed),i.vehicleMode="hover",i.flightMode=!0,this.burst(i)),n?this.placeJet(e):this.placeTruck(e,t),t>0?i.velocity.subVectors(i.position,e.last).multiplyScalar(1/t):i.velocity.set(0,0,0),i.speed=i.velocity.length(),i.speedKmh=Math.round(i.speed*3.6),i.gear=Math.min(6,1+Math.floor(i.speed/17)),i.rpm=n?5600+i.speed*7:1550+i.speed*42,i.boosting=n&&this.air<660,i.controls.throttle=.84,i.controls.ascend=n&&this.pitch<-.05,i.raceProgress=this.cycle-1+(n?1/3+this.air/this.length*2/3:e.s/this.track.totalLength),t&&(this.watching||i.position.distanceToSquared(this.g.player.position)<380**2)&&this.g.dust.emitForVehicle(i,t)}this.flying&&this.trails.record(this.pilots)}burst(t){if(!(!this.watching&&this.g.player.position.distanceToSquared(t.position)>300**2))for(let e=0;e<19;e++){let i=2*Math.PI*e/19;this.g.dust.spawn(2,t.position.x,t.position.y+.36,t.position.z,t.velocity.x*.54+Math.cos(i)*10,Math.random()*5,t.velocity.z*.54+Math.sin(i)*10,.74,2.6,.42,.4)}}placeTruck(t,e){let i=t.v,n=t.s/this.track.totalLength;i.deployed=0;let r=this.track.getSampleAt(n),a=Ge(t.s,0,110)*(1-Ge(t.s,this.split-130,this.split)),o=t.lane*gm+a*(.62*Math.sin(t.s*.015+t.phase)-r.curvature*1.36),c=r.x+o*r.rx,l=r.z+o*r.rz,h=this.terrain.sampleSurface(c,l,this.surf),u=0,d=0,f=0;for(let m of i.wheels){let x=c+r.tx*m.tz-r.rx*m.tx,p=l+r.tz*m.tz-r.rz*m.tx,g=Math.max(0,this.terrain.getHeight(x,p));f+=g,u+=m.front?g:-g,d+=m.left?g:-g,m.contactPoint.set(x,g,p),m.spinAngle+=t.speed*e/i.wheelRadius,m.grounded=!0,m.inWater=h.isWater,m.sandFactor=h.sandFactor,m.truckCompression=.26+.018*Math.sin(2.8*t.s+t.i),m.compressionRatio=.5}i.truckSteerAngle=-.12*r.curvature,i.position.set(c,f*.25+.83,l),i.quaternion.setFromEuler(this.rot.set(-Math.atan(u/6.2),Math.atan2(r.tx,r.tz),Math.atan(d/4.6))),i.trackT=n,i.overWater=h.isWater,i.altitude=0,i.totalSlip=Math.abs(r.curvature)*.62}sample(t,e){return this.path.getPointAt(Sr(t/this.length,0,1),e),e.y=Math.max(e.y,3.5),e}airFrame(){let t=this.air,e=this.length-t;this.sample(t,this.origin),this.sample(t+4,this.ahead),this.sample(t-4,this.behind),this.u.subVectors(this.ahead,this.behind).normalize(),this.yaw=Math.atan2(this.u.x,this.u.z),this.pitch=-Math.asin(this.u.y),this.right.set(-this.u.z,0,this.u.x).normalize(),this.up.crossVectors(this.right,this.u).normalize();let i=this.sample(t+65,this.ahead).sub(this.origin).dot(this.right);this.join=Ge(t,32,405),this.returning=1-Ge(e,4,500),this.pass=Ge(t,this.seaStart-610,this.seaStart)*(1-Ge(t,this.seaEnd,this.seaEnd+700)),this.bank=Sr(i*.132,-.84,.84)*this.join*(1-this.returning)*(1-this.pass),this.fold=this.join*(1-this.returning),this.echelon=Ge(t,this.seaEnd+670,this.seaEnd+1600)*(1-Ge(t,this.seaEnd+3530,this.seaEnd+4450)),this.diamond=Ge(t,this.seaEnd+4600,this.seaEnd+5330)*Ge(e,1250,2200)}placeJet(t){let e=t.v,i=t.lane,n=Math.abs(i),r=this.air,a=this.length-r,o=i*On(gm,10.6+1.4*this.pass,this.fold),c=this.fold,l=this.g.truckMeshes[t.i+1].displayCraft;e.deployed=Ge(t.s-this.split,0,32)*Ge(a,0,14);let h=e.deployed;l.scale.set((.53+.47*c)*(.39+.61*h),(.86+.14*c)*(.32+.68*h),(.56+.44*c)*(.57+.43*h));let u=On(-n*8.6,-i*7.2,this.echelon),d=On(u,n===1?-10:-3,this.diamond)*(1-this.pass),f=On(-t.lag,d,this.join)*(1-this.returning),m=this.bank*.64,x=this.fold*(n*1.2+this.diamond*(n===2?-3.5:0))*(1-this.pass);e.position.copy(this.origin).addScaledVector(this.right,o*Math.cos(m)).addScaledVector(this.up,x-o*Math.sin(m)).addScaledVector(this.u,f);let p=this.terrain.sampleSurface(e.position.x,e.position.z,this.surf),g=p.supportHeight+.84;if(r<120||a<100){let y=1-Ge(Math.min(r,a),0,100),_=On(.84,14,Ge(Math.min(r,a),0,95));e.position.y=On(e.position.y,g+_-.84,y)}e.position.y=Math.max(e.position.y,g),e.quaternion.setFromEuler(this.rot.set(this.pitch,this.yaw,this.bank)),e.altitude=e.position.y-p.supportHeight,e.overWater=p.isWater;for(let y of e.wheels)y.contactPoint.set(e.position.x-this.right.x*y.tx-this.u.x*2.8,p.supportHeight,e.position.z-this.right.z*y.tx-this.u.z*2.8),y.grounded=!1,y.inWater=e.overWater,y.sandFactor=p.sandFactor}setupUi(t){let e=this.g,i=e.hud;this.button=document.getElementById("btn-watch"),this.button.hidden=!1,this.button.addEventListener("click",()=>{this.button.blur(),e.audio.unlock(),this.watch(!this.watching)}),i.callbacks.onWatch=()=>this.watch(!this.watching),this.label=i.elPos.previousElementSibling,this.progress=document.getElementById("fly-progress"),this.title=document.getElementById("fly-title"),this.caption=document.getElementById("fly-caption"),this.info=document.getElementById("fly-info"),this.watch(t)}watch(t){let e=this.g,i=e.hud;if(t===this.watching)return;let n=this.watching===null;this.watching=t,t&&(e.marinaView=!1),this.waitForRelease=t&&i.applyPlayerControls(e.player),document.body.classList.toggle("observing",t),n||i._clearTouch(),this.info.hidden=!t,this.button.setAttribute("aria-pressed",String(t)),this.button.textContent=t?"\u81EA\u7531\u9A7E\u9A76":document.documentElement.classList.contains("phone")?"\u89C2\u8D5B":"\u89C2\u8D5B F",i.btnMode.hidden=i.btnReset.hidden=t,this.label.textContent=t?"\u9886\u8DD1":"\u6A21\u5F0F",i.elLap.previousElementSibling.textContent=t?"\u7F16\u961F\u5708\u6570":"\u8F66\u961F",i.elTime.previousElementSibling.textContent=t?"\u672C\u5708\u7528\u65F6":"\u822A\u5C55\u5708\u6570",e.dust.reset(),e.camInitialized=!1,e.camPitch=0,e.orbitZoom=1,e.hasUserAim=!1,e.harborView=!1,e.camShake=e.warpFovPunch=0,i.elToast.classList.remove("is-visible"),i.toastTimer=0,e.camYaw=t?0:Math.atan2(2*(e.player.quaternion.w*e.player.quaternion.y+e.player.quaternion.x*e.player.quaternion.z),1-2*(e.player.quaternion.x**2+e.player.quaternion.y**2)),i.setVehicleModeLabel(e.player.vehicleMode),i.setCameraLabel(t?Pu[this.view]:["\u5E7F\u89D2","\u4F4E\u7A7A","\u9AD8\u7A7A","\u8231\u9996"][e.camModeIdx]),t?(i.elHint.classList.remove("is-faded"),i.elHint.textContent="C \u6362\u673A\u4F4D\u3000\xB7\u3000\u62D6\u52A8\u73AF\u89C6\u3000\xB7\u3000F \u81EA\u7531\u9A7E\u9A76"):(i.elHint.classList.toggle("is-faded",i.hasDriven),n||i.showToast(document.documentElement.classList.contains("phone")?"\u5DF2\u56DE\u5230\u81EA\u7531\u9A7E\u9A76":"\u81EA\u7531\u9A7E\u9A76 \xB7 F \u968F\u65F6\u8FD4\u56DE\u89C2\u8D5B",1.5)),e.hudTime=1}cycleCamera(){this.view=(this.view+1)%Pu.length,this.g.camYaw=this.g.camPitch=0,this.g.orbitZoom=1,this.g.hud.setCameraLabel(Pu[this.view])}camera(t){let e=this.g,i=e.camera;this.look.set(0,0,0);for(let _ of this.pilots)this.look.addScaledVector(_.position,.2);let n=this.yaw;if(!this.flying){let _=this.track.getSampleAt(this.distance/this.track.totalLength);n=Math.atan2(_.tx,_.tz)}let r=this.flying?1-this.fold:1,a=this.view,o=e.zoomFocus||0;this.look.lerp(this.pilots[2].position,o);let c=(e.rearView?Math.PI:[0,1.14,-.15,Math.PI-.28][a])+e.camYaw,l=n+c,h=Sr([.32+.029*r-.094*this.pass,.23,1.18,.21][a]+e.camPitch,.045,1.49),u=0;for(let _ of this.pilots)u=Math.max(u,_.position.distanceTo(this.look));let d=On(34,23,r),f=Math.max(d,u*1.94+2),m=a===0||a===3?1.07:1.21,x=Math.max(1,1.58/i.aspect),p=On(f*m*[1,1.04,1.39,1.07][a],this.flying?21:16,o)*e.orbitZoom*x,g=h+(this.flying?this.pitch:0)*Math.cos(c)*.64;this.cam.set(-Math.sin(l)*Math.cos(g),Math.sin(g),-Math.cos(l)*Math.cos(g)).multiplyScalar(p).add(this.look),this.cam.y=Math.max(this.cam.y,Math.max(0,this.terrain.getHeight(this.cam.x,this.cam.z))+1.35),this.terrain.field.clipCamera(this.look,this.cam),this.look.y+=p*(a===2?.02:.041);let y=e.camInitialized?1-Math.exp(-t*9):1;this.lastLook||(this.lastLook=new an),e.camPos.add(this.look).sub(this.lastLook).lerp(this.cam,y),this.lastLook.copy(this.look),e.camPos.y=Math.max(e.camPos.y,Math.max(0,this.terrain.getHeight(e.camPos.x,e.camPos.z))+1.15),e.camInitialized=!0,i.position.copy(e.camPos),i.lookAt(this.look),i.fov=53-o*13,i.updateProjectionMatrix(),e.sunLight.position.copy(this.look).addScaledVector(this.terrain.sunDirection,175),e.sunLight.target.position.copy(this.look),e.sunLight.target.updateMatrixWorld(),this.terrain.skyMesh.position.copy(i.position)}render(){let t=this.air;this.terrain.squadWake.value=this.flying?.77*this.pass*(1-Ge(this.origin.y,3.6,8)):0,this.trails.render(this.g.camera,this.pilots,this.flying?Ge(t,38,165)*Ge(this.length-t,75,270)*(.92-.72*this.pass):0)}get phase(){return this.flying?this.air<385?"\u53D8\u5F62\u8D77\u98DE":this.length-this.air<1100?"\u8FD4\u573A\u964D\u843D":this.pass>.67?"\u6D77\u9762\u4F4E\u98DE":this.echelon>.5?"\u659C\u5217\u7F16\u961F":this.diamond>.5?"\u53CC\u96C1\u7F16\u961F":"F-22 \u6954\u5F62\u7F16\u961F":"\u4E94\u8F66\u7ADE\u901F"}get focus(){return this.watching?this.pilots[2]:this.g.player}hud(){let t=this.g.hud,e=this.winner||this.leader;t.elPos.textContent=this.watching?"#"+e.number:"\u81EA\u7531",this.label.textContent=this.watching?this.flying?"\u5934\u540D":"\u9886\u8DD1":"\u6A21\u5F0F",t.elLap.textContent=String(this.cycle).padStart(2,"0"),t.elTime.textContent=Ha(this.time),this.watching||(t.elLap.textContent=this.phase,t.elTime.textContent=String(this.cycle).padStart(2,"0")),this.title.textContent=this.phase;let i=this.flying?this.length-this.air:this.split-e.s,n=i>1e3?(i/1e3).toFixed(2)+" km":Math.ceil(i)+" m";this.caption.textContent=(this.flying?"\u8DDD\u8FD4\u573A ":"\u8DDD\u8D77\u98DE ")+n,this.progress.style.transform="scaleX("+Sr(e.v.raceProgress-this.cycle+1,0,1)+")",this.watching&&(t.elGear.textContent=this.flying?"\u7F16\u961F":"\u7ADE\u901F",t.elSpeed.textContent=String(this.flying?Math.round(this.speed*3.6):e.v.speedKmh).padStart(3,"0"))}state(){return{observing:this.watching,lap:this.cycle,time:this.time,phase:this.phase,split:this.split,distance:this.distance,air:this.air,length:this.length,previous:this.previous,entrants:this.racers.map(t=>({number:t.number,road:Math.min(t.s,this.split),takeoff:t.cross,ship:t.v.flightMode,position:t.v.position.toArray(),speed:t.v.speedKmh}))}}};var Hn=3450,ai=280,iM=[new A(-180,0,1080),new A(-180,0,580),new A(-110,0,140),new A(-280,0,-340),new A(-680,0,-760),new A(-340,0,-1380),new A(440,0,-1580),new A(1140,0,-1180),new A(1460,0,-480),new A(1340,0,260),new A(1180,0,1020),new A(480,0,1520),new A(-360,0,1440),new A(-1240,0,920),new A(-1480,0,40),new A(-920,0,620),new A(-420,0,1060)],Al=class{constructor(){this.curve=new fn(iM,!0,"catmullrom",.46),this.sampleCount=720,this.samples=[],this.totalLength=this.curve.getLength(),this.trackHalfWidth=34,this.checkpointCount=14,this.checkpoints=[],this._buildSamples(),this._buildCheckpoints(),this._buildDistanceField()}_buildSamples(){let t=this.sampleCount;for(let e=0;e<t;e++){let i=e/t,n=this.curve.getPointAt(i),r=this.curve.getTangentAt(i).normalize(),a=-r.z,o=r.x;this.samples.push({t:i,x:n.x,z:n.z,tx:r.x,tz:r.z,rx:a,rz:o,curvature:0,whoops:0,jump:0})}for(let e=0;e<t;e++){let i=this.samples[(e-2+t)%t],n=this.samples[e],r=this.samples[(e+2)%t],a=i.tx*r.tz-i.tz*r.tx;n.curvature=Qt.clamp(a*2.5,-1,1);let o=this._smoothWindow(n.t,.015,.055,.012),c=this._smoothWindow(n.t,.78,.86,.015);n.whoops=Math.max(o,c);let l=this._bell(n.t,.28,.018)*11.5,h=this._bell(n.t,.68,.018)*10.5;n.jump=l+h}}_smoothWindow(t,e,i,n){if(t<e||t>i)return 0;let r=Math.min(1,(t-e)/n),a=Math.min(1,(i-t)/n),o=Math.min(r,a);return o*o*(3-2*o)}_bell(t,e,i){let n=Math.abs(t-e);return n>.5&&(n=1-n),Math.exp(-(n*n)/(2*i*i))}_buildCheckpoints(){for(let t=0;t<this.checkpointCount;t++){let e=t/this.checkpointCount,i=this.getSampleAt(e);this.checkpoints.push({index:t,t:e,x:i.x,z:i.z,tx:i.tx,tz:i.tz,rx:i.rx,rz:i.rz,isStartFinish:t===0})}}_buildDistanceField(){this.field=new Float32Array(ai*ai*5),this.nearest=new Uint16Array(ai*ai);let t=Hn*2/(ai-1),e=this.samples,i=e.length;for(let n=0;n<ai;n++){let r=-Hn+n*t;for(let a=0;a<ai;a++){let o=-Hn+a*t,c=1/0,l=0;for(let p=0;p<i;p+=4){let g=o-e[p].x,y=r-e[p].z,_=g*g+y*y;_<c&&(c=_,l=p)}for(let p=-5;p<=5;p++){let g=(l+p+i)%i,y=o-e[g].x,_=r-e[g].z,v=y*y+_*_;v<c&&(c=v,l=g)}this.nearest[n*ai+a]=l;let h=e[l],u=o-h.x,d=r-h.z,f=Math.sqrt(c),m=u*h.rx+d*h.rz,x=(n*ai+a)*5;this.field[x]=f,this.field[x+1]=m,this.field[x+2]=h.curvature,this.field[x+3]=h.whoops,this.field[x+4]=h.jump}}}queryField(t,e,i={dist:999,offset:0,curvature:0,whoops:0,jump:0}){let n=(t+Hn)/(Hn*2)*(ai-1),r=(e+Hn)/(Hn*2)*(ai-1),a=Math.max(0,Math.min(ai-2,Math.floor(n))),o=Math.max(0,Math.min(ai-2,Math.floor(r))),c=Math.max(0,Math.min(1,n-a)),l=Math.max(0,Math.min(1,r-o)),h=this.field,u=(o*ai+a)*5,d=u+5,f=u+ai*5,m=f+5,x=(1-c)*(1-l),p=c*(1-l),g=(1-c)*l,y=c*l;return i.dist=h[u]*x+h[d]*p+h[f]*g+h[m]*y,i.offset=h[u+1]*x+h[d+1]*p+h[f+1]*g+h[m+1]*y,i.curvature=h[u+2]*x+h[d+2]*p+h[f+2]*g+h[m+2]*y,i.whoops=h[u+3]*x+h[d+3]*p+h[f+3]*g+h[m+3]*y,i.jump=h[u+4]*x+h[d+4]*p+h[f+4]*g+h[m+4]*y,i}roadLengthAt(t,e){let i=r=>Math.min(ai-1,Math.max(0,Math.round((r+Hn)*(ai-1)/(2*Hn)))),n=this.samples[this.nearest[i(e)*ai+i(t)]];return n.t*this.totalLength+(t-n.x)*n.tx+(e-n.z)*n.tz}getSampleAt(t){let e=(t%1+1)%1,i=e*this.sampleCount,n=Math.floor(i)%this.sampleCount,r=(n+1)%this.sampleCount,a=i-Math.floor(i),o=this.samples[n],c=this.samples[r],l=o.tx+(c.tx-o.tx)*a,h=o.tz+(c.tz-o.tz)*a,u=Math.hypot(l,h)||1,d=l/u,f=h/u;return{t:e,x:o.x+(c.x-o.x)*a,z:o.z+(c.z-o.z)*a,tx:d,tz:f,rx:-f,rz:d,curvature:o.curvature+(c.curvature-o.curvature)*a}}findNearestT(t,e,i=-1){let n=this.samples,r=n.length,a=0,o=1/0;if(i>=0){let c=Math.floor((i%1+1)%1*r);for(let l=-42;l<=42;l++){let h=(c+l+r)%r,u=t-n[h].x,d=e-n[h].z,f=u*u+d*d;f<o&&(o=f,a=h)}if(o<520*520)return n[a].t}for(let c=0;c<r;c++){let l=t-n[c].x,h=e-n[c].z,u=l*l+h*h;u<o&&(o=u,a=c)}return n[a].t}getStartGrid(t){let e=Math.floor(t/2),i=t%2===0?-1:1,n=(1-(.002+e*.0018))%1,r=this.getSampleAt(n),a=i*7.2;return{x:r.x+r.rx*a,z:r.z+r.rz*a,yaw:Math.atan2(r.tx,r.tz),t:n}}};var Cl=null;function nM(s,t="#DCE0E6"){let n=document.createElement("canvas"),r=document.createElement("canvas"),a=document.createElement("canvas");n.width=r.width=a.width=512,n.height=r.height=a.height=256;let o=n.getContext("2d"),c=r.getContext("2d"),l=a.getContext("2d");o.fillStyle=t,o.fillRect(0,0,512,256),c.fillStyle="#383838",c.fillRect(0,0,512,256),l.fillStyle="#909090",l.fillRect(0,0,512,256);let h=4807,u=()=>(h=h*16807%2147483647)/2147483647,d=[[0,0,512*.34,256,224,52],[512*.34,0,512*.17,256,234,46],[512*.51,0,512*.17,256,228,50],[512*.68,0,512*.32,256,236,44]];for(let[g,y,_,v,b,S]of d)o.fillStyle=`rgba(${b}, ${b+3}, ${b+7}, 0.28)`,o.fillRect(g,y,_,v),c.fillStyle=`rgb(${S}, ${S}, ${S})`,c.fillRect(g,y,_,v);for(let g=0;g<1400;g++){let y=u()*512,_=u()*256,v=24+u()*140;o.fillStyle=u()<.5?"rgba(255,255,255,0.08)":"rgba(24,30,38,0.06)",o.fillRect(y,_,v,1.1);let b=35+Math.floor(u()*48);c.fillStyle=`rgba(${b},${b},${b},0.25)`,c.fillRect(y,_,v,1.2);let S=128+Math.floor((u()-.5)*44);l.fillStyle=`rgba(${S},${S},${S},0.3)`,l.fillRect(y,_,v,1)}for(let g of[512*.34,512*.51,512*.68])o.fillStyle="rgba(19, 23, 30, 0.72)",o.fillRect(g-1,256*.06,2,256*.88),l.fillStyle="#181818",l.fillRect(g-1,256*.06,2.5,256*.88);o.fillStyle="rgba(24, 30, 38, 0.55)",o.font="900 32px Bahnschrift, Impact, Arial Narrow, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(s,512*.2,256*.44);let f=o.createLinearGradient(0,256*.78,0,256);f.addColorStop(0,"rgba(201, 163, 129, 0)"),f.addColorStop(1,"rgba(178, 139, 110, 0.36)"),o.fillStyle=f,o.fillRect(0,256*.78,512,256*.22);let m=new Ne(n);m.colorSpace=Ee,m.anisotropy=4;let x=new Ne(r);x.anisotropy=4;let p=new Ne(a);return p.anisotropy=4,{map:m,roughnessMap:x,bumpMap:p}}function sM(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#181E27",e.fillRect(0,0,256,256);let i=20,n=256/i;for(let a=0;a<i;a++){let o=a*n;e.fillStyle="#242C37",e.fillRect(0,o+1,256,n-3),e.fillStyle="#0B0F15",e.fillRect(0,o+n-2,256,2),e.fillStyle="rgba(220, 232, 245, 0.14)",e.fillRect(0,o+1,256,1.4)}let r=new Ne(t);return r.colorSpace=Ee,r}function xm(s,t,e,i){let n=new jt,r=[],a=[];for(let l=0;l<t.length;l++){let h=s[t[l]];r.push(h[0],h[1],h[2]),a.push((h[2]+2.65)/5.3,(h[1]-.3)/1.72)}n.setAttribute("position",new Ot(r,3)),n.setAttribute("uv",new Ot(a,2)),n.computeVertexNormals();let o=new ae,c=new Q(n,e);if(c.castShadow=!0,c.receiveShadow=!0,o.add(c),i){let l=new li(new bi(n,16),i);o.add(l)}return o}function rM(){if(Cl)return Cl;let s=Jp(),t=sM(),e=.56,i=.23,n=[new ut(e*.52,-i*.88),new ut(e*.72,-i*1.04),new ut(e*.9,-i*1.02),new ut(e*.99,-i*.84),new ut(e*1,-i*.35),new ut(e*1,i*.35),new ut(e*.99,i*.84),new ut(e*.9,i*1.02),new ut(e*.72,i*1.04),new ut(e*.52,i*.88)],r=new Ms(n,24);r.rotateZ(Math.PI/2);let a=new vs;a.moveTo(-2.54,.44),a.lineTo(-2.5,1.24),a.lineTo(1.56,1.24),a.lineTo(2.54,.92),a.lineTo(2.58,.64),a.lineTo(2.38,.4),a.lineTo(2.26,.4),a.lineTo(2.04,.92),a.lineTo(1.12,.92),a.lineTo(.88,.34),a.lineTo(-.82,.34),a.lineTo(-1.06,.92),a.lineTo(-1.98,.92),a.lineTo(-2.22,.42),a.closePath();let o=new lr(a,{depth:.14,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:1}),c=o.attributes.uv,l=o.attributes.position;for(let p=0;p<c.count;p++)c.setXY(p,(l.getX(p)+2.58)/5.18,(l.getY(p)-.34)/.94);c.needsUpdate=!0,o.translate(0,0,-.07),o.rotateY(-Math.PI/2);let h=new bi(o,20),u=new vs;u.moveTo(-.74,0),u.lineTo(-.48,.56),u.lineTo(.48,.56),u.lineTo(.74,0),u.lineTo(.58,0),u.lineTo(.38,.42),u.lineTo(-.38,.42),u.lineTo(-.58,0),u.closePath();let d=new lr(u,{depth:.14,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:1});d.translate(0,0,-.07),d.rotateY(-Math.PI/2);let f=new bi(d,22);class m extends Ei{getPoint(g){let _=g*Math.PI*2*7.5,v=.068;return new A(Math.cos(_)*v,Math.sin(_)*v,g)}}let x=new _s(new m,44,.016,6,!1);return Cl={tireTex:s,vaultTex:t,tireCarcassGeo:r,lowerFlankGeo:o,lowerFlankEdges:h,flareGeo:d,flareEdges:f,coilSpringGeo:x},Cl}var vm=[{number:"480",steel:"#E2E6EC",pureHex:14475752,accent:ti.ACCENT},{number:"14",steel:"#BB4935",pureHex:12795949,accent:ti.SAND_BASE},{number:"77",steel:"#DD9A46",pureHex:14718013,accent:ti.HIGHLIGHT},{number:"92",steel:"#E6E4DC",pureHex:15525854,accent:ti.ACCENT},{number:"31",steel:"#60A4BD",pureHex:5875397,accent:ti.HIGHLIGHT},{number:"06",steel:"#415D81",pureHex:4286357,accent:ti.HIGHLIGHT}],Va=new A(0,0,1),Il=class{constructor(t,e=0){this.physics=t,this.finish=vm[e%vm.length],this.assets=rM(),this.group=new ae,this.wheelNodes=[],this.flameCones=[],this.rearAxleMesh=null,this.rearDiffMesh=null,this.driveshaftMesh=null,this.brakeLightMat=null,this.flameMat=null,this._buildMaterials(),this._buildCyberExoskeleton(),this._buildWheelsAndSuspension()}_buildMaterials(){let t=this.assets,e=nM(this.finish.number,this.finish.steel),i=jp(this.finish.number,this.finish.accent);this.silverSideMat=new Xe({map:e.map,roughnessMap:e.roughnessMap,bumpMap:e.bumpMap,bumpScale:.022,metalness:.92,roughness:.16,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.85,flatShading:!0}),this.silverPureMat=new Xe({color:this.finish.pureHex,roughnessMap:e.roughnessMap,bumpMap:e.bumpMap,bumpScale:.024,metalness:.94,roughness:.13,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:2,flatShading:!0}),this.silverEdgeMat=new ji({color:16054524,transparent:!0,opacity:.42}),this.darkEdgeMat=new ji({color:11062244,transparent:!0,opacity:.28}),this.glassMat=new Xe({color:1450542,metalness:.55,roughness:.06,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,transparent:!0,opacity:.76,flatShading:!0}),this.matteObsidianMat=new Xe({color:1383203,metalness:.48,roughness:.34,clearcoat:.5,clearcoatRoughness:.22,envMapIntensity:1.25,flatShading:!0}),this.vaultMat=new Xe({map:t.vaultTex,bumpMap:t.vaultTex,bumpScale:.04,metalness:.72,roughness:.28,clearcoat:.75,clearcoatRoughness:.12,envMapIntensity:1.4}),this.steelMat=new Xe({color:2041650,metalness:.82,roughness:.26,clearcoat:.6,envMapIntensity:1.4}),this.chromeMat=new Xe({color:15922680,metalness:.98,roughness:.08,clearcoat:1,envMapIntensity:2.1}),this.shockMat=new Xe({color:kn.ACCENT,metalness:.7,roughness:.24,clearcoat:.8,envMapIntensity:1.45}),this.tireMat=new re({map:t.tireTex.map,bumpMap:t.tireTex.bumpMap,bumpScale:.14,roughness:.86,metalness:.04}),this.rubberMat=new re({color:"#191D24",roughness:.88,metalness:.05}),this.plateMat=new re({map:i,roughness:.45,metalness:.28}),this.frontBladeMat=new Ie({color:16317439,toneMapped:!1}),this.brakeLightMat=new Ie({color:16726820,toneMapped:!1}),this.cockpitGlowMat=new Ie({color:10406120,toneMapped:!1}),this.flameMat=new we({transparent:!0,depthWrite:!1,blending:di,side:le,uniforms:{uColor:{value:new Bt("#DCEEF8")},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vV = -mv.xyz;
          vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
          float fade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
          float a = edge * fade * uOpacity;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(uColor, a);
        }
      `})}_buildCyberExoskeleton(){let t=this.group,e=this.assets,i=new Q(new Yt(1.72,.28,4.42),this.matteObsidianMat);i.position.set(0,.36,.02),i.castShadow=!0,i.receiveShadow=!0,t.add(i);let n=new Q(new Yt(2.08,.32,.44),this.matteObsidianMat);n.position.set(0,.52,2.42),n.rotation.x=.12,n.castShadow=!0,t.add(n),t.add(new li(new bi(n.geometry,20),this.darkEdgeMat).translateY(.52).translateZ(2.42));let r=new Q(new Yt(1.42,.08,.72),this.chromeMat);r.position.set(0,.32,2.38),r.rotation.x=-.45,t.add(r);let a=new Q(new Yt(2.12,.34,.36),this.matteObsidianMat);a.position.set(0,.48,-2.44),a.castShadow=!0,t.add(a);for(let L of[-1,1]){let z=new ae;z.position.set(L*1.01,0,0);let U=new Q(e.lowerFlankGeo,this.silverSideMat);U.castShadow=!0,U.receiveShadow=!0,z.add(U,new li(e.lowerFlankEdges,this.silverEdgeMat)),t.add(z);let X=new Q(new Yt(.14,.14,1.72),this.matteObsidianMat);X.position.set(L*1.07,.36,.03),t.add(X);for(let G of[1.58,-1.52]){let F=new ae;F.position.set(L*1.11,.4,G);let $=new Q(e.flareGeo,this.matteObsidianMat);$.castShadow=!0,F.add($,new li(e.flareEdges,this.darkEdgeMat)),t.add(F)}let k=new Q(new ni(.13,.24,3),this.matteObsidianMat);k.rotation.z=L*-Math.PI/2,k.position.set(L*1.14,1.24,1.24),t.add(k)}let o=[[1.03,.94,2.54],[-1.03,.94,2.54],[1.06,1.24,1.56],[-1.06,1.24,1.56],[.78,1.94,.22],[-.78,1.94,.22],[.86,1.68,-.78],[-.86,1.68,-.78],[1.04,1.24,-2.52],[-1.04,1.24,-2.52],[1.06,1.24,-2.52],[-1.06,1.24,-2.52],[1.05,.54,-2.56],[-1.05,.54,-2.56],[1.03,.64,2.58],[-1.03,.64,2.58],[.84,1.66,-.76],[-.84,1.66,-.76],[.9,1.23,-2.48],[-.9,1.23,-2.48],[1.05,1.24,-.78],[-1.05,1.24,-.78]],c=[0,3,1,0,2,3,14,1,15,14,0,1,8,12,13,8,13,9,20,8,6,6,18,16,6,8,18,21,7,9,7,19,9,7,17,19];t.add(xm(o,c,this.silverPureMat,this.silverEdgeMat));let l=new Q(new Yt(1.56,.24,.44),this.matteObsidianMat);l.position.set(0,1.18,.92),t.add(l);let h=new Q(new Yt(.46,.24,.04),this.cockpitGlowMat);h.position.set(0,1.28,.72),t.add(h);let u=new Q(new Yt(1.52,.025,.03),this.cockpitGlowMat);u.position.set(0,1.26,1.08),t.add(u);for(let L of[-.42,.42]){let z=new Q(new Yt(.44,.62,.14),this.steelMat);z.position.set(L,1.24,.02),z.rotation.x=-.18,t.add(z)}let d=[[.98,1.26,1.54],[-.98,1.26,1.54],[.76,1.95,.22],[-.76,1.95,.22],[.84,1.69,-.77],[-.84,1.69,-.77],[1.05,1.25,1.46],[1.05,1.25,-.76],[.78,1.92,.22],[.86,1.67,-.76],[-1.05,1.25,1.46],[-1.05,1.25,-.76],[-.78,1.92,.22],[-.86,1.67,-.76]],f=[0,3,1,0,2,3,2,5,3,2,4,5,6,7,9,6,9,8,10,12,13,10,13,11];t.add(xm(d,f,this.glassMat,this.darkEdgeMat));let m=new A(.92,1.29,1.5),x=new A(.76,1.9,.28),p=new A().subVectors(x,m),g=new Q(new Yt(.05,.035,p.length()),this.matteObsidianMat);g.position.copy(m).add(x).multiplyScalar(.5),g.quaternion.setFromUnitVectors(Va,p.normalize()),t.add(g);let y=[[.84,1.65,-.78],[-.84,1.65,-.78],[.9,1.22,-2.48],[-.9,1.22,-2.48]],_=new jt;_.setAttribute("position",new Ot([...y[0],...y[3],...y[1],...y[0],...y[2],...y[3]],3)),_.setAttribute("uv",new Ot([0,0,1,1,1,0,0,0,0,1,1,1],2)),_.computeVertexNormals();let v=new Q(_,this.vaultMat);v.receiveShadow=!0,t.add(v,new li(new bi(_,15),this.darkEdgeMat));let b=new Q(new Yt(1.38,.06,.1),this.matteObsidianMat);b.position.set(0,1.98,.24),t.add(b);let S=new Q(new Yt(1.3,.032,.03),this.frontBladeMat);S.position.set(0,1.98,.295),t.add(S);let M=new Q(new Yt(2.08,.08,.07),this.matteObsidianMat);M.position.set(0,.94,2.56),t.add(M);let E=new Q(new Yt(2.04,.044,.045),this.frontBladeMat);E.position.set(0,.94,2.592),t.add(E);let C=new Q(new Yt(2.08,.095,.07),this.matteObsidianMat);C.position.set(0,1.21,-2.53),t.add(C);let w=new Q(new Yt(2.04,.052,.05),this.brakeLightMat);w.position.set(0,1.21,-2.568),t.add(w);let I=new Q(new Yt(.62,.21,.04),this.plateMat);I.position.set(0,.52,-2.62),t.add(I);let D=new ni(.11,1.15,10,1,!0);D.rotateX(-Math.PI/2),D.translate(0,0,-.58);for(let L of[-.52,.52]){let z=new Q(new Yt(.24,.08,.14),this.steelMat);z.position.set(L,.34,-2.56),t.add(z);let U=new Q(D,this.flameMat);U.position.set(L,.34,-2.64),t.add(U),this.flameCones.push(U)}}_createCyberWheel(t=!0){let e=this.assets,i=new ae,n=new Q(e.tireCarcassGeo,this.tireMat);n.castShadow=!0,n.receiveShadow=!0,i.add(n);let r=new Yt(.11,.07,.12),a=.56;for(let d=0;d<16;d++){let f=d/16*Math.PI*2,m=Math.cos(f)*a,x=Math.sin(f)*a;for(let p of[-1,1]){let g=new Q(r,this.rubberMat);g.position.set(p*.15,m,x),g.rotation.x=f,i.add(g)}}let o=t?1:-1,c=new ue(.32,.32,.34,7);c.rotateZ(Math.PI/2),i.add(new Q(c,this.matteObsidianMat));let l=new Yt(.055,.33,.095);for(let d=0;d<7;d++){let f=d/7*Math.PI*2,m=new Q(l,this.steelMat);m.position.set(o*.16,Math.cos(f)*.18,Math.sin(f)*.18),m.rotation.x=f,i.add(m)}let h=new ue(.115,.13,.075,7);h.rotateZ(Math.PI/2);let u=new Q(h,this.chromeMat);return u.position.x=o*.185,i.add(u),i}_buildWheelsAndSuspension(){let t=this.assets,e=[{x:1.15,y:.26,z:1.58,front:!0,left:!0},{x:-1.15,y:.26,z:1.58,front:!0,left:!1},{x:1.16,y:.26,z:-1.52,front:!1,left:!0},{x:-1.16,y:.26,z:-1.52,front:!1,left:!1}];for(let r=0;r<4;r++){let a=e[r],o=a.left?1:-1,c=new ae;c.position.set(a.x,a.y-.5,a.z),this.group.add(c);let l=this._createCyberWheel(a.left);c.add(l);let h=a.front?new A(o*.42,.16,a.z):new A(o*.62,.18,-.34),u=new Yt(.11,.1,1);u.translate(0,0,.5);let d=new Q(u,this.steelMat);d.position.copy(h),this.group.add(d);let f=new A(o*.72,.88,a.z),m=new ae;m.position.copy(f),m.add(new Q(t.coilSpringGeo,this.shockMat));let x=new ue(.024,.024,1,8);x.rotateX(Math.PI/2),x.translate(0,0,.5),m.add(new Q(x,this.chromeMat)),this.group.add(m),this.wheelNodes.push({mount:a,steerPivot:c,spinGroup:l,armMesh:d,armPivotLocal:h,shockGroup:m,shockTopLocal:f,sideSign:o})}let i=new ue(.072,.072,1,10);i.rotateX(Math.PI/2),i.translate(0,0,.5),this.rearAxleMesh=new Q(i,this.steelMat),this.group.add(this.rearAxleMesh),this.rearDiffMesh=new Q(new Qi(.2,1),this.chromeMat),this.group.add(this.rearDiffMesh);let n=new ue(.042,.042,1,8);n.rotateX(Math.PI/2),n.translate(0,0,.5),this.driveshaftMesh=new Q(n,this.chromeMat),this.group.add(this.driveshaftMesh)}sync(t){let e=this.physics;if(this.brakeLightMat&&this.brakeLightMat.color.setHex(e.braking?16736834:15215384),this.flameMat)if(e.boosting){let f=.72+Math.sin(t*75)*.24;this.flameMat.uniforms.uOpacity.value=.72*f;for(let m of this.flameCones)m.scale.set(.9+Math.random()*.2,.9+Math.random()*.2,.75+Math.random()*.65)}else this.flameMat.uniforms.uOpacity.value=0;let i=new A,n=-.25,r=-.25;for(let f=0;f<4;f++){let m=e.wheels[f],x=this.wheelNodes[f],p=x.mount,g=p.y-(e.truckRestLength-m.truckCompression);f===2&&(n=g),f===3&&(r=g),x.steerPivot.position.set(p.x,g,p.z),x.steerPivot.rotation.y=p.front?e.truckSteerAngle:0,x.spinGroup.rotation.x=m.spinAngle,i.set(p.x-x.sideSign*.24-x.armPivotLocal.x,g-x.armPivotLocal.y,p.z-x.armPivotLocal.z);let y=i.length();y>.05&&(i.divideScalar(y),x.armMesh.quaternion.setFromUnitVectors(Va,i),x.armMesh.scale.set(1,1,y)),i.set(p.x-x.sideSign*.28-x.shockTopLocal.x,g+.06-x.shockTopLocal.y,p.z-x.shockTopLocal.z);let _=i.length();_>.05&&(i.divideScalar(_),x.shockGroup.quaternion.setFromUnitVectors(Va,i),x.shockGroup.scale.set(1,1,_))}let a=1.16-.24,o=-1.16+.24,c=-1.52;this.rearAxleMesh.position.set(a,n,c),i.set(o-a,r-n,0);let l=i.length();l>.1&&(i.divideScalar(l),this.rearAxleMesh.quaternion.setFromUnitVectors(Va,i),this.rearAxleMesh.scale.set(1,1,l));let h=(n+r)*.5;this.rearDiffMesh.position.set(0,h,c);let u=new A(0,.24,-.18);this.driveshaftMesh.position.copy(u),i.set(0,h-u.y,c-u.z);let d=i.length();d>.1&&(i.divideScalar(d),this.driveshaftMesh.quaternion.setFromUnitVectors(Va,i),this.driveshaftMesh.scale.set(1,1,d))}};function aM(s="#E4F4FA"){return new we({transparent:!0,depthWrite:!1,blending:di,side:le,uniforms:{uColor:{value:new Bt(s)},uOpacity:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = -mv.xyz;
        vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        float fade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float a = edge * fade * uOpacity;
        if (a <= 0.004) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `})}var Ga=class{constructor(t,e=0){this.physics=t,this.root=new ae,this.chassis=new ae;let i=bl().clone();i.rotation.set(0,Math.PI/2,0),i.scale.setScalar(.074),i.position.set(0,.56,.15),this.chassis.add(i),this.flameMat=aM("#DCEFF8"),this.flameCones=[];let n=new ni(.22,2.2,12,1,!0);n.rotateX(-Math.PI/2),n.translate(0,0,-1.1);for(let a of[-.62,0,.62]){let o=new Q(n,this.flameMat);o.position.set(a,.48,-2.51),this.chassis.add(o),this.flameCones.push(o)}this.brakeLightMat=new Ie({color:"#F24830",transparent:!0,opacity:.25,toneMapped:!1});let r=new Q(new Yt(1.42,.039,.06),this.brakeLightMat);r.position.set(0,.55,-2.52),this.chassis.add(r),this.root.add(this.chassis),this.truckVisual=new Il(t,e),this.truckVisual.group.visible=t.vehicleMode==="truck",this.chassis.visible=t.vehicleMode!=="truck",this.root.add(this.truckVisual.group)}sync(t){let e=this.physics;this.root.position.copy(e.position),this.root.quaternion.copy(e.quaternion);let i=e.vehicleMode==="truck";if(this.chassis.visible=!i&&!this.displayCraft?.loaded,this.displayCraft){let r=this.displayCraft.loaded&&e.deployed||0;this.displayCraft.visible=r>.005,this.truckVisual.group.scale.set(1-.69*r,1-.82*r,1-.4*r),this.truckVisual.group.visible=this.displayCraft.loaded?r<.995:i}else this.truckVisual.group.visible=i;if(this.truckVisual.group.visible){this.truckVisual.sync(t);return}if(this.displayCraft)return;this.brakeLightMat&&(this.brakeLightMat.opacity=e.braking?.95:.065);let n=Math.max(0,e.controls.throttle)*(e.boosting?1.65:.72)+(e.controls.ascend?.35:0);this.flameMat&&(this.flameMat.uniforms.uOpacity.value=n>.08?Math.min(.82,.2+n*.42):0);for(let r=0;r<this.flameCones.length;r++){let a=this.flameCones[r],o=.88+Math.sin(t*65+r*2.1)*.14,c=Math.max(.05,n*1.15*o);a.scale.set(.85+n*.2,.85+n*.2,c)}}};var oM=new A(0,0,1),cM=new A(1,0,0),Pl=class{constructor(t,e,i={}){this.physics=t,this.track=e,this.basePace=i.pace??.9,this.preferredLane=i.lane??0,this.lanePhase=i.phase??0,this.stuckTimer=0,this._bodyFwd=new A,this._bodyLeft=new A}update(t,e,i,n,r){let a=this.physics;if(a.controls.ascend=!1,a.controls.descend=!1,a.finished){a.controls.throttle=.25,a.controls.brake=0,a.controls.boost=!1;return}if(Math.abs(a.speed)<3){if(this.stuckTimer+=t,this.stuckTimer>4){let w=this.track.getSampleAt(a.trackT);a.reset(w.x,w.z,Math.atan2(w.tx,w.tz),r,a.trackT),this.stuckTimer=0;return}}else this.stuckTimer=Math.max(0,this.stuckTimer-t*2);this._bodyFwd.copy(oM).applyQuaternion(a.quaternion),this._bodyFwd.y=0,this._bodyFwd.normalize(),this._bodyLeft.copy(cM).applyQuaternion(a.quaternion),this._bodyLeft.y=0,this._bodyLeft.normalize();let o=Math.max(0,a.speed),c=.015+Math.min(.032,o*46e-5),l=this.track.getSampleAt(a.trackT+c),h=this.track.getSampleAt(a.trackT+c*1.8),u=this.preferredLane+Math.sin(e*.32+this.lanePhase)*3.8;for(let w of i){if(w===a)continue;let I=w.position.x-a.position.x,D=w.position.z-a.position.z,L=I*I+D*D;if(L<324&&L>.1&&I*this._bodyFwd.x+D*this._bodyFwd.z>-2){let U=I*this._bodyLeft.x+D*this._bodyLeft.z;u+=U>0?4.2:-4.2}}u=Math.max(-13,Math.min(13,u));let d=l.x+l.rx*u,f=l.z+l.rz*u,m=d-a.position.x,x=f-a.position.z,p=Math.hypot(m,x)||1,g=m/p,y=x/p,_=g*this._bodyLeft.x+y*this._bodyLeft.z,v=g*this._bodyFwd.x+y*this._bodyFwd.z,b=Math.atan2(_,Math.max(.15,v))*1.55;a.controls.steer=Math.max(-1,Math.min(1,b));let S=Math.max(Math.abs(l.curvature),Math.abs(h.curvature)),M=this.basePace,E=a.raceProgress-n;E>.08?M*=Math.max(.82,1-(E-.08)*.55):E<-.06&&(M*=Math.min(1.14,1+(-E-.06)*.65));let C=Qt.lerp(60,34,Math.min(1,S*1.1))*M;o<C?(a.controls.throttle=Math.min(1,.6+(C-o)*.07),a.controls.brake=0):o>C+6?(a.controls.throttle=.1,a.controls.brake=Math.min(.75,(o-C)*.08)):(a.controls.throttle=.5,a.controls.brake=0),a.altitude>7&&(a.controls.descend=!0),a.controls.boost=!a.finished&&S<.15&&Math.abs(b)<.22&&a.boostFuel>.52&&E<.03}};var _n=31,is=(_n-1)*2,Wa=Qt.smoothstep,Ll=class{constructor(t){this.history=Array.from({length:_n},()=>({pos:new A,side:new A,up:new A,power:0}));let e=(is+1)*4,i=new jt;this.coords=new Me(new Float32Array(e*3),3).setUsage(si),this.params=new Me(new Float32Array(e*3),3).setUsage(si),i.setAttribute("position",this.coords),i.setAttribute("aParam",this.params);let n=[];for(let a=0;a<2;a++)for(let o=0;o<is;o++){let c=(a*(is+1)+o)*2;n.push(c,c+1,c+2,c+2,c+1,c+3)}i.setIndex(n);let r=new we({transparent:!0,depthWrite:!1,side:le,forceSinglePass:!0,uniforms:{...Vi,uNoise:{value:t.noise},uTime:t.clock},vertexShader:`
        attribute vec3 aParam;
        varying vec3 vParam;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.);
          vParam=vec3(aParam.xy,aParam.z*smoothstep(1.6,4.3,-mv.z));
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:zn+`
        varying vec3 vParam;
        uniform sampler2D uNoise;
        uniform float uTime;
        void main(){
          vec2 uv=vec2(vParam.x*.083,vParam.y*1.62-uTime*.81);
          vec4 wind=texture2D(uNoise,uv);
          float across=vParam.x+.38*(wind.r-.5)+.14*(wind.b-.5);
          float opacity=(.68*exp(-across*across*6.)+.32*exp(-across*across*39.))
            *vParam.z*smoothstep(.21,.69,wind.r+.18*wind.a);
          gl_FragColor=vec4(mix(vec3(.99,1.,1.03),vec3(.112,.189,.283),uLight.x),opacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb=filmGrade(gl_FragColor.rgb);
        }`});this.mesh=new Q(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,t.scene.add(this.mesh),this.curve=Array.from({length:is+1},()=>new A),this.edge=new A,this.view=new A,this.reset()}reset(){this.size=this.first=this.thrust=this.phase=this.speed=0,this.mesh.visible=!1}record(t,e){let i=t.velocity.length();this.phase+=e*4.6,this.speed=i;let n=Wa(i,11,52)*(t.boosting?1:.32*Wa(i,44,98)*t.controls.throttle);this.thrust+=(n-this.thrust)*(1-Math.exp(-e*(n>this.thrust?19:6))),this.first=(this.first+_n-1)%_n;let r=this.history[this.first];r.side.set(1,0,0).applyQuaternion(t.quaternion),r.up.set(0,1,0).applyQuaternion(t.quaternion),r.pos.set(0,t.vehicleMode==="truck"?.39:.48,-2.34).applyQuaternion(t.quaternion).add(t.position),r.power=this.thrust,this.size=Math.min(_n,this.size+1)}update(t){let e=0;for(let r=0;r<this.size;r++)e=Math.max(e,this.history[(this.first+r)%_n].power);if(this.mesh.visible=e>.02&&this.size>2,!this.mesh.visible)return;let i=0,n=2*(this.size-1);for(let r=-1;r<=1;r+=2){for(let a=0;a<=is;a++){let o=Math.min(a,n)*.5,c=Math.floor(o),l=this.history[(this.first+c)%_n],h=this.history[(this.first+Math.min(c+1,this.size-1))%_n],u=o/(_n-1),d=u*(9.6+Math.min(19,this.speed*.16))+r*.23+Math.sin(u*19-this.phase)*.51,f=.16+1.04*(1-Math.exp(-u*7)),m=r*(1.22+3.58*u+f*Math.sin(d));this.curve[a].lerpVectors(l.pos,h.pos,o-c).addScaledVector(l.side,m).addScaledVector(l.up,.78*u+f*(.39-Math.cos(d)))}for(let a=0;a<=is;a++){let o=this.curve[a],c=a/is,h=this.history[(this.first+(a>>1))%_n].power*Wa(c,0,.088)*(1-Wa(c,.18,1))*Wa(n-a,0,5);this.view.subVectors(t.position,o),this.edge.subVectors(this.curve[Math.min(a+1,is)],this.curve[Math.max(a-1,0)]).cross(this.view).normalize().multiplyScalar(.142+1.28*c);for(let u=-1;u<=1;u+=2)this.coords.setXYZ(i,o.x+u*this.edge.x,o.y+u*this.edge.y,o.z+u*this.edge.z),this.params.setXYZ(i++,u,c,.58*h)}}this.coords.needsUpdate=this.params.needsUpdate=!0}},Dl=class{constructor(t){let e=new we({depthTest:!1,depthWrite:!1,transparent:!0,blending:Dn,uniforms:{...Vi,uFrame:{value:null},uNoise:{value:t.noise},uCenter:{value:new ut},uAspect:{value:1},uAge:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
      `,fragmentShader:`
        uniform float uAge,uAspect;
        uniform sampler2D uFrame,uNoise;
        uniform vec2 uCenter;
        uniform vec4 uLight;
        varying vec2 vUv;
        void main(){
          vec2 scale=vec2(uAspect,1.);
          vec2 q=(vUv-uCenter)*scale;
          float r=length(q);
          vec2 axis=q/max(.001,r);
          float t=uAge, strength=1.-smoothstep(.26,1.,t);
          float radius=.028+t*(1.47-.48*t);
          float d=r-radius;
          float w=.034+.077*t;
          if(abs(d)>w*3.6 && t>.36)discard;
          vec4 air=texture2D(uNoise,axis*.41+q*.32+vec2(.19,t*.3));
          float edge=(d+.041*(air.r-.5))/w;
          float wave=exp(-edge*edge*1.31)*edge*2.12;
          float lens=wave-.42*exp(-pow(abs(edge+1.33),2.)*6.);
          vec2 uv=vUv+axis/scale*lens*strength*.026;
          vec3 col=texture2D(uFrame,uv).rgb;
          float mist=(.104*exp(-edge*edge*3.)+.33*exp(-abs(edge+.94)*1.45))
            *smoothstep(.14,.72,air.r+.22*air.b);
          mist+=.15*(1.-smoothstep(0.,.36,t))*smoothstep(.01,.54,r);
          vec3 steam=mix(vec3(.93,.97,1.),vec3(.71,.82,.94),uLight.x);
          gl_FragColor=vec4(mix(col,steam,mist*strength),1.);
        }`}),i=this.mesh=new Q(new hi(2,2),e);i.renderOrder=9999,i.frustumCulled=!1,this.point=new A,i.onBeforeRender=n=>{let r=n.domElement.width,a=n.domElement.height,o=e.uniforms.uFrame;(o.value?.image.width!==r||o.value?.image.height!==a)&&(o.value?.dispose(),o.value=new jr(r,a),o.value.magFilter=o.value.minFilter=Fe),n.copyFramebufferToTexture(o.value)},t.scene.add(i),this.reset()}reset(){this.age=1,this.mesh.visible=!1}fire(){this.age=0}update(t,e,i){if(this.age>=1)return;this.age=Math.min(1,this.age+t/.46),this.mesh.visible=this.age<1,i.updateMatrixWorld(),this.point.copy(e.position).project(i);let n=this.mesh.material.uniforms;n.uCenter.value.set(.5+Qt.clamp(this.point.x,-.32,.32)*.5,.5+Qt.clamp(this.point.y,-.42,.24)*.5),n.uAspect.value=i.aspect,n.uAge.value=this.age}};var kt=Math.random,ns=Qt.smoothstep,Xa=Math.PI*2,br=0,qa=1,Lu=2,Du=3,Fu=4,lM=5,Fl=520,Nu=1220,Uu=380;function hM(s){let t=new va;t.setAttribute("position",new Ot([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=new ya(new Float32Array((Fl+Nu+Uu)*12),12).setUsage(si);["aCenter","aFlow","aLife"].forEach((r,a)=>t.setAttribute(r,new Cn(e,4,4*a))),t.instanceCount=0;let i=new we({transparent:!0,depthWrite:!1,uniforms:{...Vi,uTime:s.clock,uSun:{value:s.sunDirection},uNoise:{value:s.noise},uPixels:{value:720},uVelocity:{value:new A}},vertexShader:`
      attribute vec4 aCenter,aFlow,aLife;
      uniform vec3 uSun,uVelocity;
      uniform float uTime,uPixels;
      varying vec4 vData;
      varying vec2 vUV;
      varying float vLight,vDepth,vAbove;
      void main(){
        vec3 pos=aCenter.xyz;
        float kind=aFlow.w, size=aCenter.w, opacity=aLife.x;
        vec4 view=viewMatrix*vec4(pos,1.);
        float z=max(.01,-view.z);
        vec2 offset=position.xy;
        vUV=offset;
        vAbove=4.;
        vLight=max(0.,dot(normalize(pos-cameraPosition),uSun));
        if(kind>2.5){
          // Short camera-relative shutter. Limit streak length so the air
          // retains individual glints rather than becoming straight speed lines.
          vec3 vel=mat3(viewMatrix)*(aFlow.xyz-uVelocity);
          vec2 dv=vel.xy+vel.z*view.xy/z;
          float m=length(dv);
          vec2 axis=m>.001 ? dv/m : vec2(1.,0.);
          float px=z/(uPixels*projectionMatrix[1][1]);
          float width=max(px*1.27,size);
          float lengthwise=width+min(m*.0017,width*4.8);
          offset=axis*offset.x*lengthwise+vec2(-axis.y,axis.x)*offset.y*width;
          opacity*=min(1.,size/width)*smoothstep(.65,2.9,z);
        }else{
          float angle=aLife.z+aLife.y*(aLife.w-.5)*3.;
          float c=cos(angle),s=sin(angle);
          offset=mat2(c,s,-s,c)*vec2(offset.x,offset.y*(.68+.26*aLife.w))*size;
          opacity*=smoothstep(.8,2.1+size*1.36,z);
          if(kind<1.5){
            float height=dot(offset,viewMatrix[1].xy);
            vAbove=(aFlow.x+height)/(.54+size*.32);
          }
        }
        vData=vec4(opacity,aLife.y,aLife.w,kind);
        vDepth=z;
        view.xy+=offset;
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:zn+`
      uniform sampler2D uNoise;
      varying vec4 vData;
      varying vec2 vUV;
      varying float vLight,vDepth,vAbove;
      void main(){
        float rr=dot(vUV,vUV);
        if(rr>1. || vData.x<.004)discard;
        float alpha=vData.x, age=vData.y, seed=vData.z, kind=vData.w;
        float glint=pow(vLight,6.);
        vec3 col;
        if(kind<2.5){
          vec2 uv=vUV*.235+vec2(seed*6.,age*.115);
          vec4 a=texture2D(uNoise,uv);
          vec4 b=texture2D(uNoise,uv*3.17+a.ba*.038-vec2(age*.17,0.));
          float cloud=.64*a.r+.36*b.r+.09*(b.b-.5);
          float fray=texture2D(uNoise,uv*7.3+b.ba*.093).r;
          float shape=1.-smoothstep(.19,1.,rr);
          float density=smoothstep(.24,.72,cloud+.43*(fray-.5)+.14-.24*rr-.095*age);
          alpha*=density*shape*smoothstep(-.02,1.,vAbove+.21*(a.b-.5));
          if(alpha<.003)discard;
          float light=.44+.21*seed+.68*cloud+.89*glint+.26*(fray-.5);
          vec3 soil=mix(vec3(.39,.221,.104),vec3(.959,.722,.47),seed*.81+age*.17);
          vec3 steam=mix(vec3(.61,.77,.81),vec3(1.15,1.21,1.26),seed*.55+age*.26);
          if(kind>1.5)steam=vec3(1.12,1.2,1.26);
          col=(kind<.5?soil:steam)*light;
        }else{
          alpha*=(1.-rr)*(1.-.61*rr);
          vec3 grain=mix(vec3(.208,.123,.062),vec3(1.36,.91,.48),seed*seed);
          col=kind>4.5 ? vec3(1.21,.94,.65) :
            (kind>3.5 ? vec3(.69,.85,.91)*(.47+seed*seed*2.65) : grain);
          col*=1.+glint*2.;
        }
        col*=mix(vec3(1.12,.92,.76),vec3(1.),uLight.y);
        vec3 moon=kind<.5 ? vec3(.047,.078,.158) : vec3(.096,.172,.302);
        if(abs(kind-2.)<.1)moon=vec3(.225,.304,.438);
        col*=mix(vec3(1.),moon,uLight.x);
        alpha*=1.-smoothstep(95.,390.,vDepth);
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=filmGrade(gl_FragColor.rgb);
      }`}),n=new Q(t,i);return n.frustumCulled=!1,n.renderOrder=5,s.scene.add(n),{mesh:n,data:e}}function zu(s,t,e,i){let n=(r,a,o,c)=>Math.sin((s*r+t*a)*o-e*c);return ns(i,.18,8)*(za(s,t,e)+.78*n(.894,.447,.037,.62)+.34*n(-.48,.877,.063,.84)+.21*n(.33,.944,.094,1.19)+.327*n(.736,-.677,.055,.731)+.178*n(.981,.194,.123,1.095)+.147*n(.645,-.764,.52,2.26)+.19*n(.957,.29,.266,1.62)+.295*n(.75,.661,.39,1.93)+.115*n(-.2,.98,.78,2.66))}var Nl=class{constructor(t){this.world=t,Object.assign(this,hM(t)),this.pool=Array.from({length:Fl+Nu},()=>({age:10,life:0})),this.air=Array.from({length:Uu},()=>[kt()*30,kt()*16,kt()*30,kt()]),this.cloud=this.grain=this.airWeight=this.windTimer=0,this.oasis={},this.vortices=new Ll(t),this.lens=new Dl(t),this.axis=new A,this.cross=new A,this.low=!1}reset(){this.windTimer=0;for(let t of this.pool)t.age=t.life;this.airWeight=0,this.world.wake.reset(),this.vortices.reset(),this.lens.reset()}spawn(t,e,i,n,r,a,o,c,l,h,u,d=0){let f;t<Du?(f=this.cloud,this.cloud=(this.cloud+1)%Fl):(f=Fl+this.grain,this.grain=(this.grain+1)%Nu);let m=this.pool[f];return m.x=e,m.y=i,m.z=n,m.vx=r,m.vy=a,m.vz=o,m.kind=t,m.r=c,m.expand=l,m.age=0,m.life=h,m.alpha=u,m.seed=kt(),m.rotation=kt()*Xa,m.gravity=d,m.roll=0,m.base=i-.37,m}emitLandingBurst(t,e,i=!1){if(t.y-Math.max(0,this.world.getHeight(t.x,t.z))<4.5)for(let r=0;r<17;r++){let a=kt()*Xa,o=Math.cos(a),c=Math.sin(a),l=3+kt()*10*e;this.spawn(i?qa:br,t.x+o*1.4,t.y-.9,t.z+c*1.4,o*l,1.7+kt()*4.2,c*l,.54,i?1.6:3,.55+kt()*.65,.22+e*.18,i?8:1.1)}}emitWarpTunnel(t,e){this.world.wake.reset(),this.vortices.reset(),this.lens.fire();let i=this.axis.subVectors(e,t).normalize(),n=this.cross.set(-i.z,0,i.x).normalize(),r=new A().crossVectors(n,i);for(let a of[t,e]){let o=Math.max(0,this.world.getHeight(a.x,a.z));a.y-o<6&&o===0&&this.world.wake.uniforms.uPulse.value.set(a.x,a.z,0);let l=a===e?62:26;for(let h=0;h<l;h++){let u=h*Xa/l+kt()*.12,d=Math.cos(u),f=Math.sin(u),m=n.x*d+r.x*f,x=r.y*f,p=n.z*d+r.z*f,g=1.15+kt()*.85,y=12+kt()*16,_=kt()*2.4-1.2;this.spawn(Lu,a.x+g*m+i.x*_,a.y+.46+g*x+i.y*_,a.z+g*p+i.z*_,m*y+i.x*_*5,x*y+i.y*_*5,p*y+i.z*_*5,.49+kt()*.62,1.22+kt()*.93,.36+kt()*.42,.52+kt()*.32)}}for(let a=0;a<76;a++){let o=1-Math.pow(kt(),1.65),c=kt()*Xa,l=1.3+kt()*1.9,h=n.x*Math.cos(c)+r.x*Math.sin(c),u=r.y*Math.sin(c),d=n.z*Math.cos(c)+r.z*Math.sin(c);this.spawn(Lu,t.x+o*(e.x-t.x)+l*h,t.y+o*(e.y-t.y)+l*u,t.z+o*(e.z-t.z)+l*d,8*h,8*u,8*d,.68+kt(),2,.41+kt()*.31,.28+kt()*.24)}}emitForVehicle(t,e){let i=t.position,n=t.velocity,r=Math.hypot(n.x,n.z),a=t.vehicleMode==="truck",o=Math.min(1,r/85),c=t.boosting?1:0,l=Math.min(1,t.totalSlip),h=1-ns(t.altitude,a?.28:2.6,a?1.8:7.5),u=ns(r,1,16)*h,d=es(i.x,i.z);if(t.isPlayer){this.world.wake.update(t,e),this.vortices.record(t,e);let p=(1-d)*(1-ns(t.altitude,7,37))*(t.overWater?0:1);this.airWeight+=(p-this.airWeight)*(1-Math.exp(-e*3))}if(u<.005)return;let f=n.x/r,m=n.z/r,x=t.isPlayer?1:this.low?.22:.36;for(let p=0;p<2;p++){let g=t.wheels[p+2];if(a&&!g.grounded)continue;let y=p===0?1:-1,_=g.contactPoint,v=g.inWater,b=v?1:Math.min(1,.8*(1-d)+g.sandFactor*.48+.12+l*.38),S=u*b*(v&&!t.isPlayer?.62:1),M=v?zu(_.x,_.z,this.world.clock.value,-this.world.getHeight(_.x,_.z))*(1-ns(this.world.getOasisInfo(_.x,_.z,this.oasis).weight,.1,.45)):_.y,E=(.67+o*1.21+.42*c+.29*l)*x*e*60;if(t.isPlayer&&(!this.low||kt()<.74)){let w=y*(2.8+o*10);this.spawn(v?qa:br,_.x,M+.31,_.z,m*w*.59-n.x*.08,v?3.1+o*3.25:3.7+o*2.6,-f*w*.59-n.z*.08,v?.98:1.36,v?1.37:3.08,v?.42:.79,S*.24,v?15:1.2)}for(let w=0;w<E&&!(w+kt()>E);w++){let I=kt()*e,D=y*(2.4+kt()*4.4+o*6+c*2),L=v?(5+kt()*(4+o*9))*(t.isPlayer?.68:.55):1.8+kt()*(3+o*6+l*3),z=kt()<.43,U=v?-.075:-.128,X=this.spawn(v?qa:br,_.x+n.x*I,M+.24+kt()*.31,_.z+n.z*I,m*D+n.x*U,L,-f*D+n.z*U,(v?.69:.92)+kt()*.71,v?1.35+kt()*1.9:2.48+kt()*2.62,v?.36+kt()*.44:.87+kt()*1.11,S*(v?.398:.52)*(z?.62:1),v?13:1.11);v||(X.ax=y*m,X.az=-y*f,X.roll=(.45+o*.72+.39*c)*(.7+kt()*.55),X.vx*=.63,X.vz*=.63,z&&(X.vy*=1.3))}let C=(v?19:7)*(this.low?.65:1)*x*(.18+o+.28*c+.19*l)*S;for(let w=kt();w<C;w++){let I=kt()*e,D=kt(),L=kt(),z=y*(3+D*(7+17*o)+3*kt()),U=v?4+L*(7+o*16):1.5+L*(2+o*7),X=-(.04+kt()*.29);this.spawn(v?Fu:Du,_.x+n.x*I+(kt()-.5)*.7,M+.18+kt()*.33,_.z+n.z*I+(kt()-.5)*.7,m*z+n.x*X,U,-f*z+n.z*X,(v?.019:.008)+kt()**3*(v?.047:.021),0,.17+kt()*(v?.43:.34),.62+kt()*.36,v?40:29)}}}launchSpray(t,e){let i=e.position;for(let n=0;n<this.world.underway;n++){let r=this.world.yachts[n],a=r.position,o=a.distanceToSquared(i);if(o>168**2)continue;let c=r.heading,l=r.scale,h=(1-ns(o,38**2,168**2))*t*(this.low?36:57)*(r.fast?1.32+r.splash:1);for(let u of[-1,1]){let d=-u*c.z,f=u*c.x;for(let m=kt();m<h;m++){let x=l*(5.3+kt()*2.35),p=l*(2.18+.54*kt()),g=a.x+c.x*x+d*p,y=a.z+c.z*x+f*p,_=a.y+.13,v=4.9+kt()*2.8+(r.fast?2+r.splash:0);this.spawn(qa,g,_,y,d*v+c.x*2,1.7+kt()*2.8+(r.splash||0)*2,f*v+c.z*2,.38+kt()*.61,1.39,.37+kt()*.19,.36,11);for(let b=0;b<4;b++){let S=kt()*8;this.spawn(Fu,g,_,y,d*(S+3)+c.x*4.4,1.86+kt()*5,f*(S+3)+c.z*4.4,.023+kt()*.037,0,.39,.64,22)}}}}}update(t,e,i){this.launchSpray(t,i),this.vortices.update(i),this.lens.update(t,e,i);let n=i.position,r=this.world.clock.value;if(this.windTimer-=t,this.windTimer<=0&&this.airWeight>.21){this.windTimer=.097+kt()*.11;let c=kt()*Xa,l=13+kt()*42,h=e.position.x+e.velocity.x*.32+Math.cos(c)*l,u=e.position.z+e.velocity.z*.32+Math.sin(c)*l,d=this.world.getHeight(h,u);if(d>1&&this.spawn(br,h,d+.9+kt()*1.1,u,8+kt()*4,.75,-2.6,2.6+kt()*3,4.5,2.6+kt(),.107*this.airWeight),d>2.3&&kt()<.72)for(let f=0;f<4;f++){let m=h-f*2.9,x=u+1.1*f,p=this.world.getHeight(m,x);this.spawn(br,m,p+.61,x,8.7+1.5*kt(),.33+kt()*.31,-3.46,2.3+kt()*1.26,2.83,1.72+.93*kt(),.13*this.airWeight)}}let a=this.data.array,o=0;for(let c of this.pool){if(c.age>=c.life)continue;c.age+=t;let l=c.age/c.life;if(l>=1)continue;let h=c.kind>=Du,u=c.kind===br,d=1-Math.exp(-t*(h?1.9:u?2.6:1.35));c.vx+=((u?3.6:1)-c.vx)*d,c.vz+=(-1-c.vz)*d,c.vy-=t*c.gravity,h||(c.vy*=1-d*.71),c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t;let f=c.x,m=c.y,x=c.z;if(u&&c.roll){let y=c.roll*(1-Math.exp(-c.age*6)),_=c.age*(6+c.seed*1.8);f+=c.ax*y*Math.sin(_),x+=c.az*y*Math.sin(_),m+=y*(1-Math.cos(_))}if((c.kind===Fu||c.kind===qa)&&m<-1.35||(n.x-f)**2+(n.y-m)**2+(n.z-x)**2>(h?6400:12e4))continue;let g=c.alpha*(h?1-ns(l,.32,1):Math.min(1,c.age/(c.kind===Lu?.043:.064))*(1-l)**1.42);g<.005||(a[o++]=f,a[o++]=m,a[o++]=x,a[o++]=c.r+c.expand*l*(2-l),a[o++]=h?c.vx:m-c.base,a[o++]=c.vy,a[o++]=c.vz,a[o++]=c.kind,a[o++]=g,a[o++]=l,a[o++]=c.rotation,a[o++]=c.seed)}if(this.airWeight>.01){let c=this.low?220:Uu;for(let l=0;l<c;l++){let h=this.air[l],u=h[3],d=h[0]+r*(2.6+u)-n.x,f=h[1]+Math.sin(r+u*47)*.46-n.y,m=h[2]-r*.91-n.z;d-=30*Math.round(d/30),f-=16*Math.round(f/16),m-=30*Math.round(m/30);let x=1-ns(Math.max(Math.abs(d),Math.abs(m),Math.abs(f)*1.875),9,15);x<.02||(a[o++]=n.x+d,a[o++]=n.y+f,a[o++]=n.z+m,a[o++]=.009+.018*u,a[o++]=3,a[o++]=0,a[o++]=-.91,a[o++]=lM,a[o++]=this.airWeight*x*(.33+.35*u),a[o++]=0,a[o++]=0,a[o++]=u)}}this.mesh.material.uniforms.uVelocity.value.copy(e.velocity),this.mesh.geometry.instanceCount=o/12,this.mesh.visible=o>0,o&&(this.data.clearUpdateRanges(),this.data.addUpdateRange(0,o),this.data.needsUpdate=!0)}};function ym(s){let t=document.createElement("canvas");t.id="compact-flight",t.width=1920,t.height=1080,t.hidden=!0,document.body.append(t);let e=t.getContext("2d"),i=r=>Math.round(Math.max(0,r)).toString().padStart(3,"0"),n=!1;s.hud.callbacks.compact=()=>{n=!n,t.hidden=!n,document.body.classList.toggle("compact-flight",n),n&&s.hud._closeSensPanel()},s.drawFlight=()=>{if(!n)return;let r=s.show,a=r?.watching,o=a?r.focus:s.player,c=a?r.speed*3.6:o.speedKmh,l=a?r.flying:o.flightMode,h=a?l?"F-22  /  "+r.phase.replace("F-22 ",""):"\u4E94\u8F66\u7ADE\u901F":o.vehicleMode==="truck"?"\u8D8A\u91CE\u76AE\u5361":o.overWater?"\u4E3B\u8230\u5DE1\u822A":"\u4E3B\u8230\u98DE\u884C";e.clearRect(0,0,1920,1080),e.save(),e.shadowColor="rgba(0,7,14,.78)",e.shadowBlur=6,e.shadowOffsetY=1;let u=(f,m,x,p,g=500,y="#fff",_="right")=>{e.font=g+" "+p+'px "Bahnschrift","Microsoft YaHei UI",sans-serif',e.textAlign=_,e.fillStyle=y,e.fillText(f,m,x)},d="#b0ebfa";u(h,1861,931,19,600),u(i(c),1780,997,65,600),u("KM/H",1861,993,23,500),e.fillStyle="#ffffff6b",e.fillRect(1664,1010,197,3),e.fillStyle=d,e.fillRect(1664,1010,Math.max(1,197*Math.min(1,c/(a&&l?800:440))),3),u("ALT   "+i(o.altitude)+" M",1861,1041,20,500),e.globalAlpha=.85,e.drawImage(s.hud.minimapCanvas,42,889,151,151),e.restore()}}var Ul=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.initialized=!1,this.banks=null,this.engineFilter=null,this.engineGain=null,this.rushFilter=null,this.rushGain=null,this.boostFilter=null,this.boostGain=null,this.noiseBuffer=null}suspendForBackground(){this.wasRunning=this.ctx?.state==="running",this.wasRunning&&this.ctx.suspend().catch(()=>{})}resumeFromBackground(){this.wasRunning&&this.ctx.resume().catch(()=>{}),this.wasRunning=!1}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=new t;this.ctx=e;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,i.connect(e.destination);let n=e.createGain();n.gain.value=this.muted?0:.42,n.connect(i),this.master=n;let r=e.sampleRate,a=r*2,o=e.createBuffer(1,a,r),c=o.getChannelData(0),l=0,h=0,u=0;for(let C=0;C<a;C++){let w=Math.random()*2-1;l=.997*l+w*.029,h=.985*h+w*.032,u=.95*u+w*.048,c[C]=Math.max(-1,Math.min(1,(l+h+u+w*.22)*1.55))}this.noiseBuffer=o;let d=e.createBuffer(1,r*2,r),f=d.getChannelData(0),m=f.length,x=[1,.51,.75,.47,.93,.68,.42,.76];for(let C=0;C<304;C++){let w=Math.round((C+.14*(Math.random()-.5))*m/304),I=x[C%8]*(.54+.66*Math.random());for(let D=0;D<r*.031;D++){let L=D/r,z=Math.exp(-L*175)*Math.sin(L*710)+.52*Math.exp(-L*216)*Math.sin(L*1470)+(.32*Math.random()-.16)*Math.exp(-L*195);f[(w+D+m)%m]+=I*z}}let p=0;for(let C=0;C<m;C++)p=.992*p+.008*f[C],f[C]=Math.tanh(1.64*(f[C]-p));let g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=455,g.Q.value=-1;let y=e.createGain();y.gain.value=0,g.connect(y).connect(n),this.banks=[0,.548].map(C=>{let w=e.createBufferSource();return w.buffer=d,w.loop=!0,w.connect(g),w.start(0,C),w}),this.engineGain=y,this.engineFilter=g;let _=e.createBufferSource();_.buffer=o,_.loop=!0;let v=e.createBiquadFilter();v.type="bandpass",v.frequency.value=950,v.Q.value=.85;let b=e.createGain();b.gain.value=.001,_.connect(v).connect(b).connect(n),_.start(),this.rushFilter=v,this.rushGain=b;let S=e.createBufferSource();S.buffer=o,S.loop=!0;let M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=1650,M.Q.value=1.6;let E=e.createGain();E.gain.value=.001,S.connect(M).connect(E).connect(n),S.start(),this.boostFilter=M,this.boostGain=E,this.initialized=!0,this.ready=this.loadPropulsion().catch(C=>console.warn("Engine audio unavailable",C.message))}catch{}}setMuted(t){this.muted=!!t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.04)}toggleMute(){return this.unlock(),this.setMuted(!this.muted),this.muted}async loadPropulsion(){let t=this.ctx,e=async n=>{let r=async a=>t.decodeAudioData(await Fa(new URL("../assets/"+n+a,import.meta.url)));try{return await r(".flac")}catch{return Da(()=>r(".wav"))}},i=(n,r,a)=>{let o=t.createBufferSource(),c=t.createGain(),l=t.createBiquadFilter(),h=t.createStereoPanner();return l.type="lowpass",l.Q.value=-3,l.frequency.value=630,c.gain.value=0,o.buffer=n,o.loop=!0,h.pan.value=a,o.connect(l).connect(c).connect(h).connect(this.master),o.start(0,r*n.duration),{src:o,filter:l,gain:c,panner:h,dist:0}};await Promise.all([e("cockpit").then(n=>{this.cabin=[i(n,0,-.12),i(n,.48,.18)]}),e("jet").then(n=>{this.jets=Array.from({length:5},(r,a)=>i(n,.197*a,0))})])}soundField(t,e,i,n){let r=Math.max(.005,Math.min(.15,n-(this.previousTime??n)));this.previousTime=n;let a=t.vehicleMode==="hover"&&!i?.watching,o=Math.min(t.velocity.length()/96,1),c=t.controls.throttle||0,l=.58*o+.21*c+(t.boosting?.25:0)+(t.controls.ascend?.21:0);if(this.cabin)for(let d=0;d<2;d++){let f=this.cabin[d];f.src.playbackRate.setTargetAtTime((d?2.34:1.08)*(.94+l*.43+.018*Math.sin(1.74*n+d)),n,.235),f.filter.frequency.setTargetAtTime((d?315:213)+l*206,n,.22),f.gain.gain.setTargetAtTime(a?d?.098+.13*l:.46+.24*l:0,n,.095)}if(!this.jets||!e)return;let h=e.position,u=e.matrixWorld.elements;for(let d=0;d<5;d++){let f=i?.pilots[d],m=this.jets[d];if(!f?.flightMode){m.dist&&m.gain.gain.setTargetAtTime(0,n,.28),m.dist=0;continue}let x=f.position,p=x.x-h.x,g=x.y-h.y,y=x.z-h.z,_=Math.max(1,Math.hypot(p,g,y));if(_>1850&&!m.dist)continue;let v=m.dist?(m.dist-_)/r:0,S=335/(335-(Math.abs(v)>315?0:Math.max(-152,Math.min(143,v)))*.68),M=Math.min(1,f.speed/211),E=Math.max(-.96,Math.min(.96,(u[0]*p+u[1]*g+u[2]*y)/_)),C=Math.max(0,(f.velocity.x*p+f.velocity.y*g+f.velocity.z*y)/Math.max(1,_*f.speed)),w=Math.pow(1+(_/113)**2,-.69)*Math.min(1,Math.max(0,(1750-_)/420)),I=(.344+.19*M+.12*C)*w*(i.watching?1:.73);m.src.playbackRate.setTargetAtTime((.82+d*.023+M*.21)*S,n,.066),m.filter.frequency.setTargetAtTime(295+(i.watching?5900:2670)/(1+_/230),n,.095),m.panner.pan.setTargetAtTime(E,n,.073),m.gain.gain.setTargetAtTime(I,n,_>140?.21:.081),m.dist=_>1850?0:_}}update(t,e,i){if(!this.initialized||!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,r=t;this.soundField(r,e,i,n);let a=Math.max(0,Math.min(1,(r.rpm-1200)/6800)),o=r.vehicleMode==="truck",c=Math.max(0,r.controls.throttle||0),l=Math.min(1,r.velocity.length()/100),h=.53+.57*a+.23*l+.057*Math.sin(2.7*n)+.014*Math.sin(17.6*n);this.banks[0].playbackRate.setTargetAtTime(h,n,.085),this.banks[1].playbackRate.setTargetAtTime(.963*h+.025*Math.sin(4.1*n),n,.12),this.engineFilter.frequency.setTargetAtTime(285+a*379+221*c,n,.075),this.engineGain.gain.setTargetAtTime(o?.105+.108*c+.083*a:0,n,.09);let u=Math.min(1,r.velocity.length()/65),d=Math.max(0,1-r.altitude/12),f=750+u*700,m=u*.16+d*.08;if(r.overWater?(f=1650+u*950,m=(.14+u*.28)*Math.max(.3,d)):r.flightMode&&(f=520+u*900,m=u*.22),!o){let p=i?.watching;f=p?1280+u*1120:290+u*465,m=p?.054*u:.008+m*.181}this.rushFilter.frequency.setTargetAtTime(f,n,.07),this.rushGain.gain.setTargetAtTime(Math.min(.42,m),n,.07);let x=r.boosting||r.controls.ascend;this.boostGain.gain.setTargetAtTime(x&&!i?.watching?o?.14:.052:0,n,.08),this.boostFilter.frequency.setTargetAtTime(o?1450:r.boosting?535:390,n,.08)}playLandingThud(t=.6,e=!1){if(!this.initialized||!this.ctx||this.muted||this.ctx.state!=="running")return;let i=this.ctx.currentTime,n=Math.min(.55,.18+t*.34),r=this.ctx.createOscillator(),a=this.ctx.createGain();if(r.type="sine",r.frequency.setValueAtTime(125+t*35,i),r.frequency.exponentialRampToValueAtTime(36,i+.22),a.gain.setValueAtTime(n,i),a.gain.exponentialRampToValueAtTime(.001,i+.28),r.connect(a).connect(this.master),r.start(i),r.stop(i+.3),this.noiseBuffer){let o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;let c=this.ctx.createBiquadFilter();c.type=e?"bandpass":"lowpass",c.frequency.value=e?1900:950;let l=this.ctx.createGain();l.gain.setValueAtTime(n*.65,i),l.gain.exponentialRampToValueAtTime(.001,i+(e?.36:.24)),o.connect(c).connect(l).connect(this.master),o.start(i,Math.random()*1.1,.38)}}playCollision(t=.5){if(!this.initialized||!this.ctx||this.muted||this.ctx.state!=="running")return;let e=this.ctx.currentTime,i=Math.min(.45,.14+t*.32),n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(170,e),n.frequency.exponentialRampToValueAtTime(44,e+.16),r.gain.setValueAtTime(i,e),r.gain.exponentialRampToValueAtTime(.001,e+.19),n.connect(r).connect(this.master),n.start(e),n.stop(e+.22)}playWarpBlink(){if(!this.initialized||!this.ctx||this.muted||this.ctx.state!=="running")return;let t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(190,t),e.frequency.exponentialRampToValueAtTime(34,t+.32),i.gain.setValueAtTime(.36,t),i.gain.exponentialRampToValueAtTime(.001,t+.36),e.connect(i).connect(this.master),e.start(t),e.stop(t+.38);let n=this.ctx.createOscillator(),r=this.ctx.createGain();if(n.type="triangle",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(1480,t+.1),n.frequency.exponentialRampToValueAtTime(260,t+.34),r.gain.setValueAtTime(.048,t),r.gain.exponentialRampToValueAtTime(.001,t+.36),n.connect(r).connect(this.master),n.start(t),n.stop(t+.38),this.noiseBuffer){let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2400,t),o.frequency.exponentialRampToValueAtTime(480,t+.34),o.Q.value=1.4;let c=this.ctx.createGain();c.gain.setValueAtTime(.36,t),c.gain.exponentialRampToValueAtTime(.001,t+.36),a.connect(o).connect(c).connect(this.master),a.start(t,Math.random()*1,.38)}}playCheckpoint(t=!1){if(!this.initialized||!this.ctx||this.muted||this.ctx.state!=="running")return;let e=this.ctx.currentTime;(t?[523.25,659.25,783.99]:[622.25]).forEach((n,r)=>{let a=e+r*.085,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(n,a),c.gain.setValueAtTime(.16,a),c.gain.exponentialRampToValueAtTime(.001,a+.17),o.connect(c).connect(this.master),o.start(a),o.stop(a+.19)})}};var zl=1/60,Ya=3,Za=["WIDE","LOW","HELI","PROW"],Er={WIDE:"\u5E7F\u89D2",LOW:"\u4F4E\u7A7A",HELI:"\u9AD8\u7A7A",PROW:"\u8231\u9996"},Bu=class{constructor(){this.slowMobile=0,this.limitMobile=!1,this.lowMemory=Ce||new URLSearchParams(location.search).has("eco")||pp(["eco","smooth"]),this.canvas=document.getElementById("game-canvas"),this.renderer=new dl({canvas:this.canvas,antialias:!this.lowMemory,powerPreference:"default"}),this.renderer.toneMapping=Ma,this.renderer.toneMappingExposure=.89,this.renderer.outputColorSpace=Ee,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Es,this.quality=document.getElementById("quality"),this.scale=1,this.warmup=!0,this.slowWindows=0,this.fastWindows=0,this.frameCount=0,this.frameSeconds=0,this.hidden=!1,this.lost=!1,this.shadowTick=0,this.nextPaint=0,this.renderer.shadowMap.autoUpdate=!1,this.scene=new Yr,this.scene.background=new Bt(kn.SAND_BASE),this.scene.fog=new qr(14932687,34e-5),this.scene.environment=Cu(this.renderer),this.scene.environmentIntensity=.32,this.camera=new Si(68,window.innerWidth/window.innerHeight,.3,8400),this.camModeIdx=0,this.camPos=new A,this.camLook=new A,this.camInitialized=!1,this.camShake=0,this.warpFovPunch=0,this.camYaw=Math.PI,this.camPitch=0,this.camSensX=1.8,this.camSensY=1.6,this.camInvertY=!1,this.orbitZoom=1,this.isOrbitDragging=!1,this.orbitPointerId=null,this.orbitLastX=0,this.orbitLastY=0,this.hasUserAim=!1,this.userAimTimer=0,this._bindCameraOrbit(),this.track=new Al,this.terrain=new El(this.track,this.scene),this.dust=new Nl(this.terrain),this.audio=new Ul,this.vehicles=[],this.truckMeshes=[],this.aiDrivers=[];let t=new URLSearchParams(location.search);this.showMode=!t.has("classic"),this._createVehicles(),this.soloRuts=[this.player],this.pose=this.vehicles.map(()=>({last:new A,next:new A,previous:new We,current:new We,ready:!1}));for(let a of this.truckMeshes)a.updateParts=Lp(a.truckVisual);if(this._setupLighting(),this.updateFleet=Dp(this.scene,this.terrain,this.truckMeshes),nm(this.scene),this.hud=new Tl(this.track,{onFirstInteraction:()=>this.audio.unlock(),onToggleVehicleMode:a=>this.toggleVehicleMode(a),onWarpBlink:()=>this.triggerWarpBlink(),onCycleCamera:()=>this.cycleCamera(),onResetTruck:()=>this.resetPlayerToTrack(),onToggleMute:()=>this.audio.toggleMute(),onRestartRace:()=>this.restartRace(),onSensitivityChange:a=>{this.camSensX=a.x,this.camSensY=a.y,this.camInvertY=a.invertY}}),this.raceStarted=!1,this.raceTime=0,this.elapsedTime=0,this.accumulator=0,this.lastFrameTime=performance.now(),this.hudTime=1,this.currentFps=0,this.wasOverWater=!1,ym(this),this.zoomFocus=0,this.rearView=!1,mp(this),this.restartRace(!1),this.showMode){let a=["city","dunes","harbor","fleet"].some(l=>t.has(l)),o=!a&&t.get("show")==="flight",c=!a&&(o||t.has("watch"));this.show=new Rl(this,o,c),!a&&!c&&this.launchMarina()}if(this.show){let a=document.getElementById("return-port");a.hidden=!1,this.hud.callbacks.onPort=()=>{this.hud._closeSensPanel(),this.show.watch(!1),this.launchMarina(),this.hud.showToast("\u5DF2\u8FD4\u56DE\u4E1C\u5CB8\u6E2F\u6E7E \xB7 \u8F66\u961F\u4ECD\u5728\u6BD4\u8D5B",1.55)},a.addEventListener("click",this.hud.callbacks.onPort)}let e=document.getElementById("swap-mode");e.textContent=this.showMode?"\u8FDB\u5165\u7ECF\u5178\u4E09\u5708\u8D5B":"\u89C2\u770B\u4E94\u8F66\u822A\u5C55",e.addEventListener("click",()=>{let a=new URLSearchParams(location.search);for(let o of["classic","show","harbor","dunes","city","fleet","watch"])a.delete(o);a.set(this.showMode?"classic":"show","1"),location.search=a});let i=new URLSearchParams(location.search);i.has("fleet")?this.launchFleet():i.has("harbor")?this.launchHarbor():i.has("dunes")?this.launchDunes():i.has("city")&&this.launchCity(),document.getElementById("fleet-trial").addEventListener("click",()=>{this.hud._closeSensPanel(),this.show?.watch(!1),this.launchFleet()}),document.getElementById("city-trial").addEventListener("click",()=>{this.hud._closeSensPanel(),this.show?.watch(!1),this.launchCity()}),document.getElementById("sand-trial").addEventListener("click",()=>{this.hud._closeSensPanel(),this.show?.watch(!1),this.launchDunes()}),document.getElementById("sea-trial").addEventListener("click",()=>{this.hud._closeSensPanel(),this.show?.watch(!1),this.launchHarbor()}),this._onResize(),document.getElementById("fps-meter").textContent="\u6D4B\u91CF\u4E2D",Ku(this);let n=0;window.addEventListener("resize",()=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>this._onResize())}),document.addEventListener("visibilitychange",()=>{this.hidden=document.hidden,this.lastFrameTime=performance.now(),this.nextPaint=0,this.accumulator=this.frameSeconds=this.frameCount=0,this._clearPoses(),this.hidden?this.audio.suspendForBackground():this.audio.resumeFromBackground()}),this.canvas.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,this.hud.showToast("\u663E\u5361\u6B63\u5728\u6062\u590D\uFF0C\u5DF2\u6682\u505C\u6E32\u67D3",5)}),this.canvas.addEventListener("webglcontextrestored",()=>{this.scene.environment?.dispose(),this.scene.environment=Cu(this.renderer),this.islandSun.shadow.needsUpdate=!0,this.scale=.72,this._onResize(),this.lastFrameTime=performance.now(),this.lost=!1,this.hud.showToast("\u753B\u9762\u5DF2\u6062\u590D",1.5)}),window.__DY480={getState:()=>({airshow:this.show?.state(),fleet:this.terrain.skyCruisers.map(a=>({position:a.group.position.toArray(),along:a.travel,speed:a.speed,period:a.cycle})),marina:{speedboats:this.terrain.sprinters.length,launches:this.terrain.underway,buildings:this.terrain.shops?.length,boats:this.terrain.yachts.slice(0,this.terrain.underway).map(a=>a.position.toArray())},fps:Math.round(this.currentFps),calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,pixels:[this.canvas.width,this.canvas.height],quality:this.quality.value,graphics:{...this.settings},raceStarted:this.raceStarted,raceTime:Number(this.raceTime.toFixed(2)),vehicleMode:this.player.vehicleMode,cameraMode:Za[this.camModeIdx],fov:Math.round(this.camera.fov),camYaw:Number(this.camYaw.toFixed(2)),camPitch:Number(this.camPitch.toFixed(2)),player:{speedKmh:this.player.speedKmh,altitude:Number(this.player.altitude.toFixed(1)),flightMode:this.player.flightMode,drifting:this.player.drifting,overWater:this.player.overWater,lap:this.player.lap,boost:Number(this.player.boostFuel.toFixed(2)),pos:[Number(this.player.position.x.toFixed(1)),Number(this.player.position.y.toFixed(1)),Number(this.player.position.z.toFixed(1))]}}),toggleVehicleMode:a=>this.toggleVehicleMode(a),warpBlink:()=>this.triggerWarpBlink(),cycleCamera:()=>this.cycleCamera(),resetPlayer:()=>this.resetPlayerToTrack()};let r=this.truckMeshes[0].truckVisual.group;this.renderer.compileAsync(r,this.camera,this.scene).catch(a=>console.warn("\u6750\u8D28\u9884\u70ED",a)),requestAnimationFrame(a=>this._loop(a))}_setupLighting(){let t=new ma(9747420,13929043,.55);this.hemi=t,this.scene.add(t);let e=this.lowMemory||window.innerWidth<768,i=new Ss(16765337,3.25);i.position.copy(this.terrain.sunDirection).multiplyScalar(3600),i.castShadow=!0;let n=this.lowMemory?1024:e?1536:2560;i.shadow.mapSize.set(n,n),Object.assign(i.shadow.camera,{left:-2770,right:2770,top:915,bottom:-915,near:30,far:7e3}),i.shadow.camera.layers.set(1),i.shadow.bias=-18e-5,i.shadow.normalBias=.43,i.shadow.radius=1.16,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,this.islandSun=i,this.scene.add(i,i.target),this.terrain.staticGroup.traverse(l=>{!l.isMesh||l.material.isShaderMaterial||l.material.isMeshBasicMaterial||(l.layers.enable(1),l.receiveShadow=!0,!l.material.transparent&&!l.userData.fineCover&&(l.castShadow=!0),l.material.isMeshLambertMaterial||l.material.map===this.terrain.cityTex.glass.map||l.material.map===this.terrain.cityTex.limestone.map?l.layers.disable(2):l.layers.enable(2))});for(let l of this.truckMeshes)l.root.traverse(h=>h.layers.enable(2));let r=new Ss(16767917,1.35);r.shadow.camera.layers.set(2),r.castShadow=!0;let a=Ce?512:e?768:1536;r.shadow.mapSize.set(a,a),r.shadow.camera.near=20,r.shadow.camera.far=420;let o=74;r.shadow.camera.left=-o,r.shadow.camera.right=o,r.shadow.camera.top=o,r.shadow.camera.bottom=-o,r.shadow.bias=-5e-4,r.shadow.normalBias=.05,this.sunLight=r,this.scene.add(r),this.scene.add(r.target);let c=new Ss("#9DBBCE",.24);c.position.set(-90,45,110),this.rim=c,this.scene.add(c)}_createVehicles(){let t=[{id:"ai-14",pace:.94,lane:7,phase:.4,mode:"hover"},{id:"ai-77",pace:.92,lane:-6.8,phase:2.1,mode:"truck"},{id:"ai-92",pace:.88,lane:1.8,phase:4.3,mode:"hover"}];if(this.showMode){t.push({id:"ai-31"},{id:"ai-06"});for(let n of t)n.mode="truck"}let e=new Ua({id:"player-480",isPlayer:!0,vehicleMode:"hover"}),i=new Ga(e,0);this.scene.add(i.root),this.player=e,this.vehicles.push(e),this.truckMeshes.push(i),t.forEach((n,r)=>{let a=new Ua({id:n.id,isPlayer:!1,vehicleMode:n.mode}),o=new Ga(a,r+1);this.scene.add(o.root),this.vehicles.push(a),this.truckMeshes.push(o),this.showMode||this.aiDrivers.push(new Pl(a,this.track,n))})}_getAimVector(){let t=Math.cos(this.camPitch);return new A(Math.sin(this.camYaw)*t,Math.sin(this.camPitch),Math.cos(this.camYaw)*t).normalize()}triggerWarpBlink(){this.show?.watch(!1),this.audio.unlock();let t=this._getAimVector();if(this.hud.moveStick.amount>0){let i=this._stickHeading(),n=Math.abs(this.camPitch)<.115?0:this.camPitch;t.set(Math.sin(i)*Math.cos(n),Math.sin(n),Math.cos(i)*Math.cos(n))}let e=this.player.executeWarpBlink(this.terrain,this.terrain.field,t);if(!e){this.player.boostFuel<.32?this.hud.showToast(Ce?"\u77AC\u79FB\u5145\u80FD\u4E2D \xB7 \u6F02\u79FB\u53EF\u52A0\u5FEB\u5145\u80FD":"\u77AC\u79FB\u5145\u80FD\u4E2D \xB7 \u6309\u56DE\u8F66\u6F02\u79FB\u5FEB\u901F\u5145\u80FD",.95):this.player.warpCooldown<=0&&this.hud.showToast("\u524D\u65B9\u6CA1\u6709\u5B89\u5168\u843D\u70B9\uFF0C\u8BF7\u8F6C\u5411\u6216\u5347\u9AD8",1.05);return}this.raceStarted||(this.raceStarted=!0,document.getElementById("trials").hidden=!0),this._clearPoses(),this.dust.emitWarpTunnel(e.startPos,e.endPos),this.audio.playWarpBlink(),this.warpFovPunch=24,this.camShake=Math.min(1,this.camShake+.52),this.hud.showToast(`\u5411\u524D\u77AC\u79FB \xB7 +${e.dist}\u7C73`,1.15)}toggleVehicleMode(t){this.show?.watch(!1),this.harborView=!1;let e=t||(this.player.vehicleMode==="hover"?"truck":"hover");this.player.vehicleMode!==e&&(this.dust.vortices.reset(),this._clearPoses(),this.player.setVehicleMode(e,this.terrain),this.hud.setVehicleModeLabel(e),e==="truck"&&(this.camPitch=Qt.clamp(this.camPitch,-.35,.25)),this.camShake=Math.min(.6,this.camShake+.22),this.dust.emitLandingBurst(this.player.position,.55,this.player.overWater),this.hud.showToast(e==="truck"?"\u5DF2\u5207\u6362\u8F7D\u5177 \xB7 \u94F6\u8272\u8D5B\u535A\u76AE\u5361":"\u5DF2\u5207\u6362\u8F7D\u5177 \xB7 \u9ED1\u900F\u73BB\u7483\u96E8\u4E91\u4E3B\u8230",1.4))}restartRace(t=!1){this.dust.reset(),this._clearPoses(),this.harborView=!1;let e=[2,0,1,3,4,5],i=Math.PI;this.vehicles.forEach((n,r)=>{let a=this.track.getStartGrid(e[r]);if(this.showMode&&n===this.player){let o=this.track.getSampleAt(.994);Object.assign(a,{x:o.x+o.rx*21,z:o.z+o.rz*21,t:.994,yaw:Math.atan2(o.tx,o.tz)})}n===this.player&&(i=a.yaw),n.reset(a.x,a.z,a.yaw,this.terrain,a.t),n.lap=1,n.nextCheckpoint=1,n.raceProgress=-.02+r*.001,n.finished=!1,n.finishTime=0,n.bestLap=1/0,n.currentLapStart=0,n.boostFuel=1,n.warpCooldown=0}),this.camShake=this.warpFovPunch=0;for(let n of this.aiDrivers)n.stuckTimer=0;this.raceStarted=t,document.getElementById("trials").hidden=t,this.raceTime=0,this.camYaw=i,this.camPitch=0,this.orbitZoom=1,this.hasUserAim=!1,this.userAimTimer=0,this.camInitialized=!1,this.wasOverWater=!1,this.hud.hideFinish(),this.hud.setCameraLabel(Er[Za[this.camModeIdx]]),this.hud.setVehicleModeLabel(this.player.vehicleMode);for(let n of this.truckMeshes)n.sync(0);this._updateCamera(1/60,!0)}launchMarina(){this.raceStarted=!1,this.warpFovPunch=this.camShake=0,this._clearPoses(),this.dust.reset(),document.getElementById("trials").hidden=!1,this.player.setVehicleMode("hover",this.terrain),this.hud.setVehicleModeLabel("hover"),this.hud.setCameraLabel(Er.WIDE),this.hud.hasDriven=!1,this.hud.elHint.classList.remove("is-faded"),this.player.reset(2450,166,-2.27,this.terrain,this.track.findNearestT(2450,166)),this.harborView=!1,this.marinaView=!0,this.camModeIdx=0,this.camYaw=-2.27,this.camPitch=0,this.orbitZoom=1,this.hasUserAim=!1,this.camInitialized=!1,this.wasOverWater=!0,this.hud.elHint.textContent="W \u524D\u8FDB\u3000\xB7\u3000\u62D6\u52A8\u8F6C\u5411\u3000\xB7\u3000E / Q \u5347\u964D\u3000\xB7\u3000F \u89C2\u8D5B\u3000\xB7\u3000H \u56DE\u6E2F",this._updateCamera(1/60,!0)}launchFleet(){if(this.raceStarted)return;let t=2075,e=-816,i=-.98;this.dust.reset(),this._clearPoses(),this.player.setVehicleMode("hover",this.terrain),this.player.reset(t,e,i,this.terrain,this.track.findNearestT(t,e)),this.player.position.y=263,this.player.altitude=263-this.terrain.sampleSurface(t,e).supportHeight,this.player.flightMode=!0,this.player.overWater=!1,this.harborView=!1,this.marinaView=!0,this.camModeIdx=0,this.camYaw=i,this.camPitch=.124,this.hasUserAim=!1,this.orbitZoom=1,this.camInitialized=!1,this.hud.setCameraLabel(Er.WIDE),this.hud.setVehicleModeLabel("hover"),this.hud.elHint.textContent="\u4E1C\u6E7E\u5DE8\u8230\u3000\xB7\u3000W \u4F34\u98DE\u3000\xB7\u3000\u62D6\u52A8\u8F6C\u5411\u3000\xB7\u3000E / Q \u5347\u964D\u3000\xB7\u3000H \u56DE\u6E2F",this._updateCamera(1/60,!0)}launchCity(){if(this.marinaView=!1,this.raceStarted)return;this.dust.reset(),this._clearPoses(),this.harborView=this.hasUserAim=this.wasOverWater=!1,this.camPitch=0;let t=2290,e=-162,i=-Math.PI/2;this.player.setVehicleMode("hover",this.terrain),this.hud.setVehicleModeLabel("hover"),this.player.reset(t,e,i,this.terrain,this.track.findNearestT(t,e)),this.player.position.y=56,this.player.altitude=56-this.terrain.sampleSurface(t,e).supportHeight,this.player.flightMode=!0,this.player.overWater=!1,this.camYaw=i,this.camModeIdx=0,this.orbitZoom=1,this.hud.setCameraLabel(Er.WIDE),this._updateCamera(1/60,!0),this.camera.fov=68,this.camera.updateProjectionMatrix(),this.hud.showToast("\u4E1C\u5CB8\u6E2F\u57CE \xB7 W \u7A7F\u884C\u697C\u7FA4\uFF0CE \u5347\u9AD8\uFF0CQ \u964D\u4F4E",2.7)}launchDunes(){if(this.marinaView=!1,this.raceStarted)return;this.harborView=this.hasUserAim=this.wasOverWater=!1,this.camPitch=0;let t=-632,e=-379,i=-1.32;this.dust.reset(),this._clearPoses(),this.player.reset(t,e,i,this.terrain,this.track.findNearestT(t,e)),this.camYaw=i,this._updateCamera(1/60,!0),this.hud.showToast("\u897F\u90E8\u6C99\u4E18 \xB7 W \u524D\u8FDB\uFF0C\u957F\u6309 Caps Lock \u8D85\u901F",2.5)}launchHarbor(){if(this.marinaView=!1,this.raceStarted)return;let t=2700,e=532,i=-2.53;this.dust.reset(),this._clearPoses(),this.player.reset(t,e,i,this.terrain,this.track.findNearestT(t,e)),this.harborView=!0,this.harborStart=this.elapsedTime,this.camYaw=i,this.camPitch=0,this.camInitialized=this.hasUserAim=!1,this.camModeIdx=0,this.hud.setCameraLabel(Er.WIDE),this.wasOverWater=!0,this._updateCamera(1/60,!0),this.hud.showToast("\u4E1C\u5CB8\u5916\u6D77 \xB7 \u64CD\u63A7\u63A5\u7BA1\u955C\u5934\uFF0C\u91CD\u7F6E\u8FD4\u56DE\u8D5B\u9053",2.1)}resetPlayerToTrack(){this.marinaView=!1,this.show?.watch(!1),this.warpFovPunch=0,this.dust.reset(),this._clearPoses(),this.harborView=!1,this.camInitialized=!1;let t=this.track.findNearestT(this.player.position.x,this.player.position.z),e=this.track.getSampleAt(t),i=Math.atan2(e.tx,e.tz);this.player.reset(e.x,e.z,i,this.terrain,t),this.camYaw=i,this.camPitch=0,this.hasUserAim=!1,this.camShake=.2,this.hud.showToast("\u5DF2\u91CD\u7F6E\u56DE\u4E3B\u8D5B\u9053",1.1)}_bindCameraOrbit(){let t=this.canvas;if(!t)return;t.addEventListener("pointerdown",i=>{if(!(Ce&&i.pointerType!=="mouse")&&!(this.isOrbitDragging||i.pointerType==="mouse"&&i.button!==0)){this.audio?.unlock(),this.harborView=!1,this.isOrbitDragging=!0,this.orbitPointerId=i.pointerId,this.orbitLastX=i.clientX,this.orbitLastY=i.clientY,this.hasUserAim=!0,this.userAimTimer=4,t.classList.add("is-dragging");try{t.setPointerCapture(i.pointerId)}catch{}}}),t.addEventListener("pointermove",i=>{if(!this.isOrbitDragging||i.pointerId!==this.orbitPointerId)return;let n=i.clientX-this.orbitLastX,r=i.clientY-this.orbitLastY;this.rotated&&([n,r]=[r,-n]),this.orbitLastX=i.clientX,this.orbitLastY=i.clientY;let a=.0086*this.camSensX,o=.0074*this.camSensY*(this.camInvertY?-1:1);this.camYaw-=n*a,this.camPitch=Qt.clamp(this.camPitch-r*o,-.68,.92),this.hasUserAim=!0,this.userAimTimer=4});let e=i=>{this.orbitPointerId===null||i.pointerId!==void 0&&i.pointerId!==this.orbitPointerId||(this.isOrbitDragging=!1,this.orbitPointerId=null,t.classList.remove("is-dragging"))};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("lostpointercapture",e),window.addEventListener("blur",e),document.addEventListener("visibilitychange",()=>{document.hidden&&e({})}),t.addEventListener("wheel",i=>{i.preventDefault(),this.harborView=!1,this.orbitZoom=Qt.clamp(this.orbitZoom*Math.exp(i.deltaY*9e-4),.52,2.65)},{passive:!1}),this.recenterCamera=()=>{if(this.show?.watching){this.camYaw=this.camPitch=0,this.orbitZoom=1;return}let i=new A(0,0,1).applyQuaternion(this.player.quaternion);this.camYaw=Math.atan2(i.x,i.z),this.camPitch=0,this.orbitZoom=1,this.hasUserAim=!1,this.hud?.showToast("\u89C6\u89D2\u5DF2\u56DE\u6B63",.9)},t.addEventListener("dblclick",()=>{Ce||this.recenterCamera()})}cycleCamera(){if(this.show?.watching)return this.show.cycleCamera();this.harborView=!1,this.camModeIdx=(this.camModeIdx+1)%Za.length;let t=new A(0,0,1).applyQuaternion(this.player.quaternion);this.camYaw=Math.atan2(t.x,t.z),this.camPitch=0,this.orbitZoom=1,this.hasUserAim=!1;let e=Er[Za[this.camModeIdx]];this.hud.setCameraLabel(e),this.hud.showToast(`\u89C6\u89D2 \xB7 ${e}`,1)}_onResize(){let t=Ol();this.rotated!==void 0&&t!==this.rotated&&(this.hud._clearTouch(),this.isOrbitDragging=!1,this.orbitPointerId=null,this.canvas.classList.remove("is-dragging")),this.rotated=t;let e=Math.max(1,this.canvas.clientWidth),i=Math.max(1,this.canvas.clientHeight),n=gp(this,e,i);(this.canvas.width!==Math.floor(e*n)||this.canvas.height!==Math.floor(i*n))&&this.renderer.setDrawingBufferSize(e,i,n),this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.dust.mesh.material.uniforms.uPixels.value=this.canvas.height,this.dust.low=this.quality.value==="eco"||this.quality.value==="smooth"||this.scale<.84,this.shadowTick=0}_sampleFrame(t){if(this.frameCount++,this.frameSeconds+=t,this.frameSeconds<1)return;if(this.warmup){this.warmup=!1,this.frameCount=this.frameSeconds=0;return}if(this.currentFps=this.frameCount/this.frameSeconds,document.getElementById("fps-meter").textContent=Math.round(this.currentFps)+" \u5E27/\u79D2",this.frameCount=this.frameSeconds=0,!this.settings.adaptive)return;Ce&&!this.limitMobile&&this.quality.value!=="eco"&&(this.slowMobile=this.currentFps<39?this.slowMobile+1:0,this.slowMobile>=4&&(this.limitMobile=!0,this.fastWindows=this.slowWindows=this.nextPaint=0));let e=this.quality.value==="eco"||this.limitMobile?30:60;if(this.slowWindows=this.currentFps<e*.82?this.slowWindows+1:0,this.fastWindows=this.currentFps>e*.95?this.fastWindows+1:0,this.slowWindows>=2&&this.scale>.58)this.scale=Math.max(.58,this.scale-.14);else if(this.fastWindows>=9&&this.scale<1)this.scale=Math.min(1,this.scale+.07);else return;this.fastWindows=this.slowWindows=0,this._onResize()}prepareFrame(){this.updateFleet(this.camera),this.terrain.refineSea(this.camera.position),this.terrain.prepareVisibility(this.camera,this.islandSun.shadow.needsUpdate,this.dust.low);for(let i=0;i<this.vehicles.length;i++){let n=this.vehicles[i],r=this.terrain.axes[i].set(0,0,1).applyQuaternion(n.quaternion);this.terrain.contacts[i].set(n.position.x,n.position.z,r.x,r.z),this.terrain.lift[i]=Math.max(0,n.position.y-this.terrain.getHeight(n.position.x,n.position.z))}let t=this.show?.focus||this.player;this.terrain.subject.value=this.terrain.contacts[this.vehicles.indexOf(t)],this.terrain.motion.value.set(t.velocity.length(),t.position.y);let e=this.dust.low;this.renderer.shadowMap.needsUpdate=this.islandSun.shadow.needsUpdate||this.shadowTick++%(Ce&&e?3:e?2:1)===0}_stickHeading(){let t=this.hud.moveStick;return t.amount>0?this.camYaw-Math.atan2(t.x,-t.y):this.camYaw}_applyAim(){let t=this.player.controls;Math.abs(t.steer)>.05&&!this.isOrbitDragging&&(this.hasUserAim=!1),t.aimActive=t.analog||this.hasUserAim,t.aimYaw=t.analog?this._stickHeading():this.camYaw,t.aimPitch=t.analog&&Math.abs(this.camPitch)<.115?0:this.camPitch}_stepPhysics(t){let e=this.hud.applyPlayerControls(this.player);if(this.player.controls.analog&&(this.harborView=!1,this.hasUserAim=!0),this.show)return this.show.step(t,e);this._applyAim(),!this.raceStarted&&e&&(this.raceStarted=!0,document.getElementById("trials").hidden=!0,this.hud.toastTimer<=0&&this.hud.showToast(Ce?"\u5DE6\u4FA7\u6ED1\u52A8\u79FB\u52A8 \xB7 \u53F3\u4FA7\u6ED1\u52A8\u73AF\u89C6":"W \u524D\u8FDB \xB7 Shift \u77AC\u79FB \xB7 C \u5207\u6362\u89C6\u89D2",1.35)),this.raceStarted&&(this.raceTime+=t);for(let i of this.aiDrivers)this.raceStarted?i.update(t,this.elapsedTime,this.vehicles,this.player.raceProgress,this.terrain):(i.physics.controls.throttle=0,i.physics.controls.brake=0,i.physics.controls.steer=0,i.physics.controls.ascend=!1,i.physics.controls.descend=!1,i.physics.controls.handbrake=!1,i.physics.controls.boost=!1);for(let i of this.vehicles)i.step(t,this.terrain,this.raceStarted);if(yl(this.vehicles,this.terrain.field),this.raceStarted&&this.player.overWater&&!this.wasOverWater){let i=this.terrain.getOasisInfo(this.player.position.x,this.player.position.z).weight>.2;this.hud.showToast(i?"\u8FDB\u5165\u6C99\u6F20\u7EFF\u6D32\u6C34\u9762\u63A0\u98DE":"\u8FDB\u5165\u5916\u56F4\u6D77\u57DF\u6D77\u9762\u63A0\u98DE",1.25)}this.wasOverWater=this.player.overWater;for(let i of this.vehicles)this._updateRaceProgress(i),this.dust.emitForVehicle(i,t),i.landingImpact>.14&&(this.dust.emitLandingBurst(i.position,i.landingImpact,i.overWater),i.isPlayer&&(this.audio.playLandingThud(i.landingImpact,i.overWater),this.camShake=Math.min(1,this.camShake+i.landingImpact*.5)),i.landingImpact=0),i.collisionImpact>.12&&(i.isPlayer&&(this.audio.playCollision(i.collisionImpact),this.camShake=Math.min(1,this.camShake+i.collisionImpact*.42)),i.collisionImpact=0)}_updateRaceProgress(t){let e=this.track.findNearestT(t.position.x,t.position.z,t.trackT);if(t.trackT=e,t.finished)return;let i=this.track.checkpoints[t.nextCheckpoint],n=Math.hypot(t.position.x-i.x,t.position.z-i.z);if(this.raceStarted&&n<115){if(t.nextCheckpoint===0){let h=this.raceTime-t.currentLapStart;if(h>15&&h<t.bestLap&&(t.bestLap=h),t.currentLapStart=this.raceTime,t.lap++,t.lap>Ya&&!t.finished){if(t.finished=!0,t.finishTime=this.raceTime,t.isPlayer){this.audio.playCheckpoint(!0);let u=this._computePlayerRank();this.hud.showFinish(u,t.finishTime,t.bestLap)}}else t.isPlayer&&(this.audio.playCheckpoint(!0),this.hud.showToast(t.lap===Ya?"\u6700\u540E\u4E00\u5708":`\u7B2C ${t.lap} / ${Ya} \u5708`,1.6))}else t.isPlayer&&t.nextCheckpoint%3===0&&this.audio.playCheckpoint(!1);t.nextCheckpoint=(t.nextCheckpoint+1)%this.track.checkpointCount}let r=this.track.checkpointCount,a=(t.nextCheckpoint+r-1)%r,o=a/r,c=(a+1)/r,l=e;a===0&&l>.85&&l--,a===r-1&&l<.15&&l++,t.raceProgress=t.finished?Ya:t.lap-1+Qt.clamp(l,o-.012,c-.0121)}_computePlayerRank(){let t=1;for(let e of this.vehicles)e===this.player||this.player.finished&&!e.finished||(e.finished&&!this.player.finished?t++:e.finished&&this.player.finished?e.finishTime<this.player.finishTime&&t++:e.raceProgress>this.player.raceProgress&&t++);return t}_updateCamera(t,e=!1){let i=this.hud.keys.has("KeyB");if(this.rearView!==i&&(this.rearView=i,this.camInitialized=!1),this.zoomFocus+=(Number(this.hud.keys.has("KeyZ"))-this.zoomFocus)*(1-Math.exp(-t*6.8)),this.show?.watching)return this.show.camera(t);let n=this.player,r=Za[this.camModeIdx],a=new A(0,0,1).applyQuaternion(n.quaternion),o=new A(0,1,0).applyQuaternion(n.quaternion),c=Math.atan2(a.x,a.z),l=Math.hypot(n.velocity.x,n.velocity.z);if(!this.isOrbitDragging&&!this.hasUserAim&&l>1.2){let g=Math.atan2(Math.sin(c-this.camYaw),Math.cos(c-this.camYaw));this.camYaw+=g*(1-Math.exp(-t*8.6)),this.camPitch*=Math.exp(-t*3)}let h=this._getAimVector(),u=new A,d=new A,f=80;if(this.raceStarted&&(this.harborView=this.marinaView=!1),this.marinaView&&(this.hasUserAim||this.camModeIdx!==0||n.vehicleMode!=="hover")&&(this.marinaView=!1),this.marinaView){let g=this.camYaw-(n.position.y>100?.12:.255),y=9.36*Math.max(1,1.24/this.camera.aspect)*this.orbitZoom;u.set(n.position.x-Math.sin(g)*y,n.position.y+2.86,n.position.z-Math.cos(g)*y),d.copy(n.position).addScaledVector(h,4.65),d.y+=n.position.y>100?2.34:2.45,f=52,e&&(this.camera.fov=f)}else if(this.harborView){let g=1.59+.4*Math.sin((this.elapsedTime-this.harborStart)*.14),y=8.2*Math.max(1,1.28/this.camera.aspect);u.set(n.position.x+Math.cos(g)*y,n.position.y+1.95,n.position.z+Math.sin(g)*y),d.set(n.position.x,n.position.y+1.35,n.position.z),f=48,e&&(this.camera.fov=f)}else if(r!=="PROW"){let g=8.4,y=2.45;r==="WIDE"?(g=7.4+Math.min(2.8,l*.025)+(n.overdrive?1.4:0),y=2.24,f=68+Math.min(14,l*.14)+(n.overdrive?10.5:0)):r==="LOW"?(g=8.2,y=1.25,f=88+Math.min(10,l*.1)+(n.overdrive?8:0)):(g=23,y=12,f=74+Math.min(10,l*.09)+(n.overdrive?6:0));let _=Math.max(6.24,g*this.orbitZoom);u.copy(n.position).addScaledVector(h,-_).add(new A(0,y*(1-Math.max(0,this.camPitch)*.45),0));let v=11+Math.min(15,l*.85);d.copy(n.position).addScaledVector(h,v).add(new A(0,.58,0))}else u.copy(n.position).addScaledVector(a,1.5).addScaledVector(o,1.1),d.copy(u).addScaledVector(h,42),f=92+Math.min(10,l*.1)+(n.overdrive?8:0);if(i){let g=Math.max(8.64,10.2*this.orbitZoom);u.copy(n.position).addScaledVector(a,g),u.y=n.position.y+2.06,d.copy(n.position).addScaledVector(a,-4.9),d.y+=1.02,f=57}else r!=="PROW"&&this.zoomFocus>.001&&d.lerp(n.position.clone().add(new A(0,.55,0)),.9*this.zoomFocus);if(f*=1-.39*this.zoomFocus,r!=="PROW"){let y=this.terrain.sampleSurface(u.x,u.z).supportHeight+(this.camPitch>.15||r==="LOW"?.72:1.55);u.y<y&&(u.y=y)}if(this.chaseAnchor||(this.chaseAnchor=new A),!e&&this.camInitialized&&this.chaseAnchor.distanceToSquared(n.position)<225){let g=this.chaseAnchor.subVectors(n.position,this.chaseAnchor);g.y*=.48,this.camPos.add(g),this.camLook.add(g)}if(this.chaseAnchor.copy(n.position),e||!this.camInitialized)this.camPos.copy(u),this.camLook.copy(d),this.camInitialized=!0;else{let g=r==="PROW"||this.isOrbitDragging?38:14.5,y=r==="PROW"?42:this.isOrbitDragging?44:19;this.camPos.lerp(u,1-Math.exp(-t*g)),this.camLook.lerp(d,1-Math.exp(-t*y))}n.overdrive&&l>35&&(this.camShake=Math.max(this.camShake,.12)),this.camShake*=Math.exp(-t*10.5),this.warpFovPunch*=Math.exp(-t*5.2);let m=(Math.random()-.5)*this.camShake*.46,x=(Math.random()-.5)*this.camShake*.36;r!=="PROW"&&!this.harborView&&(this.terrain.field.clipCamera(n.position,this.camPos),this.camPos.y=Math.max(this.camPos.y,.71+Math.max(0,this.terrain.getHeight(this.camPos.x,this.camPos.z)))),this.camera.position.set(this.camPos.x+m,this.camPos.y+x,this.camPos.z),this.camera.lookAt(this.camLook);let p=Math.min(116,f+this.warpFovPunch);this.camera.fov+=(p-this.camera.fov)*Math.min(1,t*8.5),this.camera.updateProjectionMatrix(),this.sunLight.position.copy(n.position).addScaledVector(this.terrain.sunDirection,175),this.sunLight.target.position.copy(n.position),this.sunLight.target.updateMatrixWorld(),this.terrain.skyMesh.position.copy(this.camera.position)}_clearPoses(){for(let t of this.pose)t.ready=!1}_loop(t){if(requestAnimationFrame(l=>this._loop(l)),this.hidden||this.lost||document.hidden)return;let e=(t-this.lastFrameTime)*.001,n=1e3/(this.quality.value==="eco"||this.limitMobile?30:60);if(t+.7<this.nextPaint)return;(!this.nextPaint||t-this.nextPaint>=n)&&(this.nextPaint=t),this.nextPaint+=n,this.lastFrameTime=t,this._sampleFrame(Math.max(.001,e));let r=Math.max(.001,Math.min(.066,e));this.elapsedTime+=r,this.accumulator+=r;let a=0;for(;this.accumulator>=zl&&a<4;){for(let h=0;h<this.vehicles.length;h++){let u=this.vehicles[h],d=this.pose[h];d.last.copy(u.position),d.previous.copy(u.quaternion),d.ready=!0}this._stepPhysics(zl);let l=this.show?.watching;this.terrain.recordRuts(l?this.show.pilots:this.soloRuts,l?this.show.focus:this.player),this.accumulator-=zl,a++}let o=this.accumulator/zl;for(let l=0;l<this.vehicles.length;l++){let h=this.vehicles[l],u=this.pose[l];u.next.copy(h.position),u.current.copy(h.quaternion),!(!u.ready||h.position.distanceToSquared(u.last)>100)&&(h.position.lerpVectors(u.last,u.next,o),h.quaternion.slerpQuaternions(u.previous,u.current,o))}for(let l of this.truckMeshes){if(l.sync(this.elapsedTime),l.physics.isPlayer&&l.physics.vehicleMode==="hover"&&l.physics.overWater&&l.physics.altitude<7){let h=l.physics,u=h.position.x,d=h.position.z,f=Qt.smoothstep(Math.hypot(u,d),1820,2180),m=zu(u,d,this.elapsedTime,-this.terrain.getHeight(u,d));l.root.position.y+=m*.43*f*(1-Qt.smoothstep(h.altitude,2.6,7))}l.truckVisual.group.visible&&l.updateParts()}this.terrain.update(this.elapsedTime);let c=this.show?.focus||this.player;this._updateCamera(r,!1),this.audio.update(c,this.camera,this.show),this.show?.render(),this.dust.update(r,c,this.camera),this.hudTime+=r,this.hudTime>=.049&&(this.hud.update(this.hudTime,{player:c,vehicles:this.vehicles,rank:this._computePlayerRank(),totalLaps:Ya,raceTime:this.player.finished?this.player.finishTime:this.raceTime}),this.show?.hud(),this.drawFlight(),this.hudTime=0),this.prepareFrame(),this.renderer.render(this.scene,this.camera),this.ready||(this.ready=!0,document.getElementById("loading")?.remove());for(let l=0;l<this.vehicles.length;l++){let h=this.vehicles[l],u=this.pose[l];h.position.copy(u.next),h.quaternion.copy(u.current)}}};window.addEventListener("DOMContentLoaded",()=>{try{new Bu}catch(s){console.error(s),document.querySelector("#loading span").textContent="\u65E0\u6CD5\u542F\u52A8 3D \u753B\u9762\uFF0C\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u6253\u5F00"}});
