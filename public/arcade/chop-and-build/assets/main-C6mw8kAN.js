const jo=new Map;function Zu(n){try{return localStorage.getItem(n)}catch{return null}return jo.has(n)?jo.get(n):null}function Ju(n,e){var t,i,s,r,a;try{return localStorage.setItem(n,e),!0}catch{return!1}jo.set(n,e);try{(a=(r=(s=(i=(t=window.__pgBridge)==null?void 0:t.storage)==null?void 0:i.set)==null?void 0:s.call(i,n,e))==null?void 0:r.catch)==null||a.call(r,()=>{})}catch{}return!0}function $c(n){{try{localStorage.removeItem(n)}catch{}return}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jl="187",Qu=0,Yc=1,ju=2,fr=1,eh=2,rr=3,ts=0,gn=1,Gt=2,Cs=0,dr=1,Kc=2,Zc=3,Jc=4,th=5,Es=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,md=204,gd=205,fh=206,dh=207,uh=208,hh=209,ph=210,mh=211,gh=212,xh=213,_h=214,el=0,tl=1,nl=2,mr=3,il=4,sl=5,rl=6,al=7,ec=0,vh=1,Mh=2,vi=0,xd=1,_d=2,vd=3,tc=4,Md=5,Sd=6,yd=7,bd=300,Ns=301,gr=302,co=303,fo=304,xr=1e3,xi=1001,ol=1002,jt=1003,Sh=1004,Ir=1005,Mn=1006,uo=1007,Ui=1008,Tn=1009,wd=1010,Ed=1011,_r=1012,nc=1013,ri=1014,Xn=1015,ai=1016,ic=1017,sc=1018,Fs=1020,Td=35902,Ad=35899,Rd=1021,Cd=1022,jn=1023,zi=1026,Ni=1027,rc=1028,ac=1029,ns=1030,oc=1031,lc=1033,ma=33776,ga=33777,xa=33778,_a=33779,ll=35840,cl=35841,fl=35842,dl=35843,ul=36196,hl=37492,pl=37496,ml=37488,gl=37489,wa=37490,xl=37491,_l=37808,vl=37809,Ml=37810,Sl=37811,yl=37812,bl=37813,wl=37814,El=37815,Tl=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Ll=37821,Dl=36492,Il=36494,Ul=36495,Nl=36283,Fl=36284,Ea=36285,Ol=36286,yh=3200,Ta=0,bh=1,Ii="",pn="srgb",Aa="srgb-linear",Ra="linear",bt="srgb",ho=7680,wh=519,Eh=512,Th=513,Ah=514,Pd=515,Rh=516,Ch=517,Ld=518,Dd=519,Ph=35044,Lh=35048,Qc="300 es",qn=2e3,vr=2001;function Dh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ih(){const n=Ca("canvas");return n.style.display="block",n}const jc={};function ef(...n){const e="THREE."+n.shift();console.log(e,...n)}function Id(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Id(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=Id(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function va(...n){const e=n.join(" ");e in jc||(jc[e]=!0,Xe(...n))}function Uh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Nh={[el]:el,[nl]:rl,[il]:il,[mr]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:mr};class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tf=1234567;const Ps=Math.PI/180,Mr=180/Math.PI;function Hs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function cc(n,e){return(n%e+e)%e}function Fh(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Oh(n,e,t){return n!==e?(t-n)/(e-n):0}function ur(n,e,t){return(1-t)*n+t*e}function kh(n,e,t,i){return ur(n,e,1-Math.exp(-t*i))}function Bh(n,e=1){return e-Math.abs(cc(n,e*2)-e)}function zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vh(n,e){return n+Math.random()*(e-n)}function Wh(n){return n*(.5-Math.random())}function Xh(n){n!==void 0&&(tf=n);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qh(n){return n*Ps}function $h(n){return n*Mr}function Yh(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ud(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),m=r((e-i)/2),f=a((e-i)/2),u=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*m,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*m,o*c);break;case"ZXZ":n.set(l*m,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*u,o*c);break;case"YXY":n.set(l*u,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*u,o*d,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(n,e){if(e.constructor===Float32Array)return n;const t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Fd(n,e){if(e.constructor===Float32Array)return n;const t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Os={DEG2RAD:Ps,RAD2DEG:Mr,generateUUID:Hs,clamp:ot,euclideanModulo:cc,mapLinear:Fh,inverseLerp:Oh,lerp:ur,damp:kh,pingpong:Bh,smoothstep:zh,smootherstep:Gh,randInt:Hh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Xh,degToRad:qh,radToDeg:$h,isPowerOfTwo:Yh,ceilPowerOfTwo:Kh,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Zh,normalize:Fd,denormalize:Nd},Dc=class Dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dc.prototype.isVector2=!0;let Ze=Dc;class as{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],m=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(m!==_||l!==f||c!==u||d!==g){let p=l*f+c*u+d*g+m*_;p<0&&(f=-f,u=-u,g=-g,_=-_,p=-p);let h=1-o;if(p<.9995){const v=Math.acos(p),y=Math.sin(v);h=Math.sin(h*v)/y,o=Math.sin(o*v)/y,l=l*h+f*o,c=c*h+u*o,d=d*h+g*o,m=m*h+_*o}else{l=l*h+f*o,c=c*h+u*o,d=d*h+g*o,m=m*h+_*o;const v=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=v,c*=v,d*=v,m*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],m=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+d*m+l*u-c*f,e[t+1]=l*g+d*f+c*m-o*u,e[t+2]=c*g+d*u+o*f-l*m,e[t+3]=d*g-o*m-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),m=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*m+c*u*g,this._y=c*u*m-f*d*g,this._z=c*d*g+f*u*m,this._w=c*d*m-f*u*g;break;case"YXZ":this._x=f*d*m+c*u*g,this._y=c*u*m-f*d*g,this._z=c*d*g-f*u*m,this._w=c*d*m+f*u*g;break;case"ZXY":this._x=f*d*m-c*u*g,this._y=c*u*m+f*d*g,this._z=c*d*g+f*u*m,this._w=c*d*m-f*u*g;break;case"ZYX":this._x=f*d*m-c*u*g,this._y=c*u*m+f*d*g,this._z=c*d*g-f*u*m,this._w=c*d*m+f*u*g;break;case"YZX":this._x=f*d*m+c*u*g,this._y=c*u*m+f*d*g,this._z=c*d*g-f*u*m,this._w=c*d*m-f*u*g;break;case"XZY":this._x=f*d*m-c*u*g,this._y=c*u*m-f*d*g,this._z=c*d*g+f*u*m,this._w=c*d*m+f*u*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],m=t[10],f=i+o+m;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>m){const u=2*Math.sqrt(1+i-o-m);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>m){const u=2*Math.sqrt(1+o-i-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+m-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ic=class Ic{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*d,this.y=i+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;let L=Ic;const po=new L,nf=new as,Uc=class Uc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],m=i[7],f=i[2],u=i[5],g=i[8],_=s[0],p=s[3],h=s[6],v=s[1],y=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*p+o*y+l*T,r[6]=a*h+o*S+l*x,r[1]=c*_+d*v+m*A,r[4]=c*p+d*y+m*T,r[7]=c*h+d*S+m*x,r[2]=f*_+u*v+g*A,r[5]=f*p+u*y+g*T,r[8]=f*h+u*S+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=d*a-o*c,f=o*l-d*r,u=c*r-a*l,g=t*m+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=m*_,e[1]=(s*c-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(e,t)),this}rotate(e){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uc.prototype.isMatrix3=!0;let qe=Uc;const mo=new qe,sf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const n={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Aa]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}const lt=Jh();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let us;class Qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=Ca("canvas")),us.width=e.width,us.height=e.height;const s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=Ca("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jh=0;class dc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function go(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Qh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let ep=0;const xo=new L;class ln extends rs{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=xi,s=xi,r=Mn,a=Ui,o=jn,l=Tn,c=ln.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Hs(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=bd;ln.DEFAULT_ANISOTROPY=1;const Nc=class Nc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],d=l[4],m=l[8],f=l[1],u=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(m-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(u+1)/2,A=(h+1)/2,T=(d+f)/4,x=(m+_)/4,E=(g+p)/4;return y>S&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=x/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(m-_)*(m-_)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(m-_)/v,this.z=(f-d)/v,this.w=Math.acos((c+u+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;let Dt=Nc;class tp extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new dc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends tp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Od extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class np extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ya=class Ya{constructor(e,t,i,s,r,a,o,l,c,d,m,f,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,m,f,u,g,_,p)}set(e,t,i,s,r,a,o,l,c,d,m,f,u,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=m,h[14]=f,h[3]=u,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const f=a*d,u=a*m,g=o*d,_=o*m;t[0]=l*d,t[4]=-l*m,t[8]=c,t[1]=u+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,u=l*m,g=c*d,_=c*m;t[0]=f+_*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,u=l*m,g=c*d,_=c*m;t[0]=f-_*o,t[4]=-a*m,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,u=a*m,g=o*d,_=o*m;t[0]=l*d,t[4]=g*c-u,t[8]=f*c+_,t[1]=l*m,t[5]=_*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-f*m,t[8]=g*m+u,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*m+g,t[10]=f-_*m}else if(e.order==="XZY"){const f=a*l,u=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-m,t[8]=c*d,t[1]=f*m+_,t[5]=a*d,t[9]=u*m-g,t[2]=g*m-u,t[6]=o*d,t[10]=_*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,i){const s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ai.crossVectors(i,wn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ai.crossVectors(i,wn)),Ai.normalize(),Ur.crossVectors(wn,Ai),s[0]=Ai.x,s[4]=Ur.x,s[8]=wn.x,s[1]=Ai.y,s[5]=Ur.y,s[9]=wn.y,s[2]=Ai.z,s[6]=Ur.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],m=i[5],f=i[9],u=i[13],g=i[2],_=i[6],p=i[10],h=i[14],v=i[3],y=i[7],S=i[11],A=i[15],T=s[0],x=s[4],E=s[8],U=s[12],C=s[1],I=s[5],k=s[9],G=s[13],D=s[2],W=s[6],Y=s[10],B=s[14],re=s[3],q=s[7],te=s[11],ne=s[15];return r[0]=a*T+o*C+l*D+c*re,r[4]=a*x+o*I+l*W+c*q,r[8]=a*E+o*k+l*Y+c*te,r[12]=a*U+o*G+l*B+c*ne,r[1]=d*T+m*C+f*D+u*re,r[5]=d*x+m*I+f*W+u*q,r[9]=d*E+m*k+f*Y+u*te,r[13]=d*U+m*G+f*B+u*ne,r[2]=g*T+_*C+p*D+h*re,r[6]=g*x+_*I+p*W+h*q,r[10]=g*E+_*k+p*Y+h*te,r[14]=g*U+_*G+p*B+h*ne,r[3]=v*T+y*C+S*D+A*re,r[7]=v*x+y*I+S*W+A*q,r[11]=v*E+y*k+S*Y+A*te,r[15]=v*U+y*G+S*B+A*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],m=e[6],f=e[10],u=e[14],g=e[3],_=e[7],p=e[11],h=e[15],v=l*u-c*f,y=o*u-c*m,S=o*f-l*m,A=a*u-c*d,T=a*f-l*d,x=a*m-o*d;return t*(_*v-p*y+h*S)-i*(g*v-p*A+h*T)+s*(g*y-_*A+h*x)-r*(g*S-_*T+p*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],m=e[9],f=e[10],u=e[11],g=e[12],_=e[13],p=e[14],h=e[15],v=t*o-i*a,y=t*l-s*a,S=t*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=d*_-m*g,U=d*p-f*g,C=d*h-u*g,I=m*p-f*_,k=m*h-u*_,G=f*h-u*p,D=v*G-y*k+S*I+A*C-T*U+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/D;return e[0]=(o*G-l*k+c*I)*W,e[1]=(s*k-i*G-r*I)*W,e[2]=(_*x-p*T+h*A)*W,e[3]=(f*T-m*x-u*A)*W,e[4]=(l*C-a*G-c*U)*W,e[5]=(t*G-s*C+r*U)*W,e[6]=(p*S-g*x-h*y)*W,e[7]=(d*x-f*S+u*y)*W,e[8]=(a*k-o*C+c*E)*W,e[9]=(i*C-t*k-r*E)*W,e[10]=(g*T-_*S+h*v)*W,e[11]=(m*S-d*T-u*v)*W,e[12]=(o*U-a*I-l*E)*W,e[13]=(t*I-i*U+s*E)*W,e[14]=(_*y-g*A-p*v)*W,e[15]=(d*A-m*y+f*v)*W,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,m=o+o,f=r*c,u=r*d,g=r*m,_=a*d,p=a*m,h=o*m,v=l*c,y=l*d,S=l*m,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+h))*A,s[1]=(u+S)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(u-S)*T,s[5]=(1-(f+h))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(g+y)*x,s[9]=(p-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length();const o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);const c=1/a,d=1/o,m=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=d,Fn.elements[5]*=d,Fn.elements[6]*=d,Fn.elements[8]*=m,Fn.elements[9]*=m,Fn.elements[10]*=m,t.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=qn,l=!1){const c=this.elements,d=2*r/(t-e),m=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=qn,l=!1){const c=this.elements,d=2/(t-e),m=2/(i-s),f=-(t+e)/(t-e),u=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===qn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ya.prototype.isMatrix4=!0;let vt=Ya;const hs=new L,Fn=new vt,ip=new L(0,0,0),sp=new L(1,1,1),Ai=new L,Ur=new L,wn=new L,af=new vt,of=new as;class In{constructor(e=0,t=0,i=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rp=0;const lf=new L,ps=new as,ci=new vt,Nr=new L,Ks=new L,ap=new L,op=new as,cf=new L(1,0,0),ff=new L(0,1,0),df=new L(0,0,1),uf={type:"added"},lp={type:"removed"},ms={type:"childadded",child:null},_o={type:"childremoved",child:null};class Ht extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new L,t=new In,i=new as,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new qe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ks,Nr,this.up):ci.lookAt(Nr,Ks,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ci),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uf),ms.child=e,this.dispatchEvent(ms),ms.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uf),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new L(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=d.position.distanceTo(m.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=cc(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Mo(a,r,e+1/3),this.g=Mo(a,r,e),this.b=Mo(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){const i=kd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return lt.workingToColorSpace(rn.copy(this),e),Math.round(ot(rn.r*255,0,255))*65536+Math.round(ot(rn.g*255,0,255))*256+Math.round(ot(rn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(rn.copy(this),t);const i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=pn){lt.workingToColorSpace(rn.copy(this),e);const t=rn.r,i=rn.g,s=rn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Fr);const i=ur(Ri.h,Fr.h,t),s=ur(Ri.s,Fr.s,t),r=ur(Ri.l,Fr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Ye;Ye.NAMES=kd;class hc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new hc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fp extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const On=new L,fi=new L,So=new L,di=new L,gs=new L,xs=new L,hf=new L,yo=new L,bo=new L,wo=new L,Eo=new Dt,To=new Dt,Ao=new Dt;class Ln{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),fi.subVectors(i,t),So.subVectors(e,t);const a=On.dot(On),o=On.dot(fi),l=On.dot(So),c=fi.dot(fi),d=fi.dot(So),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const f=1/m,u=(c*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Eo.setScalar(0),To.setScalar(0),Ao.setScalar(0),Eo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,i),Ao.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Eo,r.x),a.addScaledVector(To,r.y),a.addScaledVector(Ao,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),fi.subVectors(e,t),On.cross(fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Ln.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;gs.subVectors(s,i),xs.subVectors(r,i),yo.subVectors(e,i);const l=gs.dot(yo),c=xs.dot(yo);if(l<=0&&c<=0)return t.copy(i);bo.subVectors(e,s);const d=gs.dot(bo),m=xs.dot(bo);if(d>=0&&m<=d)return t.copy(s);const f=l*m-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(gs,a);wo.subVectors(e,r);const u=gs.dot(wo),g=xs.dot(wo);if(g>=0&&u<=g)return t.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(xs,o);const p=d*g-u*m;if(p<=0&&m-d>=0&&u-g>=0)return hf.subVectors(r,s),o=(m-d)/(m-d+(u-g)),t.copy(s).addScaledVector(hf,o);const h=1/(p+_+f);return a=_*h,o=f*h,t.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class os{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),kr.subVectors(this.max,Zs),_s.subVectors(e.a,Zs),vs.subVectors(e.b,Zs),Ms.subVectors(e.c,Zs),Ci.subVectors(vs,_s),Pi.subVectors(Ms,vs),qi.subVectors(_s,Ms);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return!Ro(t,_s,vs,Ms,kr)||(t=[1,0,0,0,1,0,0,0,1],!Ro(t,_s,vs,Ms,kr))?!1:(Br.crossVectors(Ci,Pi),t=[Br.x,Br.y,Br.z],Ro(t,_s,vs,Ms,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new L,new L,new L,new L,new L,new L,new L,new L],kn=new L,Or=new os,_s=new L,vs=new L,Ms=new L,Ci=new L,Pi=new L,qi=new L,Zs=new L,kr=new L,Br=new L,$i=new L;function Ro(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),d=i.dot($i);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const kt=new L,zr=new Ze;let dp=0;class An extends rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}}class Bd extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zd extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}}const up=new os,Js=new L,Co=new L;class Vs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):up.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);const t=Js.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Co)),this.expandByPoint(Js.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hp=0;const Pn=new vt,Po=new Ht,Ss=new L,En=new os,Qs=new os,Yt=new L;class fn extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?zd:Bd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return Po.lookAt(e),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(En.min,Qs.min),En.expandByPoint(Yt),Yt.addVectors(En.max,Qs.max),En.expandByPoint(Yt)):(En.expandByPoint(Qs.min),En.expandByPoint(Qs.max))}En.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Yt.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),Yt.add(Ss)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new L,l[U]=new L;const d=new L,m=new L,f=new L,u=new Ze,g=new Ze,_=new Ze,p=new L,h=new L;function v(U,C,I){c[U]=c[C]=c[I]=1,d.fromBufferAttribute(i,U),m.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),u.fromBufferAttribute(r,U),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),m.sub(d),f.sub(d),g.sub(u),_.sub(u);const k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(p.copy(m).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(k),h.copy(f).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(k),o[U].add(p),o[C].add(p),o[I].add(p),l[U].add(h),l[C].add(h),l[I].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,C=y.length;U<C;++U){const I=y[U],k=I.start,G=I.count;for(let D=k,W=k+G;D<W;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new L,A=new L,T=new L,x=new L;function E(U){T.fromBufferAttribute(s,U),x.copy(T);const C=o[U];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(x,C);const k=A.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,k)}for(let U=0,C=i.count;U<C;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,d=new L,m=new L;if(e)for(let f=0,u=e.count;f<u;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,m=o.normalized,f=new c.constructor(l.length*d);let u=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*d;for(let h=0;h<d;h++)f[g++]=c[u++]}return new An(f,d,m)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){const f=c[d],u=e(f,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let m=0,f=c.length;m<f;m++){const u=c[m];d.push(u.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],m=r[c];for(let f=0,u=m.length;f<u;f++)d.push(m[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lo=new L,pp=new L,mp=new qe;class gi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Lo.subVectors(i,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Lo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||mp.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gp=0;class ls extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=dr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const hi=new L,Do=new L,Gr=new L,Hr=new L;class pc{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Do.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Do);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Hr.dot(this.direction),l=-Hr.dot(Gr),c=Hr.lengthSq(),d=Math.abs(1-a*a);let m,f,u,g;if(d>0)if(m=a*l-o,f=a*o-l,g=r*d,m>=0)if(f>=-g)if(f<=g){const _=1/d;m*=_,f*=_,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f<=-g?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c):f<=g?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Do).addScaledVector(Gr,f),u}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,h=i.x-a.x,v=i.y-a.y,y=i.z-a.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(d);let x,E,U,C,I,k,G,D,W,Y,B,re;if(S>=A&&S>=T?(U=l,k=m,W=g,re=h,l>=0?(x=c,E=d,C=f,I=u,G=_,D=p,Y=v,B=y):(x=d,E=c,C=u,I=f,G=p,D=_,Y=y,B=v)):A>=T?(U=c,k=f,W=_,re=v,c>=0?(x=d,E=l,C=u,I=m,G=p,D=g,Y=y,B=h):(x=l,E=d,C=m,I=u,G=g,D=p,Y=h,B=y)):(U=d,k=u,W=p,re=y,d>=0?(x=l,E=c,C=m,I=f,G=g,D=_,Y=h,B=v):(x=c,E=l,C=f,I=m,G=_,D=g,Y=v,B=h)),U===0)return null;const q=x/U,te=E/U,ne=1/U,Ae=C-q*k,Be=I-te*k,K=G-q*W,he=D-te*W,Ee=Y-q*re,Fe=B-te*re,de=Ee*he-Fe*K,Ve=Ae*Fe-Be*Ee,dt=K*Be-he*Ae;if(s){if(de<0||Ve<0||dt<0)return null}else if((de<0||Ve<0||dt<0)&&(de>0||Ve>0||dt>0))return null;const ke=de+Ve+dt;if(ke===0)return null;const ct=ne*(de*k+Ve*W+dt*re);return(ke>0?ct<0:ct>0)?null:this.at(ct/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pf=new vt,Yi=new pc,Vr=new Vs,mf=new L,Wr=new L,Xr=new L,qr=new L,Io=new L,$r=new L,gf=new L,Yr=new L;class fe extends Ht{constructor(e=new fn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],m=r[l];d!==0&&(Io.fromBufferAttribute(m,e),a?$r.addScaledVector(Io,d):$r.addScaledVector(Io.sub(t),d))}t.add($r)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(Vr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Vr,mf)===null||Yi.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(pf),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let S=v,A=y;S<A;S+=3){const T=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=Kr(this,h,e,i,c,d,m,T,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=g,h=_;p<h;p+=3){const v=o.getX(p),y=o.getX(p+1),S=o.getX(p+2);s=Kr(this,a,e,i,c,d,m,v,y,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],v=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let S=v,A=y;S<A;S+=3){const T=S,x=S+1,E=S+2;s=Kr(this,h,e,i,c,d,m,T,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,h=_;p<h;p+=3){const v=p,y=p+1,S=p+2;s=Kr(this,a,e,i,c,d,m,v,y,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function xp(n,e,t,i,s,r,a,o){let l;if(e.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ts,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:n}}function Kr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Wr),n.getVertexPosition(l,Xr),n.getVertexPosition(c,qr);const d=xp(n,e,t,i,Wr,Xr,qr,gf);if(d){const m=new L;Ln.getBarycoord(gf,Wr,Xr,qr,m),s&&(d.uv=Ln.getInterpolatedAttribute(s,o,l,c,m,new Ze)),r&&(d.uv1=Ln.getInterpolatedAttribute(r,o,l,c,m,new Ze)),a&&(d.normal=Ln.getInterpolatedAttribute(a,o,l,c,m,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};Ln.getNormal(Wr,Xr,qr,f.normal),d.face=f,d.barycoord=m}return d}class Gd extends ln{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,d=jt,m,f){super(null,a,o,l,c,d,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pa extends An{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ys=new vt,xf=new vt,Zr=[],_f=new os,_p=new vt,js=new fe,er=new Vs;class Hd extends fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),_f.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(_f)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),er.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),xf.multiplyMatrices(i,ys),js.matrixWorld=xf,js.raycast(e,Zr);for(let a=0,o=Zr.length;a<o;a++){const l=Zr[a];l.instanceId=r,l.object=this,t.push(l)}Zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gd(new Float32Array(s*this.count),s,this.count,rc,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ki=new Vs,vp=new Ze(.5,.5),Jr=new L;class Sr{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],f=r[6],u=r[7],g=r[8],_=r[9],p=r[10],h=r[11],v=r[12],y=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,u-d,h-g,A-v).normalize(),s[1].setComponents(c+a,u+d,h+g,A+v).normalize(),s[2].setComponents(c+o,u+m,h+_,A+y).normalize(),s[3].setComponents(c-o,u-m,h-_,A-y).normalize(),i)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,u-f,h-p,A-S).normalize();else if(s[4].setComponents(c-l,u-f,h-p,A-S).normalize(),t===qn)s[5].setComponents(c+l,u+f,h+p,A+S).normalize();else if(t===vr)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=vp.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vf=new vt;class mc{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Sr),i[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Sr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new mc().copy(this)}}class Vd extends ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const La=new L,Da=new L,Mf=new vt,tr=new pc,Qr=new Vs,Uo=new L,Sf=new L;class Mp extends Ht{constructor(e=new fn,t=new Vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=La.distanceTo(Da);e.setAttribute("lineDistance",new St(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Mf.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Mf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=u,p=g-1;_<p;_+=c){const h=d.getX(_),v=d.getX(_+1),y=jr(this,e,tr,l,h,v,_);y&&t.push(y)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(u),h=jr(this,e,tr,l,_,p,g-1);h&&t.push(h)}}else{const u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=u,p=g-1;_<p;_+=c){const h=jr(this,e,tr,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){const _=jr(this,e,tr,l,g-1,u,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(La.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(La,Da,Uo,Sf)>i)return;Uo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Uo);if(!(c<e.near||c>e.far))return{distance:c,point:Sf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const yf=new L,bf=new L;class Sp extends Mp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),bf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yf.distanceTo(bf);e.setAttribute("lineDistance",new St(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wd extends ln{constructor(e=[],t=Ns,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends ln{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ks extends ln{constructor(e,t,i=ri,s,r,a,o=jt,l=jt,c,d=zi,m=1){if(d!==zi&&d!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:m};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qd extends ks{constructor(e,t=ri,i=Ns,s,r,a=jt,o=jt,l,c=zi){const d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $d extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zt extends fn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],m=[];let f=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(m,2));function g(_,p,h,v,y,S,A,T,x,E,U){const C=S/x,I=A/E,k=S/2,G=A/2,D=T/2,W=x+1,Y=E+1;let B=0,re=0;const q=new L;for(let te=0;te<Y;te++){const ne=te*I-G;for(let Ae=0;Ae<W;Ae++){const Be=Ae*C-k;q[_]=Be*v,q[p]=ne*y,q[h]=D,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[h]=T>0?1:-1,d.push(q.x,q.y,q.z),m.push(Ae/x),m.push(1-te/E),B+=1}}for(let te=0;te<E;te++)for(let ne=0;ne<x;ne++){const Ae=f+ne+W*te,Be=f+ne+W*(te+1),K=f+(ne+1)+W*(te+1),he=f+(ne+1)+W*te;l.push(Ae,Be,he),l.push(Be,K,he),re+=6}o.addGroup(u,re,U),u+=re,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ka extends fn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,d=new Ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){const u=i+m/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ti extends fn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],m=[],f=[],u=[];let g=0;const _=[],p=i/2;let h=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(u,2));function v(){const S=new L,A=new L;let T=0;const x=(t-e)/i;for(let E=0;E<=r;E++){const U=[],C=E/r,I=C*(t-e)+e;for(let k=0;k<=s;k++){const G=k/s,D=G*l+o,W=Math.sin(D),Y=Math.cos(D);A.x=I*W,A.y=-C*i+p,A.z=I*Y,m.push(A.x,A.y,A.z),S.set(W,x,Y).normalize(),f.push(S.x,S.y,S.z),u.push(G,1-C),U.push(g++)}_.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){const C=_[U][E],I=_[U+1][E],k=_[U+1][E+1],G=_[U][E+1];(e>0||U!==0)&&(d.push(C,I,G),T+=3),(t>0||U!==r-1)&&(d.push(I,k,G),T+=3)}c.addGroup(h,T,0),h+=T}function y(S){const A=g,T=new Ze,x=new L;let E=0;const U=S===!0?e:t,C=S===!0?1:-1;for(let k=1;k<=s;k++)m.push(0,p*C,0),f.push(0,C,0),u.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const D=k/s*l+o,W=Math.cos(D),Y=Math.sin(D);x.x=U*Y,x.y=p*C,x.z=U*W,m.push(x.x,x.y,x.z),f.push(0,C,0),T.x=W*.5+.5,T.y=Y*.5*C+.5,u.push(T.x,T.y),g++}for(let k=0;k<s;k++){const G=A+k,D=I+k;S===!0?d.push(D,D+1,G):d.push(D+1,D,G),E+=3}c.addGroup(h,E,S===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gc extends ti{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new gc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends fn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),d(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new L,S=new L,A=new L;for(let T=0;T<t.length;T+=3)u(t[T+0],y),u(t[T+1],S),u(t[T+2],A),l(y,S,A,v)}function l(v,y,S,A){const T=A+1,x=[];for(let E=0;E<=T;E++){x[E]=[];const U=v.clone().lerp(S,E/T),C=y.clone().lerp(S,E/T),I=T-E;for(let k=0;k<=I;k++)k===0&&E===T?x[E][k]=U:x[E][k]=U.clone().lerp(C,k/I)}for(let E=0;E<T;E++)for(let U=0;U<2*(T-E)-1;U++){const C=Math.floor(U/2);U%2===0?(f(x[E][C+1]),f(x[E+1][C]),f(x[E][C])):(f(x[E][C+1]),f(x[E+1][C+1]),f(x[E+1][C]))}}function c(v){const y=new L;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(v),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function d(){const v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const S=p(v)/2/Math.PI+.5,A=h(v)/Math.PI+.5;a.push(S,1-A)}g(),m()}function m(){for(let v=0;v<a.length;v+=6){const y=a[v+0],S=a[v+2],A=a[v+4],T=Math.max(y,S,A),x=Math.min(y,S,A);T>.9&&x<.1&&(y<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,y){const S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function g(){const v=new L,y=new L,S=new L,A=new L,T=new Ze,x=new Ze,E=new Ze;for(let U=0,C=0;U<r.length;U+=9,C+=6){v.set(r[U+0],r[U+1],r[U+2]),y.set(r[U+3],r[U+4],r[U+5]),S.set(r[U+6],r[U+7],r[U+8]),T.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),A.copy(v).add(y).add(S).divideScalar(3);const I=p(A);_(T,C+0,v,I),_(x,C+2,y,I),_(E,C+4,S,I)}}function _(v,y,S,A){A<0&&v.x===1&&(a[y]=v.x-1),S.x===0&&S.z===0&&(a[y]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.vertices,e.indices,e.radius,e.detail)}}const ea=new L,ta=new L,No=new L,na=new Ln;class yp extends fn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Ps*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],m=new Array(3),f=new Map,u=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:h}=na;if(_.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),h.fromBufferAttribute(o,c[2]),na.getNormal(No),m[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,m[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,m[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let v=0;v<3;v++){const y=(v+1)%3,S=m[v],A=m[y],T=na[d[v]],x=na[d[y]],E=`${S}_${A}`,U=`${A}_${S}`,C=f.get(U);C?(No.dot(C.normal)<=r&&(u.push(T.x,T.y,T.z),u.push(x.x,x.y,x.z)),f.set(U,null)):f.has(E)||f.set(E,{index0:c[v],index1:c[y],normal:No.clone()})}}for(const g of f.values())if(g){const{index0:_,index1:p}=g;ea.fromBufferAttribute(o,_),ta.fromBufferAttribute(o,p),u.push(ea.x,ea.y,ea.z),u.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new St(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ws extends xc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ws(e.radius,e.detail)}}class Za extends fn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,m=e/o,f=t/l,u=[],g=[],_=[],p=[];for(let h=0;h<d;h++){const v=h*f-a;for(let y=0;y<c;y++){const S=y*m-r;g.push(S,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<o;v++){const y=v+c*h,S=v+c*(h+1),A=v+1+c*(h+1),T=v+1+c*h;u.push(y,S,T),u.push(S,A,T)}this.setIndex(u),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wn extends fn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let m=e;const f=(t-e)/s,u=new L,g=new Ze;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const h=r+p/i*a;u.x=m*Math.cos(h),u.y=m*Math.sin(h),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,d.push(g.x,g.y)}m+=f}for(let _=0;_<s;_++){const p=_*(i+1);for(let h=0;h<i;h++){const v=h+p,y=v,S=v+i+1,A=v+i+2,T=v+1;o.push(y,S,T),o.push(S,A,T)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _c extends fn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],m=new L,f=new L,u=[],g=[],_=[],p=[];for(let h=0;h<=i;h++){const v=[],y=h/i,S=a+y*o,A=e*Math.cos(S),T=Math.sqrt(e*e-A*A);let x=0;h===0&&a===0?x=.5/t:h===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const U=E/t,C=s+U*r;m.x=-T*Math.cos(C),m.y=A,m.z=T*Math.sin(C),g.push(m.x,m.y,m.z),f.copy(m).normalize(),_.push(f.x,f.y,f.z),p.push(U+x,1-y),v.push(c++)}d.push(v)}for(let h=0;h<i;h++)for(let v=0;v<t;v++){const y=d[h][v+1],S=d[h][v],A=d[h+1][v],T=d[h+1][v+1];(h!==0||a>0)&&u.push(y,S,T),(h!==i-1||l<Math.PI)&&u.push(S,A,T)}this.setIndex(u),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ds extends fn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],m=[],f=new L,u=new L,g=new L;for(let _=0;_<=i;_++){const p=a+_/i*o;for(let h=0;h<=s;h++){const v=h/s*r;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(u,f).normalize(),d.push(g.x,g.y,g.z),m.push(h/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const h=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,S=(s+1)*_+p;l.push(h,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Bs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(wf(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function un(n){const e={};for(let t=0;t<n.length;t++){const i=Bs(n[t]);for(const s in i)e[s]=i[s]}return e}function wf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function bp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const wp={clone:Bs,merge:un};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ap extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class As extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ft extends ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rp extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cp extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kd extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Pp extends Kd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fo=new vt,Ef=new L,Tf=new L;class Lp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ia=new L,sa=new as,Kn=new L;class Zd extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ia,sa,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ia,sa,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ia,sa,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new L,Af=new Ze,Rf=new Ze;class Hn extends Zd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ps*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Jd extends Zd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Dp extends Lp{constructor(){super(new Jd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ip extends Kd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const bs=-90,ws=1;class kl extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(bs,ws,e,t);s.layers=this.layers,this.add(s);const r=new Hn(bs,ws,e,t);r.layers=this.layers,this.add(r);const a=new Hn(bs,ws,e,t);a.layers=this.layers,this.add(a);const o=new Hn(bs,ws,e,t);o.layers=this.layers,this.add(o);const l=new Hn(bs,ws,e,t);l.layers=this.layers,this.add(l);const c=new Hn(bs,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Up extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Cf=new vt;class Np{constructor(e,t,i=0,s=1/0){this.ray=new pc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(e,t=!0,i=[]){return Bl(e,this,i,t),i.sort(Pf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Bl(e[s],this,i,t);return i.sort(Pf),i}}function Pf(n,e){return n.distance-e.distance}function Bl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],e,t,!0)}}function Lf(n,e,t,i){const s=Fp(i);switch(t){case Rd:return n*e;case rc:return n*e/s.components*s.byteLength;case ac:return n*e/s.components*s.byteLength;case ns:return n*e*2/s.components*s.byteLength;case oc:return n*e*2/s.components*s.byteLength;case Cd:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case lc:return n*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:case dl:return Math.max(n,16)*Math.max(e,8)/4;case ll:case fl:return Math.max(n,8)*Math.max(e,8)/2;case ul:case hl:case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:case wa:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Il:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(n){switch(n){case Tn:case wd:return{byteLength:1,components:1};case _r:case Ed:case ai:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case ri:case nc:case Xn:return{byteLength:4,components:1};case Td:case Ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window!="undefined"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Op(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,m=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function i(o,l,c){const d=l.array,m=l.updateRanges;if(n.bindBuffer(c,o),m.length===0)n.bufferSubData(c,0,d);else{m.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<m.length;u++){const g=m[f],_=m[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,m[f]=_)}m.length=f+1;for(let u=0,g=m.length;u<g;u++){const _=m[u];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:kp,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:Gp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:Kp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:f0,emissivemap_fragment:d0,emissivemap_pars_fragment:u0,colorspace_fragment:h0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:I0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:k0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:$0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:K0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:Mm,shadowmap_vertex:Sm,shadowmask_pars_fragment:ym,skinbase_vertex:bm,skinning_pars_vertex:wm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Im,uv_pars_vertex:Um,uv_vertex:Nm,worldpos_vertex:Fm,background_vert:Om,background_frag:km,backgroundCube_vert:Bm,backgroundCube_frag:zm,cube_vert:Gm,cube_frag:Hm,depth_vert:Vm,depth_frag:Wm,distance_vert:Xm,distance_frag:qm,equirect_vert:$m,equirect_frag:Ym,linedashed_vert:Km,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Qm,meshlambert_vert:jm,meshlambert_frag:eg,meshmatcap_vert:tg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:fg,points_vert:dg,points_frag:ug,shadow_vert:hg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},we={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Jn={basic:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ye(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([we.points,we.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([we.common,we.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([we.sprite,we.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:un([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:un([we.lights,we.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Jn.physical={uniforms:un([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const ra={r:0,b:0,g:0},xg=new vt,jd=new qe;jd.set(-1,0,0,0,1,0,0,0,1);function _g(n,e,t,i,s,r){const a=new Ye(0);let o=s===!0?0:1,l,c,d=null,m=0,f=null;function u(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(v){let y=!1;const S=u(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,y){const S=u(y);S&&S.isCubeTexture?(c===void 0&&(c=new fe(new zt(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Bs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,(d!==S||m!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=S,m=S.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new fe(new Za(2,2),new Gi({name:"BackgroundMaterial",uniforms:Bs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||m!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=S,m=S.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(ra,Yd(n)),t.buffers.color.setClear(ra.r,ra.g,ra.b,y,r)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:_,dispose:h}}function vg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(I,k,G,D,W){let Y=!1;const B=m(I,D,G,k);r!==B&&(r=B,c(r.object)),Y=u(I,D,G,W),Y&&g(I,D,G,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(I,k,G,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function m(I,k,G,D){const W=D.wireframe===!0;let Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);const B=I.isInstancedMesh===!0?I.id:0;let re=Y[B];re===void 0&&(re={},Y[B]=re);let q=re[G.id];q===void 0&&(q={},re[G.id]=q);let te=q[W];return te===void 0&&(te=f(l()),q[W]=te),te}function f(I){const k=[],G=[],D=[];for(let W=0;W<t;W++)k[W]=0,G[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:D,object:I,attributes:{},index:null}}function u(I,k,G,D){const W=r.attributes,Y=k.attributes;let B=0;const re=G.getAttributes();for(const q in re)if(re[q].location>=0){const ne=W[q];let Ae=Y[q];if(Ae===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Ae=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Ae=I.instanceColor)),ne===void 0||ne.attribute!==Ae||Ae&&ne.data!==Ae.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(I,k,G,D){const W={},Y=k.attributes;let B=0;const re=G.getAttributes();for(const q in re)if(re[q].location>=0){let ne=Y[q];ne===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));const Ae={};Ae.attribute=ne,ne&&ne.data&&(Ae.data=ne.data),W[q]=Ae,B++}r.attributes=W,r.attributesNum=B,r.index=D}function _(){const I=r.newAttributes;for(let k=0,G=I.length;k<G;k++)I[k]=0}function p(I){h(I,0)}function h(I,k){const G=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;G[I]=1,D[I]===0&&(n.enableVertexAttribArray(I),D[I]=1),W[I]!==k&&(n.vertexAttribDivisor(I,k),W[I]=k)}function v(){const I=r.newAttributes,k=r.enabledAttributes;for(let G=0,D=k.length;G<D;G++)k[G]!==I[G]&&(n.disableVertexAttribArray(G),k[G]=0)}function y(I,k,G,D,W,Y,B){B===!0?n.vertexAttribIPointer(I,k,G,W,Y):n.vertexAttribPointer(I,k,G,D,W,Y)}function S(I,k,G,D){_();const W=D.attributes,Y=G.getAttributes(),B=k.defaultAttributeValues;for(const re in Y){const q=Y[re];if(q.location>=0){let te=W[re];if(te===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){const ne=te.normalized,Ae=te.itemSize,Be=e.get(te);if(Be===void 0)continue;const K=Be.buffer,he=Be.type,Ee=Be.bytesPerElement,Fe=he===n.INT||he===n.UNSIGNED_INT||te.gpuType===nc;if(te.isInterleavedBufferAttribute){const de=te.data,Ve=de.isInterleavedBuffer===!0?de.stride:de.itemSize,dt=te.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let ke=0;ke<q.locationSize;ke++)h(q.location+ke,de.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ke=0;ke<q.locationSize;ke++)p(q.location+ke);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ke=0;ke<q.locationSize;ke++)y(q.location+ke,Ae/q.locationSize,he,ne,Ve*Ee,(dt+Ae/q.locationSize*ke)*Ee,Fe)}else{if(te.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)h(q.location+de,te.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let de=0;de<q.locationSize;de++)p(q.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<q.locationSize;de++)y(q.location+de,Ae/q.locationSize,he,ne,Ae*Ee,Ae/q.locationSize*de*Ee,Fe)}}else if(B!==void 0){const ne=B[re];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(q.location,ne);break;case 3:n.vertexAttrib3fv(q.location,ne);break;case 4:n.vertexAttrib4fv(q.location,ne);break;default:n.vertexAttrib1fv(q.location,ne)}}}}v()}function A(){U();for(const I in i){const k=i[I];for(const G in k){const D=k[G];for(const W in D){const Y=D[W];for(const B in Y)d(Y[B].object),delete Y[B];delete D[W]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const k=i[I.id];for(const G in k){const D=k[G];for(const W in D){const Y=D[W];for(const B in Y)d(Y[B].object),delete Y[B];delete D[W]}}delete i[I.id]}function x(I){for(const k in i){const G=i[k];for(const D in G){const W=G[D];if(W[I.id]===void 0)continue;const Y=W[I.id];for(const B in Y)d(Y[B].object),delete Y[B];delete W[I.id]}}}function E(I){for(const k in i){const G=i[k],D=I.isInstancedMesh===!0?I.id:0,W=G[D];if(W!==void 0){for(const Y in W){const B=W[Y];for(const re in B)d(B[re].object),delete B[re];delete W[Y]}delete G[D],Object.keys(G).length===0&&delete i[k]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function Mg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let u=0;u<d;u++)f+=c[u];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==jn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==Xn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Xe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:T}}function yg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new gi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const u=m.length!==0||f||i!==0||s;return s=f,i=m.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=d(m,f,0)},this.setState=function(m,f,u){const g=m.clippingPlanes,_=m.clipIntersection,p=m.clipShadows,h=n.get(m);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{const v=r?0:i,y=v*4;let S=h.clippingState||null;l.value=S,S=d(g,f,y,u);for(let A=0;A!==y;++A)S[A]=t[A];h.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(m,f,u,g){const _=m!==null?m.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=u+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,S=u;y!==_;++y,S+=4)a.copy(m[y]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class vc extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Cs});r.uniforms.tEquirect.value=t;const a=new fe(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Mn),new kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Df=256,bg=3,wg=20,eu=256,tu=16,Eg=3,Tg=new L,Ag=new Ye;class Ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kl(1,10,null),this._boxMesh=new fe(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Tg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ag));const p=new kl(i,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Df,Ud(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===gr?this._setSize(e.image.length===0?Df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=If(e,!1,!1),i=Math.log2(e)-bg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=If(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tu);for(let a=0;a<=i;a++){const o=Ia.lodToRoughness(a,i);if(a>i-Eg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(eu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function If(n,e,t){return new vc(n,{minFilter:Ui,generateMipmaps:e,type:ai,colorSpace:Aa,depthBuffer:t})}function Cr(n,e,t){return new Gi({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:gn,blending:Cs,depthTest:!1,depthWrite:!1})}function Rg(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eu}u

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
	`)}function Cg(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tu}},`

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
	`)}function Pg(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`)}function Uf(){return Cr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(){return Cr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===co||u===fo)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const _=new vc(g.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,g=u===co||u===fo,_=u===Ns||u===gr;if(g||_){let p=t.get(f);const h=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Ia(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ia(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",d),p.texture):null}}}return f}function o(f,u){return u===co?f.mapping=Ns:u===fo&&(f.mapping=gr),f}function l(f){let u=0;const g=6;for(let _=0;_<g;_++)f[_]!==void 0&&u++;return u===g}function c(f){const u=f.target;u.removeEventListener("dispose",c);const g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(f){const u=f.target;u.removeEventListener("dispose",d);const g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function Dg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&va("WebGLRenderer: "+i+" extension not supported."),s}}}function Ig(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){const _=g.attributes;for(const p in _)e.update(_[p],n.ARRAY_BUFFER)}function m(g){const _=g.index,p=g.attributes.position;let h=0;if(p===void 0)return;const v=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?zd:Bd,S=new y(Math.ceil(v/3)*6,1),A=S.array;if(_!==null){const x=_.array;h=_.version;for(let E=0,U=0;E<v;E+=3){const C=x[E+0],I=x[E+1],k=x[E+2];A[U++]=C,A[U++]=I,A[U++]=I,A[U++]=k,A[U++]=k,A[U++]=C}}else{h=p.version;for(let x=0,E=0;x<v;x+=3){const U=x+0,C=x+1,I=x+2;A[E++]=U,A[E++]=C,A[E++]=C,A[E++]=I,A[E++]=I,A[E++]=U}}S.version=h;const T=r.get(g);T&&e.remove(T),r.set(g,S)}function f(g){const _=r.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&m(g)}else m(g);return r.get(g)}function u(){for(const g in s){const _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:f,dispose:u}}function Ug(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){n.drawElements(i,f,r,m*a),t.update(f,i,1)}function c(m,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,m*a,u),t.update(f,i,u))}function d(m,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,u);let _=0;for(let p=0;p<u;p++)_+=f[p];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Ng(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Fg(n,e,t){const i=new WeakMap,s=new Dt;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==m){let C=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var u=C;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let A=o.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*T*4*m),E=new Od(x,A,T,m);E.type=Xn,E.needsUpdate=!0;const U=S*4;for(let I=0;I<m;I++){const k=h[I],G=v[I],D=y[I],W=A*T*4*I;for(let Y=0;Y<k.count;Y++){const B=Y*U;g===!0&&(s.fromBufferAttribute(k,Y),x[W+B+0]=s.x,x[W+B+1]=s.y,x[W+B+2]=s.z,x[W+B+3]=0),_===!0&&(s.fromBufferAttribute(G,Y),x[W+B+4]=s.x,x[W+B+5]=s.y,x[W+B+6]=s.z,x[W+B+7]=0),p===!0&&(s.fromBufferAttribute(D,Y),x[W+B+8]=s.x,x[W+B+9]=s.y,x[W+B+10]=s.z,x[W+B+11]=D.itemSize===4?s.w:1)}}f={count:m,texture:E,size:new Ze(A,T)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Og(n,e,t,i,s){let r=new WeakMap;function a(c){const d=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return f}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const kg={[xd]:"LINEAR_TONE_MAPPING",[_d]:"REINHARD_TONE_MAPPING",[vd]:"CINEON_TONE_MAPPING",[tc]:"ACES_FILMIC_TONE_MAPPING",[Sd]:"AGX_TONE_MAPPING",[yd]:"NEUTRAL_TONE_MAPPING",[Md]:"CUSTOM_TONE_MAPPING"};function Bg(n,e,t,i,s,r){const a=new ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new fn;d.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new St([0,2,0,0,2,0],2));const m=new Ap({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(d,m),u=new Jd(-1,1,1,-1,0,1);let g=null,_=null,p=!1,h,v=null,y=[],S=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<y.length;x++){const E=y[x];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){y=A,S=y.length>0&&y[0].isRenderPass===!0;const T=a.width,x=a.height;y.length>0&&o===null&&(o=new ei(T,x,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new ei(T,x,{type:ai,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&y.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ks(T,x),r===!0&&(c.format=Ni,c.type=Fs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<y.length;U++){const C=y[U];C.setSize&&C.setSize(T,x),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(p||A.toneMapping===vi&&y.length===0)return!1;if(v=T,T!==null){const x=T.width,E=T.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return S===!1&&A.setRenderTarget(a),h=A.toneMapping,A.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=h,p=!0;let x=a,E=o;for(let U=0;U<y.length;U++){const C=y[U];C.enabled!==!1&&(C.render(A,E,x,T),C.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,m.defines={},lt.getTransfer(g)===bt&&(m.defines.SRGB_TRANSFER="");const U=kg[_];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(f,u),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}const nu=new ln,iu=new ks(1,1),su=new qd(1),ru=new Od,au=new np,ou=new Wd,Ff=[],Of=[],kf=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Xs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ja(n,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function Vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Wg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),Xt(t,i)}}function Xg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Bf.set(i),n.uniformMatrix3fv(this.addr,!1,Bf),Xt(t,i)}}function qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),Xt(t,i)}}function $g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Jg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Qa(n){return n.version===0&&(n.compareFunction=Dd,n.needsUpdate=!0),n}function tx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qa(iu):r=nu,t.setTexture2D(e||r,s)}function nx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||au,s)}function ix(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qa(su):r=ou,t.setTextureCube(e||r,s)}function sx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ru,s)}function rx(n){switch(n){case 5126:return zg;case 35664:return Gg;case 35665:return Hg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return $g;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Qg;case 36295:return jg;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(n,e){n.uniform1fv(this.addr,e)}function ox(n,e){const t=Xs(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){const t=Xs(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){const t=Xs(e,this.size,4);n.uniform4fv(this.addr,t)}function fx(n,e){const t=Xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dx(n,e){const t=Xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ux(n,e){const t=Xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function _x(n,e){n.uniform2uiv(this.addr,e)}function vx(n,e){n.uniform3uiv(this.addr,e)}function Mx(n,e){n.uniform4uiv(this.addr,e)}function Sx(n,e,t){const i=this.cache,s=e.length,r=Ja(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qa(iu):a=nu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yx(n,e,t){const i=this.cache,s=e.length,r=Ja(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||au,r[a])}function bx(n,e,t){const i=this.cache,s=e.length,r=Ja(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qa(su):a=ou;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wx(n,e,t){const i=this.cache,s=e.length,r=Ja(t,s);Wt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ru,r[a])}function Ex(n){switch(n){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return fx;case 35675:return dx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}class Tx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}}class Ax{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}}class Rx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Gf(n,e){n.seq.push(e),n.map[e.id]=e}function Cx(n,e,t){const i=n.name,s=i.length;for(Oo.lastIndex=0;;){const r=Oo.exec(i),a=Oo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gf(t,c===void 0?new Tx(o,n,e):new Ax(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Rx(o),Gf(t,m)),t=m}}}class Ma{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Cx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Hf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Px=37297;let Lx=0;function Dx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Vf=new qe;function Ix(n){lt._getMatrix(Vf,lt.workingColorSpace,n);const e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dx(n.getShaderSource(e),o)}else return r}function Ux(n,e){const t=Ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Nx={[xd]:"Linear",[_d]:"Reinhard",[vd]:"Cineon",[tc]:"ACESFilmic",[Sd]:"AgX",[yd]:"Neutral",[Md]:"Custom"};function Fx(n,e){const t=Nx[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const aa=new L;function Ox(){lt.getLuminanceCoefficients(aa);const n=aa.x.toFixed(4),e=aa.y.toFixed(4),t=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function Bx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ar(n){return n!==""}function Xf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(n){return n.replace(Gx,Hx)}function Hx(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zl(t)}const Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(Vx,Wx)}function Wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Xx={[fr]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function qx(n){return Xx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $x={[gr]:"ENVMAP_MODE_REFRACTION"};function Yx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$x[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kx={[ec]:"ENVMAP_BLENDING_MULTIPLY",[vh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function Zx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[n.combine]||"ENVMAP_BLENDING_NONE"}function Jx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Yx(t),m=Zx(t),f=kx(t),u=Bx(r),g=s.createProgram();let _,p,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ar).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(_=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?et.tonemapping_pars_fragment:"",t.toneMapping!==vi?Fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),a=zl(a),a=Xf(a,t),a=qf(a,t),o=zl(o),o=Xf(o,t),o=qf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=h+_+a,y=h+p+o,S=Hf(s,s.VERTEX_SHADER,v),A=Hf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(S)||"",G=s.getShaderInfoLog(A)||"",D=I.trim(),W=k.trim(),Y=G.trim();let B=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,A);else{const q=Wf(s,S,"vertex"),te=Wf(s,A,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+q+`
`+te)}else D!==""?Xe("WebGLProgram: Program Info Log:",D):(W===""||Y==="")&&(re=!1);re&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:W,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new Ma(s,g),E=zx(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,Px)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let Qx=0;class jx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new e_(e),t.set(e,i)),i}}class e_{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}}function t_(n){return n===ns||n===wa||n===Ea}function n_(n,e,t,i,s,r){const a=new uc,o=new jx,l=new Set,c=[],d=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,U,C,I,k){const G=C.fog,D=I.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||W,Y),re=f[x.type];let q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));const te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=te!==void 0?te.length:0;let Ae=0;D.morphAttributes.position!==void 0&&(Ae=1),D.morphAttributes.normal!==void 0&&(Ae=2),D.morphAttributes.color!==void 0&&(Ae=3);let Be,K,he,Ee;if(re){const be=Jn[re];Be=be.vertexShader,K=be.fragmentShader}else{Be=x.vertexShader,K=x.fragmentShader;const be=o.getVertexShaderStage(x),yt=o.getFragmentShaderStage(x);o.update(x,be,yt),he=be.id,Ee=yt.id}const Fe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,dt=I.isBatchedMesh===!0,ke=!!x.map,ct=!!x.matcap,Je=!!B,se=Je&&B.isPMREMTexture===!0,Re=!!x.aoMap,He=!!x.lightMap,ht=!!x.bumpMap&&x.wireframe===!1,tt=!!x.normalMap,It=!!x.displacementMap,pt=!!x.emissiveMap,Pt=!!x.metalnessMap,en=!!x.roughnessMap,Vt=x.anisotropy>0,F=x.clearcoat>0,ie=x.diffuseRoughness>0,oe=x.dispersion>0,ae=x.retroreflectivity>0,Z=x.iridescence>0,Ce=x.sheen>0,ye=x.transmission>0,We=Vt&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,M=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,le=ie&&!!x.diffuseRoughnessMap,ee=Z&&!!x.iridescenceMap,pe=Z&&!!x.iridescenceThicknessMap,Me=Ce&&!!x.sheenColorMap,J=Ce&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,P=!!x.specularIntensityMap,j=ye&&!!x.transmissionMap,$=ye&&!!x.thicknessMap,xe=!!x.gradientMap,ue=!!x.alphaMap,me=x.alphaTest>0,Oe=!!x.alphaHash,je=!!x.extensions;let ce=vi;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ce=n.toneMapping);const ze=se?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qe={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:K,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:dt,batchingColor:dt&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:ct,envMap:Je,envMapMode:Je&&B.mapping,envMapPMREM:se,envMapMaxLod:se?ze.length-1:null,envMapSize:se?ze[0].width:null,aoMap:Re,lightMap:He,bumpMap:ht,normalMap:tt,displacementMap:It,emissiveMap:pt,normalMapObjectSpace:tt&&x.normalMapType===bh,normalMapTangentSpace:tt&&x.normalMapType===Ta,packedNormalMap:tt&&x.normalMapType===Ta&&t_(x.normalMap.format),metalnessMap:Pt,roughnessMap:en,anisotropy:Vt,anisotropyMap:We,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:ie,diffuseRoughnessMap:le,dispersion:oe,retroreflection:ae,iridescence:Z,iridescenceMap:ee,iridescenceThicknessMap:pe,sheen:Ce,sheenColorMap:Me,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ge,specularIntensityMap:P,transmission:ye,transmissionMap:j,thicknessMap:$,gradientMap:xe,opaque:x.transparent===!1&&x.blending===dr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:me,alphaHash:Oe,combine:x.combine,mapUv:ke&&u(x.map.channel),aoMapUv:Re&&u(x.aoMap.channel),lightMapUv:He&&u(x.lightMap.channel),bumpMapUv:ht&&u(x.bumpMap.channel),normalMapUv:tt&&u(x.normalMap.channel),displacementMapUv:It&&u(x.displacementMap.channel),emissiveMapUv:pt&&u(x.emissiveMap.channel),metalnessMapUv:Pt&&u(x.metalnessMap.channel),roughnessMapUv:en&&u(x.roughnessMap.channel),anisotropyMapUv:We&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(x.sheenRoughnessMap.channel),specularMapUv:Q&&u(x.specularMap.channel),specularColorMapUv:ge&&u(x.specularColorMap.channel),specularIntensityMapUv:P&&u(x.specularIntensityMap.channel),transmissionMapUv:j&&u(x.transmissionMap.channel),thicknessMapUv:$&&u(x.thicknessMap.channel),alphaMapUv:ue&&u(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(tt||Vt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(ke||ue),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function _(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)E.push(U),E.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(p(E,x),h(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function h(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const E=f[x.type];let U;if(E){const C=Jn[E];U=wp.clone(C.uniforms)}else U=x.uniforms;return U}function y(x,E){let U=d.get(E);return U!==void 0?++U.usedTimes:(U=new Jx(n,E,x,s),c.push(U),d.set(E,U)),U}function S(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function i_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function s_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,_,p,h){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:h},n[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=h),e++,v}function l(f,u,g,_,p,h,v){v.reversedDepth===!0&&(p=-p);const y=o(f,u,g,_,p,h);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(f,u,g,_,p,h){const v=o(f,u,g,_,p,h);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(f,u){t.length>1&&t.sort(f||s_),i.length>1&&i.sort(u||Kf),s.length>1&&s.sort(u||Kf)}function m(){for(let f=e,u=n.length;f<u;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function r_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Zf,n.set(i,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function a_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function o_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let l_=0;function c_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function f_(n){const e=new a_,t=o_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new vt,a=new vt;function o(c){let d=0,m=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let u=0,g=0,_=0,p=0,h=0,v=0,y=0,S=0,A=0,T=0,x=0,E=0,U=0,C=0;c.sort(c_);for(let k=0,G=c.length;k<G;k++){const D=c[k],W=D.color,Y=D.intensity,B=D.distance;let re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=W.r*Y,m+=W.g*Y,f+=W.b*Y;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],Y);C++}else if(D.isSunLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=re;const Ae=te.getViewportCount();for(let Be=0;Be<Ae;Be++)i.sunShadowMatrix[_+Be]=te.getMatrix(Be),i.sunShadowCascade[_+Be]=te._cascadeData[Be];_+=Ae,g++}i.sun[u]=q,u++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=D.shadow.matrix,A++}i.directional[p]=q,p++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(W).multiplyScalar(Y),q.distance=B,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[v]=q;const te=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,te.updateMatrices(D),D.castShadow&&U++),i.spotLightMatrix[v]=te.matrix,D.castShadow){const ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=re,x++}v++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(W).multiplyScalar(Y),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=q,y++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const te=D.shadow,ne=t.get(D);ne.shadowIntensity=te.intensity,ne.shadowBias=te.bias,ne.shadowNormalBias=te.normalBias,ne.shadowRadius=te.radius,ne.shadowMapSize=te.mapSize,ne.shadowCameraNear=te.camera.near,ne.shadowCameraFar=te.camera.far,i.pointShadow[h]=ne,i.pointShadowMap[h]=re,i.pointShadowMatrix[h]=D.shadow.matrix,T++}i.point[h]=q,h++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(Y),q.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[S]=q,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=f;const I=i.hash;(I.sunLength!==u||I.directionalLength!==p||I.pointLength!==h||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==C)&&(i.sun.length=u,i.directional.length=p,i.spot.length=v,i.rectArea.length=y,i.point.length=h,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,I.sunLength=u,I.directionalLength=p,I.pointLength=h,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=C,i.version=l_++)}function l(c,d){let m=0,f=0,u=0,g=0,_=0,p=0;const h=d.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const S=c[v];if(S.isSunLight){const A=i.sun[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(h),m++}else if(S.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),f++}else if(S.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),g++}else if(S.isRectAreaLight){const A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const A=i.point[u];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(h),u++}else if(S.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(h),p++}}}return{setup:o,setupView:l,state:i}}function Jf(n){const e=new f_(n),t=[],i=[],s=[];function r(m){d.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Jf(n),e.set(s,[o])):r>=a.length?(o=new Jf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],m_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Qf=new vt,nr=new L,ko=new L;function g_(n,e,t){let i=new Sr;const s=new Ze,r=new Ze,a=new Dt,o=new Rp,l=new Cp,c={},d=t.maxTextureSize,m={[ts]:gn,[gn]:ts,[Gt]:Gt},f=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:u_,fragmentShader:h_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let h=this.type;this.render=function(T,x,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===eh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);const U=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=h!==this.type;G&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=T.length;D<W;D++){const Y=T[D],B=Y.shadow;if(B===void 0){Xe("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const re=B.getFrameExtents();s.multiply(re),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/re.x),s.x=r.x*re.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/re.y),s.y=r.y*re.y,B.mapSize.y=r.y));const q=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===rr){if(Y.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ei(s.x,s.y,{format:ns,type:ai,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new ks(s.x,s.y,Xn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=zi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt}else Y.isPointLight?(B.map=new vc(s.x),B.map.depthTexture=new qd(s.x,ri)):(B.map=new ei(s.x,s.y),B.map.depthTexture=new ks(s.x,s.y,ri)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=zi,this.type===fr?(B.map.depthTexture.compareFunction=q?Ld:Pd,B.map.depthTexture.minFilter=Mn,B.map.depthTexture.magFilter=Mn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=jt,B.map.depthTexture.magFilter=jt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const te=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,E);const ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let Ae=0;Ae<te;Ae++){const Be=B.getCamera(Ae);if(Y.isPointLight){const K=B.camera,he=B.matrix,Ee=Y.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),nr.setFromMatrixPosition(Y.matrixWorld),K.position.copy(nr),ko.copy(K.position),ko.add(p_[Ae]),K.up.copy(m_[Ae]),K.lookAt(ko),K.updateMatrixWorld(),he.makeTranslation(-nr.x,-nr.y,-nr.z),Qf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Qf,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(B.map),n.clear());const K=B.getViewport(Ae);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a)}i=B.getFrustum(Ae),S(x,E,Be,Y,ne,this.type)}B.isPointLightShadow!==!0&&this.type===rr&&v(B,E),B.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(U,C,I)};function v(T,x){const E=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new ei(s.x,s.y,{format:ns,type:ai}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,u,_,null)}function y(T,x,E,U){let C=null;const I=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const k=C.uuid,G=x.uuid;let D=c[k];D===void 0&&(D={},c[k]=D);let W=D[G];W===void 0&&(W=C.clone(),D[G]=W,x.addEventListener("dispose",A)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,U===rr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:m[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=n.properties.get(C);k.light=E}return C}function S(T,x,E,U,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===rr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=e.update(T),W=T.material;if(Array.isArray(W)){const Y=D.groups;for(let B=0,re=Y.length;B<re;B++){const q=Y[B],te=W[q.materialIndex];if(te&&te.visible){const ne=y(T,te,U,I);T.onBeforeShadow(n,T,x,E,D,ne,q),n.renderBufferDirect(E,null,D,ne,T,q),T.onAfterShadow(n,T,x,E,D,ne,q)}}}else if(W.visible){const Y=y(T,W,U,I);T.onBeforeShadow(n,T,x,E,D,Y,null),n.renderBufferDirect(E,null,D,Y,T,null),T.onAfterShadow(n,T,x,E,D,Y,null)}}const G=T.children;for(let D=0,W=G.length;D<W;D++)S(G[D],x,E,U,C,I)}function A(T){T.target.removeEventListener("dispose",A);for(const E in c){const U=c[E],C=T.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function x_(n,e){function t(){let P=!1;const j=new Dt;let $=null;const xe=new Dt(0,0,0,0);return{setMask:function(ue){$!==ue&&!P&&(n.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){P=ue},setClear:function(ue,me,Oe,je,ce){ce===!0&&(ue*=je,me*=je,Oe*=je),j.set(ue,me,Oe,je),xe.equals(j)===!1&&(n.clearColor(ue,me,Oe,je),xe.copy(j))},reset:function(){P=!1,$=null,xe.set(-1,0,0,0)}}}function i(){let P=!1,j=!1,$=null,xe=null,ue=null;return{setReversed:function(me){if(j!==me){const Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),j=me;const je=ue;ue=null,this.setClear(je)}},getReversed:function(){return j},setTest:function(me){me?de(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(me){$!==me&&!P&&(n.depthMask(me),$=me)},setFunc:function(me){if(j&&(me=Nh[me]),xe!==me){switch(me){case el:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=me}},setLocked:function(me){P=me},setClear:function(me){ue!==me&&(ue=me,j&&(me=1-me),n.clearDepth(me))},reset:function(){P=!1,$=null,xe=null,ue=null,j=!1}}}function s(){let P=!1,j=null,$=null,xe=null,ue=null,me=null,Oe=null,je=null,ce=null;return{setTest:function(ze){P||(ze?de(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(ze){j!==ze&&!P&&(n.stencilMask(ze),j=ze)},setFunc:function(ze,Qe,be){($!==ze||xe!==Qe||ue!==be)&&(n.stencilFunc(ze,Qe,be),$=ze,xe=Qe,ue=be)},setOp:function(ze,Qe,be){(me!==ze||Oe!==Qe||je!==be)&&(n.stencilOp(ze,Qe,be),me=ze,Oe=Qe,je=be)},setLocked:function(ze){P=ze},setClear:function(ze){ce!==ze&&(n.clearStencil(ze),ce=ze)},reset:function(){P=!1,j=null,$=null,xe=null,ue=null,me=null,Oe=null,je=null,ce=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let d={},m={},f={},u=new WeakMap,g=[],_=null,p=!1,h=null,v=null,y=null,S=null,A=null,T=null,x=null,E=new Ye(0,0,0),U=0,C=!1,I=null,k=null,G=null,D=null,W=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,re=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=re>=2);let te=null,ne={};const Ae=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),K=new Dt().fromArray(Ae),he=new Dt().fromArray(Be);function Ee(P,j,$,xe){const ue=new Uint8Array(4),me=n.createTexture();n.bindTexture(P,me),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<$;Oe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(j+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return me}const Fe={};Fe[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(mr),ht(!1),tt(Yc),de(n.CULL_FACE),Re(Cs);function de(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Ve(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function dt(P,j){return f[P]!==j?(n.bindFramebuffer(P,j),f[P]=j,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function ke(P,j){let $=g,xe=!1;if(P){$=u.get(j),$===void 0&&($=[],u.set(j,$));const ue=P.textures;if($.length!==ue.length||$[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Oe=ue.length;me<Oe;me++)$[me]=n.COLOR_ATTACHMENT0+me;$.length=ue.length,xe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,xe=!0);xe&&n.drawBuffers($)}function ct(P){return _!==P?(n.useProgram(P),_=P,!0):!1}const Je={[Es]:n.FUNC_ADD,[nh]:n.FUNC_SUBTRACT,[ih]:n.FUNC_REVERSE_SUBTRACT};Je[sh]=n.MIN,Je[rh]=n.MAX;const se={[ah]:n.ZERO,[oh]:n.ONE,[lh]:n.SRC_COLOR,[md]:n.SRC_ALPHA,[ph]:n.SRC_ALPHA_SATURATE,[uh]:n.DST_COLOR,[fh]:n.DST_ALPHA,[ch]:n.ONE_MINUS_SRC_COLOR,[gd]:n.ONE_MINUS_SRC_ALPHA,[hh]:n.ONE_MINUS_DST_COLOR,[dh]:n.ONE_MINUS_DST_ALPHA,[mh]:n.CONSTANT_COLOR,[gh]:n.ONE_MINUS_CONSTANT_COLOR,[xh]:n.CONSTANT_ALPHA,[_h]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(P,j,$,xe,ue,me,Oe,je,ce,ze){if(P===Cs){p===!0&&(Ve(n.BLEND),p=!1);return}if(p===!1&&(de(n.BLEND),p=!0),P!==th){if(P!==h||ze!==C){if((v!==Es||A!==Es)&&(n.blendEquation(n.FUNC_ADD),v=Es,A=Es),ze)switch(P){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zc:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",P);break}y=null,S=null,T=null,x=null,E.set(0,0,0),U=0,h=P,C=ze}return}ue=ue||j,me=me||$,Oe=Oe||xe,(j!==v||ue!==A)&&(n.blendEquationSeparate(Je[j],Je[ue]),v=j,A=ue),($!==y||xe!==S||me!==T||Oe!==x)&&(n.blendFuncSeparate(se[$],se[xe],se[me],se[Oe]),y=$,S=xe,T=me,x=Oe),(je.equals(E)===!1||ce!==U)&&(n.blendColor(je.r,je.g,je.b,ce),E.copy(je),U=ce),h=P,C=!1}function He(P,j){P.side===Gt?Ve(n.CULL_FACE):de(n.CULL_FACE);let $=P.side===gn;j&&($=!$),ht($),P.blending===dr&&P.transparent===!1?Re(Cs):Re(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const xe=P.stencilWrite;o.setTest(xe),xe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function tt(P){P!==Qu?(de(n.CULL_FACE),P!==k&&(P===Yc?n.cullFace(n.BACK):P===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),k=P}function It(P){P!==G&&(B&&n.lineWidth(P),G=P)}function pt(P,j,$){P?(de(n.POLYGON_OFFSET_FILL),(D!==j||W!==$)&&(D=j,W=$,a.getReversed()&&(j=-j,$=-$),n.polygonOffset(j,$))):Ve(n.POLYGON_OFFSET_FILL)}function Pt(P){P?de(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function en(P){P===void 0&&(P=n.TEXTURE0+Y-1),te!==P&&(n.activeTexture(P),te=P)}function Vt(P,j,$){$===void 0&&(te===null?$=n.TEXTURE0+Y-1:$=te);let xe=ne[$];xe===void 0&&(xe={type:void 0,texture:void 0},ne[$]=xe),(xe.type!==P||xe.texture!==j)&&(te!==$&&(n.activeTexture($),te=$),n.bindTexture(P,j||Fe[P]),xe.type=P,xe.texture=j)}function F(){const P=ne[te];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(P){gt("WebGLState:",P)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(P){gt("WebGLState:",P)}}function ae(){try{n.texSubImage2D(...arguments)}catch(P){gt("WebGLState:",P)}}function Z(){try{n.texSubImage3D(...arguments)}catch(P){gt("WebGLState:",P)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(P){gt("WebGLState:",P)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(P){gt("WebGLState:",P)}}function We(){try{n.texStorage2D(...arguments)}catch(P){gt("WebGLState:",P)}}function R(){try{n.texStorage3D(...arguments)}catch(P){gt("WebGLState:",P)}}function M(){try{n.texImage2D(...arguments)}catch(P){gt("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){gt("WebGLState:",P)}}function le(P){return m[P]!==void 0?m[P]:n.getParameter(P)}function ee(P,j){m[P]!==j&&(n.pixelStorei(P,j),m[P]=j)}function pe(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Me(P){he.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),he.copy(P))}function J(P,j){let $=c.get(j);$===void 0&&($=new WeakMap,c.set(j,$));let xe=$.get(P);xe===void 0&&(xe=n.getUniformBlockIndex(j,P.name),n.uniformBlockBinding(j,xe,xe),$.set(P,xe))}function Q(P,j,$){const ue=c.get(j).get(P);l[ue]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,$),l[ue]=$)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},m={},te=null,ne={},f={},l={},u=new WeakMap,g=[],_=null,p=!1,h=null,v=null,y=null,S=null,A=null,T=null,x=null,E=new Ye(0,0,0),U=0,C=!1,I=null,k=null,G=null,D=null,W=null,K.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ve,bindFramebuffer:dt,drawBuffers:ke,useProgram:ct,setBlending:Re,setMaterial:He,setFlipSided:ht,setCullFace:tt,setLineWidth:It,setPolygonOffset:pt,setScissorTest:Pt,activeTexture:en,bindTexture:Vt,unbindTexture:F,compressedTexImage2D:ie,compressedTexImage3D:oe,texImage2D:M,texImage3D:H,pixelStorei:ee,getParameter:le,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:We,texStorage3D:R,texSubImage2D:ae,texSubImage3D:Z,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ye,scissor:pe,viewport:Me,reset:ge}}function __(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,d=new WeakMap,m=new Set;let f;const u=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,M){return p?new OffscreenCanvas(R,M):Ca("canvas")}function v(R,M,H){let le=1;const ee=We(R);if((ee.width>H||ee.height>H)&&(le=H/Math.max(ee.width,ee.height)),le<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const pe=Math.floor(le*ee.width),Me=Math.floor(le*ee.height);f===void 0&&(f=h(pe,Me));const J=M?h(pe,Me):f;return J.width=pe,J.height=Me,J.getContext("2d").drawImage(R,0,0,pe,Me),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+pe+"x"+Me+")."),J}else return"data"in R&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function y(R){return R.generateMipmaps}function S(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,M,H,le,ee,pe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;le&&(Me=e.get("EXT_texture_norm16"),Me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8),H===n.UNSIGNED_SHORT&&Me&&(J=Me.R16_EXT),H===n.SHORT&&Me&&(J=Me.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),M===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8),H===n.UNSIGNED_SHORT&&Me&&(J=Me.RG16_EXT),H===n.SHORT&&Me&&(J=Me.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&Me&&(J=Me.RGB16_EXT),H===n.SHORT&&Me&&(J=Me.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){const Q=pe?Ra:lt.getTransfer(ee);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Q===bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Me&&(J=Me.RGBA16_EXT),H===n.SHORT&&Me&&(J=Me.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,M){let H;return R?M===null||M===ri||M===Fs?H=n.DEPTH24_STENCIL8:M===Xn?H=n.DEPTH32F_STENCIL8:M===_r&&(H=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===Fs?H=n.DEPTH_COMPONENT24:M===Xn?H=n.DEPTH_COMPONENT32F:M===_r&&(H=n.DEPTH_COMPONENT16),H}function E(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==jt&&R.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function U(R){const M=new WeakRef(R);i.get(R).__ref=M,g.add(M),_.register(R,M,M)}function C(R){const M=i.get(R).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function I(R){G(R.target)}function k(R){D(R.target)}function G(R){R.removeEventListener("dispose",I),C(R),Y(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&m.delete(R)}function D(R){R.removeEventListener("dispose",k),C(R),re(R)}function W(){for(const R of g){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):G(M))}g.clear(),m.clear()}function Y(R){const M=i.get(R);if(M.__webglInit===void 0)return;const H=R.source,le=u.get(H);if(le){const ee=le[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(R),Object.keys(le).length===0&&u.delete(H)}i.remove(R)}function B(R){const M=i.get(R);n.deleteTexture(M.__webglTexture);const H=R.source,le=u.get(H);delete le[M.__cacheKey],a.memory.textures--}function re(R){const M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&G(H),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let pe=0;pe<M.__webglFramebuffer[ee].length;pe++)n.deleteFramebuffer(M.__webglFramebuffer[ee][pe]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const le=R.textures;for(let ee=0,pe=le.length;ee<pe;ee++){const Me=i.get(le[ee]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(le[ee])}i.remove(R)}let q=0;function te(){q=0}function ne(){return q}function Ae(R){q=R}function Be(){const R=q;return R>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function K(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function he(R,M){const H=i.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const le=R.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{He(H,R,M);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function Ee(R,M){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){He(H,R,M);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function Fe(R,M){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){He(H,R,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function de(R,M){const H=i.get(R);if(R.version>0&&H.__version!==R.version){ht(H,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const Ve={[xr]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},dt={[jt]:n.NEAREST,[Sh]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[uo]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},ke={[Eh]:n.NEVER,[Dd]:n.ALWAYS,[Th]:n.LESS,[Pd]:n.LEQUAL,[Ah]:n.EQUAL,[Ld]:n.GEQUAL,[Rh]:n.GREATER,[Ch]:n.NOTEQUAL};function ct(R,M){if(M.type===Xn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===uo||M.magFilter===Ir||M.magFilter===Ui||M.minFilter===Mn||M.minFilter===uo||M.minFilter===Ir||M.minFilter===Ui)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ve[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ve[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ve[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,dt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jt||M.minFilter!==Ir&&M.minFilter!==Ui||M.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Je(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",I),U(M));const le=M.source;let ee=u.get(le);ee===void 0&&(ee={},u.set(le,ee));const pe=K(M);if(pe!==R.__cacheKey){ee[pe]===void 0&&(ee[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[pe].usedTimes++;const Me=ee[R.__cacheKey];Me!==void 0&&(ee[R.__cacheKey].usedTimes--,Me.usedTimes===0&&B(M)),R.__cacheKey=pe,R.__webglTexture=ee[pe].texture}return H}function se(R,M,H){return Math.floor(Math.floor(R/H)/M)}function Re(R,M,H,le){const pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,le,M.data);else{pe.sort((P,j)=>P.start-j.start);let Me=0;for(let P=1;P<pe.length;P++){const j=pe[Me],$=pe[P],xe=j.start+j.count,ue=se($.start,M.width,4),me=se(j.start,M.width,4);$.start<=xe+1&&ue===me&&se($.start+$.count-1,M.width,4)===ue?j.count=Math.max(j.count,$.start+$.count-j.start):(++Me,pe[Me]=$)}pe.length=Me+1;const J=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let P=0,j=pe.length;P<j;P++){const $=pe[P],xe=Math.floor($.start/4),ue=Math.ceil($.count/4),me=xe%M.width,Oe=Math.floor(xe/M.width),je=ue,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(n.TEXTURE_2D,0,me,Oe,je,ce,H,le,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function He(R,M,H){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);const ee=Je(R,M),pe=M.source;t.bindTexture(le,R.__webglTexture,n.TEXTURE0+H);const Me=i.get(pe);if(pe.version!==Me.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){const ce=lt.getPrimaries(lt.workingColorSpace),ze=M.colorSpace===Ii?null:lt.getPrimaries(M.colorSpace),Qe=M.colorSpace===Ii||ce===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=ye(M,Q);const ge=r.convert(M.format,M.colorSpace),P=r.convert(M.type);let j=T(M.internalFormat,ge,P,M.normalized,M.colorSpace,M.isVideoTexture);ct(le,M);let $;const xe=M.mipmaps,ue=M.isVideoTexture!==!0,me=Me.__version===void 0||ee===!0,Oe=pe.dataReady,je=E(M,Q);if(M.isDepthTexture)j=x(M.format===Ni,M.type),me&&(ue?t.texStorage2D(n.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,P,null));else if(M.isDataTexture)if(xe.length>0){ue&&me&&t.texStorage2D(n.TEXTURE_2D,je,j,xe[0].width,xe[0].height);for(let ce=0,ze=xe.length;ce<ze;ce++)$=xe[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,$.width,$.height,ge,P,$.data):t.texImage2D(n.TEXTURE_2D,ce,j,$.width,$.height,0,ge,P,$.data);M.generateMipmaps=!1}else ue?(me&&t.texStorage2D(n.TEXTURE_2D,je,j,Q.width,Q.height),Oe&&Re(M,Q,ge,P)):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,ge,P,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ue&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,j,xe[0].width,xe[0].height,Q.depth);for(let ce=0,ze=xe.length;ce<ze;ce++)if($=xe[ce],M.format!==jn)if(ge!==null)if(ue){if(Oe)if(M.layerUpdates.size>0){const Qe=Lf($.width,$.height,M.format,M.type);for(const be of M.layerUpdates){const yt=$.data.subarray(be*Qe/$.data.BYTES_PER_ELEMENT,(be+1)*Qe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,be,$.width,$.height,1,ge,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,Q.depth,ge,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,j,$.width,$.height,Q.depth,0,$.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,$.width,$.height,Q.depth,ge,P,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,j,$.width,$.height,Q.depth,0,ge,P,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ue&&me&&t.texStorage2D(n.TEXTURE_2D,je,j,xe[0].width,xe[0].height);for(let ce=0,ze=xe.length;ce<ze;ce++)$=xe[ce],M.format!==jn?ge!==null?ue?Oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,j,$.width,$.height,0,$.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,$.width,$.height,ge,P,$.data):t.texImage2D(n.TEXTURE_2D,ce,j,$.width,$.height,0,ge,P,$.data)}else if(M.isDataArrayTexture)if(ue){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,j,Q.width,Q.height,Q.depth),Oe)if(M.layerUpdates.size>0){const ce=Lf(Q.width,Q.height,M.format,M.type);for(const ze of M.layerUpdates){const Qe=Q.data.subarray(ze*ce/Q.data.BYTES_PER_ELEMENT,(ze+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ze,Q.width,Q.height,1,ge,P,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isData3DTexture)ue?(me&&t.texStorage3D(n.TEXTURE_3D,je,j,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,P,Q.data)):t.texImage3D(n.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ge,P,Q.data);else if(M.isFramebufferTexture){if(me)if(ue)t.texStorage2D(n.TEXTURE_2D,je,j,Q.width,Q.height);else{let ce=Q.width,ze=Q.height;for(let Qe=0;Qe<je;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,j,ce,ze,0,ge,P,null),ce>>=1,ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),Q.parentNode!==ce){ce.appendChild(Q),m.add(M),ce.onpaint=ze=>{const Qe=ze.changedElements;for(const be of m)Qe.includes(be.image)&&(be.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Qe=n.RGBA,be=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qe,be,yt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ue&&me){const ce=We(xe[0]);t.texStorage2D(n.TEXTURE_2D,je,j,ce.width,ce.height)}for(let ce=0,ze=xe.length;ce<ze;ce++)$=xe[ce],ue?Oe&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,P,$):t.texImage2D(n.TEXTURE_2D,ce,j,ge,P,$);M.generateMipmaps=!1}else if(ue){if(me){const ce=We(Q);t.texStorage2D(n.TEXTURE_2D,je,j,ce.width,ce.height)}Oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,P,Q)}else t.texImage2D(n.TEXTURE_2D,0,j,ge,P,Q);y(M)&&M.mipmapsAutoUpdate===!0&&S(le),Me.__version=pe.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ht(R,M,H){if(M.image.length!==6)return;const le=Je(R,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);const pe=i.get(ee);if(ee.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+H);const Me=lt.getPrimaries(lt.workingColorSpace),J=M.colorSpace===Ii?null:lt.getPrimaries(M.colorSpace),Q=M.colorSpace===Ii||Me===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,j=[];for(let be=0;be<6;be++)!ge&&!P?j[be]=v(M.image[be],!0,s.maxCubemapSize):j[be]=P?M.image[be].image:M.image[be],j[be]=ye(M,j[be]);const $=j[0],xe=r.convert(M.format,M.colorSpace),ue=r.convert(M.type);let me=T(M.internalFormat,xe,ue,M.normalized,M.colorSpace);const Oe=M.isVideoTexture!==!0,je=pe.__version===void 0||le===!0,ce=ee.dataReady;let ze=E(M,$);ct(n.TEXTURE_CUBE_MAP,M);let Qe;if(M.isDepthTexture){if(me=x(M.format===Ni,M.type),je)if(Oe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,$.width,$.height,0,xe,ue,null)}else if(ge){Oe&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,me,$.width,$.height);for(let be=0;be<6;be++){Qe=j[be].mipmaps;for(let yt=0;yt<Qe.length;yt++){const qt=Qe[yt];M.format!==jn?xe!==null?Oe?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt,0,0,qt.width,qt.height,xe,qt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt,me,qt.width,qt.height,0,qt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt,0,0,qt.width,qt.height,xe,ue,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt,me,qt.width,qt.height,0,xe,ue,qt.data)}}}else{if(Qe=M.mipmaps,Oe&&je){Qe.length>0&&ze++;const be=We(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,me,be.width,be.height)}for(let be=0;be<6;be++)if(P){Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,j[be].width,j[be].height,xe,ue,j[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,j[be].width,j[be].height,0,xe,ue,j[be].data);for(let yt=0;yt<Qe.length;yt++){const Ei=Qe[yt].image[be].image;Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt+1,0,0,Ei.width,Ei.height,xe,ue,Ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt+1,me,Ei.width,Ei.height,0,xe,ue,Ei.data)}}else{Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,xe,ue,j[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,me,xe,ue,j[be]);for(let yt=0;yt<Qe.length;yt++){const qt=Qe[yt];Oe?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt+1,0,0,xe,ue,qt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,yt+1,me,xe,ue,qt.image[be])}}}y(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),pe.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function tt(R,M,H,le,ee,pe){const Me=r.convert(H.format,H.colorSpace),J=r.convert(H.type),Q=T(H.internalFormat,Me,J,H.normalized,H.colorSpace),ge=i.get(M),P=i.get(H);if(P.__renderTarget=M,!ge.__hasExternalTextures){const j=Math.max(1,M.width>>pe),$=Math.max(1,M.height>>pe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,pe,Q,j,$,M.depth,0,Me,J,null):t.texImage2D(ee,pe,Q,j,$,0,Me,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ee,P.__webglTexture,0,ae(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ee,P.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(R,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){const le=M.depthTexture,ee=le&&le.isDepthTexture?le.type:null,pe=x(M.stencilBuffer,ee),Me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(M),pe,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{const le=M.textures;for(let ee=0;ee<le.length;ee++){const pe=le[ee],Me=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),Q=T(pe.internalFormat,Me,J,pe.normalized,pe.colorSpace);Z(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae(M),Q,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(R,M,H){const le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(M.depthTexture);ee.__renderTarget=M;const pe=le?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),le?de(M.depthTexture,0):he(M.depthTexture,0);const Me=ee.__webglTexture,J=ae(M),Q=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ge=M.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else if(M.depthTexture.format===Ni)Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,Me,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(R){const M=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const le=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ee)};le.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=le}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)pt(M.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?pt(M.__webglFramebuffer[0],R,0):pt(M.__webglFramebuffer,R,0);else if(H){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=n.createRenderbuffer(),It(M.__webglDepthbuffer[le],R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),It(M.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function en(R,M,H){const le=i.get(R);M!==void 0&&tt(le.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Pt(R)}function Vt(R){const M=R.texture,H=i.get(R),le=i.get(M);R.addEventListener("dispose",k),U(R);const ee=R.textures,pe=R.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,a.memory.textures++),pe){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[J][Q]=n.createFramebuffer()}else H.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[J]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Me)for(let J=0,Q=ee.length;J<Q;J++){const ge=i.get(ee[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Z(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){const Q=ee[J];H.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[J]);const ge=r.convert(Q.format,Q.colorSpace),P=r.convert(Q.type),j=T(Q.internalFormat,ge,P,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),$=ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,j,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,H.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),It(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ct(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)tt(H.__webglFramebuffer[J][Q],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else tt(H.__webglFramebuffer[J],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let J=0,Q=ee.length;J<Q;J++){const ge=ee[J],P=i.get(ge);let j=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,P.__webglTexture),ct(j,ge),tt(H.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+J,j,0),y(ge)&&S(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,le.__webglTexture),ct(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)tt(H.__webglFramebuffer[Q],R,M,n.COLOR_ATTACHMENT0,J,Q);else tt(H.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,J,0);y(M)?S(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Pt(R)}function F(R){const M=R.textures;for(let H=0,le=M.length;H<le;H++){const ee=M[H];if(y(ee)&&ee.mipmapsAutoUpdate===!0){const pe=A(R),Me=i.get(ee).__webglTexture;t.bindTexture(pe,Me),S(pe),t.unbindTexture()}}}const ie=[];function oe(R){if(R.samples>0){if(Z(R)===!1){const M=R.textures,H=R.width,le=R.height;let ee=n.COLOR_BUFFER_BIT;const pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),J=M.length>1;if(J)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const P=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,H,le,0,0,H,le,ee,n.NEAREST),l===!0&&(ie.length=0,ie.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ie.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);const P=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ae(R){return Math.min(s.maxSamples,R.samples)}function Z(R){const M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(R){const M=a.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function ye(R,M){const H=R.colorSpace,le=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Aa&&H!==Ii&&(lt.getTransfer(H)===bt?(le!==jn||ee!==Tn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",H)),M}function We(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=te,this.getTextureUnits=ne,this.setTextureUnits=Ae,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Fe,this.setTextureCube=de,this.rebindTextures=en,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Z,this.dispose=W}function v_(n,e){function t(i,s=Ii){let r;const a=lt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return n.BYTE;if(i===Ed)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Cd)return n.RGB;if(i===jn)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===rc)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===lc)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===_a)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===fl||i===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===hl||i===pl||i===ml||i===gl||i===wa||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===hl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===vl||i===Ml||i===Sl||i===yl||i===bl||i===wl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dl||i===Il||i===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Dl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Fl||i===Ea||i===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $d(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Gi({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Za(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends rs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,f=null,u=null,g=null;const _=typeof XRWebGLBinding!="undefined",p=new y_,h={},v=t.getContextAttributes();let y=null,S=null;const A=[],T=[],x=new Ze;let E=null,U=null;const C=new Hn;C.viewport=new Dt;const I=new Hn;I.viewport=new Dt;const k=[C,I],G=new Up;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=A[K];return he===void 0&&(he=new vo,A[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=A[K];return he===void 0&&(he=new vo,A[K]=he),he.getGripSpace()},this.getHand=function(K){let he=A[K];return he===void 0&&(he=new vo,A[K]=he),he.getHandSpace()};function Y(K){const he=T.indexOf(K.inputSource);if(he===-1)return;const Ee=A[he];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",re);for(let K=0;K<A.length;K++){const he=T[K];he!==null&&(T[K]=null,A[K].disconnect(he))}D=null,W=null,p.reset();for(const K in h)delete h[K];if(e.setRenderTarget(y),u=null,f=null,m=null,s=null,S=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),U!==null){const K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Fe=null,de=null;v.depth&&(de=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Ni:zi,Fe=v.stencil?Fs:ri);const Ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ei(f.textureWidth,f.textureHeight,{format:jn,type:Tn,depthTexture:new ks(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ei(u.framebufferWidth,u.framebufferHeight,{format:jn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(K){for(let he=0;he<K.removed.length;he++){const Ee=K.removed[he],Fe=T.indexOf(Ee);Fe>=0&&(T[Fe]=null,A[Fe].disconnect(Ee))}for(let he=0;he<K.added.length;he++){const Ee=K.added[he];let Fe=T.indexOf(Ee);if(Fe===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=T.length){T.push(Ee),Fe=Ve;break}else if(T[Ve]===null){T[Ve]=Ee,Fe=Ve;break}if(Fe===-1)break}const de=A[Fe];de&&de.connect(Ee)}}function q(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,Ee=K.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),G.near=I.near=C.near=he,G.far=I.far=C.far=Ee,(D!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,W=G.far),G.layers.mask=K.layers.mask|6,C.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;const Fe=K.parent,de=G.cameras;q(G,Fe);for(let Ve=0;Ve<de.length;Ve++)q(de[Ve],Fe);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),te(K,G,Fe)};function te(K,he,Ee){Ee===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(K){return h[K]};let ne=null;function Ae(K,he){if(d=he.getViewerPose(c||a),g=he,d!==null){const Ee=d.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let Fe=!1;Ee.length!==G.cameras.length&&(G.cameras.length=0,Fe=!0);for(let ke=0;ke<Ee.length;ke++){const ct=Ee[ke];let Je=null;if(u!==null)Je=u.getViewport(ct);else{const Re=m.getViewSubImage(f,ct);Je=Re.viewport,ke===0&&(e.setRenderTargetTextures(S,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(S))}let se=k[ke];se===void 0&&(se=new Hn,se.layers.enable(ke),se.viewport=new Dt,k[ke]=se),se.matrix.fromArray(ct.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ct.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Je.x,Je.y,Je.width,Je.height),ke===0&&(G.matrix.copy(se.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Fe===!0&&G.cameras.push(se)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();const ke=m.getDepthInformation(Ee[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let ke=0;ke<Ee.length;ke++){const ct=Ee[ke].camera;if(ct){let Je=h[ct];Je||(Je=new $d,h[ct]=Je);const se=m.getCameraImage(ct);Je.sourceTexture=se}}}}for(let Ee=0;Ee<A.length;Ee++){const Fe=T[Ee],de=A[Ee];Fe!==null&&de!==void 0&&de.update(Fe,he,c||a)}ne&&ne(K,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null}const Be=new Qd;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}}const w_=new vt,lu=new qe;lu.set(-1,0,0,0,1,0,0,0,1);function E_(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Yd(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,v,y,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(p,h):h.isMeshLambertMaterial?(r(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(p,h),m(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&u(p,h,S)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,v,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===gn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===gn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const v=e.get(h),y=v.envMap,S=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lu),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,v,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*v,p.scale.value=y*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function m(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function u(p,h,v){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===gn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const v=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function T_(n,e,t,i){let s={},r={};function a(v,y){const S=y.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,y){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));const A=y.program;i.updateUBOMapping(v,A);const T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){const y=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){const y=s[v.id],S=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,x=S.length;T<x;T++){const E=S[T];if(Array.isArray(E))for(let U=0,C=E.length;U<C;U++)d(E[U],T,U,A);else d(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,S,A){if(f(v,y,S,A)===!0){const T=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let U=0;U<x.length;U++){const C=x[U],I=_(C,!0);m(C,v.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function m(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function f(v,y,S,A){const T=v.value,x=y+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);const E=A[x];let U=!1;for(let C=0;C<T.length;C++)u(T[C],E,C)===!0&&(U=!0);return U}return u(T,A,x)}function u(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const A=y[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let S=0;const A=16;for(let x=0,E=y.length;x<E;x++){const U=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,I=U.length;C<I;C++){const k=U[C],G=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(y[x])||Array.isArray(k.value);let W=S;for(let B=0,re=G.length;B<re;B++){const q=G[B],te=_(q,D),ne=S%A,Ae=ne%te.boundary,Be=ne+Ae;S+=Ae,Be!==0&&A-Be<te.storage&&(S+=A-Be),B===0&&(W=S),S+=te.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((S-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}const T=S%A;return T>0&&(S+=A-T),v.__size=S,v.__cache={},this}function _(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const y=v.target;y.removeEventListener("dispose",p),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:h}}const A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function R_(){return Zn===null&&(Zn=new Gd(A_,16,16,ns,ai),Zn.name="DFG_LUT",Zn.minFilter=Mn,Zn.magFilter=Mn,Zn.wrapS=xi,Zn.wrapT=xi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class C_{constructor(e={}){const{canvas:t=Ih(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Tn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=u,p=new Set([lc,oc,ac]),h=new Set([Tn,ri,_r,Fs,ic,sc]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const x=[],E=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,k=null,G=null,D=null,W=null;this._outputColorSpace=pn;let Y=0,B=0,re=null,q=-1,te=null;const ne=new Dt,Ae=new Dt;let Be=null;const K=new Ye(0);let he=0,Ee=t.width,Fe=t.height,de=1,Ve=null,dt=null;const ke=new Dt(0,0,Ee,Fe),ct=new Dt(0,0,Ee,Fe);let Je=!1;const se=new Sr,Re=new mc;let He=!1,ht=!1;const tt=new vt,It=new L,pt=new Dt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function Vt(){return re===null?de:1}let F=i;function ie(b,N){return t.getContext(b,N)}let oe,ae,Z,Ce,ye,We,R,M,H,le,ee,pe,Me,J,Q,ge,P,j,$,xe,ue,me,Oe;try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){const N="webgl2";if(F=ie(N,b),F===null)throw ie(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),gt("WebGLRenderer: "+b.message),b}function je(){oe=new Dg(F),oe.init(),ue=new v_(F,oe),ae=new Sg(F,oe,e,ue),Z=new x_(F,oe),ae.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),G=F.createFramebuffer(),D=F.createFramebuffer(),W=F.createFramebuffer(),Ce=new Ng(F),ye=new i_,We=new __(F,oe,Z,ye,ae,ue,Ce),R=new Lg(C),M=new Op(F),me=new vg(F,M),H=new Ig(F,M,Ce,me),le=new Og(F,H,M,me,Ce),j=new Fg(F,ae,We),Q=new yg(ye),ee=new n_(C,R,oe,ae,me,Q),pe=new E_(C,ye),Me=new r_,J=new d_(oe),P=new _g(C,R,Z,le,g,l),ge=new g_(C,le,ae),Oe=new T_(F,Ce,ae,Z),$=new Mg(F,oe,Ce),xe=new Ug(F,oe,Ce),Ce.programs=ee.programs,C.capabilities=ae,C.extensions=oe,C.properties=ye,C.renderLists=Me,C.shadowMap=ge,C.state=Z,C.info=Ce}_!==Tn&&(U=new Bg(_,t.width,t.height,o,s,r));const ce=new b_(C,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(b){b!==void 0&&(de=b,this.setSize(Ee,Fe,!1))},this.getSize=function(b){return b.set(Ee,Fe)},this.setSize=function(b,N,X=!0){if(ce.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=b,Fe=N,t.width=Math.floor(b*de),t.height=Math.floor(N*de),X===!0&&(t.style.width=b+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Ee*de,Fe*de).floor()},this.setDrawingBufferSize=function(b,N,X){Ee=b,Fe=N,de=X,t.width=Math.floor(b*X),t.height=Math.floor(N*X),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===Tn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(ke)},this.setViewport=function(b,N,X,z){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,N,X,z),Z.viewport(ne.copy(ke).multiplyScalar(Vt()).round())},this.getScissor=function(b){return b.copy(ct)},this.setScissor=function(b,N,X,z){b.isVector4?ct.set(b.x,b.y,b.z,b.w):ct.set(b,N,X,z),Z.scissor(Ae.copy(ct).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(b){Z.setScissorTest(Je=b)},this.setOpaqueSort=function(b){Ve=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let z=0;if(b){let V=!1;if(re!==null){const Se=re.texture.format;V=p.has(Se)}if(V){const Se=re.texture.type,Le=h.has(Se),_e=P.getClearColor(),Te=P.getClearAlpha(),Ne=_e.r,$e=_e.g,rt=_e.b;Le?(v[0]=Ne,v[1]=$e,v[2]=rt,v[3]=Te,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ne,y[1]=$e,y[2]=rt,y[3]=Te,F.clearBufferiv(F.COLOR,0,y))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),k=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),Me.dispose(),J.dispose(),We.dispose(),ye.dispose(),R.dispose(),le.dispose(),H.dispose(),me.dispose(),Oe.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Oc),ce.removeEventListener("sessionend",kc),Vi.stop()};function ze(b){b.preventDefault(),ef("WebGLRenderer: Context Lost."),I=!0}function Qe(){ef("WebGLRenderer: Context Restored."),I=!1;const b=Ce.autoReset,N=ge.enabled,X=ge.autoUpdate,z=ge.needsUpdate,V=ge.type;je(),Ce.autoReset=b,ge.enabled=N,ge.autoUpdate=X,ge.needsUpdate=z,ge.type=V}function be(b){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function yt(b){const N=b.target;N.removeEventListener("dispose",yt),qt(N)}function qt(b){Ei(b),ye.remove(b)}function Ei(b){const N=ye.get(b).programs;N!==void 0&&(N.forEach(function(X){ee.releaseProgram(X)}),b.isShaderMaterial&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,z,V,Se){N===null&&(N=Pt);const Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=$u(b,N,X,z,V);Z.setMaterial(z,Le);let Te=X.index,Ne=1;if(z.wireframe===!0){if(Te=H.getWireframeAttribute(X),Te===void 0)return;Ne=2}const $e=X.drawRange,rt=X.attributes.position;let De=$e.start*Ne,at=($e.start+$e.count)*Ne;Se!==null&&(De=Math.max(De,Se.start*Ne),at=Math.min(at,(Se.start+Se.count)*Ne)),Te!==null?(De=Math.max(De,0),at=Math.min(at,Te.count)):rt!=null&&(De=Math.max(De,0),at=Math.min(at,rt.count));const Ot=at-De;if(Ot<0||Ot===1/0)return;me.setup(V,z,_e,X,Te);let Rt,Tt=$;if(Te!==null&&(Rt=M.get(Te),Tt=xe,Tt.setIndex(Rt)),V.isMesh)z.wireframe===!0?(Z.setLineWidth(z.wireframeLinewidth*Vt()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if(V.isLine){let tn=z.linewidth;tn===void 0&&(tn=1),Z.setLineWidth(tn*Vt()),V.isLineSegments?Tt.setMode(F.LINES):V.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else V.isPoints?Tt.setMode(F.POINTS):V.isSprite&&Tt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const tn=V._multiDrawStarts,Ie=V._multiDrawCounts,dn=V._multiDrawCount,_t=Te?M.get(Te).bytesPerElement:1,Wi=ye.get(z).currentProgram.getUniforms();for(let nn=0;nn<dn;nn++)Wi.setValue(F,"_gl_DrawID",nn),Tt.render(tn[nn]/_t,Ie[nn])}else if(V.isInstancedMesh)Tt.renderInstances(De,Ot,V.count);else if(X.isInstancedBufferGeometry){const tn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,tn);Tt.renderInstances(De,Ot,Ie)}else Tt.render(De,Ot)};function Fc(b,N,X,z){k!==null&&b.isNodeMaterial&&k.setObject(z,b),He===!0&&Q.setState(b,X,!1),b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,Ys(b,N,z),b.side=ts,b.needsUpdate=!0,Ys(b,N,z),b.side=Gt):Ys(b,N,z)}this.compile=function(b,N,X=null){X===null&&(X=b),k!==null&&k.renderStart(b,N,X),T=J.get(X),T.init(N),E.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),ht=this.localClippingEnabled,He=Q.init(this.clippingPlanes,ht),He===!0&&Q.setGlobalState(this.clippingPlanes,N),k!==null&&ge.render(T.state.shadowsArray,X,N);const z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Se=V.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){const _e=Se[Le];Fc(_e,X,N,V),z.add(_e)}else Fc(Se,X,N,V),z.add(Se)}),T=E.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(b,N,X=null){const z=this.compile(b,N,X);return new Promise(V=>{function Se(){if(z.forEach(function(Le){const Te=ye.get(Le).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Le)}),z.size===0){V(b);return}setTimeout(Se,10)}oe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let oo=null;function Xu(b){oo&&oo(b)}function Oc(){Vi.stop()}function kc(){Vi.start()}const Vi=new Qd;Vi.setAnimationLoop(Xu),typeof self!="undefined"&&Vi.setContext(self),this.setAnimationLoop=function(b){oo=b,ce.setAnimationLoop(b),b===null?Vi.stop():Vi.start()},ce.addEventListener("sessionstart",Oc),ce.addEventListener("sessionend",kc),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(b,N);const X=ce.enabled===!0&&ce.isPresenting===!0,z=U!==null&&(re===null||X)&&U.begin(C,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,re),T=J.get(b,E.length),T.init(N),T.state.textureUnits=We.getTextureUnits(),E.push(T),tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Re.setFromArrayCamera(N):se.setFromProjectionMatrix(tt,qn,N.reversedDepth),ht=this.localClippingEnabled,He=Q.init(this.clippingPlanes,ht),A=Me.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Le=C.xr.getDepthSensingMesh();Le!==null&&lo(Le,N,-1/0,C.sortObjects)}lo(b,N,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Ve,dt),en=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,en&&P.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),He===!0&&Q.beginShadows();const V=T.state.shadowsArray;if(ge.render(V,b,N),He===!0&&Q.endShadows(),(z&&U.hasRenderPass())===!1){const Le=A.opaque,_e=A.transmissive;if(T.setupLights(),N.isArrayCamera){const Te=N.cameras;if(_e.length>0)for(let Ne=0,$e=Te.length;Ne<$e;Ne++){const rt=Te[Ne];zc(Le,_e,b,rt)}en&&P.render(b);for(let Ne=0,$e=Te.length;Ne<$e;Ne++){const rt=Te[Ne];Bc(A,b,rt,rt.viewport)}}else _e.length>0&&zc(Le,_e,b,N),en&&P.render(b),Bc(A,b,N)}re!==null&&B===0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re)),z&&U.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),me.resetDefaultState(),q=-1,te=null,E.pop(),E.length>0?(T=E[E.length-1],We.setTextureUnits(T.state.textureUnits),He===!0&&Q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,k!==null&&k.renderEnd()};function lo(b,N,X,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Le=N.isArrayCamera?Re:se;if(!b.frustumCulled||b.intersectsFrustum(Le)){z&&pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(tt);const _e=le.update(b),Te=b.material;Te.visible&&A.push(b,_e,Te,X,pt.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const Le=N.isArrayCamera?Re:se;if(!b.frustumCulled||b.intersectsFrustum(Le)){const _e=le.update(b),Te=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pt.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),pt.copy(_e.boundingSphere.center)),pt.applyMatrix4(b.matrixWorld).applyMatrix4(tt)),Array.isArray(Te)){const Ne=_e.groups;for(let $e=0,rt=Ne.length;$e<rt;$e++){const De=Ne[$e],at=Te[De.materialIndex];at&&at.visible&&A.push(b,_e,at,X,pt.z,De,N)}}else Te.visible&&A.push(b,_e,Te,X,pt.z,null,N)}}}const Se=b.children;for(let Le=0,_e=Se.length;Le<_e;Le++)lo(Se[Le],N,X,z)}function Bc(b,N,X,z){const{opaque:V,transmissive:Se,transparent:Le}=b;T.setupLightsView(X),He===!0&&Q.setGlobalState(C.clippingPlanes,X),z&&Z.viewport(ne.copy(z)),V.length>0&&Lr(V,N,X),Se.length>0&&Lr(Se,N,X),Le.length>0&&Lr(Le,N,X),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function zc(b,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){const De=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:De?ai:Tn,minFilter:Ui,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Se=T.state.transmissionRenderTarget[z.id],Le=z.viewport||ne;Se.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);const _e=C.getRenderTarget(),Te=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(K),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),en&&P.render(X);const $e=C.toneMapping;C.toneMapping=vi;const rt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),He===!0&&Q.setGlobalState(C.clippingPlanes,z),Lr(b,X,z),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),oe.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let at=0,Ot=N.length;at<Ot;at++){const Rt=N[at],{object:Tt,geometry:tn,material:Ie,group:dn}=Rt;if(Ie.side===Gt&&Tt.layers.test(z.layers)){const _t=Ie.side;Ie.side=gn,Ie.needsUpdate=!0,Gc(Tt,X,z,tn,Ie,dn),Ie.side=_t,Ie.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}C.setRenderTarget(_e,Te,Ne),C.setClearColor(K,he),rt!==void 0&&(z.viewport=rt),C.toneMapping=$e}function Lr(b,N,X){const z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,Se=b.length;V<Se;V++){const Le=b[V],{object:_e,geometry:Te,group:Ne}=Le;let $e=Le.material;$e.allowOverride===!0&&z!==null&&($e=z),_e.layers.test(X.layers)&&Gc(_e,N,X,Te,$e,Ne)}}function Gc(b,N,X,z,V,Se){k!==null&&V.isNodeMaterial&&k.setObject(b,V),b.onBeforeRender(C,N,X,z,V,Se),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,N,X,z,b,Se),V.transparent===!0&&V.side===Gt&&V.forceSinglePass===!1?(V.side=gn,V.needsUpdate=!0,C.renderBufferDirect(X,N,z,V,b,Se),V.side=ts,V.needsUpdate=!0,C.renderBufferDirect(X,N,z,V,b,Se),V.side=Gt):C.renderBufferDirect(X,N,z,V,b,Se),b.onAfterRender(C,N,X,z,V,Se)}function Hc(b){let N=0;for(const X of b)X.texture!==null&&N++;return N}function Ys(b,N,X){N.isScene!==!0&&(N=Pt);const z=ye.get(b),V=T.state.lights,Se=T.state.shadowsArray,Le=V.state.version,_e=ee.getParameters(b,V.state,Se,N,X,T.state.lightProbeGridArray),Te=ee.getProgramCacheKey(_e);let Ne=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;const $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=R.get(b.envMap||z.environment,$e),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",yt),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let rt=Ne.get(Te);if(rt!==void 0){if(z.currentProgram===rt&&z.lightsStateVersion===Le)return Wc(b,_e),rt}else _e.uniforms=ee.getUniforms(b),k!==null&&b.isNodeMaterial&&k.build(b,X,_e),b.onBeforeCompile(_e,C),rt=ee.acquireProgram(_e,Te),Ne.set(Te,rt),z.uniforms=_e.uniforms;const De=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=Q.uniform),Wc(b,_e),z.needsLights=Ku(b),z.lightsStateVersion=Le,z.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.sunLights.value=V.state.sun,De.sunLightShadows.value=V.state.sunShadow,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.sunShadowMatrix.value=V.state.sunShadowMatrix,De.sunShadowCascade.value=V.state.sunShadowCascade,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Hc(T.state.lightProbeGridArray),z.currentProgram=rt,z.uniformsList=null,rt}function qu(b,N,X,z,V){const Se=ye.get(b),Le=Se.currentProgram.id+","+z+","+V;let _e=Se.programVariants.get(Le);return _e===void 0?(_e=Ys(b,N,X),Se.programVariants.set(Le,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=z,Se.toneMapping=V),_e}function Vc(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Ma.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Wc(b,N){const X=ye.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function $u(b,N,X,z,V){N.isScene!==!0&&(N=Pt),We.resetTextureUnits();const Se=N.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,_e=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=R.get(z.envMap||Le,Te),$e=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,rt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),De=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,Ot=!!X.morphAttributes.color;let Rt=vi;z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Rt=C.toneMapping);const Tt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,Ie=ye.get(z),dn=T.state.lights;if(He===!0&&(ht===!0||b!==te)){const Lt=b===te&&z.id===q;Q.setState(z,b,Lt)}let _t=!1,Wi=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==dn.state.version||V.isBatchedMesh&&Ie.batching===!1||!V.isBatchedMesh&&Ie.batching===!0||V.isBatchedMesh&&Ie.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ie.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ie.instancing===!1||!V.isInstancedMesh&&Ie.instancing===!0||V.isSkinnedMesh&&Ie.skinning===!1||!V.isSkinnedMesh&&Ie.skinning===!0||V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null||Ie.envMap!==Ne||z.fog===!0&&Ie.fog!==Se||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==rt||Ie.morphTargets!==De||Ie.morphNormals!==at||Ie.morphColors!==Ot||Ie.morphTargetsCount!==tn||Ie.numLightProbeGrids!==Hc(T.state.lightProbeGridArray)?_t=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Rt)&&(Wi=!0):(_t=!0,Ie.__version=z.version);let nn=Ie.currentProgram;(_t===!0||Wi===!0)&&(nn=Wi===!0?qu(z,N,V,_e,Rt):Ys(z,N,V),k&&z.isNodeMaterial&&k.onUpdateProgram(z,nn,Ie));let Dr=!1,Ti=!1,Xi=!1;const ut=nn.getUniforms(),Zt=Ie.uniforms;if(Z.useProgram(nn.program)&&(Dr=!0,Ti=!0,Xi=!0),z.id!==q&&(q=z.id,Ti=!0),Dr||te!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ut.setValue(F,"projectionMatrix",b.projectionMatrix),ut.setValue(F,"viewMatrix",b.matrixWorldInverse);const $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(F,It.setFromMatrixPosition(b.matrixWorld)),ae.logarithmicDepthBuffer&&ut.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,Ti=!0,Xi=!0)}if(Ie.needsLights&&(dn.state.sunShadowMap.length>0&&ut.setValue(F,"sunShadowMap",dn.state.sunShadowMap,We),dn.state.directionalShadowMap.length>0&&ut.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,We),dn.state.spotShadowMap.length>0&&ut.setValue(F,"spotShadowMap",dn.state.spotShadowMap,We),dn.state.pointShadowMap.length>0&&ut.setValue(F,"pointShadowMap",dn.state.pointShadowMap,We)),V.isSkinnedMesh){ut.setOptional(F,V,"bindMatrix"),ut.setOptional(F,V,"bindMatrixInverse");const Lt=V.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ut.setValue(F,"boneTexture",Lt.boneTexture,We))}V.isBatchedMesh&&(ut.setOptional(F,V,"batchingTexture"),ut.setValue(F,"batchingTexture",V._matricesTexture,We),ut.setOptional(F,V,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",V._indirectTexture,We),ut.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ut.setValue(F,"batchingColorTexture",V._colorsTexture,We));const Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&j.update(V,X,nn),(Ti||Ie.receiveShadow!==V.receiveShadow)&&(Ie.receiveShadow=V.receiveShadow,ut.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Zt.envMapIntensity.value=N.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=R_()),Ti){if(ut.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Yu(Zt,Xi),Se&&z.fog===!0&&pe.refreshFogUniforms(Zt,Se),pe.refreshMaterialUniforms(Zt,z,de,Fe,T.state.transmissionRenderTarget[b.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Lt=S;let $t=0;for(const li of T.state.lightProbeGridArray)li.texture!==null&&(Lt.textures[$t]=li.texture,Lt.min[$t]=li.boundingBox.min,Lt.max[$t]=li.boundingBox.max,Lt.resolution[$t]=li.resolution,$t++);for(const li in Lt)Lt[li].length=$t;Zt.probesSH.value=Lt.textures,Zt.probesMin.value=Lt.min,Zt.probesMax.value=Lt.max,Zt.probesResolution.value=Lt.resolution}Ma.upload(F,Vc(Ie),Zt,We)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ma.upload(F,Vc(Ie),Zt,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(F,"center",V.center),ut.setValue(F,"modelViewMatrix",V.modelViewMatrix),ut.setValue(F,"normalMatrix",V.normalMatrix),ut.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const Lt=z.uniformsGroups;for(let $t=0,li=Lt.length;$t<li;$t++){const qc=Lt[$t];Oe.update(qc,nn),Oe.bind(qc,nn)}}return nn}function Yu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Ku(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,N,X){const z=ye.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ye.get(b.texture).__webglTexture=N,ye.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const X=ye.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){re=b,Y=N,B=X;let z=null,V=!1,Se=!1;if(b){const _e=ye.get(b);if(_e.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ne.copy(b.viewport),Ae.copy(b.scissor),Be=b.scissorTest,Z.viewport(ne),Z.scissor(Ae),Z.setScissorTest(Be),q=-1;return}else if(_e.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(_e.__hasExternalTextures)We.rebindTextures(b,ye.get(b.texture).__webglTexture,ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const $e=b.depthTexture;if(_e.__boundDepthTexture!==$e){if($e!==null&&ye.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}const Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);const Ne=ye.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[N])?z=Ne[N][X]:z=Ne[N],V=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?z=ye.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[X]:z=Ne,ne.copy(b.viewport),Ae.copy(b.scissor),Be=b.scissorTest}else ne.copy(ke).multiplyScalar(de).floor(),Ae.copy(ct).multiplyScalar(de).floor(),Be=Je;if(X!==0&&(z=G),Z.bindFramebuffer(F.FRAMEBUFFER,z)&&Z.drawBuffers(b,z),Z.viewport(ne),Z.scissor(Ae),Z.setScissorTest(Be),V){const _e=ye.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,X)}else if(Se){const _e=N;for(let Te=0;Te<b.textures.length;Te++){const Ne=ye.get(b.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,Ne.__webglTexture,X,_e)}}else if(b!==null&&X!==0){const _e=ye.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,X)}q=-1};function Xc(b){const N=ye.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=ae.textureFormatReadable(b.format),N.__typeReadable=ae.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,z,V,Se,Le,_e=0){if(!(b&&b.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te){Z.bindFramebuffer(F.FRAMEBUFFER,Te);try{const Ne=b.textures[_e],$e=Ne.format,rt=Ne.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const De=Xc(Ne);if(De.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&X>=0&&X<=b.height-V&&F.readPixels(N,X,z,V,ue.convert($e),ue.convert(rt),Se)}finally{const Ne=re!==null?ye.get(re).__webglFramebuffer:null;Z.bindFramebuffer(F.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,z,V,Se,Le,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le],Array.isArray(Te)&&(Te=Te[0])),Te)if(N>=0&&N<=b.width-z&&X>=0&&X<=b.height-V){Z.bindFramebuffer(F.FRAMEBUFFER,Te);const Ne=b.textures[_e],$e=Ne.format,rt=Ne.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const De=Xc(Ne);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(N,X,z,V,ue.convert($e),ue.convert(rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Ot=re!==null?ye.get(re).__webglFramebuffer:null;Z.bindFramebuffer(F.FRAMEBUFFER,Ot);const Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Uh(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(at),F.deleteSync(Rt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){const z=Math.pow(2,-X),V=Math.floor(b.image.width*z),Se=Math.floor(b.image.height*z),Le=N!==null?N.x:0,_e=N!==null?N.y:0;We.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Le,_e,V,Se),Z.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,z=null,V=0,Se=0){let Le,_e,Te,Ne,$e,rt,De,at,Ot;const Rt=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(X!==null)Le=X.max.x-X.min.x,_e=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,$e=X.min.y,rt=X.isBox3?X.min.z:0;else{const ut=Math.pow(2,-V);Le=Math.floor(Rt.width*ut),_e=Math.floor(Rt.height*ut),b.isDataArrayTexture?Te=Rt.depth:b.isData3DTexture?Te=Math.floor(Rt.depth*ut):Te=1,Ne=0,$e=0,rt=0}z!==null?(De=z.x,at=z.y,Ot=z.z):(De=0,at=0,Ot=0);const Tt=ue.convert(N.format),tn=ue.convert(N.type);let Ie;N.isData3DTexture?(We.setTexture3D(N,0),Ie=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Ie=F.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Ie=F.TEXTURE_2D),Z.activeTexture(F.TEXTURE0),Z.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),Z.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Z.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const dn=Z.getParameter(F.UNPACK_ROW_LENGTH),_t=Z.getParameter(F.UNPACK_IMAGE_HEIGHT),Wi=Z.getParameter(F.UNPACK_SKIP_PIXELS),nn=Z.getParameter(F.UNPACK_SKIP_ROWS),Dr=Z.getParameter(F.UNPACK_SKIP_IMAGES);Z.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),Z.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),Z.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),Z.pixelStorei(F.UNPACK_SKIP_ROWS,$e),Z.pixelStorei(F.UNPACK_SKIP_IMAGES,rt);const Ti=b.isDataArrayTexture||b.isData3DTexture,Xi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const ut=ye.get(b),Zt=ye.get(N),Nn=ye.get(ut.__renderTarget),Lt=ye.get(Zt.__renderTarget);Z.bindFramebuffer(F.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let $t=0;$t<Te;$t++)Ti&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(b).__webglTexture,V,rt+$t),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,Se,Ot+$t)),F.blitFramebuffer(Ne,$e,Ne+Le,$e+_e,De,at,De+Le,at+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);Z.bindFramebuffer(F.READ_FRAMEBUFFER,null),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||ye.has(b)){const ut=ye.get(b),Zt=ye.get(N);Z.bindFramebuffer(F.READ_FRAMEBUFFER,D),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Nn=0;Nn<Te;Nn++)Ti?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.__webglTexture,V,rt+Nn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,V),Xi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,Se,Ot+Nn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,Se),V!==0?F.blitFramebuffer(Ne,$e,Ne+Le,$e+_e,De,at,De+Le,at+_e,F.COLOR_BUFFER_BIT,F.NEAREST):Xi?F.copyTexSubImage3D(Ie,Se,De,at,Ot+Nn,Ne,$e,Le,_e):F.copyTexSubImage2D(Ie,Se,De,at,Ne,$e,Le,_e);Z.bindFramebuffer(F.READ_FRAMEBUFFER,null),Z.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xi?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ie,Se,De,at,Ot,Le,_e,Te,Tt,tn,Rt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,Se,De,at,Ot,Le,_e,Te,Tt,Rt.data):F.texSubImage3D(Ie,Se,De,at,Ot,Le,_e,Te,Tt,tn,Rt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,De,at,Le,_e,Tt,tn,Rt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,De,at,Rt.width,Rt.height,Tt,Rt.data):F.texSubImage2D(F.TEXTURE_2D,Se,De,at,Le,_e,Tt,tn,Rt);Z.pixelStorei(F.UNPACK_ROW_LENGTH,dn),Z.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t),Z.pixelStorei(F.UNPACK_SKIP_PIXELS,Wi),Z.pixelStorei(F.UNPACK_SKIP_ROWS,nn),Z.pixelStorei(F.UNPACK_SKIP_IMAGES,Dr),Se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),Z.unbindTexture()},this.initRenderTarget=function(b){ye.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){Y=0,B=0,re=null,Z.reset(),me.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const Dn={oak:{id:"oak",name:"Oak",hp:3,logs:3,value:1,unlock:1,respawn:5,trunk:10118200,trunkDark:8014374,core:15780234,leaf:[6079803,5025840,7329354],height:4,width:1},birch:{id:"birch",name:"Birch",hp:10,logs:3,value:3,unlock:6,respawn:6,trunk:15855332,trunkDark:3881787,core:16311738,leaf:[11984970,10474042,13363818],height:5,width:.85},cherry:{id:"cherry",name:"Cherry",hp:34,logs:4,value:9,unlock:12,respawn:7,trunk:7027498,trunkDark:5122076,core:16041136,leaf:[16751823,16744383,16761312],height:4.5,width:1.1},crystal:{id:"crystal",name:"Crystal Pine",hp:130,logs:5,value:26,unlock:20,respawn:8,trunk:6979509,trunkDark:4873359,core:12252927,leaf:[7336191,9419007,12888319],height:6,width:.9,glow:!0},golden:{id:"golden",name:"Golden Redwood",hp:500,logs:6,value:88,unlock:40,respawn:10,trunk:13863724,trunkDark:11035410,core:16773280,leaf:[16767050,16761375,16771466],height:7.5,width:1.35,glow:!0}},Gl=["oak","birch","cherry","crystal","golden"],cu=[{id:"oak",name:"Oak Grove",unlock:1,color:7131210,trees:["oak"]},{id:"meadow",name:"Birch & Cherry Meadow",unlock:6,color:9429098,trees:["birch","cherry"]},{id:"crystal",name:"Crystal Quarry",unlock:20,color:8836840,trees:["crystal"]},{id:"golden",name:"Golden Redwood Ridge",unlock:40,color:15389050,trees:["golden"]}],P_=[{id:"sawmill",name:"Sawmill Turbo",unlock:5,desc:"+25% log value permanently"},{id:"windbank",name:"Wind-Turbine Bank",unlock:10,desc:"Generates a bonus coin burst every 20s"},{id:"magnet",name:"Magnet Spire",unlock:18,desc:"+1.8m global reach & faster log pull"},{id:"solar",name:"Solar Relay",unlock:30,desc:"Auto-charges Overdrive Spin +3%/sec"}],L_=[{id:"dock",name:"Cloud Dock",floor:15,desc:"Clockwork airship docks & drops coins every 25s"},{id:"ring",name:"Stratosphere Ring",floor:35,desc:"Tower pierces the golden sky ring (+25% income)"},{id:"gate",name:"Clockwork Moon Gate",floor:60,desc:"Upper-atmosphere gear gateway (+35% income)"},{id:"station",name:"Orbital Space Station",floor:100,desc:"Unlocks Orbital Ascension & Twin-Spire aura!"}],qs=[{id:"power",name:"Tool Power",base:14,growth:1.44,max:70,desc:"More chop damage. Axe → Chainsaw (Lv 10) → Plasma Cutter (Lv 25)."},{id:"speed",name:"Swing Speed",base:24,growth:1.62,max:30,desc:"Swing faster. Every level +10% swings per second."},{id:"cleave",name:"Multi-Tree Cleave",base:450,growth:7.2,max:5,desc:"Each swing also hits +1 extra nearby tree."},{id:"magnet",name:"Magnet Radius",base:50,growth:1.88,max:15,desc:"Bigger auto-chop reach & log pull radius."},{id:"drones",name:"Auto-Lumberjack Drones",base:900,growth:3.5,max:8,desc:"Robot drones chop trees for you, even when you rest."},{id:"crane",name:"Crane Build Speed",base:80,growth:1.78,max:20,desc:"Faster floor construction & +4% tower income per level."},{id:"quality",name:"Timber Quality",base:34,growth:1.48,max:90,desc:"Every log is worth +10% more wood & coins."},{id:"crystal",name:"Rare Crystal Trees",base:2800,growth:2.35,max:10,desc:"Crystal Pines (×26 value) sprout more often."},{id:"golden",name:"Golden Timber Frenzy",base:14e3,growth:2.55,max:10,desc:"Felled trees may trigger Golden Frenzy: 2× speed, 3× value for 12s."}],yr=Object.fromEntries(qs.map(n=>[n.id,n])),Pr=[{id:"startDrones",name:"Starter Drones",ic:"drone",cost:3,growth:2,max:3,desc:"Start every run with +1 Auto-Lumberjack Drone."},{id:"keepPower",name:"Tool Mastery",ic:"axe",cost:2,growth:1.8,max:5,desc:"Start every run with +3 free Tool Power levels."},{id:"regrowth",name:"Rapid Regrowth",ic:"tree",cost:2,growth:1.7,max:4,desc:"Trees regrow +25% faster per rank."},{id:"turboCrane",name:"Turbo Clockwork",ic:"crane",cost:3,growth:1.8,max:4,desc:"+25% faster floor construction & +10% tower income."},{id:"fortune",name:"Ancient Fortune",ic:"golden",cost:4,growth:2,max:4,desc:"Giant Trees, Sky Crates & Orbs grant +30% loot & appear faster."},{id:"vault",name:"Offline Vault",ic:"coin",cost:2,growth:1.8,max:4,desc:"Expands Offline Earnings storage (2h → 4h → 6h → 9h → 12h) & +15% yield."}],fu=Object.fromEntries(Pr.map(n=>[n.id,n]));function Mc(n,e){const t=fu[n];return Math.ceil(t.cost*Math.pow(t.growth,e))}const ja=[{id:"classic",name:"Classic Timber",desc:"Default workshop paint",unlockText:"Unlocked",check:()=>!0,handle:9067051,blade:12108748,accent:16761370,beam:6289151,crane:16761370},{id:"cyber",name:"Neon Cyber",desc:"Unlock at Floor 15",unlockText:"Reach Floor 15",check:n=>n.bestFloor>=15,handle:2765650,blade:8255999,accent:3662591,beam:3662591,crane:4577791},{id:"royal",name:"Royal Gold",desc:"Unlock at Floor 40 or 1 Rebirth",unlockText:"Floor 40 or 1 Rebirth",check:n=>n.bestFloor>=40||n.rebirths>=1,handle:7027218,blade:16768875,accent:16758815,beam:16767050,crane:16764730},{id:"obsidian",name:"Obsidian Flux",desc:"Unlock at Floor 75 or 3 Rebirths",unlockText:"Floor 75 or 3 Rebirths",check:n=>n.bestFloor>=75||n.rebirths>=3,handle:1974832,blade:12750079,accent:10181887,beam:13663231,crane:8086527}],du=Object.fromEntries(ja.map(n=>[n.id,n])),uu=[{id:"none",name:"Standard",cost:0,color:16777215,desc:"Clean workshop finish"},{id:"embers",name:"Golden Embers",cost:2,color:16762938,desc:"Earn 2 Blueprint Stars from Daily Contracts"},{id:"cyber",name:"Cyber Sparks",cost:4,color:3662591,desc:"Earn 4 Blueprint Stars from Daily Contracts"},{id:"star",name:"Starlight Prism",cost:7,color:13667583,desc:"Earn 7 Blueprint Stars from Daily Contracts"}],hu=Object.fromEntries(uu.map(n=>[n.id,n]));function eo(n,e){const t=yr[n];return Math.ceil(t.base*Math.pow(t.growth,e))}function pu(n,e,t,i){const s=yr[n];let r=0,a=0;for(;a<t&&e+a<s.max;){const o=eo(n,e+a);if(t===1/0&&r+o>i)break;r+=o,a++}return{n:a,total:r}}function D_(n){return n>=25?{id:"plasma",name:"Plasma Cutter",mult:6}:n>=10?{id:"chainsaw",name:"Chainsaw",mult:2.2}:{id:"axe",name:"Mech Axe",mult:1}}const I_=[2,4,6,9,12];function zs(n){const e=n.up,t=n.skills||{},i=n.floors||1,s=Math.min(yr.power.max,e.power+(t.keepPower||0)*3),r=Math.min(yr.drones.max,e.drones+(t.startDrones||0)),a=D_(s),l=1+.2*Math.max(n.gears||0,n.totalGears||0),c=Math.pow(2.5,n.starCores||0),d=1+.25*(t.turboCrane||0)+.12*(n.keystones||0),m=i>=5?1.25:1,f=i>=18?1.8:0,u=(i>=35?1.25:1)*(i>=60?1.35:1),g=Math.min(4,t.vault||0);return{tier:a,effPower:s,effDrones:r,damage:(1+s*.5)*Math.pow(1.1,s)*a.mult,swingRate:1.7*(1+.1*e.speed),cleave:1+e.cleave,reach:3.4+.45*e.magnet+f,drones:r,buildTime:2.4/((1+.3*e.crane)*d),regrowthMult:1+.25*(t.regrowth||0),eventLootMult:1+.3*(t.fortune||0),eventRateMult:1+.2*(t.fortune||0),valueMult:Math.pow(1.1,e.quality)*l*c*m,incomeMult:(1+.04*e.crane)*(1+.1*(t.turboCrane||0))*l*c*u,crystalBonus:e.crystal,frenzyChance:e.golden*.02,gearMult:l,starMult:c,vaultHours:I_[g],vaultYield:.5+g*.15}}function br(n){if(n===2)return 3;const e=Math.min(n,25)-2,t=Math.max(0,n-25);return Math.ceil(4.5*Math.pow(1.325,e)*Math.pow(1.205,t)+(n-2)*4)}function to(n,e){return .25*(Math.pow(1.12,n)-1)/(1.12-1)*e}function U_(n){return Math.pow(1.03,n-1)}function N_(n,e){const t={};return t.oak=n<20?10:n<45?4:1.5,t.birch=n>=Dn.birch.unlock?n<45?8:3:0,t.cherry=n>=Dn.cherry.unlock?7:0,t.crystal=(n>=Dn.crystal.unlock?6:0)+(e.crystal||0)*1.1,t.golden=(n>=Dn.golden.unlock?5:0)+(e.golden||0)*.45,t}function Sc(n,e,t="oak",i=Math.random){if(t==="meadow"&&n>=6)return n>=Dn.cherry.unlock&&i()<.52?"cherry":"birch";if(t==="crystal"&&n>=20)return i()<.78?"crystal":n>=12?"cherry":"birch";if(t==="golden"&&n>=40)return i()<.75?"golden":"crystal";const s=N_(n,e);let r=0;for(const o of Gl)r+=s[o];let a=i()*r;for(const o of Gl)if(a-=s[o],a<=0)return o;return"oak"}const wr=25;function yc(n){return n<wr?0:Math.floor(3*Math.pow(n/wr,2.1))}const jf=100;function bc(n){return n<jf?0:Math.max(1,Math.floor(Math.pow(n/jf,1.5)))}const Sa=[{id:"wood",name:"Timber",from:1},{id:"stone",name:"Stone",from:11},{id:"steel",name:"Steel",from:26},{id:"glass",name:"Glass",from:46},{id:"crystal",name:"Golden Crystal",from:66},{id:"orbital",name:"Orbital Spire",from:86}];function is(n){for(let e=Sa.length-1;e>=0;e--)if(n>=Sa[e].from)return Sa[e].id;return"wood"}function F_(n){return Sa.find(e=>e.from>n)||null}function O_(n){return Gl.map(e=>Dn[e]).find(e=>e.unlock>n)||null}const k_=[{floor:5,label:"Sawmill Turbo"},{floor:6,label:"Meadow Gate"},{floor:10,label:"Wind Bank"},{floor:11,label:"Stone Era"},{floor:15,label:"Cloud Dock"},{floor:18,label:"Magnet Spire"},{floor:20,label:"Crystal Quarry"},{floor:25,label:"Sky Rebirth"},{floor:30,label:"Solar Relay"},{floor:35,label:"Sky Ring"},{floor:40,label:"Golden Ridge"},{floor:46,label:"Glass Era"},{floor:60,label:"Moon Gate"},{floor:66,label:"Crystal Era"},{floor:86,label:"Orbital Era"},{floor:100,label:"Space Station"}];function B_(n){return k_.find(e=>e.floor>n)||null}const ed=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];function Mt(n){if(!isFinite(n))return"∞";if(n<1e3)return n<10&&n%1?n.toFixed(1):Math.floor(n).toString();let e=0;for(;n>=1e3&&e<ed.length-1;)n/=1e3,e++;return(n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n))+ed[e]}function ki(n){if(!n||!isFinite(n))return"—";const e=Math.floor(n/60),t=Math.floor(n%60);return`${e}:${String(t).padStart(2,"0")}`}function Rs(){const n={};for(const t of qs)n[t.id]=0;const e={};for(const t of Pr)e[t.id]=0;return{v:3,coins:0,wood:0,floors:1,maxFloorRun:1,buildProgress:0,up:n,skills:e,gears:0,totalGears:0,rebirths:0,starCores:0,ascensions:0,keystones:0,skin:"classic",trail:"none",blueprintStars:0,questIdx:0,runTime:0,bestTime25:0,bestTime100:0,maxCombo:0,overdrives:0,eventsCleared:0,rushesCleared:0,orbsCollected:0,totalLogs:0,totalTrees:0,totalCoins:0,bestFloor:1,playTime:0,treesByType:{oak:0,birch:0,cherry:0,crystal:0,golden:0},frenzies:0,chops:0,achievements:{},daily:{last:"",streak:0},dailyContracts:{day:"",prog:[0,0,0],claimed:[!1,!1,!1]},boostUntil:0,onboard:0,lastSave:Date.now()}}const Bo=[{text:"Fell your first Oak tree",goal:1,cur:n=>n.totalTrees,reward:25,ic:"tree"},{text:"Construct Floor 2",goal:2,cur:n=>n.floors,reward:40,ic:"tower"},{text:"Buy any Upgrade",goal:1,cur:n=>z_(n),reward:60,ic:"up"},{text:"Unlock Sawmill Turbo (Floor 5)",goal:5,cur:n=>n.floors,reward:150,ic:"tower"},{text:"Reach a ×3 Chop Combo",goal:3,cur:n=>n.maxCombo,reward:200,ic:"bolt"},{text:"Open Meadow Gate (Floor 6)",goal:6,cur:n=>n.floors,reward:280,ic:"tree"},{text:"Trigger Overdrive Spin (Space)",goal:1,cur:n=>n.overdrives,reward:380,ic:"cleave"},{text:"Build Wind-Turbine Bank (F10)",goal:10,cur:n=>n.floors,reward:850,ic:"tower"},{text:"Unlock the Chainsaw (Power Lv10)",goal:10,cur:n=>zs(n).effPower,reward:1600,ic:"saw"},{text:"Reach the Cloud Dock (Floor 15)",goal:15,cur:n=>n.floors,reward:3500,ic:"cloud"},{text:"Open Crystal Quarry (Floor 20)",goal:20,cur:n=>n.floors,reward:7500,ic:"crystal"},{text:"Reach Floor 25 for Sky Rebirth",goal:25,cur:n=>n.floors,reward:18e3,ic:"skygear"},{text:"Perform your first Sky Rebirth",goal:1,cur:n=>n.rebirths,reward:900,ic:"cloud"},{text:"Unlock Plasma Cutter (Power Lv25)",goal:25,cur:n=>zs(n).effPower,reward:4e4,ic:"plasma"},{text:"Pierce Stratosphere Ring (F35)",goal:35,cur:n=>n.floors,reward:95e3,ic:"golden"},{text:"Open Golden Ridge (Floor 40)",goal:40,cur:n=>n.floors,reward:16e4,ic:"golden"},{text:"Reach Clockwork Moon Gate (F60)",goal:60,cur:n=>n.floors,reward:12e5,ic:"tower"},{text:"Reach Space Station (Floor 100)",goal:100,cur:n=>n.floors,reward:3e7,ic:"star"}];function z_(n){let e=0;for(const t in n.up)e+=n.up[t];return e}function mu(n){const e=n.questIdx||0;if(e<Bo.length){const r=Bo[e],a=Math.min(r.goal,Math.floor(r.cur(n)));return{...r,curVal:a,done:a>=r.goal}}const t=e-Bo.length,i=zs(n),s=to(n.floors,i.incomeMult);if(t%2===0){const r=105+Math.floor(t/2)*10,a=Math.min(r,n.bestFloor);return{text:`Reach Floor ${r}`,goal:r,curVal:a,done:a>=r,reward:Math.ceil(Math.max(5e3,s*120)),ic:"tower"}}else{const r=(Math.floor(t/2)+1)*500,a=Math.min(r,n.totalTrees);return{text:`Fell ${r} Total Trees`,goal:r,curVal:a,done:a>=r,reward:Math.ceil(Math.max(5e3,s*90)),ic:"tree"}}}const zo=[{id:"trees",text:"Fell 30 Trees today",goal:30,ic:"tree"},{id:"floors",text:"Construct 8 Tower Floors",goal:8,ic:"tower"},{id:"overdrive",text:"Trigger Overdrive Spin 3×",goal:3,ic:"cleave"},{id:"orbs",text:"Collect 3 Golden Gear Orbs",goal:3,ic:"skygear"},{id:"rush",text:"Complete 1 Timber Rush",goal:1,ic:"bolt"},{id:"events",text:"Clear 2 Giant Trees / Crates",goal:2,ic:"golden"}];function no(n,e){(!n.dailyContracts||n.dailyContracts.day!==e)&&(n.dailyContracts={day:e,prog:[0,0,0],claimed:[!1,!1,!1]});let t=0;for(let r=0;r<e.length;r++)t=t*31+e.charCodeAt(r)>>>0;const i=[],s=new Set;for(let r=0;r<3;r++){let a=(t+r*7)%zo.length;for(;s.has(a);)a=(a+1)%zo.length;s.add(a),i.push(zo[a])}return i}function Bi(n,e,t,i=1){const s=no(n,e);for(let r=0;r<3;r++)s[r].id===t&&!n.dailyContracts.claimed[r]&&(n.dailyContracts.prog[r]=Math.min(s[r].goal,(n.dailyContracts.prog[r]||0)+i))}function G_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=o;let c=0;for(let d=0;d<n.length;++d){const m=n[d];let f=0,u=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in m.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(m.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in m.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(m.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=m.index.count;else if(m.attributes.position!==void 0)g=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,d),c+=g}}if(t){let d=0;const m=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let g=0;g<u.count;++g)m.push(u.getX(g)+d);d+=n[f].attributes.position.count}l.setIndex(m)}for(const d in r){const m=td(r[d]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,m)}for(const d in a){const m=a[d][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let f=0;f<m;++f){const u=[];for(let _=0;_<a[d].length;++_)u.push(a[d][_][f]);const g=td(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function td(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const d=n[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new An(a,t,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const m=l/t;for(let f=0,u=d.count;f<u;f++)for(let g=0;g<t;g++){const _=d.getComponent(f,g);o.setComponent(f+m,g,_)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}const oa=new Ye;function O(n,e,t,i,s=0,r=0,a=0,o=0,l=0,c=0,d=!0){const m=new zt(n,e,t);return(o||l||c)&&m.applyMatrix4(new vt().makeRotationFromEuler(new In(o,l,c))),m.translate(s,r,a),wc(m,i,d)}function Bt(n,e,t,i,s,r=0,a=0,o=0,l=0,c=0,d=0){const m=new ti(n,e,t,i);return(l||c||d)&&m.applyMatrix4(new vt().makeRotationFromEuler(new In(l,c,d))),m.translate(r,a,o),wc(m,s,!0)}function Fi(n,e,t,i,s=0,r=0,a=0,o=0){const l=new gc(n,e,t);return o&&l.rotateY(o),l.translate(s,r,a),wc(l,i,!0)}function wc(n,e,t=!0){oa.set(e);const i=n.attributes.position,s=n.attributes.normal,r=new Float32Array(i.count*3);for(let a=0;a<i.count;a++){let o=1;if(t&&s){const l=s.getY(a);o=l>.5?1.06:l<-.5?.72:.94}r[a*3]=Math.min(1,oa.r*o),r[a*3+1]=Math.min(1,oa.g*o),r[a*3+2]=Math.min(1,oa.b*o)}return n.setAttribute("color",new An(r,3)),n.index?n.toNonIndexed():n}function Ke(n){const e=n.map(i=>{const s=i.index?i.toNonIndexed():i;s.attributes.uv||s.setAttribute("uv",new An(new Float32Array(s.attributes.position.count*2),2));for(const r of Object.keys(s.attributes))["position","normal","color","uv"].includes(r)||s.deleteAttribute(r);return s}),t=G_(e,!1);return t.computeBoundingSphere(),t}function _i(n,e,t,i,s){const r=[Bt(n,n,e,Math.max(12,t*2),i,0,0,0,Math.PI/2)];for(let a=0;a<t;a++){const o=a/t*Math.PI*2;r.push(O(n*.32,n*.3,e,i,Math.cos(o)*(n+n*.1),Math.sin(o)*(n+n*.1),0,0,0,o))}r.push(Bt(n*.35,n*.35,e*1.4,10,s||3355443,0,0,0,Math.PI/2));for(let a=0;a<4;a++){const o=a*Math.PI/2+Math.PI/4;r.push(O(n*.22,n*.22,e*1.1,2236962,Math.cos(o)*n*.62,Math.sin(o)*n*.62,0))}return Ke(r)}function hr(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const $n=new Ft({vertexColors:!0});function Bn(n,e,t=1,i=!0){const s=document.createElement("canvas");s.width=s.height=n;const r=s.getContext("2d");e(r,n);const a=new Xd(s);return a.wrapS=a.wrapT=xr,a.repeat.set(t,t),i&&(a.colorSpace=pn),a.anisotropy=4,a}function _n(n,e,t=1){const i=Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Math.floor(i)}let la=null;function Hi(){if(la)return la;const n=Bn(256,(f,u)=>{f.fillStyle="#6ad149",f.fillRect(0,0,u,u);const g=u/4;for(let _=0;_<4;_++)for(let p=0;p<4;p++){const h=(_n(p,_,1)-.5)*.1;f.fillStyle=h>0?`rgba(255,255,230,${h})`:`rgba(18,70,12,${-h})`,f.fillRect(p*g,_*g,g,g),f.strokeStyle="rgba(255,255,255,0.09)",f.lineWidth=2,f.strokeRect(p*g+2,_*g+2,g-4,g-4),f.strokeStyle="rgba(0,45,0,0.09)",f.lineWidth=2,f.strokeRect(p*g,_*g,g,g);const v=p*g+g*.5,y=_*g+g*.5;f.fillStyle="rgba(255,255,255,0.08)",f.beginPath(),f.arc(v,y-1,g*.22,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(0,55,0,0.08)",f.lineWidth=2,f.beginPath(),f.arc(v,y+1,g*.22,0,Math.PI*2),f.stroke()}for(let _=0;_<90;_++){const p=_n(_,3,2)*u,h=_n(_,7,2)*u;f.fillStyle=_%2?"rgba(220,255,150,0.22)":"rgba(35,105,22,0.18)",f.fillRect(p,h,3,7)}},24),e=Bn(256,(f,u)=>{f.fillStyle="#f5da93",f.fillRect(0,0,u,u);for(let g=0;g<u;g+=16)f.fillStyle=g%32?"rgba(255,250,225,0.22)":"rgba(195,145,65,0.14)",f.fillRect(0,g,u,7);for(let g=0;g<180;g++)f.fillStyle=g%2?"rgba(175,130,65,0.22)":"rgba(255,255,255,0.25)",f.fillRect(_n(g,1,5)*u,_n(g,2,5)*u,4,4)},18),t=Bn(256,(f,u)=>{f.fillStyle="#36bee8",f.fillRect(0,0,u,u),f.strokeStyle="rgba(225,252,255,0.26)",f.lineWidth=5;for(let g=16;g<u;g+=42){f.beginPath();for(let _=0;_<=u;_+=16){const p=g+Math.sin(_/u*Math.PI*4+g)*7;_===0?f.moveTo(_,p):f.lineTo(_,p)}f.stroke()}for(let g=0;g<40;g++)f.fillStyle="rgba(255,255,255,0.18)",f.fillRect(_n(g,4,9)*u,_n(g,8,9)*u,18,4)},22),i=Bn(128,(f,u)=>{f.fillStyle="#ececec",f.fillRect(0,0,u,u);for(let g=0;g<u;g+=8){const _=212+Math.floor(_n(g,1,3)*42);f.fillStyle=`rgb(${_},${_},${_})`,f.fillRect(g,0,8,u),f.fillStyle="rgba(0,0,0,0.16)",f.fillRect(g,0,2,u)}for(let g=0;g<36;g++){const _=_n(g,2,4)*u,p=_n(g,5,4)*u;f.fillStyle=g%3===0?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.18)",f.fillRect(_,p,4,14+_n(g,9,4)*18)}},1),s=Bn(128,(f,u)=>{f.fillStyle="#efefef",f.fillRect(0,0,u,u);const g=4,_=u/g;for(let p=0;p<g;p++)for(let h=0;h<g;h++){const v=225+Math.floor(_n(h,p,11)*30);f.fillStyle=`rgb(${v},${v},${v})`,f.fillRect(h*_,p*_,_,_),f.fillStyle="rgba(255,255,255,0.20)",f.fillRect(h*_+3,p*_+3,_*.55,_*.45),f.fillStyle="rgba(0,0,0,0.13)",f.fillRect(h*_,p*_+_-5,_,5),f.fillRect(h*_+_-4,p*_,4,_)}},1),r=Bn(128,(f,u)=>{f.fillStyle="#f2f2f2",f.fillRect(0,0,u,u);const g=4,_=u/g;for(let p=0;p<g;p++){const h=225+Math.floor(_n(p,2,7)*28);f.fillStyle=`rgb(${h},${h},${h})`,f.fillRect(0,p*_,u,_);for(let y=0;y<4;y++)f.fillStyle="rgba(0,0,0,0.07)",f.fillRect(0,p*_+4+y*7,u,2);f.fillStyle="rgba(0,0,0,0.24)",f.fillRect(0,p*_+_-2,u,2),f.fillStyle="rgba(255,255,255,0.22)",f.fillRect(0,p*_,u,2);const v=(p%2*.5+.25)*u;f.fillStyle="rgba(0,0,0,0.22)",f.fillRect(v,p*_,2,_),f.fillStyle="rgba(0,0,0,0.35)",f.fillRect(v-7,p*_+6,3,3),f.fillRect(v+6,p*_+_-10,3,3)}},1),a=Bn(128,(f,u)=>{f.fillStyle="#d4d4d4",f.fillRect(0,0,u,u);const g=4,_=u/g;for(let p=0;p<g;p++){const h=p%2*32;for(let v=-1;v<3;v++){const y=v*64+h,S=p*_,A=224+Math.floor(_n(v+5,p,13)*30);f.fillStyle=`rgb(${A},${A},${A})`,f.fillRect(y+2,S+2,60,_-4),f.fillStyle="rgba(255,255,255,0.24)",f.fillRect(y+2,S+2,60,3),f.fillStyle="rgba(0,0,0,0.16)",f.fillRect(y+2,S+_-5,60,3)}}},1),o=Bn(128,(f,u)=>{f.fillStyle="#e8edf2",f.fillRect(0,0,u,u);for(let g=0;g<u;g+=3)f.fillStyle=g%6?"rgba(255,255,255,0.10)":"rgba(0,0,0,0.04)",f.fillRect(0,g,u,2);f.strokeStyle="rgba(0,0,0,0.22)",f.lineWidth=3,f.strokeRect(2,2,u-4,u-4),f.strokeStyle="rgba(255,255,255,0.35)",f.lineWidth=2,f.strokeRect(5,5,u-10,u-10),f.fillStyle="rgba(0,0,0,0.32)";for(const[g,_]of[[12,12],[u-12,12],[12,u-12],[u-12,u-12],[u/2,12],[u/2,u-12]])f.beginPath(),f.arc(g,_,3.5,0,Math.PI*2),f.fill()},1),l=Bn(128,(f,u)=>{const g=f.createLinearGradient(0,0,u,u);g.addColorStop(0,"#ffffff"),g.addColorStop(.5,"#dff6ff"),g.addColorStop(1,"#c6e8ff"),f.fillStyle=g,f.fillRect(0,0,u,u),f.fillStyle="rgba(255,255,255,0.45)",f.beginPath(),f.moveTo(0,30),f.lineTo(30,0),f.lineTo(54,0),f.lineTo(0,54),f.closePath(),f.fill(),f.beginPath(),f.moveTo(0,88),f.lineTo(88,0),f.lineTo(100,0),f.lineTo(0,100),f.closePath(),f.fill(),f.strokeStyle="rgba(30,90,140,0.22)",f.lineWidth=4,f.strokeRect(2,2,u-4,u-4),f.beginPath(),f.moveTo(u/2,0),f.lineTo(u/2,u),f.moveTo(0,u/2),f.lineTo(u,u/2),f.stroke()},1),c=Bn(128,(f,u)=>{f.fillStyle="#f4f4f4",f.fillRect(0,0,u,u);const g=[[[0,0],[64,0],[32,64],"rgba(255,255,255,0.38)"],[[64,0],[128,0],[96,64],"rgba(0,0,0,0.08)"],[[32,64],[96,64],[64,128],"rgba(255,255,255,0.28)"],[[0,128],[32,64],[64,128],"rgba(0,0,0,0.12)"],[[96,64],[128,128],[64,128],"rgba(255,255,255,0.22)"]];for(const[_,p,h,v]of g)f.fillStyle=v,f.beginPath(),f.moveTo(..._),f.lineTo(...p),f.lineTo(...h),f.closePath(),f.fill();f.strokeStyle="rgba(255,255,255,0.45)",f.lineWidth=2,f.strokeRect(2,2,u-4,u-4)},1),d=Bn(128,(f,u)=>{f.fillStyle="#f4f7ff",f.fillRect(0,0,u,u),f.strokeStyle="rgba(60,110,200,0.25)",f.lineWidth=3,f.strokeRect(4,4,u-8,u-8),f.strokeRect(20,20,u-40,u-40),f.fillStyle="rgba(55,226,255,0.35)",f.fillRect(48,8,32,8),f.fillRect(48,u-16,32,8)},1),m={planks:new Ft({vertexColors:!0,map:r}),bark:new Ft({vertexColors:!0,map:i}),barkGlow:new Ft({vertexColors:!0,map:i,emissive:16777215,emissiveIntensity:.22}),leaf:new Ft({vertexColors:!0,map:s}),leafGlow:new Ft({vertexColors:!0,map:s,emissive:16777215,emissiveIntensity:.28}),stone:new Ft({vertexColors:!0,map:a}),steel:new As({vertexColors:!0,map:o,roughness:.32,metalness:.42}),glass:new As({vertexColors:!0,map:l,roughness:.16,metalness:.25,emissive:8968447,emissiveIntensity:.14}),crystal:new As({vertexColors:!0,map:c,roughness:.2,metalness:.35,emissive:16777215,emissiveIntensity:.22}),orbital:new As({vertexColors:!0,map:d,roughness:.24,metalness:.38,emissive:7330047,emissiveIntensity:.16})};return la={grass:n,sand:e,water:t,bark:i,leaf:s,planks:r,stone:a,steel:o,glass:l,crystal:c,orbital:d,mats:m},la}const Ut=46,H_=new Ye(13035263),V_=new Ye(1840704);function W_(n,e){const t=Hi(),i=t.mats,s={windmills:[],clouds:[],gears:[],saws:[],gates:{},machines:{},landmarks:{},airships:[]},r=new Pp(15004927,8037206,1.42);n.add(r);const a=new Ip(16773592,2.2);a.position.set(28,46,18),a.castShadow=!!e.shadows,a.shadow.mapSize.set(e.shadowSize,e.shadowSize);const o=a.shadow.camera;o.left=-36,o.right=36,o.top=36,o.bottom=-36,o.near=1,o.far=145,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,n.add(a),n.add(a.target),s.sun=a,s.hemi=r;const l=new Gi({side:gn,depthWrite:!1,fog:!1,uniforms:{uAlt:{value:0},uTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }",fragmentShader:`
      varying vec3 vDir; uniform float uAlt; uniform float uTime;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){
        float y = vDir.y;
        vec3 dayTop = vec3(0.24,0.58,0.98), dayHor = vec3(0.78,0.93,1.0), dayLow = vec3(0.55,0.82,0.96);
        vec3 spTop = vec3(0.02,0.02,0.09), spHor = vec3(0.16,0.10,0.35);
        vec3 top = mix(dayTop, spTop, uAlt), hor = mix(dayHor, spHor, uAlt);
        vec3 col = y > 0.0 ? mix(hor, top, pow(clamp(y,0.0,1.0), 0.55)) : mix(hor, mix(dayLow, spTop, uAlt), clamp(-y*3.0,0.0,1.0));
        vec3 q = floor(vDir*220.0);
        float s = step(0.9975, h(q)) * uAlt * smoothstep(-0.1, 0.3, y);
        s *= 0.6 + 0.4*sin(uTime*2.0 + h(q+1.0)*30.0);
        col += vec3(s);
        vec3 sd = normalize(vec3(0.55,0.62,0.35));
        float g = pow(max(dot(vDir, sd),0.0), 64.0);
        col += vec3(1.0,0.9,0.6)*g*(1.0-uAlt)*0.85;
        gl_FragColor = vec4(col,1.0);
      }`}),c=new fe(new _c(900,28,14),l);c.frustumCulled=!1,c.renderOrder=-10,n.add(c),s.sky=c,s.skyMat=l,n.fog=new hc(13035263,75,290);const d=new Ft({map:t.water,transparent:!0,opacity:.94}),m=new fe(new Ka(700,44),d);m.rotation.x=-Math.PI/2,m.position.y=-1.4,n.add(m);const f=[],u=hr(7);for(let ie=0;ie<64;ie++){const oe=ie/64*Math.PI*2,ae=Ut+6.5+u()*2;f.push(O(1.6+u()*1.6,.2,1.2+u(),15400191,Math.cos(oe)*ae,-1.25,Math.sin(oe)*ae,0,-oe,0,!1))}const g=new fe(Ke(f),new At({vertexColors:!0,transparent:!0,opacity:.78}));n.add(g),s.foam=g;const _=new fe(new ti(Ut,Ut,1,56),[new Ft({color:9067059,map:t.stone}),new Ft({map:t.grass}),new Ft({color:7029798})]);_.position.y=-.5,_.receiveShadow=!0,n.add(_),s.ground=_;const p=new fe(new ti(Ut+6,Ut+7,1.2,56,1,!0),new Ft({map:t.sand}));p.position.y=-1,n.add(p);const h=new fe(new Wn(Ut-.2,Ut+6,56),new Ft({map:t.sand}));h.rotation.x=-Math.PI/2,h.position.y=-.45,h.receiveShadow=!0,n.add(h);const v=new fe(new ti(Ut+7,Ut-6,9,44),new Ft({color:10777672,map:t.stone}));v.position.y=-6.1,n.add(v);const y=hr(1337),S=[],A=[],T=[],x=[{a0:-Math.PI*.15,a1:Math.PI*.35,col:10348156},{a0:Math.PI*.85,a1:Math.PI*1.35,col:7788272},{a0:-Math.PI*.85,a1:-Math.PI*.25,col:15780188}];for(const ie of x)for(let oe=0;oe<16;oe++){const ae=ie.a0+y()*(ie.a1-ie.a0),Z=15+y()*24,Ce=2.2+y()*2.4;S.push(O(Ce,.09,Ce,ie.col,Math.cos(ae)*Z,.03,Math.sin(ae)*Z,0,y()*3,0,!1))}for(let ie=0;ie<40;ie++){const oe=ie/40*Math.PI*2;S.push(O(1.5,.12,1,ie%2?14604232:13682612,Math.cos(oe)*9.6,.04,Math.sin(oe)*9.6,0,-oe,0,!1))}const E=[-2.6,-1.9,-1.1,-.35,.55,1.95,2.75];for(const ie of E){const oe=Math.cos(ie)*(Ut-2.5),ae=Math.sin(ie)*(Ut-2.5),Z=ie<-.5&&ie>-2.4?14267221:ie>2.2||ie<-2.4?7251652:6079552,Ce=ie<-.5&&ie>-2.4?15256434:ie>2.2||ie<-2.4?9161702:7527250;S.push(O(7.5,1.6,6.2,9659452,oe,.8,ae,0,-ie,0)),T.push(O(7.7,.45,6.4,Z,oe,1.75,ae,0,-ie,0)),S.push(O(4.6,1.5,4,8607282,oe+Math.cos(ie)*.8,2.5,ae+Math.sin(ie)*.8,0,-ie+.2,0)),T.push(O(4.8,.4,4.2,Ce,oe+Math.cos(ie)*.8,3.35,ae+Math.sin(ie)*.8,0,-ie+.2,0))}for(let ie=0;ie<24;ie++){const oe=y()*Math.PI*2,ae=Ut-2+y()*6,Z=.6+y()*1.4;S.push(O(Z*1.4,Z,Z*1.1,y()>.5?10134445:11779270,Math.cos(oe)*ae,Z/2-.45,Math.sin(oe)*ae,0,y()*3,0))}const U=Math.PI*.68,C=Math.cos(U),I=Math.sin(U);for(let ie=0;ie<9;ie++){const oe=Ut+1.5+ie*1.45;if(A.push(O(1.15,.22,4.2,ie%2?11761216:10314804,C*oe,-.35,I*oe,0,-U,0)),ie%3===0){const ae=-I*1.8,Z=C*1.8;A.push(O(.35,2.2,.35,7029798,C*oe+ae,-.9,I*oe+Z)),A.push(O(.35,2.2,.35,7029798,C*oe-ae,-.9,I*oe-Z))}}const k=Ut+9.5;A.push(O(1.1,1.1,1.1,13668946,C*k+I*.9,.3,I*k-C*.9,0,.4,0)),A.push(O(.85,.85,.85,14722399,C*(k+1.2)+I*.6,.18,I*(k+1.2)-C*.6,0,-.2,0));const G=-10.5,D=-6.8;S.push(O(4.2,.5,2.8,8814968,G,.25,D,0,.5,0)),A.push(O(3.8,.25,2.4,12878920,G,.6,D,0,.5,0));for(let ie=0;ie<3;ie++)A.push(O(.45,.45,2.1,10118200,G-2.3,.25+(ie===2?.42:0),D+1.6+(ie===2?.25:ie*.5),0,.5,0));for(const[ie,oe]of[[-1.5,-.9],[1.5,-.9],[-1.5,.9],[1.5,.9]])A.push(O(.24,2.4,.24,7029798,G+ie*Math.cos(.5)-oe*Math.sin(.5),1.7,D+ie*Math.sin(.5)+oe*Math.cos(.5)));A.push(O(4.4,.25,3,13780538,G,3,D,0,.5,0));for(let ie=0;ie<95;ie++){const oe=y()*Math.PI*2,ae=10.5+y()*(Ut-14),Z=Math.cos(oe)*ae,Ce=Math.sin(oe)*ae,ye=[16777215,16769610,16744368,9426687,16757575][Math.floor(y()*5)];T.push(O(.08,.4,.08,4168239,Z,.2,Ce)),T.push(O(.28,.2,.28,ye,Z,.46,Ce,0,y()*3,0,!1))}for(let ie=0;ie<30;ie++){const oe=y()*Math.PI*2,ae=9+y()*(Ut-10);T.push(O(.5,.35,.5,5814330,Math.cos(oe)*ae,.17,Math.sin(oe)*ae,0,y()*3,0))}const W=[];for(let ie=0;ie<8;ie++){const oe=2.45+y()*1.1,ae=34+y()*8,Z=1.6+y()*2.2;W.push(Fi(.55+y()*.3,Z,4,ie%2?7336191:10074367,Math.cos(oe)*ae,Z/2,Math.sin(oe)*ae,y()))}const Y=(ie,oe)=>{const ae=new fe(Ke(ie),oe);return ae.receiveShadow=!0,n.add(ae),ae};Y(S,i.stone),Y(A,i.planks),Y(T,i.leaf),Y(W,i.crystal);const B=new fe(_i(.62,.08,12,14213866,4473924),i.steel);B.position.set(G,1.05,D),B.rotation.y=.5,n.add(B),s.saws.push(B);const re=new fe(_i(.82,.12,12,16767050,9067008),i.crystal);re.position.set(G+.9,1.15,D-.5),re.rotation.y=.5,re.visible=!1,n.add(re),s.saws.push(re),s.machines.sawmill={root:re,minFloor:5};const q=new xt;q.position.set(10.6,0,6.2),q.visible=!1,n.add(q),q.add(new fe(Ke([O(2.6,.6,2.6,8159882,0,.3,0),Bt(.45,.7,6.2,10,15922424,0,3.6,0),O(1.1,1.1,1.5,16764730,0,6.9,0)]),i.steel));const te=new fe(Ke([Bt(.32,.32,.3,10,4473924,0,0,0,Math.PI/2),O(.32,3.6,.08,16768875,0,1.8,0),O(.32,3.6,.08,16768875,-1.55,-.9,0,0,0,2.094),O(.32,3.6,.08,16768875,1.55,-.9,0,0,0,-2.094)]),i.steel);te.position.set(0,6.9,.9),q.add(te),s.machines.windbank={root:q,spin:te,minFloor:10};const ne=new xt;ne.position.set(-10.4,0,6.8),ne.visible=!1,n.add(ne),ne.add(new fe(Ke([O(2.4,.6,2.4,6056824,0,.3,0),Bt(.38,.72,5.5,8,14190652,0,3.3,0),Bt(.95,.95,.28,16,3662591,0,4.4,0),Bt(.75,.75,.28,16,3662591,0,5.4,0),Fi(.5,1.2,6,9434879,0,6.6,0)]),i.crystal));const Ae=new fe(new Ds(1.4,.1,8,24),new At({color:6289151}));Ae.position.set(0,5.2,0),Ae.rotation.x=Math.PI/2,ne.add(Ae),s.machines.magnet={root:ne,ring:Ae,minFloor:18};const Be=new xt;Be.position.set(0,0,-11.4),Be.visible=!1,n.add(Be),Be.add(new fe(Ke([O(2.8,.5,2.8,6056824,0,.25,0),Bt(.45,.65,3.8,8,10334402,0,2.3,0)]),i.steel));const K=new fe(Ke([O(4.6,.14,2.2,2911231,0,0,0),O(4.8,.1,.16,16767050,0,0,1.1),O(4.8,.1,.16,16767050,0,0,-1.1)]),i.orbital);K.position.set(0,4.4,0),K.rotation.x=.4,Be.add(K),s.machines.solar={root:Be,spinY:K,minFloor:30};const he=new xt;he.position.set(11.5,23.5,0),n.add(he),he.add(new fe(Ke([O(6.5,.6,4.2,10334402,0,0,0),O(6.7,.2,4.4,16761370,0,.35,0),O(.4,2.4,.4,6056824,2.8,1.4,-1.7),O(.7,.7,.7,3662591,2.8,2.8,-1.7)]),i.steel)),s.landmarks.dock={root:he,floor:15};const Ee=new xt;Ee.position.set(0,53.5,0),n.add(Ee);const Fe=new fe(new Ds(9.5,.55,10,36),i.crystal);Fe.rotation.x=Math.PI/2,Ee.add(Fe),s.landmarks.ring={root:Ee,floor:35,spinY:Ee};const de=new xt;de.position.set(0,91,0),n.add(de);const Ve=new fe(_i(10.5,.8,18,16768875,7175423),i.crystal);Ve.rotation.x=Math.PI/2,de.add(Ve),s.landmarks.gate={root:de,floor:60,spinY:de};const dt=new xt;dt.position.set(0,152,0),n.add(dt),dt.add(new fe(new Ds(11.5,.85,10,40),i.orbital)),dt.children[0].rotation.x=Math.PI/2;const ke=new fe(Ke([O(32,.25,3.6,3651839,0,0,0),O(3.6,.25,32,3651839,0,0,0)]),i.glass);dt.add(ke),s.landmarks.station={root:dt,floor:100,spinY:dt};const ct=[{id:"meadow",angle:.1,dist:14.5,col:9429098},{id:"crystal",angle:2.95,dist:14.5,col:7336191},{id:"golden",angle:-1.55,dist:14.5,col:16767050}],Je=Ke([O(.75,3.6,.75,10134187,-2,1.8,0),O(.75,3.6,.75,10134187,2,1.8,0),O(5.1,.7,.9,8160398,0,3.7,0),O(.95,.42,.95,6515572,-2,.21,0),O(.95,.42,.95,6515572,2,.21,0)]),se=Ke([O(3.4,.22,.22,16761370,0,1.1,0),O(3.4,.22,.22,16761370,0,2.2,0),O(.18,2.6,.18,3355443,-1,1.4,0),O(.18,2.6,.18,3355443,0,1.4,0),O(.18,2.6,.18,3355443,1,1.4,0)]);for(const ie of ct){const oe=new xt;oe.position.set(Math.cos(ie.angle)*ie.dist,0,Math.sin(ie.angle)*ie.dist),oe.rotation.y=-ie.angle+Math.PI/2;const ae=new fe(Je,i.stone);ae.castShadow=!0,oe.add(ae);const Z=new fe(se,i.steel);oe.add(Z);const Ce=new At({color:16730682}),ye=new fe(new zt(.65,.45,.95),Ce);ye.position.set(0,4.2,0),oe.add(ye),n.add(oe),s.gates[ie.id]={bar:Z,lampMat:Ce,col:ie.col,open:0,targetOpen:0}}const Re=[[-36,-18],[34,-24],[-30,28],[38,20]],He=Ke([O(.5,.5,.6,4473924),O(.35,4.4,.08,16645629,0,2.4,0),O(.35,4.4,.08,16645629,0,-2.4,0),O(4.4,.35,.08,16645629,2.4,0,0),O(4.4,.35,.08,16645629,-2.4,0,0),O(.9,3.4,.05,16734794,.55,2.6,.03),O(.9,3.4,.05,16734794,-.55,-2.6,.03),O(3.4,.9,.05,16734794,2.6,-.55,.03),O(3.4,.9,.05,16734794,-2.6,.55,.03)]),ht=Ke([Bt(1.2,1.9,7,8,16052198,0,3.5,0),Fi(1.7,1.8,8,13780538,0,7.9,0),O(.9,1.5,.2,8014374,0,.75,1.75),O(.7,.7,.2,9425919,0,4.5,1.32)]);for(const[ie,oe]of Re){const ae=new xt,Z=new fe(ht,i.stone);Z.castShadow=!0,ae.add(Z);const Ce=new fe(He,i.planks);Ce.position.set(0,6.6,1.55),Ce.castShadow=!0,ae.add(Ce),ae.position.set(ie,0,oe),ae.lookAt(0,0,0),n.add(ae),s.windmills.push(Ce)}const tt=_i(1.8,.5,10,13937226,7033632);for(const[ie,oe,ae]of[[-18,-38,.4],[20,38,-.3],[-42,4,1.4]]){const Z=new fe(tt,i.steel);Z.position.set(ie,1,oe),Z.rotation.y=ae,Z.castShadow=!0,n.add(Z),s.gears.push(Z)}const It=Ke([O(5,2,3.4,16777215),O(3.4,2.6,3,16777215,1.6,.8,.2),O(3,1.8,2.6,16777215,-2.2,.4,-.3),O(2.6,1.6,2.2,15857407,3.4,-.2,.5)]),pt=new Ft({vertexColors:!0,emissive:16777215,emissiveIntensity:.35,transparent:!0,opacity:.94}),Pt=hr(99);for(let ie=0;ie<40;ie++){const oe=new fe(It,pt),ae=ie<18?[38,76,122][ie%3]+(Pt()-.5)*6:20+Pt()*165,Z=Pt()*Math.PI*2,Ce=(ie<18?16:26)+Pt()*110;oe.position.set(Math.cos(Z)*Ce,ae,Math.sin(Z)*Ce);const ye=1+Pt()*2.2;oe.scale.set(ye,ye*.78,ye),oe.rotation.y=Pt()*Math.PI,oe.userData.speed=.55+Pt()*1.3,n.add(oe),s.clouds.push(oe)}const en=Ke([O(2.6,2,6.2,16248800,0,1.4,0),O(2.8,.35,6.3,13780538,0,1.4,0),O(.9,.7,2.4,9067051,0,-.4,0),O(.15,1,.15,4473924,0,.2,.7),O(.15,1,.15,4473924,0,.2,-.7),O(2.4,.16,1.2,14264634,0,1.4,-2.6),O(.16,2.2,1.2,14264634,0,1.4,-2.6)]),Vt=new fe(en,i.planks);Vt.position.set(17,26,0),Vt.visible=!0,n.add(Vt),s.airships.push({m:Vt,r:19,y:26,sp:.24,minFloor:1});let F=0;return s.syncBiomes=ie=>{for(const oe of cu){const ae=s.gates[oe.id];if(!ae)continue;const Z=ie>=oe.unlock;ae.targetOpen=Z?1:0,ae.lampMat.color.setHex(Z?ae.col:16730682)}for(const oe in s.machines){const ae=s.machines[oe];ae.root.visible=ie>=ae.minFloor}},s.update=(ie,oe,ae)=>{F+=ie,l.uniforms.uTime.value=F;const Z=Os.clamp((oe-58)/170,0,1);l.uniforms.uAlt.value=Z,n.fog.color.copy(H_).lerp(V_,Z),n.fog.near=75+oe*.6,n.fog.far=290+oe*2.2,r.intensity=1.42-Z*.3,t.water.offset.x=F*.025%1,t.water.offset.y=F*.014%1;for(const Ce of s.windmills)Ce.rotation.z+=ie*1.4;for(const Ce of s.gears)Ce.rotation.z+=ie*.25;for(const Ce of s.saws)Ce.visible&&(Ce.rotation.z+=ie*9.5);s.machines.windbank.root.visible&&(s.machines.windbank.spin.rotation.z-=ie*2.8),s.machines.magnet.root.visible&&(s.machines.magnet.ring.rotation.z+=ie*3,s.machines.magnet.ring.position.y=5.2+Math.sin(F*3)*.35),s.machines.solar.root.visible&&(s.machines.solar.spinY.rotation.y+=ie*.7);for(const Ce in s.landmarks){const ye=s.landmarks[Ce];ye.spinY&&(ye.spinY.rotation.y+=ie*(Ce==="station"?.18:.32))}for(const Ce in s.gates){const ye=s.gates[Ce];ye.open+=(ye.targetOpen-ye.open)*Math.min(1,ie*4),ye.bar.position.y=-ye.open*2.8,ye.bar.visible=ye.open<.96}for(const Ce of s.airships){const ye=F*Ce.sp;Ce.m.position.set(Math.cos(ye)*Ce.r,Ce.y+Math.sin(F*1.2)*.7,Math.sin(ye)*Ce.r),Ce.m.rotation.y=-ye}for(const Ce of s.clouds)Ce.position.x+=Ce.userData.speed*ie,Ce.position.x>160&&(Ce.position.x=-160);g.material.opacity=.62+Math.sin(F*1.5)*.15,m.position.y=-1.4+Math.sin(F*.8)*.05,ae&&(a.position.set(ae.x+28,ae.y+46,ae.z+18),a.target.position.copy(ae))},s}const Go=3,Ho={},X_=new At({color:16777215}),gu=new Wn(1.7,2.35,28);gu.rotateX(-Math.PI/2);const nd=new At({color:16767050,transparent:!0,opacity:.82,depthWrite:!1,side:Gt}),q_=new At({color:11955711,transparent:!0,opacity:.88,depthWrite:!1,side:Gt}),$_=new ti(.45,.85,36,12,1,!0),id=new At({color:16768875,transparent:!0,opacity:.22,depthWrite:!1,side:Gt}),Y_=new At({color:12750079,transparent:!0,opacity:.26,depthWrite:!1,side:Gt});function K_(n,e){const t=new Ye(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new An(s,3)),n}function Z_(n){const e=Dn[n],t=[O(1,1,1,e.trunk)];return n==="birch"?t.push(O(1.02,.08,.4,e.trunkDark,0,.2,.1),O(.5,.06,1.02,e.trunkDark,.1,-.25,0)):t.push(O(.15,1,1.02,e.trunkDark,.3,0,0),O(1.02,1,.12,e.trunkDark,0,0,-.25)),Ke(t)}function J_(n){const e=Dn[n];return Ke([O(1.05,.36,1.05,e.trunk,0,.18,0),O(.84,.04,.84,e.core,0,.37,0,0,0,0,!1),O(.42,.05,.42,e.trunkDark,0,.375,0,0,0,0,!1)])}function Q_(n){const e=Dn[n];return O(.72,.96,.72,e.core,0,0,0,0,0,0,!1)}function j_(n){const t=Dn[n].leaf,i=hr(n.length*977),s=[],r=()=>t[Math.floor(i()*t.length)];if(n==="oak")s.push(O(3,2.4,3,t[0],0,1.2,0)),s.push(O(1.8,1.6,1.8,r(),1.4,.9,.6),O(1.8,1.6,1.8,r(),-1.3,1.1,-.7)),s.push(O(1.6,1.4,1.6,r(),.4,2.6,-.3),O(1.4,1.2,1.4,r(),-.6,.4,1.3));else if(n==="birch")s.push(O(2,1.8,2,t[0],0,.9,0),O(1.6,1.6,1.6,t[1],.2,2.4,.1),O(1.1,1.2,1.1,t[2],-.1,3.6,0)),s.push(O(1,.9,1,r(),1.1,1.3,-.4),O(.9,.8,.9,r(),-1,1.8,.6));else if(n==="cherry"){s.push(O(3.6,1.8,3.4,t[0],0,1,0),O(2.4,1.4,2.4,t[1],.3,2.3,-.2)),s.push(O(1.8,1.3,1.8,r(),-1.7,.7,.9),O(1.8,1.3,1.6,r(),1.8,.8,-.8));for(let a=0;a<10;a++)s.push(O(.35,.35,.35,16777215,(i()-.5)*3.6,.2+i()*2.8,(i()-.5)*3.4,0,i(),0,!1))}else if(n==="crystal"){for(let a=0;a<4;a++)s.push(Fi(2.2-a*.45,1.8,4,t[a%3],0,.8+a*1.25,0,Math.PI/4));for(let a=0;a<6;a++){const o=a*1.05,l=1.2+i()*.4,c=new Ws(.35);c.translate(Math.cos(o)*l,.6+i()*3,Math.sin(o)*l),s.push(K_(c,15334399))}}else{for(let a=0;a<5;a++){const o=3.4-a*.55;s.push(O(o,.9,o,t[a%3],0,.5+a*1,0,0,a*.35,0))}s.push(O(.6,.9,.6,16774064,0,5.4,0))}return Ke(s)}function ev(n){return Ho[n]||(Ho[n]={trunk:Z_(n),stump:J_(n),core:Q_(n),leaf:j_(n)}),Ho[n]}const pi=new L,Vo=new L;class tv{constructor(e,t,i){const s=Hi().mats;this.M=s,this.slot=t,this.index=i,this.group=new xt,this.group.position.set(t.x,0,t.z),this.group.rotation.y=i*1.7%(Math.PI*2),this.pivot=new xt,this.group.add(this.pivot),this.body=new xt,this.pivot.add(this.body),this.segs=[];for(let r=0;r<Go;r++){const a=new fe(void 0,s.bark);a.castShadow=!0,a.receiveShadow=!0,a.userData.tree=this,this.body.add(a),this.segs.push(a)}this.core=new fe(void 0,s.planks),this.body.add(this.core),this.leaves=new fe(void 0,s.leaf),this.leaves.castShadow=!0,this.leaves.userData.tree=this,this.body.add(this.leaves),this.stump=new fe(void 0,s.bark),this.stump.receiveShadow=!0,this.stump.visible=!1,this.group.add(this.stump),this.halo=new fe(gu,nd),this.halo.position.y=.08,this.halo.visible=!1,this.group.add(this.halo),this.beacon=new fe($_,id),this.beacon.position.y=18,this.beacon.visible=!1,this.group.add(this.beacon),e.add(this.group),this.state="gone",this.timer=0,this.squash=0,this.squashV=0,this.shake=0,this.flash=0,this.fallAngle=0,this.fallVel=0,this.fallDir=new L(1,0,0),this.bounced=!1,this.giant=!1,this.monolith=!1,this.group.visible=!1}setType(e,t=!1,i=!1){this.type=e,this.giant=t,this.monolith=i;const s=Dn[e];this.T=s;const r=ev(e),a=i?2:t?1.82:1,o=s.height*.55*a,l=o/Go,c=.75*s.width*a;this.trunkH=o,this.w=c,this.segH=l;const d=i?this.M.crystal:s.glow||t?this.M.barkGlow:this.M.bark,m=s.id==="crystal"||s.id==="golden"||i?this.M.crystal:t?this.M.leafGlow:this.M.leaf;this.trunkMat=d;for(let u=0;u<Go;u++){const g=this.segs[u];g.geometry=r.trunk,g.material=d,g.scale.set(c,l,c),g.position.set(0,l*(u+.5),0)}this.core.geometry=r.core,this.core.scale.set(c*.86,l*.92,c*.86),this.core.position.set(0,l*.5,0),this.core.visible=!1,this.leaves.geometry=r.leaf,this.leaves.material=m,this.leaves.scale.setScalar(a),this.leaves.position.set(0,o-.2*a,0),this.stump.geometry=r.stump,this.stump.scale.set(c,a,c),this.stump.visible=!1;const f=t||i;this.halo.material=i?q_:nd,this.beacon.material=i?Y_:id,this.halo.visible=f,this.beacon.visible=f,this.radius=Math.max(.75,c*.9),this.top=s.height*a}spawn(e,t=1,i=!1,s=!1,r=!1){this.setType(e,s,r),this.maxHp=this.T.hp*t*(r?7:s?5:1),this.hp=this.maxHp,this.state="growing",this.timer=i?.6:0,this.fallAngle=0,this.fallVel=0,this.bounced=!1,this.pivot.quaternion.identity(),this.pivot.visible=!0,this.group.visible=!0,this.body.scale.setScalar(.01),this.segs[0].scale.set(this.w,this.segH,this.w),this.segs[0].position.set(0,this.segH*.5,0)}get alive(){return this.state==="idle"||this.state==="growing"}hit(e,t){if(!this.alive)return!1;this.hp-=e,this.squashV-=5.8,this.shake=1,this.flash=.055;const i=Math.max(0,this.hp/this.maxHp),s=1-i,r=this.w*(.34+.66*i);return this.segs[0].scale.x=r,this.segs[0].scale.z=r,this.core.visible=s>.08,this.core.scale.set(this.w*(.32+.52*i),this.segH*.92,this.w*(.32+.52*i)),pi.set(this.slot.x-t.x,0,this.slot.z-t.z),pi.lengthSq()>.001&&(pi.normalize().applyAxisAngle(Ht.DEFAULT_UP,-this.group.rotation.y),this.segs[0].position.x=pi.x*this.w*.22*s,this.segs[0].position.z=pi.z*this.w*.22*s),this.hp<=0?(this.state="falling",pi.set(this.slot.x-t.x,0,this.slot.z-t.z),pi.lengthSq()<.01&&pi.set(1,0,0),this.fallDir.copy(pi.normalize()),this.fallVel=.7,this.fallAngle=0,this.body.scale.setScalar(1),this.stump.visible=!0,this.halo.visible=!1,this.beacon.visible=!1,!0):!1}logPoints(e){const t=[];for(let i=0;i<e;i++){const s=.6+i/Math.max(1,e-1)*(this.top*.88);t.push(new L(this.slot.x+this.fallDir.x*s,.65,this.slot.z+this.fallDir.z*s))}return t}update(e,t,i=1){if(this.state==="gone"){this.timer-=e*i,this.timer<.6&&(this.stump.visible=!1),this.timer<=0&&t.respawn(this);return}if((this.giant||this.monolith)&&this.alive&&(this.halo.rotation.z+=e*1.4,this.beacon.rotation.y+=e*.8),this.state==="growing"){this.timer+=e;const s=Math.min(1,this.timer/.55),r=s===1?1:1-Math.pow(2,-10*s)*Math.cos(s*10.5);this.body.scale.setScalar(Math.max(.01,r)),s>=1&&(this.state="idle")}if(this.squashV+=(-this.squash*260-this.squashV*14)*e,this.squash+=this.squashV*e,this.state==="idle"){const s=Os.clamp(this.squash*.04,-.25,.25);this.body.scale.set(1-s*.6,1+s,1-s*.6)}if(this.shake>0&&(this.shake=Math.max(0,this.shake-e*3),this.leaves.rotation.z=Math.sin(this.shake*40)*.08*this.shake,this.leaves.rotation.x=Math.cos(this.shake*33)*.06*this.shake),this.flash>0){this.flash-=e;const s=this.flash>0?X_:this.trunkMat;for(const r of this.segs)r.material=s}if(this.state==="falling"){this.fallVel+=(2.4+9.5*Math.sin(this.fallAngle))*e,this.fallAngle+=this.fallVel*e;const s=Math.PI/2*.96;this.fallAngle>=s&&(this.fallAngle=s,this.bounced?(this.state="down",this.timer=.24):(this.bounced=!0,this.fallVel=-this.fallVel*.22,t.impact(this))),Vo.set(this.fallDir.z,0,-this.fallDir.x),Vo.applyAxisAngle(Ht.DEFAULT_UP,-this.group.rotation.y),this.pivot.quaternion.setFromAxisAngle(Vo.normalize(),this.fallAngle)}else this.state==="down"&&(this.timer-=e,this.timer<=0&&(t.broken(this),this.state="gone",this.pivot.visible=!1,this.timer=this.T.respawn))}}function nv(n,e){const t=Math.atan2(e,n);return t>.45&&t<2.2?"oak":t>=-.45&&t<=.45?"meadow":t>=2.2||t<=-2.35?"crystal":"golden"}function iv(){const n=hr(4242),e=[{x:2.8,z:16.4,starter:!0,biome:"oak"},{x:-3.4,z:16.8,biome:"oak"},{x:-6.8,z:12.6,biome:"oak"}],t=[[-36,-18],[34,-24],[-30,28],[38,20],[-18,-38],[20,38],[-42,4],[-10.5,-6.8],[10.6,6.2],[-10.4,6.8],[0,-11.4],[14.4,1.4],[-14.2,2.7],[.3,-14.5]];let i=0;for(;e.length<36&&i<5e3;){i++;const s=n()*Math.PI*2,r=13+Math.sqrt(n())*(Ut-17.5),a=Math.cos(s)*r,o=Math.sin(s)*r;Math.abs(r-9.6)<2||e.some(l=>(l.x-a)**2+(l.z-o)**2<4.9**2)||t.some(([l,c])=>(l-a)**2+(c-o)**2<5**2)||e.push({x:a,z:o,biome:nv(a,o)})}return e}const Di=.6,hn=1.5,Hl=n=>Math.max(4.2,8-(n-1)*.038),Vl=n=>Di+(n-1)*hn,ir=n=>Di+n*hn,xu={wood:{wall:13668946,dark:9067051,trim:7029798,win:16771496,slab:8014374},stone:{wall:12893874,dark:9341311,trim:7828074,win:10475775,slab:8222831},steel:{wall:10334402,dark:6056824,trim:15774761,win:13168383,slab:4608604},glass:{wall:7327999,dark:3114688,trim:16054523,win:14219263,slab:14937073},crystal:{wall:16773312,dark:14724666,trim:16764730,win:11832575,slab:13212206},orbital:{wall:15988479,dark:7175423,trim:3662591,win:2502746,slab:10135241}},Wl={wood:"Timber",stone:"Stone",steel:"Steel",glass:"Glass",crystal:"Golden Crystal",orbital:"Orbital Spire"};function _u(n,e){const t=new Ye(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new An(s,3)),n}function sv(n){const e=is(n),t=xu[e],i=Hl(n),s=hn,r=i/2,a=[],o=s-.22,l=.22+o/2;a.push(O(i+.35,.22,i+.35,t.slab,0,.11,0)),a.push(O(i-.4,o,i-.4,e==="glass"?t.win:t.wall,0,l,0));for(const m of[-1,1])for(const f of[-1,1])a.push(O(.5,o,.5,e==="steel"||e==="crystal"?t.trim:t.dark,m*(r-.2),l,f*(r-.2)));const c=(i-.4)/2+.03,d=i>6?3:2;for(let m=0;m<4;m++){const f=m*Math.PI/2,u=Math.cos(f),g=Math.sin(f),_=(p,h,v,y,S,A,T)=>{const x=u*p+g*v,E=-g*p+u*v;a.push(O(y,S,A,T,x,h,E,0,f,0))};for(let p=0;p<d;p++){const h=(p-(d-1)/2)*(i-1.4)/d;e==="glass"?_(h,l,c,.08,o,.08,t.trim):_(h,l+.05,c,.72,.62,.06,t.win),e==="wood"&&_(h,l-.38,c+.02,.86,.1,.06,t.trim)}if(e==="wood"&&(_(0,.4,c,i-.6,.08,.04,t.dark),_(0,s-.1,c,i-.6,.08,.04,t.dark)),e==="stone")for(let p=0;p<3;p++)_((p-1)*(i-1.5)/2.4+.35,.36+p%2*(o-.3),c+.02,.7,.22,.08,t.dark);e==="steel"&&(_(0,l-.45,c+.02,i-.5,.14,.1,t.trim),_(0,s-.06,c,i-.4,.12,.1,t.dark)),e==="glass"&&_(0,s-.08,c,i-.4,.12,.08,t.trim),e==="crystal"&&(_(0,l-.42,c+.02,i-.5,.12,.08,t.trim),_(0,s-.06,c+.02,i-.5,.12,.08,t.trim)),e==="orbital"&&_(0,l-.4,c+.03,i-.4,.16,.1,t.trim)}if(e==="crystal")for(const m of[-1,1])for(const f of[-1,1]){const u=new Ws(.32);u.scale(1,1.8,1),u.translate(m*(r-.2),s+.1,f*(r-.2)),a.push(_u(u,t.win))}if(n%5===0&&a.push(O(i+1.15,.18,i+1.15,t.dark,0,.1,0)),n%10===0)for(const m of[-1,1])a.push(O(.18,.7,.18,t.trim,m*(r+.3),.5,r+.3),O(.3,.3,.3,16730682,m*(r+.3),.95,r+.3));return Ke(a)}function sd(n="#ffc21a"){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle=n,t.lineWidth=7,t.strokeRect(3,0,58,64),t.lineWidth=5,t.beginPath(),t.moveTo(4,0),t.lineTo(60,64),t.moveTo(60,0),t.lineTo(4,64),t.stroke(),t.strokeStyle="rgba(0,0,0,0.22)",t.lineWidth=3,t.beginPath(),t.moveTo(0,2),t.lineTo(64,2),t.stroke();const i=new Xd(e);return i.wrapS=i.wrapT=xr,i.colorSpace=pn,i}function rv(n){const e=Hi().mats,t={wood:e.planks,stone:e.stone,steel:e.steel,glass:e.glass,crystal:e.crystal,orbital:e.orbital},i={floors:[],gears:[],clocks:[],anims:[],count:0},s=new xt;n.add(s);const r=[Bt(7.4,7.6,Di,32,10660532,0,Di/2,0)];for(let se=0;se<16;se++){const Re=se/16*Math.PI*2;r.push(O(1.4,Di*.9,1.2,9081499,Math.cos(Re)*7.9,Di*.45,Math.sin(Re)*7.9,0,-Re,0))}for(let se=0;se<32;se++){const Re=se/32*Math.PI*2;r.push(O(1.3,.05,.5,se%2?2236962:16761370,Math.cos(Re)*6.8,Di+.02,Math.sin(Re)*6.8,0,-Re+Math.PI/2,0,!1))}const a=new fe(Ke(r),e.stone);a.receiveShadow=!0,a.castShadow=!0,s.add(a);const o=_i(.75,.22,10,14264634,7033632),l=Ke([Bt(.62,.62,.14,16,7033632,0,0,0,Math.PI/2),Bt(.52,.52,.16,16,16775398,0,0,.02,Math.PI/2)]),c=O(.06,.4,.06,2236962,0,.16,.11),d=O(.08,.26,.06,13780538,0,.1,.13);function m(se,Re,He){const ht=new xt;ht.position.set(0,hn*.56,Re),ht.rotation.y=He,ht.add(new fe(l,$n));const tt=new fe(c,$n),It=new fe(d,$n);ht.add(tt,It),se.add(ht),i.clocks.push({min:tt,hr:It})}function f(se){const Re=is(se),He=new fe(sv(se),t[Re]||e.planks);He.castShadow=!0,He.receiveShadow=!0,He.position.y=Vl(se),se>85&&(He.rotation.y=(se-85)*.07),s.add(He);const ht={mesh:He,gears:[]},tt=Hl(se);if(se===1||se%3===0)for(const It of[1,-1]){const pt=new fe(o,e.steel);pt.position.set(It*(tt/2-.12),hn*.55,0),pt.rotation.y=Math.PI/2,pt.userData.dir=It,He.add(pt),ht.gears.push(pt),i.gears.push(pt)}return(se===1||se%5===0)&&(m(He,-(tt/2-.15),Math.PI),se>1&&m(He,tt/2-.15,0)),ht}const u=new xt;s.add(u);const g={},_=new fe(_i(.9,.2,10,16764730,8017152),e.steel);_.position.set(0,1.5,1.85),u.add(_);const p=new fe(new zt(.42,.42,.42),new At({color:16726831}));u.add(p);const h=new fe(new Ds(4.8,.16,8,32),new At({color:13667583}));h.rotation.x=Math.PI/2,h.position.y=2,h.visible=!1,u.add(h);function v(se){if(g[se])return g[se];const Re=xu[se];let He;se==="wood"?He=Ke([O(5.6,.35,5.6,7029798,0,.18,0),O(4.8,.75,4.8,12075058,0,.72,0),O(3.8,.75,3.8,13782076,0,1.46,0),O(2.5,.65,2.5,14704716,0,2.15,0),O(1.1,.5,1.1,16761370,0,2.72,0),O(.85,1.6,.85,9341311,1.7,1.45,-1.5),O(1.05,.25,1.05,6051922,1.7,2.35,-1.5),O(.2,1.1,.2,5592405,0,3.3,0)]):se==="stone"?He=Ke([O(5.2,.4,5.2,Re.slab,0,.2,0),O(4.2,1.1,4.2,Re.wall,0,.95,0),Fi(2.7,2.2,4,4549526,0,2.6,0,Math.PI/4),O(.7,.7,.7,Re.dark,-2.1,.75,-2.1),O(.7,.7,.7,Re.dark,2.1,.75,-2.1),O(.7,.7,.7,Re.dark,-2.1,.75,2.1),O(.7,.7,.7,Re.dark,2.1,.75,2.1),O(.22,1.2,.22,16761370,0,4.1,0)]):se==="steel"?He=Ke([O(4.6,.35,4.6,Re.slab,0,.18,0),O(3.4,1,3.4,Re.wall,0,.85,0),Bt(1.4,1.8,.7,8,Re.trim,0,1.7,0),O(.26,2.6,.26,Re.dark,0,3.1,0),O(2.6,.2,.2,Re.trim,0,3.5,0)]):se==="glass"?He=Ke([O(4.4,.35,4.4,Re.trim,0,.18,0),Bt(1.9,2.3,1.5,8,Re.wall,0,1.1,0),Fi(1.9,2,8,Re.win,0,2.85,0),O(.24,1.4,.24,Re.trim,0,4.3,0)]):se==="crystal"?He=Ke([O(3.6,.4,3.6,Re.dark,0,.2,0),Fi(2.2,3.2,4,Re.trim,0,2,0,Math.PI/4),_u(new Ws(.7).translate(0,4.1,0),Re.win)]):He=Ke([Bt(.9,1.6,.6,8,Re.slab,0,.3,0),Fi(.6,7,8,Re.wall,0,4,0),Bt(2.8,2.8,.18,24,Re.trim,0,2.2,0),Bt(2,2,.2,24,Re.dark,0,2.2,0)]);const ht=new fe(He,t[se]||e.planks);return ht.castShadow=!0,g[se]=ht,u.add(ht),ht}let y=ir(1),S=y;const A=new At({color:16770155,transparent:!0,opacity:0,depthWrite:!1,side:Gt}),T=new fe(new ti(3.2,4.4,24,16,1,!0),A);T.visible=!1,s.add(T);let x=0;const E=new At({color:16777215,transparent:!0,opacity:.18,depthWrite:!1}),U=new Sp(new yp(new zt(1,1,1)),new Vd({color:16777215,transparent:!0,opacity:.9})),C=new fe(new zt(1,1,1),E),I=new Ft({color:16761370,transparent:!0,opacity:.75,emissive:16752640,emissiveIntensity:.4}),k=new fe(new zt(1,1,1),I),G=new xt;G.add(C,U,k),s.add(G);const D=O(.14,1,.14,16761370),W=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([se,Re])=>{const He=new fe(D,e.steel);return He.userData={sx:se,sz:Re},G.add(He),He}),Y=new xt;Y.position.set(9.2,0,-9.2),s.add(Y);let B=sd("#ffc21a");const re=new Ft({map:B,transparent:!0,alphaTest:.4,side:Gt}),q=new fe(new zt(1.2,1,1.2),re);q.castShadow=!0,Y.add(q);const te=new fe(Ke([O(3,.6,3,7040885,0,.3,0),O(2.2,.5,2.2,3816770,0,.85,0)]),e.steel);Y.add(te);const ne=new xt;Y.add(ne);const Ae=15,Be=new As({vertexColors:!0,map:Hi().steel,roughness:.35,metalness:.3}),K=new fe(Ke([O(1.4,1.2,1.4,16761370,0,.6,0),O(1,.9,1.1,10475775,.9,.7,0),O(Ae,.5,.6,16761370,Ae/2,1.45,0),O(Ae,.08,.7,14719488,Ae/2,1.18,0),O(6,.5,.6,16761370,-3,1.45,0),O(1.6,1.4,1.2,7040885,-5.4,.9,0),O(.4,3.2,.4,16761370,0,3,0),O(Ae*.8,.06,.06,3355443,Ae*.4,3,0,0,0,-.17),O(6.2,.06,.06,3355443,-3,3,0,0,0,.42)]),Be);K.castShadow=!0,ne.add(K);const he=new xt;ne.add(he),he.position.set(12,1.15,0),he.add(new fe(Ke([O(.9,.3,.9,4473924)]),e.steel));const Ee=new fe(new zt(.06,1,.06),new At({color:2236962}));he.add(Ee);const Fe=new fe(Ke([O(.8,.5,.6,16734778,0,0,0),O(.18,.6,.18,4473924,0,-.5,0),O(.5,.15,.18,4473924,.16,-.8,0)]),e.steel);he.add(Fe);let de=ir(1)+9;const Ve=new fe(new zt(.25,1,.25),new Ft({color:6056824}));Ve.position.set(-.7,0,4.75),s.add(Ve);const dt=Ve.clone();dt.position.x=.7,s.add(dt);const ke=new fe(Ke([O(1.6,.18,1.2,6056824,0,.09,0),O(1.6,.18,1.2,6056824,0,1.6,0),O(.1,1.5,.1,15774761,-.75,.85,.55),O(.1,1.5,.1,15774761,.75,.85,.55),O(.1,1.5,.1,15774761,-.75,.85,-.55),O(.1,1.5,.1,15774761,.75,.85,-.55),O(1.5,1.4,.04,12577535,0,.85,.58)]),e.glass);ke.position.set(0,Di,5.1),s.add(ke),i.elevator=ke,i.hookPos=new L,i.root=s,i.setSkin=se=>{const Re="#"+se.crane.toString(16).padStart(6,"0"),He=sd(Re);B&&B.dispose(),B=He,re.map=B,re.needsUpdate=!0,Be.color.setHex(se.id==="classic"?16777215:se.crane)},i.setAscended=se=>{h.visible=!!se},i.setFloors=se=>{for(const Re of i.floors)s.remove(Re.mesh),Re.mesh.geometry.dispose();i.floors=[],i.gears.length=0,i.clocks.length=0,i.anims.length=0;for(let Re=1;Re<=se;Re++)i.floors.push(f(Re));i.count=se,y=S=ir(se),de=y+9,ct()};function ct(){const se=is(i.count);for(const Re in g)g[Re].visible=!1;v(se).visible=!0,_.visible=se==="wood"||se==="stone",p.position.y=se==="orbital"?7.8:se==="crystal"?5:se==="glass"?5.1:se==="steel"?4.6:se==="stone"?4.8:4}i.addFloor=()=>{i.count++;const se=f(i.count);return i.floors.push(se),i.anims.push({m:se.mesh,t:0,y:Vl(i.count)}),S=ir(i.count),ct(),x=.65,T.position.y=S+9,T.visible=!0,se},i.topY=()=>ir(i.count);let Je=0;return i.update=(se,Re,He)=>{Je+=se;for(let ae=i.anims.length-1;ae>=0;ae--){const Z=i.anims[ae];Z.t+=se;const Ce=Math.min(1,Z.t/.42),ye=(1-Ce)*(1-Ce)*3;Z.m.position.y=Z.y+ye;const We=Ce<1?1+Math.sin(Ce*Math.PI*2)*.12*(1-Ce):1;Z.m.scale.set(1+(We-1)*-.5,We,1+(We-1)*-.5),Ce>=1&&(Z.m.scale.set(1,1,1),Z.m.position.y=Z.y,i.anims.splice(ae,1))}for(const ae of i.gears)ae.rotation.x+=se*1.6*ae.userData.dir;for(const ae of i.clocks)ae.min.rotation.z=-Je*1.4,ae.hr.rotation.z=-Je*.22;if(_.rotation.z+=se*1.4,h.visible&&(h.rotation.z+=se*1.2),x>0){x-=se;const ae=Math.max(0,x/.65);A.opacity=ae*.42,T.scale.set(1+(1-ae)*.5,1,1+(1-ae)*.5),x<=0&&(T.visible=!1)}y+=(S-y)*Math.min(1,se*8),u.rotation.y+=se*(i.count>85?.6:0),p.material.color.setHex(Math.sin(Je*4)>0?16726831:6690064);const ht=i.count+1,tt=Hl(ht),It=He||Re>.01;G.visible=It,G.position.y=y,C.scale.set(tt,hn,tt),C.position.y=hn/2,U.scale.copy(C.scale),U.position.copy(C.position);const pt=Math.max(.001,Math.min(1,Re));k.scale.set(tt-.5,hn*pt,tt-.5),k.position.y=hn*pt/2,I.emissiveIntensity=He?.6+Math.sin(Je*18)*.3:.35;for(const ae of W)ae.position.set(ae.userData.sx*(tt/2+.32),hn*.56,ae.userData.sz*(tt/2+.32)),ae.scale.y=hn*1.12;U.material.opacity=.5+Math.sin(Je*5)*.3;const Pt=He?hn*pt:It?hn*pt*.25:0;u.position.y=y+Pt;const en=y+hn+9;de+=(en-de)*Math.min(1,se*3),q.scale.y=de,q.position.y=de/2,B.repeat.set(1,de/1.2),ne.position.y=de;const Vt=He?Math.sin(Je*3)*.12:Math.sin(Je*.5)*.05;ne.rotation.y=-Math.PI*.75+Vt;const F=Math.hypot(9.2,9.2);he.position.x=F+Math.sin(Je*.9)*.4;const ie=Math.max(2,1.15+de-(y+Pt+5.6))+(He?Math.sin(Je*6)*.35:Math.sin(Je*1.3)*.15);Ee.scale.y=ie,Ee.position.y=-ie/2,Fe.position.y=-ie-.25,Fe.getWorldPosition(i.hookPos);const oe=y+Pt;Ve.scale.y=oe,Ve.position.y=oe/2,dt.scale.y=oe,dt.position.y=oe/2},i}const Ua=new vt,Na=new as,vu=new In,Fa=new L,sr=new L,Wo=new L,Oi=new Ye;class io{constructor(e,t,i,s,r={}){var a;this.max=s,this.mesh=new Hd(t,i,s),this.mesh.instanceMatrix.setUsage(Lh),this.mesh.instanceColor=new Pa(new Float32Array(s*3),3),this.mesh.frustumCulled=!1,this.mesh.castShadow=!!r.shadow,this.mesh.count=0,e.add(this.mesh),this.p=[];for(let o=0;o<s;o++)this.p.push({alive:!1,pos:new L,vel:new L,rot:new L,spin:new L,life:0,max:1,size:1,grav:0,drag:0,floor:0,shrink:!0});this.cursor=0,this.gravity=(a=r.gravity)!=null?a:-22}spawn(e,t,i,s=1,r=1,a={}){var l,c,d,m;let o=null;for(let f=0;f<this.max;f++){const u=(this.cursor+f)%this.max;if(!this.p[u].alive){o=this.p[u],this.cursor=u+1;break}}return o||(o=this.p[this.cursor%this.max],this.cursor++),o.alive=!0,o.pos.copy(e),o.vel.copy(t),o.life=r,o.max=r,o.size=s,o.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),o.spin.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14),o.grav=(l=a.grav)!=null?l:this.gravity,o.drag=(c=a.drag)!=null?c:.6,o.floor=(d=a.floor)!=null?d:.05,o.shrink=(m=a.shrink)!=null?m:!0,o.color=i,o}update(e){let t=0;for(const i of this.p){if(!i.alive)continue;if(i.life-=e,i.life<=0){i.alive=!1;continue}i.vel.y+=i.grav*e,i.vel.multiplyScalar(Math.max(0,1-i.drag*e)),i.pos.addScaledVector(i.vel,e),i.pos.y<i.floor&&i.floor>-50&&(i.pos.y=i.floor,i.vel.y*=-.35,i.vel.x*=.6,i.vel.z*=.6,i.spin.multiplyScalar(.5)),i.rot.addScaledVector(i.spin,e);const s=i.shrink?Math.min(1,i.life/(i.max*.35)):1;Na.setFromEuler(vu.set(i.rot.x,i.rot.y,i.rot.z)),Fa.setScalar(i.size*s),Ua.compose(i.pos,Na,Fa),this.mesh.setMatrixAt(t,Ua),Oi.set(i.color),this.mesh.instanceColor.setXYZ(t,Oi.r,Oi.g,Oi.b),t++}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}}class av{constructor(e,t=160){const i=new zt(.42,.42,1.25),s=new Ft({color:16777215,map:Hi().planks});this.mesh=new Hd(i,s,t),this.mesh.instanceColor=new Pa(new Float32Array(t*3),3),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.count=0,e.add(this.mesh),this.max=t,this.list=[]}get full(){return this.list.length>=this.max}launch(e,t,i,s=0){return this.full?!1:(this.list.push({a:e.clone(),t:-s,dur:1,set:!1,color:t,payload:i,spin:Math.random()*6,hop:new L((Math.random()-.5)*3,3+Math.random()*2,(Math.random()-.5)*3)}),!0)}update(e,t,i){let s=0;for(let r=this.list.length-1;r>=0;r--){const a=this.list[r];if(a.t+=e,a.t<0)Wo.copy(a.a);else{if(!a.set){const m=a.a.distanceTo(t);a.dur=.72+Math.sqrt(m)*.11,a.set=!0}const l=Math.min(1,a.t/a.dur),c=l*l*(3-2*l);sr.copy(a.a).add(a.hop),sr.y+=Math.max(4,(t.y-a.a.y)*.35);const d=1-c;if(Wo.set(d*d*a.a.x+2*d*c*sr.x+c*c*t.x,d*d*a.a.y+2*d*c*sr.y+c*c*t.y,d*d*a.a.z+2*d*c*sr.z+c*c*t.z),l>=1){i(a.payload,t),this.list.splice(r,1);continue}}a.spin+=e*9;const o=a.t<0?1:1-Math.max(0,a.t/a.dur-.85)*4;Na.setFromEuler(vu.set(a.spin,a.spin*.7,0)),Fa.setScalar(Math.max(.1,o)),Ua.compose(Wo,Na,Fa),this.mesh.setMatrixAt(s,Ua),Oi.set(a.color),this.mesh.instanceColor.setXYZ(s,Oi.r,Oi.g,Oi.b),s++}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}}const or=new At({color:6289151}),rd=new At({color:16767050}),Xo=new L,Ji=new L,qo=new L,ad=new L;function ov(n){const e=new xt,t=new fe(Ke([O(.18,1.7,.18,9067051,0,.1,0),O(.26,.2,.26,4473924,0,-.55,0),O(.26,.2,.26,4473924,0,.5,0),O(.95,.62,.16,12108748,.42,.72,0),O(.16,.78,.18,15660280,.94,.72,0),O(.3,.4,.22,6056824,-.15,.72,0)]),n);t.castShadow=!0,e.add(t);const i=new fe(_i(.28,.12,8,14264634,7033632),$n);return i.position.set(0,-.15,.12),e.add(i),e.userData.gear=i,e}function lv(n){const e=new xt,t=new fe(Ke([O(.7,.55,.42,16742938,0,0,0),O(.5,.2,.44,3355443,0,.32,0),O(.15,.4,.3,3355443,-.3,.42,0),O(1.45,.24,.07,13226714,1.05,-.05,0)]),n);t.castShadow=!0,e.add(t);const i=new fe(Ke(Array.from({length:12},(s,r)=>O(.1,.07,.1,2236962,.4+r*.12,r%2?.16:-.26,0))),$n);return e.add(i),e.userData.chain=i,e.rotation.z=-.15,e}function cv(n){const e=new xt,t=new fe(Ke([O(.8,.42,.42,15988479,0,0,0),O(.82,.12,.44,7175423,0,.12,0),Bt(.16,.22,.4,8,3662591,.55,0,0,0,0,Math.PI/2),O(.3,.3,.5,6056824,-.42,0,0)]),n);t.castShadow=!0,e.add(t);const i=new fe(new zt(1.4,.12,.12),or);return i.position.set(1.4,0,0),e.add(i),e.userData.blade=i,e}function fv(n){const e={pos:new L(1.2,0,16),vel:new L,facing:0,swingT:1,swingDur:.4,tier:null,frenzy:!1,overdrive:!1},t=new xt;n.add(t);const i=new xt;t.add(i);const s=new As({vertexColors:!0,map:Hi().steel,roughness:.35,metalness:.32}),r=new fe(Ke([Bt(.3,.38,.3,10,6056824,0,0,0),O(.12,.5,.12,4473924,0,-.35,0)]),$n);r.position.y=1.45,i.add(r);const a=new fe(Ke([O(1.9,.05,.2,3355443),O(.2,.05,1.9,3355443),Bt(.12,.12,.12,8,16734778)]),$n);a.position.y=1.65,i.add(a);const o=new xt;o.position.y=.95,i.add(o);const l={axe:ov(s),chainsaw:lv(s),plasma:cv(s)};for(const T in l)l[T].visible=!1,o.add(l[T]);const c=new Wn(.95,1.85,16,1,-.9,1.8),d=new At({color:16777215,transparent:!0,opacity:0,depthWrite:!1,side:Gt}),m=new fe(c,d);m.position.set(.3,.95,0),m.rotation.x=Math.PI/2,i.add(m);let f=0;const u=new At({color:16767050,transparent:!0,opacity:0,depthWrite:!1,side:Gt}),g=new fe(new Wn(1.4,2.7,28),u);g.rotation.x=-Math.PI/2,g.position.y=.85,t.add(g);const _=new fe(new Ka(.9,18),new At({color:1716244,transparent:!0,opacity:.26,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=.03,t.add(_);const p=new fe(new Wn(.75,.95,24),new At({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.06,t.add(p);const h=new fe(new Wn(.97,1,56),new At({color:16777215,transparent:!0,opacity:.22,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.05,t.add(h);const v=new fe(new zt(1,.08,.08),or);v.visible=!1,n.add(v);const y=new fe(new Wn(.4,.6,20),new At({color:16767050,transparent:!0,opacity:.9,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=.07,y.visible=!1,n.add(y),e.root=t,e.marker=y,e.setTier=T=>{if(e.tier!==T){e.tier=T;for(const x in l)l[x].visible=x===T;e.popT=.5}},e.setSkin=T=>{s.color.setHex(T.id==="classic"?16777215:T.blade),or.color.setHex(T.beam),d.color.setHex(T.id==="classic"?16774084:T.accent)},e.setReach=T=>h.scale.setScalar(T),e.startSwing=T=>{e.swingT=0,e.swingDur=T,f=.16},e.flashSlash=()=>{f=.14};let S=0,A=0;return e.update=(T,x,E)=>{S+=T,t.position.copy(e.pos);let U=e.facing;x?U=Math.atan2(x.x-e.pos.x,x.z-e.pos.z)-Math.PI/2:e.vel.lengthSq()>.5&&(U=Math.atan2(e.vel.x,e.vel.z)-Math.PI/2);let C=U-e.facing;C=Math.atan2(Math.sin(C),Math.cos(C)),e.facing+=C*Math.min(1,T*12),e.overdrive?(A+=T*22,i.rotation.y=e.facing+A,u.opacity=.55+Math.sin(S*24)*.2,g.rotation.z-=T*14,g.scale.setScalar(.95+Math.sin(S*16)*.12)):(i.rotation.y=e.facing,u.opacity=Math.max(0,u.opacity-T*4)),i.position.y=.25+Math.sin(S*3)*.12,i.rotation.z=Os.clamp(-e.vel.length()*.02,-.25,.25),a.rotation.y+=T*(e.overdrive?60:E?40:26);const I=l[e.tier];e.swingT<1&&(e.swingT=Math.min(1,e.swingT+T/e.swingDur));const k=e.swingT;if(e.tier==="axe"){let G;k<.55?G=-1.3*(k/.55):k<.7?G=-1.3+2.5*((k-.55)/.15):G=1.2*(1-(k-.7)/.3),o.rotation.set(0,0,e.overdrive?-1.1:-G*.9),o.position.x=.2+Math.max(0,G)*.3,I.userData.gear&&(I.userData.gear.rotation.z+=T*(e.overdrive?24:8))}else e.tier==="chainsaw"?(o.rotation.set(0,0,E||e.overdrive?-.35+Math.sin(S*60)*.03:Math.sin(S*2)*.1),o.position.x=E||e.overdrive?.6+Math.sin(S*70)*.03:.2,I.userData.chain.position.x=S*6%.24):e.tier==="plasma"&&(o.rotation.set(0,0,E||e.overdrive?-.25:Math.sin(S*2)*.1),o.position.x=E||e.overdrive?.5:.2,I.userData.blade.scale.set(1,1+Math.sin(S*50)*.3,1+Math.sin(S*43)*.3),I.userData.blade.material=e.frenzy||e.overdrive?rd:or);if(f>0?(f-=T,d.opacity=Math.max(0,f/.16)*.75,m.rotation.z=(1-f/.16)*1.4-.7,m.scale.setScalar(.9+(1-f/.16)*.45)):d.opacity=0,e.popT>0){e.popT-=T;const G=1+Math.sin((.5-e.popT)*12)*e.popT;o.scale.setScalar(G)}else o.scale.setScalar(1);if(e.tier==="plasma"&&E&&x&&!e.overdrive){v.visible=!0,I.userData.blade.getWorldPosition(Xo),Ji.set(x.x,1,x.z);const G=Xo.distanceTo(Ji);v.position.copy(Xo).lerp(Ji,.5),v.lookAt(Ji),v.rotateY(Math.PI/2),v.scale.set(G,1+Math.sin(S*60)*.4,1+Math.sin(S*60)*.4),v.material=e.frenzy?rd:or}else v.visible=!1;p.material.opacity=.4+Math.sin(S*4)*.15,y.visible&&(y.rotation.z+=T*3,y.scale.setScalar(1+Math.sin(S*8)*.1))},e}const dv=()=>Ke([O(.7,.25,.7,16761370),O(.4,.2,.4,3355443,0,-.2,0),O(1.4,.08,.12,6056824,0,.05,0,0,Math.PI/4,0),O(1.4,.08,.12,6056824,0,.05,0,0,-Math.PI/4,0),O(.14,.14,.14,3662591,0,0,.36)]);function uv(n){const e=[];let t=null;const i=Ke([O(.6,.03,.08,2236962),O(.08,.03,.6,2236962)]),s=_i(.22,.05,8,13226714,5592405);function r(){t=t||dv();const a=new xt,o=new fe(t,$n);o.castShadow=!0,a.add(o);const l=[];for(const[m,f]of[[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]]){const u=new fe(i,$n);u.position.set(m,.14,f),a.add(u),l.push(u)}const c=new fe(s,$n);c.position.set(0,-.45,.2),a.add(c);const d=e.length/8*Math.PI*2;a.position.set(Math.cos(d)*9,6,Math.sin(d)*9),n.add(a),e.push({g:a,rotors:l,saw:c,target:null,cd:Math.random(),home:new L(Math.cos(d)*9,6,Math.sin(d)*9),vel:new L})}return{list:e,setCount(a){for(;e.length<a;)r();for(;e.length>a;){const o=e.pop();n.remove(o.g)}},update(a,o,l,c){for(const d of e){(!d.target||!d.target.alive)&&(d.target=l(d)),d.target?qo.set(d.target.slot.x,d.target.top*.5+1.2,d.target.slot.z):qo.copy(d.home),ad.set(Math.cos(o+d.home.x)*1.4,0,Math.sin(o+d.home.z)*1.4),Ji.copy(qo).add(ad).sub(d.g.position);const m=Ji.length();d.vel.lerp(Ji.multiplyScalar(2.2),Math.min(1,a*3)),d.g.position.addScaledVector(d.vel,a),d.g.position.y+=Math.sin(o*4+d.home.x)*.01,d.g.rotation.y=Math.atan2(d.vel.x,d.vel.z),d.g.rotation.x=Os.clamp(d.vel.length()*.03,0,.35);for(const f of d.rotors)f.rotation.y+=a*45;d.saw.rotation.z+=a*(d.target&&m<3?30:6),d.target&&m<3.2&&(d.cd-=a,d.cd<=0&&(d.cd=1.1,c(d,d.target)))}}}}function hv(n){const e=Hi().mats,t=new xt;t.visible=!1,n.add(t);const i=new fe(Ke([O(1.5,1.5,1.5,14261060,0,.75,0),O(1.62,.22,1.62,16767050,0,.16,0),O(1.62,.22,1.62,16767050,0,1.34,0),O(.24,1.56,1.62,8014374,0,.75,0),O(1.62,1.56,.24,8014374,0,.75,0),O(.45,.45,1.66,3662591,0,.75,0,0,0,0,!1)]),e.planks);i.castShadow=!0,t.add(i);const s=new fe(Ke([O(3.4,.35,3.4,16734794,0,4.2,0),O(2.4,.35,2.4,16777215,0,4.5,0),O(.06,2.8,.06,15658734,-1.1,2.7,-1.1,0,0,-.2),O(.06,2.8,.06,15658734,1.1,2.7,-1.1,0,0,.2),O(.06,2.8,.06,15658734,-1.1,2.7,1.1,0,0,-.2),O(.06,2.8,.06,15658734,1.1,2.7,1.1,0,0,.2)]),$n);t.add(s);const r=new fe(new Wn(1.1,1.55,24),new At({color:3662591,transparent:!0,opacity:.85,depthWrite:!1,side:Gt}));r.rotation.x=-Math.PI/2,r.position.y=.08,t.add(r);const a=new fe(new ti(.35,.65,34,10,1,!0),new At({color:6289151,transparent:!0,opacity:.24,depthWrite:!1,side:Gt}));a.position.y=17,t.add(a);const o={active:!1,landed:!1,pos:new L,hp:3,maxHp:3,ttl:0,squash:0,root:t};return o.spawn=(l,c,d)=>{o.active=!0,o.landed=!1,o.hp=d,o.maxHp=d,o.ttl=45,o.squash=0,o.pos.set(l,28,c),t.position.copy(o.pos),s.visible=!0,r.visible=!1,a.visible=!0,t.visible=!0},o.hit=l=>!o.active||!o.landed?!1:(o.hp-=l,o.squash=1,o.hp<=0?(o.active=!1,t.visible=!1,!0):!1),o.update=(l,c)=>{if(o.active)if(!o.landed)o.pos.y-=l*6.5,s.rotation.z=Math.sin(o.pos.y*.5)*.14,o.pos.y<=0&&(o.pos.y=0,o.landed=!0,s.visible=!1,r.visible=!0,c&&c(o.pos)),t.position.copy(o.pos);else{if(o.ttl-=l,r.rotation.z+=l*2.2,a.rotation.y+=l,o.squash>0){o.squash=Math.max(0,o.squash-l*6);const d=1+Math.sin(o.squash*Math.PI)*.25;i.scale.set(d,1/d,d)}else i.scale.set(1,1,1);o.ttl<=0&&(o.active=!1,t.visible=!1)}},o}function pv(n){const e=Hi().mats,t=_i(.45,.16,8,16768842,11035410),i=new Wn(.55,.78,16);i.rotateX(-Math.PI/2);const s=new At({color:16767050,transparent:!0,opacity:.7,depthWrite:!1,side:Gt}),r=[];for(let a=0;a<6;a++){const o=new xt;o.visible=!1;const l=new fe(t,e.crystal);l.position.y=.8,o.add(l);const c=new fe(i,s);c.position.y=.08,o.add(c),n.add(o),r.push({grp:o,gear:l,active:!1,pos:new L,ttl:0,phase:a})}return{spawn(a,o){const l=r.find(m=>!m.active);if(!l)return;l.active=!0,l.ttl=24;const c=Math.random()*Math.PI*2,d=2.6+Math.random()*2.5;l.pos.set(a+Math.cos(c)*d,0,o+Math.sin(c)*d),l.grp.position.copy(l.pos),l.grp.visible=!0},update(a,o,l,c){for(const d of r){if(!d.active)continue;d.ttl-=a,d.gear.rotation.y+=a*3.2,d.gear.position.y=.85+Math.sin(o*4+d.phase)*.22;const m=Math.hypot(d.pos.x-l.x,d.pos.z-l.z);if(m<4.5&&m>.1&&(d.pos.x+=(l.x-d.pos.x)*a*4.2,d.pos.z+=(l.z-d.pos.z)*a*4.2,d.grp.position.copy(d.pos)),m<1.35){d.active=!1,d.grp.visible=!1,c(d.pos);continue}d.ttl<=0&&(d.active=!1,d.grp.visible=!1)}}}}function mv(n,e,t){const i={keys:new Set,move:{x:0,y:0},orbitDX:0,orbitDY:0,zoom:0,taps:[],enabled:!0,usingTouch:!1,sensitivity:1},s=h=>h.target&&(h.target.tagName==="INPUT"||h.target.tagName==="SELECT");window.addEventListener("keydown",h=>{if(s(h))return;const v=h.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(v)&&h.preventDefault(),i.keys.add(v),i.onKey&&i.onKey(v,h)}),window.addEventListener("keyup",h=>i.keys.delete(h.key.toLowerCase())),window.addEventListener("blur",()=>i.keys.clear());let r=!1,a=0,o=0,l=0,c=0;n.addEventListener("contextmenu",h=>h.preventDefault()),n.addEventListener("mousedown",h=>{r=!0,a=h.clientX,o=h.clientY,l=0,c=h.button}),window.addEventListener("mousemove",h=>{if(!r)return;const v=h.clientX-a,y=h.clientY-o;a=h.clientX,o=h.clientY,l+=Math.abs(v)+Math.abs(y),l>6&&(i.orbitDX+=v*i.sensitivity,i.orbitDY+=y*i.sensitivity)}),window.addEventListener("mouseup",h=>{r&&(r=!1,l<=6&&c===0&&h.target===n&&i.taps.push({x:h.clientX,y:h.clientY}))}),n.addEventListener("wheel",h=>{h.preventDefault(),i.zoom+=Math.sign(h.deltaY)*Math.min(3,Math.abs(h.deltaY)/60+.6)},{passive:!1});const d=new Map;let m=null,f=0;const u=56;function g(h,v){e.style.display="block",e.style.left=h-70+"px",e.style.top=v-70+"px",t.style.transform="translate(0px,0px)"}n.addEventListener("touchstart",h=>{h.preventDefault(),i.usingTouch=!0;for(const y of h.changedTouches){const S=y.clientX<window.innerWidth*.45,A={sx:y.clientX,sy:y.clientY,x:y.clientX,y:y.clientY,moved:0,t0:performance.now(),role:"orbit"};S&&m===null&&(A.role="joy",m=y.identifier,g(y.clientX,y.clientY)),d.set(y.identifier,A)}const v=[...d.values()].filter(y=>y.role==="orbit");v.length===2&&(f=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y))},{passive:!1}),n.addEventListener("touchmove",h=>{h.preventDefault();for(const y of h.changedTouches){const S=d.get(y.identifier);if(!S)continue;const A=y.clientX-S.x,T=y.clientY-S.y;if(S.x=y.clientX,S.y=y.clientY,S.moved+=Math.abs(A)+Math.abs(T),S.role==="joy"){let x=S.x-S.sx,E=S.y-S.sy;const U=Math.hypot(x,E);U>u&&(x=x/U*u,E=E/U*u),t.style.transform=`translate(${x}px,${E}px)`;const C=.12;let I=x/u,k=E/u;const G=Math.hypot(I,k);if(G<C)I=0,k=0;else{const D=(G-C)/(1-C)/G;I*=D,k*=D}i.move.x=I,i.move.y=k}}const v=[...d.values()].filter(y=>y.role==="orbit");if(v.length===1&&v[0].moved>8,v.length===2){const y=Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y);f&&(i.zoom-=(y-f)*.06),f=y}},{passive:!1});let _=null;n.addEventListener("touchmove",h=>{const v=[...d.entries()].filter(([,A])=>A.role==="orbit");if(v.length!==1){_=null;return}const[y,S]=v[0];_&&_.id===y&&(i.orbitDX+=(S.x-_.x)*1.2*i.sensitivity,i.orbitDY+=(S.y-_.y)*1.2*i.sensitivity),_={id:y,x:S.x,y:S.y}},{passive:!1});const p=h=>{for(const v of h.changedTouches){const y=d.get(v.identifier);y&&(y.role==="joy"?(m=null,i.move.x=0,i.move.y=0,e.style.display="none"):y.moved<10&&performance.now()-y.t0<350&&i.taps.push({x:y.x,y:y.y}),d.delete(v.identifier))}_=null,f=0};return n.addEventListener("touchend",p),n.addEventListener("touchcancel",p),i.reset=()=>{i.keys.clear(),i.move.x=i.move.y=0,i.orbitDX=i.orbitDY=i.zoom=0,i.taps.length=0,d.clear(),m=null,e.style.display="none"},i.getMove=()=>{let h=i.move.x,v=-i.move.y;const y=i.keys;(y.has("w")||y.has("arrowup"))&&(v+=1),(y.has("s")||y.has("arrowdown"))&&(v-=1),(y.has("a")||y.has("arrowleft"))&&(h-=1),(y.has("d")||y.has("arrowright"))&&(h+=1);const S=Math.hypot(h,v);return S>1&&(h/=S,v/=S),{x:h,y:v}},i}function gv(){const n={ctx:null,master:null,sfx:null,amb:null,sfxVol:.8,ambVol:.5,muted:!1,adMuted:!1,sdkMuted:!1};let e=null;const t={};function i(l,c){const d=performance.now();return t[l]&&d-t[l]<c?!0:(t[l]=d,!1)}n.init=()=>{if(n.ctx){n.ctx.state==="suspended"&&!n.adMuted&&n.ctx.resume();return}const l=window.AudioContext||window.webkitAudioContext;if(!l)return;const c=new l;n.ctx=c;const d=c.createDynamicsCompressor();d.threshold.value=-14,d.ratio.value=4,d.connect(c.destination),n.master=c.createGain(),n.master.connect(d),n.sfx=c.createGain(),n.sfx.connect(n.master),n.amb=c.createGain(),n.amb.connect(n.master),e=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const m=e.getChannelData(0);for(let f=0;f<m.length;f++)m[f]=Math.random()*2-1;n.applyVolumes(),o()},n.applyVolumes=()=>{if(!n.ctx)return;const l=!(n.muted||n.adMuted||n.sdkMuted);n.master.gain.setTargetAtTime(l?1:0,n.ctx.currentTime,.03),n.sfx.gain.value=n.sfxVol,n.amb.gain.value=n.ambVol*.6},n.setAdMute=l=>{n.adMuted=l,n.ctx&&(l?(n.master.gain.value=0,n.ctx.suspend()):(n.ctx.resume(),n.applyVolumes()))};function s(l,c,d,m,f,u=0,g){const _=n.ctx,p=_.currentTime+u,h=_.createBufferSource();h.buffer=e,h.playbackRate.value=.8+Math.random()*.4;const v=_.createBiquadFilter();v.type=c,v.frequency.value=d,v.Q.value=m;const y=_.createGain();return y.gain.setValueAtTime(1e-4,p),y.gain.exponentialRampToValueAtTime(f,p+.005),y.gain.exponentialRampToValueAtTime(1e-4,p+l),h.connect(v),v.connect(y),y.connect(n.sfx),h.start(p,Math.random()*1.5),h.stop(p+l+.05),v}function r(l,c,d,m,f=0,u="sine"){const g=n.ctx,_=g.currentTime+f,p=g.createOscillator();p.type=u,p.frequency.setValueAtTime(l,_),p.frequency.exponentialRampToValueAtTime(c,_+d);const h=g.createGain();h.gain.setValueAtTime(1e-4,_),h.gain.exponentialRampToValueAtTime(m,_+.004),h.gain.exponentialRampToValueAtTime(1e-4,_+d),p.connect(h),h.connect(n.sfx),p.start(_),p.stop(_+d+.05)}const a=()=>n.ctx&&n.ctx.state==="running";n.chop=(l=1,c=0)=>{if(!a()||i("chop",45))return;const d=1+Math.min(.35,c*.03),m=(.9+Math.random()*.2)*d;r(170*m,55,.14,.7*l),s(.07,"bandpass",1500*m,1.4,.55*l),s(.16,"lowpass",600,.7,.25*l,.01)},n.chainsaw=()=>{if(!a()||i("saw",70))return;const l=n.ctx,c=l.currentTime,d=.22,m=l.createOscillator();m.type="sawtooth",m.frequency.setValueAtTime(95,c),m.frequency.linearRampToValueAtTime(120,c+d);const f=l.createOscillator();f.frequency.value=38;const u=l.createGain();u.gain.value=.35;const g=l.createGain();g.gain.setValueAtTime(1e-4,c),g.gain.exponentialRampToValueAtTime(.32,c+.02),g.gain.exponentialRampToValueAtTime(1e-4,c+d);const _=l.createBiquadFilter();_.type="lowpass",_.frequency.value=1900,f.connect(u),u.connect(g.gain),m.connect(_),_.connect(g),g.connect(n.sfx),m.start(c),f.start(c),m.stop(c+d+.05),f.stop(c+d+.05),s(.12,"highpass",2500,.7,.18)},n.plasma=()=>{!a()||i("zap",60)||(s(.16,"highpass",4e3,.6,.3),s(.1,"bandpass",900,3,.25,.02),r(900,260,.12,.12,0,"square"))},n.creak=()=>{a()&&s(.35,"bandpass",380,6,.25)},n.crash=(l=1)=>{if(!(!a()||i("crash",90))){r(80,32,.5,.9*l),s(.8,"lowpass",700,.8,.6*l),s(.35,"bandpass",2600,1,.25*l,.03);for(let c=0;c<4;c++)s(.05,"bandpass",1800+Math.random()*1500,2,.15,.06+c*.05)}},n.tok=()=>{!a()||i("tok",55)||s(.05,"bandpass",950+Math.random()*300,4,.28)},n.ratchet=(l=6)=>{if(!(!a()||i("ratchet",300)))for(let c=0;c<l;c++)s(.025,"highpass",3e3,1,.22,c*.035)},n.snap=()=>{if(a()){s(.03,"highpass",2500,1,.5),r(130,45,.25,.8,.015),s(.25,"lowpass",500,1,.35,.02);for(let l=0;l<3;l++)s(.03,"bandpass",1300,3,.25,.09+l*.045)}},n.crateCrack=()=>{if(a()){r(190,65,.22,.75);for(let l=0;l<5;l++)s(.04,"bandpass",1400+l*320,2,.32,l*.03)}},n.overdrive=()=>{if(a()){n.whoosh(!0,.65),r(110,48,.35,.7);for(let l=0;l<5;l++)s(.05,"highpass",2800,1,.22,l*.06)}},n.click=()=>{!a()||i("click",40)||s(.025,"bandpass",2200,2,.3)},n.buy=()=>{a()&&(s(.03,"bandpass",1800,3,.4),s(.03,"bandpass",2600,3,.35,.06),r(220,90,.1,.25,.02))},n.deny=()=>{a()&&r(140,110,.12,.25,0,"square")},n.whoosh=(l=!0,c=.7)=>{if(!a())return;s(c,"bandpass",l?300:2400,1.5,.45).frequency.exponentialRampToValueAtTime(l?3200:300,n.ctx.currentTime+c)},n.rumble=()=>{a()&&(r(60,28,1.4,.8),s(1.6,"lowpass",220,.7,.6))},n.sparkle=()=>{if(!(!a()||i("spark",120)))for(let l=0;l<4;l++)s(.04,"highpass",6e3,1,.12,l*.04)};function o(){const l=n.ctx,c=l.createBufferSource();c.buffer=e,c.loop=!0;const d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=420;const m=l.createGain();m.gain.value=.18;const f=l.createOscillator();f.frequency.value=.07;const u=l.createGain();u.gain.value=180,f.connect(u),u.connect(d.frequency);const g=l.createOscillator();g.frequency.value=.13;const _=l.createGain();_.gain.value=.07,g.connect(_),_.connect(m.gain),c.connect(d),d.connect(m),m.connect(n.amb),c.start(),f.start(),g.start();const p=l.createBufferSource();p.buffer=e,p.loop=!0,p.playbackRate.value=.7;const h=l.createBiquadFilter();h.type="bandpass",h.frequency.value=3200,h.Q.value=.8;const v=l.createGain();v.gain.value=.025;const y=l.createOscillator();y.frequency.value=.21;const S=l.createGain();S.gain.value=.02,y.connect(S),S.connect(v.gain),p.connect(h),h.connect(v),v.connect(n.amb),p.start(),y.start()}return n}const xv=!1,st={sdk:null,env:"disabled",playing:!1,adActive:!1,listeners:{adStarted:[],adEnded:[],mute:[]}};function _v(n=1200){return new Promise(e=>{const t=performance.now();(function i(){if(window.CrazyGames&&window.CrazyGames.SDK)return e(!0);if(window.__cgSdkFailed||performance.now()-t>n)return e(!1);setTimeout(i,35)})()})}async function vv(){try{if(!await _v())return st;const e=window.CrazyGames.SDK;await e.init(),st.sdk=e,st.env=e.environment||"local";try{const t=e.game.settings;t&&t.muteAudio&&st.listeners.mute.forEach(i=>i(!0)),e.game.addSettingsChangeListener&&e.game.addSettingsChangeListener(i=>st.listeners.mute.forEach(s=>s(!!i.muteAudio)))}catch{}}catch{st.sdk=null,st.env="disabled"}return st}const oi=()=>st.sdk&&st.env!=="disabled",Un=()=>xv,Mv=()=>st.env;function Sv(n){st.listeners.mute.push(n);try{oi()&&st.sdk.game.settings&&st.sdk.game.settings.muteAudio&&n(!0)}catch{}}function yv(n,e){st.listeners.adStarted.push(n),st.listeners.adEnded.push(e)}function bv(){var n,e;try{oi()&&st.sdk.game.loadingStart()}catch{}try{Un()&&((e=(n=Un().platform).sendMessage)==null||e.call(n,"in_game_loading_started"))}catch{}}function wv(){var n,e;try{oi()&&st.sdk.game.loadingStop()}catch{}try{Un()&&((e=(n=Un().platform).sendMessage)==null||e.call(n,"game_ready"))}catch{}}function Ev(n){var e,t;try{Un()&&((t=(e=Un()).setGameLoadingProgress)==null||t.call(e,Math.round(n*100)))}catch{}}function Mu(){var n,e;if(!(st.playing||st.adActive)){st.playing=!0;try{oi()&&st.sdk.game.gameplayStart()}catch{}try{Un()&&((e=(n=Un().platform).sendMessage)==null||e.call(n,"level_started"))}catch{}}}function Tv(){var n,e;if(st.playing){st.playing=!1;try{oi()&&st.sdk.game.gameplayStop()}catch{}try{Un()&&((e=(n=Un().platform).sendMessage)==null||e.call(n,"level_paused"))}catch{}}}function Xl(){var n,e;try{oi()&&st.sdk.game.happytime()}catch{}try{Un()&&((e=(n=Un().platform).sendMessage)==null||e.call(n,"player_got_achievement"))}catch{}}function Av(n){try{if(oi()&&st.sdk.data&&st.sdk.data.getItem)return st.sdk.data.getItem(n)}catch{}return null}function Rv(n,e){try{oi()&&st.sdk.data&&st.sdk.data.setItem&&st.sdk.data.setItem(n,e)}catch{}}function Cv(n){try{oi()&&st.sdk.data&&st.sdk.data.removeItem&&st.sdk.data.removeItem(n)}catch{}}async function Er(){return!0}function Pv(n){try{if(oi()&&st.sdk.game.inviteLink)return st.sdk.game.inviteLink(n)}catch{}return null}const Gs="cbst3d_save_v1",Ec="cbst3d_save_v1_bak",Su="cbst3d_settings_v1";function yu(n){return Zu(n)}function ql(n,e){return Ju(n,e)}function bu(n){return n&&typeof n=="object"&&typeof n.coins=="number"&&isFinite(n.coins)&&typeof n.floors=="number"&&n.floors>=1}function wu(n){const e=Rs();for(const t of Object.keys(e))n[t]!==void 0&&typeof n[t]==typeof e[t]&&(e[t]=n[t]);e.up=Object.assign(Rs().up,n.up||{});for(const t of qs)e.up[t.id]=Math.max(0,Math.min(t.max,Math.floor(e.up[t.id]||0)));e.skills=Object.assign(Rs().skills,n.skills||{});for(const t of Pr)e.skills[t.id]=Math.max(0,Math.min(t.max,Math.floor(e.skills[t.id]||0)));return e.totalGears=Math.max(e.totalGears||0,e.gears||0),du[e.skin]||(e.skin="classic"),hu[e.trail]||(e.trail="none"),e.treesByType=Object.assign(Rs().treesByType,n.treesByType||{}),e.daily=Object.assign({last:"",streak:0},n.daily||{}),e.dailyContracts=Object.assign({day:"",prog:[0,0,0],claimed:[!1,!1,!1]},n.dailyContracts||{}),e.achievements=n.achievements||{},e.floors=Math.max(1,Math.floor(e.floors)),(!isFinite(e.wood)||e.wood<0)&&(e.wood=0),e}function Lv(){for(const n of[Gs,Ec]){const e=yu(n);if(e)try{const t=JSON.parse(e);if(bu(t))return{state:wu(t),existed:!0}}catch{}}return{state:Rs(),existed:!1}}function Dv(n){const e=Av(Gs);if(!e)return null;try{const t=JSON.parse(e);if(bu(t)&&(t.lastSave||0)>(n.lastSave||0)+1e3)return wu(t)}catch{}return null}let od=0,ld=0;function xn(n){n.lastSave=Date.now();const e=JSON.stringify(n),t=ql(Gs,e);return Date.now()-od>6e4&&(ql(Ec,e),od=Date.now()),Date.now()-ld>15e3&&(Rv(Gs,e),ld=Date.now()),t}function Iv(){$c(Gs),$c(Ec),Cv(Gs)}const cd={sfx:.8,amb:.5,theme:"light",quality:"auto",sens:1,shake:!0,hints:!0};function Uv(){try{return Object.assign({},cd,JSON.parse(yu(Su)||"{}"))}catch{return{...cd}}}function ca(n){ql(Su,JSON.stringify(n))}const Ct=(n,e="0 0 32 32")=>`<svg viewBox="${e}" xmlns="http://www.w3.org/2000/svg">${n}</svg>`,Eu={coin:Ct('<circle cx="16" cy="16" r="13" fill="#ffcf3a" stroke="#b07a00" stroke-width="2.5"/><circle cx="16" cy="16" r="8.5" fill="none" stroke="#e0a000" stroke-width="2"/><path d="M13 11h6v10h-6z" fill="#fff3b0"/>'),log:Ct('<rect x="3" y="10" width="22" height="12" rx="2" fill="#a86a3a" stroke="#5a3418" stroke-width="2.5"/><ellipse cx="25" cy="16" rx="4.5" ry="6" fill="#f1c98a" stroke="#5a3418" stroke-width="2.5"/><circle cx="25" cy="16" r="2" fill="none" stroke="#b07a40" stroke-width="1.5"/><path d="M7 14h10M9 18h9" stroke="#7a4a26" stroke-width="2"/>'),tower:Ct('<rect x="9" y="20" width="14" height="9" fill="#d09252" stroke="#5a3418" stroke-width="2"/><rect x="10.5" y="12" width="11" height="8" fill="#c4beb2" stroke="#55524c" stroke-width="2"/><rect x="12" y="6" width="8" height="6" fill="#6fd0ff" stroke="#2f6a99" stroke-width="2"/><path d="M12 6l4-5 4 5z" fill="#ffcf3a" stroke="#a86312" stroke-width="1.6"/>'),gift:Ct('<rect x="5" y="13" width="22" height="15" rx="2" fill="#ff6a5a" stroke="#a0302a" stroke-width="2"/><rect x="3.5" y="9" width="25" height="6" rx="2" fill="#ff8a7a" stroke="#a0302a" stroke-width="2"/><rect x="14" y="9" width="4" height="19" fill="#ffd84a"/><path d="M16 9c-3-6-9-5-7-1 1 1 4 1 7 1zm0 0c3-6 9-5 7-1-1 1-4 1-7 1z" fill="#ffd84a" stroke="#b07a00" stroke-width="1.5"/>'),trophy:Ct('<path d="M9 4h14v7a7 7 0 01-14 0z" fill="#ffcf3a" stroke="#b07a00" stroke-width="2"/><path d="M9 7H4c0 5 3 7 5 7M23 7h5c0 5-3 7-5 7" fill="none" stroke="#b07a00" stroke-width="2"/><rect x="14" y="17" width="4" height="6" fill="#e0a000"/><rect x="9" y="23" width="14" height="5" rx="1.5" fill="#8a5a2b" stroke="#5a3418" stroke-width="2"/>'),gear:Ct('<path d="M16 3l2.5 3.2 4-.9.9 4 3.2 2.5-1.8 3.7 1.8 3.7-3.2 2.5-.9 4-4-.9L16 29l-2.5-3.2-4 .9-.9-4L5.4 20.2 7.2 16.5 5.4 12.8l3.2-2.5.9-4 4 .9z" fill="#9db0c2" stroke="#46525c" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.5" fill="#fff" stroke="#46525c" stroke-width="2"/>'),pause:Ct('<rect x="7" y="5" width="7" height="22" rx="2" fill="#5c6b78"/><rect x="18" y="5" width="7" height="22" rx="2" fill="#5c6b78"/>'),up:Ct('<path d="M16 3l11 12h-6v13H11V15H5z" fill="#fff" stroke="#7a4a00" stroke-width="2.5" stroke-linejoin="round"/>'),eye:Ct('<rect x="11" y="4" width="10" height="24" fill="#9fd8ff" stroke="#2f6a99" stroke-width="2"/><path d="M11 10h10M11 16h10M11 22h10" stroke="#2f6a99" stroke-width="1.5"/><path d="M3 12l5-4v20H3zM29 12l-5-4v20h5z" fill="#c4beb2" stroke="#55524c" stroke-width="1.5"/>'),tv:Ct('<rect x="3" y="7" width="26" height="18" rx="3" fill="#fff" stroke="#4a1f99" stroke-width="2.5"/><path d="M13 12l7 4-7 4z" fill="#9a5cff"/><path d="M11 3l5 4 5-4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'),cloud:Ct('<path d="M8 25a6 6 0 010-12 8 8 0 0115.5 1A5.5 5.5 0 0124 25z" fill="#fff" stroke="#2f6ad0" stroke-width="2.5" stroke-linejoin="round"/><path d="M16 22v-7m-3 3l3-3 3 3" stroke="#2f6ad0" stroke-width="2.2" fill="none" stroke-linecap="round"/>'),skygear:Ct('<path d="M16 2l3 4h5l1 5 4 3-2 4 2 4-4 3-1 5h-5l-3 4-3-4H8l-1-5-4-3 2-4-2-4 4-3 1-5h5z" fill="#8fd0ff" stroke="#2f6ad0" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="16" r="5" fill="#fff" stroke="#2f6ad0" stroke-width="2"/>'),axe:Ct('<rect x="14" y="6" width="4" height="23" rx="1" fill="#8a5a2b" stroke="#4e281c" stroke-width="1.8"/><path d="M18 5h7c2 4 2 8 0 11h-7z" fill="#cfd8df" stroke="#46525c" stroke-width="2"/>'),saw:Ct('<rect x="3" y="11" width="11" height="10" rx="2" fill="#ff7a1a" stroke="#7a3500" stroke-width="2"/><rect x="13" y="13" width="16" height="6" rx="3" fill="#cfd8df" stroke="#46525c" stroke-width="2"/><path d="M15 13l1.5-2 1.5 2 1.5-2 1.5 2 1.5-2 1.5 2 1.5-2 1.5 2" stroke="#333" stroke-width="1.4" fill="none"/>'),plasma:Ct('<rect x="3" y="11" width="11" height="10" rx="3" fill="#f3f6ff" stroke="#6d7cff" stroke-width="2"/><rect x="14" y="14.5" width="15" height="3" rx="1.5" fill="#5ff6ff"/><rect x="14" y="13" width="15" height="6" rx="3" fill="#5ff6ff" opacity=".35"/>'),bolt:Ct('<path d="M18 2L6 18h8l-2 12 12-16h-8z" fill="#ffd84a" stroke="#b07a00" stroke-width="2" stroke-linejoin="round"/>'),cleave:Ct('<path d="M5 22a11 11 0 0122 0" fill="none" stroke="#6aa8ff" stroke-width="4" stroke-linecap="round"/><path d="M24 14l4 8-8 0" fill="#6aa8ff"/><circle cx="10" cy="26" r="2.5" fill="#3cc35a"/><circle cx="16" cy="26" r="2.5" fill="#3cc35a"/><circle cx="22" cy="26" r="2.5" fill="#3cc35a"/>'),magnet:Ct('<path d="M6 4h7v12a3 3 0 006 0V4h7v12a10 10 0 01-20 0z" fill="#ff5a4a" stroke="#8a1f15" stroke-width="2" stroke-linejoin="round"/><rect x="6" y="4" width="7" height="5" fill="#dfe8ee"/><rect x="19" y="4" width="7" height="5" fill="#dfe8ee"/>'),drone:Ct('<rect x="10" y="13" width="12" height="7" rx="2" fill="#ffc21a" stroke="#7a5500" stroke-width="2"/><path d="M4 10h8M20 10h8" stroke="#333" stroke-width="2.5" stroke-linecap="round"/><path d="M8 10v4M24 10v4" stroke="#5c6b78" stroke-width="2"/><circle cx="16" cy="25" r="3.5" fill="#cfd8df" stroke="#46525c" stroke-width="1.5"/>'),crane:Ct('<rect x="7" y="6" width="4" height="23" fill="#ffc21a" stroke="#7a5500" stroke-width="1.6"/><rect x="5" y="5" width="24" height="4" fill="#ffc21a" stroke="#7a5500" stroke-width="1.6"/><path d="M24 9v9" stroke="#333" stroke-width="1.6"/><rect x="21" y="18" width="6" height="5" fill="#d09252" stroke="#5a3418" stroke-width="1.5"/>'),crystal:Ct('<path d="M16 2l9 9-9 19-9-19z" fill="#6ff0ff" stroke="#3a5cc0" stroke-width="2" stroke-linejoin="round"/><path d="M7 11h18M16 2l-3 9 3 19 3-19z" stroke="#3a5cc0" stroke-width="1.4" fill="none"/>'),golden:Ct('<path d="M16 3l3.5 8 8.5.8-6.5 5.7 2 8.5L16 21.5 8.5 26l2-8.5L4 11.8l8.5-.8z" fill="#ffd84a" stroke="#b07a00" stroke-width="2" stroke-linejoin="round"/>'),tree:Ct('<rect x="14" y="18" width="5" height="11" fill="#9a6438" stroke="#5a3418" stroke-width="1.8"/><rect x="5" y="5" width="22" height="15" rx="2" fill="#5cc53b" stroke="#2f7a1f" stroke-width="2"/>'),star:Ct('<path d="M16 3l3.5 8 8.5.8-6.5 5.7 2 8.5L16 21.5 8.5 26l2-8.5L4 11.8l8.5-.8z" fill="#ffd84a" stroke="#b07a00" stroke-width="2" stroke-linejoin="round"/>'),share:Ct('<circle cx="24" cy="7" r="4" fill="#6aa8ff"/><circle cx="8" cy="16" r="4" fill="#6aa8ff"/><circle cx="24" cy="25" r="4" fill="#6aa8ff"/><path d="M11 14l10-5M11 18l10 5" stroke="#2f6ad0" stroke-width="2.5"/>'),play:Ct('<path d="M9 5l18 11-18 11z" fill="#fff" stroke="#1d6b2c" stroke-width="2.5" stroke-linejoin="round"/>')},wt=n=>`<i class="ic">${Eu[n]||""}</i>`;function Nv(n=document){n.querySelectorAll("[data-ic]").forEach(e=>{e.innerHTML||(e.innerHTML=Eu[e.dataset.ic]||"")})}const Fv=()=>document.getElementById("toasts");function nt(n,e="star",t){const i=document.createElement("div");i.className="toast",t&&(i.style.borderLeftColor=t),i.innerHTML=`${wt(e)}<span></span>`,i.querySelector("span").textContent=n;const s=Fv();for(s.appendChild(i);s.children.length>4;)s.firstChild.remove();setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),320)},2600)}const fa=new L;function Ov(n){const e=document.getElementById("floaters"),t=[];for(let s=0;s<28;s++){const r=document.createElement("div");r.className="floater",r.style.display="none",e.appendChild(r),t.push({el:r,life:0,pos:new L,max:1,cls:""})}let i=0;return{spawn(s,r,a="",o=1){const l=t[i++%t.length];l.el.textContent=s,l.pos.copy(r),l.life=o,l.max=o,l.cls!==a&&(l.el.className="floater "+a,l.cls=a),l.el.style.display="block",l.jx=(Math.random()-.5)*30},update(s){const r=window.innerWidth,a=window.innerHeight;for(const o of t){if(o.life<=0)continue;if(o.life-=s,o.life<=0){o.el.style.display="none";continue}if(o.pos.y+=s*1.6,fa.copy(o.pos).project(n),fa.z>1){o.el.style.opacity=0;continue}const l=(fa.x*.5+.5)*r+o.jx,c=(-fa.y*.5+.5)*a,d=o.life/o.max,m=d>.85?1+(d-.85)*4:1;o.el.style.opacity=Math.min(1,d*2.5),o.el.style.transform=`translate(${l}px, ${c}px) translate(-50%,-50%) scale(${m})`}}}}let $l=null;function kv(n,e,t={}){const i=document.getElementById("modal");document.getElementById("modal-title").textContent=n;const s=document.getElementById("modal-body");return s.innerHTML=e,i.querySelector(".panel").classList.toggle("small",!!t.small),document.getElementById("modal-close").style.display=t.noClose?"none":"",i.classList.remove("hidden"),$l=t.onClose||null,s}function bi(){const n=document.getElementById("modal");if(n.classList.contains("hidden"))return;n.classList.add("hidden"),document.getElementById("modal-body").innerHTML="";const e=$l;$l=null,e&&e()}const Si=()=>!document.getElementById("modal").classList.contains("hidden"),ya=[{id:"first_chop",name:"First Swing",desc:"Chop a tree once",ic:"axe",check:n=>n.chops>=1},{id:"timber",name:"Timber!",desc:"Fell 10 trees",ic:"tree",check:n=>n.totalTrees>=10},{id:"baron",name:"Lumber Baron",desc:"Fell 250 trees",ic:"tree",check:n=>n.totalTrees>=250},{id:"forest",name:"Grove Master",desc:"Fell 2,000 trees",ic:"tree",check:n=>n.totalTrees>=2e3},{id:"f10",name:"Ten Floors Up",desc:"Reach Floor 10",ic:"tower",check:n=>n.bestFloor>=10},{id:"f25",name:"Stone Giant",desc:"Reach Floor 25",ic:"tower",check:n=>n.bestFloor>=25},{id:"f50",name:"Glass Skyline",desc:"Reach Floor 50",ic:"tower",check:n=>n.bestFloor>=50},{id:"f75",name:"Golden Heights",desc:"Reach Floor 75",ic:"tower",check:n=>n.bestFloor>=75},{id:"f100",name:"Into Orbit",desc:"Reach Floor 100",ic:"cloud",check:n=>n.bestFloor>=100},{id:"logs1k",name:"Log Hauler",desc:"Deliver 1,000 logs",ic:"log",check:n=>n.totalLogs>=1e3},{id:"logs20k",name:"Timber Titan",desc:"Deliver 20,000 logs",ic:"log",check:n=>n.totalLogs>=2e4},{id:"chainsaw",name:"Vroom Vroom",desc:"Unlock the Chainsaw",ic:"saw",check:n=>n.up.power>=10},{id:"plasma",name:"Plasma Pioneer",desc:"Unlock the Plasma Cutter",ic:"plasma",check:n=>n.up.power>=25},{id:"drone1",name:"Robot Helper",desc:"Build your first drone",ic:"drone",check:n=>n.up.drones>=1},{id:"drone8",name:"Drone Fleet",desc:"Own 8 drones",ic:"drone",check:n=>n.up.drones>=8},{id:"crystal",name:"Shiny Find",desc:"Fell a Crystal Pine",ic:"crystal",check:n=>n.treesByType.crystal>=1},{id:"golden",name:"Golden Harvest",desc:"Fell a Golden Redwood",ic:"golden",check:n=>n.treesByType.golden>=1},{id:"frenzy",name:"Frenzy!",desc:"Trigger a Golden Frenzy",ic:"bolt",check:n=>n.frenzies>=1},{id:"rebirth1",name:"Sky Reborn",desc:"Perform a Sky Rebirth",ic:"skygear",check:n=>n.rebirths>=1},{id:"rebirth5",name:"Cloud Architect",desc:"Perform 5 Sky Rebirths",ic:"skygear",check:n=>n.rebirths>=5},{id:"streak7",name:"Loyal Builder",desc:"Claim a 7-day streak",ic:"gift",check:n=>n.daily.streak>=7},{id:"combo10",name:"Unstoppable Rhythm",desc:"Reach a ×10 Chop Combo",ic:"bolt",check:n=>(n.maxCombo||0)>=10},{id:"overdrive",name:"Whirlwind Cutter",desc:"Activate Overdrive Spin 5 times",ic:"cleave",check:n=>(n.overdrives||0)>=5},{id:"events",name:"Treasure Chopper",desc:"Clear 3 Giant Trees or Sky Crates",ic:"golden",check:n=>(n.eventsCleared||0)>=3},{id:"million",name:"Tower Tycoon",desc:"Earn 1M coins in total",ic:"coin",check:n=>n.totalCoins>=1e6}],Ue=n=>document.getElementById(n);Nv();const ft=Uv();document.body.className=ft.theme==="dark"?"theme-dark":"theme-light";const cs=matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);function Tu(){const n=ft.quality==="auto"?cs?"medium":"high":ft.quality;return n==="low"?{name:"low",pr:1,shadows:!1,shadowSize:512}:n==="medium"?{name:"medium",pr:Math.min(devicePixelRatio,1.5),shadows:!0,shadowSize:1024}:{name:"high",pr:Math.min(devicePixelRatio,2),shadows:!0,shadowSize:2048}}let zn=Tu();const Au=Lv();let w=Au.state,Oa=Au.existed,Ge=zs(w);const yn=(n=new Date)=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`;no(w,yn());const Tc=Ue("game"),mn=new C_({canvas:Tc,antialias:!cs,powerPreference:"high-performance"});mn.setPixelRatio(zn.pr);mn.setSize(innerWidth,innerHeight);mn.outputColorSpace=pn;mn.toneMapping=tc;mn.toneMappingExposure=1.05;mn.shadowMap.enabled=zn.shadows;mn.shadowMap.type=fr;const cn=new fp,Qt=new Hn(55,innerWidth/innerHeight,.1,2200),ka=(n,e)=>{Ue("load-fill").style.width=n*100+"%",e&&(Ue("load-tip").textContent=e),Ev(n)};ka(.25,"Crafting stylized textures…");const Vn=W_(cn,zn),on=rv(cn);on.setFloors(w.floors);on.setAscended(w.starCores>0);Vn.syncBiomes(w.floors);const Bv=iv(),Yn=Bv.map((n,e)=>new tv(cn,n,e)),Ru=[];for(const n of Yn)Ru.push(...n.segs,n.leaves);const Gn=hv(cn),Cu=pv(cn),Pe=fv(cn);Pe.pos.set(1.2,0,16);Pe.setTier(Ge.tier.id);const Ac=()=>{const n=du[w.skin]||ja[0];Pe.setSkin(n),on.setSkin(n)};Ac();const Zi=uv(cn);Zi.setCount(Ge.drones);const Pu=new io(cn,new zt(.22,.22,.22),new Ft,cs?240:420),Ba=new io(cn,new zt(.32,.06,.32),new Ft,cs?140:220,{gravity:-3}),za=new io(cn,new zt(.6,.6,.6),new At({transparent:!0,opacity:.6,depthWrite:!1}),cs?120:200,{gravity:1.2}),ni=new io(cn,new Ws(.16),new At,cs?160:260,{gravity:-5}),Rc=new av(cn,cs?110:160),Rn=Ov(Qt),vn=mv(Tc,Ue("joy"),Ue("knob"));vn.sensitivity=ft.sens;const ve=gv();ve.sfxVol=ft.sfx;ve.ambVol=ft.amb;ka(.65,"Oiling the clockwork…");for(const n of Yn)n.slot.starter&&w.totalTrees===0?n.spawn("oak",.67,!0):n.spawn(Sc(w.floors,w.up,n.slot.biome),1,!0);let bn="splash",Yl=!1,Ga=0,Qn=!1,lr=0,da=0,$o=0,mi=null,Cn=0,an=0,Is=0,ii=0,Kt=0,cr=0,ss=0,Yo=50,Ko=20,Zo=25,Et={state:"idle",cd:75,goal:8,cur:0,timer:0},Nt=null,si=!1,ua=2,Ha=1,so=!1,Sn=0,Qi=0,Us=1,ji="upgrades",Va="streak",ba=0,fd=0,Jt=null,dd=0,ha=0,ro=!1;const mt={yaw:.28,pitch:.42,dist:21,focus:new L(0,2.5,9)},Jo=new Np,zv=new gi(new L(0,1,0),0),it=new L,Ts=new L,ud=new Ze,es=()=>Date.now()<w.boostUntil,Lu=()=>1+Math.min(1.5,Math.max(0,an-1)*.15),Du=()=>ss>0?2:1,Gv=()=>Ge.valueMult*U_(w.floors)*Lu()*(Cn>0?3:1)*(es()?2:1),yi=()=>to(w.floors,Ge.incomeMult)*Du()*(es()?2:1);function fs(){Ge=zs(w),Pe.setReach(Ge.reach),Pe.setTier(Ge.tier.id),Zi.setCount(Ge.drones)}fs();yv(()=>{Yl=!0,ve.setAdMute(!0),vn.reset()},()=>{Yl=!1,ve.setAdMute(!1),pr=performance.now()});Sv(n=>{ve.sdkMuted=n,ve.applyVolumes()});function Iu(){ii<100||Kt>0||bn!=="play"||(ii=0,Kt=6,Pe.overdrive=!0,w.overdrives=(w.overdrives||0)+1,Bi(w,yn(),"overdrive",1),ve.overdrive(),Rn.spawn("OVERDRIVE SPIN!",it.set(Pe.pos.x,2.6,Pe.pos.z),"big",1.2),ft.shake&&(Sn=Math.max(Sn,.22)),ds())}function Uu(){Et={state:"offer",cd:0,goal:Math.min(16,8+Math.floor(w.floors/12)),cur:0,timer:25},ve.sparkle()}function Hv(){Et.state==="offer"&&(Et.state="active",Et.cur=0,Et.timer=45,ve.overdrive(),nt(`TIMBER RUSH started! Fell ${Et.goal} trees in 45s for +1 Free Floor!`,"bolt","#ff8a1a"))}function Vv(){Et={state:"idle",cd:115,goal:10,cur:0,timer:0},w.rushesCleared=(w.rushesCleared||0)+1,w.blueprintStars=(w.blueprintStars||0)+1,Bi(w,yn(),"rush",1),Cc(),ve.sparkle(),nt("TIMBER RUSH COMPLETE! +1 Free Floor & +1 Blueprint Star!","star","#3cc35a"),xn(w)}function Wv(){if(Yn.some(i=>i.monolith&&i.alive))return;const n=Yn.filter(i=>i.alive&&!i.slot.starter);if(!n.length)return;const e=n[Math.floor(Math.random()*n.length)],t=w.floors>=40?"golden":w.floors>=20?"crystal":w.floors>=12?"cherry":"birch";e.spawn(t,1,!1,!1,!0),ve.whoosh(!0,.9),ve.sparkle(),nt("KEYSTONE MONOLITH sprouted! Follow the purple beam for +12% build speed!","crystal","#b66dff")}function Nu(){const n=Yn.some(e=>(e.giant||e.monolith)&&e.alive);if(Math.random()<.55&&!n){const e=Yn.filter(t=>t.alive&&!t.slot.starter&&t.group.position.distanceTo(Pe.pos)>7);if(e.length){const t=e[Math.floor(Math.random()*e.length)],i=w.floors>=40?"golden":w.floors>=20?"crystal":w.floors>=12?"cherry":w.floors>=6?"birch":"oak";t.spawn(i,1,!1,!0,!1),ve.whoosh(!0,.8),ve.sparkle(),nt(`GIANT ${Dn[i].name.toUpperCase()} sprouted! Follow the gold beam for 15× logs!`,"golden","#ffb81f");return}}if(!Gn.active){const e=Math.random()*Math.PI*2,t=14+Math.random()*14,i=Math.max(3,Math.ceil(Ge.damage*2.5));Gn.spawn(Math.cos(e)*t,Math.sin(e)*t,i),ve.whoosh(!1,.8),nt("SKY CRATE parachuting into the grove! Chop it for bonus loot!","gift","#37e2ff")}}function hd(n){w.eventsCleared=(w.eventsCleared||0)+1,Bi(w,yn(),"events",1),ve.crateCrack(),ve.sparkle(),Ga=.04,ft.shake&&(Sn=Math.max(Sn,.22));for(let t=0;t<22;t++)ni.spawn(it.set(n.x,1,n.z),new L((Math.random()-.5)*9,4+Math.random()*6,(Math.random()-.5)*9),t%2?6289151:16767050,1.1,1);const e=Math.random();if(e<.36)Cn=Math.max(Cn,18),w.frenzies++,Pe.frenzy=!0,Rn.spawn("CRATE: FRENZY!",it.set(n.x,2.2,n.z),"big",1.4),nt("Sky Crate: 18s GOLDEN TIMBER FRENZY!","bolt","#ffb81f");else if(e<.7){const t=Math.ceil(Math.max(80,yi()*45)*Ge.eventLootMult);w.coins+=t,w.totalCoins+=t,Rn.spawn("+"+Mt(t)+" COINS!",it.set(n.x,2.2,n.z),"gold",1.4),nt(`Sky Crate opened: +${Mt(t)} coins!`,"coin","#3cc35a")}else{const t=Math.ceil(br(w.floors+1)*.55*Ge.eventLootMult);for(let i=0;i<6;i++)Rc.launch(it.set(n.x,.8,n.z),16764730,t/6,i*.06);Rn.spawn("+"+Mt(t)+" TIMBER!",it.set(n.x,2.2,n.z),"gold",1.4),nt(`Sky Crate opened: +${Mt(t)} timber!`,"log","#ffb81f")}ds()}function Xv(n){cr++,w.orbsCollected=(w.orbsCollected||0)+1,Bi(w,yn(),"orbs",1),ve.buy(),ve.sparkle();for(let e=0;e<10;e++)ni.spawn(it.set(n.x,.8,n.z),new L((Math.random()-.5)*6,3+Math.random()*4,(Math.random()-.5)*6),16767050,.9,.7);cr>=3?(cr=0,ss=18,ve.overdrive(),Rn.spawn("SAWMILL OVERCLOCK!",it.set(n.x,2.2,n.z),"big",1.3),nt("SAWMILL OVERCLOCK (18s): 2× Crane Speed & 2× Tower Coins!","skygear","#34d6ff")):Rn.spawn(`GEAR ORB ${cr}/3`,it.set(n.x,1.8,n.z),"gold",1)}function qv(){const n=[];for(const e of Yn){if(!e.alive||e.state==="growing"&&e.body.scale.x<.6)continue;const t=Math.hypot(e.slot.x-Pe.pos.x,e.slot.z-Pe.pos.z)-e.radius;t<=Ge.reach+(Kt>0?1.2:0)&&n.push({t:e,d:t})}if(n.sort((e,t)=>e.d-t.d),Nt&&Nt.tree){const e=n.findIndex(t=>t.t===Nt.tree);e>0&&n.unshift(n.splice(e,1)[0])}return n.map(e=>e.t)}function Kl(n,e,t,i){if(!n.alive)return;const s=n.T,r=n.hit(e,t);it.set(n.slot.x-t.x,0,n.slot.z-t.z).normalize();const a=i?6:3;for(let o=0;o<a;o++){Ts.set(n.slot.x-it.x*n.w*.5,.5+Math.random()*.7,n.slot.z-it.z*n.w*.5);const l=new L(-it.x*(2+Math.random()*4)+(Math.random()-.5)*4,3+Math.random()*5,-it.z*(2+Math.random()*4)+(Math.random()-.5)*4);Pu.spawn(Ts,l,Math.random()<.45?s.core:s.trunk,.65+Math.random()*.75,1.1+Math.random()*.5)}if(Math.random()<.65&&(Ts.set(n.slot.x+(Math.random()-.5)*2,n.trunkH+1+Math.random()*1.5,n.slot.z+(Math.random()-.5)*2),Ba.spawn(Ts,new L((Math.random()-.5)*2,.5,(Math.random()-.5)*2),s.leaf[Math.floor(Math.random()*3)],1,2,{drag:1.5,floor:.04})),i){w.chops++;const o=Ge.tier.id;o==="axe"?ve.chop(1,an):o==="chainsaw"?(ve.chainsaw(),ve.chop(.4,an),Pe.flashSlash()):(ve.plasma(),ve.chop(.3,an),Pe.flashSlash()),Math.random()<.45&&Rn.spawn("-"+Mt(e),Ts.set(n.slot.x,n.trunkH*.6+.5,n.slot.z),"dmg",.65),ft.shake&&(Sn=Math.max(Sn,.06))}else ve.chop(.32,0);r&&(ve.creak(),i&&(Ga=n.giant||n.monolith?.045:.028),n===Jt&&(Jt=null))}const $v={impact(n){const e=n.top/5;ve.crash(Math.min(1.25,.6+e*.35)),ft.shake&&(Sn=Math.max(Sn,.16+e*.09-Math.min(.14,Pe.pos.distanceTo(n.group.position)*.005)));for(let t=0;t<(n.giant||n.monolith?20:12);t++){const i=.5+Math.random()*n.top;it.set(n.slot.x+n.fallDir.x*i+(Math.random()-.5),.3,n.slot.z+n.fallDir.z*i+(Math.random()-.5)),za.spawn(it,new L((Math.random()-.5)*3,1+Math.random()*1.5,(Math.random()-.5)*3),15985368,.7+Math.random()*.8,.85,{drag:2.5,floor:-99})}for(let t=0;t<8;t++)it.set(n.slot.x+n.fallDir.x*n.top*.7,1.2,n.slot.z+n.fallDir.z*n.top*.7),Ba.spawn(it,new L((Math.random()-.5)*6,2+Math.random()*3,(Math.random()-.5)*6),n.T.leaf[t%3],1,1.8,{drag:1.2,floor:.04})},broken(n){const e=n.T;an=Is>0?an+1:1,Is=4.6,an>(w.maxCombo||0)&&(w.maxCombo=an),Kt<=0&&(ii=Math.min(100,ii+(n.giant||n.monolith?55:17)));const t=n.monolith?18*Ge.eventLootMult:n.giant?15*Ge.eventLootMult:1,i=n.giant||n.monolith?Math.min(14,e.logs*2):e.logs,s=e.value*Gv()*e.logs*t/i;n.logPoints(i).forEach((a,o)=>{Rc.launch(a,e.trunk,s,o*.06)||Fu(s,null)});for(let a=0;a<(n.giant||n.monolith?18:6);a++)ni.spawn(it.set(n.slot.x,1,n.slot.z),new L((Math.random()-.5)*7,4+Math.random()*5,(Math.random()-.5)*7),n.monolith?12750079:16767050,n.giant||n.monolith?1.3:1,.85);Rn.spawn("+"+Mt(s*i),it.set(n.slot.x,n.top*.35+1,n.slot.z),"gold",1.15),an>=3&&Rn.spawn(`COMBO ×${an}!`,it.set(n.slot.x,n.top*.35+2.1,n.slot.z),"combo",1),w.floors>=2&&Math.random()<.18*Ge.eventRateMult&&Cu.spawn(n.slot.x,n.slot.z),w.totalTrees++,w.treesByType[e.id]=(w.treesByType[e.id]||0)+1,Bi(w,yn(),"trees",1),Et.state==="active"&&(Et.cur++,Et.cur>=Et.goal&&Vv()),n.monolith?(w.keystones=(w.keystones||0)+1,w.eventsCleared=(w.eventsCleared||0)+1,Bi(w,yn(),"events",1),fs(),nt("KEYSTONE CLAIMED! Permanent +12% crane build speed this run!","crystal","#b66dff")):n.giant&&(w.eventsCleared=(w.eventsCleared||0)+1,Bi(w,yn(),"events",1),nt(`GIANT ${e.name} felled! Massive timber haul!`,"golden","#ffb81f")),(e.id==="crystal"||e.id==="golden"||n.giant||n.monolith)&&ve.sparkle(),Cn<=0&&Math.random()<Ge.frenzyChance&&Yv(),w.onboard===0&&$s(1),ds()},respawn(n){n.spawn(Sc(w.floors,w.up,n.slot.biome));for(let e=0;e<4;e++)Ba.spawn(it.set(n.slot.x,.5,n.slot.z),new L((Math.random()-.5)*3,3,(Math.random()-.5)*3),n.T.leaf[e%3],.8,1.1,{drag:1,floor:.04})}};function Yv(){Cn=12,w.frenzies++,Pe.frenzy=!0,ve.whoosh(!0,.8),ve.sparkle(),nt("GOLDEN TIMBER FRENZY! 2× speed, 3× value","bolt","#ffb81f")}function Fu(n,e){w.wood+=n,w.coins+=n,w.totalCoins+=n,w.totalLogs++,e&&(ve.tok(),Math.random()<.45&&ni.spawn(e,new L((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3),16764730,.8,.55,{floor:-99}))}function Cc(){const n=is(w.floors);w.floors++,w.maxFloorRun=Math.max(w.maxFloorRun,w.floors),w.bestFloor=Math.max(w.bestFloor,w.floors),Bi(w,yn(),"floors",1),w.floors===25&&(!w.bestTime25||w.runTime<w.bestTime25)&&(w.bestTime25=w.runTime,nt(`NEW SPEEDRUN RECORD to Floor 25: ${ki(w.runTime)}!`,"star","#3cc35a")),w.floors===100&&(!w.bestTime100||w.runTime<w.bestTime100)&&(w.bestTime100=w.runTime,nt(`NEW SPEEDRUN RECORD to Floor 100: ${ki(w.runTime)}!`,"star","#d89cff")),fs(),on.addFloor(),Vn.syncBiomes(w.floors),ve.snap();const e=on.topY();for(let i=0;i<16;i++){const s=Math.random()*Math.PI*2;za.spawn(it.set(Math.cos(s)*4,e-hn+.2,Math.sin(s)*4),new L(Math.cos(s)*4,.5+Math.random(),Math.sin(s)*4),16777215,.8+Math.random()*.6,.8,{drag:2.5,floor:-99})}for(let i=0;i<10;i++)ni.spawn(it.set(0,e,0),new L((Math.random()-.5)*8,5+Math.random()*5,(Math.random()-.5)*8),16767050,1.2,1,{floor:-99});Rn.spawn(`FLOOR ${w.floors}!`,it.set(0,e+1.5,0),"big",1.35),ft.shake&&(Sn=Math.max(Sn,.12)),ku("floor");const t=is(w.floors);t!==n&&(nt(`New Era: ${Wl[t]} Tower!`,"tower","#6aa8ff"),ve.whoosh(!0,.9));for(const i of cu)i.unlock===w.floors&&i.unlock>1&&(nt(`${i.name} gate opened!`,"tree","#3cc35a"),ve.whoosh(!0,.7));for(const i of P_)i.unlock===w.floors&&(nt(`Machine Built: ${i.name} — ${i.desc}!`,"gear","#ffb81f"),ve.whoosh(!0,.8));for(const i of L_)i.floor===w.floors&&(nt(`LANDMARK REACHED: ${i.name}! ${i.desc}`,"star","#37e2ff"),Xl());for(const i of ja)i.id!=="classic"&&(i.id==="cyber"&&w.floors===15||i.id==="royal"&&w.floors===40||i.id==="obsidian"&&w.floors===75)&&nt(`New Skin unlocked: ${i.name}! Equip in Workshop.`,"star","#a45cff");w.floors%10===0&&(Xl(),Wv()),w.floors===wr&&w.rebirths===0&&nt("Sky Rebirth unlocked! Earn Sky Gears for permanent upgrades.","skygear","#6aa8ff"),w.onboard===1&&$s(2),ds(),xn(w)}function ds(){for(const n of ya)if(!w.achievements[n.id]&&n.check(w)){w.achievements[n.id]=Date.now();const e=Math.max(50,yi()*30);w.coins+=e,w.totalCoins+=e,nt(`Achievement: ${n.name} (+${Mt(e)} coins)`,n.ic,"#ffb81f"),ve.buy()}}const Zl=["Fly beside a tree — your floating Mech Axe chops automatically! Move with WASD / arrows, joystick, or tap the ground.","Logs fly magnetically into the crane and build Floor 2 of your Sky Tower!","Every floor earns passive coins/sec. Open UPGRADES to boost power, speed & drones!","Collect glowing Golden Gear Orbs for Overclock, chain combos, and hit SPACE (Spin) when charged!"];function $s(n){w.onboard=n;const e=Ue("hint");if(!ft.hints||n>=Zl.length||bn!=="play"){e.classList.add("hidden");return}e.textContent=Zl[n],e.classList.remove("hidden"),e.style.animation="none",e.offsetWidth,e.style.animation="",n===3&&(ba=8)}function Ou(n){w=Object.assign(Rs(),n),Qn=!1,lr=0,Cn=0,an=0,Is=0,Kt=0,ss=0,cr=0,Et={state:"idle",cd:75,goal:8,cur:0,timer:0},Pe.frenzy=!1,Pe.overdrive=!1,fs(),on.setFloors(1),on.setAscended(w.starCores>0),Vn.syncBiomes(1);for(const e of Yn)e.spawn(Sc(w.floors,w.up,e.slot.biome),1,!1);Pe.pos.set(1.2,0,16),Nt=null,ve.rumble(),ve.whoosh(!0,1.1);for(let e=0;e<36;e++)ni.spawn(it.set(0,3,0),new L((Math.random()-.5)*14,6+Math.random()*10,(Math.random()-.5)*14),e%2?9425151:16777215,1.4,1.5,{floor:-99});Xl(),ds(),xn(w)}function Kv(){const n=yc(w.maxFloorRun);Ou({gears:w.gears+n,totalGears:Math.max(w.totalGears||0,w.gears)+n,rebirths:w.rebirths+1,starCores:w.starCores,ascensions:w.ascensions,skills:w.skills,skin:w.skin,trail:w.trail,blueprintStars:w.blueprintStars,questIdx:w.questIdx,bestTime25:w.bestTime25,bestTime100:w.bestTime100,maxCombo:w.maxCombo,overdrives:w.overdrives,eventsCleared:w.eventsCleared,rushesCleared:w.rushesCleared,orbsCollected:w.orbsCollected,totalLogs:w.totalLogs,totalTrees:w.totalTrees,totalCoins:w.totalCoins,bestFloor:w.bestFloor,playTime:w.playTime,treesByType:w.treesByType,frenzies:w.frenzies,chops:w.chops,achievements:w.achievements,daily:w.daily,dailyContracts:w.dailyContracts,boostUntil:w.boostUntil,onboard:Math.max(w.onboard,4)}),nt(`Sky Rebirth! +${n} Sky Gears — spend them in the Sky Gear Shop!`,"skygear","#6aa8ff")}function Zv(){const n=bc(w.maxFloorRun);n<=0||(Ou({gears:0,totalGears:0,rebirths:w.rebirths,starCores:(w.starCores||0)+n,ascensions:(w.ascensions||0)+1,skills:w.skills,skin:w.skin,trail:w.trail,blueprintStars:w.blueprintStars+2,questIdx:w.questIdx,bestTime25:w.bestTime25,bestTime100:w.bestTime100,maxCombo:w.maxCombo,overdrives:w.overdrives,eventsCleared:w.eventsCleared,rushesCleared:w.rushesCleared,orbsCollected:w.orbsCollected,totalLogs:w.totalLogs,totalTrees:w.totalTrees,totalCoins:w.totalCoins,bestFloor:w.bestFloor,playTime:w.playTime,treesByType:w.treesByType,frenzies:w.frenzies,chops:w.chops,achievements:w.achievements,daily:w.daily,dailyContracts:w.dailyContracts,boostUntil:w.boostUntil,onboard:Math.max(w.onboard,4)}),nt(`ORBITAL ASCENSION! +${n} Starlight Core(s) → ×${Ge.starMult.toFixed(1)} GLOBAL MULTIPLIER!`,"star","#d89cff"))}function Jv(n){mt.yaw-=vn.orbitDX*.0055,mt.pitch+=vn.orbitDY*.004,vn.orbitDX=0,vn.orbitDY=0,mt.pitch=Os.clamp(mt.pitch,.08,1.38);const e=si?65+on.topY()*.55:42;mt.dist=Os.clamp(mt.dist*(1+vn.zoom*.09),6,e),vn.zoom=0;let t;if(bn==="title")dd+=n*.14,mt.yaw=.28+Math.sin(dd)*.42,t=it.set(0,Math.min(on.topY()*.45,26)+2.2,8.5);else if(si){const s=Vl(Math.min(w.floors,Ha))+1.5;ua+=(s-ua)*Math.min(1,n*4.5),t=it.set(0,ua,0),mt.yaw+=n*.12,on.elevator.position.y=Math.max(.6,ua-1.5)}else t=it.set(Pe.pos.x,1.6,Pe.pos.z),on.elevator.position.y+=(.6-on.elevator.position.y)*Math.min(1,n*1.5);mt.focus.lerp(t,Math.min(1,n*(si?4:7)));const i=Math.cos(mt.pitch);Qt.position.set(mt.focus.x+Math.sin(mt.yaw)*i*mt.dist,mt.focus.y+Math.sin(mt.pitch)*mt.dist,mt.focus.z+Math.cos(mt.yaw)*i*mt.dist),Qt.position.y<1&&(Qt.position.y=1),Qt.lookAt(mt.focus),Sn>.001&&(Qt.position.x+=(Math.random()-.5)*Sn,Qt.position.y+=(Math.random()-.5)*Sn,Sn*=Math.pow(.002,n))}function Qv(){for(;vn.taps.length;){const n=vn.taps.shift();if(bn!=="play"||Si())continue;ud.set(n.x/innerWidth*2-1,-(n.y/innerHeight)*2+1),Jo.setFromCamera(ud,Qt);const e=Jo.intersectObjects(Ru,!1).filter(i=>i.object.userData.tree&&i.object.userData.tree.alive);if(e.length){Nt={tree:e[0].object.userData.tree},Pe.marker.visible=!1,si&&Tr(!1);continue}const t=new L;Jo.ray.intersectPlane(zv,t)&&Math.hypot(t.x,t.z)<Ut-1.5&&(Nt={point:t},Pe.marker.position.set(t.x,.07,t.z),Pe.marker.visible=!0,si&&Tr(!1))}}function jv(n,e){const t=e?vn.getMove():{x:0,y:0},i=it.set(0,0,0);if(t.x||t.y){Nt=null,Pe.marker.visible=!1;const l=-Math.sin(mt.yaw),c=-Math.cos(mt.yaw),d=Math.cos(mt.yaw),m=-Math.sin(mt.yaw);i.set(d*t.x+l*t.y,0,m*t.x+c*t.y),si&&Tr(!1)}else if(Nt&&e){const l=Nt.tree?Nt.tree.slot.x:Nt.point.x,c=Nt.tree?Nt.tree.slot.z:Nt.point.z,d=l-Pe.pos.x,m=c-Pe.pos.z,f=Math.hypot(d,m),u=Nt.tree?Nt.tree.radius+Math.min(Ge.reach*.7,2.6):.3;Nt.tree&&!Nt.tree.alive?Nt=null:f>u?i.set(d/f,0,m/f).multiplyScalar(Math.min(1,(f-u)*1.5+.3)):Nt.point&&(Nt=null,Pe.marker.visible=!1)}const s=10.2*(Cn>0?1.15:1)*(Kt>0?1.25:1);Pe.vel.lerp(i.multiplyScalar(s),Math.min(1,n*11)),Pe.pos.addScaledVector(Pe.vel,n);const r=hu[w.trail];r&&r.id!=="none"&&Pe.vel.lengthSq()>4&&Math.random()<.45&&ni.spawn(Ts.set(Pe.pos.x,.8+Math.random()*.5,Pe.pos.z),new L((Math.random()-.5)*1.2,1.4,(Math.random()-.5)*1.2),r.color,.65,.45,{floor:-99,grav:0});for(const l of Yn){if(!l.alive)continue;const c=Pe.pos.x-l.slot.x,d=Pe.pos.z-l.slot.z,m=Math.hypot(c,d),f=l.radius+.55;m<f&&m>1e-4&&(Pe.pos.x=l.slot.x+c/m*f,Pe.pos.z=l.slot.z+d/m*f)}const a=Math.hypot(Pe.pos.x,Pe.pos.z);a<8.9&&(Pe.pos.x*=8.9/a,Pe.pos.z*=8.9/a);const o=Math.hypot(Pe.pos.x-9.2,Pe.pos.z+9.2);o<2.2&&(Pe.pos.x=9.2+(Pe.pos.x-9.2)/o*2.2,Pe.pos.z=-9.2+(Pe.pos.z+9.2)/o*2.2),a>Ut-2&&(Pe.pos.x*=(Ut-2)/a,Pe.pos.z*=(Ut-2)/a)}function eM(n){const e=qv();Jt=e[0]||null;const t=Gn.active&&Gn.landed&&Math.hypot(Gn.pos.x-Pe.pos.x,Gn.pos.z-Pe.pos.z)<=Ge.reach+1,i=Ge.swingRate*(Cn>0?2:1)*(Kt>0?2.5:1),s=Ge.damage*(es()?2:1);if($o-=n,mi&&(mi.t-=n,mi.t<=0)){for(const r of mi.targets)Kl(r,s,Pe.pos,!0);mi.crate&&Gn.hit(s)?hd(Gn.pos):mi.crate&&ve.chop(1,an),mi=null}if((Jt||t)&&$o<=0&&!mi){const r=1/i;$o=r;const a=Kt>0?e:e.slice(0,Ge.cleave);if(Ge.tier.id==="axe"&&Kt<=0){const o=Math.min(.55,r*.95);Pe.startSwing(o),mi={t:o*.64,targets:a,crate:t}}else{for(const o of a)Kl(o,s,Pe.pos,!0);t&&(Gn.hit(s)?hd(Gn.pos):ve.chop(1,an)),Pe.flashSlash()}}Pe.cutting=!!(Jt||t)}function Tr(n=!si){if(si=n,Ue("btn-view").querySelector("span").textContent=n?"Exit View":"Tower",Ue("view-ctrl").classList.toggle("hidden",!n),n){Ha=w.floors;const e=Ue("view-slider");e.max=Math.max(1,w.floors),e.value=w.floors,Ue("view-floor-lbl").textContent="F"+w.floors,mt.dist=Math.max(mt.dist,24),mt.pitch=.28,ve.ratchet(6)}else ao(!1),mt.dist=15,mt.pitch=.48}function ao(n){so=n;for(const e of["res","topright","status","quest-pill","rush-pill","hint","actions","view-ctrl"]){const t=n||e==="view-ctrl"&&!si||e==="rush-pill"&&Et.state==="idle"||e==="hint"&&(w.onboard>=Zl.length||!ft.hints);Ue(e).classList.toggle("hidden",t)}Ue("btn-unhide").classList.toggle("hidden",!n)}function ku(n){const e=n==="floor"?Ue("floor").closest(".chip"):Ue("coins").closest(".chip");e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse")}function Bu(){return no(w,yn()).some((e,t)=>!w.dailyContracts.claimed[t]&&(w.dailyContracts.prog[t]||0)>=e.goal)}function tM(){Ue("coins").textContent=Mt(w.coins),Ue("cps").textContent="+"+Mt(yi())+"/s";const n=br(w.floors+1);Ue("wood").textContent=Qn?"Building…":`${Mt(w.wood)} / ${Mt(n)}`,Ue("wood-fill").style.width=(Qn?100:Math.min(100,w.wood/n*100))+"%",Ue("floor").textContent="Floor "+w.floors;const e=B_(w.floors);Ue("style").textContent=e?`${Wl[is(w.floors)]} · Next: F${e.floor} ${e.label}`:`${Wl[is(w.floors)]} Era`;const t=mu(w),i=Ue("quest-pill");i.classList.toggle("ready",t.done);const s=t.done?`${wt(t.ic)}<span>${t.text}</span><span class="q-rew">CLAIM +${Mt(t.reward)}!</span>`:`${wt(t.ic)}<span>${t.text}</span><span class="q-prog">${t.curVal}/${t.goal}</span><span class="q-rew">+${Mt(t.reward)}</span>`;i._h!==s&&(i.innerHTML=s,i._h=s);const r=Ue("rush-pill");if(Et.state==="idle"||so)r.classList.add("hidden");else{r.classList.remove("hidden"),r.classList.toggle("active",Et.state==="active");const p=Et.state==="offer"?`${wt("bolt")}<span>TIMBER RUSH: Fell ${Et.goal} trees in 45s → +1 Floor!</span>`:`${wt("bolt")}<span>RUSH: ${Et.cur}/${Et.goal} trees · ${Math.ceil(Et.timer)}s left</span>`;r._h!==p&&(r.innerHTML=p,r._h=p)}let a=`<div class="stat-chip">${wt(Ge.tier.id==="axe"?"axe":Ge.tier.id==="chainsaw"?"saw":"plasma")} ${Ge.tier.name}</div>`;if(an>=2&&(a+=`<div class="stat-chip combo">COMBO ×${an} (${Lu().toFixed(1)}×)</div>`),ss>0&&(a+=`<div class="stat-chip overclock">OVERCLOCK ${Math.ceil(ss)}s</div>`),es()){const p=Math.ceil((w.boostUntil-Date.now())/1e3);a+=`<div class="stat-chip boost">2× BOOST ${Math.floor(p/60)}:${String(p%60).padStart(2,"0")}</div>`}Cn>0&&(a+=`<div class="stat-chip frenzy">FRENZY ${Math.ceil(Cn)}s</div>`),(w.gears>0||w.totalGears>0)&&(a+=`<div class="stat-chip">${wt("skygear")} ${w.gears} (×${Ge.gearMult.toFixed(1)})</div>`),w.starCores>0&&(a+=`<div class="stat-chip star">${wt("star")} ${w.starCores} (×${Ge.starMult.toFixed(1)})</div>`);const o=Ue("status");o._last!==a&&(o.innerHTML=a,o._last=a);const l=Ue("btn-overdrive"),c=ii>=100&&Kt<=0;l.disabled=!c,l.classList.toggle("ready",c),Ue("od-fill").style.height=(Kt>0?Kt/6*100:ii)+"%",l.querySelector("span").textContent=Kt>0?`Spin ${Math.ceil(Kt)}s`:c?"SPIN!":`Spin ${Math.floor(ii)}%`;const d=qs.some(p=>w.up[p.id]<p.max&&eo(p.id,w.up[p.id])<=w.coins)||Pr.some(p=>(w.skills[p.id]||0)<p.max&&Mc(p.id,w.skills[p.id]||0)<=w.gears);Ue("up-badge").classList.toggle("hidden",!d),Ue("daily-badge").classList.toggle("hidden",!(Rr()||Bu()));const m=Ue("btn-floor");m.disabled=Qi>0||Qn,m.querySelector("span").textContent=Qi>0?`${Math.ceil(Qi)}s`:"+1 Floor";const f=Ue("btn-rebirth"),u=yc(w.maxFloorRun),g=bc(w.maxFloorRun);f.disabled=u<=0&&g<=0&&w.gears<=0&&w.rebirths<=0,f.querySelector("span").textContent=g>0?`Ascend +${g}`:u>0?`Rebirth +${u}`:`Rebirth F${wr}`;const _=Ue("btn-boost");if(_.querySelector("span").textContent=es()?"+3m":"2× Boost",_.disabled=es()&&w.boostUntil-Date.now()>9*6e4,si){const p=Ue("view-slider");+p.max<w.floors&&(p.max=w.floors)}}function nM(){const n=Ue("tree-hp");if(!Jt||bn!=="play"||!Jt.alive||Jt.hp>=Jt.maxHp||so){n.style.display="none";return}if(it.set(Jt.slot.x,Jt.top+.8,Jt.slot.z).project(Qt),it.z>1){n.style.display="none";return}n.style.display="block",n.style.left=(it.x*.5+.5)*innerWidth+"px",n.style.top=(-it.y*.5+.5)*innerHeight+"px",n.firstElementChild.style.width=Math.max(0,Jt.hp/Jt.maxHp*100)+"%"}function iM(){Tv(),vn.reset()}function sM(){bn==="play"&&Mu()}function wi(n,e,t={}){ve.click();const i=Si(),s=kv(n,e,{...t,onClose:()=>{t.onClose&&t.onClose(),sM()}});return i||iM(),s}function Qo(n,e){const t=zs({...w,up:{...w.up,[n]:e}});switch(n){case"power":return`${Mt(t.damage)} dmg · ${t.tier.name}`;case"speed":return`${t.swingRate.toFixed(2)} swings/s`;case"cleave":return`${t.cleave} tree${t.cleave>1?"s":""}/swing`;case"magnet":return`${t.reach.toFixed(1)} m reach`;case"drones":return`${t.drones} drone${t.drones===1?"":"s"}`;case"crane":return`${t.buildTime.toFixed(2)}s · ×${t.incomeMult.toFixed(2)}`;case"quality":return`×${Mt(t.valueMult/t.gearMult/t.starMult)} log value`;case"crystal":return`+${(e*1.1).toFixed(1)} Crystal wt`;case"golden":return`${(t.frenzyChance*100).toFixed(0)}% frenzy`}return""}const rM={power:"axe",speed:"bolt",cleave:"cleave",magnet:"magnet",drones:"drone",crane:"crane",quality:"log",crystal:"crystal",golden:"golden"};function Wa(n=ji){ji=n,wi("Workshop",`
    <div class="modal-tabs">
      <div class="seg" id="shop-tabs">
        <button data-t="upgrades">Upgrades</button>
        <button data-t="gears">Sky Gears</button>
        <button data-t="skins">Skins &amp; Trails</button>
      </div>
      <div id="shop-right" style="display:flex;align-items:center;gap:10px"></div>
    </div>
    <div id="shop-content"></div>`).querySelectorAll("#shop-tabs button").forEach(t=>t.onclick=()=>{ji=t.dataset.t,ve.click(),Ar()}),Ar()}function Ar(){const n=Ue("shop-content");if(!n)return;document.querySelectorAll("#shop-tabs button").forEach(t=>t.classList.toggle("on",t.dataset.t===ji));const e=Ue("shop-right");ji==="upgrades"?(e.innerHTML=`<div class="seg" id="buy-mode"><button data-m="1">1×</button><button data-m="10">10×</button><button data-m="max">Max</button></div><span style="font-weight:900;display:flex;gap:5px;align-items:center">${wt("coin")}<span id="up-coins">${Mt(w.coins)}</span></span>`,e.querySelectorAll("#buy-mode button").forEach(t=>t.onclick=()=>{Us=t.dataset.m==="max"?1/0:+t.dataset.m,ve.click(),Xa()}),n.innerHTML=`<div class="up-grid" id="up-grid">${qs.map(t=>`
      <div class="up-card" data-id="${t.id}">
        <div class="top"><div class="uico">${wt(rM[t.id])}</div><div><h3>${t.name}</h3><div class="lv"></div></div></div>
        <div class="desc">${t.desc}</div>
        <div class="eff"></div>
        <button class="buy" data-id="${t.id}"></button>
      </div>`).join("")}</div>`,n.querySelectorAll(".buy").forEach(t=>t.onclick=()=>aM(t.dataset.id)),Xa()):ji==="gears"?(e.innerHTML=`<span style="font-weight:900;display:flex;gap:5px;align-items:center">${wt("skygear")} ${w.gears} Gears · Passive ×${Ge.gearMult.toFixed(1)}</span>`,n.innerHTML=`<p style="font-size:13px;color:var(--muted)">Spending Sky Gears keeps your passive ×${Ge.gearMult.toFixed(1)} multiplier permanently intact! Offline Vault: ${Ge.vaultHours}h (${Math.round(Ge.vaultYield*100)}% yield).</p>
      <div class="up-grid">${Pr.map(t=>{const i=w.skills[t.id]||0,s=i>=t.max,r=Mc(t.id,i),a=!s&&w.gears>=r;return`<div class="up-card ${a?"can":""}">
          <div class="top"><div class="uico">${wt(t.ic)}</div><div><h3>${t.name}</h3><div class="lv">Rank ${i} / ${t.max}</div></div></div>
          <div class="desc">${t.desc}</div>
          <button class="buy gear ${s?"maxed":""}" data-gid="${t.id}" ${a?"":"disabled"}>${s?"MAXED":`${wt("skygear")} ${r} Gears`}</button>
        </div>`}).join("")}</div>`,n.querySelectorAll("[data-gid]").forEach(t=>t.onclick=()=>oM(t.dataset.gid))):(e.innerHTML=`<span style="font-weight:900;font-size:13px;display:flex;align-items:center;gap:4px">${wt("star")} ${w.blueprintStars||0} Blueprint Stars</span>`,n.innerHTML=`<div class="up-grid">${ja.map(t=>{const i=t.check(w),s=w.skin===t.id,r="#"+t.accent.toString(16).padStart(6,"0"),a="#"+t.blade.toString(16).padStart(6,"0");return`<div class="up-card ${s?"equipped":i?"can":""}">
        <div class="top"><div class="swatch" style="background:linear-gradient(135deg,${a},${r})"></div><div><h3>${t.name}</h3><div class="lv">${i?"Skin Unlocked":t.unlockText}</div></div></div>
        <div class="desc">${t.desc}</div>
        <button class="buy ${s?"maxed":""}" data-sk="${t.id}" ${i&&!s?"":"disabled"}>${s?"EQUIPPED":i?"EQUIP":"LOCKED"}</button>
      </div>`}).join("")}${uu.map(t=>{const i=(w.blueprintStars||0)>=t.cost,s=(w.trail||"none")===t.id,r="#"+t.color.toString(16).padStart(6,"0");return`<div class="up-card ${s?"equipped":i?"can":""}">
        <div class="top"><div class="swatch" style="background:radial-gradient(circle,${r},#222)"></div><div><h3>${t.name} Trail</h3><div class="lv">${i?"Trail Unlocked":`${t.cost} Blueprint Stars`}</div></div></div>
        <div class="desc">${t.desc}</div>
        <button class="buy ${s?"maxed":""}" data-tr="${t.id}" ${i&&!s?"":"disabled"}>${s?"EQUIPPED":i?"EQUIP":"LOCKED"}</button>
      </div>`}).join("")}</div>`,n.querySelectorAll("[data-sk]").forEach(t=>t.onclick=()=>{w.skin=t.dataset.sk,Ac(),ve.buy(),xn(w),Ar()}),n.querySelectorAll("[data-tr]").forEach(t=>t.onclick=()=>{w.trail=t.dataset.tr,ve.buy(),xn(w),Ar()}))}function Xa(){const n=Ue("up-grid");if(!n)return;const e=Ue("up-coins");e&&(e.textContent=Mt(w.coins)),document.querySelectorAll("#buy-mode button").forEach(t=>t.classList.toggle("on",(t.dataset.m==="max"?1/0:+t.dataset.m)===Us));for(const t of qs){const i=n.querySelector(`[data-id="${t.id}"]`),s=w.up[t.id],r=s>=t.max;let{n:a,total:o}=pu(t.id,s,Us,w.coins);Us===1/0&&a===0&&!r&&(a=1,o=eo(t.id,s));const l=!r&&a>0&&o<=w.coins;i.classList.toggle("can",l),i.querySelector(".lv").textContent=`Lv ${s} / ${t.max}`,i.querySelector(".eff").textContent=r?Qo(t.id,s):`${Qo(t.id,s)} → ${Qo(t.id,Math.min(t.max,s+Math.max(1,a)))}`;const c=i.querySelector(".buy");c.disabled=!l,c.classList.toggle("maxed",r);const d=r?"MAXED":`${wt("coin")} ${Mt(o)} ${a>1?`<small>(+${a})</small>`:""}`;c._h!==d&&(c.innerHTML=d,c._h=d)}}function aM(n){const e=yr[n],t=w.up[n];let{n:i,total:s}=pu(n,t,Us,w.coins);if(Us===1/0&&i===0&&(i=1,s=eo(n,t)),i<=0||s>w.coins||t>=e.max){ve.deny();return}const r=Ge.tier.id;w.coins-=s,w.up[n]+=i,fs(),ve.buy(),Ge.tier.id!==r&&(nt(`${Ge.tier.name} unlocked!`,Ge.tier.id==="chainsaw"?"saw":"plasma","#ff8a1a"),ve.whoosh(!0,.6)),w.onboard===2&&$s(3),ds(),Xa(),xn(w)}function oM(n){const e=fu[n],t=w.skills[n]||0,i=Mc(n,t);if(t>=e.max||w.gears<i){ve.deny();return}w.gears-=i,w.skills[n]=t+1,fs(),ve.buy(),nt(`${e.name} Rank ${t+1} unlocked!`,e.ic,"#6aa8ff"),xn(w),Ar()}function Pc(){const n=wi("Settings",`
    <div class="row">Sound effects <input type="range" id="s-sfx" min="0" max="1" step="0.05" value="${ft.sfx}"></div>
    <div class="row">Ambience (wind) <input type="range" id="s-amb" min="0" max="1" step="0.05" value="${ft.amb}"></div>
    <div class="row">Theme <div class="seg" id="s-theme"><button data-v="light">Light</button><button data-v="dark">Dark</button></div></div>
    <div class="row">Graphics <div class="seg" id="s-q"><button data-v="auto">Auto</button><button data-v="low">Low</button><button data-v="medium">Med</button><button data-v="high">High</button></div></div>
    <div class="row">Camera sensitivity <input type="range" id="s-sens" min="0.3" max="2" step="0.1" value="${ft.sens}"></div>
    <div class="row">Screen shake <div class="seg" id="s-shake"><button data-v="1">On</button><button data-v="0">Off</button></div></div>
    <div class="row">Tutorial hints <div class="seg" id="s-hints"><button data-v="1">On</button><button data-v="0">Off</button></div></div>
    <p class="justify" style="margin-top:10px;color:var(--muted);font-size:12.5px">Save status: Auto-Save Active (${Mv()==="disabled"?"Local Storage":"CrazyGames Cloud Sync"}). Controls: WASD/Arrows, drag orbit, scroll zoom, click to move, Space = Overdrive Spin, U = Workshop, V = Tower View.</p>
    <button class="big-btn danger" id="s-reset">Reset all progress</button>`),e=(t,i,s)=>{const r=n.querySelector(t),a=()=>r.querySelectorAll("button").forEach(o=>o.classList.toggle("on",o.dataset.v===String(i())));r.querySelectorAll("button").forEach(o=>o.onclick=()=>{s(o.dataset.v),ve.click(),a(),ca(ft)}),a()};n.querySelector("#s-sfx").oninput=t=>{ft.sfx=+t.target.value,ve.sfxVol=ft.sfx,ve.applyVolumes(),ca(ft)},n.querySelector("#s-sfx").onchange=()=>ve.chop(1,0),n.querySelector("#s-amb").oninput=t=>{ft.amb=+t.target.value,ve.ambVol=ft.amb,ve.applyVolumes(),ca(ft)},n.querySelector("#s-sens").oninput=t=>{ft.sens=+t.target.value,vn.sensitivity=ft.sens,ca(ft)},e("#s-theme",()=>ft.theme,t=>{ft.theme=t,document.body.className=t==="dark"?"theme-dark":"theme-light"}),e("#s-q",()=>ft.quality,t=>{ft.quality=t,lM()}),e("#s-shake",()=>ft.shake?"1":"0",t=>{ft.shake=t==="1"}),e("#s-hints",()=>ft.hints?"1":"0",t=>{ft.hints=t==="1",$s(w.onboard)}),n.querySelector("#s-reset").onclick=()=>{const t=wi("Reset progress?",`<p class="justify">This permanently deletes your tower, upgrades, Sky Gears, Starlight Cores and achievements. This cannot be undone.</p>
      <div class="btn-row"><button class="big-btn grey" id="r-no">Cancel</button><button class="big-btn danger" id="r-yes">Delete</button></div>`,{small:!0});t.querySelector("#r-no").onclick=()=>bi(),t.querySelector("#r-yes").onclick=()=>{Iv(),ro=!0,location.reload()}}}function lM(){zn=Tu(),mn.setPixelRatio(zn.pr),mn.setSize(innerWidth,innerHeight),mn.shadowMap.enabled!==zn.shadows&&(mn.shadowMap.enabled=zn.shadows,Vn.sun.castShadow=zn.shadows,cn.traverse(n=>{n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(e=>e.needsUpdate=!0)})),Vn.sun.shadow.map&&Vn.sun.shadow.mapSize.x!==zn.shadowSize&&(Vn.sun.shadow.mapSize.set(zn.shadowSize,zn.shadowSize),Vn.sun.shadow.map.dispose(),Vn.sun.shadow.map=null)}function zu(){const n=wi("About",`
    <div class="big-num" style="font-size:21px">${wt("tower")} Chop &amp; Build the Sky Tower 3D</div>
    <p>Pilot a floating mechanical tool across a vibrant blocky island of four biomes and four buildable island machines. Carve voxel bites out of chunky trees, collect Golden Gear Orbs for Sawmill Overclock, chain combos, unleash 360° Overdrive Spins, and climb past 4 colossal Sky Landmarks up to the Orbital Space Station at Floor 100!</p>
    <p>Complete rotating Daily Contracts for Blueprint Stars, unlock tool skins and trail VFX, expand your Offline Clockwork Vault, and ascend with Sky Gears &amp; Starlight Cores. All sound effects are procedurally synthesized foley with zero music.</p>
    <p style="color:var(--muted);font-size:12.5px">Version 3.0 · Built with Three.js · Local auto-save.</p>
    <div class="btn-row"><button class="big-btn" id="a-rate">${wt("star")} Rate</button><button class="big-btn sky" id="a-share">${wt("share")} Share</button></div>`);n.querySelector("#a-rate").onclick=()=>nt("Thank you! Rate us with the thumbs-up below the game window.","star"),n.querySelector("#a-share").onclick=async()=>{let e=Pv({floor:String(w.bestFloor)});try{e&&e.then&&(e=await e)}catch{e=null}if(e&&navigator.clipboard)try{await navigator.clipboard.writeText(e),nt("Invite link copied — share it with friends!","share");return}catch{}nt(`I built a ${w.bestFloor}-floor Sky Tower in Chop & Build 3D!`,"share")}}function Lc(){const n=ya.filter(e=>w.achievements[e.id]).length;wi(`Achievements ${n}/${ya.length}`,`<div class="ach-list">${ya.map(e=>`
    <div class="ach ${w.achievements[e.id]?"done":""}">${wt(e.ic)}<div><b>${e.name}</b><small>${e.desc}</small></div></div>`).join("")}</div>`)}function Rr(){return w.daily.last!==yn()}function pd(n){return Math.max(100*n,yi()*90*n+br(w.floors+1)*.5*n)}function Gu(n=Bu()&&!Rr()?"contracts":"streak"){Va=n,wi("Daily Rewards & Contracts",`
    <div class="modal-tabs">
      <div class="seg" id="daily-tabs">
        <button data-t="streak">7-Day Streak</button>
        <button data-t="contracts">Daily Contracts</button>
      </div>
      <span style="font-weight:900;font-size:13px;display:flex;align-items:center;gap:4px">${wt("star")} ${w.blueprintStars||0} Stars</span>
    </div>
    <div id="daily-content"></div>`).querySelectorAll("#daily-tabs button").forEach(t=>t.onclick=()=>{Va=t.dataset.t,ve.click(),qa()}),qa()}function qa(){const n=Ue("daily-content");if(n)if(document.querySelectorAll("#daily-tabs button").forEach(e=>e.classList.toggle("on",e.dataset.t===Va)),Va==="streak"){const e=new Date;e.setDate(e.getDate()-1);const t=Rr(),i=t?w.daily.last===yn(e)?w.daily.streak+1:1:w.daily.streak,s=(i-1)%7+1;n.innerHTML=`<p class="justify">Return each day to grow your streak. Day 7 also awards a free 5-minute 2× Boost! Your Offline Clockwork Vault stores up to ${Ge.vaultHours}h of passive tower coins.</p>
      <div class="daily-grid">${[1,2,3,4,5,6,7].map(r=>`<div class="day ${r<s||!t&&r===s?"got":""} ${t&&r===s?"today":""}">Day ${r}${wt(r===7?"gift":"coin")}${Mt(pd(r))}</div>`).join("")}</div>
      <button class="big-btn" id="d-claim" ${t?"":"disabled"}>${t?`Claim Day ${s}`:"Come back tomorrow!"}</button>`,n.querySelector("#d-claim").onclick=()=>{if(!Rr())return;const r=pd(s);w.coins+=r,w.totalCoins+=r,w.daily={last:yn(),streak:i},s===7&&(w.boostUntil=Math.max(Date.now(),w.boostUntil)+5*6e4),ve.buy(),nt(`Daily reward: +${Mt(r)} coins`,"gift","#3cc35a"),ds(),xn(w),qa()}}else{const e=no(w,yn()),t=Math.ceil(Math.max(150,yi()*95));n.innerHTML=`<p class="justify">Complete today's 3 rotating contracts to earn bonus coins and <b>Blueprint Stars</b> — spend stars in Workshop → Skins &amp; Trails for permanent Trail VFX!</p>
      <div class="up-grid">${e.map((i,s)=>{const r=w.dailyContracts.prog[s]||0,a=w.dailyContracts.claimed[s],o=r>=i.goal;return`<div class="up-card ${o&&!a?"can":""}">
          <div class="top"><div class="uico">${wt(i.ic)}</div><div><h3>${i.text}</h3><div class="lv">${r} / ${i.goal}</div></div></div>
          <div class="eff">+${Mt(t)} coins · +1 Blueprint Star</div>
          <button class="buy ${a?"maxed":""}" data-ci="${s}" ${o&&!a?"":"disabled"}>${a?"CLAIMED":o?"CLAIM!":`${Math.round(r/i.goal*100)}%`}</button>
        </div>`}).join("")}</div>`,n.querySelectorAll("[data-ci]").forEach(i=>i.onclick=()=>{const s=+i.dataset.ci;w.dailyContracts.claimed[s]||(w.dailyContracts.prog[s]||0)<e[s].goal||(w.dailyContracts.claimed[s]=!0,w.coins+=t,w.totalCoins+=t,w.blueprintStars=(w.blueprintStars||0)+1,ve.buy(),nt(`Daily Contract claimed! +${Mt(t)} coins & +1 Blueprint Star!`,"star","#3cc35a"),xn(w),qa())})}}async function cM(){if(!await Er()){nt("Ad unavailable right now — try again soon.","tv");return}w.boostUntil=Math.max(Date.now(),w.boostUntil)+3*6e4,ve.whoosh(!0,.7),nt("2× Chop & Coin Boost active for 3 minutes!","bolt","#a45cff"),xn(w)}async function fM(){if(!(Qn||Qi>0)){if(!await Er()){nt("Ad unavailable right now — try again soon.","tv");return}Qi=90,Cc(),nt("Bonus floor constructed!","tower","#a45cff")}}function dM(){const n=yc(w.maxFloorRun),e=bc(w.maxFloorRun);if(n<=0&&e<=0){if(w.gears>0||w.rebirths>0){Wa("gears");return}nt(`Reach Floor ${wr} to unlock Sky Rebirth.`,"skygear");return}const t=Math.max(w.totalGears||0,w.gears)+n,i=e>0?`<button class="big-btn ad" id="rb-asc">${wt("star")} Orbital Ascension (+${e} Starlight Core → ×${Math.pow(2.5,(w.starCores||0)+e).toFixed(1)}!)</button>`:"",s=wi("Sky Rebirth & Ascension",`
    <div class="big-num">${wt("skygear")} +${n} Sky Gears</div>
    <p class="justify">Trade your ${w.floors}-floor tower for permanent Sky Gears! Every earned gear boosts all income by +20%, and spending gears in the Sky Gear Shop never lowers that multiplier.</p>
    <p class="center" style="font-weight:900">Gear Multiplier: ×${Ge.gearMult.toFixed(1)} → ×${(1+.2*t).toFixed(1)}</p>
    <p class="center" style="color:var(--muted);font-size:12.5px">Run Time: ${ki(w.runTime)} · Best F25: ${ki(w.bestTime25)} · Best F100: ${ki(w.bestTime100)}</p>
    ${i}
    <div class="btn-row"><button class="big-btn grey" id="rb-shop">Gear Shop</button><button class="big-btn sky" id="rb-yes">${wt("cloud")} Rebirth!</button></div>`,{small:!0});s.querySelector("#rb-shop").onclick=()=>Wa("gears"),s.querySelector("#rb-yes").onclick=async()=>{bi(),await Er(),Kv()};const r=s.querySelector("#rb-asc");r&&(r.onclick=async()=>{bi(),await Er(),Zv()})}function Jl(){const n=F_(w.floors),e=O_(w.floors),t=n?Math.min(100,Math.round(w.floors/n.from*100)):100,i=e?Math.min(100,Math.round(w.floors/e.unlock*100)):100,s=wi("Tower Overview",`
    <div class="big-num" style="font-size:20px">${wt("tower")} Floor ${w.floors} · ${Mt(yi())} coins/s</div>
    <p class="center" style="color:var(--muted);font-size:12.5px">Best Floor ${w.bestFloor} · Run ${ki(w.runTime)} · Best F25: ${ki(w.bestTime25)} · Best F100: ${ki(w.bestTime100)}</p>
    <div class="mile-box">
      <div class="mile-row"><span>Next Era: ${n?n.name:"Orbital Complete!"}</span><span>${n?`F${w.floors}/${n.from}`:"MAX"}</span></div>
      <div class="mile-bar"><i style="width:${t}%"></i></div>
      <div class="mile-row"><span>Next Tree: ${e?e.name:"All Trees Unlocked!"}</span><span>${e?`F${w.floors}/${e.unlock}`:"MAX"}</span></div>
      <div class="mile-bar"><i style="width:${i}%"></i></div>
      <div class="mile-row"><span>Offline Clockwork Vault</span><span>${Ge.vaultHours}h cap (${Math.round(Ge.vaultYield*100)}% yield)</span></div>
    </div>
    <button class="big-btn" id="p-resume">${wt("play")} Resume</button>
    <div class="btn-row"><button class="big-btn grey" id="p-set">Settings</button><button class="big-btn grey" id="p-ach">Achievements</button><button class="big-btn grey" id="p-about">About</button></div>`,{small:!0});s.querySelector("#p-resume").onclick=()=>bi(),s.querySelector("#p-set").onclick=()=>Pc(),s.querySelector("#p-ach").onclick=()=>Lc(),s.querySelector("#p-about").onclick=()=>zu()}let $a=0,Ql=0;function Hu(){if(!Oa)return;const n=Ge.vaultHours*3600,e=Math.min(n,Math.max(0,(Date.now()-w.lastSave)/1e3));e>60&&($a=Math.floor(to(w.floors,Ge.incomeMult)*e*Ge.vaultYield)),Ql=e}Hu();function uM(n){const e=$a;$a=0;const t=Math.floor(Ql/3600),i=Math.floor(Ql%3600/60),s=wi("Offline Clockwork Vault",`
    <p class="justify">While you were away for ${t?t+"h ":""}${i}m (Vault cap: ${Ge.vaultHours}h), your Sky Tower stored passive coins for you!</p>
    <div class="big-num">${wt("coin")} ${Mt(e)}</div>
    <button class="big-btn ad" id="o-2x">${wt("tv")} Collect 2× (${Mt(e*2)})</button>
    <button class="big-btn grey" id="o-1x">Collect</button>`,{small:!0,onClose:()=>{r||a(1),n&&n()}});let r=!1;const a=o=>{r||(r=!0,w.coins+=e*o,w.totalCoins+=e*o,ve.buy(),nt(`+${Mt(e*o)} offline coins`,"coin","#3cc35a"),xn(w))};s.querySelector("#o-1x").onclick=()=>{a(1),bi()},s.querySelector("#o-2x").onclick=async()=>{const o=await Er();a(o?2:1),bi()}}Ue("btn-upgrades").onclick=()=>Wa("upgrades");Ue("btn-overdrive").onclick=()=>Iu();Ue("btn-view").onclick=()=>{ve.click(),Tr()};Ue("view-slider").oninput=n=>{Ha=+n.target.value,Ue("view-floor-lbl").textContent="F"+Ha};Ue("btn-photo").onclick=()=>{ve.click(),ao(!0)};Ue("btn-unhide").onclick=()=>{ve.click(),ao(!1)};Ue("btn-boost").onclick=()=>{ve.click(),cM()};Ue("btn-floor").onclick=()=>{ve.click(),fM()};Ue("btn-rebirth").onclick=dM;Ue("btn-settings").onclick=Pc;Ue("btn-pause").onclick=Jl;Ue("btn-ach").onclick=Lc;Ue("btn-daily").onclick=()=>Gu();Ue("modal-close").onclick=()=>{ve.click(),bi()};Ue("modal").addEventListener("pointerdown",n=>{n.target.id==="modal"&&bi()});Ue("rush-pill").onclick=()=>{Et.state==="offer"&&Hv()};Ue("quest-pill").onclick=()=>{const n=mu(w);if(!n.done){ve.click();return}w.coins+=n.reward,w.totalCoins+=n.reward,w.questIdx=(w.questIdx||0)+1,ve.buy(),ku("coins"),nt(`Mission complete! +${Mt(n.reward)} coins`,n.ic,"#3cc35a"),xn(w)};document.querySelectorAll("[data-open]").forEach(n=>n.onclick=()=>{ve.init(),{settings:Pc,about:zu,achievements:Lc}[n.dataset.open]()});vn.onKey=n=>{if(bn!=="play"){bn==="title"&&(n==="enter"||n===" ")&&!Si()&&Vu();return}if(n==="escape")so?ao(!1):Si()?bi():Jl();else{if(Si())return;n===" "?Iu():n==="p"?Jl():n==="u"?Wa("upgrades"):n==="v"&&Tr()}};function Vu(){if(bn==="play")return;ve.init(),ve.whoosh(!0,.5),bn="play",Ue("title").classList.add("hidden"),Ue("hud").classList.remove("hidden"),mt.yaw=0,mt.pitch=.48,mt.dist=15,Mu(),Tc.focus(),$s(w.onboard);const n=()=>{Oa&&Rr()&&setTimeout(()=>{Si()||Gu("streak")},400)};$a>0?setTimeout(()=>uM(n),350):n()}Ue("btn-play").onclick=Vu;async function hM(){bv(),ka(.85,"Connecting…"),mn.compile(cn,Qt),await vv();const n=Dv(w);n&&(w=n,Oa=!0,fs(),on.setFloors(w.floors),on.setAscended(w.starCores>0),Vn.syncBiomes(w.floors),Ac(),Hu()),ka(1,"Ready!"),await new Promise(e=>setTimeout(e,150)),Ue("splash-game").classList.add("hidden"),Ue("title").classList.remove("hidden"),Ue("title-stats").textContent=Oa?`Best Floor: ${w.bestFloor}${w.totalGears?` · Sky Gears: ${w.gears}`:""}${w.starCores?` · Starlight Cores: ${w.starCores}`:""}`:"",bn="title",wv()}document.addEventListener("visibilitychange",()=>{if(document.hidden)ha=Date.now(),ro||xn(w),ve.ctx&&ve.ctx.suspend();else{ve.ctx&&!ve.adMuted&&ve.ctx.resume();const n=(Date.now()-ha)/1e3;if(ha&&n>30&&bn==="play"){const e=to(w.floors,Ge.incomeMult)*Math.min(n,Ge.vaultHours*3600)*Ge.vaultYield;w.coins+=e,w.totalCoins+=e,nt(`Offline Vault collected +${Mt(e)} coins`,"coin")}ha=0,pr=performance.now()}});window.addEventListener("pagehide",()=>{ro||xn(w)});setInterval(()=>{bn==="play"&&!ro&&xn(w)},1e4);window.addEventListener("resize",()=>{mn.setSize(innerWidth,innerHeight),Qt.aspect=innerWidth/innerHeight,Qt.fov=Qt.aspect<.8?68:55,Qt.updateProjectionMatrix()});window.dispatchEvent(new Event("resize"));let pr=performance.now(),pa=0;function Wu(n){if(requestAnimationFrame(Wu),Yl){pr=n;return}const e=n-pr;if(e<15.2)return;pr=n;const t=Math.min(.05,e/1e3);if(Ga>0){Ga-=t,mn.render(cn,Qt);return}const i=t;pa+=i;const s=bn==="play",r=s&&!Si();if(Qv(),s){w.playTime+=i,w.runTime=(w.runTime||0)+i,jv(i,r),(r||Si())&&eM(i);const o=yi()*i;if(w.coins+=o,w.totalCoins+=o,w.floors>=10&&(Ko-=i,Ko<=0)){Ko=20;const l=Math.ceil(Math.max(30,yi()*12));w.coins+=l,w.totalCoins+=l,Rn.spawn("+"+Mt(l),it.set(10.6,8.2,6.2),"gold",1.2)}if(w.floors>=15&&(Zo-=i,Zo<=0)){Zo=25;const l=Math.ceil(Math.max(50,yi()*16));w.coins+=l,w.totalCoins+=l,Rn.spawn("DOCK +"+Mt(l),it.set(11.5,25,0),"gold",1.2)}if(w.floors>=30&&Kt<=0&&(ii=Math.min(100,ii+i*3)),Qn)lr+=i*Du(),da-=i,da<=0&&(da=.32,ve.ratchet(4)),lr>=Ge.buildTime&&(Qn=!1,Cc());else{const l=br(w.floors+1);w.wood>=l&&(w.wood-=l,Qn=!0,lr=0,da=0,ve.ratchet(6))}if(Is>0&&(Is-=i,Is<=0&&(an=0)),ss>0&&(ss-=i),Kt>0&&(Kt-=i,Math.random()<.5&&ni.spawn(it.set(Pe.pos.x+(Math.random()-.5)*3,1,Pe.pos.z+(Math.random()-.5)*3),new L(0,2.5,0),16767050,.8,.45,{floor:-99,grav:0}),Kt<=0&&(Pe.overdrive=!1)),Cn>0&&(Cn-=i,Math.random()<.4&&ni.spawn(it.set(Pe.pos.x+(Math.random()-.5)*2,1+Math.random()*1.5,Pe.pos.z+(Math.random()-.5)*2),new L(0,2,0),16767050,.7,.6,{floor:-99,grav:0}),Cn<=0&&(Pe.frenzy=!1)),Et.state==="idle"?(Et.cd-=i,Et.cd<=0&&w.floors>=3&&Uu()):(Et.timer-=i,Et.timer<=0&&(Et.state==="active"&&nt("Timber Rush ended — try again next time!","bolt"),Et={state:"idle",cd:105,goal:10,cur:0,timer:0})),Yo-=i*Ge.eventRateMult,Yo<=0&&(Yo=75+Math.random()*40,Nu()),Gn.update(i,l=>{ve.crash(.5);for(let c=0;c<10;c++)za.spawn(l,new L((Math.random()-.5)*4,1.5,(Math.random()-.5)*4),16777215,.7,.7,{drag:2,floor:-99})}),Cu.update(i,pa,Pe.pos,l=>Xv(l)),Qi>0&&(Qi-=i),ba>0&&(ba-=i,ba<=0&&w.onboard===3&&$s(4)),Zi.list.length){const l=Ge.damage*.5*(es()?2:1);Zi.update(i,pa,c=>{let d=null,m=1/0;for(const f of Yn){if(!f.alive||f===Jt||Zi.list.some(g=>g!==c&&g.target===f))continue;const u=f.group.position.distanceToSquared(c.g.position);u<m&&(m=u,d=f)}return d},(c,d)=>Kl(d,l,c.g.position,!1))}}else Zi.list.length&&Zi.update(i,pa,()=>null,()=>{});for(const o of Yn)o.update(i,$v,Ge.regrowthMult);Pe.update(i,Jt&&s?Jt.group.position:null,s&&Pe.cutting);const a=Qn?lr/Ge.buildTime:w.wood/br(w.floors+1);on.update(i,a,Qn),Rc.update(i,on.hookPos,(o,l)=>Fu(o,l)),Pu.update(i),Ba.update(i),za.update(i),ni.update(i),Jv(i),Vn.update(i,Qt.position.y,Pe.pos),Rn.update(i),nM(),s&&n-fd>100&&(fd=n,tM(),Si()&&ji==="upgrades"&&Xa()),mn.render(cn,Qt)}requestAnimationFrame(Wu);hM();window.__cbst={get S(){return w},stats:()=>Ge,triggerEvent:()=>Nu(),triggerRush:()=>Uu(),fillOD:()=>{ii=100}};
