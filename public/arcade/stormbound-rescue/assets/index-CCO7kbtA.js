const on="srgb",ji="srgb-linear",cr="linear",le="srgb";const qo="300 es";class Zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vr=Math.PI/180,lo=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function xr(i,t,e){return(1-e)*i+e*t}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const T=Math.sqrt(_),E=Math.atan2(T,m*M);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const x=a*M;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+v*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new F,Yo=new Tn;class Vt{constructor(t,e,n,s,r,o,a,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],g=s[3],m=s[6],M=s[1],_=s[4],x=s[7],T=s[2],E=s[5],A=s[8];return r[0]=o*v+a*M+l*T,r[3]=o*g+a*_+l*E,r[6]=o*m+a*x+l*A,r[1]=c*v+h*M+u*T,r[4]=c*g+h*_+u*E,r[7]=c*m+h*x+u*A,r[2]=d*v+f*M+p*T,r[5]=d*g+f*_+p*E,r[8]=d*m+f*x+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new Vt;function pc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qc(){const i=_s("canvas");return i.style.display="block",i}const jo={};function Ms(i){i in jo||(jo[i]=!0,console.warn(i))}function tl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ko=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$o=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function el(){const i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Ko,fromXYZ:$o,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Ko,fromXYZ:$o,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const te=el();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gi;class nl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gi===void 0&&(gi=_s("canvas")),gi.width=t.width,gi.height=t.height;const s=gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_s("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let il=0;class bo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yr(s[o].image)):r.push(yr(s[o]))}else r=yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sl=0;const Sr=new F;class ze extends Zi{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=ze.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sl++}),this.uuid=qn(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sr).x}get height(){return this.source.getSize(Sr).y}get depth(){return this.source.getSize(Sr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=300;ze.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(f+1)/2,T=(m+1)/2,E=(h+d)/4,A=(u+v)/4,P=(p+g)/4;return _>x&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rl extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mc extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ol extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Ps.subVectors(this.max,es),vi.subVectors(t.a,es),xi.subVectors(t.b,es),_i.subVectors(t.c,es),Bn.subVectors(xi,vi),On.subVectors(_i,xi),Jn.subVectors(vi,_i);let e=[0,-Bn.z,Bn.y,0,-On.z,On.y,0,-Jn.z,Jn.y,Bn.z,0,-Bn.x,On.z,0,-On.x,Jn.z,0,-Jn.x,-Bn.y,Bn.x,0,-On.y,On.x,0,-Jn.y,Jn.x,0];return!br(e,vi,xi,_i,Ps)||(e=[1,0,0,0,1,0,0,0,1],!br(e,vi,xi,_i,Ps))?!1:(Ds.crossVectors(Bn,On),e=[Ds.x,Ds.y,Ds.z],br(e,vi,xi,_i,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const An=[new F,new F,new F,new F,new F,new F,new F,new F],ln=new F,Cs=new fi,vi=new F,xi=new F,_i=new F,Bn=new F,On=new F,Jn=new F,es=new F,Ps=new F,Ds=new F,Qn=new F;function br(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qn.fromArray(i,r);const a=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const al=new fi,ns=new F,wr=new F;class Ji{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):al.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(wr)),this.expandByPoint(ns.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Rn=new F,Tr=new F,Ls=new F,kn=new F,Er=new F,Fs=new F,Ar=new F;class gc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tr.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Tr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ls),a=kn.dot(this.direction),l=-kn.dot(Ls),c=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tr).addScaledVector(Ls,d),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){Er.subVectors(e,t),Fs.subVectors(n,t),Ar.crossVectors(Er,Fs);let o=this.direction.dot(Ar),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const l=a*this.direction.dot(Fs.crossVectors(kn,Fs));if(l<0)return null;const c=a*this.direction.dot(Er.cross(kn));if(c<0||l+c>o)return null;const h=-a*kn.dot(Ar);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mi.setFromMatrixColumn(t,0).length(),r=1/Mi.setFromMatrixColumn(t,1).length(),o=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cl,t,ll)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Gn.crossVectors(n,Ye),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Gn.crossVectors(n,Ye)),Gn.normalize(),Us.crossVectors(Ye,Gn),s[0]=Gn.x,s[4]=Us.x,s[8]=Ye.x,s[1]=Gn.y,s[5]=Us.y,s[9]=Ye.y,s[2]=Gn.z,s[6]=Us.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],_=n[7],x=n[11],T=n[15],E=s[0],A=s[4],P=s[8],y=s[12],S=s[1],C=s[5],L=s[9],I=s[13],G=s[2],W=s[6],O=s[10],$=s[14],k=s[3],nt=s[7],rt=s[11],_t=s[15];return r[0]=o*E+a*S+l*G+c*k,r[4]=o*A+a*C+l*W+c*nt,r[8]=o*P+a*L+l*O+c*rt,r[12]=o*y+a*I+l*$+c*_t,r[1]=h*E+u*S+d*G+f*k,r[5]=h*A+u*C+d*W+f*nt,r[9]=h*P+u*L+d*O+f*rt,r[13]=h*y+u*I+d*$+f*_t,r[2]=p*E+v*S+g*G+m*k,r[6]=p*A+v*C+g*W+m*nt,r[10]=p*P+v*L+g*O+m*rt,r[14]=p*y+v*I+g*$+m*_t,r[3]=M*E+_*S+x*G+T*k,r[7]=M*A+_*C+x*W+T*nt,r[11]=M*P+_*L+x*O+T*rt,r[15]=M*y+_*I+x*$+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=u*g*c-v*d*c+v*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,x=h*v*c-p*u*c+p*a*f-o*v*f-h*a*m+o*u*m,T=p*u*l-h*v*l-p*a*d+o*v*d+h*a*g-o*u*g,E=e*M+n*_+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=M*A,t[1]=(v*d*r-u*g*r-v*s*f+n*g*f+u*s*m-n*d*m)*A,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*m+n*l*m)*A,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*A,t[4]=_*A,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=x*A,t[9]=(p*u*r-h*v*r-p*n*f+e*v*f+h*n*m-e*u*m)*A,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=T*A,t[13]=(h*v*s-p*u*s+p*n*d-e*v*d-h*n*g+e*u*g)*A,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,v=o*h,g=o*u,m=a*u,M=l*c,_=l*h,x=l*u,T=n.x,E=n.y,A=n.z;return s[0]=(1-(v+m))*T,s[1]=(f+x)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+_)*A,s[9]=(g-M)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Mi.set(s[0],s[1],s[2]).length();const o=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/o,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=2e3,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===2e3)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===2001)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=2e3,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===2e3)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===2001)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new F,hn=new pe,cl=new F(0,0,0),ll=new F(1,1,1),Gn=new F,Us=new F,Ye=new F,Zo=new pe,Jo=new Tn;class cn{constructor(t=0,e=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class vc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hl=0;const Qo=new F,yi=new Tn,Cn=new pe,Is=new F,is=new F,ul=new F,dl=new Tn,ta=new F(1,0,0),ea=new F(0,1,0),na=new F(0,0,1),ia={type:"added"},fl={type:"removed"},Si={type:"childadded",child:null},Rr={type:"childremoved",child:null};class Ve extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new F,e=new cn,n=new Tn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(ta,t)}rotateY(t){return this.rotateOnAxis(ea,t)}rotateZ(t){return this.rotateOnAxis(na,t)}translateOnAxis(t,e){return Qo.copy(t).applyQuaternion(this.quaternion),this.position.add(Qo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ta,t)}translateY(t){return this.translateOnAxis(ea,t)}translateZ(t){return this.translateOnAxis(na,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(is,Is,this.up):Cn.lookAt(Is,is,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(Cn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ia),Si.child=t,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fl),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ia),Si.child=t,this.dispatchEvent(Si),Si.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,ul),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,dl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new F(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new F,Pn=new F,Cr=new F,Dn=new F,bi=new F,wi=new F,sa=new F,Pr=new F,Dr=new F,Lr=new F,Fr=new fe,Ur=new fe,Ir=new fe;class vn{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Pn.subVectors(n,e),Cr.subVectors(t,e);const o=un.dot(un),a=un.dot(Pn),l=un.dot(Cr),c=Pn.dot(Pn),h=Pn.dot(Cr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(o,Dn.y),l.addScaledVector(a,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fr.setScalar(0),Ur.setScalar(0),Ir.setScalar(0),Fr.fromBufferAttribute(t,e),Ur.fromBufferAttribute(t,n),Ir.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fr,r.x),o.addScaledVector(Ur,r.y),o.addScaledVector(Ir,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Pn.subVectors(t,e),un.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;bi.subVectors(s,n),wi.subVectors(r,n),Pr.subVectors(t,n);const l=bi.dot(Pr),c=wi.dot(Pr);if(l<=0&&c<=0)return e.copy(n);Dr.subVectors(t,s);const h=bi.dot(Dr),u=wi.dot(Dr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bi,o);Lr.subVectors(t,r);const f=bi.dot(Lr),p=wi.dot(Lr);if(p>=0&&f<=p)return e.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(wi,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return sa.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(sa,a);const m=1/(g+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(bi,o).addScaledVector(wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Jc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nr(o,r,t+1/3),this.g=Nr(o,r,t),this.b=Nr(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){const n=xc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return te.workingToColorSpace(Ie.copy(this),t),Math.round(jt(Ie.r*255,0,255))*65536+Math.round(jt(Ie.g*255,0,255))*256+Math.round(jt(Ie.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=on){te.workingToColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ns);const n=xr(Vn.h,Ns.h,e),s=xr(Vn.s,Ns.s,e),r=xr(Vn.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new ne;ne.NAMES=xc;let pl=0;class ws extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class _c extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new F,zs=new Dt;let ml=0;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ml++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Mc extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yc extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gl=0;const nn=new pe,zr=new Ve,Ti=new F,je=new fi,ss=new fi,Le=new F;class ie extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pc(t)?yc:Mc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(je.min,ss.min),je.expandByPoint(Le),Le.addVectors(je.max,ss.max),je.expandByPoint(Le)):(je.expandByPoint(ss.min),je.expandByPoint(ss.max))}je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Ti.fromBufferAttribute(t,c),Le.add(Ti)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;const c=new F,h=new F,u=new F,d=new Dt,f=new Dt,p=new Dt,v=new F,g=new F;function m(P,y,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[P].add(v),a[y].add(v),a[S].add(v),l[P].add(g),l[y].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,y=M.length;P<y;++P){const S=M[P],C=S.start,L=S.count;for(let I=C,G=C+L;I<G;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new F,x=new F,T=new F,E=new F;function A(P){T.fromBufferAttribute(s,P),E.copy(T);const y=a[P];_.copy(y),_.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(E,y);const C=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,y=M.length;P<y;++P){const S=M[P],C=S.start,L=S.count;for(let I=C,G=C+L;I<G;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ra=new pe,ti=new gc,Bs=new Ji,oa=new F,Os=new F,ks=new F,Gs=new F,Br=new F,Vs=new F,aa=new F,Hs=new F;class Jt extends Ve{constructor(t=new ie,e=new _c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Br.fromBufferAttribute(u,t),o?Vs.addScaledVector(Br,h):Vs.addScaledVector(Br.sub(e),h))}e.add(Vs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Bs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Bs,oa)===null||ti.origin.distanceToSquared(oa)>(t.far-t.near)**2))&&(ra.copy(r).invert(),ti.copy(t.ray).applyMatrix4(ra),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=_;x<T;x+=3){const E=a.getX(x),A=a.getX(x+1),P=a.getX(x+2);s=Ws(this,m,t,n,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=Ws(this,o,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=_;x<T;x+=3){const E=x,A=x+1,P=x+2;s=Ws(this,m,t,n,c,h,u,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=g,_=g+1,x=g+2;s=Ws(this,o,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function vl(i,t,e,n,s,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===0,a),l===null)return null;Hs.copy(a),Hs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:i}}function Ws(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Os),i.getVertexPosition(l,ks),i.getVertexPosition(c,Gs);const h=vl(i,t,e,n,Os,ks,Gs,aa);if(h){const u=new F;vn.getBarycoord(aa,Os,ks,Gs,u),s&&(h.uv=vn.getInterpolatedAttribute(s,a,l,c,u,new Dt)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,l,c,u,new Dt)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new F,materialIndex:0};vn.getNormal(Os,ks,Gs,d.normal),h.face=d,h.barycoord=u}return h}class pi extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function p(v,g,m,M,_,x,T,E,A,P,y){const S=x/A,C=T/P,L=x/2,I=T/2,G=E/2,W=A+1,O=P+1;let $=0,k=0;const nt=new F;for(let rt=0;rt<O;rt++){const _t=rt*C-I;for(let Ct=0;Ct<W;Ct++){const Wt=Ct*S-L;nt[v]=Wt*M,nt[g]=_t*_,nt[m]=G,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[m]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ct/A),u.push(1-rt/P),$+=1}}for(let rt=0;rt<P;rt++)for(let _t=0;_t<A;_t++){const Ct=d+_t+W*rt,Wt=d+_t+W*(rt+1),ee=d+(_t+1)+W*(rt+1),Yt=d+(_t+1)+W*rt;l.push(Ct,Wt,Yt),l.push(Wt,ee,Yt),k+=6}a.addGroup(f,k,y),f+=k,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function xl(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const _l={clone:Ki,merge:ke};var Ml=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class me extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ml,this.fragmentShader=yl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=xl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wo extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new F,ca=new Dt,la=new Dt;class Qe extends wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,ca,la),e.subVectors(la,ca)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,Ai=1;class Sl extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Ei,Ai,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Ei,Ai,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Ei,Ai,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Ei,Ai,t,e);a.layers=this.layers,this.add(a);const l=new Qe(Ei,Ai,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Ei,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class bc extends ze{constructor(t=[],e=301,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bl extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new Jt(s,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ui extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wl={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wl)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class wc extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tl{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new F;class Ii{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ii(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class To extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=1003,h=1003,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ho extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new pe,ha=new pe,Xs=[],ua=new fi,El=new pe,rs=new Jt,os=new Ji;class Al extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,El)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),ua.copy(t.boundingBox).applyMatrix4(Ri),this.boundingBox.union(ua)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ri),os.copy(t.boundingSphere).applyMatrix4(Ri),this.boundingSphere.union(os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),t.ray.intersectsSphere(os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ri),ha.multiplyMatrices(n,Ri),rs.matrixWorld=ha,rs.raycast(t,Xs);for(let o=0,a=Xs.length;o<a;o++){const l=Xs[o];l.instanceId=r,l.object=this,e.push(l)}Xs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const kr=new F,Rl=new F,Cl=new Vt;class oi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=kr.subVectors(n,e).cross(Rl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cl.getNormalMatrix(t),s=this.coplanarPoint(kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new Ji,Pl=new Dt(.5,.5),qs=new F;class Tc{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],M=r[12],_=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-p,T-M).normalize(),s[1].setComponents(c+o,f+h,m+p,T+M).normalize(),s[2].setComponents(c+a,f+u,m+v,T+_).normalize(),s[3].setComponents(c-a,f-u,m-v,T-_).normalize(),n)s[4].setComponents(l,d,g,x).normalize(),s[5].setComponents(c-l,f-d,m-g,T-x).normalize();else if(s[4].setComponents(c-l,f-d,m-g,T-x).normalize(),e===2e3)s[5].setComponents(c+l,f+d,m+g,T+x).normalize();else if(e===2001)s[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);const e=Pl.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qs.x=s.normal.x>0?t.max.x:t.min.x,qs.y=s.normal.y>0?t.max.y:t.min.y,qs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dl extends ws{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const da=new pe,uo=new gc,Ys=new Ji,js=new F;class Eo extends Ve{constructor(t=new ie,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),Ys.radius+=r,t.ray.intersectsSphere(Ys)===!1)return;da.copy(s).invert(),uo.copy(t.ray).applyMatrix4(da);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const g=c.getX(p);js.fromBufferAttribute(u,g),fa(js,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,v=f;p<v;p++)js.fromBufferAttribute(u,p),fa(js,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fa(i,t,e,n,s,r,o){const a=uo.distanceSqToPoint(i);if(a<e){const l=new F;uo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ao extends ze{constructor(t,e,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ec extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ro extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function M(){const x=new F,T=new F;let E=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const y=[],S=P/r,C=S*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,G=I*l+a,W=Math.sin(G),O=Math.cos(G);T.x=C*W,T.y=-S*n+g,T.z=C*O,u.push(T.x,T.y,T.z),x.set(W,A,O).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-S),y.push(p++)}v.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){const S=v[y][P],C=v[y+1][P],L=v[y+1][P+1],I=v[y][P+1];(t>0||y!==0)&&(h.push(S,C,I),E+=3),(e>0||y!==r-1)&&(h.push(C,L,I),E+=3)}c.addGroup(m,E,0),m+=E}function _(x){const T=p,E=new Dt,A=new F;let P=0;const y=x===!0?t:e,S=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const C=p;for(let L=0;L<=s;L++){const G=L/s*l+a,W=Math.cos(G),O=Math.sin(G);A.x=y*O,A.y=g*S,A.z=y*W,u.push(A.x,A.y,A.z),d.push(0,S,0),E.x=W*.5+.5,E.y=O*.5*S+.5,f.push(E.x,E.y),p++}for(let L=0;L<s;L++){const I=T+L,G=C+L;x===!0?h.push(G,G+1,I):h.push(G+1,G,I),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],o=[],a=new F,l=new pe;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ac extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ll extends Ac{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Co(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ks=new F,Gr=new Co,Vr=new Co,Hr=new Co;class Rc extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ks.subVectors(s[0],s[1]).add(s[0]),c=Ks);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ks.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Gr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),Vr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Hr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Gr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Gr.calc(l),Vr.calc(l),Hr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pa(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fl(i,t){const e=1-i;return e*e*t}function Ul(i,t){return 2*(1-i)*i*t}function Il(i,t){return i*i*t}function ps(i,t,e,n){return Fl(i,t)+Ul(i,e)+Il(i,n)}function Nl(i,t){const e=1-i;return e*e*e*t}function zl(i,t){const e=1-i;return 3*e*e*i*t}function Bl(i,t){return 3*(1-i)*i*i*t}function Ol(i,t){return i*i*i*t}function ms(i,t,e,n,s){return Nl(i,t)+zl(i,e)+Bl(i,n)+Ol(i,s)}class kl extends zn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gl extends zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y),ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vl extends zn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wl extends zn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cc extends zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y),ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xl extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(pa(a,l.x,c.x,h.x,u.x),pa(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var ql=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Rc,CubicBezierCurve:kl,CubicBezierCurve3:Gl,EllipseCurve:Ac,LineCurve:Vl,LineCurve3:Hl,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:Cc,SplineCurve:Xl});class Ts extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*d-o;for(let _=0;_<c;_++){const x=_*u-r;p.push(x,-M,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const _=M+c*m,x=M+c*(m+1),T=M+1+c*(m+1),E=M+1+c*m;f.push(_,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.width,t.height,t.widthSegments,t.heightSegments)}}class dr extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new F,d=new F,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],_=m/n;let x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(E+x,1-_),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const _=h[m][M+1],x=h[m][M],T=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&f.push(_,x,E),(m!==n-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Po extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){const v=p/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){const v=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,M=(s+1)*f+p;o.push(v,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Do extends ie{constructor(t=new Cc(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,l=new F,c=new Dt;let h=new F;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){h=t.getPointAt(_/e,h);const x=o.normals[_],T=o.binormals[_];for(let E=0;E<=s;E++){const A=E/s*Math.PI*2,P=Math.sin(A),y=-Math.cos(A);l.x=y*x.x+P*T.x,l.y=y*x.y+P*T.y,l.z=y*x.z+P*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const T=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),A=(s+1)*_+x,P=(s+1)*(_-1)+x;p.push(T,E,P),p.push(E,A,P)}}function M(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Do(new ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Pc extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yl extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class jl{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Kl=new jl;class Lo{constructor(t){this.manager=t!==void 0?t:Kl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci=new WeakMap;class $l extends Lo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Wr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Ci.get(o);u===void 0&&(u=[],Ci.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=_s("img");function l(){h(),e&&e(this);const u=Ci.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ci.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Wr.remove(`image:${t}`);const d=Ci.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}Ci.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wr.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Zl extends Lo{constructor(t){super(t)}load(t,e,n,s){const r=new ze,o=new $l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Dc extends wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jl extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Ql extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ma(i,t,e,n){const s=th(n);switch(e){case 1021:return i*t;case 1028:return i*t/s.components*s.byteLength;case 1029:return i*t/s.components*s.byteLength;case 1030:return i*t*2/s.components*s.byteLength;case 1031:return i*t*2/s.components*s.byteLength;case 1022:return i*t*3/s.components*s.byteLength;case 1023:return i*t*4/s.components*s.byteLength;case 1033:return i*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function th(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eh(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ih=`#ifdef USE_ALPHAHASH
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
#endif`,sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ch=`#ifdef USE_AOMAP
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
#endif`,lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ph=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mh=`#ifdef USE_IRIDESCENCE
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
#endif`,gh=`#ifdef USE_BUMPMAP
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
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Th=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Eh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ah=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ph=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nh=`#ifdef USE_ENVMAP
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
#endif`,zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hh=`#ifdef USE_GRADIENTMAP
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
}`,Wh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yh=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,jh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,tu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,su=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ru=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,au=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uu=`#if defined( USE_POINTS_UV )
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
#endif`,du=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vu=`#ifdef USE_MORPHTARGETS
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
#endif`,xu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Su=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wu=`#ifdef USE_NORMALMAP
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
#endif`,Tu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Du=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ku=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Gu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,Hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wu=`#ifdef USE_SKINNING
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
#endif`,Xu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ju=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ku=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$u=`#ifdef USE_TRANSMISSION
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
#endif`,Zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nd=`uniform sampler2D t2D;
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ad=`#include <common>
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
}`,cd=`#if DEPTH_PACKING == 3200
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
}`,ld=`#define DISTANCE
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
}`,hd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fd=`uniform float scale;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 diffuse;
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
}`,vd=`#define LAMBERT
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
}`,xd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_d=`#define MATCAP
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
}`,Md=`#define MATCAP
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
}`,yd=`#define NORMAL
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
}`,Sd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bd=`#define PHONG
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
}`,wd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Td=`#define STANDARD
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
}`,Ed=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ad=`#define TOON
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
}`,Rd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cd=`uniform float size;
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
}`,Pd=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Ld=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fd=`uniform float rotation;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:nh,alphahash_pars_fragment:ih,alphamap_fragment:sh,alphamap_pars_fragment:rh,alphatest_fragment:oh,alphatest_pars_fragment:ah,aomap_fragment:ch,aomap_pars_fragment:lh,batching_pars_vertex:hh,batching_vertex:uh,begin_vertex:dh,beginnormal_vertex:fh,bsdfs:ph,iridescence_fragment:mh,bumpmap_pars_fragment:gh,clipping_planes_fragment:vh,clipping_planes_pars_fragment:xh,clipping_planes_pars_vertex:_h,clipping_planes_vertex:Mh,color_fragment:yh,color_pars_fragment:Sh,color_pars_vertex:bh,color_vertex:wh,common:Th,cube_uv_reflection_fragment:Eh,defaultnormal_vertex:Ah,displacementmap_pars_vertex:Rh,displacementmap_vertex:Ch,emissivemap_fragment:Ph,emissivemap_pars_fragment:Dh,colorspace_fragment:Lh,colorspace_pars_fragment:Fh,envmap_fragment:Uh,envmap_common_pars_fragment:Ih,envmap_pars_fragment:Nh,envmap_pars_vertex:zh,envmap_physical_pars_fragment:jh,envmap_vertex:Bh,fog_vertex:Oh,fog_pars_vertex:kh,fog_fragment:Gh,fog_pars_fragment:Vh,gradientmap_pars_fragment:Hh,lightmap_pars_fragment:Wh,lights_lambert_fragment:Xh,lights_lambert_pars_fragment:qh,lights_pars_begin:Yh,lights_toon_fragment:Kh,lights_toon_pars_fragment:$h,lights_phong_fragment:Zh,lights_phong_pars_fragment:Jh,lights_physical_fragment:Qh,lights_physical_pars_fragment:tu,lights_fragment_begin:eu,lights_fragment_maps:nu,lights_fragment_end:iu,logdepthbuf_fragment:su,logdepthbuf_pars_fragment:ru,logdepthbuf_pars_vertex:ou,logdepthbuf_vertex:au,map_fragment:cu,map_pars_fragment:lu,map_particle_fragment:hu,map_particle_pars_fragment:uu,metalnessmap_fragment:du,metalnessmap_pars_fragment:fu,morphinstance_vertex:pu,morphcolor_vertex:mu,morphnormal_vertex:gu,morphtarget_pars_vertex:vu,morphtarget_vertex:xu,normal_fragment_begin:_u,normal_fragment_maps:Mu,normal_pars_fragment:yu,normal_pars_vertex:Su,normal_vertex:bu,normalmap_pars_fragment:wu,clearcoat_normal_fragment_begin:Tu,clearcoat_normal_fragment_maps:Eu,clearcoat_pars_fragment:Au,iridescence_pars_fragment:Ru,opaque_fragment:Cu,packing:Pu,premultiplied_alpha_fragment:Du,project_vertex:Lu,dithering_fragment:Fu,dithering_pars_fragment:Uu,roughnessmap_fragment:Iu,roughnessmap_pars_fragment:Nu,shadowmap_pars_fragment:zu,shadowmap_pars_vertex:Bu,shadowmap_vertex:Ou,shadowmask_pars_fragment:ku,skinbase_vertex:Gu,skinning_pars_vertex:Vu,skinning_vertex:Hu,skinnormal_vertex:Wu,specularmap_fragment:Xu,specularmap_pars_fragment:qu,tonemapping_fragment:Yu,tonemapping_pars_fragment:ju,transmission_fragment:Ku,transmission_pars_fragment:$u,uv_pars_fragment:Zu,uv_pars_vertex:Ju,uv_vertex:Qu,worldpos_vertex:td,background_vert:ed,background_frag:nd,backgroundCube_vert:id,backgroundCube_frag:sd,cube_vert:rd,cube_frag:od,depth_vert:ad,depth_frag:cd,distanceRGBA_vert:ld,distanceRGBA_frag:hd,equirect_vert:ud,equirect_frag:dd,linedashed_vert:fd,linedashed_frag:pd,meshbasic_vert:md,meshbasic_frag:gd,meshlambert_vert:vd,meshlambert_frag:xd,meshmatcap_vert:_d,meshmatcap_frag:Md,meshnormal_vert:yd,meshnormal_frag:Sd,meshphong_vert:bd,meshphong_frag:wd,meshphysical_vert:Td,meshphysical_frag:Ed,meshtoon_vert:Ad,meshtoon_frag:Rd,points_vert:Cd,points_frag:Pd,shadow_vert:Dd,shadow_frag:Ld,sprite_vert:Fd,sprite_frag:Ud},lt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Sn={basic:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ke([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ke([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ke([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ke([lt.points,lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ke([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ke([lt.common,lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ke([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ke([lt.sprite,lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ke([lt.common,lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ke([lt.lights,lt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Sn.physical={uniforms:ke([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const $s={r:0,b:0,g:0},ni=new cn,Id=new pe;function Nd(i,t,e,n,s,r,o){const a=new ne(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const T=p(_);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){const T=p(x);T&&(T.isCubeTexture||T.mapping===306)?(h===void 0&&(h=new Jt(new pi(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Ki(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ni.copy(x.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Id.makeRotationFromEuler(ni)),h.material.toneMapped=te.getTransfer(T.colorSpace)!==le,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Jt(new Ts(2,2),new me({name:"BackgroundMaterial",uniforms:Ki(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB($s,Sc(i)),n.buffers.color.setClear($s.r,$s.g,$s.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:g,dispose:M}}function zd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,C,L,I,G){let W=!1;const O=u(I,L,C);r!==O&&(r=O,c(r.object)),W=f(S,I,L,G),W&&p(S,I,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(S,C,L,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,C,L){const I=L.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let W=G[C.id];W===void 0&&(W={},G[C.id]=W);let O=W[I];return O===void 0&&(O=d(l()),W[I]=O),O}function d(S){const C=[],L=[],I=[];for(let G=0;G<e;G++)C[G]=0,L[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,C,L,I){const G=r.attributes,W=C.attributes;let O=0;const $=L.getAttributes();for(const k in $)if($[k].location>=0){const rt=G[k];let _t=W[k];if(_t===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),rt===void 0||rt.attribute!==_t||_t&&rt.data!==_t.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(S,C,L,I){const G={},W=C.attributes;let O=0;const $=L.getAttributes();for(const k in $)if($[k].location>=0){let rt=W[k];rt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));const _t={};_t.attribute=rt,rt&&rt.data&&(_t.data=rt.data),G[k]=_t,O++}r.attributes=G,r.attributesNum=O,r.index=I}function v(){const S=r.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function g(S){m(S,0)}function m(S,C){const L=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;L[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),G[S]!==C&&(i.vertexAttribDivisor(S,C),G[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==S[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function _(S,C,L,I,G,W,O){O===!0?i.vertexAttribIPointer(S,C,L,G,W):i.vertexAttribPointer(S,C,L,I,G,W)}function x(S,C,L,I){v();const G=I.attributes,W=L.getAttributes(),O=C.defaultAttributeValues;for(const $ in W){const k=W[$];if(k.location>=0){let nt=G[$];if(nt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const rt=nt.normalized,_t=nt.itemSize,Ct=t.get(nt);if(Ct===void 0)continue;const Wt=Ct.buffer,ee=Ct.type,Yt=Ct.bytesPerElement,Y=ee===i.INT||ee===i.UNSIGNED_INT||nt.gpuType===1013;if(nt.isInterleavedBufferAttribute){const K=nt.data,mt=K.stride,bt=nt.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<k.locationSize;gt++)m(k.location+gt,K.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<k.locationSize;gt++)g(k.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let gt=0;gt<k.locationSize;gt++)_(k.location+gt,_t/k.locationSize,ee,rt,mt*Yt,(bt+_t/k.locationSize*gt)*Yt,Y)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)m(k.location+K,nt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let K=0;K<k.locationSize;K++)_(k.location+K,_t/k.locationSize,ee,rt,_t*Yt,_t/k.locationSize*K*Yt,Y)}}else if(O!==void 0){const rt=O[$];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(k.location,rt);break;case 3:i.vertexAttrib3fv(k.location,rt);break;case 4:i.vertexAttrib4fv(k.location,rt);break;default:i.vertexAttrib1fv(k.location,rt)}}}}M()}function T(){P();for(const S in n){const C=n[S];for(const L in C){const I=C[L];for(const G in I)h(I[G].object),delete I[G];delete C[L]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const L in C){const I=C[L];for(const G in I)h(I[G].object),delete I[G];delete C[L]}delete n[S.id]}function A(S){for(const C in n){const L=n[C];if(L[S.id]===void 0)continue;const I=L[S.id];for(const G in I)h(I[G].object),delete I[G];delete L[S.id]}}function P(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Bd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Od(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==1023&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==1009&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function kd(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new oi,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,_=M*4;let x=m.clippingState||null;l.value=x,x=h(p,d,_,f);for(let T=0;T!==_;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Gd(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new bl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ni=4,ga=[.125,.215,.35,.446,.526,.582],li=20,Xr=new Dc,va=new ne;let qr=null,Yr=0,jr=0,Kr=!1;const ai=(1+Math.sqrt(5))/2,Pi=1/ai,xa=[new F(-ai,Pi,0),new F(ai,Pi,0),new F(-Pi,0,ai),new F(Pi,0,ai),new F(0,ai,-Pi),new F(0,ai,Pi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Vd=new F;class _a{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Vd}=r;qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ya(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qr,Yr,jr),this._renderer.xr.enabled=Kr,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qr=this._renderer.getRenderTarget(),Yr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ji,depthBuffer:!1},s=Ma(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ma(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hd(r)),this._blurMaterial=Wd(r,t,e)}return s}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,s,r){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(va),u.toneMapping=0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new _c({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Jt(new pi,v);let m=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(va),m=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const T=this._cubeSize;Zs(s,x*T,_>2?T:0,T,T),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===301||t.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ya());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xa[(s-r-1)%xa.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Jt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):li;g>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${li}`);const m=[];let M=0;for(let A=0;A<li;++A){const P=A/v,y=Math.exp(-P*P/2);m.push(y),A===0?M+=y:A<g&&(M+=2*y)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;const x=this._sizeLods[s],T=3*x*(s>_-Ni?s-_+Ni:0),E=4*(this._cubeSize-x);Zs(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Xr)}}function Hd(i){const t=[],e=[],n=[];let s=i;const r=i-Ni+1+ga.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ni?l=ga[o-i+Ni-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*f),_=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,P=E>2?0:-1,y=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(y,v*p*E),_.set(d,g*p*E);const S=[E,E,E,E,E,E];x.set(S,m*p*E)}const T=new ie;T.setAttribute("position",new be(M,v)),T.setAttribute("uv",new be(_,g)),T.setAttribute("faceIndex",new be(x,m)),t.push(T),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ma(i,t,e){const n=new an(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wd(i,t,e){const n=new Float32Array(li),s=new F(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ya(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sa(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new _a(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qd(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yd(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,x=M.length;_<x;_+=3){const T=M[_+0],E=M[_+1],A=M[_+2];d.push(T,E,E,A,A,T)}}else if(p!==void 0){const M=p.array;v=p.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const T=_+0,E=_+1,A=_+2;d.push(T,E,E,A,A,T)}}else return;const g=new(pc(d)?yc:Mc)(d,1);g.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jd(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*v[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kd(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $d(i,t,e){const n=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*T*4*u),A=new mc(E,x,T,u);A.type=1015,A.needsUpdate=!0;const P=_*4;for(let S=0;S<u;S++){const C=g[S],L=m[S],I=M[S],G=x*T*4*S;for(let W=0;W<C.count;W++){const O=W*P;f===!0&&(s.fromBufferAttribute(C,W),E[G+O+0]=s.x,E[G+O+1]=s.y,E[G+O+2]=s.z,E[G+O+3]=0),p===!0&&(s.fromBufferAttribute(L,W),E[G+O+4]=s.x,E[G+O+5]=s.y,E[G+O+6]=s.z,E[G+O+7]=0),v===!0&&(s.fromBufferAttribute(I,W),E[G+O+8]=s.x,E[G+O+9]=s.y,E[G+O+10]=s.z,E[G+O+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Dt(x,T)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zd(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Fc=new ze,ba=new Ao(1,1),Uc=new mc,Ic=new ol,Nc=new bc,wa=[],Ta=[],Ea=new Float32Array(16),Aa=new Float32Array(9),Ra=new Float32Array(4);function Qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=wa[s];if(r===void 0&&(r=new Float32Array(s),wa[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fr(i,t){let e=Ta[t];e===void 0&&(e=new Int32Array(t),Ta[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jd(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qd(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function tf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function ef(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function nf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Ra.set(n),i.uniformMatrix2fv(this.addr,!1,Ra),De(e,n)}}function sf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Aa.set(n),i.uniformMatrix3fv(this.addr,!1,Aa),De(e,n)}}function rf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;Ea.set(n),i.uniformMatrix4fv(this.addr,!1,Ea),De(e,n)}}function of(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function af(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function lf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function hf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function df(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function ff(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function pf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ba.compareFunction=515,r=ba):r=Fc,e.setTexture2D(t||r,s)}function mf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ic,s)}function gf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nc,s)}function vf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uc,s)}function xf(i){switch(i){case 5126:return Jd;case 35664:return Qd;case 35665:return tf;case 35666:return ef;case 35674:return nf;case 35675:return sf;case 35676:return rf;case 5124:case 35670:return of;case 35667:case 35671:return af;case 35668:case 35672:return cf;case 35669:case 35673:return lf;case 5125:return hf;case 36294:return uf;case 36295:return df;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return pf;case 35679:case 36299:case 36307:return mf;case 35680:case 36300:case 36308:case 36293:return gf;case 36289:case 36303:case 36311:case 36292:return vf}}function _f(i,t){i.uniform1fv(this.addr,t)}function Mf(i,t){const e=Qi(t,this.size,2);i.uniform2fv(this.addr,e)}function yf(i,t){const e=Qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Sf(i,t){const e=Qi(t,this.size,4);i.uniform4fv(this.addr,e)}function bf(i,t){const e=Qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wf(i,t){const e=Qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tf(i,t){const e=Qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ef(i,t){i.uniform1iv(this.addr,t)}function Af(i,t){i.uniform2iv(this.addr,t)}function Rf(i,t){i.uniform3iv(this.addr,t)}function Cf(i,t){i.uniform4iv(this.addr,t)}function Pf(i,t){i.uniform1uiv(this.addr,t)}function Df(i,t){i.uniform2uiv(this.addr,t)}function Lf(i,t){i.uniform3uiv(this.addr,t)}function Ff(i,t){i.uniform4uiv(this.addr,t)}function Uf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fc,r[o])}function If(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ic,r[o])}function Nf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Nc,r[o])}function zf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uc,r[o])}function Bf(i){switch(i){case 5126:return _f;case 35664:return Mf;case 35665:return yf;case 35666:return Sf;case 35674:return bf;case 35675:return wf;case 35676:return Tf;case 5124:case 35670:return Ef;case 35667:case 35671:return Af;case 35668:case 35672:return Rf;case 35669:case 35673:return Cf;case 5125:return Pf;case 36294:return Df;case 36295:return Lf;case 36296:return Ff;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return zf}}class Of{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xf(e.type)}}class kf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bf(e.type)}}class Gf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function Ca(i,t){i.seq.push(t),i.map[t.id]=t}function Vf(i,t,e){const n=i.name,s=n.length;for($r.lastIndex=0;;){const r=$r.exec(n),o=$r.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ca(e,c===void 0?new Of(a,i,t):new kf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Gf(a),Ca(e,u)),e=u}}}class sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Vf(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Pa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Hf=37297;let Wf=0;function Xf(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Da=new Vt;function qf(i){te._getMatrix(Da,te.workingColorSpace,i);const t=`mat3( ${Da.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function La(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xf(i.getShaderSource(t),a)}else return r}function Yf(i,t){const e=qf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jf(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new F;function Kf(){te.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $f(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Zf(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jf(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function us(i){return i!==""}function Fa(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ua(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(i){return i.replace(Qf,ep)}const tp=new Map;function ep(i,t){let e=qt[t];if(e===void 0){const n=tp.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fo(e)}const np=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ia(i){return i.replace(np,ip)}function ip(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Na(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function rp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function op(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===302&&(t="ENVMAP_MODE_REFRACTION"),t}function ap(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function cp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lp(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=sp(e),c=rp(e),h=op(e),u=ap(e),d=cp(e),f=$f(e),p=Zf(r),v=s.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(us).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(us).join(`
`),m.length>0&&(m+=`
`)):(g=[Na(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),m=[Na(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?qt.tonemapping_pars_fragment:"",e.toneMapping!==0?jf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Yf("linearToOutputTexel",e.outputColorSpace),Kf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),o=fo(o),o=Fa(o,e),o=Ua(o,e),a=fo(a),a=Fa(a,e),a=Ua(a,e),o=Ia(o),a=Ia(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=M+g+o,x=M+m+a,T=Pa(s,s.VERTEX_SHADER,_),E=Pa(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(E)||"",W=L.trim(),O=I.trim(),$=G.trim();let k=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{const rt=La(s,T,"vertex"),_t=La(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+rt+`
`+_t)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||$==="")&&(nt=!1);nt&&(C.diagnostics={runnable:k,programLog:W,vertexShader:{log:O,prefix:g},fragmentShader:{log:$,prefix:m}})}s.deleteShader(T),s.deleteShader(E),P=new sr(s,v),y=Jf(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Hf)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let hp=0;class up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new dp(t),e.set(t,n)),n}}class dp{constructor(t){this.id=hp++,this.code=t,this.usedTimes=0}}function fp(i,t,e,n,s,r,o){const a=new vc,l=new up,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,C,L,I){const G=L.fog,W=I.geometry,O=y.isMeshStandardMaterial?L.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),k=$&&$.mapping===306?$.image.height:null,nt=p[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=rt!==void 0?rt.length:0;let Ct=0;W.morphAttributes.position!==void 0&&(Ct=1),W.morphAttributes.normal!==void 0&&(Ct=2),W.morphAttributes.color!==void 0&&(Ct=3);let Wt,ee,Yt,Y;if(nt){const se=Sn[nt];Wt=se.vertexShader,ee=se.fragmentShader}else Wt=y.vertexShader,ee=y.fragmentShader,l.update(y),Yt=l.getVertexShaderID(y),Y=l.getFragmentShaderID(y);const K=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),bt=I.isInstancedMesh===!0,gt=I.isBatchedMesh===!0,Bt=!!y.map,we=!!y.matcap,D=!!$,ue=!!y.aoMap,Ot=!!y.lightMap,J=!!y.bumpMap,at=!!y.normalMap,kt=!!y.displacementMap,pt=!!y.emissiveMap,Ft=!!y.metalnessMap,Ee=!!y.roughnessMap,ve=y.anisotropy>0,R=y.clearcoat>0,b=y.dispersion>0,B=y.iridescence>0,q=y.sheen>0,Z=y.transmission>0,X=ve&&!!y.anisotropyMap,At=R&&!!y.clearcoatMap,ot=R&&!!y.clearcoatNormalMap,wt=R&&!!y.clearcoatRoughnessMap,Tt=B&&!!y.iridescenceMap,it=B&&!!y.iridescenceThicknessMap,ft=q&&!!y.sheenColorMap,Ut=q&&!!y.sheenRoughnessMap,Et=!!y.specularMap,ut=!!y.specularColorMap,Xt=!!y.specularIntensityMap,U=Z&&!!y.transmissionMap,st=Z&&!!y.thicknessMap,ct=!!y.gradientMap,xt=!!y.alphaMap,tt=y.alphaTest>0,j=!!y.alphaHash,St=!!y.extensions;let Gt=0;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ge={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:Wt,fragmentShader:ee,defines:y.defines,customVertexShaderID:Yt,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:gt,batchingColor:gt&&I._colorsTexture!==null,instancing:bt,instancingColor:bt&&I.instanceColor!==null,instancingMorph:bt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:we,envMap:D,envMapMode:D&&$.mapping,envMapCubeUVHeight:k,aoMap:ue,lightMap:Ot,bumpMap:J,normalMap:at,displacementMap:d&&kt,emissiveMap:pt,normalMapObjectSpace:at&&y.normalMapType===1,normalMapTangentSpace:at&&y.normalMapType===0,metalnessMap:Ft,roughnessMap:Ee,anisotropy:ve,anisotropyMap:X,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:wt,dispersion:b,iridescence:B,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:q,sheenColorMap:ft,sheenRoughnessMap:Ut,specularMap:Et,specularColorMap:ut,specularIntensityMap:Xt,transmission:Z,transmissionMap:U,thicknessMap:st,gradientMap:ct,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:j,combine:y.combine,mapUv:Bt&&v(y.map.channel),aoMapUv:ue&&v(y.aoMap.channel),lightMapUv:Ot&&v(y.lightMap.channel),bumpMapUv:J&&v(y.bumpMap.channel),normalMapUv:at&&v(y.normalMap.channel),displacementMapUv:kt&&v(y.displacementMap.channel),emissiveMapUv:pt&&v(y.emissiveMap.channel),metalnessMapUv:Ft&&v(y.metalnessMap.channel),roughnessMapUv:Ee&&v(y.roughnessMap.channel),anisotropyMapUv:X&&v(y.anisotropyMap.channel),clearcoatMapUv:At&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(y.sheenRoughnessMap.channel),specularMapUv:Et&&v(y.specularMap.channel),specularColorMapUv:ut&&v(y.specularColorMap.channel),specularIntensityMapUv:Xt&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:st&&v(y.thicknessMap.channel),alphaMapUv:xt&&v(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(at||ve),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!W.attributes.uv&&(Bt||xt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ct,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:pt&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:St&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&y.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(S,y),_(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function _(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const S=p[y.type];let C;if(S){const L=Sn[S];C=_l.clone(L.uniforms)}else C=y.uniforms;return C}function T(y,S){let C;for(let L=0,I=h.length;L<I;L++){const G=h[L];if(G.cacheKey===S){C=G,++C.usedTimes;break}}return C===void 0&&(C=new lp(i,S,y,r),h.push(C)),C}function E(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function pp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function za(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ba(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,v,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,d,f,p,v,g){const m=o(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,v,g){const m=o(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||mp),n.length>1&&n.sort(d||za),s.length>1&&s.sort(d||za)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gp(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ba,i.set(n,[o])):s>=r.length?(o=new Ba,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ne};break;case"SpotLight":e={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function xp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let _p=0;function Mp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yp(i){const t=new vp,e=xp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new pe,o=new pe;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,M=0,_=0,x=0,T=0,E=0,A=0;c.sort(Mp);for(let y=0,S=c.length;y<S;y++){const C=c[y],L=C.color,I=C.intensity,G=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],I);A++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,k=e.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(I),O.distance=G,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[v]=O;const $=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,$.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=$.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=W,x++}v++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(L).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const $=C.shadow,k=e.get(C);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=C.shadow.matrix,_++}n.point[p]=O,p++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=f,P.pointLength=p,P.spotLength=v,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=A,n.version=_p++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const _=c[m];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Oa(i){const t=new yp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Sp(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Oa(i),t.set(s,[a])):r>=o.length?(a=new Oa(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const bp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tp(i,t,e){let n=new Tc;const s=new Dt,r=new Dt,o=new fe,a=new Pc({depthPacking:3201}),l=new Yl,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:bp,fragmentShader:wp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ie;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Jt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(E,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==3&&this.type===3,G=m===3&&this.type!==3;for(let W=0,O=E.length;W<O;W++){const $=E[W],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const nt=k.getFrameExtents();if(s.multiply(nt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y)),k.map===null||I===!0||G===!0){const _t=this.type!==3?{minFilter:1003,magFilter:1003}:{};k.map!==null&&k.map.dispose(),k.map=new an(s.x,s.y,_t),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const rt=k.getViewportCount();for(let _t=0;_t<rt;_t++){const Ct=k.getViewport(_t);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),L.viewport(o),k.updateMatrices($,_t),n=k.getFrustum(),x(A,P,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===3&&M(k,P),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,C)};function M(E,A){const P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,P,f,v,null)}function _(E,A,P,y){let S=null;const C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=S.uuid,I=A.uuid;let G=c[L];G===void 0&&(G={},c[L]=G);let W=G[I];W===void 0&&(W=S.clone(),G[I]=W,A.addEventListener("dispose",T)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,y===3?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=P}return S}function x(E,A,P,y,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===3)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const I=t.update(E),G=E.material;if(Array.isArray(G)){const W=I.groups;for(let O=0,$=W.length;O<$;O++){const k=W[O],nt=G[k.materialIndex];if(nt&&nt.visible){const rt=_(E,nt,y,S);E.onBeforeShadow(i,E,A,P,I,rt,k),i.renderBufferDirect(P,null,I,rt,E,k),E.onAfterShadow(i,E,A,P,I,rt,k)}}}else if(G.visible){const W=_(E,G,y,S);E.onBeforeShadow(i,E,A,P,I,W,null),i.renderBufferDirect(P,null,I,W,E,null),E.onAfterShadow(i,E,A,P,I,W,null)}}const L=E.children;for(let I=0,G=L.length;I<G;I++)x(L[I],A,P,y,S)}function T(E){E.target.removeEventListener("dispose",T);for(const P in c){const y=c[P],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Ep={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Ap(i,t){function e(){let U=!1;const st=new fe;let ct=null;const xt=new fe(0,0,0,0);return{setMask:function(tt){ct!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),ct=tt)},setLocked:function(tt){U=tt},setClear:function(tt,j,St,Gt,ge){ge===!0&&(tt*=Gt,j*=Gt,St*=Gt),st.set(tt,j,St,Gt),xt.equals(st)===!1&&(i.clearColor(tt,j,St,Gt),xt.copy(st))},reset:function(){U=!1,ct=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,ct=null,xt=null,tt=null;return{setReversed:function(j){if(st!==j){const St=t.get("EXT_clip_control");j?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),st=j;const Gt=tt;tt=null,this.setClear(Gt)}},getReversed:function(){return st},setTest:function(j){j?K(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(j){ct!==j&&!U&&(i.depthMask(j),ct=j)},setFunc:function(j){if(st&&(j=Ep[j]),xt!==j){switch(j){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=j}},setLocked:function(j){U=j},setClear:function(j){tt!==j&&(st&&(j=1-j),i.clearDepth(j),tt=j)},reset:function(){U=!1,ct=null,xt=null,tt=null,st=!1}}}function s(){let U=!1,st=null,ct=null,xt=null,tt=null,j=null,St=null,Gt=null,ge=null;return{setTest:function(se){U||(se?K(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(se){st!==se&&!U&&(i.stencilMask(se),st=se)},setFunc:function(se,En,Mn){(ct!==se||xt!==En||tt!==Mn)&&(i.stencilFunc(se,En,Mn),ct=se,xt=En,tt=Mn)},setOp:function(se,En,Mn){(j!==se||St!==En||Gt!==Mn)&&(i.stencilOp(se,En,Mn),j=se,St=En,Gt=Mn)},setLocked:function(se){U=se},setClear:function(se){ge!==se&&(i.clearStencil(se),ge=se)},reset:function(){U=!1,st=null,ct=null,xt=null,tt=null,j=null,St=null,Gt=null,ge=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,T=null,E=null,A=new ne(0,0,0),P=0,y=!1,S=null,C=null,L=null,I=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=$>=2);let nt=null,rt={};const _t=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Wt=new fe().fromArray(_t),ee=new fe().fromArray(Ct);function Yt(U,st,ct,xt){const tt=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ct;St++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(st+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return j}const Y={};Y[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(3),J(!1),at(1),K(i.CULL_FACE),ue(0);function K(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function bt(U,st){return u[U]!==st?(i.bindFramebuffer(U,st),u[U]=st,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=st),!0):!1}function gt(U,st){let ct=f,xt=!1;if(U){ct=d.get(st),ct===void 0&&(ct=[],d.set(st,ct));const tt=U.textures;if(ct.length!==tt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let j=0,St=tt.length;j<St;j++)ct[j]=i.COLOR_ATTACHMENT0+j;ct.length=tt.length,xt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ct)}function Bt(U){return p!==U?(i.useProgram(U),p=U,!0):!1}const we={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};we[103]=i.MIN,we[104]=i.MAX;const D={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function ue(U,st,ct,xt,tt,j,St,Gt,ge,se){if(U===0){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),U!==5){if(U!==g||se!==y){if((m!==100||x!==100)&&(i.blendEquation(i.FUNC_ADD),m=100,x=100),se)switch(U){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,T=null,E=null,A.set(0,0,0),P=0,g=U,y=se}return}tt=tt||st,j=j||ct,St=St||xt,(st!==m||tt!==x)&&(i.blendEquationSeparate(we[st],we[tt]),m=st,x=tt),(ct!==M||xt!==_||j!==T||St!==E)&&(i.blendFuncSeparate(D[ct],D[xt],D[j],D[St]),M=ct,_=xt,T=j,E=St),(Gt.equals(A)===!1||ge!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ge),A.copy(Gt),P=ge),g=U,y=!1}function Ot(U,st){U.side===2?mt(i.CULL_FACE):K(i.CULL_FACE);let ct=U.side===1;st&&(ct=!ct),J(ct),U.blending===1&&U.transparent===!1?ue(0):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function at(U){U!==0?(K(i.CULL_FACE),U!==C&&(U===1?i.cullFace(i.BACK):U===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=U}function kt(U){U!==L&&(O&&i.lineWidth(U),L=U)}function pt(U,st,ct){U?(K(i.POLYGON_OFFSET_FILL),(I!==st||G!==ct)&&(i.polygonOffset(st,ct),I=st,G=ct)):mt(i.POLYGON_OFFSET_FILL)}function Ft(U){U?K(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Ee(U){U===void 0&&(U=i.TEXTURE0+W-1),nt!==U&&(i.activeTexture(U),nt=U)}function ve(U,st,ct){ct===void 0&&(nt===null?ct=i.TEXTURE0+W-1:ct=nt);let xt=rt[ct];xt===void 0&&(xt={type:void 0,texture:void 0},rt[ct]=xt),(xt.type!==U||xt.texture!==st)&&(nt!==ct&&(i.activeTexture(ct),nt=ct),i.bindTexture(U,st||Y[U]),xt.type=U,xt.texture=st)}function R(){const U=rt[nt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){Wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Wt.copy(U))}function Ut(U){ee.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function Et(U,st){let ct=c.get(st);ct===void 0&&(ct=new WeakMap,c.set(st,ct));let xt=ct.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(st,U.name),ct.set(U,xt))}function ut(U,st){const xt=c.get(st).get(U);l.get(st)!==xt&&(i.uniformBlockBinding(st,xt,U.__bindingPointIndex),l.set(st,xt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,rt={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,_=null,x=null,T=null,E=null,A=new ne(0,0,0),P=0,y=!1,S=null,C=null,L=null,I=null,G=null,Wt.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:mt,bindFramebuffer:bt,drawBuffers:gt,useProgram:Bt,setBlending:ue,setMaterial:Ot,setFlipSided:J,setCullFace:at,setLineWidth:kt,setPolygonOffset:pt,setScissorTest:Ft,activeTexture:Ee,bindTexture:ve,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:Tt,texImage3D:it,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:wt,texSubImage2D:q,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:ft,viewport:Ut,reset:Xt}}function Rp(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return f?new OffscreenCanvas(R,b):_s("canvas")}function v(R,b,B){let q=1;const Z=ve(R);if((Z.width>B||Z.height>B)&&(q=B/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(q*Z.width),At=Math.floor(q*Z.height);u===void 0&&(u=p(X,At));const ot=b?p(X,At):u;return ot.width=X,ot.height=At,ot.getContext("2d").drawImage(R,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+At+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,b,B,q,Z=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=b;if(b===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),b===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),b===i.RGBA){const At=Z?cr:te.getTransfer(q);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=At===le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(R,b){let B;return R?b===null||b===1014||b===1020?B=i.DEPTH24_STENCIL8:b===1015?B=i.DEPTH32F_STENCIL8:b===1012&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?B=i.DEPTH_COMPONENT24:b===1015?B=i.DEPTH_COMPONENT32F:b===1012&&(B=i.DEPTH_COMPONENT16),B}function T(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),S(b)}function P(R){const b=n.get(R);if(b.__webglInit===void 0)return;const B=R.source,q=d.get(B);if(q){const Z=q[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&y(R),Object.keys(q).length===0&&d.delete(B)}n.remove(R)}function y(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const B=R.source,q=d.get(B);delete q[b.__cacheKey],o.memory.textures--}function S(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let Z=0;Z<b.__webglFramebuffer[q].length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[q][Z]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=R.textures;for(let q=0,Z=B.length;q<Z;q++){const X=n.get(B[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(B[q])}n.remove(R)}let C=0;function L(){C=0}function I(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function G(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function W(R,b){const B=n.get(R);if(R.isVideoTexture&&Ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,b);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function O(R,b){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function $(R,b){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function k(R,b){const B=n.get(R);if(R.version>0&&B.__version!==R.version){K(B,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}const nt={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},rt={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},_t={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Ct(R,b){if(b.type===1015&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,nt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003||b.minFilter!==1005&&b.minFilter!==1008||b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(R,b){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const q=b.source;let Z=d.get(q);Z===void 0&&(Z={},d.set(q,Z));const X=G(b);if(X!==R.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[X].usedTimes++;const At=Z[R.__cacheKey];At!==void 0&&(Z[R.__cacheKey].usedTimes--,At.usedTimes===0&&y(b)),R.__cacheKey=X,R.__webglTexture=Z[X].texture}return B}function ee(R,b,B){return Math.floor(Math.floor(R/B)/b)}function Yt(R,b,B,q){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,q,b.data);else{X.sort((it,ft)=>it.start-ft.start);let At=0;for(let it=1;it<X.length;it++){const ft=X[At],Ut=X[it],Et=ft.start+ft.count,ut=ee(Ut.start,b.width,4),Xt=ee(ft.start,b.width,4);Ut.start<=Et+1&&ut===Xt&&ee(Ut.start+Ut.count-1,b.width,4)===ut?ft.count=Math.max(ft.count,Ut.start+Ut.count-ft.start):(++At,X[At]=Ut)}X.length=At+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let it=0,ft=X.length;it<ft;it++){const Ut=X[it],Et=Math.floor(Ut.start/4),ut=Math.ceil(Ut.count/4),Xt=Et%b.width,U=Math.floor(Et/b.width),st=ut,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Xt,U,st,ct,B,q,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Y(R,b,B){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const Z=Wt(R,b),X=b.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+B);const At=n.get(X);if(X.version!==At.__version||Z===!0){e.activeTexture(i.TEXTURE0+B);const ot=te.getPrimaries(te.workingColorSpace),wt=b.colorSpace===""?null:te.getPrimaries(b.colorSpace),Tt=b.colorSpace===""||ot===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=v(b.image,!1,s.maxTextureSize);it=Ee(b,it);const ft=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let Et=_(b.internalFormat,ft,Ut,b.colorSpace,b.isVideoTexture);Ct(q,b);let ut;const Xt=b.mipmaps,U=b.isVideoTexture!==!0,st=At.__version===void 0||Z===!0,ct=X.dataReady,xt=T(b,it);if(b.isDepthTexture)Et=x(b.format===1027,b.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,Et,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,ft,Ut,null));else if(b.isDataTexture)if(Xt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,Xt[0].width,Xt[0].height);for(let tt=0,j=Xt.length;tt<j;tt++)ut=Xt[tt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Ut,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Ut,ut.data);b.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,it.width,it.height),ct&&Yt(b,it,ft,Ut)):e.texImage2D(i.TEXTURE_2D,0,Et,it.width,it.height,0,ft,Ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,Xt[0].width,Xt[0].height,it.depth);for(let tt=0,j=Xt.length;tt<j;tt++)if(ut=Xt[tt],b.format!==1023)if(ft!==null)if(U){if(ct)if(b.layerUpdates.size>0){const St=ma(ut.width,ut.height,b.format,b.type);for(const Gt of b.layerUpdates){const ge=ut.data.subarray(Gt*St/ut.data.BYTES_PER_ELEMENT,(Gt+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Gt,ut.width,ut.height,1,ft,ge)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,it.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,ft,Ut,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,it.depth,0,ft,Ut,ut.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,xt,Et,Xt[0].width,Xt[0].height);for(let tt=0,j=Xt.length;tt<j;tt++)ut=Xt[tt],b.format!==1023?ft!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Ut,ut.data):e.texImage2D(i.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Ut,ut.data)}else if(b.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Et,it.width,it.height,it.depth),ct)if(b.layerUpdates.size>0){const tt=ma(it.width,it.height,b.format,b.type);for(const j of b.layerUpdates){const St=it.data.subarray(j*tt/it.data.BYTES_PER_ELEMENT,(j+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ft,Ut,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(b.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,xt,Et,it.width,it.height,it.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Ut,it.data)):e.texImage3D(i.TEXTURE_3D,0,Et,it.width,it.height,it.depth,0,ft,Ut,it.data);else if(b.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,xt,Et,it.width,it.height);else{let tt=it.width,j=it.height;for(let St=0;St<xt;St++)e.texImage2D(i.TEXTURE_2D,St,Et,tt,j,0,ft,Ut,null),tt>>=1,j>>=1}}else if(Xt.length>0){if(U&&st){const tt=ve(Xt[0]);e.texStorage2D(i.TEXTURE_2D,xt,Et,tt.width,tt.height)}for(let tt=0,j=Xt.length;tt<j;tt++)ut=Xt[tt],U?ct&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft,Ut,ut):e.texImage2D(i.TEXTURE_2D,tt,Et,ft,Ut,ut);b.generateMipmaps=!1}else if(U){if(st){const tt=ve(it);e.texStorage2D(i.TEXTURE_2D,xt,Et,tt.width,tt.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ut,it)}else e.texImage2D(i.TEXTURE_2D,0,Et,ft,Ut,it);g(b)&&m(q),At.__version=X.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,B){if(b.image.length!==6)return;const q=Wt(R,b),Z=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);const X=n.get(Z);if(Z.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+B);const At=te.getPrimaries(te.workingColorSpace),ot=b.colorSpace===""?null:te.getPrimaries(b.colorSpace),wt=b.colorSpace===""||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Tt&&!it?ft[j]=v(b.image[j],!0,s.maxCubemapSize):ft[j]=it?b.image[j].image:b.image[j],ft[j]=Ee(b,ft[j]);const Ut=ft[0],Et=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),Xt=_(b.internalFormat,Et,ut,b.colorSpace),U=b.isVideoTexture!==!0,st=X.__version===void 0||q===!0,ct=Z.dataReady;let xt=T(b,Ut);Ct(i.TEXTURE_CUBE_MAP,b);let tt;if(Tt){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Xt,Ut.width,Ut.height);for(let j=0;j<6;j++){tt=ft[j].mipmaps;for(let St=0;St<tt.length;St++){const Gt=tt[St];b.format!==1023?Et!==null?U?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,Gt.width,Gt.height,Et,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,Gt.width,Gt.height,Et,ut,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,Xt,Gt.width,Gt.height,0,Et,ut,Gt.data)}}}else{if(tt=b.mipmaps,U&&st){tt.length>0&&xt++;const j=ve(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Xt,j.width,j.height)}for(let j=0;j<6;j++)if(it){U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Et,ut,ft[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,ft[j].width,ft[j].height,0,Et,ut,ft[j].data);for(let St=0;St<tt.length;St++){const ge=tt[St].image[j].image;U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,ge.width,ge.height,Et,ut,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,Xt,ge.width,ge.height,0,Et,ut,ge.data)}}else{U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ut,ft[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,Et,ut,ft[j]);for(let St=0;St<tt.length;St++){const Gt=tt[St];U?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,Et,ut,Gt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,Xt,Et,ut,Gt.image[j])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),X.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function mt(R,b,B,q,Z,X){const At=r.convert(B.format,B.colorSpace),ot=r.convert(B.type),wt=_(B.internalFormat,At,ot,B.colorSpace),Tt=n.get(b),it=n.get(B);if(it.__renderTarget=b,!Tt.__hasExternalTextures){const ft=Math.max(1,b.width>>X),Ut=Math.max(1,b.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,wt,ft,Ut,b.depth,0,At,ot,null):e.texImage2D(Z,X,wt,ft,Ut,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Z,it.__webglTexture,0,kt(b)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Z,it.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(R,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const q=b.depthTexture,Z=q&&q.isDepthTexture?q.type:null,X=x(b.stencilBuffer,Z),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=kt(b);pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{const q=b.textures;for(let Z=0;Z<q.length;Z++){const X=q[Z],At=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),wt=_(X.internalFormat,At,ot,X.colorSpace),Tt=kt(b);B&&pt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,wt,b.width,b.height):pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const Z=q.__webglTexture,X=kt(b);if(b.depthTexture.format===1026)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(b.depthTexture.format===1027)pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Bt(R){const b=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?gt(b.__webglFramebuffer[0],R):gt(b.__webglFramebuffer,R)}else if(B){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),bt(b.__webglDepthbuffer[q],R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),bt(b.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(R,b,B){const q=n.get(R);b!==void 0&&mt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Bt(R)}function D(R){const b=R.texture,B=n.get(R),q=n.get(b);R.addEventListener("dispose",A);const Z=R.textures,X=R.isWebGLCubeRenderTarget===!0,At=Z.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let wt=0;wt<b.mipmaps.length;wt++)B.__webglFramebuffer[ot][wt]=i.createFramebuffer()}else B.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)B.__webglFramebuffer[ot]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,wt=Z.length;ot<wt;ot++){const Tt=n.get(Z[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const wt=Z[ot];B.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Tt=r.convert(wt.format,wt.colorSpace),it=r.convert(wt.type),ft=_(wt.internalFormat,Tt,it,wt.colorSpace,R.isXRRenderTarget===!0),Ut=kt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)mt(B.__webglFramebuffer[ot][wt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt);else mt(B.__webglFramebuffer[ot],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,wt=Z.length;ot<wt;ot++){const Tt=Z[ot],it=n.get(Tt);let ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),Ct(ft,Tt),mt(B.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+ot,ft,0),g(Tt)&&m(ft)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,q.__webglTexture),Ct(ot,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)mt(B.__webglFramebuffer[wt],R,b,i.COLOR_ATTACHMENT0,ot,wt);else mt(B.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,ot,0);g(b)&&m(ot),e.unbindTexture()}R.depthBuffer&&Bt(R)}function ue(R){const b=R.textures;for(let B=0,q=b.length;B<q;B++){const Z=b[B];if(g(Z)){const X=M(R),At=n.get(Z).__webglTexture;e.bindTexture(X,At),m(X),e.unbindTexture()}}}const Ot=[],J=[];function at(R){if(R.samples>0){if(pt(R)===!1){const b=R.textures,B=R.width,q=R.height;let Z=i.COLOR_BUFFER_BIT;const X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),ot=b.length>1;if(ot)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const wt=R.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const it=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,B,q,0,0,B,q,Z,i.NEAREST),l===!0&&(Ot.length=0,J.length=0,Ot.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ot.push(X),J.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const it=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function kt(R){return Math.min(s.maxSamples,R.samples)}function pt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ft(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ee(R,b){const B=R.colorSpace,q=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==ji&&B!==""&&(te.getTransfer(B)===le?(q!==1023||Z!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=we,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=pt}function Cp(i,t){function e(n,s=""){let r;const o=te.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Pp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dp=`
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

}`;class Lp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ec(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new me({vertexShader:Pp,fragmentShader:Dp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fp extends Zi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Lp,m={},M=e.getContextAttributes();let _=null,x=null;const T=[],E=[],A=new Dt;let P=null;const y=new Qe;y.viewport=new fe;const S=new Qe;S.viewport=new fe;const C=[y,S],L=new Ql;let I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=T[Y];return K===void 0&&(K=new Or,T[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=T[Y];return K===void 0&&(K=new Or,T[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=T[Y];return K===void 0&&(K=new Or,T[Y]=K),K.getHandSpace()};function W(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const mt=T[K];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<T.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,T[Y].disconnect(K))}I=null,G=null,g.reset();for(const Y in m)delete m[Y];t.setRenderTarget(_),f=null,d=null,u=null,s=null,x=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,bt=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?1027:1026,bt=M.stencil?1020:1014);const Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new an(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Ao(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new an(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let K=0;K<Y.removed.length;K++){const mt=Y.removed[K],bt=E.indexOf(mt);bt>=0&&(E[bt]=null,T[bt].disconnect(mt))}for(let K=0;K<Y.added.length;K++){const mt=Y.added[K];let bt=E.indexOf(mt);if(bt===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=E.length){E.push(mt),bt=Bt;break}else if(E[Bt]===null){E[Bt]=mt,bt=Bt;break}if(bt===-1)break}const gt=T[bt];gt&&gt.connect(mt)}}const k=new F,nt=new F;function rt(Y,K,mt){k.setFromMatrixPosition(K.matrixWorld),nt.setFromMatrixPosition(mt.matrixWorld);const bt=k.distanceTo(nt),gt=K.projectionMatrix.elements,Bt=mt.projectionMatrix.elements,we=gt[14]/(gt[10]-1),D=gt[14]/(gt[10]+1),ue=(gt[9]+1)/gt[5],Ot=(gt[9]-1)/gt[5],J=(gt[8]-1)/gt[0],at=(Bt[8]+1)/Bt[0],kt=we*J,pt=we*at,Ft=bt/(-J+at),Ee=Ft*-J;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ee),Y.translateZ(Ft),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),gt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ve=we+Ft,R=D+Ft,b=kt-Ee,B=pt+(bt-Ee),q=ue*D/R*ve,Z=Ot*D/R*ve;Y.projectionMatrix.makePerspective(b,B,q,Z,ve,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _t(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,mt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),L.near=S.near=y.near=K,L.far=S.far=y.far=mt,(I!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,G=L.far),L.layers.mask=Y.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const bt=Y.parent,gt=L.cameras;_t(L,bt);for(let Bt=0;Bt<gt.length;Bt++)_t(gt[Bt],bt);gt.length===2?rt(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),Ct(Y,L,bt)};function Ct(Y,K,mt){mt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=lo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let Wt=null;function ee(Y,K){if(h=K.getViewerPose(c||o),p=K,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let bt=!1;mt.length!==L.cameras.length&&(L.cameras.length=0,bt=!0);for(let D=0;D<mt.length;D++){const ue=mt[D];let Ot=null;if(f!==null)Ot=f.getViewport(ue);else{const at=u.getViewSubImage(d,ue);Ot=at.viewport,D===0&&(t.setRenderTargetTextures(x,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(x))}let J=C[D];J===void 0&&(J=new Qe,J.layers.enable(D),J.viewport=new fe,C[D]=J),J.matrix.fromArray(ue.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ue.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),D===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),bt===!0&&L.cameras.push(J)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(mt[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<mt.length;D++){const ue=mt[D].camera;if(ue){let Ot=m[ue];Ot||(Ot=new Ec,m[ue]=Ot);const J=u.getCameraImage(ue);Ot.sourceTexture=J}}}}for(let mt=0;mt<T.length;mt++){const bt=E[mt],gt=T[mt];bt!==null&&gt!==void 0&&gt.update(bt,K,c||o)}Wt&&Wt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}const Yt=new Lc;Yt.setAnimationLoop(ee),this.setAnimationLoop=function(Y){Wt=Y},this.dispose=function(){}}}const ii=new cn,Up=new pe;function Ip(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Sc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),_=M.envMap,x=M.envMapRotation;_&&(g.envMap.value=_,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),g.envMapRotation.value.setFromMatrix4(Up.makeRotationFromEuler(ii)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Np(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=s[M.id];x===void 0&&(p(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const T=_.program;n.updateUBOMapping(M,T);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const x=i.createBuffer(),T=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,A=x.length;E<A;E++){const P=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,S=P.length;y<S;y++){const C=P[y];if(f(C,E,y,T)===!0){const L=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let W=0;W<I.length;W++){const O=I[W],$=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+G,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,x,T){const E=M.value,A=_+"_"+x;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function p(M){const _=M.uniforms;let x=0;const T=16;for(let A=0,P=_.length;A<P;A++){const y=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,C=y.length;S<C;S++){const L=y[S],I=Array.isArray(L.value)?L.value:[L.value];for(let G=0,W=I.length;G<W;G++){const O=I[G],$=v(O),k=x%T,nt=k%$.boundary,rt=k+nt;x+=nt,rt!==0&&T-rt<$.storage&&(x+=T-rt),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=$.storage}}}const E=x%T;return E>0&&(x+=T-E),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class zp{constructor(t={}){const{canvas:e=Qc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=on;let E=0,A=0,P=null,y=-1,S=null;const C=new fe,L=new fe;let I=null;const G=new ne(0);let W=0,O=e.width,$=e.height,k=1,nt=null,rt=null;const _t=new fe(0,0,O,$),Ct=new fe(0,0,O,$);let Wt=!1;const ee=new Tc;let Yt=!1,Y=!1;const K=new pe,mt=new F,bt=new fe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function we(){return P===null?k:1}let D=n;function ue(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const N="webgl2";if(D=ue(N,w),D===null)throw ue(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ot,J,at,kt,pt,Ft,Ee,ve,R,b,B,q,Z,X,At,ot,wt,Tt,it,ft,Ut,Et,ut,Xt;function U(){Ot=new qd(D),Ot.init(),Et=new Cp(D,Ot),J=new Od(D,Ot,t,Et),at=new Ap(D,Ot),J.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),kt=new Kd(D),pt=new pp,Ft=new Rp(D,Ot,at,pt,J,Et,kt),Ee=new Gd(x),ve=new Xd(x),R=new eh(D),ut=new zd(D,R),b=new Yd(D,R,kt,ut),B=new Zd(D,b,R,kt),it=new $d(D,J,Ft),ot=new kd(pt),q=new fp(x,Ee,ve,Ot,J,ut,ot),Z=new Ip(x,pt),X=new gp,At=new Sp(Ot),Tt=new Nd(x,Ee,ve,at,B,f,l),wt=new Tp(x,B,J),Xt=new Np(D,kt,J,at),ft=new Bd(D,Ot,kt),Ut=new jd(D,Ot,kt),kt.programs=q.programs,x.capabilities=J,x.extensions=Ot,x.properties=pt,x.renderLists=X,x.shadowMap=wt,x.state=at,x.info=kt}U();const st=new Fp(x,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(O,$,!1))},this.getSize=function(w){return w.set(O,$)},this.setSize=function(w,N,V=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,$=N,e.width=Math.floor(w*k),e.height=Math.floor(N*k),V===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(O*k,$*k).floor()},this.setDrawingBufferSize=function(w,N,V){O=w,$=N,k=V,e.width=Math.floor(w*V),e.height=Math.floor(N*V),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,N,V,H){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,N,V,H),at.viewport(C.copy(_t).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,N,V,H){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,N,V,H),at.scissor(L.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){at.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,V=!0){let H=0;if(w){let z=!1;if(P!==null){const et=P.texture.format;z=et===1033||et===1031||et===1029}if(z){const et=P.texture.type,dt=et===1009||et===1014||et===1012||et===1020||et===1017||et===1018,yt=Tt.getClearColor(),vt=Tt.getClearAlpha(),Lt=yt.r,It=yt.g,Rt=yt.b;dt?(p[0]=Lt,p[1]=It,p[2]=Rt,p[3]=vt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Lt,v[1]=It,v[2]=Rt,v[3]=vt,D.clearBufferiv(D.COLOR,0,v))}else H|=D.COLOR_BUFFER_BIT}N&&(H|=D.DEPTH_BUFFER_BIT),V&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Tt.dispose(),X.dispose(),At.dispose(),pt.dispose(),Ee.dispose(),ve.dispose(),B.dispose(),ut.dispose(),Xt.dispose(),q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Mn),st.removeEventListener("sessionend",ko),$n.stop()};function ct(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=kt.autoReset,N=wt.enabled,V=wt.autoUpdate,H=wt.needsUpdate,z=wt.type;U(),kt.autoReset=w,wt.enabled=N,wt.autoUpdate=V,wt.needsUpdate=H,wt.type=z}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const N=w.target;N.removeEventListener("dispose",j),St(N)}function St(w){Gt(w),pt.remove(w)}function Gt(w){const N=pt.get(w).programs;N!==void 0&&(N.forEach(function(V){q.releaseProgram(V)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,V,H,z,et){N===null&&(N=gt);const dt=z.isMesh&&z.matrixWorld.determinant()<0,yt=qc(w,N,V,H,z);at.setMaterial(H,dt);let vt=V.index,Lt=1;if(H.wireframe===!0){if(vt=b.getWireframeAttribute(V),vt===void 0)return;Lt=2}const It=V.drawRange,Rt=V.attributes.position;let $t=It.start*Lt,oe=(It.start+It.count)*Lt;et!==null&&($t=Math.max($t,et.start*Lt),oe=Math.min(oe,(et.start+et.count)*Lt)),vt!==null?($t=Math.max($t,0),oe=Math.min(oe,vt.count)):Rt!=null&&($t=Math.max($t,0),oe=Math.min(oe,Rt.count));const Te=oe-$t;if(Te<0||Te===1/0)return;ut.setup(z,H,yt,V,vt);let xe,de=ft;if(vt!==null&&(xe=R.get(vt),de=Ut,de.setIndex(xe)),z.isMesh)H.wireframe===!0?(at.setLineWidth(H.wireframeLinewidth*we()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(z.isLine){let Pt=H.linewidth;Pt===void 0&&(Pt=1),at.setLineWidth(Pt*we()),z.isLineSegments?de.setMode(D.LINES):z.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else z.isPoints?de.setMode(D.POINTS):z.isSprite&&de.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))de.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Pt=z._multiDrawStarts,ye=z._multiDrawCounts,Qt=z._multiDrawCount,Xe=vt?R.get(vt).bytesPerElement:1,mi=pt.get(H).currentProgram.getUniforms();for(let qe=0;qe<Qt;qe++)mi.setValue(D,"_gl_DrawID",qe),de.render(Pt[qe]/Xe,ye[qe])}else if(z.isInstancedMesh)de.renderInstances($t,Te,z.count);else if(V.isInstancedBufferGeometry){const Pt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ye=Math.min(V.instanceCount,Pt);de.renderInstances($t,Te,ye)}else de.render($t,Te)};function ge(w,N,V){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Rs(w,N,V),w.side=0,w.needsUpdate=!0,Rs(w,N,V),w.side=2):Rs(w,N,V)}this.compile=function(w,N,V=null){V===null&&(V=w),m=At.get(V),m.init(N),_.push(m),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const H=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const et=z.material;if(et)if(Array.isArray(et))for(let dt=0;dt<et.length;dt++){const yt=et[dt];ge(yt,V,z),H.add(yt)}else ge(et,V,z),H.add(et)}),m=_.pop(),H},this.compileAsync=function(w,N,V=null){const H=this.compile(w,N,V);return new Promise(z=>{function et(){if(H.forEach(function(dt){pt.get(dt).currentProgram.isReady()&&H.delete(dt)}),H.size===0){z(w);return}setTimeout(et,10)}Ot.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let se=null;function En(w){se&&se(w)}function Mn(){$n.stop()}function ko(){$n.start()}const $n=new Lc;$n.setAnimationLoop(En),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(w){se=w,st.setAnimationLoop(w),w===null?$n.stop():$n.start()},st.addEventListener("sessionstart",Mn),st.addEventListener("sessionend",ko),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,P),m=At.get(w,_.length),m.init(N),_.push(m),K.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ee.setFromProjectionMatrix(K,2e3,N.reversedDepth),Y=this.localClippingEnabled,Yt=ot.init(this.clippingPlanes,Y),g=X.get(w,M.length),g.init(),M.push(g),st.enabled===!0&&st.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&mr(et,N,-1/0,x.sortObjects)}mr(w,N,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(nt,rt),Bt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Bt&&Tt.addToRenderList(g,w),this.info.render.frame++,Yt===!0&&ot.beginShadows();const V=m.state.shadowsArray;wt.render(V,w,N),Yt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,z=g.transmissive;if(m.setupLights(),N.isArrayCamera){const et=N.cameras;if(z.length>0)for(let dt=0,yt=et.length;dt<yt;dt++){const vt=et[dt];Vo(H,z,w,vt)}Bt&&Tt.render(w);for(let dt=0,yt=et.length;dt<yt;dt++){const vt=et[dt];Go(g,w,vt,vt.viewport)}}else z.length>0&&Vo(H,z,w,N),Bt&&Tt.render(w),Go(g,w,N);P!==null&&A===0&&(Ft.updateMultisampleRenderTarget(P),Ft.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,N),ut.resetDefaultState(),y=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],Yt===!0&&ot.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function mr(w,N,V,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ee.intersectsSprite(w)){H&&bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(K);const dt=B.update(w),yt=w.material;yt.visible&&g.push(w,dt,yt,V,bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ee.intersectsObject(w))){const dt=B.update(w),yt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),bt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),bt.copy(dt.boundingSphere.center)),bt.applyMatrix4(w.matrixWorld).applyMatrix4(K)),Array.isArray(yt)){const vt=dt.groups;for(let Lt=0,It=vt.length;Lt<It;Lt++){const Rt=vt[Lt],$t=yt[Rt.materialIndex];$t&&$t.visible&&g.push(w,dt,$t,V,bt.z,Rt)}}else yt.visible&&g.push(w,dt,yt,V,bt.z,null)}}const et=w.children;for(let dt=0,yt=et.length;dt<yt;dt++)mr(et[dt],N,V,H)}function Go(w,N,V,H){const z=w.opaque,et=w.transmissive,dt=w.transparent;m.setupLightsView(V),Yt===!0&&ot.setGlobalState(x.clippingPlanes,V),H&&at.viewport(C.copy(H)),z.length>0&&As(z,N,V),et.length>0&&As(et,N,V),dt.length>0&&As(dt,N,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Vo(w,N,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new an(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const et=m.state.transmissionRenderTarget[H.id],dt=H.viewport||C;et.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);const yt=x.getRenderTarget(),vt=x.getActiveCubeFace(),Lt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(G),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&Tt.render(V);const It=x.toneMapping;x.toneMapping=0;const Rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),Yt===!0&&ot.setGlobalState(x.clippingPlanes,H),As(w,V,H),Ft.updateMultisampleRenderTarget(et),Ft.updateRenderTargetMipmap(et),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let oe=0,Te=N.length;oe<Te;oe++){const xe=N[oe],de=xe.object,Pt=xe.geometry,ye=xe.material,Qt=xe.group;if(ye.side===2&&de.layers.test(H.layers)){const Xe=ye.side;ye.side=1,ye.needsUpdate=!0,Ho(de,V,H,Pt,ye,Qt),ye.side=Xe,ye.needsUpdate=!0,$t=!0}}$t===!0&&(Ft.updateMultisampleRenderTarget(et),Ft.updateRenderTargetMipmap(et))}x.setRenderTarget(yt,vt,Lt),x.setClearColor(G,W),Rt!==void 0&&(H.viewport=Rt),x.toneMapping=It}function As(w,N,V){const H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,et=w.length;z<et;z++){const dt=w[z],yt=dt.object,vt=dt.geometry,Lt=dt.group;let It=dt.material;It.allowOverride===!0&&H!==null&&(It=H),yt.layers.test(V.layers)&&Ho(yt,N,V,vt,It,Lt)}}function Ho(w,N,V,H,z,et){w.onBeforeRender(x,N,V,H,z,et),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,N,V,H,w,et),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,x.renderBufferDirect(V,N,H,z,w,et),z.side=0,z.needsUpdate=!0,x.renderBufferDirect(V,N,H,z,w,et),z.side=2):x.renderBufferDirect(V,N,H,z,w,et),w.onAfterRender(x,N,V,H,z,et)}function Rs(w,N,V){N.isScene!==!0&&(N=gt);const H=pt.get(w),z=m.state.lights,et=m.state.shadowsArray,dt=z.state.version,yt=q.getParameters(w,z.state,et,N,V),vt=q.getProgramCacheKey(yt);let Lt=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?ve:Ee).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",j),Lt=new Map,H.programs=Lt);let It=Lt.get(vt);if(It!==void 0){if(H.currentProgram===It&&H.lightsStateVersion===dt)return Xo(w,yt),It}else yt.uniforms=q.getUniforms(w),w.onBeforeCompile(yt,x),It=q.acquireProgram(yt,vt),Lt.set(vt,It),H.uniforms=yt.uniforms;const Rt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),Xo(w,yt),H.needsLights=jc(w),H.lightsStateVersion=dt,H.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=It,H.uniformsList=null,It}function Wo(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Xo(w,N){const V=pt.get(w);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function qc(w,N,V,H,z){N.isScene!==!0&&(N=gt),Ft.resetTextureUnits();const et=N.fog,dt=H.isMeshStandardMaterial?N.environment:null,yt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ji,vt=(H.isMeshStandardMaterial?ve:Ee).get(H.envMap||dt),Lt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,It=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Rt=!!V.morphAttributes.position,$t=!!V.morphAttributes.normal,oe=!!V.morphAttributes.color;let Te=0;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=x.toneMapping);const xe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,de=xe!==void 0?xe.length:0,Pt=pt.get(H),ye=m.state.lights;if(Yt===!0&&(Y===!0||w!==S)){const Be=w===S&&H.id===y;ot.setState(H,w,Be)}let Qt=!1;H.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==ye.state.version||Pt.outputColorSpace!==yt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==vt||H.fog===!0&&Pt.fog!==et||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ot.numPlanes||Pt.numIntersection!==ot.numIntersection)||Pt.vertexAlphas!==Lt||Pt.vertexTangents!==It||Pt.morphTargets!==Rt||Pt.morphNormals!==$t||Pt.morphColors!==oe||Pt.toneMapping!==Te||Pt.morphTargetsCount!==de)&&(Qt=!0):(Qt=!0,Pt.__version=H.version);let Xe=Pt.currentProgram;Qt===!0&&(Xe=Rs(H,N,z));let mi=!1,qe=!1,ts=!1;const Se=Xe.getUniforms(),tn=Pt.uniforms;if(at.useProgram(Xe.program)&&(mi=!0,qe=!0,ts=!0),H.id!==y&&(y=H.id,qe=!0),mi||S!==w){at.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",w.projectionMatrix),Se.setValue(D,"viewMatrix",w.matrixWorldInverse);const He=Se.map.cameraPosition;He!==void 0&&He.setValue(D,mt.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Se.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,qe=!0,ts=!0)}if(z.isSkinnedMesh){Se.setOptional(D,z,"bindMatrix"),Se.setOptional(D,z,"bindMatrixInverse");const Be=z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Se.setValue(D,"boneTexture",Be.boneTexture,Ft))}z.isBatchedMesh&&(Se.setOptional(D,z,"batchingTexture"),Se.setValue(D,"batchingTexture",z._matricesTexture,Ft),Se.setOptional(D,z,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",z._indirectTexture,Ft),Se.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",z._colorsTexture,Ft));const en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&it.update(z,V,Xe),(qe||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,Se.setValue(D,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(tn.envMap.value=vt,tn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(tn.envMapIntensity.value=N.environmentIntensity),qe&&(Se.setValue(D,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Yc(tn,ts),et&&H.fog===!0&&Z.refreshFogUniforms(tn,et),Z.refreshMaterialUniforms(tn,H,k,$,m.state.transmissionRenderTarget[w.id]),sr.upload(D,Wo(Pt),tn,Ft)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(sr.upload(D,Wo(Pt),tn,Ft),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Se.setValue(D,"center",z.center),Se.setValue(D,"modelViewMatrix",z.modelViewMatrix),Se.setValue(D,"normalMatrix",z.normalMatrix),Se.setValue(D,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Be=H.uniformsGroups;for(let He=0,gr=Be.length;He<gr;He++){const Zn=Be[He];Xt.update(Zn,Xe),Xt.bind(Zn,Xe)}}return Xe}function Yc(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function jc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,V){const H=pt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),pt.get(w.texture).__webglTexture=N,pt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const V=pt.get(w);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const Kc=D.createFramebuffer();this.setRenderTarget=function(w,N=0,V=0){P=w,E=N,A=V;let H=!0,z=null,et=!1,dt=!1;if(w){const vt=pt.get(w);if(vt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)Ft.setupRenderTarget(w);else if(vt.__hasExternalTextures)Ft.rebindTextures(w,pt.get(w.texture).__webglTexture,pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Rt=w.depthTexture;if(vt.__boundDepthTexture!==Rt){if(Rt!==null&&pt.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(dt=!0);const It=pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[N])?z=It[N][V]:z=It[N],et=!0):w.samples>0&&Ft.useMultisampledRTT(w)===!1?z=pt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?z=It[V]:z=It,C.copy(w.viewport),L.copy(w.scissor),I=w.scissorTest}else C.copy(_t).multiplyScalar(k).floor(),L.copy(Ct).multiplyScalar(k).floor(),I=Wt;if(V!==0&&(z=Kc),at.bindFramebuffer(D.FRAMEBUFFER,z)&&H&&at.drawBuffers(w,z),at.viewport(C),at.scissor(L),at.setScissorTest(I),et){const vt=pt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,V)}else if(dt){const vt=N;for(let Lt=0;Lt<w.textures.length;Lt++){const It=pt.get(w.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,It.__webglTexture,V,vt)}}else if(w!==null&&V!==0){const vt=pt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vt.__webglTexture,V)}y=-1},this.readRenderTargetPixels=function(w,N,V,H,z,et,dt,yt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt){at.bindFramebuffer(D.FRAMEBUFFER,vt);try{const Lt=w.textures[yt],It=Lt.format,Rt=Lt.type;if(!J.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&V>=0&&V<=w.height-z&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,V,H,z,Et.convert(It),Et.convert(Rt),et))}finally{const Lt=P!==null?pt.get(P).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,N,V,H,z,et,dt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(vt=vt[dt]),vt)if(N>=0&&N<=w.width-H&&V>=0&&V<=w.height-z){at.bindFramebuffer(D.FRAMEBUFFER,vt);const Lt=w.textures[yt],It=Lt.format,Rt=Lt.type;if(!J.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,V,H,z,Et.convert(It),Et.convert(Rt),0);const oe=P!==null?pt.get(P).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,oe);const Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await tl(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer($t),D.deleteSync(Te),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,V=0){const H=Math.pow(2,-V),z=Math.floor(w.image.width*H),et=Math.floor(w.image.height*H),dt=N!==null?N.x:0,yt=N!==null?N.y:0;Ft.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,yt,z,et),at.unbindTexture()};const $c=D.createFramebuffer(),Zc=D.createFramebuffer();this.copyTextureToTexture=function(w,N,V=null,H=null,z=0,et=null){et===null&&(z!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=z,z=0):et=0);let dt,yt,vt,Lt,It,Rt,$t,oe,Te;const xe=w.isCompressedTexture?w.mipmaps[et]:w.image;if(V!==null)dt=V.max.x-V.min.x,yt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,It=V.min.y,Rt=V.isBox3?V.min.z:0;else{const en=Math.pow(2,-z);dt=Math.floor(xe.width*en),yt=Math.floor(xe.height*en),w.isDataArrayTexture?vt=xe.depth:w.isData3DTexture?vt=Math.floor(xe.depth*en):vt=1,Lt=0,It=0,Rt=0}H!==null?($t=H.x,oe=H.y,Te=H.z):($t=0,oe=0,Te=0);const de=Et.convert(N.format),Pt=Et.convert(N.type);let ye;N.isData3DTexture?(Ft.setTexture3D(N,0),ye=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),ye=D.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),ye=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Qt=D.getParameter(D.UNPACK_ROW_LENGTH),Xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),mi=D.getParameter(D.UNPACK_SKIP_PIXELS),qe=D.getParameter(D.UNPACK_SKIP_ROWS),ts=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,It),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rt);const Se=w.isDataArrayTexture||w.isData3DTexture,tn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const en=pt.get(w),Be=pt.get(N),He=pt.get(en.__renderTarget),gr=pt.get(Be.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,He.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let Zn=0;Zn<vt;Zn++)Se&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(w).__webglTexture,z,Rt+Zn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pt.get(N).__webglTexture,et,Te+Zn)),D.blitFramebuffer(Lt,It,dt,yt,$t,oe,dt,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||pt.has(w)){const en=pt.get(w),Be=pt.get(N);at.bindFramebuffer(D.READ_FRAMEBUFFER,$c),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zc);for(let He=0;He<vt;He++)Se?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,z,Rt+He):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,z),tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,et,Te+He):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,et),z!==0?D.blitFramebuffer(Lt,It,dt,yt,$t,oe,dt,yt,D.COLOR_BUFFER_BIT,D.NEAREST):tn?D.copyTexSubImage3D(ye,et,$t,oe,Te+He,Lt,It,dt,yt):D.copyTexSubImage2D(ye,et,$t,oe,Lt,It,dt,yt);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else tn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(ye,et,$t,oe,Te,dt,yt,vt,de,Pt,xe.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ye,et,$t,oe,Te,dt,yt,vt,de,xe.data):D.texSubImage3D(ye,et,$t,oe,Te,dt,yt,vt,de,Pt,xe):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,$t,oe,dt,yt,de,Pt,xe.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,$t,oe,xe.width,xe.height,de,xe.data):D.texSubImage2D(D.TEXTURE_2D,et,$t,oe,dt,yt,de,Pt,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,mi),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ts),et===0&&N.generateMipmaps&&D.generateMipmap(ye),at.unbindTexture()},this.initRenderTarget=function(w){pt.get(w).__webglFramebuffer===void 0&&Ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ft.setTextureCube(w,0):w.isData3DTexture?Ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ft.setTexture2DArray(w,0):Ft.setTexture2D(w,0),at.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,at.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const Mt=Math.PI*2,Nt=(i,t,e)=>Math.max(t,Math.min(e,i)),Re=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),zt=(i,t,e)=>{const n=Nt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Me(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Bp={scan:.6,ring:.092,streak:.41,rank:.71,deploy:.58,storm:1.87,medal:.25,hover:.067},Op=[[38,45,53,64],[34,41,50,60],[41,48,57,65],[36,43,52,62],[38,45,53,69],[31,43,50,65],[34,41,53,62],[33,40,52,62]],kp=[0,2,1,3,0,1,3,2],dn=i=>440*Math.pow(2,(i-69)/12);class Gp{constructor(t,e){this.last=new Map,this.enabled=!0,this.danger=0,this.sector=0,this.boost=0,this.chime=0,this.cadence=0,this.beat=0,this.step=0,this.next=0,this.voices=0,this.context=t,this.effects=t.createGain(),this.score=t.createGain(),this.score.gain.value=1.26,this.effects.connect(e),this.score.connect(e);const n=(...c)=>t.createPeriodicWave(new Float32Array(c.length+1),new Float32Array([0,...c]));this.strings=n(1,.63,.32,.24,.118,.13,.056,.027,.008),this.bell=n(1,.26,.059,.092,.016,.011),this.horn=n(.68,1,.64,.31,.16,.09),this.frost=n(1,.031,.14,.16,.018,.042,.008,.024,.021,.005);const s=Math.floor(t.sampleRate*1.09),r=t.createBuffer(2,s,t.sampleRate),o=Me(725811493);for(let c=0;c<2;c++){const h=r.getChannelData(c);let u=0;for(let d=Math.floor(.017*t.sampleRate);d<s;d++){const f=2*o()-1,p=d/s;u=.61*u+.39*f,h[d]=u*Math.pow(1-p,3.1)}}const a=t.createConvolver(),l=t.createGain();a.buffer=r,l.gain.value=.22,this.score.connect(a),this.effects.connect(a),a.connect(l).connect(e);for(const[c,h]of[[this.effects,.148],[this.score,.225]]){const u=t.createDelay(1),d=t.createBiquadFilter(),f=t.createGain();u.delayTime.value=c===this.effects?.176:.459,d.frequency.value=1300,f.gain.value=h,c.connect(u).connect(d).connect(f).connect(e)}}setMusic(t){this.enabled!==t&&(this.enabled=t,this.score.gain.setTargetAtTime(t?1.26:0,this.context.currentTime,.075),t&&(this.next=this.context.currentTime,this.step=0))}setDanger(t){this.danger=Number.isFinite(t)?Nt(t,0,1):0}helm(t,e){this.sector=Number.isFinite(t)?Math.max(0,Math.trunc(t)):0,this.boost=e?1:0}play(t,e,n,s,r,o,a,l=0,c=s){if(this.voices>=48||t===this.score&&this.voices>=26)return;const h=this.context.createOscillator(),u=this.context.createGain(),d=this.context.createStereoPanner();h.setPeriodicWave(e),h.frequency.setValueAtTime(s,n),s!==c&&h.frequency.exponentialRampToValueAtTime(c,n+a*.87),d.pan.value=l,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r,n+o),u.gain.exponentialRampToValueAtTime(r*.48,n+o+(a-o)*.32),u.gain.exponentialRampToValueAtTime(1e-5,n+a),h.connect(u).connect(d).connect(t),this.voices++,h.onended=()=>{this.voices--,h.disconnect(),u.disconnect(),d.disconnect()},h.start(n),h.stop(n+a+.01)}advance(){if(!this.enabled)return;const t=this.context.currentTime;for(this.next=Math.max(t,this.next);this.next<t+.16;){const e=Math.floor(this.step/8),n=this.step%8,s=this.sector%6,r=Op[(e+[0,2,4,1,5,7][s])%8],o=this.next,a=Math.max(this.danger,this.boost*.38),l=s===1||s===4,c=s===2||s===5;if(n===0)for(let u=0;u<3;u++){const d=dn(r[u]),f=(u-1)*.38,p=[.066,.037,.029][u];this.play(this.score,this.strings,o+u*.044,d,p,.48+u*.19,4.31,f),this.play(this.score,this.strings,o+u*.044,d*1.004,p*.57,.72,4.12,-f)}const h=e>=8||this.cadence%2===1;if((n===1||n===5)&&(l||h)){const u=n===5?r[2]+12:r[3],d=dn(u+(l?12:0)),f=n===1?.42:-.42,p=(l?.014:.018)*(1-.56*a);this.play(this.score,l?this.frost:this.strings,o,d,p,l?.052:.32,1.91,f,d*.998)}if(n===0&&(c||a>.52)){const u=dn(r[0]);this.play(this.score,this.horn,o,u*.993,.042,.319,2.61,-.15,u)}if(c&&n===3&&this.play(this.score,this.strings,o,91,.066,.024,.43,.18,42),n===2||e>=8&&n===6){const u=n===2?r[3]:r[2]+12;this.play(this.score,this.bell,o,dn(u),.026*(1-.58*a),.096,2.69,.21)}if(a>.02||n===0||n===4){const u=kp[n];this.play(this.score,this.strings,o,dn(r[u]+(u<2?12:0)),.012+a*.058,.024,.435,n%2?.24:-.24),n%2===0&&a>.16&&this.play(this.score,this.bell,o,135,.175*a,.011,.29,0,41)}this.step=(this.step+1)%128,this.step===0&&this.cadence++,this.next+=.369-.089*a}}creak(t,e){const n=this.context.currentTime,s=151+84*t;this.play(this.effects,this.strings,n,s,.032+.041*t,.012,.209,e,s*1.26),this.play(this.effects,this.strings,n+.079,s*1.43,.017+.043*t,.031,.328,-e,s*.94)}action(t){const e=this.context.currentTime,n=e-(this.last.get(t)??-20);if(n<Bp[t])return null;this.last.set(t,e);const s=t==="rank"?Math.max(e,(this.last.get("win")??-20)+1.05):t==="streak"?e+.21:e,r=(o,a,l,c,h=0)=>{const u=dn(o);this.play(this.effects,this.frost,s+a,u,l,.008,c,h,u*.999)};switch(t){case"scan":for(let o=0;o<3;o++){const a=s+o*.409;this.play(this.effects,this.bell,a,830,.167/(o*2+1),.009,.762,(o-1)*.37,702),this.play(this.effects,this.strings,a,207,.077/(o+1),.029,.495,(1-o)*.27,225)}break;case"ring":{this.chime=n>5.7?0:(this.chime+1)%6;const o=[62,65,69,72,74,77][this.chime];r(o,0,.14,.553,-.15),r(o+12,.056,.048,.451,.16),this.play(this.effects,this.strings,s,dn(o-12),.089,.026,.308);break}case"streak":[62,69,74,81].forEach((o,a)=>r(o,a*.068,.113-.013*a,.63,(a-1.5)*.21)),this.play(this.effects,this.strings,s+.091,146,.11,.09,.641,.09,292);break;case"rank":[50,57,62,65,69,74].forEach((o,a)=>{r(o,.091*a,.11,.951,(a-2.5)*.13),this.play(this.effects,this.strings,s+.109*a,dn(o-12),.068,.092,1.95)});break;case"deploy":this.chime=0,this.play(this.effects,this.horn,s,112,.114,.124,.854,-.18,122),this.play(this.effects,this.strings,s+.07,171,.117,.101,.91,.21,181),r(69,.169,.091,.411),r(74,.294,.111,.614);break;case"storm":this.play(this.effects,this.horn,s,87,.164,.17,2.21,-.31,60),this.play(this.effects,this.horn,s+.18,132,.134,.25,2.44,.32,95),this.play(this.effects,this.strings,s+.14,218,.092,.19,1.72,.08,138);break;case"medal":{this.beat=n>1.75?0:(this.beat+1)%4;const o=[69,74,77,81][this.beat];r(o,0,.135,.801),r(o+12,.099,.052,.53),this.play(this.effects,this.bell,s,dn(o-12),.121,.017,.716);break}case"hover":this.play(this.effects,this.bell,s,486,.062,.006,.093,0,543);break}return s}cue(t){const e=this.context.currentTime,n=t==="wave"?1.3:t==="hit"?.22:t==="boost"?.54:t==="click"?.038:.1;if(e-(this.last.get(t)??-10)<n)return!1;this.last.set(t,e);const s=(r,o,a,l)=>{r.forEach((c,h)=>{const u=dn(c);this.play(this.effects,this.bell,e+o*h,u,a,.011,l,h%2?.13:-.13),l>.45&&this.play(this.effects,this.strings,e+o*h,u*.501,a*.46,.018,l*1.12)})};switch(t){case"click":s([74],0,.12,.089);break;case"buy":s([69,76,81],.066,.115,.29);break;case"cargo":s([77,81],.087,.145,.37);break;case"rescue":s([62,69,74],.116,.185,.68);break;case"perfect":s([65,69,72,77],.068,.132,.59);break;case"lost":s([65,60,57],.108,.124,.53);break;case"wave":for(const r of[0,.69])this.play(this.effects,this.horn,e+r,187,.27,.065,.67,.08,191),this.play(this.effects,this.horn,e+r,126,.2,.092,.62,-.08,128);break;case"hit":this.play(this.effects,this.horn,e,122,.31,.005,.31,.09,41),this.play(this.effects,this.bell,e+.023,298,.138,.006,.36,-.11,143);break;case"boost":this.play(this.effects,this.strings,e,58,.22,.066,.884,0,241),this.play(this.effects,this.strings,e+.034,88,.145,.08,1.14,0,286);break;case"win":s([50,57,62,65,69,74],.146,.165,1.31);for(const r of[41,48,57,60,65])this.play(this.effects,this.strings,e+.86,dn(r),.086,.148,2.74);break;case"fail":s([58,53,50,45],.23,.133,1.33),this.play(this.effects,this.horn,e+.24,83,.11,.32,2.53,0,72);break}return!0}}class Vp{constructor(){this.docked=!1,this.calls=[],this.right=new F,this.offset=new F,this.harmonics=[],this.rand=Me(952),this.lastImpact=-2,this.nextLine=0,this.lastPace=0,this.lastTick=-1,this.nextGroan=3,this.boosted=!1,this.sector=0,this.surge=0,this.textureRand=Me(1063);const t=this.context=new AudioContext({latencyHint:"interactive"});t.state==="running"&&t.suspend(),this.master=t.createGain();const e=t.createDynamicsCompressor();e.threshold.value=-14,e.knee.value=10,e.ratio.value=4,e.attack.value=.003,e.release.value=.36,this.master.gain.value=0;const n=t.createGain();n.gain.value=.76,this.master.connect(e).connect(n).connect(t.destination),this.score=new Gp(t,this.master),this.sea=t.createGain(),this.sea.connect(this.master),this.bow=t.createStereoPanner(),this.stern=t.createStereoPanner(),this.sky=t.createStereoPanner(),this.below=t.createStereoPanner();for(const s of[this.bow,this.stern,this.sky,this.below])s.connect(this.sea);this.dry=t.createBuffer(2,t.sampleRate*6,t.sampleRate),this.rumble=t.createBuffer(2,t.sampleRate*6,t.sampleRate);for(let s=0;s<2;s++){const r=this.dry.getChannelData(s),o=this.rumble.getChannelData(s);let a=0;for(let c=0;c<r.length;c++)r[c]=this.rand()*2-1,a=a*.988+r[c]*.069,o[c]=a;const l=o[o.length-1]-o[0];for(let c=0;c<256;c++)o[c]+=l*(1-c/256)**2}this.rain=this.noise(this.dry,4210,"bandpass",.52),this.gust=this.noise(this.rumble,340,"bandpass",1.08),this.wash=this.noise(this.rumble,114,"lowpass",.7,this.stern),this.hiss=this.noise(this.dry,1170,"bandpass",.82,this.bow),this.undertow=this.noise(this.rumble,77,"lowpass",1.14),this.turbine=this.noise(this.dry,169,"bandpass",1.25,this.stern),this.rigging=this.noise(this.dry,1482,"bandpass",2.83,this.bow),this.resonance=this.noise(this.rumble,238,"bandpass",.86,this.stern),this.pull=this.noise(this.rumble,308,"bandpass",1.25,this.stern),this.distant=t.createGain(),this.distant.gain.value=0,this.distant.connect(this.below);for(const s of[1,.51,.14]){const r=t.createOscillator(),o=t.createGain();o.gain.value=s,r.connect(o).connect(this.distant),this.calls.push(r)}this.motor=t.createGain(),this.motor.gain.value=0,this.motor.connect(this.stern);for(const s of[.3,.22,.11,.067,.039]){const r=t.createOscillator(),o=t.createGain();r.frequency.value=48,o.gain.value=s,r.connect(o).connect(this.motor),this.harmonics.push(r)}}start(){for(const t of[this.rain,this.gust,this.wash,this.hiss,this.undertow,this.turbine,this.rigging,this.resonance,this.pull])t.source.start(0,this.rand()*5);for(const t of this.harmonics)t.start();for(const t of this.calls)t.start()}noise(t,e,n,s,r=this.sea){const o=this.context,a=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain();return c.gain.value=0,l.type=n,l.frequency.value=e,l.Q.value=s,a.buffer=t,a.loop=!0,a.connect(l).connect(c).connect(r),{filter:l,gain:c,source:a}}hit(t,e,n,s,r=!1,o=this.sky){const{source:a,filter:l,gain:c}=this.noise(r?this.dry:this.rumble,n,"lowpass",1.1,o),h=t+Math.min(.102,s*.053);c.gain.setValueAtTime(1e-5,t),c.gain.exponentialRampToValueAtTime(e,h),c.gain.exponentialRampToValueAtTime(1e-4,t+s),l.frequency.setValueAtTime(n,h),l.frequency.exponentialRampToValueAtTime(n*.41,t+s),a.playbackRate.value=.77+this.rand()*.31,a.start(t,this.rand()*5),a.stop(t+s+.1),a.onended=()=>{a.disconnect(),l.disconnect(),c.disconnect()}}dock(t){if(t!==this.docked&&(this.docked=t,this.sea.gain.setTargetAtTime(t?.22:1,this.context.currentTime,.19),t)){this.boosted=!1,this.surge=this.lastPace=0,this.score.helm(this.sector,!1);for(const e of[this.turbine,this.pull,this.rigging,this.resonance])e.gain.gain.setTargetAtTime(0,this.context.currentTime,.22)}}action(t){const e=this.score.action(t);if(e!==null)switch(t){case"scan":this.hit(e,.24,335,.513,!1,this.bow),this.hit(e+.095,.163,2213,.81,!0,this.bow);break;case"ring":this.hit(e,.25,239,.37,!1,this.stern),this.hit(e+.042,.18,2710,.23,!0,this.stern);break;case"streak":this.hit(e,.293,98,.773,!1,this.master),this.hit(e+.056,.224,1837,.76,!0,this.master);break;case"rank":this.hit(e,.489,138,1.02,!1,this.master),this.hit(e+.47,.211,3214,.76,!0,this.master);break;case"deploy":this.hit(e,.49,118,.885,!1,this.master),this.hit(e+.078,.242,1111,.472,!0,this.master);break;case"storm":this.hit(e,.584,175,1.95,!1,this.sky),this.hit(e+.21,.731,119,3.39,!1,this.sky),this.hit(e+.311,.188,2302,1.27,!0,this.sky);break;case"medal":this.hit(e,.177,205,.532,!1,this.master),this.hit(e+.041,.169,2136,.318,!0,this.master);break;case"hover":this.hit(e,.051,1147,.069,!0,this.master);break}}helm(t,e,n,s){if(this.docked)return;const r=this.context.currentTime,o=Number.isFinite(e)?Nt(e,0,1):0,a=Number.isFinite(s)?Nt(Math.abs(s),0,70):0;if(this.sector=Number.isFinite(n)?Math.max(0,Math.trunc(n)):0,this.score.helm(this.sector,t),r-this.lastTick<.022&&t===this.boosted)return;const l=Nt(r-this.lastTick,.016,.16);this.lastTick=r;const c=zt(3,42,a),h=Nt((a-this.lastPace)/l/11,0,1);this.lastPace=a,this.surge+=((t?1:0)-this.surge)*(1-Math.exp(-l*(t?6.8:3.7)));const u=this.surge;this.turbine.filter.frequency.setTargetAtTime(151+c*456+u*401+h*86,r,.134),this.turbine.gain.gain.setTargetAtTime(.098*c+.173*u+.113*h,r,.128),this.resonance.filter.frequency.setTargetAtTime(111+146*c+93*u,r,.251),this.resonance.gain.gain.setTargetAtTime(.061+c*.194+u*.213+h*.116,r,.13),this.rigging.filter.frequency.setTargetAtTime(1540+c*640+184*Math.sin(r*2.4),r,.17),this.rigging.gain.gain.setTargetAtTime(.084*c+.071*u,r,.286),this.boosted&&!t&&u>.49&&(this.hit(r,.18,1320,.603,!0,this.stern),this.hit(r+.071,.234,177,.439,!1,this.stern)),this.boosted=t,this.pull.filter.frequency.setTargetAtTime(189+o*346,r,.073),this.pull.gain.gain.setTargetAtTime(.328*zt(.361,.976,o),r,.081),o>.395&&r>=this.nextLine&&(this.nextLine=r+.18+(1-o)*.89+.14*this.textureRand(),this.score.creak(o,.19*(2*this.textureRand()-1)),this.hit(r,.121+.137*o,712+401*o,.216,!0,this.stern),this.hit(r+.083,.311*o,201,.251,!1,this.stern))}cue(t){if(!this.score.cue(t))return;const e=this.context.currentTime;switch(t){case"hit":this.hit(e,1.05,198,.65,!1,this.bow),this.hit(e+.016,.54,2539,.41,!0,this.stern);break;case"boost":this.hit(e,.62,118,.94,!1,this.stern),this.hit(e+.076,.327,1717,1.87,!0,this.stern);break;case"rescue":case"cargo":this.hit(e,.38,374,.33,!1,this.stern),this.hit(e+.081,.254,1561,.18,!0,this.stern);break;case"lost":this.hit(e,.41,341,.293,!1,this.stern),this.hit(e+.02,.341,2564,.357,!0,this.stern);break;case"perfect":this.hit(e,.314,121,.713,!1,this.bow),this.hit(e+.051,.202,2311,.93,!0,this.bow);break;case"buy":this.hit(e,.165,533,.096,!0,this.master),this.hit(e+.035,.191,216,.236,!1,this.master);break;case"click":this.hit(e,.127,1721,.072,!0,this.master);break}}update(t,e,n,s,r,o,a,l){const c=this.context.currentTime;this.score.advance();const h=r.position,u=this.right.set(1,0,0).applyQuaternion(r.quaternion),d=this.offset,{whale:f,rumble:p}=a,v=l>0;if(this.undertow.gain.gain.setTargetAtTime(.79*l+.64*p,c,.16),this.undertow.filter.frequency.setTargetAtTime(v?64:74+p*98,c,.21),f.visibility>0){d.copy(f.center).sub(h),this.below.pan.setTargetAtTime(d.normalize().dot(u)*.84,c,.19);const y=t%17.3,S=77-26*zt(3.2,9.7,y)+3.6*Math.sin(1.1*y)+.61*Math.sin(11.1*y),C=zt(1.9,4.7,y)*(1-zt(6.4,11.2,y));for(const[L,I]of this.calls.entries())I.frequency.setTargetAtTime(S*(L+1)+L*.84,c,.093);this.distant.gain.setTargetAtTime(.059*C*f.visibility,c,.29)}else this.distant.gain.setTargetAtTime(0,c,.13);e.local(d,0,.85,-5.4).sub(h);const g=Nt(32/(10+d.length()),.39,1.54);this.bow.pan.setTargetAtTime(Nt(d.normalize().dot(u)*1.72,-.81,.81),c,.081),e.local(d,0,.35,4.7).sub(h);const m=Nt(25/(9+d.length()),.3,1.54);this.stern.pan.setTargetAtTime(Nt(d.normalize().dot(u)*1.72,-.81,.81),c,.081),s&&this.sky.pan.setTargetAtTime(d.copy(o).sub(h).normalize().dot(u)*.65,c,.015);const M=zt(0,23,Math.abs(e.speed)),_=Math.abs(e.throttle),x=e.impact,T=Nt(.08*Math.abs(e.heaveVelocity),0,1),E=.48+.21*n+.15*Math.sin(t*.77)+.09*Math.sin(t*1.91)+.09*T+.54*p;this.rain.gain.gain.setTargetAtTime(.059+.075*E,c,.26),this.gust.gain.gain.setTargetAtTime(.18+.25*E,c,.44),this.gust.filter.frequency.setTargetAtTime(132+487*E,c,.39),this.wash.gain.gain.setTargetAtTime((.24+.27*T+.29*x)*m,c,.157),this.hiss.gain.gain.setTargetAtTime((.041+.226*x+.11*M*e.bowContact)*g,c,.095),this.hiss.filter.frequency.setTargetAtTime(980+1221*x+M*414,c,.095);const A=31+_*27+M*10+this.surge*18+Math.sin(t*9)*.34,P=.052+M*.057+_*.062+this.surge*.052;this.motor.gain.setTargetAtTime(P*m,c,.146);for(let y=0;y<this.harmonics.length;y++)this.harmonics[y].frequency.setTargetAtTime(A*(y+1)+y*.263,c,.179);if(c>this.nextGroan&&!this.docked){const y=this.sector%3;this.nextGroan=c+4.9+this.textureRand()*7.8;const S=[318,638,146][y]*(.78+this.textureRand()*.32),C=.153+.132*T+.071*E;this.hit(c,C,S,.735,!1,this.stern),this.hit(c+.167,C*.52,S*1.52,.354,!1,this.bow),this.hit(c+.213,.121,y===1?2656:1050,.186,!0,this.stern)}if(e.slam>.265&&t-this.lastImpact>.51&&(this.lastImpact=t,this.hit(c,.64*e.slam*g,155,1.18,!1,this.bow),this.hit(c+.032,.47*e.slam*g,2461,1.98,!0,this.bow)),s){this.hit(c,.93,190,2.1),this.hit(c+.048,.36,1147,1.46,!0);for(let y=0;y<10;y++)this.hit(c+.16+y*.297+this.rand()*.17,(1-y*.075)*.87,59+this.rand()*62,2.17+this.rand()*3.8)}}fade(t){const e=this.context.currentTime;this.master.gain.setTargetAtTime(t?.56:0,e,t?.175:.055)}}class Hp{constructor(){this.started=!1,this.running=!1,this.muted=!1,this.paused=!1,this.music=!0,this.docked=!1,this.danger=0,this.nextThunder=1/0,this.prepare()}prepare(){if(window.AudioContext)try{this.mix??=new Vp,this.mix.score.setMusic(this.music),this.mix.score.setDanger(this.danger),this.mix.dock(this.docked)}catch{}}get isMuted(){return this.muted}dockMusic(){this.running&&this.docked&&this.mix?.score.advance()}setMusic(t){this.music=t,this.mix?.score.setMusic(t)}setDanger(t){this.danger=t,this.mix?.score.setDanger(t)}setDocked(t){this.docked=t,t&&this.setDanger(0),this.mix?.dock(t)}cue(t){this.running&&this.mix?.cue(t)}action(t){this.running&&this.mix?.action(t)}helm(t,e,n,s){this.running&&this.mix?.helm(t,e,n,s)}unlock(){this.muted||(this.mix||this.prepare(),this.mix&&(this.started||(this.mix.start(),this.started=!0),this.sync()))}toggle(){return this.muted=!this.muted,this.unlock(),this.sync(),!this.muted}pause(t){this.paused=t,this.sync()}sync(){if(!this.mix||!this.started)return;const t=!this.paused&&!this.muted;t!==this.running&&(this.mix.fade(t),this.running=t),this.paused&&this.mix.context.state==="running"&&this.mix.context.suspend(),!this.paused&&this.mix.context.state!=="running"&&this.mix.context.resume()}update(t,e,n,s,r,o,a,l){s>0&&(this.nextThunder=t+s);const c=t>=this.nextThunder;c&&(this.nextThunder=1/0),this.running&&this.mix?.update(t,e,n,c,r,o,a,l)}}function Wp(i,t,e){const n=[],s=[],r=[],o=[];function a(d,f,p,v){if(p===0){v.push(f);return}const g=f[0]-d[0],m=f[1]-d[1],M=(t()+t()-1)*.312,_=[(d[0]+f[0])*.5-m*M,(d[1]+f[1])*.5+g*M,(d[2]+f[2])*.5+Math.hypot(g,m)*(t()-.5)*.39];a(d,_,p-1,v),a(_,f,p-1,v)}function l(d,f,p,v,g){const m=[d];a(d,f,v,m);const M=n.length/3;for(let _=0;_<m.length;_++){const x=m[Math.max(0,_-1)],T=m[Math.min(_+1,m.length-1)],E=T[0]-x[0],A=T[1]-x[1],P=_/(m.length-1),y=p*(v>=7?1:1-.68*P),S=(.58+y*1.75)/Math.max(1e-5,Math.hypot(E,A));for(const C of[-1,1])n.push(m[_][0]-C*A*S,m[_][1]+C*E*S,m[_][2]),s.push(C),r.push(y*(.83+t()*.35));if(_>0){const C=M+(_-1)*2;o.push(C,C+1,C+2,C+2,C+1,C+3)}}for(let _=0;_<g;_++){const x=m[Math.floor((.05+t()*.76)*(m.length-1))],T=t()<.5?-1:1,E=Math.hypot(f[1]-d[1],f[0]-d[0])*(.18+t()*.39),A=[x[0]+E*(.19+t()*.97)*T,x[1]-E*t(),x[2]+E*(t()-.5)];l(x,A,p*(.18+.29*t()),Math.max(3,v-2),v>=7?3:0)}}const c=[0,i,0],h=[(-.43+t()*.83)*i,-12,9*t()];l(c,h,e,7,7);for(const d of[-1,1])l(c,[d*i*t()*.81,i*(.63+t()*.72),11],.48,6,3);const u=new ie;return u.setAttribute("position",new Zt(n,3)),u.setAttribute("side",new Zt(s,1)),u.setAttribute("intensity",new Zt(r,1)),u.setIndex(o),u}function Xp(i){if(i<0||i>1.6)return 0;const t=.48*zt(0,.031,i)*(1-zt(.043,.115,i)),e=Math.max(0,i-.108),n=Math.exp(-4.25*e)*zt(.089,.117,i),s=.24*zt(.305,.343,i)*Math.exp(-6.83*Math.max(0,i-.343));return t+n+s}class qp{constructor(t,e=!0,n=568){this.next=.63,this.start=-5,this.boltLight={value:0},this.direction=new F,this.first=!0,this.strength=1,this.deepStrike=!1,this.illuminate=!1,this.reveal=0,this.pressure=0,this.random=Me(n),this.weather=Me(n^1940555508),this.world=t,this.enabled=e,this.mesh=new Jt(new ie,new me({uniforms:{uCurrent:this.boltLight},side:2,transparent:!0,depthWrite:!1,blending:2,forceSinglePass:!0,vertexShader:`
        attribute float side, intensity;
        varying float vSide,vPower;
        void main(){
          vSide=side;
          vPower=intensity;
          gl_Position=projectionMatrix * modelViewMatrix *vec4(position,1.);
        }`,fragmentShader:`
        uniform float uCurrent;
        varying float vSide,vPower;
        void main(){
          float glow=.11*exp(-4.*vSide*vSide)+2.43*exp(-50.*vSide*vSide);
          gl_FragColor=vec4(vec3(.735,.815,1.) * glow * uCurrent * vPower,1.);
        }`})),this.mesh.visible=!1,this.mesh.renderOrder=1,this.mesh.frustumCulled=!1}update(t,e,n,s=!0){let r=0;if(this.enabled||(this.deepStrike=!1),(!this.enabled||!s)&&(this.illuminate=!1),t>=this.next&&this.enabled){const l=this.weather,c=this.deepStrike=!this.first&&l()<.156;this.illuminate=c&&s;const h=this.first?-.248:l()*Mt,u=c?180+l()*178:this.first?726:456+l()*519,d=(c?.34:this.first?.17:.145+l()*.193)*u;this.mesh.position.set(n.x+u*Math.sin(h),0,n.z-u*Math.cos(h)),this.mesh.rotation.y=-h,this.mesh.geometry.dispose(),this.mesh.geometry=Wp(d,this.random,u*.00193),this.strength=c?2.24:this.first?.95:.74+l()*.28,this.first=!1,this.start=t,this.next=t+(c?9:5.2)+l()*7.7,this.direction.copy(this.mesh.position),this.direction.y=d,r=u/343}const o=t-this.start;this.reveal=this.illuminate?zt(.015,.23,o)*(1-zt(1.8,4.34,o)):0,this.pressure=this.illuminate?zt(0,.35,o)*(1-zt(1.7,5.4,o)):0;const a=this.enabled?this.deepStrike?zt(0,.055,o)*Math.exp(-2.94*Math.max(0,o-.105)):Xp(o):0;return a>0?this.world.uBolt.value.copy(this.direction).sub(e).normalize():this.world.uBolt.value.copy(this.world.uLight.value),this.mesh.visible=a>.013,this.world.uFlash.value=a*this.strength*1.02,this.boltLight.value=a*12.4,r}}const Fe=`uniform float uTime, uFlash, uStorm, uSector;\r
uniform vec3 uLight, uBolt, uHull, uDeckL, uDeckR, uStern, uCabin;\r
uniform vec3 uSearch, uForward;\r
uniform vec4 uAxis;\r
uniform vec2 uSize;\r
uniform sampler2D uSky;\r
const vec3 whiteFlash = vec3(.69, .82, 1.);\r
const vec3 incandescent = vec3(1., .316, .041);\r
const vec3 searchColor = vec3(1.,.576,.235);\r
float sat(float x) { return clamp(x, 0., 1.); }\r
float sq(float x) { return x*x; }\r
float fifth(float x) { return x*x*x*x*x; }\r
// A soft-edged flood mounted above the forward windows. The beam follows\r
// both pitch and bank. All receivers use the same world-space light.\r
float searchlight(vec3 pos) {\r
  vec3 delta = pos-uSearch;\r
  float t = dot(delta,uForward);\r
  if (t<.02 || t>44.) return 0.;\r
  vec3 radial = delta-uForward*t;\r
  float q = dot(radial,radial) / sq(.235 + t*.187);\r
  return (exp(-q*1.36)+.084*exp(-q*.177)) * (1.-smoothstep(23.,44.,t))/(1.+.0095*t*t);\r
}\r
// Approximate in-scattering at the nearest point between the camera ray\r
// and the beam. Stop the integration at the first opaque surface.\r
vec3 beamMist(vec3 ray, float distanceToSurface) {\r
  vec3 origin = cameraPosition-uSearch;\r
  float b = dot(ray,uForward);\r
  float f = dot(origin,uForward);\r
  float r = dot(origin,ray);\r
  float denom = max(.001,1.-b*b);\r
  float axial = clamp((f-b*r)/denom,0.,34.);\r
  float t = axial*b-r;\r
  float radius=.19+axial*.17;\r
  float span=min(7.,radius*inversesqrt(denom));\r
  if(t < -span || t > distanceToSurface+span) return vec3(0.);\r
  vec3 delta = origin+ray*t-uForward*axial;\r
  float column = exp(-1.18*dot(delta,delta)/(radius*radius));\r
  float fraction = smoothstep(-span,span,distanceToSurface-t)-smoothstep(-span,span,-t);\r
  float energy = .0075 * span * fraction * (1.+2.8*pow(sat(-b),8.));\r
  return searchColor * (column*energy*(1.-smoothstep(16.,34.,axial))/(1.+.006*axial*axial));\r
}\r
vec2 hullSpace(vec2 world) {\r
  vec2 off = world - uHull.xz;\r
  return vec2(dot(off,uAxis.xy),dot(off,vec2(-uAxis.y,uAxis.x)));\r
}\r
float glint(vec3 ray, vec3 source, float width) {\r
  vec3 d = ray-source;\r
  return exp(-dot(d,d)*width);\r
}\r
float lightPath(vec3 ray, vec3 source) {\r
  return max(0.,dot(normalize(ray.xz + vec2(.0001)),normalize(source.xz)));\r
}\r
vec3 mist(vec3 ray) {\r
  float cloud = pow(lightPath(ray,uLight), 12.);\r
  vec3 horizon=vec3(.036,.06,.096)+cloud*vec3(.089,.117,.158);\r
  if(uSector==1.) horizon=vec3(.032,.102,.143)+cloud*vec3(.093,.217,.232);\r
  if(uSector==2.) horizon=vec3(.106,.055,.063)+cloud*vec3(.44,.132,.045);\r
  if(uSector==3.) horizon=vec3(.145,.196,.238)+cloud*vec3(.69,.261,.038);\r
  if(uSector==4.) horizon=vec3(.061,.034,.103)+cloud*vec3(.115,.072,.197);\r
  if(uSector==5.) horizon=vec3(.143,.166,.204)+cloud*vec3(.519,.185,.135);\r
  return horizon +\r
         uFlash * whiteFlash * (.054 + pow(lightPath(ray,uBolt),50.)*.189);\r
}\r
vec3 air(vec3 color, vec3 ray, float d) {\r
  vec3 vapor = mist(ray);\r
  float extinction = .0026 + .001*uStorm;\r
  if (uSector==3. || uSector==5.) extinction *= .61;\r
  // Sheared fog patches travel in world space. Sampling a little before the\r
  // receiver keeps the luminous wisps detached from the wrecks and water.\r
  if (uSector==4. && d>26.) {\r
    vec3 p = cameraPosition + ray * min(d*.71,226.);\r
    vec2 uv = p.xz * vec2(.0021,.0034)+vec2(-.012,.004)*uTime+p.y*.003;\r
    float veil = textureLod(uSky,.5+.36*sin(uv*3.4),3.).g;\r
    veil *= smoothstep(26.,118.,d)*(1.-smoothstep(4.,28.,abs(p.y-5.)));\r
    vapor += vec3(.054,.145,.243)*veil;\r
    extinction += .0065*veil;\r
  }\r
  return mix(color, vapor, 1.-exp(-max(0., d - 13.) * extinction)) + beamMist(ray,d);\r
}\r
`;function Yp(i,t){const e=new Jl,n=Me(676),s=t?20700:37100;e.setAttribute("position",new Zt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),e.setIndex([0,1,2,2,1,3]);const r=new Float32Array(s*4);for(let a=0;a<r.length;a++)r[a]=n();e.setAttribute("seed",new ho(r,4)),e.instanceCount=s;const o=new Jt(e,new me({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:Fe+`
      attribute vec4 seed;
      varying vec2 line;
      varying vec4 tint;
      void main(){
        // Use a short sun shower above the shoals, luminous plankton over
        // the ghost fleet and wind-driven spray along the fjord.
        vec3 extent=vec3(54.,31.,54.);
        vec3 fall=vec3(-9.-seed.w*2.1,-19.-seed.w*6.,6.2+seed.w*2.);
        bool fleck=uSector==1. || uSector==4. || (uSector==2. && seed.w<.16);
        if(fleck) fall=vec3(-4.-seed.w,uSector==1.?-3.7:3.5,1.2);
        if (uSector==4.) fall=vec3(-.89,.96,.73);
        vec3 delta = seed.xyz*extent + fall*uTime - cameraPosition;
        if(fleck)delta.z+=.49*sin(seed.x*32.+uTime*1.33);
        delta.x += sin(uTime*1.03+seed.z*5.)*.59;
        vec3 center=mod(delta,extent)-extent*.5;
        vec3 world=cameraPosition+center;
        vec3 pos=mat3(viewMatrix)*center;
        vec3 vel=mat3(viewMatrix)*fall;
        float d=-pos.z;
        float duration=.006 + seed.w*seed.w*.008;
        vec2 hat = normalize(vec2(vel.y,-vel.x)+.0001);
        vec3 p = pos + vel * (position.y*duration*.5);
        float pixel = max(.01,d)/(uSize.y*projectionMatrix[1][1]);
        float radius = max(.0021,pixel*(.9+seed.w*.66));
        if(fleck){
          radius*=1.38;
          p=pos+vec3(position.y*radius*hat.y,-position.y*radius*hat.x,0.);
        }
        p.xy+=hat*position.x*radius;
        line=position.xy;
        float alpha=smoothstep(.98,3.34,d)*(1.-smoothstep(16.,26.,length(center)));
        float lit = exp(-.64*min(length(world-uDeckL),length(world-uDeckR)));
        tint = vec4(vec3(.34,.456,.64)*(.62+uFlash*1.24)+vec3(2.7,1.2,.3)*lit,
          alpha*(.041+.112*seed.w*seed.w)*(.62+uStorm*.49));
        tint.rgb+=searchlight(world)*searchColor*5.32;
        if(fleck)tint = uSector==1.?vec4(.84,.95,1.,alpha*.36):vec4(2.5,.38,.025,alpha*.74);
        if(uSector==3.) tint.rgb+=vec3(.96,.56,.16);
        if(uSector==4.) tint=vec4(.092,1.12,1.72,alpha*(.34+.27*sin(2.*uTime+seed.y*46.)));
        if(uSector==5.) tint.rgb+=vec3(.46,.21,.3);
        gl_Position = projectionMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 line;
      varying vec4 tint;
      void main(){
        float alpha=(1.-abs(line.x))*(1.-line.y*line.y);
        gl_FragColor=vec4(tint.rgb,tint.a*alpha);
      }`}));return o.onBeforeRender=()=>{const a=i.uSector.value,l=a===3?.117:a===4?.052:a===5?.35:1;e.instanceCount=Math.round(s*l)},o.frustumCulled=!1,o.renderOrder=5,o}const jp=`varying vec3 vRay;\r
void main() {\r
  vec3 d = normalize(vRay);\r
  float h = max(0.,d.y);\r
  float a = atan(d.x, -d.z);\r
  // Blend the overscan at the back of the sky dome. Its azimuth remains\r
  // fixed to the world when the boat turns.\r
  float b = a+.18;\r
  float u = fract(.737 + b * .15915494 + .146*sin(b) + .044*sin(2.*b));\r
  float lift = min(.95,2.38*h/(1.+1.28*h));\r
  vec2 p = vec2(u * .93 + .07, .022 + lift);\r
  vec2 gust = vec2(sin(a*6. + lift*4. + uTime*.071), sin(12.*lift + a*3. + uTime*.089));\r
  p += gust * vec2(.0027,.0061) + vec2(.017*sin(uTime*.1), .006*cos(uTime*.05));\r
  vec3 clouds = texture2D(uSky, p).rgb;\r
  if (u > .928) {\r
    clouds = mix(clouds, texture2D(uSky, p-vec2(.93,0.)).rgb, smoothstep(.928,1.,u));\r
  }\r
  // A lower, wind-driven scud layer fills the lee side of the storm.\r
  // Project from world directions so it takes on parallax as the lens pans.\r
  vec2 scudUV = vec2(.48,.53)+.237*vec2(d.x,d.z)+.058*vec2(sin(uTime*.11),cos(uTime*.118));\r
  scudUV.y += .195*sin(7.2*h+.32*d.z);\r
  vec3 scud = texture2D(uSky,scudUV).rgb;\r
  float lee = smoothstep(-.68,.54,d.z);\r
  clouds = mix(clouds,scud*.82,(.12+.39*lee)*smoothstep(.035,.159,h));\r
  float y = dot(clouds, vec3(.26,.55,.19));\r
  vec3 base = mix(clouds, vec3(y), .68) * vec3(.67,.824,1.00);\r
  vec3 color = base*base*(.32 + y*y*.93) + vec3(.0014,.0031,.0063);\r
  float opening = glint(d,uLight,28.);\r
  color += (.001+.045*opening)*vec3(.63,.77,1.);\r
  // The opposite horizon has no direct skylight. Expose the lower cloud\r
  // banks separately and let wind shear their rain curtains into the mist.\r
  float away = 1.-smoothstep(.16,.88,dot(d,uLight));\r
  vec2 bankUV = vec2(.547+.19*d.x-.227*d.z,.104+lift);\r
  bankUV += .047*vec2(sin(.074*uTime+a*2.+lift*5.),sin(a*6.+uTime*.052));\r
  float cloud = texture2D(uSky,bankUV).g;\r
  float billow = smoothstep(.088,.463,cloud*.79+scud.b*.21);\r
  float curtain = texture2D(uSky,vec2(.51+.37*sin(a+.59+.009*uTime)+.12*h,.042+.212*lift)).g;\r
  float downpour = smoothstep(.078,.252,curtain)*exp(-34.*sq(h-.06));\r
  color += vec3(.028,.042,.067)*away*billow*(.69+.31*scud.b);\r
  color += vec3(.01,.017,.022)*downpour*(.36+.64*away);\r
  float source = glint(d,uBolt,34.);\r
  float core = glint(d,uBolt,992.);\r
  color += whiteFlash * uFlash * ((.024+source*.43) * (.108+1.06*y) + .71*core);\r
  if(uSector==1.){\r
    float skyBand=.16+.055*sin(4.*a+.14*uTime)+.032*sin(9.*a-.12*uTime);\r
    float band=exp(-abs(h-skyBand)*(h>skyBand?9.:47.));\r
    float thread=texture2D(uSky,vec2(fract(a*.91+h*.15+uTime*.008),.68+h*.3)).g;\r
    vec3 glow=mix(vec3(.035,.62,.47),vec3(.135,.09,.38),smoothstep(0.,.25,h-skyBand));\r
    color=color*vec3(.72,1.09,1.3)+glow*band*(.16+thread*1.5)*(1.-sat(y*1.36));\r
  }else if(uSector==2.){\r
    vec3 firelight=vec3(.92,.175,.026);\r
    float furnace=exp(-5.5*h)*(.13+opening*2.)*(.28+y+cloud);\r
    color=color*vec3(1.11,.68,.6)+firelight*furnace*(.12+.88*smoothstep(.023,.54,y));\r
  }else if(uSector==3. || uSector==5.){\r
    // The direct sun, its aureole and the water all use the same direction.\r
    // Keeping the upper cloud layer dark gives the cloud breaks real depth.\r
    bool dawn = uSector==5.;\r
    vec3 corona = dawn ? vec3(1.,.363,.268) : vec3(1.,.407,.066);\r
    vec3 high = dawn ? vec3(.107,.164,.313) : vec3(.038,.229,.335);\r
    float ragged = smoothstep(.063,.526,.9*y+.16*scud.r);\r
    float elevation = smoothstep(.018,.43,h);\r
    float skyward = sat(.52+.51*dot(d,uLight));\r
    vec3 clear = mix(corona*(.38+.18*skyward),high,elevation);\r
    vec3 bank = color*mix(vec3(1.8,1.02,.74),vec3(.96,1.09,1.21),elevation);\r
    bank += high*(.163+.2*ragged);\r
    bank += corona*exp(-4.6*h)*(.044+.86*ragged)*skyward;\r
    color = mix(bank,clear,.105+.47*ragged);\r
    float scattering = (.28+ragged*.63+cloud*.25)*glint(d,uLight,7.);\r
    color += corona*(scattering+glint(d,uLight,63.)*.81);\r
    float sep = length(d-uLight);\r
    float disc = 1.-smoothstep(.026,.028,sep);\r
    color += mix(corona,vec3(1.,.895,.69),.59)*\r
      (disc*6. + glint(d,uLight,492.)*1.42)*(.28+.72*smoothstep(.01,.15,y));\r
  }else if(uSector==4.){\r
    // Two moving cloud layers part around a moon with a blue mineral halo.\r
    float light = glint(d,uLight,19.);\r
    vec3 purple = vec3(.49,.235,.92);\r
    vec3 indigo = vec3(.069,.026,.178);\r
    color = color*vec3(.58,.265,.92)+indigo*(.11+.53*cloud);\r
    color += purple * light * (.043+billow*.28+.15*scud.g);\r
    float m = length(d-uLight);\r
    float disc = 1.-smoothstep(.034,.0355,m);\r
    float crater = texture2D(uSky,.51+(d.xy-uLight.xy)*6.).r;\r
    vec3 moon = vec3(.49,.715,1.);\r
    color += moon*(disc*(.65+crater*1.4)+glint(d,uLight,185.)*.32)*(.68+.32*billow);\r
    color += vec3(.043,.175,.14)*smoothstep(.12,.67,curtain)*exp(-10.*h);\r
  }\r
  color = mix(mist(d), color, smoothstep(-.042,.111+.036*away,d.y+.019*(downpour-.5)));\r
  gl_FragColor = vec4(color+beamMist(d,1600.),1.);\r
}\r
`;function Kp(i){const t=new Jt(new dr(50,32,16),new me({uniforms:i,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vRay;
      void main() {
        vRay = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      }`,fragmentShader:Fe+jp}));return t.renderOrder=-10,t.frustumCulled=!1,t}const Es=[];for(const[i,t,e]of[[5.55,1.7,.94],[3.42,1.86,1.06],[1.18,1.9,1.1],[-1.18,1.8,1.1],[-3.42,1.52,1.06],[-5.55,.78,.94]])for(const n of[-1,-.39,.39,1])Es.push({x:t*n,z:i,weight:e});const $p=Es.reduce((i,t)=>i+t.weight,0),Zp=Es.reduce((i,t)=>i+t.weight*t.x*t.x,0),Jp=Es.reduce((i,t)=>i+t.weight*t.z*t.z,0),ci=1.75;class ka{constructor(){this.power=1,this.agility=1,this.position=new F,this.attitude=new Tn,this.euler=new cn(0,0,0,"YXZ"),this.speed=8.6*ci,this.throttle=.54,this.rudder=0,this.heading=0,this.yawRate=0,this.pitch=0,this.roll=0,this.heaveVelocity=0,this.pitchRate=0,this.rollRate=0,this.drift=0,this.level=0,this.bowWater=0,this.previousDepth=0,this.carrier=0,this.initialized=!1,this.autoCruise=!0,this.impact=0,this.slam=0,this.bowContact=0,this.course=new F}advance(t,e){e.thrust!==0&&(this.autoCruise=!1);const n=this.autoCruise?.54:e.thrust;this.throttle=Re(this.throttle,n,n<this.throttle?3.8:2.4,t),this.rudder=Re(this.rudder,e.turn,4.8,t);const s=this.throttle*(this.throttle<0?3.7:6.9*this.power),r=this.speed>0?.47*zt(.18,.48,this.pitch)+this.impact*.24*this.bowContact:0;let o=this.speed/ci;const a=r+(o<0?.108:.034)*Math.abs(o)+.132;o+=(s-o*(a+Math.abs(this.rudder)*.069)-this.pitch*Math.min(4,Math.abs(o)*.64))*t,this.speed=o*ci;const l=Nt(Math.abs(o)/7,.155,1.15),c=this.agility===1?2.6:6.2;this.yawRate=Re(this.yawRate,this.rudder*l*.48*this.agility*(o<-.28?-1:1),c,t),this.heading+=this.yawRate*t,this.drift=Re(this.drift,-o*this.yawRate*.24-this.roll*1.72,1.6,t);const h=Math.sin(this.heading),u=Math.cos(this.heading);this.course.set(o*h+this.drift*u-.23,0,-o*u+this.drift*h+.47).multiplyScalar(ci),this.position.addScaledVector(this.course,t)}followWave(t){const e=this.position,n=t.rogue?.height(e.x,e.z)??0,s=n-this.carrier;this.carrier=n,e.y+=s,this.level+=s,this.bowWater+=s}step(t,e,n){this.advance(t,n),this.followWave(e);const s=Math.sin(this.heading),r=Math.cos(this.heading),o=this.position,a=zt(0,18,Math.abs(this.carrier));let l=0,c=0,h=0,u=0;for(const y of Es){const{x:S,z:C,weight:L}=y,I=e.height(o.x+r*S-s*C,o.z+s*S+r*C);l+=L*I,c+=L*S*I,h+=L*C*I,C<-5&&(u+=I*.25)}const d=l/$p,f=zt(3,12,this.speed/ci),p=d-.153+f*.082,v=Nt(Math.atan(-h/Jp)*.94+f*.058,-.52-.49*a,.55+.5*a),g=Nt(Math.atan(c/Zp)*.76-this.yawRate*this.speed/ci*.037,-.72-.24*a,.72+.24*a);this.initialized||(o.y=this.level=p,this.pitch=v,this.roll=g,this.bowWater=u,this.previousDepth=u-o.y-5.55*Math.sin(this.pitch),this.initialized=!0);const m=Math.max(.001,t),M=Nt((p-this.level)/m,-9,9),_=(u-this.bowWater)/m-this.heaveVelocity-5.55*this.pitchRate;this.bowWater=u,this.level=p;const x=Math.max(1,Math.ceil(t*100)),T=t/x;for(let y=0;y<x;y++){const S=p-o.y,C=S*88+(M*.69-this.heaveVelocity)*12.7;this.heaveVelocity+=Nt(C,-9.81-13*zt(.1,1.2,-S),38)*T,this.heaveVelocity=Nt(this.heaveVelocity,-10.5,8.5),o.y+=this.heaveVelocity*T;const L=v-this.pitch;this.pitchRate+=(L*77-this.pitchRate*11.45)*T,this.rollRate+=((g-this.roll)*34-this.rollRate*6.1)*T,this.pitch+=this.pitchRate*T,this.roll+=this.rollRate*T}const E=o.y-p;if(E>.54){const y=E-.54,S=1-Math.exp(-12*t*y);o.y-=y*S,this.heaveVelocity=Re(this.heaveVelocity,Math.min(M,0),S*22,t)}o.y<p-.67&&(o.y=p-.67,this.heaveVelocity=Math.max(this.heaveVelocity,Math.min(4,M*.55)));const A=u-o.y-5.55*Math.sin(this.pitch),P=zt(-.97,.12,A);this.bowContact=zt(-1.4,-.25,A),this.slam=Math.max(0,zt(1.9,10,_)*P*zt(0,.3,A-this.previousDepth+.16)),this.impact=Math.max(this.slam,this.impact*Math.exp(-t*3.1)),this.previousDepth=A,this.attitude.setFromEuler(this.euler.set(this.pitch,-this.heading,this.roll))}local(t,e,n,s){return t.set(e,n,s).applyQuaternion(this.attitude).add(this.position)}}class Qp{constructor(){this.x=0,this.z=0,this.nx=0,this.nz=-1,this.distance=0,this.amplitude=0,this.phase=0,this.spacing=6350,this.seed=0,this.leading=0,this.current=NaN,this.peak=0,this.offset=0}setWeather(t){const e=Me(t),n=e()*Mt;this.nx=Math.sin(n),this.nz=-Math.cos(n),this.x=e()*800-400,this.z=e()*800-400,this.spacing=4800+e()*3450,this.leading=this.spacing*(.24+.52*e()),this.seed=t,this.current=NaN}update(t,e,n){const s=(e-this.x)*this.nx+(n-this.z)*this.nz,r=this.leading-29*t,o=Math.round((s-r)/this.spacing);if(o!==this.current){const l=Me(this.seed^Math.imul(o,1373058189));this.peak=121+23*l(),this.offset=this.spacing*(l()-.5)*.28,this.current=o}this.distance=r+o*this.spacing+this.offset,this.phase=t*.41;const a=s-this.distance;return this.amplitude=this.peak*(1-zt(710,1220,Math.abs(a))),.13*(1-zt(175,550,Math.abs(a)))+.87*Math.exp(-((a+31)**2)/15600)}bend(t){return 12*Math.sin(.018*t+this.phase*.4)+3.6*Math.sin(.063*t-this.phase)}velocity(t,e){return this.amplitude?(this.height(t+this.nx,e+this.nz)-this.height(t-this.nx,e-this.nz))*14.5:0}height(t,e){if(!this.amplitude)return 0;const n=t-this.x,s=e-this.z,r=s*this.nx-n*this.nz,o=n*this.nx+s*this.nz-this.distance+this.bend(r);if(o<-360||o>570)return 0;const a=.96+.092*Math.sin(r*.025-this.phase*.55)+.029*Math.sin(r*.088+this.phase),l=o/(o<0?78:136),c=(o+129)/59,h=(o-212)/87;return this.amplitude*(a*Math.exp(-l*l)-.122*Math.exp(-c*c)-.054*Math.exp(-h*h))}}const Kt=128,Fn=Kt-1,Zr=Kt*Kt,zi=new Int32Array(Kt),lr=new Float32Array(Kt*2);for(let i=0;i<Kt;i++){for(let t=1;t<Kt;t<<=1)zi[i]=zi[i]*2+ +!!(i&t);lr[i*2]=Math.cos(Mt*i/Kt),lr[i*2+1]=Math.sin(Mt*i/Kt)}function Ga(i,t,e){for(let n=1;n<Kt;n*=2){const s=n*t;for(let r=0;r<n;r++){const o=lr[r*Kt/n],a=lr[r*Kt/n+1];for(let l=r*t;l<Kt*t;l+=s*2)for(let c=l;c<l+e*Kt;c+=e){const h=c+s,u=i[h]*o-i[h+1]*a,d=i[h]*a+i[h+1]*o,f=i[h+2]*o-i[h+3]*a,p=i[h+2]*a+i[h+3]*o;i[h]=i[c]-u,i[h+1]=i[c+1]-d,i[h+2]=i[c+2]-f,i[h+3]=i[c+3]-p,i[c]+=u,i[c+1]+=d,i[c+2]+=f,i[c+3]+=p}}}}function t0(i){const t=Me(i.seed),e=[],{span:n,minLength:s,maxLength:r,rms:o,chop:a,peak:l}=i,c=Mt/n,h=Math.sqrt(9.81*Mt/l),u=(p,v)=>{const g=Math.max(0,v*.935-p*.355),m=Math.max(0,v*.46+p*.888);return g**(n>100?6:3.7)+.23*m**5+.012};let d=0;for(let p=0;p<Kt/2;p++)for(let v=p?-Kt/2+1:1;v<Kt/2;v++){const g=Math.hypot(v,p)*c,m=Mt/g;if(m<s||m>r)continue;const M=Math.sqrt(9.81*g),_=M<=h?.07:.09,x=Math.exp(-.5*((M-h)/(_*h))**2),E=M**-5*Math.exp(-1.25*(h/M)**4)*3.2**x*.5*M/(g*g)*zt(s,s*1.38,m)*(1-zt(r*.76,r,m)),A=v*c/g,P=p*c/g,y=Math.sqrt(-Math.log(1-t())*E*u(A,P)),S=Math.sqrt(-Math.log(1-t())*E*u(-A,-P)),C=t()*Mt,L=t()*Mt;d+=2*(y*y+S*S),e.push((zi[v&Fn]+zi[p]*Kt)*4,(zi[-v&Fn]+zi[-p&Fn]*Kt)*4,M,A*a,P*a,g*a,y*Math.cos(C),y*Math.sin(C),S*Math.cos(L),S*Math.sin(L))}const f=o/Math.sqrt(d);for(let p=0;p<e.length;p+=10)for(let v=6;v<10;v++)e[p+v]*=f;return Float32Array.from(e)}class Jr{constructor(t){this.data=new Float32Array(Zr*4),this.white=new Float32Array(Zr),this.weights=new Float64Array(8),this.band=t,this.modes=t0(t)}update(t,e,n){const s=this.modes,r=this.data;r.fill(0);for(let l=0;l<s.length;l+=10){const c=s[l],h=s[l+1],u=t*s[l+2],d=Math.cos(u)*n,f=Math.sin(u)*n,p=(s[l+6]+s[l+8])*d+(s[l+7]+s[l+9])*f,v=(s[l+7]-s[l+9])*d+(s[l+8]-s[l+6])*f,g=s[l+3],m=s[l+4],M=s[l+5];r[c]=p*(1-g),r[c+1]=v*(1-g),r[h]=p*(1+g),r[h+1]=-v*(1+g),r[c+2]=-v*(m+M),r[c+3]=p*(m+M),r[h+2]=-v*(m-M),r[h+3]=-p*(m-M)}Ga(r,4,Kt*4),Ga(r,Kt*4,4);const o=Math.exp(-e/this.band.life),a=this.band.breaking;for(let l=0;l<Zr;l++){const c=l*4+3,h=Nt((r[c]-a)*3.6,0,1);this.white[l]=Math.max(this.white[l]*o,h),r[c]=this.white[l]}}height(t,e,n=2){const s=Kt/this.band.span,r=this.data,o=t*s,a=e*s;let l=o,c=a;for(let h=0;;h++){const u=Math.floor(l),d=Math.floor(c),f=l-u,p=c-d,v=(u&Fn)*4,g=(u+1&Fn)*4,m=(d&Fn)*Kt*4,M=(d+1&Fn)*Kt*4,_=m+v,x=m+g,T=M+v,E=M+g,A=(1-f)*(1-p),P=f*(1-p),y=(1-f)*p,S=f*p;if(h===n)return r[_]*A+r[x]*P+r[T]*y+r[E]*S;l=o-s*(r[_+1]*A+r[x+1]*P+r[T+1]*y+r[E+1]*S),c=a-s*(r[_+2]*A+r[x+2]*P+r[T+2]*y+r[E+2]*S)}}smoothHeight(t,e,n=3){const s=Kt/this.band.span,r=t*s,o=e*s,a=this.data,l=this.weights;let c=r,h=o;for(let u=0;;u++){const d=Math.floor(c),f=Math.floor(h);Va(c-d,l,0),Va(h-f,l,4);let p=0,v=0,g=0;for(let m=0;m<4;m++){const M=(f+m-1&Fn)*Kt,_=l[4+m];for(let x=0;x<4;x++){const T=(M+(d+x-1&Fn))*4,E=_*l[x];u===n?g+=E*a[T]:(p+=E*a[T+1],v+=E*a[T+2])}}if(u===n)return g;c=r-s*p,h=o-s*v}}}function Va(i,t,e){const n=1-i;t[e]=n*n*n/6,t[e+1]=(4-6*i*i+3*i*i*i)/6,t[e+2]=(4-6*n*n+3*n*n*n)/6,t[e+3]=i*i*i/6}class e0{constructor(){this.rogue=new Qp,this.swell=new Jr({span:318,minLength:7.7,maxLength:198,rms:1.98,chop:.84,breaking:.324,life:1.75,peak:79,seed:4185}),this.chop=new Jr({span:43.7,minLength:1.07,maxLength:10.8,rms:.132,chop:1.23,breaking:.35,life:.81,peak:53,seed:5667}),this.ripple=new Jr({span:5.97,minLength:.148,maxLength:1.6,rms:.015,chop:1.08,breaking:.36,life:.26,peak:19,seed:77}),this.bands=[this.swell,this.chop,this.ripple],this.surge=0}update(t,e){this.surge=zt(-.83,.95,Math.cos(t*.177+.7)*.84+Math.cos(t*.318-.24)*.34),this.swell.update(t,e,.68+this.surge*.73),this.chop.update(t,e,.95+this.surge*.18),this.ripple.update(t,e,.94+this.surge*.12)}height(t,e){return this.swell.smoothHeight(t,e)+this.chop.height(t,e,1)+this.rogue.height(t,e)}}const n0=`attribute float birth;\r
attribute vec4 flight;\r
attribute vec4 appearance;\r
varying vec4 vColor;\r
varying vec3 vRotate;\r
void main() {\r
  float age = uTime-birth;\r
  float progress = age/flight.w;\r
  if (age<0. || progress>=1.) {\r
    gl_Position = vec4(2.,2.,2.,1.);\r
    gl_PointSize = 1.;\r
    return;\r
  }\r
  float windage = appearance.w;\r
  float drag = 1.32*windage + .16;\r
  float elapsed = (1.-exp(-age*drag))/drag;\r
  vec3 breeze = vec3(-6.4,-.41,6.8);\r
  vec3 p = position + elapsed * flight.xyz + (age-elapsed)*breeze;\r
  p.y -= (4.905-windage*1.68)*age*age;\r
  vec4 cam = viewMatrix*vec4(p,1.);\r
  float dist = -cam.z;\r
  float pixels = uSize.y*projectionMatrix[1][1]*.5 / max(.75,dist);\r
  float alpha = appearance.y * (1.-smoothstep(.29,1.,progress));\r
  float size = appearance.x;\r
  #ifdef PLUME\r
    size *= .46+1.06*sqrt(progress);\r
    alpha *= smoothstep(.0,.074,progress)*(1.-.62*progress);\r
  #else\r
    alpha *= min(1.,size*pixels);\r
  #endif\r
  float extent = appearance.x > 12. ? 5. : 1.;\r
  alpha *= smoothstep(1.25,3.4,dist)*(1.-smoothstep(88.,145.,dist/extent));\r
  float seed=fract(sin(appearance.z*165.31)*17.234);\r
  float bright = (.156+.145*smoothstep(.28,5.2,p.y-uHull.y)+.13*windage)*(.62+seed*.81);\r
  float lamp = exp(-.63*length(p-uStern)) + .47*exp(-.67*length(p-uDeckR)) + .47*exp(-.67*length(p-uDeckL));\r
  vec3 color = bright * vec3(.64,.777,1.) + uFlash*whiteFlash*.326 + incandescent*lamp*.39;\r
  color += searchColor*searchlight(p)*.56;\r
  #ifndef PLUME\r
    color *= 1.46+windage*.54;\r
  #endif\r
  vColor = vec4(color,alpha);\r
  vec3 proj = mat3(viewMatrix) * vec3(flight.x,0.,flight.z);\r
  float a = appearance.z + sign(proj.x)*.24 - .32*progress;\r
  vRotate=vec3(cos(a),sin(a),sign(proj.x));\r
  gl_Position = projectionMatrix*cam;\r
  gl_PointSize = clamp(size*pixels,1.2,512.);\r
}\r
`,i0=`uniform sampler2D uSpray;\r
varying vec4 vColor;\r
varying vec3 vRotate;\r
void main() {\r
  vec2 p = vec2(gl_PointCoord.x,1.-gl_PointCoord.y)-.5;\r
  #ifdef PLUME\r
    vec2 uv = mat2(vRotate.x,vRotate.y,-vRotate.y,vRotate.x)*vec2(p.x*vRotate.z,p.y)+.5;\r
    float mask = texture2D(uSpray,uv,-.65).r;\r
    mask *= .29 + 4.21*mask;\r
    float a = min(.88,vColor.a * mask * .39 * (1.-smoothstep(.39,.5,length(p))));\r
  #else\r
    float a = vColor.a * (1.-smoothstep(.04,.245,dot(p,p)));\r
  #endif\r
  gl_FragColor = vec4(vColor.rgb,a);\r
}\r
`;class Ha{constructor(t,e,n){this.cursor=0,this.uploaded=0,this.count=0,this.capacity=e,this.data=new Float32Array(e*12),this.stream=new Tl(this.data,12).setUsage(35048);const s=new ie;s.setAttribute("position",new Ii(this.stream,3,0)),s.setAttribute("birth",new Ii(this.stream,1,3)),s.setAttribute("flight",new Ii(this.stream,4,4)),s.setAttribute("appearance",new Ii(this.stream,4,8)),s.setDrawRange(0,0);const r=new me({defines:n?{PLUME:1}:{},uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Fe+n0,fragmentShader:i0});this.points=new Eo(s,r),this.points.frustumCulled=!1,this.points.renderOrder=n?3:4}emit(t,e,n,s,r,o,a,l,c,h,u,d){let f=this.cursor*12;const p=this.data;p[f++]=t,p[f++]=e,p[f++]=n,p[f++]=s,p[f++]=r,p[f++]=o,p[f++]=a,p[f++]=l,p[f++]=c,p[f++]=h,p[f++]=u,p[f++]=d,this.cursor=(this.cursor+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1)}clear(){this.cursor=this.uploaded=this.count=0,this.stream.clearUpdateRanges(),this.points.geometry.setDrawRange(0,0)}flush(){this.cursor!==this.uploaded&&(this.cursor<this.uploaded&&(this.stream.addUpdateRange(this.uploaded*12,(this.capacity-this.uploaded)*12),this.uploaded=0),this.stream.addUpdateRange(this.uploaded*12,(this.cursor-this.uploaded)*12),this.stream.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.count),this.uploaded=this.cursor)}}class s0{constructor(t,e){this.group=new Ui,this.random=Me(69927),this.pt=new F,this.drizzle=Me(84672),this.spindrift=Me(5389),this.lastDepth=new Float32Array(28).fill(NaN),this.impacts=new Float32Array(28),this.detail=e?.61:1,this.cloud=new Ha(t,2304,!0),this.drops=new Ha(t,e?28672:65536,!1),this.group.add(this.cloud.points,this.drops.points)}resetSurface(){this.cloud.clear(),this.drops.clear(),this.lastDepth.fill(NaN),this.impacts.fill(0)}crest(t,e,n,s){const r=t.rogue;if(r.amplitude<4)return;const o=this.spindrift,a=(s.z-r.z)*r.nx-(s.x-r.x)*r.nz,l=zt(4,78,r.amplitude);for(let c=0;c<Math.floor(384*n*this.detail+o());c++){const h=a+(o()-.5)*810,u=r.distance-r.bend(h)-o()*14,d=r.x+u*r.nx-h*r.nz,f=r.z+u*r.nz+h*r.nx,p=t.height(d,f),v=28+o()*22;this.cloud.emit(d,p-.6,f,e-o()*n,-r.nx*v,8+o()*15,-r.nz*v,1.4+o()*1.55,13+o()*27,l*(.35+.89*o()),o()*2-1,.24+.48*o())}}breakers(t,e,n,s){const r=this.random,o=t.swell,a=o.data,l=o.band.span/Kt,c=Math.round(s.x/l),h=Math.round(s.z/l);for(let u=0;u<Math.floor(8200*n*this.detail);u++){const d=r()*Mt,f=(7+r()*107)/l,p=c+Math.round(f*Math.cos(d)),v=h+Math.round(f*Math.sin(d)),g=((v&Kt-1)*Kt+(p&Kt-1))*4,m=a[g+3];if(m<.35||a[g]<.47)continue;const M=p*l+a[g+1]+(r()-.5)*l,_=v*l+a[g+2]+(r()-.5)*l,x=t.height(M,_),T=x-Math.max(t.height(M+.77,_-2.76),t.height(M-.77,_+2.76));if(T<-.38)continue;const E=(.31+.69*zt(-.35,1.17,T))*m;if(this.cloud.emit(M,x-.13,_,e-r()*n,-1.86-r()*3.7,1.58+r()*2.3*E,2.58+r()*4,.55+r()*.96,1.95+r()*4.76,.31+1.46*E,r()*.92-.05,.68+r()*.32),f*l<58)for(let A=0;A<12;A++)this.drops.emit(M+r()-.5,x,_+r()-.5,e,-1.94-r()*4,r()*5.25*E,r()*6,.69+r()*.51,.009+r()*.038,.54,0,.88)}}rainHits(t,e,n,s,r){const o=this.drizzle,a=Math.floor((1210+524*e.surge)*r*this.detail+o()),l=this.pt;for(let c=0;c<a;c++){const h=o()<.074;if(h){const f=o()<.741,p=f?2.23+o()*3.92:1.61-o()*4.77;t.local(l,(o()-.5)*(f?3.57:2.89),f?1.507-.036*p:4.09,p)}else{const f=o()*Mt,p=1.9+o()*16;l.set(n.x+Math.sin(f)*p,0,n.z+Math.cos(f)*p),l.y=e.height(l.x,l.z)+.017}const u=o()*Mt,d=.52+o()*1.12;for(let f=0;f<3;f++){const p=u+f*Mt/3;this.drops.emit(l.x,l.y,l.z,s-o()*r,(h?t.course.x:0)+Math.cos(p)*.64,d*(.58+o()*.61),(h?t.course.z:0)+Math.sin(p)*.64,d*.173,.009+o()*.018,.11+o()*.23,0,.08)}}}update(t,e,n,s,r){const o=this.random,a=Math.cos(t.heading),l=Math.sin(t.heading),c=zt(.5,11.8,Math.abs(t.speed)/ci),h=t.impact,u=e.rogue.velocity(t.position.x,t.position.z),d=(-.685*a+.728*l)*(.73+.27*Math.sin(1.72*s));for(const f of[-1,1])for(let p=0;p<14;p++){const v=-5.86+p*.91,g=p>11,m=t.speed<-.45?zt(3.4,6,v):1-zt(-4.18,-.81,v),M=2.18-2.05*Math.max(0,-v/6.76)**2.73,_=t.local(this.pt,f*(g?1.86:M),-.04,v),x=e.height(_.x,_.z),T=x-_.y,E=f>0?p:p+14,A=this.lastDepth[E];this.lastDepth[E]=T;const P=Number.isFinite(A)?zt(1.8,10,(T-A)/Math.max(.001,r)):0,y=Math.max(this.impacts[E]*Math.exp(-r*6.3),P*zt(-1.15,-.1,T));this.impacts[E]=y;const S=zt(-1.21,.07,T);if(S<.012)continue;const C=c*(.34+.596*m+(g?.48:0)),L=h*(.09+m*.49)+zt(.15,1.5,T)*.25+y*(.62+.59*m),I=S*Math.min(2.23,C+L),G=1-.19*f*d+.073*Math.sin(5.36*s+f*1.96+p*.26),W=Math.floor(r*(7+41*I)*S+o());for(let O=0;O<W;O++){const $=_.x+(o()-.5)*.49,k=_.z+(o()-.5)*.67,nt=.71+Math.min(9.41,(.41+o()*1.04)*I*(1.57+2.74*m*G)),rt=(.23+.77*zt(.24,.87,y+.57*h))*m*(.49+.51*Math.cos(8.12*s+1.8*p+f*1.06))*zt(.47,1.14,I),_t=f*(.73+(1.47+o()*2.07)*I),Ct=t.speed*(g?-.08:.37+.36*m)*(.64+o()*.67),Wt=a*_t+l*Ct,ee=l*_t-a*Ct,Yt=(.78+o()*1.26)*(.88+I*.33+m*.39),Y=.42+.079*nt+o()*.29,K=s-r*o();if(this.cloud.emit($,x-.22,k,K,Wt,nt+u,ee,Y,Yt,(.46+I*.25)*(.35+o()*.82),-.26+o()*.71,.45+o()*.48),rt>.374){const bt=Math.min(12.7,nt*(1.53+.38*o())+1.42*rt);this.cloud.emit($,x-.13,k,K,Wt*.89,bt+u,ee*.94,Y*1.19,Yt*1.32,.42*rt,o()-.77,.48);for(let gt=0;gt<Math.floor(172*rt*this.detail);gt++){const Bt=.75+o()*.46;this.drops.emit($+o()*.49-.24,x,k+o()*.65-.33,K,Bt*Wt+o()*2.13-1.06,bt*(.56+.49*o())+u,Bt*ee+o()*2.2-1.1,Y*(.81+o()*.53),.009+o()**2*.034,.42+o()*.39,0,.17+o()*.37)}}const mt=Math.floor((14+I*46)*this.detail+o());for(let bt=0;bt<mt;bt++){const gt=o(),Bt=.34+o()*.94;this.drops.emit($+o()*.31-.155,x-.06+o()*.22,k+o()*.4-.2,K,Wt*Bt+o()*2.77-1.385,nt*(.26+gt*1.15)+o()*.77+u,ee*Bt+o()*2-1,Y*(.52+o()*.83),.007+o()**3*.033,.46+o()*.48,0,o()*.63)}}}this.breakers(e,s,r,n),this.crest(e,s,r,n),this.rainHits(t,e,n,s,r),this.drops.flush(),this.cloud.flush()}}const Bi=[["Factory",0,0,0],["Firewatch",11868938,16764436,16777215],["Bluefin",211328,445672,15791868],["Orchid",3280988,12862919,16758058],["Tidepool",290907,4254135,795450],["Whitecap",16184029,14479103,3443412],["Nightfall",1250343,3222357,61183],["Sun king",15175945,16762160,1578805]];function Qr(i){return"#"+i.toString(16).padStart(6,"0")}const as=new F;function sn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;as.copy(t),as[n]=0,as.normalize();const c=.5*o/(o+a),h=1-as.angleTo(i)/l;return Math.sign(as[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Uo extends pi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new F,g=.5/o;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[M+0]=sn(v,c,"z","y",r,n),f[M+1]=1-sn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[M+0]=1-sn(v,c,"z","y",r,n),f[M+1]=1-sn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[M+0]=1-sn(v,c,"x","z",r,t),f[M+1]=sn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-sn(v,c,"x","z",r,t),f[M+1]=1-sn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-sn(v,c,"x","y",r,t),f[M+1]=1-sn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[M+0]=sn(v,c,"x","y",r,t),f[M+1]=1-sn(v,c,"y","x",r,e);break}}static fromJSON(t){return new Uo(t.width,t.height,t.depth,t.segments,t.radius)}}const Ht=[1251360,.54,.13],re=[1382428,.63,.07],ys=[1649729,.33,.24],ht=[8951970,.3,.8],Q=[3160129,.39,.69],Ce=[12698038,.38,.27],$i=[14504217,.34,.13],hr=[9396786,.34,.69],Yn=[11777181,.89,0],Ss=[16758358,.23,.04,14];class We{constructor(){this.xyz=[],this.normals=[],this.color=[],this.material=[],this.indices=[]}add(t,e,n,s,r){n&&t.applyMatrix4(new pe().compose(new F(...n),s??new Tn,new F(...r??[1,1,1])));const o=t.getAttribute("position"),a=t.getAttribute("normal"),l=this.xyz.length/3,c=new ne(e[0]);for(let u=0;u<o.count;u++)this.xyz.push(o.getX(u),o.getY(u),o.getZ(u)),this.normals.push(a.getX(u),a.getY(u),a.getZ(u)),this.color.push(c.r,c.g,c.b),this.material.push(e[1],e[2],e[3]??0);const h=t.getIndex();if(h)for(let u=0;u<h.count;u++)this.indices.push(l+h.getX(u));else for(let u=0;u<o.count;u++)this.indices.push(l+u);t.dispose()}box(t,e,n,s=0,r=[0,0,0]){const o=s>0?new Uo(...e,1,s):new pi(...e);this.add(o,n,t,new Tn().setFromEuler(new cn(...r,"YXZ")))}rod(t,e,n,s,r=n,o=8){const a=new F(...e).sub(new F(...t)),l=a.length();if(l<1e-5)return;const c=new Tn().setFromUnitVectors(new F(0,1,0),a.normalize()),h=[(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2];this.add(new Ro(r,n,l,o),s,h,c)}wire(t,e,n,s=t.length*3,r=!1,o=6){const a=new Rc(t.map(l=>new F(...l)),r);this.add(new Do(a,s,e,o,r),n)}sphere(t,e,n){const s=Math.max(...e)<.04;this.add(new dr(1,s?7:16,s?4:10),n,t,void 0,e)}ring(t,e,n,s,r=[0,0,0],o=Math.PI*2){this.add(new Po(e,n,n<.045?6:10,Math.max(5,Math.ceil((e<.14?3:5.5)*o)),o),s,t,new Tn().setFromEuler(new cn(...r)))}panel(t,e,n,s=!1){const r=new ie,o=[],a=[];for(let l=0;l<t.length;l++)if(o.push(...t[l],...e[l]),l){const c=(l-1)*2;s?a.push(c,c+2,c+1,c+1,c+2,c+3):a.push(c,c+1,c+2,c+1,c+3,c+2)}r.setAttribute("position",new Zt(o,3)),r.setIndex(a),r.computeVertexNormals(),this.add(r,n)}finish(){const t=new ie;return t.setAttribute("position",new Zt(this.xyz,3)),t.setAttribute("normal",new Zt(this.normals,3)),t.setAttribute("albedo",new Zt(this.color,3)),t.setAttribute("surface",new Zt(this.material,3)),t.setIndex(this.indices),t}}function r0(i){for(const e of[-1,1]){const n=e*1.05;for(let r=0;r<3;r++){const o=.49+r*.224;i.rod([n,4.08,o],[e*1.44,4.08,o],.018,Q)}i.rod([e*1.844,1.152,6.266],[e*1.393,1.152,6.266],.059,re),i.rod([e*.427,1.187,6.268],[e*.424,.067,6.238],.046,Q),i.box([e*.702,1.036,6.271],[.358,.154,.042],Q,.016),i.box([e*.702,1.032,6.296],[.317,.104,.018],Ht,.008);for(let r=0;r<3;r++)i.box([e*.702,.992+r*.041,6.312],[.304,.012,.008],ht);for(let r=0;r<9;r++){const o=5.648-.662*r,a=e*(2.066+.025*Math.sin(r));i.sphere([a,1.104-.018*o,o],[.021,.021,.021],hr)}for(const r of[.58,.95]){const o=1.875*e;i.rod([o-.134,r,6.392],[o+.134,r,6.392],.028,Q);for(const a of[-.097,.097])i.rod([o+a,r,6.386],[o+a,r,6.43],.023,ht)}for(const r of[-2.463,.839])i.rod([1.45*e,2.17,r],[1.509*e,2.17,r],.138,Q,.133,20),i.rod([1.502*e,2.17,r],[1.528*e,2.17,r],.108,ht,.099,18),i.rod([1.53*e,2.17-.061,r],[1.53*e,2.17+.061,r],.018,hr);i.box([e*1.515,1.736,-.654],[.126,.084,4.406],Q,.018,[.058,0,0]);const s=e*1.272;i.wire([[e*1.452,1.788,1.576],[s,2.35,1.854],[s,3.61,1.813],[e*1.18,3.714,1.806],[e*.32,3.746,1.815],[e*.237,3.891,1.821]],.019,re,33);for(const r of[2.501,3.212,3.56])i.box([s,r,1.833],[.066,.041,.09],ht);i.rod([1.398*e,1.53,2.118],[1.398*e,1.62,2.118],.057,Q),i.rod([1.398*e,1.565,2.113],[1.398*e,1.716,2.348],.042,ht);for(let r=0;r<4;r++)i.rod([e*.382,1.521,1.986+r*.074],[e*.382,1.555,1.986+r*.074],.013,ht)}i.box([-.126,1.487,2.05],[1.078,.125,.338],Q,.012);for(let e=0;e<6;e++)i.rod([-.627,1.557,1.946+.05*e],[.38,1.557,1.946+.05*e],.009,ht);i.box([-1.179,1.501,3.088],[.742,.248,.715],Q,.047,[.036,0,0]);for(const e of[2.813,3.378])i.box([-1.179,1.738,e],[.432,.434,.082],ys,.039),i.rod([-1.179,1.845,e-.041],[-1.179,1.845,e+.041],.283,Q,.283,24),i.rod([-1.179,1.845,e-.072],[-1.179,1.845,e+.072],.092,ht,.079,14);const t=[];for(let e=0;e<=158;e++){const n=e*.49;t.push([-1.179+.2*Math.cos(n),1.845+.204*Math.sin(n),2.863+e*.00287])}i.wire(t,.02,Yn,176),i.wire([[-1.366,1.86,3.283],[-1.457,1.756,3.42],[-1.606,1.406,3.672],[-1.775,1.36,4.33],[-1.788,1.318,5.11],[-1.683,1.33,5.654],[-1.451,1.496,5.938]],.023,Yn,48),i.box([-.132,.999,6.294],[.546,.352,.066],ys,.028);for(let e=0;e<8;e++){const n=Mt*e/8;i.rod([-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.31],[-.132+.212*Math.cos(n),.999+.127*Math.sin(n),6.354],.016,ht)}i.ring([-.132,1,6.398],.094,.023,Q,[0,Math.PI/2,0]),i.box([0,2.237,-5.248],[.697,.162,.832],Q,.04,[.195,0,0]);for(const e of[-.178,.178])i.rod([e,2.24,-5.224],[e,2.572,-5.224],.079,ht),i.rod([e,2.553,-5.224],[e,2.598,-5.224],.117,Q);i.rod([0,2.325,-5.736],[0,2.583,-6.566],.039,Ht),i.box([-.792,4.113,.13],[.623,.106,.61],$i,.035),i.rod([-.792,4.136,.13],[-.792,4.291,.13],.211,Ce,.19,20),i.sphere([-.792,4.283,.13],[.19,.134,.19],Ce),i.ring([-.792,4.263,.13],.195,.01,Q,[Math.PI/2,0,0])}function zc(i,t){const e=new Ao(t,t);e.minFilter=e.magFilter=1003;const n=new an(t,t,{depthTexture:e}),s=new pe;function r(o,a){i.updateMatrixWorld(),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.setRenderTarget(n),o.render(a,i)}return{camera:i,transform:s,depth:e,render:r,dispose:()=>n.dispose()}}function Wa(i){const t=new Qe(139,1,.24,8);return t.position.set(1.36*i,2.51,4.62),t.lookAt(.44*i,1.32,4.01),zc(t,512)}function o0(i){const t=new Jt(i,new Pc),e=Wa(-1),n=Wa(1),s=zc(new Dc(-8,8,8,-8,.1,46),1024),r=new pe,o=new F,a={portMatrix:{value:e.transform},stbdMatrix:{value:n.transform},portDepth:{value:e.depth},stbdDepth:{value:n.depth},skyMatrix:{value:s.transform},skyDepth:{value:s.depth}};let l=!0;return{uniforms:a,dispose(){e.dispose(),n.dispose(),s.dispose(),t.material.dispose()},render(c,h,u){l&&(e.render(c,t),n.render(c,t),l=!1),r.makeRotationFromQuaternion(u.attitude).transpose(),o.copy(h.uLight.value).transformDirection(r),s.camera.position.copy(o).multiplyScalar(22),s.camera.position.y+=2.3,s.camera.lookAt(0,2.3,0),s.render(c,t)}}}const a0=`uniform sampler2D portDepth, stbdDepth, skyDepth;\r
uniform mat4 portMatrix, stbdMatrix, skyMatrix;\r
float shadowMap(sampler2D field, mat4 transform, vec3 p, float bias, float spacing) {\r
  vec4 projected=transform*vec4(p,1.);\r
  if(projected.w<=0.)return 0.;\r
  vec3 q=.5*projected.xyz/projected.w+.5;\r
  float edge=max(abs(q.x-.5),abs(q.y-.5));\r
  if(edge>.5||q.z>1.||q.z<0.)return 0.;\r
  float n=q.z-bias;\r
  float sum=0.;\r
  for (int i=-1;i<=1;i++)\r
    for(int j=-1;j<=1;j++){\r
      vec2 dp=vec2(float(i),float(j))*spacing;\r
      sum+=smoothstep(n-.00035,n+.00035,textureLod(field,q.xy+dp,0.).r);\r
    }\r
  return sum/9.*(1.-smoothstep(.44,.50,edge));\r
}\r
`,c0=`uniform sampler2D uSteel;\r
uniform vec3 uStripe;\r
uniform vec4 uShaft;\r
varying vec3 vTint, vFinish, vNormal, vWorld, vLocal, vAxis;\r
\r
// Microfacet lobe with Schlick Fresnel, Trowbridge-Reitz distribution and\r
// correlated visibility, evaluated for the sky break and individual floods.\r
vec3 coat(vec3 n, vec3 v, vec3 l, vec3 base, vec3 f0, float rough) {\r
  vec3 h = normalize(l+v);\r
  float nl = sat(dot(n,l));\r
  float nv = max(.02,dot(v,n));\r
  float nh = sat(dot(n,h));\r
  float a2 = sq(rough*rough);\r
  float D = a2 / (3.14159 * sq((nh*a2-nh)*nh+1.0) + .000002);\r
  float gv = nl*sqrt(nv*nv*(1.-a2)+a2);\r
  float gl = nv*sqrt(nl*nl*(1.-a2)+a2);\r
  vec3 F = mix(f0,vec3(1.),fifth(1.-sat(dot(h,l))));\r
  vec3 spec = F*(.5*D)/(gv+gl+.0001);\r
  return (base * .66 + spec / (1. + spec*.46)) * nl;\r
}\r
vec3 flood(vec3 src, vec3 n, vec3 eye, vec3 base, vec3 f0, float r) {\r
  vec3 delta = src - vWorld;\r
  vec3 dir = normalize(delta);\r
  float spot = .17 + .83*smoothstep(-.55,.6,dir.y);\r
  return incandescent * (8.8*spot / (.73+dot(delta,delta))) *\r
    coat(n,eye,dir,base,f0,r);\r
}\r
// Water in shallow patches stretches each reflected light vertically. The\r
// horizontal component stays much narrower than the vertical lobe.\r
float wetPath(vec3 ray,vec3 source) {\r
  vec2 delta = ray.xz-source.xz;\r
  float fresnel = sat(.61+.47*(1.-source.y));\r
  return exp(-8.7*dot(delta,delta)-2.05*sq(ray.y-source.y))*fresnel;\r
}\r
void main() {\r
  vec3 axis = abs(normalize(vAxis));\r
  vec2 uv = axis.x>axis.z ? vLocal.zy : vLocal.xy;\r
  if (axis.y>.67) uv = vLocal.xz;\r
  float patina = texture2D(uSteel,uv*.355).r;\r
  float bead = texture2D(uSteel,uv*1.33).r;\r
  float weathering = sat((.69-patina)*6. + (.64-bead)*1.6);\r
  float drips = texture2D(uSteel, uv*vec2(.68,.272)).r;\r
  float run = smoothstep(.51,.74,drips);\r
  float streak = texture2D(uSteel,uv*vec2(1.131,.124)).r;\r
  float chips = smoothstep(.678,.729,patina - .37*(drips-.65));\r
  float rust = (1.-smoothstep(.575,.631,streak))*(1.-axis.y);\r
  float paint = (1.-smoothstep(.34,.64,vFinish.y))*(1.-axis.y);\r
  float plate = step(.86,axis.y)*smoothstep(.94,1.21,vLocal.y)*(1.-smoothstep(1.62,2.3,vLocal.y));\r
  float pool = texture2D(uSteel,uv*vec2(.113,.14)+.273).r;\r
  float pooled = smoothstep(.614,.673,pool*.46+patina*.54+.31*(bead-.64))*plate;\r
  float rough = clamp(vFinish.x*.77 + weathering*.2 + (bead-.62)*.43, .145,.91);\r
  rough = mix(rough,.19,pooled);\r
  // Diamond tread catches the aft work lights in alternating rows. Filter by\r
  // pixel footprint to keep the relief stable on small and distant vessels.\r
  vec2 diamond = vec2(vLocal.x+vLocal.z, vLocal.z-vLocal.x) * 7.1;\r
  vec2 pixels=fwidth(diamond);\r
  vec2 st=fract(diamond)-.5;\r
  float ribs=mod(floor(diamond.x)+floor(diamond.y),2.)>.5 ?\r
    length(st*vec2(2.3,7.8)) : length(st*vec2(7.8,2.3));\r
  float tread=plate*(1.-smoothstep(.47,1.,ribs))*(1.-smoothstep(.26,.82,max(pixels.x,pixels.y)));\r
  // Salt crazing near the waterline and a brushed micrograin on metal.\r
  float salt=(1.-smoothstep(.06,.326,abs(vLocal.y-.466+streak*.235)))*smoothstep(.56,.72,patina);\r
  float grain=texture2D(uSteel,uv*vec2(.846,6.24)).r;\r
  rough=clamp(rough+(.67-grain)*vFinish.y*.38+.069*tread+.042*salt,.145,.93);\r
  float metal = vFinish.y;\r
  float lit = vFinish.z;\r
  // Retroreflective tape catches low sky light even when the sides are wet.\r
  vec3 pigment = vTint;\r
  bool enamel = lit > 19.5;\r
  float sheet = dot(vLocal.zy,vec2(1.,.84));\r
  float aa = max(.014, fwidth(sheet));\r
  if (enamel) {\r
    if (vLocal.y < 2.37 && vLocal.z < -1.5 && axis.x > .43 && abs(vLocal.x) > 1.48) {\r
      float sash = 1. - smoothstep(.58-aa, .58+aa, abs(sheet+2.76));\r
      float pip = 1. - smoothstep(.13-aa, .13+aa, abs(sheet+1.76));\r
      pigment = mix(pigment,uStripe,max(sash,pip));\r
    }\r
    // Gentle alternating beacons. Avoid hard on/off flashing.\r
    if (lit>25.5) lit=.086;\r
    else if(lit>24.5) lit=.12 + 3.8*uShaft.y + .75*uShaft.x;\r
    else if(lit>23.5) {\r
      float drive=smoothstep(.03,.61,uShaft.y+uShaft.x*.25);\r
      float cell=clamp((vLocal.y-.607)/.144,0.,3.);\r
      lit=.045 + 2.4*drive*smoothstep(cell-.36,cell+.13,uShaft.y*3.3);\r
    }\r
    else lit = lit > 22. ? 2.2 + 1.8*sin(uTime*4.45 + sign(vLocal.x)*1.57) : (lit > 20.5 ? .24 : .032);\r
  }\r
  vec3 n = normalize(vNormal);\r
  vec3 view = normalize(cameraPosition-vWorld);\r
  // Convert screen derivatives of the wet paint to a surface gradient.\r
  vec3 dx = dFdx(vWorld), dy = dFdy(vWorld);\r
  vec3 r1 = cross(dy,n), r2 = cross(n,dx);\r
  float det = dot(dx,r1);\r
  float relief = .036*patina + .012*bead + plate*(.139*drips+.172*pool)+.008*tread;\r
  vec3 perturb = (dFdx(relief)*r1 + dFdy(relief)*r2) / max(.0000001,abs(det));\r
  n = normalize(n - sign(det)*clamp(perturb,vec3(-.19),vec3(.19)));\r
  float edge = fifth(1.-sat(dot(n,view)));\r
  vec3 base = pigment * (.39 + patina*1.12)*(.71+.31*run)*(1.-weathering*.75);\r
  base += vec3(.093,.051,.022)*smoothstep(.58,1.,weathering)*(.38+.45*metal);\r
  base *= 1.-.55*pooled;\r
  base = mix(base,vec3(.245,.237,.183)*(.51+patina),.64*paint*chips);\r
  base = mix(base,vec3(.126,.041,.012),paint*rust*.712);\r
  base += vec3(.11,.157,.182)*smoothstep(.658,.713,drips)*paint;\r
  if (enamel) base = mix(base,pigment*(.73+.33*patina+.16*run),.61);\r
  base += vec3(.061,.084,.095)*(tread*.69+salt*.73);\r
  vec3 f0 = mix(vec3(.045),base*.77,metal) + .054*pooled;\r
  vec3 diff = base*(1.-metal*.76);\r
  vec3 reflectRay = reflect(-view,n);\r
  vec3 env = vec3(.014,.024,.043) + smoothstep(-.23,.55,reflectRay.y) * vec3(.118,.167,.216);\r
  env += vec3(.071,.138,.204)*exp(-16.*sq(reflectRay.y-.09))*(.55+metal);\r
  env += glint(reflectRay,uLight,10.)*vec3(.44,.54,.68);\r
  float ambient = .2+.8*sat(n.y*.52+.52);\r
  ambient *= mix(.28,1.,smoothstep(-.46,.98,vLocal.y));\r
  // Recesses beneath the cabin eaves and the deckhouse/cockpit junction.\r
  vec3 wall = abs(vLocal-vec3(0.,2.5,-.71))-vec3(1.51,1.02,2.607);\r
  float foot = length(max(wall.xz,vec2(0.)));\r
  float ao = 1.-.64*exp(-foot*5.2 - 3.8*abs(vLocal.y-1.51));\r
  ao *= 1.-.69*exp(-foot*9.-9.*abs(vLocal.y-3.778));\r
  vec3 samplePos = vLocal+.019 * normalize(vAxis);\r
  float skylight = shadowMap(skyDepth,skyMatrix,samplePos,.00042,.00118);\r
  vec3 color = diff*vec3(.272,.361,.494)*ambient*(.55+.45*skylight);\r
  color += env*mix(f0,vec3(.91),edge)*(1.-rough*.44)*(.31+.69*skylight);\r
  color += vec3(.84,1.,1.33)*coat(n,view,uLight,diff,f0,max(rough,.33))*.75*skylight;\r
  color += uFlash * whiteFlash * (diff*ambient*.65 +\r
    1.95*coat(n,view,uBolt,diff,f0,max(rough,.25)) + env*.28);\r
  float aft = smoothstep(-1.93,1.88,vLocal.z);\r
  if (aft>.0) {\r
    float port=shadowMap(portDepth,portMatrix,samplePos,.00077,.0021);\r
    float starboard=shadowMap(stbdDepth,stbdMatrix,samplePos,.00077,.0021);\r
    vec3 left=flood(uDeckL,n,view,diff,f0,rough);\r
    vec3 right=flood(uDeckR,n,view,diff,f0,rough);\r
    color += aft * ((.094+port*1.47)*left+(.094+starboard*1.47)*right);\r
    vec3 l=normalize(uDeckL-vWorld);\r
    vec3 r=normalize(uDeckR-vWorld);\r
    float shine=wetPath(reflectRay,l)*port+wetPath(reflectRay,r)*starboard;\r
    color += incandescent * pooled * shine*2.57;\r
    // Servo head and specular spill share a sweep, including rudder input.\r
    vec3 aftLight = vLocal-vec3(.72,4.591,1.88);\r
    float servo=.56*sin(uTime*1.11)+.41*uShaft.w;\r
    vec3 aim=normalize(vec3(sin(servo),-.304-.061*sin(uTime*.785),cos(servo)));\r
    float cone=pow(sat(dot(normalize(aftLight),aim)),16.);\r
    float lamp=cone*smoothstep(.3,1.6,aftLight.z)/(1.+.12*dot(aftLight,aftLight));\r
    color+=vec3(.52,.78,1.)*lamp*(.34*diff+.28*f0+.046);\r
  }\r
  vec3 bulb=vec3(abs(vLocal.x)-1.047,vLocal.y-4.364,vLocal.z+.459);\r
  color+=vec3(.035,.31,.88)*(.53+.45*sin(uTime*4.45+sign(vLocal.x)*1.57))\r
    *exp(-4.8*dot(bulb,bulb))*(.109+.36*edge);\r
  color += incandescent*(.39*diff+.019*edge) * exp(-.74*dot(vWorld-uCabin,vWorld-uCabin));\r
  if (vLocal.z<-2.4) {\r
    vec3 src = normalize(uSearch-vWorld);\r
    color += searchColor * (2.21*searchlight(vWorld)) * coat(n,view,src,diff,f0,rough);\r
  }\r
  color *= ao;\r
  float wash = exp(-sq((vLocal.y-.68)*1.27));\r
  color += env*(.013+.04*weathering)*wash;\r
  if (vLocal.z>6.16 && vLocal.y<1.33) {\r
    vec3 dx = vLocal-vec3(sign(vLocal.x)*1.02,.53,6.27);\r
    color += incandescent * (.016+.076*weathering) * exp(-3.2*length(dx));\r
  }\r
  if (lit < -.001) {\r
    // Interior light seen through salt-streaked glazing. Recessed bands\r
    // provide view-dependent parallax behind the glass.\r
    float tangent = axis.x>axis.z ? dot(view.xz,vec2(-uAxis.y,uAxis.x)) : dot(view.xz,uAxis.xy);\r
    vec2 shift = vec2(tangent,view.y) * vec2(.53,.38);\r
    float drops = texture2D(uSteel,uv*vec2(.73,.92)+vec2(0.,uTime*.022),-.83).r;\r
    float cleared=0.;\r
    if(vLocal.z < -3.24 && axis.z>.72) {\r
      // Invert the blade's angle to find the last pass in either direction.\r
      // Rain obscures the swept glass again between passes.\r
      float pivot = .882*floor(vLocal.x/.882+.5);\r
      vec2 point = vLocal.xy-vec2(pivot,2.762);\r
      float angle = atan(-point.x,point.y);\r
      float phase = uTime*4.24 + pivot*.18;\r
      float crossing = acos(clamp(angle/.383,-1.,1.));\r
      float since = min(mod(phase-crossing,6.283185),mod(phase+crossing,6.283185));\r
      float radius=length(point);\r
      float reach = smoothstep(.193,.226,radius)*(1.-smoothstep(.838,.881,radius));\r
      cleared = reach*(1.-smoothstep(.369,.399,abs(angle)))*exp(-.59*since);\r
      drops=mix(drops,.648,cleared*.86);\r
    }\r
    vec2 pane = uv - shift + vec2(.15,.076)*(drops-.65);\r
    float blinds = smoothstep(.025,.12,abs(fract(pane.x*1.27+.21)-.5));\r
    float line = smoothstep(2.81,3.79,pane.y);\r
    float cushion=abs(fract(.694*pane.x+.037)-.5);\r
    float chair = smoothstep(.091,.148,length(vec2(cushion,max(0.,pane.y-3.001)*.69)));\r
    float column = smoothstep(.0,.055,abs(fract(.67*pane.x-.1)-.5));\r
    float inside = (.129+.871*chair)*(.38+.62*column);\r
    float hot = exp(-7.*sq(fract(pane.x*.593+.37)-.5) - 29.*sq(pane.y-3.502));\r
    float rivulet = smoothstep(.647,.695,drops-.11*(drips-.646))*(1.-cleared);\r
    float grime = texture2D(uSteel,uv*1.075).r;\r
    float glass = sat((.28+line*.53+.61*hot)*(.6+.4*blinds)*(.38+patina*.94) + (drops-.645)*4.71);\r
    color *= .58;\r
    color += vec3(1.,.383,.067)*pow(-lit,1.6)*glass*1.54*(1.-edge)*inside*(.51+grime*.72);\r
    color += vec3(1.,.63,.26)*rivulet*.236*hot;\r
    color += (vec3(.23,.31,.391)+uFlash)*rivulet*.26;\r
    color += env*(.213+edge*.69);\r
  }\r
  color += max(0.,lit)*pigment;\r
  gl_FragColor = vec4(air(color,-view,length(cameraPosition-vWorld)),1.);\r
}\r
`,si=i=>2.18-.123*Math.max(i/6.26,0)**3-2.105*Math.max(-i/6.76,0)**2.73,ri=i=>1.46-.035*i+.86*Math.max(-i/6.76,0)**2.4,Xa=[3554366,.47,.32],to=[6497052,.66,.12],Qs=[11845315,.24,.89],qa=[6969660,.69,.02];function l0(i,t){const e=(c,h,u,d)=>{const f=Math.max(0,1-d);return[c*si(h)*u,ri(h)*d,h+Math.max(-h/6.76,0)**5*f*1.04-Math.max(h/6.26,0)**3*Math.max(0,.31-d)*.37]},n=Array.from({length:41},(c,h)=>-6.76+h*.3255),s=[[1,1,ys],[1,.86,t.hull],[.977,.716,t.hull],[.969,.622,t.hull],[.935,.24,t.hull],[.91,.13,Q],[.86,-.11,ys],[.65,-.42,to],[.11,-.82,to],[0,-.846,Q]];for(const c of[-1,1]){let h=n.map(u=>e(c,u,1,1));for(let u=1;u<s.length;u++){const[d,f,p]=s[u],v=n.map(g=>e(c,g,d,f));i.panel(h,v,p,c===1),h=v}for(const[u,d]of[[.91,.095],[.8,.03],[.218,.037],[.998,.035]]){const f=n.map(p=>e(c,p,.94+.06*u,u));i.wire(f,d,u===.998?ht:re,54,!1,8)}for(let u=-6.25;u<6.15;u+=.58){const d=e(c,u,.985,.754);i.sphere(d,[.018,.019,.019],ht)}for(let u=0;u<7;u++){const d=5.42-u*1.6,f=c*si(d),p=ri(d);i.rod([f*.966,p*.56,d],[f,p*.88,d],.008,Q),i.box([f*.988,p*.85,d+.12],[.039,.065,.203],Ht)}}const r=n.map(c=>e(1,c,1,1)),o=n.map(c=>e(-1,c,1,1));i.panel(o,r,Xa,!0);for(const c of[-6.76,6.26]){const h=s.map(([d,f])=>e(-1,c,d,f)),u=s.map(([d,f])=>e(1,c,d,f));i.panel(h,u,t.hull,c===6.26)}i.rod([0,-1.2,5.57],[0,-1.75,-4.84],.16,to,.095),i.wire([[0,2.56,-6.775],[0,.9,-6.12],[0,-.1,-5.61],[0,-1.62,-4.84]],.073,re);for(const c of[2.23,3.16,4.09,5.02,5.95])i.rod([-si(c),ri(c)+.004,c],[si(c),ri(c)+.004,c],.009,Q);for(const c of[-1,1])i.box([c*.88,1.355,4.15],[1.55,.047,1.28],Q,.021,[.035,0,0]),i.box([c*.88,1.381,4.15],[1.49,.025,1.218],Xa,.01,[.035,0,0]),i.box([c*.88,1.402,4.59],[.28,.02,.082],Ht),i.rod([c*.88-.1,1.427,4.59],[c*.88+.1,1.427,4.59],.018,Qs);for(const c of[-1,1]){const h=[];for(const f of[-6.46,-5.42,-4.26,-3.05,-1.65,-.32,1.02,2.31,3.58,4.9,6.05]){const p=c*(si(f)-.103),v=ri(f);i.rod([p,v,f],[p,v+.96,f],.027,ht),i.rod([p,v-.02,f],[p,v+.095,f],.055,Q),i.rod([p,v+.08,f],[p,v+.1,f],.059,Qs),h.push([p,v+.957,f])}i.wire(h,.032,Qs,54),i.wire(h.map(f=>[f[0],f[1]-.487,f[2]]),.021,ht,48);const u=h[h.length-1],d=c===1?.89:.16;i.wire([u,[c*1.819,2.207,6.155],[c*d,2.207,6.155],[c*(d-.07),2.14,6.155],[c*(d-.07),1.24,6.155]],.031,ht,24),i.rod([c*1.951,1.737,6.155],[c*(d-.07),1.737,6.155],.021,ht),i.box([c*1.39,1.35,5.84],[.48,.12,.24],Q,.037);for(const f of[-.124,.124]){const p=c*1.39+f;i.rod([p,1.37,5.84],[p,1.6,5.84],.065,Q,.062,12),i.rod([p,1.586,5.84],[p,1.622,5.84],.092,ht,.09,12)}for(const f of[1.54,2.72]){const p=c*(si(f)+.18),v=ri(f),g=v-(f<2?.159:.293)+c*.034;i.wire([[p-c*.28,v+.95,f-.24],[p-c*.21,v+.89,f-.156],[p,g+.481,f],[p,g+.266,f]],.019,Ht),i.rod([p,g,f],[p,g+.474,f],.057,re),i.sphere([p,g,f],[.263,.433,.265],re),i.rod([p,g+.331,f],[p,g+.402,f],.073,Q)}for(const f of[2.16,3.63]){const p=c*(si(f)-.1),v=ri(f)+.957,g=f>3?.117:-.019;for(let m=0;m<(f>3?7:5);m++){const M=[];for(let _=0;_<20;_++){const x=Mt*_/20,T=x*2+m*.82+f*c,E=(1-Math.cos(x))*.5;M.push([p+c*(.084+.024*m+.046*Math.cos(T)),v+.045-(.782+.027*m+g)*E+.031*Math.sin(T),f+(.143+.015*m+.127*E)*Math.sin(x)+.053*Math.cos(T)+E*g])}i.wire(M,.028,m%3===0?qa:Yn,28,!0,6)}for(const m of[-1,1]){const M=f+m*.105;i.wire([[p+c*.212,v-.13,M],[p+c*.217,v+.094,M],[p,v+.087,M],[p-c*.064,v,M],[p+c*.012,v-.114,M],[p+c*.104,v-.149,M]],.022,qa,19,!0)}i.wire([[p,v-.19,f+.34],[p,v+.065,f+.32],[p+c*.098,v+.064,f+.22],[p+c*.174,v-.352,f+.223],[p+c*.203,v-.754-g,f+.192],[p+c*.216,v-.941-g,f-.035],[p+c*.16,v-.816-g,f-.246]],.022,Yn)}i.box([c*1.9,.711,6.285],[.259,1.35,.245],re,.102,[0,0,-c*.095]),i.rod([c*.86,.046,6.141],[c*.86,.046,6.38],.162,ht,.168,14),i.rod([c*.86,.046,6.382],[c*.86,.046,6.399],.116,Ht,.116,14),i.box([c*1.02,.53,6.268],[.343,.127,.088],Q,.026),i.box([c*1.02,.53,6.319],[.24,.071,.027],Ss,.012),i.rod([c*1.36,1.3,4.54],[c*1.36,2.56,4.54],.032,ht),i.rod([c*1.36,2.34,4.54],[c*2.029,2.26,4.54],.023,ht),i.rod([c*1.36,1.343,4.54],[c*1.36,1.438,4.54],.078,Q),i.box([c*1.36,2.601,4.494],[.292,.183,.169],Q,.032,[.52,0,0]),i.box([c*1.36,2.559,4.585],[.238,.122,.035],Ss,.012,[.52,0,0])}i.wire([[-.26,3.48,-6.46],[-.131,3.56,-6.667],[.131,3.56,-6.667],[.26,3.48,-6.46]],.033,Qs);for(const c of[.78,1.31])i.wire([[c,1.22,5.975],[c,1.47,6.12],[c,1.475,6.394],[c,1.354,6.485],[c,.013,6.383]],.028,ht),i.rod([c,.42,6.21],[c,.42,6.43],.028,ht);for(let c=0;c<5;c++)i.rod([.77,1.19-.257*c,6.482-.019*c],[1.32,1.19-.257*c,6.482-.019*c],.033,ht);const a=[-1.172,1.965,6.232];i.ring(a,.31,.089,$i);const l=[];for(let c=0;c<4;c++){const h=c*Mt/4+.52;i.ring(a,.31,.091,Ce,[0,0,h],.264);for(const u of[h,h+.261]){const d=[a[0]+.31*Math.cos(u),a[1]+.31*Math.sin(u),a[2]];i.ring(d,.092,.005,hr,[Math.PI/2,h,0])}}for(let c=0;c<32;c++){const h=c*Mt/32,u=.404+.024*Math.cos(4*h);l.push([a[0]+u*Math.cos(h),a[1]+u*Math.sin(h),a[2]])}i.wire(l,.012,Yn,40,!0)}const h0=i=>[2570311,.17,.21,-i],po=[16714757,.28,.4,6],u0=[65472,.28,.32,5],Ya=[16775391,.22,.13,11],d0=[10302482,.51,.15];function cs(i,t,e,n,s,r){const o=(a,l,c,h)=>{i.box([t[0]+Math.sin(s)*a,t[1],t[2]+Math.cos(s)*a],[e+l,n+l,c],h,.048,[0,s,0])};o(0,.136,.113,d0),o(.035,.11,.098,ht),o(.065,.069,.094,re),o(.088,0,.062,h0(r))}function f0(i,{cabin:t,trim:e}){i.box([0,2.052,-.69],[2.98,1.596,5.103],e,.189),i.box([0,2.414,-.735],[2.962,.967,5.063],t,.153),i.box([0,3.196,-.708],[2.809,1.44,4.947],t,.178),i.box([0,3.96,-.71],[3.095,.227,5.284],t,.101),i.box([0,3.855,-.71],[3.068,.061,5.24],e,.022);for(const n of[-1,1]){for(let s=0;s<5;s++){const r=1.084-s*.888;cs(i,[n*1.394,3.241,r],.674,.845,Math.PI/2*n,[.82,.52,.94,.68,.35][s]),i.box([1.501*n,2.753,r],[.064,.046,.823],Q,.012);for(const o of[-.344,.344])i.rod([1.446*n,2.332,r+o],[1.506*n,2.332,r+o],.024,ht);i.rod([1.47*n,2.412,r],[1.47*n,2.41,r+.802],.017,e)}i.rod([n*1.559,2.55,1.65],[n*1.559,2.55,-2.956],.026,ht);for(let s=0;s<5;s++){const r=1.63-s*1.11;i.rod([n*1.44,2.55,r],[n*1.568,2.55,r],.02,Q)}i.box([n*1.421,3.36,1.569],[.085,.475,.178],Q,.027);for(let s=0;s<8;s++)i.box([n*1.481,3.17+s*.052,1.57],[.041,.017,.163],ht);i.wire([[n*1.365,4.038,1.502],[n*1.365,4.319,1.432],[n*1.365,4.355,1.304],[n*1.365,4.355,-2.599],[n*1.365,4.295,-2.77],[n*1.365,4.02,-2.81]],.022,ht);for(const s of[.58,-.42,-1.4,-2.343])i.rod([n*1.365,4.01,s],[n*1.365,4.355,s],.021,ht);i.box([n*1.479,4.104,-1.7],[.172,.148,.324],Ht,.029),i.box([n*1.514,4.143,-1.734],[.135,.079,.167],n===1?u0:po,.031),i.box([n*1.321,2.062,-.933],[.421,.951,1.438],t,.043),i.box([n*1.537,2.06,-.933],[.028,.785,1.309],e);for(let s=0;s<11;s++)i.box([n*1.554,1.731+s*.065,-.933],[.045,.028,1.21],Q);i.box([n*1.33,1.658,-3.567],[.454,.36,.359],Q,.046),i.rod([n*1.33,1.745,-3.567],[n*1.33,2.3,-3.567],.16,ht,.111),i.rod([n*1.33,2.28,-3.567],[n*1.33,2.333,-3.567],.144,Ht)}for(const n of[-.882,0,.882])cs(i,[n,3.24,-3.166],.707,.9,Math.PI,n===0?.29:.6),i.rod([n,2.762,-3.265],[n,2.762,-3.329],.038,ht,.031,12);i.box([-.125,2.568,1.834],[1.055,2.106,.158],Q,.075),i.box([-.125,2.58,1.918],[.94,2.008,.061],ys,.056),cs(i,[-.125,3.145,1.943],.707,.755,0,.61),cs(i,[.807,3.206,1.775],.66,.837,0,1.16),cs(i,[-.993,3.201,1.761],.406,.816,0,.18),i.rod([.223,2.528,1.944],[.223,2.528,2.024],.041,hr),i.rod([.057,2.528,2.012],[.248,2.528,2.012],.016,ht);for(const n of[1.808,2.47,3.394])i.box([-.612,n,1.948],[.147,.086,.047],ht,.017);i.box([.922,2.077,1.929],[.67,.81,.271],ht,.033),i.box([.922,2.049,2.075],[.58,.69,.029],Q,.021),i.box([.922,2.142,2.103],[.226,.129,.031],Ht),i.box([.922,2.142,2.124],[.172,.071,.012],[7787717,.4,.22,.54]);for(const n of[-1.405,-.947])i.wire([[n,1.417,2.121],[n,3.789,2.13],[n,4.262,2.064],[n,4.309,1.886],[n,4.04,1.713]],.025,ht);for(let n=0;n<9;n++)i.rod([-1.4,1.579+n*.301,2.144],[-.948,1.579+n*.301,2.144],.024,ht);i.box([.734,1.719,2.782],[1.151,.668,.833],ht,.062),i.box([.734,2.032,2.782],[1.208,.113,.855],Ce,.043);for(const n of[.324,1.14])i.box([n,1.969,3.202],[.104,.2,.046],Q,.018),i.box([n,2.095,2.77],[.048,.031,.824],Ht);i.box([0,4.078,-1.015],[1.702,.087,1.989],e,.028);for(const n of[-.17,-.67,-1.17,-1.67])i.box([0,4.111,n],[1.632,.063,.048],t)}function p0(i){i.box([0,4.163,1.054],[.674,.235,.75],Q,.04),i.rod([0,4.22,1.054],[0,7.26,1.054],.092,Q,.056);for(const e of[-1,1]){i.rod([.285*e,4.12,1.054+.214],[.121*e,6.961,1.054],.045,Q,.023),i.rod([.282*e,4.128,1.054-.22],[.126*e,6.914,1.054],.035,ht,.021),i.rod([e*1.347,4.121,1.751],[e*.18,6.817,1.054],.012,ht),i.rod([e*1.515,2.299,4.448],[e*.414,6.893,1.054],.012,Q),i.rod([e*.426,6.841,1.054],[e*1.29,4.12,-2.64],.009,Ht),i.wire([[e*1.284,4.139,-2.639],[e*.986,5.111,-1.265],[e*.18,6.85,1.054]],.01,Ht);for(let n=0;n<7;n++){const s=4.328+n*.337;i.rod([e*(.283-n*.02),s,1.054+.16],[e*(.283-n*.02),s,1.054-.15],.014,ht)}}for(const[e,n]of[[4.602,.42],[5.552,.739],[6.11,.78],[6.893,1.236]])i.box([0,e,1.054],[n,.056,.414],Q,.018);i.rod([0,5.821,1.204],[0,5.821,1.429],.151,ht,.129,16),i.rod([0,5.821,1.436],[0,5.821,1.45],.107,Ya,.107,16),i.rod([.32,6.92,1.054],[.32,7.144,1.054],.161,Ce,.128,16),i.sphere([.32,7.155,1.054],[.146,.077,.15],Ce),i.rod([-.423,6.911,1.054],[-.423,7.13,1.054],.09,Ht),i.rod([-.423,7.014,1.054],[-.423,7.14,1.054],.092,po,.081),i.sphere([-.423,7.149,1.054],[.081,.044,.081],po),i.rod([0,7.268,1.054],[0,7.855,1.054],.041,Ht,.031),i.rod([0,7.81,1.054],[0,7.939,1.054],.038,Ya);for(const e of[-.987,.948]){const n=e>0?7.015:6.371;i.rod([e,4.024,-2.033],[e,4.27,-2.033],.086,ht),i.rod([e,4.269,-2.033],[e,4.731,-2.033],.036,Ht,.023),i.rod([e,4.731,-2.033],[e,n,-1.85],.014,Ce,.009),i.rod([e,4.349,-2.033],[e,4.423,-2.033],.047,$i)}i.rod([0,4.181,-2.258],[0,4.503,-2.258],.089,Q),i.box([0,4.534,-2.265],[.492,.221,.213],ht,.028,[-.223,0,0]),i.box([0,4.508,-2.372],[.41,.146,.033],Ss,.012,[-.223,0,0])}function m0(){const i=new We;i.rod([0,0,0],[0,.226,0],.102,Ce,.081),i.box([0,.248,0],[1.646,.114,.193],Ce,.042),i.box([0,.198,0],[1.609,.043,.18],ht,.017);for(const t of[-1,1])i.box([t*.761,.247,0],[.097,.122,.204],$i,.023),i.box([t*.779,.267,0],[.068,.054,.216],[8058623,.21,.17,1.1],.018);return i.finish()}function g0(){const i=new We;return i.rod([0,0,0],[.021,.54,-.012],.013,Q,.008),i.rod([.021,.548,-.012],[0,.548,.028],.017,ht),i.rod([0,.212,.028],[0,.871,.028],.014,re),i.rod([0,.218,.042],[0,.86,.042],.007,Ht),i.finish()}const wn=[14082790,.23,.88],Di=[16775917,.28,.07,21],v0=[8582399,.22,.06,25],mo=[1123373,.18,.22],ja=[16270370,.29,.14,20];function x0(i){i.rod([-.432,5.961,1.255],[-.432,6.917,1.255],.022,wn),i.rod([-.307,6.142,1.136],[-.432,6.142,1.255],.026,Q);for(const s of[6.065,6.69])i.ring([-.432,s,1.255],.049,.012,wn,[Math.PI/2,0,0]);const n=(s,r)=>{const o=s/18,a=r/4;return[-.432-o*1.53,6.708-a*.649-o*(.064+.223*(.5-a)),1.255]};for(let s=0;s<18;s++){const r=[s<1||s===5||s===6||s===7?16774872:16732955,.66,.02,26],o=Array.from({length:5},(l,c)=>n(s,c)),a=Array.from({length:5},(l,c)=>n(s+1,c));i.panel(o,a,r),i.panel(o,a,r,!0)}}function _0(){const i=new We;i.rod([0,-.135,0],[0,.051,0],.089,Q),i.rod([0,.058,-.151],[0,.058,.152],.168,Q,.19,14),i.rod([0,.058,.151],[0,.058,.189],.142,[9690367,.16,.056,4.5],.137,16),i.ring([0,.058,.178],.167,.035,wn),i.box([0,.245,.091],[.418,.042,.347],Ht,.017,[.12,0,0]);for(const t of[-1,1])i.rod([t*.143,.055,0],[t*.242,.055,0],.066,ht);return i.finish()}function M0(i,t){for(const e of[-1,1]){const n=[[-6.54,.23,2.29,.047],[-5.35,1.29,1.83,.21],[-4.36,1.82,1.528,.293],[-2.72,2.29,1.286,.319],[-1.21,2.46,1.057,.313],[.33,2.48,.929,.277],[2.967,2.553,.655,.246],[5.359,2.387,.529,.208],[6.71,2.169,.478,.127]],s=[[-2.14,-1,Ht],[.091,-.78,t.hull],[.46,-.32,t.stripe],[.47,.31,t.stripe],[.22,.79,t.cabin],[-.45,1,t.cabin],[-1.36,.96,mo],[-2.14,-1,Ht]],r=[[],[]];let o=[];for(const[l,c,h]of s){const u=n.map(([d,f,p,v])=>[(f+l*v)*e,p+c*v,d]);r[0].push(u[0]),r[1].push(u[u.length-1]),o.length&&i.panel(o,u,h,e<0),o=u}r.forEach((l,c)=>{const[h,u,d,f,p,v,g]=l,m=[(p[0]+v[0])/2,(p[1]+v[1])/2,p[2]];i.panel([h,u,d,f],[g,v,m,p],re,c?e>0:e<0)});const a=1.43*e;i.box([a,.48,6.21],[.767,.83,.984],t.hull,.112),i.rod([a,.513,6.47],[a,.513,6.932],.396,Q,.312,24);for(const l of[6.51,6.657,6.789,6.933])i.ring([a,.513,l],.311+(6.931-l)*.171,.029,l===6.657?t.stripe:wn);i.rod([a,.513,6.923],[a,.513,6.948],.289,re,.289,24),i.ring([a,.513,6.954],.219,.025,v0);for(let l=0;l<3;l++){const c=l*Math.PI/3;i.rod([a-.267*Math.sin(c),.513-.267*Math.cos(c),6.989],[a+.267*Math.sin(c),.513+.267*Math.cos(c),6.989],.018,ht)}i.rod([a,.513,6.95],[a,.513,7.058],.106,wn,.041,14),i.box([e*.99,1.618,4.084],[1.115,.562,1.409],t.hull,.142,[.119,0,0]),i.box([e*1.298,1.924,4.042],[.136,.042,1.172],t.stripe,.016,[.119,0,0]);for(let l=0;l<6;l++)i.box([e*.789,1.965-l*.014,3.681+.122*l],[.479,.048,.079],mo,.011,[.119,0,0]);i.box([e*1.699,1.885,3.693],[.157,1.36,.681],t.trim,.071,[.63,0,0]),i.box([e*1.699,2.462,4.109],[1.165,.087,.321],t.stripe,.041,[-.122,-e*.341,e*.09]),i.box([e*2.248,2.509,4.317],[.087,.238,.438],t.hull,.032,[-.244,0,0])}}function y0(i,t){const e=[[-9.1,.066,3.126],[-8.1,.955,2.936],[-7.23,1.571,2.752],[-6.2,2.034,2.442],[-5,2.258,2.134],[-3.64,2.298,1.854],[-2.34,2.246,1.606]],n=(s,r,o)=>e.map(([a,l,c])=>[r*s*l,c*o,a+Math.max(0,-a-4.7)*.287*(1-o)]);for(const s of[-1,1]){const r=[[1,1,Ce],[1,.92,t.trim],[.984,.86,Di],[.97,.52,t.hull],[.94,.41,t.trim],[.863,.04,t.hull],[.42,-.37,Q],[0,-.5,Ht]],o=[];let a=[];for(const[u,d,f]of r){const p=n(s,u,d);u>0&&o.push(p[p.length-1]),a.length&&i.panel(a,p,f,s>0),a=p}i.panel(o,o.map(([,u,d])=>[0,u,d]),t.trim,s<0);const l=n(s,.965,1),c=l.map(([u,d,f])=>[u,d+.715,f]);i.wire(c,.036,wn),i.wire(l,.075,re),l.forEach((u,d)=>i.rod(u,c[d],.035,ht));for(const u of[-5.02,-4.62,-4.22]){const d=s*2.229;i.rod([d,1.252,u],[d+s*.092,1.252,u],.138,wn,.123,16),i.rod([d+s*.09,1.252,u],[d+s*.102,1.252,u],.098,mo,.098,16)}const h=s*1.71;i.box([h,1.674,3.587],[.521,.664,.897],t.trim,.078),i.rod([h,1.67,3.53],[h,4.668,2.594],.22,t.hull,.176,10),i.rod([h,2.52,3.304],[h,3.972,4.724],.148,Ht,.148,12),i.rod([h,3.959,4.714],[h,4.784,5.507],.097,wn,.097,12);for(let u=0;u<4;u++){const d=2.914+u*.195;i.rod([h,d,3.304+(d-2.52)*.979],[h,d+.087,3.39+(d-2.52)*.979],.154,u%2?Di:ja,.154,12)}i.box([h,4.71,4.013],[.344,.381,3.225],t.hull,.065,[-.069,0,0]),i.box([h+.17*s,4.689,4.051],[.049,.147,2.916],Di,.023,[-.069,0,0]);for(const[u,d]of[[2.592,4.602],[5.519,4.802]])i.rod([h-.257,d,u],[h+.257,d,u],.232,Q,.232,16),i.rod([h-.268,d,u],[h+.268,d,u],.152,wn,.152,16),i.rod([h-.289,d,u],[h+.289,d,u],.088,Ht,.088,8);i.box([h,4.846,5.747],[.221,.098,.071],Ss,.022),i.rod([h,4.819,5.505],[s*.983,4.052,5.505],.098,ht),i.rod([s*.983,4.052,5.505],[s*.983,2.578,5.505],.019,wn),i.rod([s*.983,4.052,5.505],[s*.728,4.824,5.505],.076,t.trim),i.box([s*.964,2.416,5.505],[.157,.371,.182],t.hull,.041),i.rod([s*2.188,.947,3.358],[s*2.077,.874,5.755],.173,re,.164,12)}i.panel(n(-1,1,1),n(1,1,1),Q,!0),i.panel(n(-1,1,1),n(1,1,1),Q,!1),i.rod([0,3.07,-9.078],[0,-1.407,-7.144],.108,re,.21,12),i.box([0,4.823,5.483],[3.385,.274,.364],t.trim,.057),i.rod([-1.035,2.459,5.505],[1.035,2.459,5.505],.078,Di,.078,12);for(let s=0;s<8;s++)i.rod([-.911+.235*s,2.459,5.505],[-.795+.235*s,2.459,5.505],.081,ja);i.box([0,4.836,5.664],[1.567,.096,.063],Di,.014),i.box([0,2.764,-7.039],[1.131,.274,1.226],t.hull,.062,[.232,0,0]),i.box([0,2.921,-7.075],[1.078,.079,1.162],Di,.036,[.232,0,0])}const Ge=i=>[i,.32,.08,20],mn=Ge(16734475),Ze=[16775391,.27,.08,21],go=Ge(16722455),Un=Ge(730171),S0=Ge(29305),b0=Ge(16733254),w0=Ge(14885142),Ka=Ge(1516333),$a=[{hull:mn,cabin:mn,trim:Ge(11219210),stripe:Ze,code:"01"},{hull:Ge(15397363),cabin:Ge(16053482),trim:Un,stripe:go,code:"02"},{hull:Ge(15903232),cabin:Ge(16760339),trim:Un,stripe:Un,code:"03"},{hull:Ge(4351880),cabin:Ge(6787759),trim:Un,stripe:mn,code:"04"},{hull:S0,cabin:Ge(39074),trim:Ka,stripe:b0,code:"05"},{hull:w0,cabin:go,trim:Ka,stripe:Ze,code:"06"}],T0={R:[30,27,27,30,30,27,27],E:[31,24,24,30,24,24,31],S:[15,24,24,14,3,3,30],C:[15,24,24,24,24,24,15],U:[27,27,27,27,27,27,14],0:[14,27,27,27,27,27,14],1:[6,14,6,6,6,6,15],2:[30,3,3,14,24,24,31],3:[30,3,3,14,3,3,30],4:[27,27,27,31,3,3,3],5:[31,24,24,30,3,3,30],6:[15,24,24,30,27,27,14]};function tr(i,t,e,n,s,r,o=!1){const a=(l,c)=>{const h=e[0]+n*(l/(t.length*6-1)-.5),u=s*(.5-c/7);return o?[h,e[1],e[2]-u]:[h,e[1]+u,e[2]]};for(let l=0;l<t.length;l++){const c=T0[t[l]];for(let h=0;h<7;h++)for(let u=0;u<5;u++){if(!(c[h]&16>>u))continue;const d=l*6+u;for(;u<4&&c[h]&8>>u;)u++;const f=l*6+u+1;i.panel([a(d,h+1),a(f,h+1)],[a(d,h),a(f,h)],r,!0)}}}function E0(i,t,e){const[n=0,s=0,r=0]=e;t.code==="05"&&M0(i,t),t.code==="06"&&y0(i,t),i.box([.23,4.19,1.91],[2.21,.55,.132],ht,.046),i.box([.23,4.19,1.98],[2.16,.51,.048],Un,.02),tr(i,"RESCUE",[.23,4.19,2.009],1.95,.35,Ze),i.box([0,4.168,-1.07],[1.56,.064,1.54],Un,.025),tr(i,t.code,[0,4.206,-1.07],1.27,1.13,Ze,!0),i.box([-1.102,.9,6.289],[.98,.47,.053],Un,.02),tr(i,t.code,[-1.102,.9,6.322],.59,.34,Ze),i.box([-.124,2.047,1.957],[.72,.382,.036],Un,.016),tr(i,t.code,[-.124,2.047,1.978],.452,.296,Ze),i.box([-.521,1.247,6.242],[2.328,.075,.126],re,.026);for(let a=0;a<7;a++){const l=-1.51+.32*a;i.box([l,1.29,6.26],[.155,.018,.123],a%2?t.stripe:Ce,0,[0,.37,0])}for(const a of[-1,1]){const l=1.627*a;i.box([l,.835,6.276],[.197,.646,.087],Ht,.043);for(let c=0;c<4;c++)i.box([l,.607+c*.144,6.329],[.135,.088,.043],[c===3?16774334:16724750,.22,.08,24],.013);i.box([1.49*a,2.658,-.714],[.043,.112,4.683],t.stripe),i.box([1.5*a,2.588,-.714],[.023,.022,4.683],Ce),i.box([1.354*a,1.325,6.012],[.568,.038,.089],t.stripe)}const o=[1.37,1.925,6.244];i.ring(o,.338,.103,mn);for(let a=0;a<4;a++){const l=a*Math.PI/2+.53;i.ring(o,.338,.108,Ze,[0,0,l],.365),i.ring(o,.446,.014,Ce,[0,0,l],Math.PI/2)}for(const a of[-1,1]){i.box([a*1.542,3.966,-.702],[.024,.11,5.025],t.stripe);const l=a*1.047;i.rod([l,4.071,-.459],[l,4.231,-.459],.157,Ht,.138,12),i.rod([l,4.218,-.459],[l,4.39,-.459],.125,[2330111,.21,.08,23],.107,12),i.rod([l,4.393,-.459],[l,4.42,-.459],.114,ht,.084,12);const c=a*1.948;i.rod([c,1.27,6.05],[c,2.276,6.05],.05,ht);for(let h=0;h<2;h++)i.rod([c,1.92+h*.17,6.05],[c,2.009+h*.17,6.05],.057,Ze);for(let h=0;h<s;h++){const u=5.57-.582*h,d=a*(2.271-.123*(u/6.26)**3);i.box([d,1.008,u],[.226,.94,.508],re,.077,[0,0,-.096*a]),i.box([d+.116*a,1.12,u],[.03,.15,.41],t.stripe,0,[0,0,-.096*a])}if(n>0){const h=2.61+n*.17,u=a*1.723;i.rod([u,1.304,4.95],[u,h,4.95],.132,Q,.132,12);for(let d=0;d<n;d++)i.rod([u,2.36+.16*d,4.95],[u,2.46+.16*d,4.95],.146,t.stripe,.146,12);i.rod([u,h-.17,4.95],[u,h+.04,5.167],.139,ht,.129,12),i.rod([u,h+.04,5.167],[u,h+.051,5.178],.108,Ht,.108,12)}if(t.code==="02"){i.box([a*1.64,1.937,3.018],[.095,1.233,.52],go,.042,[.51,0,0]),i.box([a*1.64,2.41,3.282],[.113,.076,.476],Ze,0,[.51,0,0]),i.box([a*.89,1.528,4.115],[1.34,.344,1.46],t.hull,.16,[.088,0,0]);for(let h=0;h<5;h++)i.box([a*.89,1.724-h*.014,3.81+h*.152],[.864,.045,.087],Un,0,[.088,0,0])}if(t.code==="03"){i.rod([a*1.72,1.319,3.65],[a*1.65,4.78,5.35],.123,t.hull,.114,12),i.rod([a*1.72,1.269,5.61],[a*1.65,4.78,5.35],.091,Q),i.rod([a*1.65,4.129,5.29],[a*.879,4.755,5.35],.074,t.hull);for(let h=0;h<3;h++){const u=-.59-h*1.49;i.ring([a*2.291,1.151,u],.509,.143,re,[0,Math.PI/2,0]),i.rod([a*2.275,1.624,u],[a*2.03,2.457,u],.035,ht)}}if(t.code==="04"){const h=a*1.781;i.rod([h,2.527,-1.243],[h,2.527,.27],.28,Ze,.28,16);for(const u of[-1.245,.27])i.sphere([h,2.527,u],[.281,.281,.12],Ze);for(const u of[-1.06,-.071])i.rod([h,2.527,u],[h,2.527,u+.105],.289,mn,.289,16);i.rod([a*2.215,1.279,-2.544],[a*2.215,1.049,1.249],.233,mn,.233,16),i.sphere([a*2.215,1.279,-2.544],[.233,.235,.383],mn),i.sphere([a*2.215,1.049,1.249],[.233,.235,.29],mn)}}if(t.code==="03"&&(i.box([0,4.759,5.35],[3.606,.293,.284],t.cabin,.071),i.box([0,4.703,5.35],[.533,.538,.438],Q,.065),i.rod([0,4.513,5.35],[0,3.385,5.35],.035,Ht),i.ring([0,3.277,5.35],.127,.046,mn,[0,0,1.49],4.857),i.box([0,4.759,5.58],[.206,.141,.064],Ze,.023)),t.code==="04"&&(i.rod([.834,4.05,.419],[.834,4.352,.419],.384,Q,.432,16),i.sphere([.834,4.349,.419],[.437,.541,.431],Ze)),r>0){const a=.178+r*.044,l=1.431+a;i.box([-.649,1.392,5.199],[1.04,.165,.74],Q,.033),i.rod([-1.124,l,5.19],[-.18,l,5.19],a,mn,a,18);for(const c of[-1.145,-.159])i.rod([c-.04,l,5.19],[c+.04,l,5.19],a+.079,ht,a+.079,16);for(let c=0;c<11;c++)i.ring([-1.069+c*.081,l,5.19],a,.041,c%4===0?mn:Ce,[0,Math.PI/2,0])}}function Za(i,t=0,e=[0,0,0],n=0){const s=new We,o={...$a[t]??$a[0]};if(n&&Bi[n]){const[,x,T,E]=Bi[n];o.hull=[x,.27,.14,20],o.cabin=[T,.28,.12,20],o.stripe=[E,.23,.1,21]}l0(s,o),f0(s,o),r0(s),p0(s),E0(s,o,e),x0(s);const a=s.finish(),l=o0(a),c=new Vt,h=new fe;let u=0,d=0;const f=new me({uniforms:{...i,...l.uniforms,toHull:{value:c},uStripe:{value:new ne(o.stripe[0])},uShaft:{value:h}},vertexShader:`
      uniform mat3 toHull;
      uniform vec3 uHull;
      uniform vec4 uShaft;
      attribute vec3 albedo, surface;
      varying vec3 vTint, vFinish, vNormal, vWorld, vLocal, vAxis;
      void main() {
        vTint=albedo; vFinish=surface;
        vec3 pos=position, n=normal;
        if (surface.z > 25.5) {
          float u=clamp((-.432-pos.x)/1.53,0.,1.);
          float f=uShaft.z-8.2*u+2.2*(pos.y-6.35);
          float drift=.52 + uShaft.x*.67 + .39*uShaft.w;
          float a=.102*sin(f)+.045*sin(1.9*f+.8);
          float b=.102*cos(f)+.0855*cos(1.9*f+.8);
          pos.x += u*(1.53-sqrt(max(.14,2.251-drift*drift*.91)));
          pos.z += u*(drift+a);
          pos.y += u*(.08*sin(f+.78)-.19+.13*uShaft.x);
          n=normalize(vec3((drift+a-8.2*u*b)/1.53,-2.2*u*b,1.)*normal.z);
        }
        vNormal=mat3(modelMatrix)*n;
        vWorld=(modelMatrix*vec4(pos,1.)).xyz;
        vLocal=toHull*(vWorld-uHull);
        vAxis=toHull*vNormal;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,fragmentShader:Fe+a0+c0}),p=new Ui,v=new Jt(a,f),g=new Jt(m0(),f);g.position.set(0,6.98,1.054);const m=new Jt(_0(),f);m.position.set(.72,4.566,1.88);const M=g0(),_=[-.882,0,.882].map(x=>{const T=new Jt(M,f);return T.position.set(x,2.762,-3.329),T});return p.add(v,g,m,..._),{group:p,dispose(){p.removeFromParent(),l.dispose(),a.dispose(),M.dispose(),g.geometry.dispose(),m.geometry.dispose(),f.dispose()},update(x,T,E){l.render(E,i,x),p.position.copy(x.position),p.quaternion.copy(x.attitude),p.updateMatrix(),c.setFromMatrix4(p.matrix).transpose();const A=Nt(T-u,0,.1);u=T;const P=Nt(Math.abs(x.speed)/36,0,1);h.x=Re(h.x,P,4.8,A),h.y=Re(h.y,Math.abs(x.throttle),8,A),h.z=(h.z+A*(8.3+6.1*P))%(Math.PI*20),h.w=Re(h.w,x.rudder,3.6,A),d+=A*(1.57+.59*h.x),g.rotation.y=d,m.rotation.order="YXZ",m.rotation.y=.56*Math.sin(T*1.11)+.41*h.w,m.rotation.x=.276+.061*Math.sin(T*.785)-.31*x.pitch;for(const y of _)y.rotation.z=.383*Math.cos(T*4.24+y.position.x*.18)}}}class Io{constructor(){this.vertices=[],this.coords=[],this.indices=[],this.tags=[]}patch(t,e,n,s){const r=this.vertices.length/3;for(let o=0;o<=e;o++)for(let a=0;a<=t;a++){const l=a/t,c=o/e,[h,u,d]=s(l,c);if(this.vertices.push(h,u,d),this.coords.push(l,c),this.tags.push(n),a===t||o===e)continue;const f=r+a+o*(t+1),p=f+t+1;this.indices.push(f,f+1,p,p,f+1,p+1)}}geometry(){const t=new ie;return t.setAttribute("position",new Zt(this.vertices,3)),t.setAttribute("uv",new Zt(this.coords,2)),t.setAttribute("part",new Zt(this.tags,1)),t.setIndex(this.indices),t.computeVertexNormals(),t}}const No=`uniform vec3 uHull;\r
\r
// Find the apparent depth through a mean air/water interface. For a point\r
// D metres below the sea, Snell's law gives d = D * tan(thetaWater) /\r
// tan(thetaAir). Solve for d at fixed horizontal range with four Newton\r
// steps. The live small-wave normal then perturbs the ray in the ocean pass.\r
vec4 projectBelow(vec3 local) {\r
  vec3 p=(modelMatrix*vec4(local,1.)).xyz;\r
  float plane = min(cameraPosition.y-1.,uHull.y*.53);\r
  float h=cameraPosition.y-plane;\r
  float depth=max(.001,plane-p.y);\r
  vec2 horizontal=p.xz-cameraPosition.xz;\r
  float k=(1.-.75*.75)*dot(horizontal,horizontal);\r
  float apparent=.75*depth;\r
  for (int i=0; i<4; i++) {\r
    float a=h+apparent;\r
    float den=1./(a*a+k);\r
    float q=.75*depth*sqrt(den);\r
    apparent=clamp(apparent-(apparent-q*a)/max(.07,1.-q*k*den),0.,depth);\r
  }\r
  p.y=plane-apparent;\r
  return projectionMatrix*viewMatrix*vec4(p,1.);\r
}\r
`,A0=`attribute float part;\r
uniform float uTime;\r
varying vec3 vSkin, vNormalEye, vEye;\r
varying vec2 vUv;\r
varying float vPart;\r
void main() {\r
  float t = uTime;\r
  vec3 p = position;\r
  float pendulum = t*.91 + .104*max(p.x,-21.);\r
  float tail = smoothstep(0.,29.,8.-p.x);\r
  float roll = .108*sin(.77*t+1.8);\r
  p.y += sin(pendulum)*tail*4.3 + .55*sin(t*.86) + roll*p.z;\r
  p.x += tail*tail*(.69-.62*cos(2.*pendulum));\r
  p.z += tail*1.86*sin(.83*t+position.x*.093);\r
  if (part > 1.5 && part < 2.5) {\r
    p.y += 1.96*uv.x*sin(t*.74-1.53*uv.x+sign(p.z)*.5);\r
    p.x += uv.x*1.46*cos(t*.96+sign(p.z));\r
  }\r
  vec4 eye = modelViewMatrix*vec4(p,1.);\r
  vEye = -eye.xyz;\r
  vSkin = position;\r
  vPart = part;\r
  vUv = uv;\r
  vNormalEye = normalMatrix*normal;\r
  gl_Position = projectBelow(p);\r
}\r
`,R0=`uniform sampler2D uFoam, uSteel;\r
uniform float uTime;\r
uniform float uFlash;\r
varying vec3 vSkin, vNormalEye, vEye;\r
varying vec2 vUv;\r
varying float vPart;\r
float square(float x) {return x*x;}\r
float spots(vec2 uv) {\r
  vec2 cell = floor(uv);\r
  vec2 seed = fract(sin(vec2(dot(cell,vec2(127.1,311.7)), dot(cell,vec2(269.5,183.3))))*43758.545);\r
  vec2 q = fract(uv)-.21-.58*seed;\r
  return smoothstep(.48,.99,seed.x) * exp(-dot(q,q)*61.);\r
}\r
void main() {\r
  vec3 p=vSkin;\r
  float t=uTime;\r
  float fin = step(.5,vPart);\r
  vec2 skinUV=mix(vec2(p.x,25.*vUv.y),p.xz,fin);\r
  float n=texture2D(uSteel,skinUV*vec2(.046,.087)).r;\r
  float grain=texture2D(uFoam,skinUV*vec2(.091,.147)).r;\r
  float tiny=texture2D(uFoam,skinUV*vec2(.45,.67)+grain*.012).r;\r
  vec3 normal=normalize(vNormalEye);\r
  float rim = pow(max(0.,1.-abs(dot(normal,normalize(vEye)))),2.13);\r
  float back = 1.-smoothstep(.037,.219,abs(vUv.y-.5));\r
  float jaw = smoothstep(11.,18.,p.x);\r
  float pleats = (.5+.5*cos(235.*vUv.y + p.x*.26))*smoothstep(.207,.38,abs(vUv.y-.5))*smoothstep(-3.,14.,p.x);\r
  float rostrum = exp(-square((abs(vUv.y-.5)-.24+.0018*(p.x-16.))/.016))*jaw;\r
  float ribs = .5+.5*cos(55.*vUv.x+sin(p.z*.5));\r
  float edge = mix(rim+.29*rostrum,.22+.23*ribs+rim,fin);\r
  float shine = .67+.28*sin(t*.82+p.x*.19+p.z*.23);\r
  float skin = .51+.54*grain+.28*tiny+.42*n;\r
  vec3 blue = vec3(.002,.027,.053)*skin*(1.03-.89*back);\r
  vec3 luminous=vec3(.023,.48,1.);\r
  float seeds = spots(skinUV*1.38)+.45*spots(skinUV*2.71);\r
  float specks = seeds * smoothstep(.09,.63,grain+.37*n) * (.54+shine);\r
  float streak = exp(-square((abs(vUv.y-.5)-.175-.042*sin(p.x*.23))/.079));\r
  float mantle = .18+.82*smoothstep(.0,.85,.59*grain+.49*n+.3*tiny);\r
  float veins = smoothstep(.38,.83,grain*1.15+.27*n+.31*tiny);\r
  float flank = (1.-fin)*(.52*streak*mantle+.068*pleats)*(.32+.92*veins);\r
  float luminousEdge = (.33+.7*shine)*edge*(.57+mantle);\r
  blue += luminous*(.015*skin + flank + luminousEdge + 1.45*specks);\r
  blue += vec3(.15,.7,.93)*pow(max(.0,grain+.33*tiny-.34),2.)*(1.36*streak+1.5*fin+.26);\r
  blue *= .46+.59*smoothstep(-3.4,3.2,p.y+.92*grain)+.23*shine;\r
  if(vPart>3.5) blue = vec3(.29,1.3,2.2);\r
  gl_FragColor=vec4(blue*(.91+.25*shine+.135*uFlash),1.);\r
}\r
`,er=[[26.2,.24,.04,.04],[26.12,.23,1.65,1.2],[25.89,.21,2.98,2.06],[25.43,.19,4.12,2.84],[24.6,.18,5.08,3.57],[23,.15,5.85,4.05],[20,.09,6.29,4.41],[17,.01,6.52,4.73],[14,0,6.61,4.92],[11,-.06,6.62,5.03],[7,-.12,6.6,5.28],[3,-.14,6.45,5.39],[0,-.09,6.18,5.36],[-4,.06,5.51,4.97],[-8,.16,4.41,4.25],[-11,.19,3.21,3.44],[-14,.1,2.01,2.46],[-17,-.03,1.19,1.72],[-19,-.04,1.02,1.03],[-21.3,-.07,1.74,.58],[-23.8,-.09,1.21,.19],[-24.3,-.09,.02,.02]];function C0(){const i=new Io;i.patch(80,56,0,(t,e)=>{const n=t*(er.length-1),s=Math.min(er.length-2,Math.floor(n)),r=er[s],o=er[s+1],a=n-s,[l,c,h,u]=r.map((g,m)=>g+(o[m]-g)*a),d=Mt*(e-.5),f=Math.cos(d),p=Math.sin(d),v=Math.exp(-(((l-19)/5.2)**2))*(.39*Math.exp(-p*p*54)+.12*Math.cos(p*11));return[l,c+u*f+v*Math.max(0,f),h*p]});for(const t of[-1,1])i.patch(44,16,1,(e,n)=>{const s=n*Mt,r=(1-e**2.8)**.58,o=-18.7-9.3*e**1.84,a=-23.9-4.1*e-1.79*Math.sin(e*5.85)-.094*Math.sin(74*e);return[o-(o-a)*(.5+.5*Math.cos(s)),-.08-.53*e+1.07*e**4+Math.sin(s)*.75*r,t*e*11.34]}),i.patch(50,16,2,(e,n)=>{const s=Mt*n,r=(1-e**2.35)**.54,o=9.7-10.1*e+1.12*Math.sin(e*3.6),a=t*(4.54+9.45*e),l=(Math.sin(e*67)*.109+Math.cos(e*36)*.087)*r;return[o+r*(3.15+.63*Math.sin(e*5.3))*Math.cos(s)+l,-1.32-2.13*Math.sin(e*2.46)+r*(.63*Math.sin(s)+.2*Math.cos(s)),a]}),i.patch(14,10,4,(e,n)=>{const s=Mt*e,r=Math.PI*n;return[15.34+.28*Math.cos(s)*Math.sin(r),.36+.19*Math.cos(r),t*(6.54+.13*Math.sin(s)*Math.sin(r))]});return i.patch(18,12,3,(t,e)=>{const n=(1-t)**.77;return[-8.25-2.93*t+2.13*Math.cos(e*Mt)*n,3.55+1.76*t,.45*n*Math.sin(e*Mt)]}),i.geometry()}function P0(i){return new Jt(C0(),new me({uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime,uFlash:i.uFlash},side:2,vertexShader:No+A0,fragmentShader:R0}))}const D0=`attribute float part;\r
uniform float uTime;\r
varying vec2 vUv;\r
varying vec3 vGlow;\r
varying float vPart;\r
void main() {\r
  vec3 p=position;\r
  vec3 origin=instanceMatrix[3].xyz;\r
  float seed = dot(origin,vec3(.873,2.13,.267));\r
  float t = uTime;\r
  float phase = seed+t*(1.92+.47*sin(seed));\r
  float beat = .5+.5*cos(phase);\r
  float contraction = beat*beat*beat;\r
  p.xz *= (1.-.28*contraction);\r
  if (part<.5) {\r
    p.y *= .94+.31*contraction;\r
    p.y -= .08*sin(phase-uv.x*3.1);\r
  } else {\r
    float u=uv.x;\r
    p.x += u*(1.56+.37*sin(phase-u*6.3)+.19*sin(seed+position.z*3.2+u*16.-t*2.37));\r
    p.z += u*(.61+.41*sin(phase*.68+u*8.1+position.x*1.98));\r
  }\r
  vec4 animal = instanceMatrix*vec4(p,1.);\r
  animal.xyz += vec3(.42*cos(t*.83+seed),.37*sin(phase-.76),.65*sin(seed+.39*t));\r
  float depth = smoothstep(-5.,2.4,origin.y);\r
  vGlow = vec3(.37+.63*depth,.5+.5*sin(seed*3.9),beat);\r
  vUv=uv;\r
  vPart=part;\r
  gl_Position=projectBelow(animal.xyz);\r
}\r
`,L0=`varying vec2 vUv;\r
varying vec3 vGlow;\r
varying float vPart;\r
void main() {\r
  float r=vUv.x;\r
  float theta = vUv.y*6.2831853;\r
  vec3 fire=mix(vec3(1.,.119,.046),vec3(1.,.506,.128),vGlow.y);\r
  float light;\r
  if (vPart < .5) {\r
    float scallop = exp(-pow(abs(r-.84-.034*cos(theta*10.))*14.,2.));\r
    float radial = pow(.5+.5*cos(theta*20.+.32*sin(r*12.)),8.);\r
    float lobes = exp(-pow(abs(r-.24-.127*sin(theta*4.))*20.,2.));\r
    light=.129+.21*(1.-r)+.92*scallop+.57*lobes+.35*radial*r;\r
    fire=mix(fire,vec3(1.,.65,.29),lobes*.56+.36*scallop);\r
  } else {\r
    light = (vPart < 1.5 ? .39+.21*sin(r*32.) : .68)*(1.-r*r);\r
  }\r
  gl_FragColor=vec4(fire*light*vGlow.x*(.78+.44*vGlow.z),1.);\r
}\r
`;function F0(i,t){const e=Me(37562),n=new Io;n.patch(t?9:14,40,0,(o,a)=>{const l=a*Mt,c=Math.sin(1.79*o)*(1+.028*Math.cos(10*l)*o);return[c*Math.cos(l),.76*Math.cos(o*1.79)+.081*o**4*Math.sin(10*l),c*Math.sin(l)]});for(let o=0;o<16;o++){const a=o%4===0,l=o*Mt/16,c=a?2.73:2.18+e()*2.57;n.patch(t?9:16,1,a?1:2,(h,u)=>{const d=a?.32+.12*Math.cos(h*17+l):.91-h*.48,f=(u-.5)*(a?.38+.16*Math.cos(h*29+l):.067)*(1-h**4),p=l+.38*Math.sin(h*4.7+l)+.76*h;return[d*Math.cos(l)+f*Math.cos(p),-.081-c*h,d*Math.sin(l)+f*Math.sin(p)]})}const s=new Al(n.geometry(),new me({uniforms:{uHull:i.uHull,uTime:i.uTime},transparent:!0,blending:2,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:No+D0,fragmentShader:L0}),t?83:117),r=new Ve;for(let o=0;o<s.count;o++){const a=o%7,l=e()*Mt,c=Math.sqrt(e()),h=13*Math.sin(a*2.33)+16*Math.cos(l)*c,u=(a-3)*13.5+15*Math.sin(l)*c;r.position.set(h,1.9-6.4*e(),u),r.rotation.set(-.19+e()*.78,(e()-.5)*.95,.39+.43*e()),r.scale.setScalar(.23+e()**1.67*1.19),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}return s.frustumCulled=!1,s}const U0=`attribute float part;\r
varying vec2 vUv;\r
varying vec3 vPoint;\r
varying float vPart;\r
void main() {\r
  vPart=part;\r
  vPoint=position;\r
  vUv=uv;\r
  gl_Position=projectBelow(position);\r
}\r
`,I0=`uniform sampler2D uFoam,uSteel;\r
uniform float uTime;\r
varying vec2 vUv;\r
varying vec3 vPoint;\r
varying float vPart;\r
\r
void main() {\r
  vec3 p=vPoint;\r
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));\r
  float r=length(p.xz);\r
  float t=uTime;\r
  float f=fract(vPart);\r
  float part=floor(vPart);\r
  vec2 uv=mix(vec2(p.x+p.z,p.y),p.xz,abs(n.y));\r
  float granite=texture2D(uSteel,uv*.043+f).r;\r
  float fracture=texture2D(uFoam,uv*.038+f).r;\r
  float corrosion=texture2D(uFoam,uv*.18-f).r;\r
  float vein=texture2D(uFoam,p.xz*.034+vec2(.12,-.085)*t+.029*fracture).r;\r
  float grain=.21+.84*granite+.56*fracture+.32*corrosion;\r
  vec2 d=min(vUv,1.-vUv);\r
  float edge=1.-smoothstep(.0,.058,min(d.x,d.y));\r
  float relief=smoothstep(.006,.025,abs(d.x-.14));\r
  float glyph=step(.49,fract(vUv.y*13.+f*12.))*step(.24,d.y)*step(.4,d.x);\r
  vec3 light = vec3(21.,22.,-33.) - p;\r
  vec3 axis=normalize(light);\r
  float cone = exp(-dot(light.xz,light.xz)*.00044);\r
  float caustic = texture2D(uFoam,p.xz*.008+vec2(.27,-.16)+.014*t).r;\r
  float key=max(0.,dot(n,axis));\r
  float exposed=smoothstep(-19.,4.,p.y);\r
  float inner=smoothstep(16.,34.,r);\r
  float lit=.037+.93*key+.31*edge+.22*vein;\r
  float trim=(1.-relief)*.34+glyph*.51;\r
  float special=step(2.5,part)*(1.-step(3.5,part));\r
  float stone=grain*lit*(.57+1.6*f)*(.34+.68*inner);\r
  stone*=1.-trim*special*.76;\r
  vec3 color=stone*vec3(.028,.103,.14);\r
  color+=vec3(.048,.29,.34)*vein*vein*(.39+key)*(.38+.86*exposed);\r
  color+=vec3(.027,.15,.16)*edge*corrosion;\r
  color+=vec3(.18,.84,.79)*trim*special*(.29+fracture*.54);\r
  if (part==2.) color=vec3(.067,.376,.39)*(.62+fracture);\r
  if (part>3.5) {\r
    color=vec3(.021,.047,.069)*grain*(.11+.86*key)*(.34+.91*vein);\r
  }\r
  float depth=max(0.,-p.y);\r
  float absorb=exp(-depth*.038)*(.51+.72*exposed);\r
  float fade=exp(-max(0.,r-49.)*.016);\r
  vec3 fog=vec3(.001,.023,.039)*(.18+.82*inner);\r
  float beam = .24+cone*(.68+.92*caustic)+.34*caustic+.18*vein;\r
  vec3 dust = vec3(.019,.068,.082)*cone*caustic;\r
  color=(color*beam*absorb+ dust*(.39+vein))*fade+fog*(.41+vein*.37)*(1.-.66*exposed);\r
  color*=.53+.47*smoothstep(12.,26.,r);\r
  // Extinction in the intervening water column. Falling silt cuts broad\r
  // moving shafts into the grazing light well above the seabed.\r
  vec2 uvLight=p.xz*.0065+vec2(.003,-.004)*t;\r
  float column = texture2D(uFoam,uvLight+vec2(.017,.051)*p.y*.037).r;\r
  float plume = texture2D(uFoam,uvLight*.47+.42).r;\r
  vec3 veil=vec3(.001,.0093,.020)*(.21+.74*column+.28*plume)*(.19+.87*inner);\r
  color = (color*vec3(.48,.72,.84)*(.76+column*.51+plume*.25)+veil)*(.49+.61*fade);\r
  color *= .14+.86*smoothstep(-94.,-26.,p.y);\r
  gl_FragColor=vec4(color,1.-smoothstep(69.,135.,r));\r
}\r
`;function ls(i){const t=(e,n)=>Math.exp((Math.cos(i-e)-1)*n);return Math.min(1,1.08*t(-.62,18)+.83*t(-2.73,28)+.67*t(1.65,14)+.38*t(.53,42))}function N0(i,t){const e=new Io,n=Me(45734);function s(r,o,a,l,c,h,u,d=0,f=0,p=0){const v=(_,x,T)=>{const E=r+(_-.5)*o*(1-d*T),A=a+(l-a)*(.5+(x-.5)*(1-d*T))+f*T,P=c+(h-c)*T+p*T*(.8*_-.61*x-.1);return[A*Math.cos(E),P,A*Math.sin(E)]},g=u+n()*.34,m=Math.max(1,Math.ceil(o*7)),M=t?1:Math.min(4,1+Math.floor((h-c)/28));e.patch(m,1,g,(_,x)=>v(_,x,1)),e.patch(m,M,g,(_,x)=>v(_,0,x)),e.patch(m,M,g,(_,x)=>v(_,1,x));for(const _ of[0,1])e.patch(1,M,g,(x,T)=>v(_,x,T))}for(let r=0;r<5;r++){const o=42+r*6,a=27-r*1.8,l=-9-r*9.9-r*r*1.7;for(let c=0;c<o;c++){const h=(c+.5*(r%2))*Mt/o,u=ls(h)*Math.exp(-.33*r),d=l-n()*.64-u*(9+n()*22),f=u*(n()-.6);s(h,Mt/o*.995,a+f,a+4,l-41,d,0,0,f,3*f),c%3!==1&&n()>.023+u&&s(h,Mt/o*.26,a-.89,a+.32,l-31,d-n()*1.3,1),n()>.22+u&&s(h,Mt/o*.93,a-.55,a+.16,d-4.67,d-4.32,2)}}e.patch(112,7,0,(r,o)=>[Math.cos(Mt*r)*20,-93-84*o,Math.sin(Mt*r)*20]),e.patch(112,1,0,(r,o)=>[Math.cos(Mt*r)*o*24,-174,Math.sin(Mt*r)*o*24]);for(let r=0;r<63;r++){const o=r*Mt/63,a=ls(o),l=n()**4+a*1.8,c=-3.6-6.9*l;a<.84&&n()>.042&&(s(o,.097,28.3,33,-26,c,1,0,-l*.8,l*(n()-.5)*7),n()>.21+a&&s(o,.093,29.1,31.8,c-.36,c+.49,0)),s(o,.098,33.4,44,-34,-7.1-n()*1.22-8.5*a,0,0,-a,a*6),r%7!==0&&n()>.11+a&&(s(o,.044,34,42.2,-15,-6.5-n()-3*a,1,.02,0,.72),n()>.5+a&&s(o,.008,34.3,37+4*n(),-9,-6.09-3*a,2)),s(o,.092,43,52,-36,-10.5-6*n(),0),n()>.28&&s(o,.077,52.5,67,-54,-13-n()*16,1)}for(let r=0;r<9;r++){const o=r*Mt/9+.08,a=ls(o);for(const l of[-1,1]){const c=o+l*.056,h=3.4-n()**4*8.8;s(c,.089,34.3,42.9,-33,-3.3-7*a,1),n()>.12+a&&s(c,.071,35.1,41.6,-12,h,3,.24,-1.89,1+n()*3.1)}a<.51&&s(o,.074,29.5,35,-24,1.72-6*a,3,.19,-7.44,1.27),s(o,.136,41,87,-65,-11-11*a,1),s(o,.081,42,117,-49,-9.2-8*a,3);for(let l=0;l<7;l++){const c=48+l*8.2;s(o,.198,c,c+4.3,-35,-8-l*.94-a*12,0,.08)}}e.patch(t?164:238,t?18:29,5,(r,o)=>{const a=Mt*r,l=ls(a),c=22-7*l+144*o**1.54,h=c*Math.cos(a),u=c*Math.sin(a),d=1.94*Math.sin(h*.28+Math.cos(u*.43))+1.4*Math.sin(u*.37+h*.17)+.69*Math.sin(u*1.41+.94*h)+.43*Math.cos(.89*u-1.9*h),f=1-zt(18,32,c+l*6),p=-12.6+d+l*(9+3.6*Math.cos(c*.17))-f*39-zt(52,156,c)*12;return[h,p,u]});for(let r=0;r<130;r++){const o=r*2.39996,a=45+n()**1.7*119;s(o,(.77+n()*4.9)/a,a,a+n()*7+1.7,-76,-2.1-27*n()**1.5,3,.04+n()*.37,n()*5-2,4*n()-2)}for(let r=0;r<(t?172:301);r++){const o=n()*Mt,a=ls(o),l=27+n()**1.5*29-a*5,c=.34+n()**2.1*(1.4+a*2.4),h=-10+5*a+n()*2;s(o,c*1.57/l,l,l+c*1.41,h-5,h+c,4,.35,n()-.6,2.3*c*(n()-.5))}for(const r of[-2.7,-.75,-.58,1.61])s(r,.106,21+n()*4,42,-12,-1.9-n()*3,3,.2,-1,6.3);return new Jt(e.geometry(),new me({side:2,uniforms:{uHull:i.uHull,uFoam:i.uFoam,uSteel:i.uSteel,uTime:i.uTime},vertexShader:No+U0,fragmentShader:I0}))}class eo{constructor(t,e,n){this.scene=new wc,this.subject=t,this.scene.add(t),this.scale=e,this.target=new an(1,1,{type:n?1016:1009,generateMipmaps:!0,minFilter:1008})}get texture(){return this.target.texture}draw(t,e,n,s){const{subject:r,target:o,scale:a}=this;r.position.copy(n.center),r.rotation.y=n.angle;const{x:l,y:c}=s.uSize.value;o.setSize(Math.max(1,Math.round(l*a)),Math.max(1,Math.round(c*a))),t.setRenderTarget(o),t.render(this.scene,e)}}class z0{constructor(t,e,n){this.world=t,this.scale=n?.61:.79;const s=P0(t);s.scale.setScalar(2.14);const r=N0(t,n);r.scale.set(2.37,1.63,2.37),r.rotation.x=.091,r.rotation.z=-.048,this.whale=new eo(s,this.scale*.62,e),this.jellyfish=new eo(F0(t,n),this.scale,e),this.abyss=new eo(r,this.scale,e),t.uWhale.value=this.whale.texture,t.uJellies.value=this.jellyfish.texture,t.uRuins.value=this.abyss.texture}render(t,e,n,s){const{world:r}=this,{whale:o,jellyfish:a,abyss:l}=n,c=r.uEncounter.value;if(c.set(o.visibility,a.visibility,l.visibility*s,0),!c.x&&!c.y&&!c.z)return;c.w=Math.log2(r.uSize.value.y*this.scale/640);const h=t.getClearAlpha();t.setClearAlpha(0),c.x&&this.whale.draw(t,e,o,r),c.y&&this.jellyfish.draw(t,e,a,r),c.z&&this.abyss.draw(t,e,l,r),t.setClearAlpha(h)}}const B0=""+new URL("sky-5GUYaQM_.webp",import.meta.url).href,O0=""+new URL("sky-small-fiFb-14G.webp",import.meta.url).href,k0=""+new URL("spray-DzeEK0-y.webp",import.meta.url).href,G0=""+new URL("spray-small-vMULapmV.webp",import.meta.url).href,V0=""+new URL("foam-CgU9sVgi.webp",import.meta.url).href,H0=""+new URL("foam-small-BZWB3I5O.webp",import.meta.url).href,W0=""+new URL("metal-Bx3nHwcd.webp",import.meta.url).href,X0=""+new URL("metal-small-B7qN-M-k.webp",import.meta.url).href;async function q0(i,t){const e=new Zl,[n,s,r,o]=await Promise.all((i?[O0,G0,H0,X0]:[B0,k0,V0,W0]).map(async a=>{const l=await e.loadAsync(a);return t(),l}));n.wrapS=n.wrapT=1001;for(const a of[r,o])a.wrapS=a.wrapT=1e3,a.anisotropy=i?2:4;return{sky:n,spray:s,foam:r,steel:o}}function Y0(i){return{uTime:{value:0},uJet:{value:0},uFlash:{value:0},uStorm:{value:0},uSector:{value:0},uVents:{value:Array.from({length:5},()=>new F)},uLight:{value:new F(-.18,.21,-1).normalize()},uBolt:{value:new F},uHull:{value:new F},uStern:{value:new F},uAxis:{value:new fe},uWave:{value:new fe},uRidge:{value:new fe},uWhale:{value:null},uJellies:{value:null},uRuins:{value:null},uEncounter:{value:new fe},uRescue:{value:Array.from({length:6},()=>new fe(0,0,0,0))},uDeckL:{value:new F},uDeckR:{value:new F},uCabin:{value:new F},uSearch:{value:new F},uForward:{value:new F},uSky:{value:i.sky},uSpray:{value:i.spray},uFoam:{value:i.foam},uSteel:{value:i.steel},uSize:{value:new Dt}}}function j0(i,t){i.uHull.value.copy(t.position),i.uAxis.value.set(Math.cos(t.heading),Math.sin(t.heading),t.speed,t.impact),t.local(i.uStern.value,0,.93,6.34),t.local(i.uDeckL.value,-1.36,2.62,4.54),t.local(i.uDeckR.value,1.36,2.62,4.54),t.local(i.uCabin.value,0,3.04,-.71),t.local(i.uSearch.value,0,4.501,-2.405),i.uForward.value.set(0,-.227,-1).normalize().applyQuaternion(t.attitude)}const vo=new wo,Bc=new ie;Bc.setAttribute("position",new Zt([-1,-1,0,3,-1,0,-1,3,0],3));function xo(i,t){const e=new Jt(Bc,new me({uniforms:t,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * .5 + .5;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:`varying vec2 vUv;
`+i}));return e.frustumCulled=!1,e}const yn=320,Wn=2.5,Ja=12;class K0{constructor(){this.pixels=new Uint8Array(yn*yn*4),this.texture=new To(this.pixels,yn,yn,1023),this.origin=new Dt,this.invSize=Wn/yn,this.trail=[],this.texture.minFilter=this.texture.magFilter=1006}reset(){this.trail.length=0}stamp(t,e,n,s,r){const o=(t-this.origin.x)*Wn-.5,a=(e-this.origin.y)*Wn-.5,l=n*Wn,c=1/(l*l),h=Math.max(0,Math.ceil(a-l)),u=Math.min(yn-1,Math.floor(a+l)),d=Math.max(0,Math.ceil(o-l)),f=Math.min(yn-1,Math.floor(o+l));for(let p=h;p<=u;p++){const v=(p-a)**2*c;for(let g=d;g<=f;g++){const m=1-v-(g-o)**2*c;if(m>0){const M=(p*yn+g)*4+r,_=m*m*(3-2*m)*s*255;_>this.pixels[M]&&(this.pixels[M]=_)}}}}update(t,e,n){const s=n.uStern.value,r=Math.abs(e.speed),o=zt(.3,7.6,r),{x:a,y:l}=n.uAxis.value,c=this.trail[this.trail.length-1];if(!c)for(let h=144;h>0;h--)this.trail.push({x:s.x-l*h*.65,z:s.z+a*h*.65,t:t-h*.65/Math.max(r,1),cs:a,sn:l,speed:r,power:o});for((!c||t-c.t>=.058||(s.x-c.x)**2+(s.z-c.z)**2>.46)&&this.trail.push({x:s.x,z:s.z,t,cs:a,sn:l,speed:r,power:o});this.trail.length&&this.trail[0].t<t-Ja;)this.trail.shift();this.origin.set((Math.round(s.x*Wn)-yn/2)/Wn,(Math.round(s.z*Wn)-yn/2)/Wn),this.pixels.fill(0);for(const h of this.trail){if(h.power<.02)continue;const u=t-h.t,d=h.x-.31*u,f=h.z+.42*u,p=h.power*Math.exp(-.28*u)*(1-zt(7,Ja,u));this.stamp(d,f,2.55+u*1.08,p,0);for(const v of[-1,1]){const g=v*(2.35+u*Nt(.286*h.speed,1.4,3.7));this.stamp(d+g*h.cs,f+g*h.sn,1.75+.38*u,p*.96,1);const m=v*(1.05+.52*u);this.stamp(d+m*h.cs,f+m*h.sn,1.15+u*.62,p,2)}}this.texture.needsUpdate=!0}}const $0=`uniform sampler2D uSw, uCh, uRi, uWash;\r
uniform vec2 uOrigin;\r
uniform float uInvSize;\r
varying vec3 vWorld;\r
varying vec4 vWater;\r
varying vec2 vSmall;\r
varying float vChop, vLight;\r
uniform vec4 uWave, uRidge;\r
varying vec4 vRogue;\r
\r
// Same asymmetric crest and drawdown as RogueWave.height. Differentiate\r
// along both axes, including the lateral curvature of the breaking lip.\r
float rogue(vec2 point) {\r
  vRogue = vec4(0.);\r
  if (uRidge.y <= 0.) return 0.;\r
  vec2 n = uWave.zw, across = vec2(-n.y,n.x);\r
  vec2 p = point - uWave.xy;\r
  float s = dot(p,across);\r
  float t = uRidge.z;\r
  vec4 a = vec4(.018*s+.4*t, .063*s-t, .025*s-.55*t, .088*s+t);\r
  vec4 f = sin(a), g = cos(a);\r
  float d = dot(p,n) - uRidge.x + 12.*f.x + 3.6*f.y;\r
  float bend = .216*g.x + .2268*g.y;\r
  float ridge = .96 + .092*f.z + .029*f.w;\r
  float width = d<0. ? 78. : 136.;\r
  vec3 pos = vec3(d,d+129.,d-212.);\r
  vec3 inv = 1./vec3(width,59.,87.);\r
  vec3 w = exp(-pos*pos*inv*inv) * uRidge.y;\r
  vec3 terms = w * vec3(ridge,-.122,-.054);\r
  float slope = -2.*dot(terms,pos*inv*inv);\r
  float crossSlope = slope*bend + w.x*(.0023*g.z+.002552*g.w);\r
  vRogue = vec4(-n*slope-across*crossSlope, terms.x, d);\r
  return dot(terms,vec3(1.));\r
}\r
\r
vec3 displace(sampler2D field, vec2 uv, int channel) {\r
  vec3 d = texture2D(field, uv + .5/128.).grb;\r
  #ifdef ENCODED\r
  d = (d - .5) * SCALES[channel];\r
  #endif\r
  return d;\r
}\r
\r
// The swell grid is coarse enough that plain bilinear interpolation creates\r
// visible creases at cell boundaries. Reconstruct a cubic B-spline with four\r
// hardware-filtered taps, keeping the slope continuous across the crown.\r
vec3 swell(vec2 uv) {\r
  vec2 grid = uv*128.;\r
  vec2 t = fract(grid), s=1.-t;\r
  vec2 a = s*s*s/6., d = t*t*t/6.;\r
  vec2 b = (4.-6.*t*t+3.*t*t*t)/6.;\r
  vec2 w = a+b;\r
  vec2 first = (floor(grid)-a/w+.5)/128.;\r
  vec2 last = (floor(grid)+d/(1.-w)+1.5)/128.;\r
  vec3 lo = mix(texture2D(uSw,vec2(last.x,first.y)).grb,texture2D(uSw,first).grb,w.x);\r
  vec3 hi = mix(texture2D(uSw,last).grb,texture2D(uSw,vec2(first.x,last.y)).grb,w.x);\r
  vec3 v = mix(hi,lo,w.y);\r
  #ifdef ENCODED\r
  v = (v-.5)*SCALES.x;\r
  #endif\r
  return v;\r
}\r
void main() {\r
  vec2 right = normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));\r
  vec2 p = cameraPosition.xz + mat2(right, vec2(-right.y,right.x)) * position.xz;\r
  float dist = length(position.xz);\r
  vec3 large = swell(p / SPAN0);\r
  vec2 q = p + large.xz;\r
  vec3 chop = displace(uCh, q / SPAN1, 1) * (1.-smoothstep(68.,270.,dist));\r
  vec2 fine = q + chop.xz;\r
  vec3 rip = displace(uRi, fine / SPAN2, 2) * (1.-smoothstep(5.,33.,dist));\r
  vec3 world = vec3(p.x,0.,p.y) + large + chop + rip;\r
  vec2 local = hullSpace(world.xz);\r
  float speed = smoothstep(0.,9.,abs(uAxis.z));\r
  vec3 wake = wakeField(uWash, (world.xz - uOrigin)*uInvSize);\r
  float ridge = abs(local.x) - (2.0 - smoothstep(2.,6.65,-local.y)*2.);\r
  float bow = exp(-sq((local.y+3.45)*.35) - sq((ridge-.26)*1.57));\r
  float height = bow * .39 * speed + .225*wake.g + (.062 + rip.y*2.6+chop.y*.38)*wake.b;\r
  // Part the water at the running hull and let severe breakers wash over it.\r
  float recess = (1.-smoothstep(-.4,.19,ridge)) * (1.-smoothstep(6.,6.65,abs(local.y)));\r
  world.y += height - recess*.1 + rogue(world.xz);\r
  // Test the path towards the break in the clouds. A low grazing light\r
  // leaves neighbouring troughs in the shadow of the taller swells.\r
  vec2 ray = normalize(uLight.xz);\r
  vec2 bias = vec2(.5/128.);\r
  float h1=texture2D(uSw,(p+ray*4.2)/SPAN0+bias).r;\r
  float h2=texture2D(uSw,(p+ray*10.5)/SPAN0+bias).r;\r
  float h3=texture2D(uSw,(p+ray*21.)/SPAN0+bias).r;\r
  #ifdef ENCODED\r
  h1=(h1-.5)*SCALES.x;\r
  h2=(h2-.5)*SCALES.x;\r
  h3=(h3-.5)*SCALES.x;\r
  #endif\r
  float occluder=max(max(h1-.835,h2-2.11),h3-4.28);\r
  vLight=smoothstep(-1.73,.84,world.y-occluder);\r
  vWorld = world;\r
  vWater = vec4(p,q);\r
  vSmall = fine;\r
  vChop = chop.y;\r
  gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);\r
}\r
`,Z0=`uniform sampler2D uN0, uN1, uN2, uFoam, uWash;
uniform vec2 uOrigin;
uniform float uInvSize;
varying vec3 vWorld;
varying vec4 vWater;
varying vec2 vSmall;
varying float vChop, vLight;
uniform vec4 uWave, uRidge;
varying vec4 vRogue;
uniform sampler2D uWhale, uJellies, uRuins;
uniform vec4 uEncounter;
uniform vec4 uRescue[6];
uniform vec3 uVents[5];
uniform float uJet;

vec3 reflectedSky(vec3 r) {
  float t = max(.0, r.y);
  float h = smoothstep(-.16,.13,r.y);
  float s = lightPath(r,uLight);
  vec2 reflectedUV = vec2(.64+.19*r.x+.13*r.z,.13+t*.84);
  float pattern = textureLod(uSky,reflectedUV,3.5).g;
  float front = pow(s,18.);
  float bolt = pow(lightPath(r,uBolt), 60.);
  vec3 base = vec3(.026,.052,.094) + vec3(.139,.179,.228)*exp(-t*6.);
  base += vec3(.24,.32,.44)*front*exp(-abs(t-.18)*3.4);
  base += vec3(.44,.58,.74)*glint(r,uLight,58.);
  base += whiteFlash * uFlash * (.094 + bolt * .74 + glint(r,uBolt,126.)*2.1);
  if(uSector==1.) base=base*vec3(.64,1.16,1.3)+vec3(.008,.098,.055)*front;
  if(uSector==2.) base=base*vec3(1.56,.66,.48)+vec3(.64,.083,.017)*front;
  if(uSector==3.) base=base*vec3(.73,1.39,1.22)+vec3(1.49,.49,.057)*front*exp(-1.83*t);
  if(uSector==4.) base=base*vec3(.67,.36,1.04)+vec3(.091,.047,.117)*front;
  if(uSector==5.) base=base*vec3(1.21,1.09,1.03)+vec3(.98,.296,.149)*front*exp(-2.41*t);
  // The lower hemisphere reflects the surrounding water and distant foam.
  // Keep its blue bounce in grazing reflections between overlapping swells.
  vec3 bounce = vec3(.0085,.025,.039) + vec3(.024,.031,.041)*front;
  return mix(bounce * (1.+uFlash*.8),base,h) * (.59 + pattern*.91);
}
float lamp(vec3 delta, vec3 n, vec3 eye) {
  float d = dot(delta,delta);
  vec3 light = delta * inversesqrt(.001+d);
  float a = sat(dot(n,normalize(eye + light)));
  return (pow(a,193.)*21. + pow(a,29.)*.38 + .037*sat(dot(n,light))) / (1. + d*.98);
}
void main() {
  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 eye = toEye / dist;
  // At a silhouette, one pixel may straddle two surfaces metres apart.
  // A geometric derivative there can erase an entire wave band in one row
  // of pixels. Limit the sample footprint in metres before selecting mips.
  float px = dist / uSize.y;
  float area = max(length(dFdx(vWater.xy)),length(dFdy(vWater.xy)));
  float mip = log2(128. * clamp(area,.85*px,5.1*px));
  vec4 w0 = textureLod(uN0,vWater.xy/SPAN0 + .5/128.,mip-log2(SPAN0));
  vec4 w1 = textureLod(uN1,vWater.zw/SPAN1 + .5/128.,mip-log2(SPAN1));
  vec4 w2 = textureLod(uN2,vSmall/SPAN2 + .5/128.,mip-log2(SPAN2));
  vec2 n0 = (w0.rg-.5)/.31;
  vec2 n1 = (w1.rg-.5)/.31;
  vec2 n2 = (w2.rg-.5)/.31;
  // Wind and rain run across the steep face as well as over the horizontal
  // water. Give the fine ripples a vertical coordinate to break up streaks.
  vec2 windUV = vSmall + vec2(.413,-.682)*vWorld.y + .24*n1;
  vec2 tiny = textureLod(uN2, windUV.yx*.675 + uTime * vec2(.077,-.032),mip-1.05).gr - .5;
  vec2 rain = textureLod(uN2, (vSmall-.54*n1)*.928 + uTime*vec2(.072,.313),mip-.66).rg - .5;
  vec2 local = hullSpace(vWorld.xz);
  vec2 eddy = n1*.76+n2*.32;
  vec3 wake = wakeField(uWash, (vWorld.xz - uOrigin + eddy)*uInvSize);
  float speed = smoothstep(.3,9.,abs(uAxis.z));
  float rim = abs(local.x) - (2.02 - 2.*smoothstep(2.,6.65,-local.y));
  float along = 1.-smoothstep(5.8,6.9,abs(local.y));
  float side = exp(-sq((rim-.33)*.84))*along;
  float churn = max(max(wake.r,wake.g),side * (.23+.77*speed));
  float shipShadow = (1.-smoothstep(0.,2.3,rim)) * (1.-smoothstep(5.8,8.5,abs(local.y)));
  vec2 slope = n0 + n1*(.78 + .67*w0.b) + n2*(.82+.51*w1.b) + tiny*1.48 + rain*1.04;
  // At a grazing angle the horizontal ripple map is squeezed into thin
  // stripes. Resolve the wind roughness along the height of the wave front.
  vec2 longSlope = n0 + .72*n1 + vRogue.xy;
  float facing = dot(eye,normalize(vec3(longSlope.x,1.,longSlope.y)));
  float grazing = (1.-smoothstep(.037,.314,facing)) * (1.-smoothstep(26.,65.,dist));
  vec2 wind = vec2(.116,-.064)*uTime;
  float level = log2(px*103.);
  vec2 frontFace = textureLod(uN2,vWorld.xy*.68+wind,level).rg-.5;
  vec2 sideFace = textureLod(uN2,vWorld.zy*.73-wind,level).gr-.5;
  vec2 face = mix(sideFace,frontFace,smoothstep(.23,.83,abs(eye.z)));
  slope = mix(slope,n0+n1+face*3.49,.802*grazing);
  slope += churn*(n1*.4 + n2*.75 + tiny*1.32);
  slope += vRogue.xy;
  vec3 normal = normalize(vec3(slope.x,1.,slope.y));
  normal = normalize(normal+eye*(.27*grazing*max(0.,.174-dot(normal,eye))));
  float noV = sat(dot(normal,eye));
  vec3 refl = reflect(-eye, normal);
  float top = smoothstep(-2.8,4.3,vWorld.y);
  float curl = smoothstep(.34,.89,w0.b*.77 + w1.b*.53 + vChop*.3);
  float shadow = sat(.32 + .68*top - dot(n0,uLight.xz)*.49);
  float back = pow(sat(dot(-eye,normalize(uLight+vec3(0.,-.15,0.)))),5.);
  float sun = glint(refl,uLight,305.)*3.8 + glint(refl,uLight,1180.)*7.;
  float strike = glint(refl,uBolt,420.)*14.*uFlash;
  vec3 scatter = vec3(.0021,.009,.017) + vec3(.002,.018,.024)*top;
  scatter += vec3(.001,.071,.068) * (curl*(.39+.61*top)+.22*top) * (.47+1.5*back);
  scatter *= (.42+.69*shadow) * (1.+uFlash*(.72+2.15*curl));
  if (uSector==3.) {
    scatter *= vec3(.88,2.1,1.34);
    scatter += vec3(.001,.099,.098)*(.37+.62*top)*(.71+.31*vLight);
  }else if (uSector==4.) {
    scatter *= vec3(1.93,.31,1.18);
    scatter += vec3(.019,.004,.041)*(.39+.55*top);
  }else if (uSector==5.) {
    scatter *= vec3(.97,1.4,1.);
    scatter += vec3(.006,.046,.028)*(.33+.56*top);
  }
  float fresnel = .023 + .92*fifth(1.-noV);
  vec3 mirror = reflectedSky(refl);
  vec3 solar = uSector==3. ? vec3(1.97,.906,.261) :
    uSector==4. ? vec3(.42,.256,.926) :
    uSector==5. ? vec3(1.94,.785,.636) : whiteFlash;
  vec3 water = mix(scatter,mirror,fresnel) + (solar*sun+whiteFlash*strike)*(.09+fresnel);
  water *= (.49 + .58*shadow)*(.55+.45*vLight)*(1.-.78*shipShadow);

  // The breakup mask advects with the choppy displacement. Fine foam decays
  // faster than the long windrows left behind the large breaking fronts.
  vec2 foamUV = mix(vWater.xy,vWater.zw,.35) + n1*.174 + n2*.043 + vec2(.34,-.79)*uTime;
  vec2 streak = vec2(.87*foamUV.x+.49*foamUV.y, -.49*foamUV.x+.87*foamUV.y);
  float lace = texture2D(uFoam,streak*vec2(.046,.082)).r;
  float detail = texture2D(uFoam,vSmall.yx*.182 + n2*.063 + vec2(-.2,.08)*uTime).r;
  float spume = texture2D(uFoam,foamUV.yx*.043 - n0*.084).r;
  float network = sat(lace*1.02 + detail*.28 + spume*.19);
  float crowded = w0.b*.98+w1.b*.84+w2.b*.37+.077*detail;
  float cap = smoothstep(.914,1.12,crowded);
  float crest = smoothstep(.38,.74,w0.b) * smoothstep(.42,.86,top);
  float froth = crest * smoothstep(.05,.64,lace+.22*detail) * (.35+.65*fresnel);
  float remnant = w0.a*.78 + w1.a*.78 + w2.a*.43;
  float foam = sat((remnant + cap*.43 - .068)*(.021+1.47*network) +
                     cap*(.36+.42*detail+.3*spume) + .072*sat(spume*2.-.35)*network + froth*.76);
  float stream = texture2D(uFoam,vec2(foamUV.x*.124,foamUV.y*.064)+n0*.072).r;
  float wash = sat(churn * (.19 + 1.24*stream + .48*network) + wake.b * (.24 + detail*.91));
  foam = max(foam,wash);
  float wall = smoothstep(5.,58.,vRogue.z) * (1.-smoothstep(8.,93.,vRogue.w));
  if (wall > .0001) {
    vec2 sideAxis = vec2(-uWave.w,uWave.z);
    float s = dot(vWorld.xz-uWave.xy,sideAxis);
    // Falling ropes of foam shear across the wall. Stretch in metres of
    // height so the streaks retain their length on a nearly vertical face.
    vec2 faceUV = vec2(s, vWorld.y + uTime*8.3);
    vec2 warped = faceUV + n0*1.9 + n1*.56 + vec2(1.,4.)*sin(faceUV.y*.12+s*.17);
    float streamers = texture2D(uFoam, warped * vec2(.023,.0074)).r;
    float spray = texture2D(uFoam, warped*vec2(.085,.021)+uTime*vec2(.021,.047)).r;
    float falls = texture2D(uFoam, faceUV*vec2(.007,.0025)+.27).r;
    float lip = 1.-smoothstep(1.,32.,abs(vRogue.w)+7.*n0.x-14.*falls);
    float band = smoothstep(.04,.85,falls+.42*streamers);
    float froth = smoothstep(.21,.9,streamers*.79+spray*.46+falls*.41+lip*.68);
    float crown = smoothstep(61.,123.,vRogue.z);
    vec3 depths = vec3(.001,.008,.017) + vec3(.003,.052,.066)*band;
    depths += vec3(.005,.133,.143)*crown * (.22+band+.26*spray+.37*lip);
    if (uSector==3.) depths *= vec3(1.,2.26,1.48);
    if (uSector==4.) depths += vec3(.069,.011,.193)*band;
    if (uSector==5.) depths *= vec3(1.1,1.55,1.07);
    water = mix(water,water*.20 + depths*(1.+uFlash*.83)*(.59+.58*shadow),wall);
    foam = mix(foam,max(wash,foam*.31+froth*(.19+lip*.57+.34*crown)),wall);
  }
  float diffuse = sat(dot(normal,uLight)*.58+.5);
  float aeration = (.55+.47*detail+.31*lace+.34*w2.b+.15*cap);
  vec3 bubbles = vec3(.386,.521,.69) * (.12+.374*shadow+.34*diffuse) * aeration;
  bubbles *= (.61+.39*vLight);
  bubbles += whiteFlash * uFlash * (.176+diffuse*.48);
  bubbles *= 1.-.46*shipShadow;
  float clear = 0.;
  if (any(greaterThan(uEncounter.xyz,vec3(0.)))) {
    // The live wave normal perturbs transmission, leaving the hull, rain,
    // wake and reflected highlights on this side of the interface.
    vec2 tilt = longSlope + .19*n2 + .075*rain;
    vec2 shift = (mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y)).xy*vec2(uSize.y/uSize.x,1.);
    vec2 screen = gl_FragCoord.xy/uSize;
    vec2 uv = screen+shift*.014;
    float mipBias = uEncounter.w;
    float waterColumn = 1.-smoothstep(3.,22.,abs(vWorld.y));
    float transmission = waterColumn*(1.-.68*fresnel)*smoothstep(.002,.23,eye.y);
    float shafts = .37+.45*vLight+.21*detail+.16*top;
    if (uEncounter.z > 0.) {
      vec2 ray = screen+shift*.0071;
      vec4 deep = textureLod(uRuins,ray,max(0.,mipBias+.87));
      vec4 soft = textureLod(uRuins,ray,max(0.,mipBias+2.75));
      vec4 halo = textureLod(uRuins,ray,max(0.,mipBias+5.05));
      clear = uEncounter.z*waterColumn*(1.-.54*fresnel)*smoothstep(.009,.26,eye.y)*soft.a;
      vec3 ruins = (.84*deep.rgb+.19*soft.rgb+.125*halo.rgb)*(.74+.37*shafts);
      water = mix(water,ruins,.912*clear);
      foam *= 1.-clear*.815*(1.-.83*wash);
    }
    if (uEncounter.x > 0.) {
      vec4 body = textureLod(uWhale,uv,max(0.,mipBias+1.56));
      vec4 soft = textureLod(uWhale,uv,max(0.,mipBias+3.44));
      vec4 halo = textureLod(uWhale,uv,max(0.,mipBias+5.74));
      vec4 wide = textureLod(uWhale,uv,max(0.,mipBias+7.19));
      float through=uEncounter.x*transmission;
      float silhouette = .73*body.a+.27*soft.a;
      vec3 glow = .18*soft.rgb+.43*halo.rgb+.35*wide.rgb;
      water *= 1.-through*(.28+.57*clear)*silhouette;
      water += through*(.045*body.rgb+.071*glow)*shafts*vec3(.85,.83,1.);
      foam *= 1.-.14*through*max(silhouette,halo.a);
    }
    if (uEncounter.y > 0.) {
      vec3 bells = textureLod(uJellies,uv,max(0.,mipBias+.55)).rgb;
      vec3 soft = textureLod(uJellies,uv,max(0.,mipBias+2.43)).rgb;
      vec3 halo = textureLod(uJellies,uv,max(0.,mipBias+4.73)).rgb;
      vec3 wide = textureLod(uJellies,uv,max(0.,mipBias+6.18)).rgb;
      water += uEncounter.y*transmission*(.167*bells+.063*soft+.42*halo+.16*wide)*shafts;
    }
  }
  if(uSector==1.) water*=vec3(.78,1.24,1.3);
  if(uSector==2.) {water*=vec3(1.48,.78,.69);bubbles*=vec3(1.34,.84,.73);}
  if(uSector==3.) bubbles*=vec3(1.24,1.14,.98)+vec3(.37,.097,.006)*back;
  if(uSector==4.) bubbles*=vec3(.49,.34,.71);
  if(uSector==5.) bubbles*=vec3(1.19,1.06,1.03);
  water = mix(water,bubbles,foam*.93);
  if (uSector==4.) {
    // Disturbance lights up the plankton. The strongest pulses follow
    // the stern wake, while broken lines of light trace the wave faces.
    float pulse = .73+.27*sin(foamUV.x*.43+.13*foamUV.y-uTime*1.7);
    float twinkle = smoothstep(.55,.94,lace*.46+detail*.24+stream*.54);
    float bloom = (wash*1.69+crest*.41+foam*.24)*(.21+.79*twinkle)*pulse;
    water += vec3(.008,.732,1.017)*bloom + vec3(.136,.012,.263)*foam*(1.-pulse);
  }
  // Moving bronze highlights from deck floods, wash lights and lit windows.
  if (dist < 106.) {
    // The bright cores follow the displaced sea rather than floating above it.
    if (uJet>.004) {
      vec2 local=hullSpace(vWorld.xz);
      float aft=local.y-5.8;
      float lengthM=10.+abs(uAxis.z)*.54;
      if(aft>0. && aft<lengthM) {
        float life=aft/lengthM;
        float fall=smoothstep(.0,.75,aft)*(1.-smoothstep(.04,1.,life));
        float ripple=(stream-.48)*(.24+life*.42)+.075*sin(aft*1.7-uTime*7.);
        float edge=(abs(local.x)-1.24-.063*aft+ripple)/(.77+.072*aft);
        float core=exp(-edge*edge*1.92);
        float gas=exp(-edge*edge*.47);
        water+=uJet*fall*(core*(.84+.89*detail+.58*foam)*vec3(.074,.78,1.22)
            +gas*(.14+.39*wash)*vec3(.03,.64,1.09));
      }
    }
    float glow = lamp(uDeckL - vWorld,normal,eye) + lamp(uDeckR - vWorld,normal,eye);
    glow += .58 * lamp(uStern - vWorld,normal,eye) + .29 * lamp(uCabin - vWorld,normal,eye);
    float d = length(vWorld - uStern);
    float near = exp(-d*1.17);
    water += incandescent * (glow*(.87-.78*foam) + near*(.07+foam*.62));
    float beam = searchlight(vWorld);
    if (beam>.0005) {
      vec3 ray = normalize(uSearch-vWorld);
      float spot = pow(sat(dot(normal,normalize(eye+ray))),158.);
      water += searchColor * beam * (.047+.39*foam+(.101+foam*.86)*sat(dot(normal,ray))+spot*2.78);
    }
  }
  // Reflections follow the actual surface normals and dissolve in the foam.
  for (int i=0; i<6; i++) {
    vec4 light = uRescue[i];
    if (light.w == 0.) continue;
    vec3 offset = light.xyz-vWorld;
    float r2 = dot(offset,offset);
    if (r2 >= 2500.) continue;
    vec3 tint = i>=4 ? vec3(.023,1.,.56) :
        (light.w>0. ? vec3(1.,.012,.003) : vec3(1.,.45,.016));
    float shine = lamp(offset,normal,eye) * (5.2-3.8*foam);
    float diffuseLight = (.13+.48*foam)/(1.+r2*.074);
    water += tint*abs(light.w)*(shine+diffuseLight)*(1.-smoothstep(1100.,2500.,r2));
  }
  if((uSector==2. || uSector==5.) && dist<465.){
    for(int i=0;i<5;i++){
      vec3 vent=uVents[i];
      vec2 edge=vWorld.xz-vent.xy;
      float d=length(edge);
      if(vent.z<1. || d>vent.z*1.28) continue;
      float f=d/vent.z+.055*(lace-.5)+.02*n0.x;
      float ring=1.-smoothstep(.008,.078,abs(f-1.));
      float steam=textureLod(uFoam,edge*.027+vec2(.13,.08)*uTime,.55).r;
      float pulse=.45+.4*sin(23.*f-uTime*6.+steam*5.);
      float plume=(1.-smoothstep(.0,1.,f))*(.19+steam*1.64+foam*.44+pulse);
      water+=vec3(1.5,.12,.006)*(ring*(1.+pulse)+plume)+vec3(.84,.37,.018)*plume*plume;
    }
  }
  float haze = 1.-.57*wall-.59*clear;
  gl_FragColor = vec4(air(water,-eye,dist*haze),1.);
}\r
`,Qa=`
vec3 wakeField(sampler2D field, vec2 uv) {
  vec2 d = abs(uv - .5);
  return texture2D(field,uv).rgb * (1.-smoothstep(.402,.497,max(d.x,d.y)));
}`;function tc(i,t){const e=new ie,n=[],s=[];for(let r=0;r<=t;r++){const o=r/t,a=29*o+47*o*o+1420*o**9;for(let l=0;l<=i;l++){const c=2*l/i-1,h=c*(1.59+(Math.PI-1.59)*c**6);if(n.push(a*Math.sin(h),0,-a*Math.cos(h)),l<i&&r<t){const u=(i+1)*r+l,d=u+i+1;s.push(u,u+1,d,u+1,d+1,d)}}}return e.setAttribute("position",new Zt(n,3)),e.setIndex(s),e}const J0=`
uniform sampler2D field;
uniform float spacing;
void main() {
  vec2 d = vec2(1.0/128.0,0.);
  vec4 p = texture2D(field, vUv);
  vec3 dx = texture2D(field,vUv+d.xy).grb - texture2D(field,vUv-d.xy).grb;
  vec3 dz = texture2D(field,vUv+d.yx).grb - texture2D(field,vUv-d.yx).grb;
  dx *= .5/spacing;
  dz *= .5/spacing;
  dx.x += 1.;
  dz.z += 1.;
  vec3 norm = cross(dz,dx);
  float jac = norm.y;
  vec2 slope = norm.xz / max(.24, jac);
  gl_FragColor = vec4(clamp(slope * .31 + .5, 0., 1.), clamp(.94-jac*.63,0.,1.),p.a);
}`;function Q0(i,t,e){const n=t?i.data:new Uint8Array(Kt*Kt*4),s=new To(n,Kt,Kt,1023,t?1015:1009);s.minFilter=s.magFilter=1006,s.wrapS=s.wrapT=1e3;const r=new an(Kt,Kt,{type:e?1016:1009,depthBuffer:!1,wrapS:1e3,wrapT:1e3,minFilter:1008,magFilter:1006,generateMipmaps:!0}),o=i.band.span,a=i.band.rms*12,l=xo(J0,{field:{value:s},spacing:{value:o/Kt/(t?1:a)}});function c(h){if(!t)for(let u=0;u<n.length;u++){const d=u%4===3?i.data[u]:i.data[u]/a+.5;n[u]=Math.min(255,Math.max(0,255*d))}s.needsUpdate=!0,h.setRenderTarget(r),h.render(l,vo)}return{upload:c,displacement:s,scale:a,normals:r.texture,span:o}}class tm{constructor(t,e,n,s){this.sea=new e0,this.wash=new K0,this.world=e;const r=t.extensions.has("OES_texture_float_linear");this.bands=this.sea.bands.map(u=>Q0(u,r,n));const[o,a,l]=this.bands,c={...e,uSw:{value:o.displacement},uCh:{value:a.displacement},uRi:{value:l.displacement},uN0:{value:o.normals},uN1:{value:a.normals},uN2:{value:l.normals},uWash:{value:this.wash.texture},uOrigin:{value:this.wash.origin},uInvSize:{value:this.wash.invSize}},h=new me({uniforms:c,defines:{SPAN0:o.span.toFixed(5),SPAN1:a.span.toFixed(5),SPAN2:l.span.toFixed(5),...r?{}:{ENCODED:1,SCALES:`vec3(${o.scale},${a.scale},${l.scale})`}},vertexShader:Fe+Qa+$0,fragmentShader:Fe+Qa+Z0});this.mesh=new Jt(s?tc(238,156):tc(406,256),h),this.mesh.frustumCulled=!1}upload(t,e,n){const s=this.sea.rogue;this.world.uWave.value.set(s.x,s.z,s.nx,s.nz),this.world.uRidge.value.set(s.distance,s.amplitude,s.phase,0),this.wash.update(n,e,this.world);for(const r of this.bands)r.upload(t)}}const em=`uniform sampler2D frame, tight, broad, halo;\r
uniform float uTime, uIris, uWet, uFlash;\r
uniform vec2 uSize;\r
float hash(vec2 p) {\r
  vec3 p3=fract(p.xyx*.1031);\r
  p3+=dot(p3,p3.yzx+33.33);\r
  return fract((p3.x+p3.y)*p3.z);\r
}\r
vec3 grade(vec3 c) {\r
  c = max(vec3(.0),c);\r
  vec3 fitted = (c*(2.51*c+.055))/(c*(2.43*c+.59)+.165);\r
  return pow(clamp(fitted,.0,1.),vec3(.4545));\r
}\r
\r
// Convex drops refract the HDR image before tone mapping. Each bead swells,\r
// slips down the glass and thins out on a separate time scale.\r
vec4 bead(vec2 uv,float scale,float rate,float threshold) {\r
  vec2 grid=uv*scale;\r
  vec2 id=floor(grid);\r
  float seed = hash(id+41.3);\r
  float t=uTime*(.17+.22*seed)*rate+seed*71.;\r
  float age=fract(t);\r
  float choice=hash(id+floor(t)*.153);\r
  float strength=smoothstep(threshold,threshold+.16,choice+uWet*.21);\r
  strength*=smoothstep(.0,.05,age)*(1.-smoothstep(.53,1.,age));\r
  vec2 st=fract(grid)-.5;\r
  st.x+=(seed-.5)*.68+.011*sin(12.*age+seed*10.);\r
  float slip=smoothstep(.26,.98,age)*(.063+.63*seed);\r
  st.y+=slip*(.61+.39*choice)-.32+.476*hash(id+6.9);\r
  strength*=1.-smoothstep(.29,.48,abs(st.y-slip*(.61+.39*choice)+.32-.476*hash(id+6.9)));\r
  float radius=.027+.096*hash(id+floor(t)+9.);\r
  vec2 local=st / vec2(radius,radius*(1.08+slip*.91));\r
  local.x *= 1.+.172*clamp(local.y,-1.,1.);\r
  float r=length(local);\r
  float body=(1.-smoothstep(.32,1.17,r))*strength;\r
  float sparkle=exp(-23.*dot(local+vec2(.21,.56),local+vec2(.21,.56)))*strength;\r
  return vec4(local*body*.034,body,sparkle);\r
}\r
\r
vec3 soft(sampler2D image,vec2 uv,float r) {\r
  vec2 d=r/uSize;\r
  return (texture2D(image,uv).rgb*4.+texture2D(image,uv+d).rgb+texture2D(image,uv-d).rgb+\r
    texture2D(image,uv+d*vec2(-1.,1.)).rgb+texture2D(image,uv+d*vec2(1.,-1.)).rgb)*.125;\r
}\r
\r
float edgeLuma(vec3 c) {\r
  float y = dot(c,vec3(.25,.61,.14));\r
  return sqrt(y/(y+.24));\r
}\r
// MSAA resolves geometry but leaves subpixel specular glints untouched.\r
// Reconstruct across high-contrast diagonals without softening the whole image.\r
vec3 resolveEdges(vec2 uv) {\r
  vec2 d = .72/uSize;\r
  vec3 c = texture2D(frame,uv).rgb;\r
  float m = edgeLuma(c);\r
  float a = edgeLuma(texture2D(frame,uv-d).rgb);\r
  float b = edgeLuma(texture2D(frame,uv+vec2(d.x,-d.y)).rgb);\r
  float e = edgeLuma(texture2D(frame,uv+vec2(-d.x,d.y)).rgb);\r
  float f = edgeLuma(texture2D(frame,uv+d).rgb);\r
  float low=min(m,min(min(a,b),min(e,f)));\r
  float high=max(m,max(max(a,b),max(e,f)));\r
  float width=high-low;\r
  if (width<max(.049,.146*high)) return c;\r
  vec2 edge=vec2((e+f)-(a+b),(a+e)-(b+f));\r
  float norm=max(abs(edge.x),abs(edge.y))+.013;\r
  vec2 offset=edge/(norm*uSize);\r
  vec3 mid=.5*(texture2D(frame,uv+.535*offset).rgb+texture2D(frame,uv-.535*offset).rgb);\r
  vec3 far=.5*mid+.25*(texture2D(frame,uv+1.57*offset).rgb+texture2D(frame,uv-1.57*offset).rgb);\r
  float l=edgeLuma(far);\r
  vec3 filtered=l<low||l>high?mid:far;\r
  return mix(c,filtered,.71*smoothstep(.055,.24,width));\r
}\r
void main() {\r
  vec2 v = vUv*2.-1.;\r
  vec2 lens = vUv*vec2(uSize.x/uSize.y,1.);\r
  vec4 wet = bead(lens+12.,5.9,.91,.785) + bead(lens,15.,1.44,.884)*.61;\r
  wet *= (.23+.77*smoothstep(.1,.77,dot(v,v)));\r
  vec2 uv=vUv-wet.xy*vec2(uSize.y/uSize.x,1.);\r
  vec3 col=resolveEdges(uv);\r
  if(wet.z>.001) {\r
    col = mix(col,soft(frame,uv,3.3),min(.86,wet.z*1.6));\r
    col = col*(1.-.14*wet.z)+vec3(.078,.105,.133)*wet.w*(1.+2.1*uFlash);\r
  }\r
  col += soft(tight,uv,3.7)*.113 + soft(broad,uv,12.)*.201 + soft(halo,uv,28.)*.27;\r
  col *= uIris*(1.-.186*dot(v,v));\r
  vec3 c = grade(col);\r
  c += (hash(gl_FragCoord.xy+fract(uTime)*173.)-.5) * .018;\r
  gl_FragColor=vec4(c,1.);\r
}\r
`,nm=`
uniform sampler2D source;
uniform vec2 size;
uniform float cut;
void main() {
  vec2 d = .84/size;
  vec3 c = texture2D(source,vUv+d).rgb + texture2D(source,vUv-d).rgb +
           texture2D(source,vUv+vec2(d.x,-d.y)).rgb + texture2D(source,vUv+vec2(-d.x,d.y)).rgb;
  c = min(c*.25,vec3(12.));
  float power = max(max(c.r,c.g),c.b);
  c *= mix(1.,smoothstep(.32,1.48,power),cut);
  gl_FragColor = vec4(c,1.);
}`;class im{constructor(t,e,n,s=!1){this.wet={value:0},this.iris={value:1},this.shadow=0,this.renderer=t,this.world=e;const r=n?1016:1009;this.frame=new an(1,1,{type:r,depthBuffer:!0,samples:s?0:2}),this.pyramid=Array.from({length:5},()=>new an(1,1,{type:r,depthBuffer:!1})),this.bloom=xo(nm,{source:{value:null},size:{value:new Dt},cut:{value:0}}),this.final=xo(em,{...e,frame:{value:this.frame.texture},tight:{value:this.pyramid[1].texture},broad:{value:this.pyramid[3].texture},halo:{value:this.pyramid[4].texture},uIris:this.iris,uWet:this.wet})}samples(t){this.frame.samples!==t&&(this.frame.dispose(),this.frame.samples=t)}resize(t,e){this.world.uSize.value.set(t,e),this.renderer.setSize(t,e,!1),this.frame.setSize(t,e);for(const n of this.pyramid)t=Math.max(1,Math.round(t*.5)),e=Math.max(1,Math.round(e*.5)),n.setSize(t,e)}render(t,e,n){const{renderer:s,world:r}=this,o=r.uFlash.value;this.shadow=Math.max(o,this.shadow*Math.exp(-n*2.32)),this.iris.value=1/(1+.265*this.shadow),this.wet.value=Math.max(r.uAxis.value.w,this.wet.value*Math.exp(-n*.65)),s.setRenderTarget(this.frame),s.render(t,e);const a=this.bloom.material.uniforms;let l=this.frame;for(const c of this.pyramid)a.size.value.set(l.width,l.height),a.cut.value=l===this.frame?1:0,a.source.value=l.texture,s.setRenderTarget(c),s.render(this.bloom,vo),l=c;s.setRenderTarget(null),s.render(this.final,vo)}}const _o=14,ds=55,ec=Math.log(ds/_o);class sm{constructor(){this.camera=new Qe(44,1,.11,1900),this.target=new F,this.yaw=0,this.tilt=.225,this.range=26,this.panTime=0,this.intro=1,this.travel=0,this.towFocus=0,this.startedRun=!1,this.towCount=0,this.motion=!0,this.currentYaw=this.yaw,this.currentTilt=this.tilt,this.currentRange=this.range,this.lift=0,this.track=0,this.height=0,this.started=!1}resize(t){this.camera.aspect=t,this.camera.fov=Nt(44+(1.45-t)*31,44,78),this.camera.updateProjectionMatrix()}pan(t,e){this.panTime=2.4,this.yaw-=t*.0047,this.tilt=Nt(this.tilt+e*.0038,-.179,1.31)}get zoomRatio(){return Math.log(ds/this.range)/ec}set zoomRatio(t){this.range=Nt(ds*Math.exp(-Nt(t,0,1)*ec),_o,ds)}zoom(t){this.range=Nt(this.range*Math.exp(Nt(t,-1,1)),_o,ds)}reset(){this.yaw=Math.round(this.yaw/(2*Math.PI))*2*Math.PI,this.tilt=.225,this.range=26,this.panTime=0}restart(){this.reset(),this.started=!1,this.startedRun=!1,this.towCount=this.towFocus=this.travel=this.yaw=this.track=0,this.intro=1,this.currentYaw=0,this.currentTilt=this.tilt,this.currentRange=this.range}update(t,e,n){const{camera:s,target:r}=this;this.startedRun&&(this.intro=Re(this.intro,0,2.7,n)),this.panTime-=n,this.startedRun&&this.panTime<=0&&(this.yaw=Re(this.yaw,Math.round(this.yaw/(2*Math.PI))*2*Math.PI,3,n),this.tilt=Re(this.tilt,.225,3,n)),this.currentYaw=Re(this.currentYaw,this.yaw,19,n),this.currentTilt=Re(this.currentTilt,this.tilt,18,n),this.towFocus=Re(this.towFocus,Math.min(3.4,this.towCount),2.6,n);const o=this.towFocus;this.currentRange=Re(this.currentRange,this.range+o*11.5-3.7*this.intro,4,n),this.travel=Re(this.travel,this.motion?Nt((t.speed-17)/16,0,1):0,4,n);const a=Nt(44+(1.45-s.aspect)*31,44,78)+this.travel*5+o*2;Math.abs(s.fov-a)>.01&&(s.fov=a,s.updateProjectionMatrix()),this.track=Re(this.track,t.heading,7,n);const l=this.currentYaw-this.track+this.intro*Math.min(.48,s.aspect*.31),c=this.currentRange*Nt(.52/s.aspect,1,1.5),h=this.currentTilt+.013*o-this.intro*.082,u=c*Math.cos(h),d=t.position.x+u*Math.sin(l),f=t.position.z+u*Math.cos(l),p=e.rogue?.height(t.position.x,t.position.z)??0,v=t.position.y-p;this.started||(this.height=v),this.height=Re(this.height,v,this.motion?5.7:2.35,n);const g=p+3.85-.32*o+.9*this.height+.1*v,m=p+2.75+this.height*.81+c*Math.sin(h),M=e.height(d,f)+1.04;let _=M;for(let A=1;A<=10;A++){const P=A*.085,S=(e.height(d+(t.position.x-d)*P,f+(t.position.z-f)*P)+1.38-P*(g-.85))/(1-P);_=Math.max(_,S)}const x=e.rogue?.height(d,f)??0,T=Nt((x-p)/c,0,1)*Math.min(c*.38,19),E=Math.max(0,_-m)+T;this.lift=this.started?Re(this.lift,E,E>this.lift?24:3.2,n):E,this.started=!0,r.set(t.position.x+this.intro*1.9,g,t.position.z-3+o*3.5),s.position.set(d,Math.max(M,_-.65,m+this.lift),f),s.lookAt(r)}}const no={KeyP:"pause",Escape:"pause",KeyM:"mute",KeyQ:"scan",KeyC:"charts",KeyE:"target",KeyR:"reset",KeyH:"help",KeyL:"lightning"},rm=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowRight","ArrowLeft","Space","ShiftLeft","ShiftRight"];class om{constructor(t,e,n,s,r){this.helm={turn:0,thrust:0},this.stick={turn:0,thrust:0},this.keys=new Set,this.fingers=new Map,this.boostId=-1,this.stickPointer=-1,this.touch=matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).get("controls")==="touch";const o=()=>{t.focus({preventScroll:!0}),r()};document.addEventListener("visibilitychange",()=>{document.hidden&&(this.clear(),n("hide"))}),window.addEventListener("blur",()=>{this.clear(),window.setTimeout(()=>{!document.hasFocus()&&!document.hidden&&n("hide")},200)}),window.addEventListener("keydown",u=>{if(u.altKey||u.ctrlKey||u.metaKey)return;const d=u.code;if(!(!s()&&d!=="Escape"&&d!=="KeyP"&&d!=="KeyM")&&(no[d]||rm.includes(d))&&(u.preventDefault(),!u.repeat)){if(r(),no[d]){n(no[d]);return}this.keys.add(d),n("start")}}),window.addEventListener("keyup",u=>this.keys.delete(u.code)),document.addEventListener("pointerdown",r,{passive:!0}),t.addEventListener("contextmenu",u=>u.preventDefault()),t.addEventListener("pointerdown",u=>{o(),t.setPointerCapture(u.pointerId),this.fingers.set(u.pointerId,{x:u.clientX,y:u.clientY})}),t.addEventListener("pointermove",u=>{const d=this.fingers.get(u.pointerId);if(!d)return;const f=u.clientX,p=u.clientY;if(this.fingers.size===2)for(const[v,g]of this.fingers)v!==u.pointerId&&e.zoom(Math.log(Math.max(1,Math.hypot(g.x-d.x,g.y-d.y))/Math.max(1,Math.hypot(g.x-f,g.y-p))));else e.pan(f-d.x,p-d.y);d.x=f,d.y=p});const a=u=>{this.fingers.delete(u.pointerId)};if(t.onpointerup=t.onpointercancel=t.onlostpointercapture=a,t.ondblclick=()=>n("reset"),t.addEventListener("wheel",u=>{e.zoom(u.deltaY*(u.deltaMode===1?.037:.00125)),u.preventDefault()},{passive:!1}),document.getElementById("scan").onclick=()=>{o(),n("scan")},document.getElementById("charts").onclick=()=>n("charts"),!this.touch)return;document.body.classList.add("touch"),document.getElementById("touch").hidden=!1;const l=document.getElementById("stick"),c=document.getElementById("turbo"),h=u=>{if(this.stickPointer!==u.pointerId)return;const d=l.getBoundingClientRect(),f=d.width*.36,p=u.clientX-d.left-d.width/2,v=u.clientY-d.top-d.height/2,g=Math.max(f,Math.hypot(p,v));l.style.setProperty("--x",p/g*f+"px"),l.style.setProperty("--y",v/g*f+"px"),this.stick.thrust=-v/g,this.stick.turn=p/g,Math.hypot(p,v)>5&&n("start")};l.onpointerdown=u=>{this.stickPointer===-1&&(l.setPointerCapture(u.pointerId),this.stickPointer=u.pointerId,h(u))},l.onpointermove=h,l.onpointerup=l.onpointercancel=l.onlostpointercapture=u=>{u.pointerId===this.stickPointer&&this.clearStick()},c.onpointerdown=u=>{this.boostId===-1&&(c.setPointerCapture(u.pointerId),this.boostId=u.pointerId,n("start"))},c.onpointerup=c.onpointercancel=c.onlostpointercapture=u=>{this.boostId===u.pointerId&&(this.boostId=-1)},document.getElementById("target").onclick=()=>n("target")}clearStick(){this.stickPointer=-1,this.stick.thrust=this.stick.turn=0,document.getElementById("stick").removeAttribute("style")}clear(){this.keys.clear(),this.fingers.clear(),this.boostId=-1,this.clearStick()}get boost(){return this.boostId!==-1||this.keys.has("Space")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}sample(){const t=(e,n)=>+(this.keys.has(e)||this.keys.has(n));return this.helm.turn=Nt(t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+this.stick.turn,-1,1),this.helm.thrust=Nt(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+this.stick.thrust,-1,1),this.boost&&(this.helm.thrust=1),this.helm}}const io={whale:{span:770,jitter:.2,near:96,far:184,depth:20,speed:8.7},jellyfish:{span:540,jitter:.23,near:80,far:139,depth:7,speed:1.52},abyss:{span:1060,jitter:.12,near:259,far:396,depth:182,speed:0}};class so{constructor(t,e){this.center=new F,this.angle=0,this.visibility=0,this.i=NaN,this.j=NaN,this.x=0,this.z=0,this.phase=0,this.kind=t,this.seed=e;const n=Me(e);this.dx=n()*io[t].span,this.dz=n()*io[t].span,this.course=n()*Mt,this.cos=Math.cos(this.course),this.sin=Math.sin(this.course)}sample(t,e){const{span:n,jitter:s,near:r,far:o,depth:a,speed:l}=io[this.kind],c=this.dx+this.cos*l*t,h=this.dz-this.sin*l*t,u=Math.floor((e.x-c)/n),d=Math.floor((e.z-h)/n);if(u!==this.i||d!==this.j){this.i=u,this.j=d;const m=Me(this.seed^Math.imul(u,73856093)^Math.imul(d,19349663)^2654435769);this.x=(u+.5+(m()*2-1)*s)*n,this.z=(d+.5+(m()*2-1)*s)*n,this.phase=m()*Mt}const f=this.phase+t*.089,p=this.kind==="whale",v=p?14*Math.sin(f):0;this.center.set(this.x+c-this.sin*v,-a+(p?2.3*Math.sin(f*1.71):0),this.z+h-this.cos*v),this.angle=p?this.course+Math.atan2(14*.089*Math.cos(f),l):this.course+this.phase;const g=Math.hypot(e.x-this.center.x,e.z-this.center.z);this.visibility=1-zt(r,o,g)}}class am{constructor(t,e,n=!0){this.rumble=0;const s=Me(e);this.active=n,this.wave=t,t.setWeather(s()*4294967296),this.whale=new so("whale",s()*4294967296),this.jellyfish=new so("jellyfish",s()*4294967296),this.abyss=new so("abyss",s()*4294967296)}get enabled(){return this.active}setEnabled(t){this.active=t,!t&&(this.wave.amplitude=this.rumble=0,this.whale.visibility=this.jellyfish.visibility=this.abyss.visibility=0)}update(t,e){this.enabled&&(this.rumble=this.wave.update(t,e.x,e.z),this.whale.sample(t,e),this.jellyfish.sample(t,e),this.abyss.sample(t,e))}}const cm=`uniform sampler2D uSteel, uFoam;
uniform float region;
varying vec3 vWorld, vNormal, rock;
varying float ao;

// Triplanar strata with separate grain and drainage scales. All three
// projections share the same rock space across ledges and vertical faces.
float ore(vec3 p, vec3 w) {
  vec3 fields = vec3(texture2D(uSteel,p.zy).r, texture2D(uSteel,p.xz).r,
                     texture2D(uSteel,p.xy).r);
  return dot(w, fields);
}

void main() {
  vec3 fromEye = vWorld-cameraPosition;
  float dist = length(fromEye);
  vec3 ray = fromEye/dist;
  vec3 n = normalize(vNormal);
  vec3 plane = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  n = normalize(mix(n,plane,region==1. ? .55 : .21));
  vec3 weights = n*n;
  weights *= weights;
  weights /= max(.0001,dot(weights,vec3(1.)));
  vec3 p = rock;
  p.y += dot(p.xz,vec2(-.136,.19));
  float macro = ore(p*vec3(.007,.013,.009),weights);
  float streak = ore(p*vec3(.042,.014,.037)+macro*.16,weights);
  float grit = ore(p*.24,weights);
  vec2 shelfUV = p.xz*vec2(.008,.009)+p.y*vec2(.021,.017);
  float lichen = texture2D(uFoam,shelfUV).r;
  float vein = texture2D(uFoam,shelfUV.yx*3.88+macro*.28).r;
  float strata = p.y*.269+macro*4.1+streak*.88+lichen*.35;
  float band = sin(strata*6.283185);
  float finish = .18+.91*smoothstep(.571,.704,macro+.59*(grit-.64)+.028*band);
  float wet = 1.-smoothstep(1.,9.,rock.y+lichen*4.);
  // Derive a tangent gradient in metres so detail softens with the pixel
  // footprint instead of sparkling on grazing facets.
  float relief = 2.5*macro+1.3*streak+.21*grit+.09*band+.55*lichen+.13*vein;
  vec3 dx = dFdx(vWorld), dy = dFdy(vWorld);
  vec3 tx = cross(dy,n), ty = cross(n,dx);
  float det = max(.000001,dot(dx,tx));
  vec3 slope = (dFdx(relief)*tx+dFdy(relief)*ty)/det;
  keepHelmVisible(vWorld);
  n = normalize(n-clamp(slope,vec3(-.72),vec3(.72)));
  float shelf = smoothstep(.37,.87,n.y+lichen*.43+(macro-.65)*1.54);
  float snow = smoothstep(16.,33.,rock.y+lichen*5.+(macro-.61)*18.);
  vec3 base = mix(vec3(.052,.054,.062),vec3(.182,.182,.174),shelf);
  float mineral = smoothstep(.52,.86,vein*.54+lichen*.26+streak*.32);
  base = mix(base,vec3(.4,.42,.41),mineral*.65);
  // Thin bright deposits along the shelving strata. Pattern follows the
  // same warped rock coordinates as the bump field, never the camera.
  float chalk = smoothstep(.74,.98,band)*smoothstep(.42,.83,vein*.44+lichen*.67);
  base += vec3(.103,.129,.134)*chalk;
  vec3 glow = vec3(0.);
  if (region==1.) {
    base = mix(vec3(.048,.245,.386),vec3(.73,.868,.98),sat(shelf*.7+.26+snow));
    glow = vec3(.001,.046,.067)*(.5+.5*sat(-dot(ray,uLight)))*(1.-shelf);
  } else if (region==2.) {
    base = mix(vec3(.058,.052,.058),vec3(.145,.087,.053),shelf);
    float seam = abs(streak-.619 + band*.034);
    float cracks = (1.-smoothstep(.0,.027,seam))*smoothstep(.636,.718,macro);
    float fire = cracks*(.85+.15*sin(uTime*1.2+rock.y*.6+macro*24.));
    glow = vec3(1.72,.136,.006)*fire*(1.-wet);
  } else if(region==3.) {
    vec3 sand = vec3(.68,.44,.211)*(.79+.27*lichen);
    vec3 palms = mix(vec3(.039,.117,.054),vec3(.174,.28,.043),shelf);
    float leaf = smoothstep(3.1,6.7,rock.y+lichen*2.6+vein*1.9);
    base = mix(mix(base,sand,.37+.52*shelf),palms,leaf);
    glow=vec3(.053,.041,.016)*sat(n.y+.23);
  } else if(region==4.) {
    base *= vec3(.69,.53,1.15);
    float veins = smoothstep(.7,.94,lichen*.54+vein*.57);
    float flicker = .64+.36*sin(dot(rock,vec3(.42,.38,.15))+uTime*1.72);
    glow = vec3(.029,.53,.72)*veins*flicker*wet;
  } else if(region==5.) {
    float moss = smoothstep(.03,.53,n.y+.37*lichen+.17*vein-.08);
    vec3 grass = mix(vec3(.046,.14,.051),vec3(.162,.29,.064),shelf);
    base = mix(base,grass,moss*(1.-wet));
    float ice = smoothstep(101.,179.,rock.y+29.*lichen + 9.*vein);
    base = mix(base,vec3(.81,.89,.99),ice*(.26+.71*shelf));
  }
  float sun = sat(dot(n,uLight));
  float sky = sat(.45+.52*n.y);
  vec3 r = reflect(ray,n);
  vec3 gloss = mix(vec3(.02,.032,.055),vec3(.16,.215,.274),smoothstep(-.12,.73,r.y));
  gloss += glint(r,uLight,22.)*vec3(.49,.62,.82);
  float fresnel = .045+fifth(1.-sat(dot(n,-ray)))*.66;
  base *= (.18+finish)*mix(.69,1.24,smoothstep(.56,.7,streak))*(1.-.42*wet);
  vec3 ledge = base*(vec3(.24,.32,.46)*(.14+.82*sky)+sun*vec3(.62,.72,.94));
  ledge += gloss*fresnel*(.26+wet*.42+.21*finish);
  ledge += glint(r,uLight,42.)*whiteFlash*(.21+.47*wet)*ao;
  ledge += uFlash*whiteFlash*(.13+.57*sat(dot(uBolt,n)))*base;
  ledge += searchColor*searchlight(vWorld)*(.73+base)*1.23;
  if(region==3.) ledge *= vec3(1.83,1.51,1.16);
  if(region==5.) ledge *= vec3(1.54,1.62,1.06);
  float wrack = (1.-smoothstep(0.,4.,rock.y+1.4*band))*smoothstep(.17,.81,lichen+.21*vein);
  ledge += vec3(.081,.144,.166)*wrack;
  ledge = ledge*ao+glow;
  float coastFog = .88-.19*smoothstep(3.,23.,rock.y);
  // A lower layer of wind-blown sea mist at the base, with the same
  // horizon light as the sky and water.
  coastFog += .33*wet+smoothstep(390.,850.,dist)*.31;
  gl_FragColor = vec4(air(ledge,ray,dist*coastFog),1.);
}
`;class lm{constructor(){this.positions=[],this.indices=[],this.exposure=[]}point(t,e,n,s){this.positions.push(t,e,n),this.exposure.push(s)}get count(){return this.exposure.length}join(t,e){for(let n=0;n<e;n++){const s=t+n,r=t+(n+1)%e;this.indices.push(s,s+e,r,r,s+e,r+e)}}shard(t,e,n,s,r,o,a,l=!1){const c=Mt*o(),h=Mt*o(),u=o(),d=l?0:(o()-.5)*(r===5?.16:.35),f=.84+.15*o(),p=a>12?8:a>7?5:3,v=this.count,g=l?.72:r===1?.67:r===2?.32:r===5?.51+o()*.21:o()*.34+.23,m=(o()-.5)*.42;for(let _=0;_<a;_++){const x=u+(_+.32*o())*Mt/a,T=Math.cos(x),E=Math.sin(x),A=.91+.065*Math.cos(x*3+c)+.08*Math.cos(x*5+h)+.14*o(),P=l?1:1+m*E+.068*Math.cos(x*4+c)+.075*(o()-.5);for(let y=0;y<=p;y++){const S=Math.max(y-1,0)/(p-1),C=y===1||y===p?S:S+.39*(o()-.5)/(p-1),L=Math.sin(x*7+c+C*3.2)*Math.sin(C*12+h)*(1-C),I=1-(1-g)*Math.pow(Math.max(0,C),.89),G=n*I*(A+.19*(o()-.5)+.127*L+(y===0?.035:0)),W=y===0?-32:s*(y===1?-.04:C*P),O=3*(v+y*a+_);this.positions[O]=t+G*T+n*d*C,this.positions[O+1]=W,this.positions[O+2]=e+G*E*f+n*.18*d*C,this.exposure[O/3]=.61+.28*C+.11*o()}}for(let _=0;_<p;_++)this.join(v+_*a,a);const M=this.count;this.point(t+n*d,s*(l?1:1.08),e+.18*n*d,1);for(let _=0;_<a;_++)this.indices.push(v+p*a+_,M,v+p*a+(_+1)%a)}finish(){const t=new ie;return t.setAttribute("position",new Zt(this.positions,3)),t.setAttribute("openness",new Zt(this.exposure,1)),t.setIndex(this.indices),t.computeVertexNormals(),t}}function pr({x:i,z:t,r:e},n){const s=Me(699+Math.floor(i*181+t*379+e*1789))();return n===3?3.5+(.069+s*.091)*e:n===4?3.3+(.078+s*.117)*e:n===5&&e>=34?5+(.59+s*.34)*e:(4+(.14+.2*s)*e)*(n===1?.95:n===2?1.12:1)}function hm(i,t,e,n){const s=new lm,r={x:t.x-83,z:t.z-46,r:35};for(const o of[...i,r]){const{x:a,z:l,r:c}=o,h=Me(699+Math.floor(a*181+l*379+c*1789)),u=o===r,d=c>39,f=u?16:pr(o,e);u||h();const p=(d?28:19)-(n?5:0);s.shard(a,l,c,u?16:.39*f,e,h,p,u);const v=d?7:4,g=h()*Mt;u||s.shard(a,l,.71*c,f,e,h,p,e===5&&c>=34);for(let M=0;M<v;M++){const _=g+M*Mt/v+h()*.35,x=(.19+.29*h())*c,T=c*.96-x,E=u?f*(.39+h()*.52):f*(.18+.56*h());s.shard(a+Math.cos(_)*T,l+Math.sin(_)*T,x,E,e,h,n?8:12)}const m=n?6:d?18:10;for(let M=0;M<m;M++){const _=M*Mt/m+.14*h(),x=c*(.06+.18*h()),T=c*1.04-x;s.shard(a+Math.cos(_)*T,l+Math.sin(_)*T,x,x*(.27+.43*h())*(e===3||e===4?.45:1),e,h,6)}}if(e===5){const o=Me(51472);for(const a of[-1,1])for(let l=10;l>=t.z-420;l-=244+o()*202){const c=a*(727+o()*88),h=136+o()*125;s.shard(c,l,203,h,e,o,n?18:29),s.shard(c+a*60,l-133,171,h*.76,e,o,n?15:22)}}return s.finish()}const ro=[6636341,.89,.02],um=[3748408,.81,.12],oo=[5783612,.71,.02],dm=[9464404,.51,.16],nc=[4325364,.18,.1,2.6],ic=[7825800,.91,.01,-2];function fm(i,t,e,n){const{x:s,z:r,r:o}=t,a=pr(t,3),l=(n?2:3)+Math.floor(o*.042),c=e()*Mt;for(let h=0;h<l;h++){const u=c+h*2.4+e()*.66,d=o*(.17+e()*.49),f=s+Math.sin(u)*d,p=r+Math.cos(u)*d,v=10.5+e()*11.6,g=a*(1-.89*d/o),m=(e()-.46)*v*.63,M=(e()-.56)*v*.37,_=g+v,x=A=>[f+m*A+Math.sin(A*Math.PI)*1.18,g+A*v,p+M*A-.63*Math.sin(A*3.14)],T=x(1);i.rod([f,-1,p],x(.27),.68,ro,.48,5),i.rod(x(.27),x(.68),.49,ro,.41,5),i.rod(x(.68),T,.423,ro,.32,5);const E=n?9:13;for(let A=0;A<E;A++){const P=u+A*2.4,y=Math.cos(P),S=Math.sin(P),C=(.37*v+1.4)*(.69+.4*e()),L=A%3*.28-.19,I=e()*1.2,G=[],W=[],O=n?4:6;for(let $=0;$<=O;$++){const k=$/O,nt=Math.sin(Math.PI*k),rt=.038+C*.14*nt*($%2===0?.73:1),_t=T[0]+C*k*y-I*nt*S-.92*k*k,Ct=T[2]+C*k*S+I*nt*y,Wt=_+C*(k*(L+.51)-.83*k*k);G.push([_t-S*rt,Wt-rt*.31,Ct+y*rt]),W.push([_t+S*rt,Wt+rt*.31,Ct-y*rt])}i.panel(G,W,[A%2===1?5339446:2777407,.78,.02,-1])}}}function pm(i,t,e){const{x:n,z:s,r}=t,o=e()*.73-.36,a=Math.cos(o),l=Math.sin(o),c=.19+e()*.18,h=Math.min(1.48,r/44),u=pr(t,4)*.59,d=(p,v,g)=>{const m=p-v*c,M=g+v*.093;return[n+(a*m-l*M)*h,u+(v+p*c)*h,s+(l*m+a*M)*h+r*.29]};for(const p of[-1,1]){const v=[],g=[],m=[];for(let M=0;M<=14;M++){const _=M/7-1,x=_*27,T=p*(.76+6.1*(1-_*_)),E=5+3*_*_+.63*e();v.push(d(x*.87,-11,T*.55)),g.push(d(x,E,T)),m.push(d(x,E+1.1,T*1.03)),i.rod(d(x*.91,-5,T*.71),d(x,E+1.47,T*1.04),.205*h,oo,.14*h,5),Math.abs(_)<.71&&i.rod(d(x,E-2,T*.97),d(x,E-2,T*1.07),.46*h,nc,.46*h,5)}i.panel(v,g,oo),i.panel(g,m,dm)}const f=(p,v,g=.084)=>i.rod(p,v,g*h,um,g*h,4);for(let p=0;p<2;p++){const v=p===0?-8:10,g=p===0?39:28;i.rod(d(v,0,0),d(v,g,0),.71*h,oo,.28*h,6);for(const m of[-1,1])f(d(v,g-4,0),d(v+m*12,6.4,m*5));f(d(v,g,0),d(p===0?-26:26,7,0));for(let m=0;m<2;m++){const M=g-4-m*11,_=6.72+m*2.63;f(d(v-_,M,0),d(v+_,M,0),.245);const x=[],T=[],E=[];for(let A=0;A<=18;A++){const P=A/9-1;x.push(d(v+P*_,M,0)),T.push(d(v+P*_*.9-.6,M-2.9,2.6-P*P)),E.push(d(v+P*_*.89-1.9,M-3.2-5.3*e(),1.4-P*P))}i.panel(x,T,ic),i.panel(T,E,ic)}i.rod(d(v,g,0),d(v,g+1.2,0),.58*h,nc,.24*h,6)}f(d(-8,38,0),d(10,28,0))}function mm(i,t,e){const{x:n,z:s,r}=t,o=pr(t,5),a=Math.sign(n)*(-1.07+e()*.38),l=Math.cos(a),c=Math.sin(a);for(let h=0;h<3;h++){const u=(h===0?.071:.022)*r,d=[],f=[];for(let p=0;p<=18;p++){const v=p/18,g=Math.sin(v*3.7+h*2)*.018*r,m=o-(o+7)*v*v,M=r*(.37+.513*(1-(1-v)**3)+.035*h),_=(h===1?-.13:h===2?.15:0)*r+g,x=T=>{const E=_+T*u*(1+v*.74)*(1+.23*e());return[n+c*M+l*E,m,s+l*M-c*E]};d.push(x(-1)),f.push(x(1))}i.panel(d,f,[11068413,.27,.03,-4])}for(let h=0;h<38;h++){const u=e()*Mt,d=e()*.39*r,f=n+Math.sin(u)*d,p=s+Math.cos(u)*d,v=(.05+e()*.117)*r;i.rod([f,o-.08*r,p],[f,o+v,p],v*.42,[1721660,.91,0],.051,5)}}function gm(i,t){const e=Me(255);for(let n=-133;n>t;n-=420)for(let s=0;s<9;s++){const r=21+e()*15,o=n+e()*56,a=[16181722,e(),o,-5];for(const l of[-1,1]){const c=(h,u,d)=>[h*l,r+u,o+d];i.panel([c(0,0,-.42),c(.85,.3,-.23),c(1.69,.12,.36)],[c(0,0,.25),c(.85,.3,.21),c(1.69,.12,.39)],a)}i.panel([[-.14,r,o-.41],[0,r,o-.67],[.14,r,o-.41]],[[-.265,r,o+.6],[0,r-.11,o+.54],[.265,r,o+.6]],a)}}function vm(i,t,e,n){const s=new We,r=Me(602);let o=0;for(const a of i)a.r<34&&a.x!==-126||(t===3&&fm(s,a,r,n),t===4&&(a.z===-290||a.x===-330||a.x===-126||a.r>57&&a.z<-340&&++o%3===1)&&pm(s,a,r),t===5&&a.r>=34&&mm(s,a,r));return(t===3||t===5)&&gm(s,e),s.finish()}const fs=[9146768,.8,0],Oi=[16753711,.42,.04],nr=[13252133,.45,.04],In=[4610410,.48,.68],ur=[16766610,.26,0,4.2],zo=[3162970,.15,.34],xm=[2293172,.24,.08,8],hs=[763765,.34,.12],Ke=-83,$e=-46,_m=65,Mm=34,ym=37,Sm=7.25;function bm(i,t){const e=(n,s,r,o,a)=>i.rod([Ke,n,$e],[Ke,s,$e],r,a,o,20);e(12,18,9,8,fs),e(18,19,8,7,In),e(19,21,6,5.6,fs);for(let n=0;n<5;n++){const s=21+8*n,r=5.4-.45*n;e(s,s+8,r,r-.45,n%2===0?Ce:nr);for(let o=0;o<4;o++){const a=o*Mt/4,l=(c,h,u,d,f)=>i.box([Ke+Math.sin(a)*h,c,$e+Math.cos(a)*h],[u,d,.42],f,0,[0,a,0]);l(s+3.1,r-.18,1.32,2.58,In),l(s+3.1,r-.14,1.04,2.15,o===n%4||n===2?ur:zo),l(s+3.1,r-.11,1.06,.11,Q),l(s+2,r,1.55,.25,ht)}}e(59.4,61.4,3.2,5.3,In),e(61.4,62,5.45,5.45,nr),e(62,63.2,3.3,3.3,Q),e(63.2,66.8,3.12,3.12,[16764544,.12,.02,3.6]),e(66.8,67.4,3.97,3.97,Q),e(67.4,69.65,3.97,.57,nr),e(69.65,73,.19,.11,ht),e(73,73.66,.29,.21,[16722194,.13,.1,10]);for(let n=0;n<4;n++){const s=(n+.5)*Mt/4,r=(o,a)=>[Ke+Math.sin(s)*o,a,$e+Math.cos(s)*o];i.rod(r(3.3,58),r(5.1,61.3),.18,Q,.24,5)}for(let n=0;n<16;n++){const s=(a,l,c)=>[Ke+Math.sin(a)*c,l,$e+Math.cos(a)*c],r=n*Mt/16,o=(n+1)*Mt/16;i.rod(s(r,63,3.18),s(r,67,3.18),.13,Q,.13,4),!t&&(i.rod(s(r,62,5.1),s(r,63.8,5.1),.085,Q,.085,4),i.rod(s(r,63.8,5.1),s(o,63.8,5.1),.09,Q,.09,4),i.rod(s(r,62.8,5.1),s(o,62.8,5.1),.062,ht,.062,4))}i.box([Ke+13,11,$e+3],[13,9,9],fs),i.box([Ke+13,18,$e+3],[12,6,8],Ce);for(const n of[-1,1])i.box([Ke+13,21.79,$e+3+n*2.2],[13,.63,5.2],nr,0,[n*.41,0,0]);i.box([Ke+13,21.4,$e+3],[12.1,1.9,4.26],In),i.box([Ke+17,23,$e+4],[1.25,4,1.22],fs),i.box([Ke+17,24.85,$e+4],[1.63,.42,1.61],Q);for(let n=0;n<4;n++)i.box([Ke+9+n*2.6,19,$e+7],[1.57,1.56,.16],ur)}function wm(i,t,e){const n=(s,r,o,a=Oi)=>i.rod([s[0]+t,s[1],s[2]+e],[r[0]+t,r[1],r[2]+e],o,a,o,5);n([0,8,0],[0,14,0],3,Q),n([0,14,0],[0,21,0],2.4,Oi),i.box([t+4,21,e],[11,4,6],Oi),i.box([t+6,21,e],[7,4.6,6.2],Q),i.box([t+2,22,e+2],[4,2,2.1],zo);for(const s of[-1,1]){n([1,22,1.9*s],[8,34,1.9*s],.37),n([8,34,1.9*s],[9,23,1.9*s],.33),n([8,34,1.9*s],[-27,39,1.35*s],.106,Q),n([0,22,1.35*s],[-27,39,1.35*s],.39),n([0,19,1.35*s],[-27,36,1.35*s],.38);for(let r=0;r<10;r++){const o=[-r*2.7,19+r*1.7+r%2*3,1.35*s],a=[-(r+1)*2.7,19+(r+1)*1.7+(r+1)%2*3,1.35*s];n(o,a,.185)}}n([-27,36,-1.5],[-27,36,1.5],.48),n([-27,39,-1.5],[-27,39,1.5],.49),n([-27,36,-.7],[-27,18,0],.095,Q),n([-27,36,.7],[-27,18,0],.095,Q),i.box([t-27,18,e],[1.7,2,1.5],Oi),i.box([t-27,39.9,e],[.68,.95,.68],[16724769,.28,.1,9.4])}function Tm(i){const t=new We;bm(t,i),t.box([4,-9,-82],[160,33,40],fs),t.box([4,7.2,-82],[161,1.5,41],In);for(let e=0;e<22;e++){const n=e*7.24-72;t.rod([n,-8,-61.5],[n,6.9,-61.5],.95,re),t.box([n,7.3,-61.34],[3.8,.62,.4],Oi),e%3===1&&(t.rod([n,8,-64],[n,16,-64],.18,Q),t.box([n,16,-64],[1.95,.86,1],ur))}for(let e=0;e<3;e++){const n=-56+34*e,s=e===1?22:17;t.box([n,s-8,-84],[32,16,27],e===1?Ce:In);for(const r of[-1,1])t.box([n+8*r,s+2,-84],[17,1.1,28.5],Q,0,[0,0,-r*.243]);t.box([n,s+1,-84],[18,4,27],Q),t.box([n,s-4,-70.46],[29,3.7,.42],Q);for(let r=0;r<11;r++)t.box([n-12.7+2.54*r,s-4,-70.19],[2.03,2.51,.22],(r+e)%4===0?zo:ur);for(let r=0;r<3;r++)t.box([n-10+r*10,10.6,-70.29],[8.5,5.8,.44],In),e===1&&t.box([n-10+r*10,14,-70.02],[2,.5,.32],Ss)}t.rod([-24,22,-79],[-24,40,-79],.29,ht,.17),t.rod([-26,37,-79],[-22,37,-79],.17,ht),t.sphere([-24,40,-79],[.41,.41,.41],[16720401,.2,.1,10]);for(let e=0;e<3;e++){const n=[],s=[];for(let r=0;r<=14;r++){const o=r/14;n.push([-24-o*8,36-e-o*.73,-79]),s.push([-24-o*8,35-e-o*.73,-79])}t.panel(n,s,[e===1?16511190:15090722,.57,.11,-3])}if(!i)for(let e=0;e<9;e++){const n=-65+e*17.5;for(const s of[-1,1])t.rod([n+s*.78,8,-63],[n+s*.78,8.93,-63],.31,Q),t.rod([n+s*.78,8.86,-63],[n+s*.78,9.13,-63],.43,Oi);t.rod([n,7.76,-61.45],[n,11.1,-61.45],.092,ht,.092,5),e<8&&t.rod([n,11.1,-61.45],[n+17.5,11.1,-61.45],.096,ht,.096,5)}wm(t,54,-76);for(let e=0;e<4;e++){const n=41+e*10.6;if(t.box([n,9.68,-66.5],[10,3.4,3.3],e%2?In:$i),!i)for(let s=0;s<14;s++)t.box([n-4.63+s*.7,9.68,-64.8],[.16,3.25,.14],e%2?In:$i)}return t.finish()}function Em(){const i=new We,t=(e,n,s,r,o=s)=>i.rod([0,e,0],[0,n,0],s,r,o,16);t(-2,.35,1.78,hs,2.12),t(.35,.62,2.18,re),t(.62,1.1,2.11,hs,1.69),t(1.1,1.41,1.7,Ce),t(1.41,4.43,.74,hs,.38),t(4.43,5.42,.4,Ce);for(let e=0;e<4;e++){const n=Math.sin(e*Mt/4),s=Math.cos(e*Mt/4);i.rod([n*1.33,1,s*1.33],[n*.66,5.6,s*.66],.105,hs);const r=Mt*(e+1)/4;i.rod([n*1.24,1.53,s*1.24],[Math.sin(r)*.75,5.21,Math.cos(r)*.75],.062,ht,.062,5),i.rod([n*.73,6.42,s*.73],[n*.73,7.94,s*.73],.071,Q,.071,5)}return t(5.42,5.7,1.26,Q),t(5.7,6.6,.82,hs),t(6.6,7.9,.69,xm),t(7.9,8.36,.87,Q,.24),i.finish()}const Am=`
attribute float openness;
varying vec3 vWorld, vNormal, rock;
varying float ao;
void main() {
  rock = position;
  vWorld = (modelMatrix*vec4(position,1.)).xyz;
  vNormal = normal;
  ao = openness;
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,sc=`
void keepHelmVisible(vec3 at) {
  vec3 axis = uHull+vec3(0.,2.6,0.)-cameraPosition;
  vec3 delta = at-cameraPosition;
  float t = dot(axis,delta)/max(1.,dot(axis,axis));
  if (t >= 1.) return;
  float d = length(delta-axis*t);
  float solid = max(smoothstep(5.,11.,d),smoothstep(.89,1.,t));
  float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
  if (solid<=grain) discard;
}`,Rm=`
uniform float uTime;
attribute vec3 surface, albedo;
varying vec3 vNormal, vWorld, vTint;
varying vec3 finish;
void main() {
  vNormal = mat3(modelMatrix)*normal;
  vWorld = (modelMatrix*vec4(position,1.)).xyz;
  vTint = albedo;
  finish = surface;
  if (surface.z<-.5) {
    if (surface.z< -4.5) {
      float phase = surface.x*6.283;
      float turn = uTime*.109+phase*.14-.86;
      vec2 velocity=normalize(vec2(88.*cos(turn),-41.*sin(turn)));
      vec2 right=vec2(-velocity.y,velocity.x);
      vWorld.xz=vec2(sin(turn)*88.+18.*sin(phase)-34.,surface.y+cos(turn)*41.);
      vWorld.xz += right*position.x - velocity*(position.z-surface.y);
      float beat = sin(uTime*6.17+phase*3.34)*smoothstep(-.65,.52,sin(phase+.87*uTime));
      vWorld.y += sin(turn*5.7+phase)*2.2+pow(abs(position.x),1.3)*(.37*beat-.081)+.22*position.x;
    } else if (surface.z< -3.5) {
      vWorld.x += sin(uTime*1.51+position.y*.56)*.24;
    } else if (surface.z< -2.5) {
      float along = -position.x-24.;
      vWorld.z += (.31*sin(1.63*along-uTime*5.41)+.61*sin(.57*along-uTime*2.33))*along*.126;
      vWorld.y += .061*along*cos(.79*along-uTime*2.84);
    } else if (surface.z< -1.5) {
      vWorld.z += .39*sin(position.x*.57+position.y*.49+uTime*2.18);
    } else {
      float sway = sin(position.z*.56+position.x*.33+uTime*1.75);
      vWorld.xy += vec2(.22,.39)*sway;
    }
  }
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,Cm=`
uniform sampler2D uSteel, uFoam;
uniform vec3 beam;
varying vec3 vNormal, vWorld, vTint;
varying vec3 finish;
void main() {
  vec3 n = normalize(vNormal);
  if(!gl_FrontFacing) n=-n;
  vec3 delta = vWorld-cameraPosition;
  float dist = length(delta);
  vec3 ray = delta/dist;
  vec2 uv = abs(n.x)>abs(n.z) ? vWorld.zy : vWorld.xy;
  if (abs(n.y)>.7) uv = vWorld.xz;
  float silt = texture2D(uSteel,uv*vec2(.114,.037)).r;
  float rust = texture2D(uSteel,uv*.43).r;
  float streaks = texture2D(uSteel,uv*vec2(.49,.083)).r;
  keepHelmVisible(vWorld);
  if(finish.z< -3.5){
    if(finish.z< -4.5){
      gl_FragColor=vec4(air(vec3(.025,.023,.032)+.06*sat(n.y),ray,dist*.56),1.);
      return;
    }
    vec2 p=vec2(dot(vWorld.xz,vec2(.78,.63)),vWorld.y+uTime*21.);
    float ribbon=texture2D(uFoam,p*vec2(.038,.006)).r;
    float foam=texture2D(uFoam,p*vec2(.133,.019)+ribbon*.032).r;
    float splash=1.-smoothstep(2.,9.,vWorld.y+2.*ribbon);
    vec3 water=vec3(.32,.57,.64)*(.32+.57*ribbon+.73*foam+.27*splash);
    gl_FragColor=vec4(air(water,ray,dist*.66),1.);
    return;
  }
  float stain = smoothstep(.598,.672,silt*.54+rust*.15+streaks*.31);
  float runs = smoothstep(.46,.607,streaks+.14*(rust-.64));
  vec3 base = mix(vec3(.093,.045,.023),vTint,(.54+.44*stain)*(.51+.49*runs));
  vec3 bounce = reflect(ray,n);
  float gloss = sat(1.-finish.x);
  float facing = .38+.52*sat(n.y);
  vec3 diff = base*(vec3(.36,.46,.62)*facing+.53*sat(dot(uLight,n)));
  diff += base*uFlash*whiteFlash*(.23+.68*sat(dot(uBolt,n)));
  diff += searchColor*searchlight(vWorld)*base;
  float spec = .047+.35*finish.y+.46*fifth(1.-sat(-dot(n,ray)));
  diff += (whiteFlash*glint(bounce,uLight,31.)+vec3(.092,.15,.21)*sat(bounce.y+.3))*spec*gloss;
  diff *= mix(.46,1.,smoothstep(1.,7.,vWorld.y));
  vec3 light = vTint*max(0.,finish.z);
  if (abs(finish.z-3.6)<.01) {
    float focus = pow(sat(dot(beam,n)),21.);
    light *= (.29+2.19*focus)*(.72+.3*stain);
  } else if (finish.z>9. && finish.z<11.) {
    light *= .16+.84*smoothstep(.39,.82,sin(3.1*uTime));
  } else if (abs(finish.z-8.)<.01) {
    light *= .79+.21*sin(3.31*uTime);
  }
  if (finish.z<-.5 && finish.z> -1.5) {
    diff += vTint*(.19+.52*sat(dot(-ray,uLight)))*(.29+.74*stain);
  } else if(finish.z< -1.5 && finish.z> -2.5) {
    diff += vec3(.056,.026,.083)*(.21+stain);
  }
  if (uSector==3.) diff *= vec3(1.58,1.32,1.03);
  if (uSector==5.) diff *= vec3(1.34,1.11,1.12);
  gl_FragColor = vec4(air(diff,ray,dist*.89)+light*exp(-dist*.0021),1.);
}`,Pm=`
varying vec2 disc;
varying float energy;
uniform float harborLight;
uniform vec3 beam;
void main() {
  vec3 at = modelMatrix[3].xyz;
  vec3 sight = cameraPosition-at;
  float dist = length(sight);
  vec4 p = viewMatrix*vec4(at,1.);
  disc = position.xy;
  float focus = pow(sat(dot(beam,sight/dist)),96.);
  float span = mix(max(5.1,.023*dist),max(18.,.041*dist)*(1.+.48*focus),harborLight);
  p.xy += span*disc;
  p.z += mix(.85,3.7,harborLight);
  float blink = .73+.27*sin(3.31*uTime);
  energy = mix(blink,(.72+2.*focus),harborLight)*exp(-.00125*dist);
  gl_Position = projectionMatrix*p;
}`,Dm=`
varying vec2 disc;
varying float energy;
uniform float harborLight;
void main() {
  float r = dot(disc,disc);
  float core = exp(-r*183.)*1.44+exp(-r*23.)*.29+exp(-r*4.3)*.081;
  vec3 c = mix(vec3(.028,1.,.49),vec3(1.,.628,.282),harborLight);
  gl_FragColor = vec4(c*energy*core,1.);
}`,Lm=`
uniform vec3 beam;
varying vec2 plume;
varying float range;
void main() {
  vec3 origin = modelMatrix[3].xyz;
  vec3 side = normalize(cross(beam,cameraPosition-origin)+vec3(.0001));
  float s = uv.x;
  vec3 at = origin+(3.7+366.*s)*beam + side*position.y*(2.25+28.*s);
  plume = vec2(s,position.y);
  range = length(cameraPosition-at);
  gl_Position = projectionMatrix*viewMatrix*vec4(at,1.);
}`,Fm=`
varying vec2 plume;
varying float range;
void main() {
  float width = exp(-plume.y*plume.y*4.53);
  float fade = (1.-smoothstep(.04,1.,plume.x))*exp(-plume.x*2.-range*.00153);
  gl_FragColor = vec4(vec3(.42,.322,.19)*width*fade,1.);
}`;class Um{constructor(t,e,n){this.guide=new F,this.beam=new F,this.zone={value:-1},this.lastPort={x:NaN,z:NaN},this.world=e,this.compact=n;const s=new me({uniforms:{...e,region:this.zone},vertexShader:Am,fragmentShader:Fe+sc+cm,side:2});this.land=new Jt(new ie,s);const r=new me({uniforms:{...e,beam:{value:this.beam}},vertexShader:Rm,fragmentShader:Fe+sc+Cm,side:2});this.landmarks=new Jt(new ie,r),this.harbor=new Jt(Tm(n),r);const o=Em();this.gates=[new Jt(o,r),new Jt(o,r)];const a=new Ts(2,2),l=(c,h=!1)=>{const u=new me({uniforms:{...e,harborLight:{value:c},beam:{value:this.beam}},vertexShader:Fe+(h?Lm:Pm),fragmentShader:h?Fm:Dm,blending:2,transparent:!0,depthWrite:!1,side:2});u.forceSinglePass=!0;const d=new Jt(a,u);return d.frustumCulled=!1,d.renderOrder=2,d};this.light=l(1),this.shaft=l(1,!0),this.signals=[l(0),l(0)],t.add(this.land,this.landmarks,this.harbor,this.light,this.shaft,...this.gates,...this.signals)}update(t,e,n,s,r,o){if(r!==this.lastRocks||s!==this.zone.value||o.x!==this.lastPort.x||o.z!==this.lastPort.z){this.land.geometry.dispose(),this.land.geometry=hm(r,o,s,this.compact),this.landmarks.geometry.dispose(),this.landmarks.visible=s>=3,this.landmarks.geometry=s>=3?vm(r,s,o.z,this.compact):new ie;const l=this.world.uLight.value;s===3?l.set(-.205,.096,-1):s===4?l.set(-.22,.196,-1):s===5?l.set(-.137,.099,-1):l.set(-.18,.21,-1),l.normalize(),this.lastRocks=r,this.lastPort={x:o.x,z:o.z},this.zone.value=s,this.harbor.position.set(o.x,0,o.z),this.light.position.set(o.x+Ke,_m,o.z+$e),this.shaft.position.copy(this.light.position)}const a=n.position;this.beam.set(Math.sin(t*.73-.62),-.067,Math.cos(t*.73-.62)).normalize();for(let l=0;l<2;l++){const c=o.x+(2*l-1)*Mm,h=o.z+ym,u=this.gates[l],d=e.height(c,h);u.position.set(c,d,h);const f=e.height(c+2,h)-e.height(c-2,h),p=e.height(c,h+2)-e.height(c,h-2);u.rotation.set(-.65*Math.atan(p*.25),0,.65*Math.atan(f*.25)),this.guide.set(0,Sm,0).applyQuaternion(u.quaternion).add(u.position),this.signals[l].position.copy(this.guide);const v=this.guide.distanceToSquared(a)<36e3?.79+.21*Math.sin(t*3.31):0;this.world.uRescue.value[4+l].set(this.guide.x,this.guide.y,this.guide.z,v)}}}const Im=`attribute vec3 albedo, surface;
attribute vec4 rig;
uniform float mode;
varying vec3 vTint, vFinish, vWorld, vLocal, vNormal, vBeacon;
mat2 spin(float angle){
  float c=cos(angle),s=sin(angle);
  return mat2(c,s,-s,c);
}
void main() {
  vec3 pos = position;
  vec3 axis=normal;
  if (surface.z == -1.) {
    float along = abs(position.x + 1.38);
    float fl = sin(uTime*11. - along*10. + position.y*2.7);
    pos.z += (fl*.134+.17)*along;
    pos.y += fl*.08*along;
    axis.x+=fl*along*.58;
  }
  if (rig.z!=0.) {
    float front=sign(rig.z);
    float phase=rig.z*2.52;
    pos.xz=(pos.xz-rig.xy)*front;
    axis.xz*=front;
    if(rig.w==1.) {
      vec3 toBoat=uHull-modelMatrix[3].xyz;
      float target=dot(normalize(toBoat+vec3(.0001)),modelMatrix[0].xyz)*front;
      mat2 look=spin(.52*target+.16*sin(phase+uTime*1.88));
      pos.xz=look*pos.xz;
      axis.xz=look*axis.xz;
    }
    if(rig.w>=2.) {
      // Rigid shoulder and elbow transforms preserve sleeve length through
      // an entire wave. Once secured, the survivor lowers their hand.
      float ready=1.-mode;
      float beat=uTime*6.8+phase;
      float wave=sin(beat)*(.77+.23*cos(beat*.33));
      if(rig.w==3.) {
        vec3 pivot=vec3(-.394,1.041,.12);
        pos-=pivot;
        mat2 gesture=spin(mix(.69*wave,-.675,ready));
        pos.xy=gesture*pos.xy;
        axis.xy=gesture*axis.xy;
        mat2 bend=spin(-1.10*ready+.12*sin(beat*.76));
        pos.yz=bend*pos.yz;
        axis.yz=bend*axis.yz;
        pos+=pivot;
      }
      vec3 shoulder=vec3(-.201,.801,0.);
      pos-=shoulder;
      mat2 lift=spin(1.98*ready+.105*sin(beat*.48));
      pos.yz=lift*pos.yz;
      axis.yz=lift*axis.yz;
      mat2 swing=spin(.16*mode*sin(beat-.85));
      pos.xy=swing*pos.xy;
      axis.xy=swing*axis.xy;
      pos+=shoulder;
    }
    mat2 sway=spin(.049*sin(uTime*2.45+phase)-.39*modelMatrix[0].y*front);
    pos.xy=sway*(pos.xy-vec2(0.,.29))+vec2(0.,.29);
    axis.xy=sway*axis.xy;
    pos.xz=pos.xz*front+rig.xy;
    axis.xz*=front;
  }
  vTint=albedo; vFinish=surface;
  vLocal=position;
  vNormal=mat3(modelMatrix)*axis;
  vWorld=(modelMatrix*vec4(pos,1.)).xyz;
  vBeacon=mat3(modelMatrix)*(mode<-.5 ? vec3(0.,1.75,0.) : vec3(-1.38,2.67,.6)) + modelMatrix[3].xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,Nm=`uniform sampler2D uSteel;
uniform float mode;
varying vec3 vTint, vFinish, vWorld, vLocal, vNormal, vBeacon;
void main() {
  vec3 n=normalize(vNormal);
  vec3 toEye=cameraPosition-vWorld;
  vec3 eye=normalize(toEye);
  vec2 uv=vLocal.xz*.515+vLocal.y*vec2(.28,-.74);
  float salt=texture2D(uSteel,uv).r;
  float drops=texture2D(uSteel,uv*2.41).r;
  float seam=texture2D(uSteel,uv*vec2(1.7,.87)).r;
  float wet=smoothstep(.565,.71,drops);
  // Anchor creases and salt deposits in material space. The surface gradient
  // follows passengers and loose cloth without relying on a tangent buffer.
  vec3 dx=dFdx(vWorld),dy=dFdy(vWorld);
  vec3 u=cross(dy,n),v=cross(n,dx);
  float det=dot(dx,u);
  float relief=.026*salt+.021*seam+.009*wet;
  vec3 grad=(u*dFdx(relief)+v*dFdy(relief))/max(.0000001,abs(det));
  n=normalize(n-sign(det)*clamp(grad,vec3(-.143),vec3(.143)));
  vec3 r=reflect(-eye,n);
  float edge=fifth(1.-sat(dot(eye,n)));
  vec3 paint=vTint;
  float retro=0.;
  if (vFinish.z<-1.5) {
    // Field of reflective tape around each air chamber.
    float angle=atan(vLocal.z*.8,vLocal.x)*1.909859;
    float d=abs(fract(angle)-.5);
    float aa=min(.33,fwidth(angle)*.5);
    float tape=1.-smoothstep(.108-aa,.119+aa,d);
    float border=1.-smoothstep(.143-aa,.149+aa,d);
    paint=mix(paint,vec3(.107,.058,.029),border*.68);
    paint=mix(paint,vec3(.78,.82,.73),tape);
    retro=.56*tape;
    float erosion=smoothstep(.675,.735,seam)*smoothstep(.57,.70,salt);
    paint=mix(paint,vec3(.244,.17,.082),.55*erosion);
  } else if (vFinish.z<-.5) {
    // Hemmed pennant and rescue ring. The flag turns teal after pickup.
    vec2 q=(vLocal.xy-vec2(-1.845,2.117));
    float aa=min(.041,.5*fwidth(length(q)));
    float ring=1.-smoothstep(.023-aa,.028+aa,abs(length(q)-.137));
    float stripe=smoothstep(.022,.034,min(abs(q.x),abs(q.y)));
    paint=mix(vec3(.018,.56,.34),paint,mode);
    paint=mix(paint,vec3(.94,.94,.83),ring*stripe);
    paint*=.87+.13*cos(q.x*18.+uTime*11.);
  } else if(mode<-.5){
    // Exposed alloy under chipped paint at the crate edges and latch faces.
    float loss=smoothstep(.684,.743,salt)*smoothstep(.603,.697,drops);
    paint=mix(paint,vec3(.22,.17,.10),.79*loss);
    retro=step(.35,vTint.b)*.34;
  }
  paint*=clamp(.32+salt+(seam-.62)*.71,.42,1.19);
  float gloss=1.-vFinish.x*.7+.16*wet;
  vec3 f0=mix(vec3(.054),paint,vFinish.y);
  vec3 sky=vec3(.025,.037,.052) + vec3(.18,.24,.31)*smoothstep(-.27,.62,r.y);
  sky+=vec3(.10,.18,.26)*exp(-14.*sq(r.y-.074));
  sky+=glint(r,uLight,12.)*vec3(.32,.53,.76);
  vec3 col=paint*(vec3(.34,.39,.45)*(.69+.31*n.y) + .42*sat(dot(n,uLight)));
  col+=mix(f0,vec3(.78),edge)*sky*gloss;
  col+=whiteFlash*uFlash*(paint*(.67+.66*sat(dot(n,uBolt)))+.25*sky);
  vec3 hue=mode<-.5 ? vec3(1.,.442,.012) : mode>.5 ? vec3(1.,.017,.003) : vec3(.036,1.,.62);
  float intensity=mode<-.5 ? (.37+1.53*pow(sat(cos(uTime*5.4)),7.)) :
    mode>.5 ? 1.4+.12*sin(uTime*23.)+.11*sin(uTime*34.3) : .21;
  vec3 delta=vBeacon-vWorld;
  vec3 l=normalize(delta);
  float shiny=pow(sat(dot(n,normalize(l+eye))),41.);
  col+=hue*intensity*(paint*(.18+1.7*sat(dot(n,l)))+gloss*shiny*3.2)/(1.+.58*dot(delta,delta));
  vec3 aft=uStern-vWorld;
  col+=incandescent*paint*14./(2.+dot(aft,aft));
  col+=searchColor*searchlight(vWorld)*paint*1.7;
  col+=retro*(.33+uFlash*.52+searchlight(vWorld)*2.1)*vec3(.74,.83,.92);
  if(mode>=0.) {
    float inside=1.-smoothstep(.84,1.31,length(vLocal.xz*vec2(1.,.714)));
    col*=1.-inside*.60*(1.-smoothstep(.20,.69,vLocal.y));
  }
  col*=.59+.41*smoothstep(-.14,.47,vLocal.y);
  if (abs(vFinish.z-1.)<.01) col+=(hue*13.+vec3(1.,.73,.28))*intensity;
  if (vFinish.z>0.) col+=vFinish.z*paint;
  gl_FragColor=vec4(air(col,-eye,length(toEye)),1.);
}
`;function Oc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ie;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=rc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const p=rc(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function rc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new be(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const zm=[16735240,.29,.025,-2],jn=[16737287,.31,.026],Mo=[16755722,.29,.16],xn=[15330781,.32,.26,.14],oc=[16725510,.61,.02,-1],kc=[16774853,.29,.04,1],Bm=[-1.38,2.67,.6],Om=[0,1.75,0];function ki(i,t=0,e=0,n=0,s=0){const r=new be(new Float32Array(i.getAttribute("position").count*4),4);if(n!==0)for(let o=0;o<r.count;o++)r.setXYZW(o,t,e,n,s);return i.setAttribute("rig",r),i}const ir=Math.PI*2;function Ln(i,t,e=0){const n=Math.cos(i),s=Math.sin(i);return[(1.445+e)*n*(1+.22*s*s),t+.08*s**6,(1.96+e)*s*(1+.22*n*n)]}function km(i){const t=new We,e=(r,o,a,l=0,c=8)=>t.wire(Array.from({length:20},(h,u)=>Ln(u*ir/20,r,l)),o,a,i?40:20,!0,i?c:6);e(.025,.325,re),e(.366,.365,zm,0,12),e(.255,.049,re,.343,5),t.box([0,.104,0],[2.73,.24,3.66],Ht,i?.12:0),t.rod([-1.38,.58,.6],[-1.38,2.6,.6],.039,Q,.026),t.rod([-1.38,2.4,.6],[-1.38,2.59,.6],.071,ht),t.rod([-1.38,2.59,.6],[-1.38,2.75,.6],.068,kc);const n=[],s=[];for(let r=0;r<=8;r++){const o=-1.38-.117*r;n.push([o,2.37-.012*r,.6]),s.push([o,1.89+.009*r,.6])}if(t.panel(n,s,oc),t.panel(n,s,oc,!0),i){e(.445,.018,jn,.354,5),e(.681,.014,re,-.189,4);for(let r=0;r<12;r++){const o=r*ir/12,a=Ln(o,.598,.275);t.rod([a[0],a[1]-.035,a[2]],[a[0],a[1]+.054,a[2]],.098,re,.058,6),t.wire([a,Ln(o+ir/24,.385,.397),Ln(o+ir/12,.598,.275)],.021,Yn,6,!1,5),t.wire([Ln(o,.291,.374),Ln(o,.61,.281),Ln(o,.73),Ln(o,.603,-.28),Ln(o,.36,-.365)],.011,jn,7,!1,4)}for(const r of[-1,1]){t.ring([0,.625,r*2.265],.127,.035,Q),t.rod([0,.21,1.15*r],[0,.21,1.65*r],.22,jn),t.rod([0,.21,1.33*r],[0,.21,1.4*r],.224,Ht);for(const o of[-.96,.88])t.box([r*1.45,.714,o],[.23,.041,.345],re,.03),t.wire([[r*1.45,.715,o-.11],[r*1.45,.82,o-.09],[r*1.45,.82,o+.09],[r*1.45,.715,o+.11]],.025,Q,7)}for(let r=0;r<12;r++)t.box([0,.232,-1.375+r*.25],[2.16,.02,.021],Q);for(const r of[-1,1])t.wire([[.15,.56,2.23*r],[.46,.48,2.31*r],[.76,.46,2.13*r]],.027,Yn,7),t.wire([[-.15,.56,2.23*r],[-.46,.48,2.31*r],[-.76,.46,2.13*r]],.027,Yn,7),t.rod([r*1.27,.581,-.06],[r*1.27,.635,-.06],.071,Q,.061),t.rod([r*1.27,.635,-.06],[r*1.27,.656,-.06],.042,ht),t.rod([r*.96,.27,1.18],[r*.96,.27,1.375],.069,Mo);t.rod([-1.38,.686,.6],[-1.38,.94,.6],.082,re),t.rod([-1.38,1.09,.6],[-1.38,1.415,.6],.042,xn)}return ki(t.finish())}function Gm(i,t){const e=new We,n=new We,s=new We,r=new We,o=(i%2?1:-1)*.65,a=[.06,.18,-.85,-.76,.96,.97][i],l=i<2||i>=4?1:-1,c=(p,v,g)=>[o+l*p,v,a+l*g],h=[[16692764,1131643,13226957,16763951,2637893,1342603][i],.47,.04],u=[[12155215,16101246,9326385][i%3],.7,.02];if(e.rod(c(0,.3,.06),c(0,.89,0),.208,h,.239),e.rod(c(0,.51,.033),c(0,.887,0),.244,jn,.275),e.rod(c(0,.62,.032),c(0,.675,.026),.266,Ht),t?(n.sphere(c(0,1.067,-.047),[.172,.201,.179],h),n.sphere(c(0,1.063,.051),[.116,.143,.123],u)):(n.rod(c(0,.929,-.032),c(0,1.236,-.032),.159,h,.134,7),n.rod(c(0,1.061,0),c(0,1.061,.159),.124,u,.103,7)),t){e.rod(c(0,.9,.005),c(0,.963,-.02),.245,jn,.181),n.rod(c(0,1.154,-.024),c(0,1.177,-.025),.156,xn,.146),n.sphere(c(0,1.059,.164),[.027,.036,.029],u),n.rod(c(0,1.165,.067),c(0,1.193,.061),.128,h,.107);for(const p of[-1,1])n.sphere(c(.048*p,1.086,.158),[.009,.008,.008],Ht),n.rod(c(.064*p,1.117,.156),c(.031*p,1.112,.169),.007,Ht),e.box(c(.071*p,.628,.284),[.036,.065,.018],Q),e.wire([c(.123*p,.732,-.206),c(.117*p,.864,-.245),c(.093*p,.923,-.184)],.026,xn,4,!1,4);n.rod(c(-.032,1.02,.16),c(.032,1.02,.16),.006,[7685431,.85,0]),e.box(c(0,.733,.28),[.064,.346,.031],Ht),e.box(c(0,.721,-.242),[.14,.055,.016],Ht),e.box(c(0,.721,-.253),[.105,.032,.012],xn)}for(const p of[-1,1]){const v=(i===0||i===3)&&p<0,g=v?s:e,m=v?r:e,M=c(.394*p,v?1.041:.584,.12),_=c((v?.433:.212)*p,v?1.36:.624,v?.14:.38);g.rod(c(.201*p,.801,0),M,.109,h,.09),m.rod(M,_,.091,h,.072);const x=c((v?.439:.184)*p,v?1.447:.61,v?.15:.419);if(m.rod(_,x,.075,Ht,.064,7),!t)continue;if(v){g.sphere(M,[.092,.092,.091],h),m.rod(c(-.402,1.377,.141),c(-.334,1.416,.17),.033,Ht,.027,6);for(let A=0;A<4;A++){const P=(A-1.5)*.029;m.rod(c(-.439+P,1.419,.151),c(-.454+P*1.2,1.502-.012*Math.abs(A-1),.16),.016,Ht,.014,5)}}else g.rod(M,c(.37*p,.521,.137),.09,h,.074);const T=A=>M.map((P,y)=>P+A*(_[y]-P));m.rod(T(.63),T(.81),.088,xn,.081),m.rod(T(.89),T(.995),.08,re,.071);for(const A of[-1,1])e.box(c(.123*p,.801,A*.228),[.083,.146,.032],xn,0,[0,p*A*.46,0]);const E=c(p*.154,.454,.36);e.rod(c(p*.117,.282,0),E,.126,Ht,.109),e.rod(E,c(p*.177,.262,.586),.11,Ht,.079)}const d=(i+1)*l,f=[ki(e.finish(),o,a,d),ki(n.finish(),o,a,d,1)];return(i===0||i===3)&&f.push(ki(s.finish(),o,a,d,2),ki(r.finish(),o,a,d,3)),Oc(f)}function Vm(i){const t=[km(i)];for(let s=0;s<6;s++)t.push(Gm(s,i));const e=Oc(t);let n=t[0].index.count;return e.computeBoundingSphere(),t.slice(1).map(s=>{const r=new ie;r.setIndex(e.index);for(const o of Object.keys(e.attributes))r.setAttribute(o,e.getAttribute(o));return r.boundingSphere=e.boundingSphere,n+=s.index.count,r.setDrawRange(0,n),r})}function Hm(i){const t=new We,e=i?.045:0;t.box([0,.413,0],[2.18,1.38,1.78],Mo,e),t.box([0,.9,0],[2.225,.095,1.835],Ht,e),t.box([0,1.03,0],[2.225,.16,1.835],Mo,e),t.box([0,0,0],[2.43,.46,2.06],re,i?.21:0),t.box([0,.133,0],[2.438,.04,2.068],jn);for(const n of[-1,1])if(t.box([n*.77,.664,0],[.121,.979,1.892],Q,e),t.box([0,.66,n*.565],[2.26,.98,.121],Q,e),t.box([0,.56,n*.896],[.49,.108,.016],xn),t.box([0,.56,n*.896],[.108,.49,.016],xn),!!i){for(const s of[-1,1])t.box([n*.77,.788,s*.966],[.199,.203,.069],ht,e),t.box([n*.77,.796,s*1.001],[.098,.134,.031],Ht),t.box([n*1.045,.641,s*.866],[.18,.83,.168],Q,e),t.box([n*1.045,.978,s*.865],[.195,.083,.186],xn),t.box([n*.527,.67,s*.894],[.11,.385,.044],jn,e);t.box([n*1.084,.623,0],[.068,.294,.693],Q,e),t.box([n*1.145,.691,0],[.062,.065,.53],ht,e),t.box([n*.438,1.125,0],[.236,.037,.912],jn);for(const s of[-1,1])t.rod([n*.77,1.145,s*.565],[n*.77,1.187,s*.565],.057,ht,.042,6),t.box([n*.774,.451,s*.958],[.088,.217,.032],xn),t.box([n*1.131,.577,s*.564],[.034,.368,.083],xn),t.box([n*1.054,.974,s*.88],[.224,.091,.184],ht);for(let s=-2;s<=2;s++)t.box([n*.438,1.147,s*.156],[.232,.02,.072],Ht,0,[0,.411,0])}return t.rod([0,1.106,0],[0,1.601,0],.173,Q,.093),t.rod([0,1.577,0],[0,1.651,0],.178,ht),t.rod([0,1.651,0],[0,1.842,0],.141,kc,.121),t.rod([0,1.841,0],[0,1.863,0],.145,Ht),ki(t.finish())}const Li=3.6,ac=[-4.22,4.51],Wm=`
attribute vec4 particle;
varying vec4 vParticle;
varying vec4 vTint;
void main(){
  vec4 eye=viewMatrix*vec4(position,1.);
  float d=max(.1,-eye.z);
  float scale=.5*uSize.y*projectionMatrix[1][1]/d;
  float opacity=smoothstep(.8,3.1,d)*(1.-smoothstep(440.,820.,d));
  vParticle=particle;
  #ifdef SMOKE
    if(particle.z<0.){
      float lamp=exp(-.38*length(position-uStern));
      vec3 color=vec3(.47,.62,.79)*(.73+uFlash*.45)+searchColor*searchlight(position)*.61+incandescent*lamp;
      vTint=vec4(color,particle.w*opacity*smoothstep(1.5,4.,d));
      gl_PointSize=clamp(-particle.z*scale,1.,176.);
      gl_Position=projectionMatrix*eye;
      return;
    }
    float age=particle.x;
    float size=(.95+age*11.1)*particle.z;
    // Dissolve the plume as it passes the camera to keep the next SOS visible.
    float density=smoothstep(3.,27.,d)*mix(.53,.86,smoothstep(30.,120.,d));
    float a=density*opacity*(1.-smoothstep(.29,1.,age))*(.59+.34*particle.z);
    vec3 lit=mix(vec3(.48,.019,.016),vec3(.144,.022,.027),age);
    lit+=uFlash*vec3(.28,.108,.12);
    lit+=vec3(1.74,.047,.012)*exp(-age*16.);
    lit=mix(lit,mist(normalize(position-cameraPosition)),1.-exp(-d*.0015));
    vTint=vec4(lit,a);
    gl_PointSize=clamp(size*scale,1.,384.);
  #else
    vec3 hue=particle.y<-.5 ? vec3(1.,.417,.009) :
        (particle.y>.5 ? vec3(1.,.021,.004) : vec3(.04,1.,.55));
    vTint=vec4(hue*particle.z,opacity);
    gl_PointSize=clamp(max(scale*particle.x,particle.w),1.,384.);
  #endif
  gl_Position=projectionMatrix*eye;
}`,Xm=`
uniform sampler2D uSpray, uFoam;
varying vec4 vParticle;
varying vec4 vTint;
void main(){
  vec2 p=gl_PointCoord-.5;
  float r2=dot(p,p);
  float soft=1.-smoothstep(.068,.25,r2);
  #ifdef SMOKE
    float a=vParticle.y;
    vec2 uv=mat2(cos(a),sin(a),-sin(a),cos(a))*p;
    float spray=texture2D(uSpray,.5+uv,1.1).r;
    if(vParticle.z<0.){
      float bubbles=texture2D(uFoam,uv*.52+vParticle.x*.27).r;
      float aWater=.055+spray*.87+bubbles*.39;
      if(vParticle.z>-.18)aWater=1.-smoothstep(.016,.19,r2);
      gl_FragColor=vec4(vTint.rgb,vTint.a*soft*aWater);
      return;
    }
    float lace=texture2D(uFoam,uv*.37+vec2(vParticle.w,vParticle.x*.19),1.6).r;
    float smoke=clamp((.38+.84*spray+.57*lace)*(1.-r2*3.),0.,1.);
    gl_FragColor=vec4(vTint.rgb*(.82+lace*.32),smoke*vTint.a*soft);
  #else
    float core=exp(-r2*667.);
    float flare=exp(-r2*46.)*.76+.096*soft+
        .13*exp(-p.y*p.y*2600.-p.x*p.x*18.);
    vec3 color=(core*11.+flare)*vTint.rgb+vec3(1.,.76,.34)*core*core*1.7;
    gl_FragColor=vec4(color,vTint.a*soft);
  #endif
}`;class cc{constructor(t,e,n,s){this.geometry=new ie,this.count=0,this.xyz=new be(new Float32Array(s*3),3).setUsage(35048),this.data=new be(new Float32Array(s*4),4).setUsage(35048),this.geometry.setAttribute("position",this.xyz),this.geometry.setAttribute("particle",this.data),this.points=new Eo(this.geometry,new me({uniforms:e,defines:n?{SMOKE:1}:{},vertexShader:Fe+Wm,fragmentShader:Xm,blending:n?1:2,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=n?3:4,t.add(this.points)}add(t,e,n,s,r,o,a){this.count>=this.xyz.count||(this.xyz.setXYZ(this.count,t,e,n),this.data.setXYZW(this.count,s,r,o,a),this.count++)}flush(){this.points.visible=this.count>0,this.geometry.setDrawRange(0,this.count),this.xyz.needsUpdate=this.data.needsUpdate=!0,this.count=0}}class qm{constructor(t,e,n){this.trails=new Map,this.cursor=0,this.last=-1/0,this.previous=-1/0,this.contact=new F,this.drops=Array.from({length:448},(s,r)=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,birth:-1/0,seed:r*.61803399%1,size:0,opacity:0})),this.dropIndex=0,this.compact=n,this.steps=n?28:44,this.particles=Array.from({length:this.steps*10},(s,r)=>({x:0,y:0,z:0,born:-1/0,seed:.58137*r%1})),this.smoke=new cc(t,e,!0,this.particles.length+this.drops.length+200),this.lights=new cc(t,e,!1,208)}begin(t){if(t<this.last||t-this.last>1){this.trails.clear();for(const e of this.particles)e.born=-1/0;for(const e of this.drops)e.birth=-1/0}this.previous=this.last,this.last=t}wash(t,e,n,s,r,o,a){if(a>92)return;const l=Math.min(1,Math.abs(o)/17),c=this.compact?3:6,h=this.compact?16:23,u=l>.1&&Math.floor(t*h+s*.27)!==Math.floor(this.previous*h+s*.27),d=Math.min(1,(92-a)/48);for(let f=0;f<2;f++){const p=f?1:-1;for(let v=0;v<c;v++){const g=(v+.5)/c,m=46*v+s*7.31+p*5.7,M=(g*2-1)*(r?2.1:1.04),_=r?1.78-.51*Math.pow(Math.abs(M)/2.1,3):1.21,x=this.contact.set(p*(_+.05+g*l*.26),.04,M).applyQuaternion(n.quaternion).add(n.position),T=e.height(x.x,x.z),E=Math.max(.1,Math.min(1,.34+(T-x.y)*1.4)),A=d*(.36*E+l*.66);if(this.smoke.add(x.x,T+.068,x.z,(m+t*.7)%1,t*1.09+m,-(.64+E*.56+l*.88),A*(.92+.22*Math.cos(m+11*t))),v!==0||!u)continue;const P=x.x,y=x.z;for(let S=0;S<(this.compact?2:4);S++){const C=this.drops[this.dropIndex];this.dropIndex=(this.dropIndex+1)%this.drops.length;const L=this.contact.set(p*(.9+2.2*C.seed),0,-o*(.31+.32*C.seed)).applyQuaternion(n.quaternion);C.vx=L.x,C.vy=L.y+(.72+2.65*C.seed)*l+E*.52,C.vz=L.z,C.birth=t,C.x=P,C.y=T+.065,C.z=y,C.size=S===0?1.35+.48*C.seed:.047+.096*C.seed,C.opacity=A*(S===0?.72:.83)}}}}emit(t,e,n,s,r){const{x:o,y:a,z:l}=n,c=s<0?.32+1.4*Math.max(0,Math.cos(t*5.4))**7:s>0?1+.094*Math.sin(t*23)+.063*Math.sin(t*34.3):.19;if(this.lights.add(o,a,l,s>0?6.8:s<0?3.8:1.3,s,c,s>0?18:s<0?11:4),s<=0)return c;if(r<128)for(let u=0;u<16;u++){const d=u*.6180339%1,f=(t*(2+d)+u*.73)%1,p=u*73.1+t*.7;this.lights.add(o+f*(.63*Math.cos(p)-.49),a+f*(1.11+d-1.7*f),l+f*(.5*Math.sin(p)+.39),.115,1,.34*(1-f),1.8)}let h=this.trails.get(e);for((!h||t-h.time>.5||(o-h.x)**2+(l-h.z)**2>64)&&(h={x:o,y:a,z:l,time:t-Li,next:t-Li+.001},this.trails.set(e,h));h.next<=t;){const u=Math.min(1,(h.next-h.time)/Math.max(1e-5,t-h.time)),d=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.particles.length,d.born=h.next,d.x=h.x+(o-h.x)*u,d.y=h.y+(a-h.y)*u,d.z=h.z+(l-h.z)*u,h.next+=Li/this.steps}return h.x=o,h.y=a,h.z=l,h.time=t,c*1.6}end(t){for(const e of this.drops){const n=t-e.birth;if(n<0||n>.39)continue;const s=n*(1-n*.42),r=n/.39,o=e.size>.18?e.size*(.63+1.2*r):e.size;this.smoke.add(e.x+s*e.vx,e.y+n*(e.vy-4.905*n),e.z+s*e.vz,r,e.seed*5+n*1.44,-o,e.opacity*(1-r*r))}for(const[e,n]of this.trails)t-n.time>Li&&this.trails.delete(e);for(let e=0;e<this.particles.length;e++){const n=this.particles[(e+this.cursor)%this.particles.length],s=t-n.born;if(s>=Li||s<0)continue;const r=s/Li,o=n.seed,a=s*(.4+.6*r),l=n.born*3+t*.72+o;this.smoke.add(n.x+ac[0]*a+s*.65*Math.sin(l),n.y+s*(5.73+.84*o-1.4*r)+s*.35*Math.cos(l),n.z+ac[1]*a+s*.41*Math.cos(l),r,l+o*19,.89+o*.42,o)}this.smoke.flush(),this.lights.flush()}}const Gi=6,fn=14;class Ym{constructor(t,e){this.geometry=new ie,this.start=new F,this.end=new F,this.position=new be(new Float32Array(Gi*(fn+1)*6),3).setUsage(35048),this.tangent=new be(new Float32Array(Gi*(fn+1)*6),3).setUsage(35048);const n=[],s=[];for(let r=0;r<Gi;r++)for(let o=0;o<=fn;o++){const a=(r*(fn+1)+o)*2;o<fn&&n.push(a,a+1,a+2,a+1,a+3,a+2),s.push(-1,o/fn,1,o/fn)}this.geometry.setIndex(n),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("axis",this.tangent),this.geometry.setAttribute("uv",new be(new Float32Array(s),2)),this.mesh=new Jt(this.geometry,new me({uniforms:e,side:2,vertexShader:Fe+`
        attribute vec3 axis;
        varying vec2 rope;
        varying vec3 vP;
        void main(){
          vec3 view=cameraPosition-position;
          vec3 dir=normalize(cross(view,axis)+vec3(.001));
          float width=max(.048,length(view)*1.4/(uSize.y*projectionMatrix[1][1]));
          vP=position+dir*uv.x*width;
          rope=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
        }`,fragmentShader:Fe+`
        varying vec2 rope;
        varying vec3 vP;
        void main(){
          float aa=clamp(fwidth(rope.y)*7.,.01,.25);
          float stripe=fract(rope.y*6.+rope.x*.057);
          vec3 hue=mix(vec3(.86,.53,.11),vec3(.034,.026,.019),
            smoothstep(.63-aa,.65+aa,stripe)*(1.-smoothstep(.98-aa,1.,stripe)));
          float braid=rope.y*212.+rope.x*4.;
          float weave=.91+.22*cos(braid)*(1.-smoothstep(.62,2.86,fwidth(braid)));
          vec3 eye=cameraPosition-vP;
          vec3 col=hue*(.73+uFlash*.55+.65*exp(-.42*length(uStern-vP)));
          col+=vec3(.16,.19,.23)*exp(-27.*sq(rope.x-.42));
          gl_FragColor=vec4(air(col*(1.-.7*rope.x*rope.x)*weave,-normalize(eye),length(eye)),1.);
        }`})),this.mesh.frustumCulled=!1,t.add(this.mesh)}begin(t){t.local(this.start,0,.968,6.19)}link(t,e){this.end.set(0,.625,-2.265).applyQuaternion(e.quaternion).add(e.position);const n=this.start,s=this.end,r=s.x-n.x,o=s.y-n.y,a=s.z-n.z,l=Math.max(.07,Math.min(.54,.74-.076*Math.hypot(r,o,a)));for(let c=0;c<=fn;c++){const h=c/fn,u=n.y+o*h-l*4*h*(1-h),d=o-4*l*(1-2*h),f=(t*(fn+1)+c)*2;for(let p=f;p<f+2;p++)this.position.setXYZ(p,n.x+r*h,u,n.z+a*h),this.tangent.setXYZ(p,r,d,a)}this.start.set(0,.625,2.265).applyQuaternion(e.quaternion).add(e.position)}endFrame(t){this.mesh.visible=t>0,this.geometry.setDrawRange(0,Math.min(Gi,t)*fn*6),this.position.needsUpdate=this.tangent.needsUpdate=!0}}function lc(i){return{rafts:Vm(i),crate:Hm(i)}}class jm{constructor(t,e,n){this.near=lc(!0),this.far=lc(!1),this.source=new F,this.range=new Float32Array(4),this.world=e,this.closeDistance=n?52:92;const s=(r,o)=>{const a=new me({uniforms:{...e,mode:{value:r}},vertexShader:Fe+Im,fragmentShader:Fe+Nm});return Array.from({length:o},()=>{const l=new Jt(this.far.rafts[0],a);return l.visible=!1,t.add(l),l})};this.rafts=s(1,8),this.crates=s(-1,8),this.secured=s(0,Gi),this.lines=new Ym(t,e),this.signals=new qm(t,e,n)}float(t,e,n,s){const r=e.kind==="raft",o=s<this.closeDistance?this.near:this.far;t.geometry=r?o.rafts[Math.min(6,Math.max(1,e.people))-1]:o.crate;const{x:a,z:l,heading:c}=e,h=n.height(a,l);let u=h,d=0,f=0;if(s<230){const p=Math.cos(c),v=Math.sin(c),g=r?1.52:.88,m=r?1.29:.93,M=n.height(a+v*g,l-p*g),_=n.height(a-v*g,l+p*g),x=n.height(a-p*m,l-v*m),T=n.height(a+p*m,l+v*m),E=Math.min(1,(230-s)/62);d=E*Math.atan((M-_)/(2*g)),f=E*Math.atan((T-x)*Math.cos(d)/(2*m)),u+=E*.2*(M+_+x+T-4*h)}t.position.set(a,u+.076,l),t.rotation.set(d,-c,f,"YXZ"),t.visible=!0,this.source.set(...r?Bm:Om).applyQuaternion(t.quaternion).add(t.position)}reset(){this.signals.begin(-1/0)}update(t,e,n,s,r){let o=0,a=0,l=0;this.signals.begin(t),this.lines.begin(n);const c=this.world.uRescue.value;this.range.fill(192);for(let h=0;h<4;h++)c[h].w=0;for(const h of s){const u=Math.hypot(h.x-n.position.x,h.z-n.position.z);if(u>820)continue;const d=h.kind==="raft",f=d?this.rafts[o++]:this.crates[a++];if(!f)continue;this.float(f,h,e,u),this.signals.wash(t,e,f,h.id,d,0,u);const p=this.signals.emit(t,h.id,this.source,d?1:-1,u);let v=0;for(let g=1;g<4;g++)this.range[g]>this.range[v]&&(v=g);u<this.range[v]&&(this.range[v]=u,c[v].set(this.source.x,this.source.y,this.source.z,d?p:-p))}for(const h of r){if(l>=Gi)break;const u=this.secured[l],d=Math.hypot(h.x-n.position.x,h.z-n.position.z);this.float(u,h,e,d),this.signals.wash(t,e,u,h.id,!0,n.speed,d),this.signals.emit(t,h.id,this.source,0,d),this.lines.link(l++,u)}for(let h=o;h<this.rafts.length;h++)this.rafts[h].visible=!1;for(let h=a;h<this.crates.length;h++)this.crates[h].visible=!1;for(let h=l;h<this.secured.length;h++)this.secured[h].visible=!1;this.lines.endFrame(l),this.signals.end(t)}}class Km{constructor(t,e,n){this.count=0;const s=new ie;this.xyz=new be(new Float32Array(n*3),3).setUsage(35048),this.data=new be(new Float32Array(n*4),4).setUsage(35048),s.setAttribute("position",this.xyz),s.setAttribute("fx",this.data);const r=new me({uniforms:e,transparent:!0,blending:2,depthWrite:!1,vertexShader:Fe+`
      attribute vec4 fx;
      varying vec4 data;
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float d=max(.1,-p.z);
        float scale=.5*uSize.y*projectionMatrix[1][1]/d;
        float size=fx.x*scale;
        data=fx;
        data.y*=smoothstep(.9,2.6,d)*(1.-smoothstep(360.,800.,d));
        if(fx.z!=2.) data.y*=min(1.,size*.72);
        gl_PointSize=clamp(size,fx.z==2.?12.:1.,196.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D uFoam,uSpray;
      varying vec4 data;
      void main() {
        vec2 p=gl_PointCoord-.5;
        float d=dot(p,p);
        float fade=1.-smoothstep(.06,.25,d);
        vec3 color;
        if(data.z<.5){
          // Plumes of entrained air, illuminated from below the surface.
          float a=data.w;
          vec2 st=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
          float froth=texture2D(uFoam,st*.55+vec2(a*.06,.3)).r;
          float spray=texture2D(uSpray,st+.5).r;
          color=vec3(.026,.84,1.18)*(.16+.43*froth+spray*.48)*exp(-d*7.);
        }else if(data.z<1.5){
          color=vec3(.34,.86,1.)*exp(-d*16.);
        }else if(data.z<2.5){
          vec3 hue=mix(vec3(.03,1.,.44),vec3(.96,.06,.005),data.w);
          float beam=.12*exp(-p.y*p.y*1700.-p.x*p.x*14.);
          color=hue*(.085*fade+beam+.78*exp(-d*53.)+12.*exp(-d*640.));
        }else{
          vec3 hue=mix(vec3(.09,1.,.67),vec3(1.,.52,.074),data.w);
          float star=exp(-d*30.-1600.*min(p.x*p.x,p.y*p.y));
          color=hue*(exp(-d*19.)+2.9*star)+vec3(.88,.89,.69)*exp(-d*240.);
        }
        gl_FragColor=vec4(color,data.y*fade);
      }`});this.points=new Eo(s,r),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points)}add(t,e,n,s,r,o,a){r<.001||this.count>=this.xyz.count||(this.xyz.setXYZ(this.count,t,e,n),this.data.setXYZW(this.count,s,r,o,a),this.count++)}flush(){this.points.visible=this.count>0,this.points.geometry.setDrawRange(0,this.count),this.count>0&&(this.xyz.needsUpdate=this.data.needsUpdate=!0),this.count=0}}function $m(){const i=new We,t=[15999756,.35,.16,.18],e=[15526617,.34,.31,.24],n=[16724752,.21,.04,5],s=(r,o,a,l,c=a)=>{i.rod([0,r,0],[0,o,0],a,l,c,16)};s(-2,.14,1.62,re,2.24),s(.1,1.37,2.23,t,1.91),s(.38,.61,2.27,re),s(.75,.91,2.09,e),s(1.34,1.51,1.94,Q),s(1.46,2.09,1.35,t,1.04);for(let r=0;r<5;r++){const o=1.04-.084*r;s(2.09+1.42*r,3.51+1.42*r,o,r%2?t:e,o-.084),s(2.09+1.42*r,2.14+1.42*r,o+.02,ht)}s(9.16,9.61,.73,t),s(9.51,9.7,1.13,Q),s(9.66,10.13,.63,e),s(10.12,10.91,.41,n,.37),s(10.91,11,.52,Q),i.ring([0,10.36,0],1.04,.052,ht,[Math.PI/2,0,0]),i.ring([0,1.56,0],1.64,.059,ht,[Math.PI/2,0,0]);for(let r=0;r<8;r++){const o=r*Math.PI/4,a=Math.cos(o),l=Math.sin(o);i.rod([1.81*a,1.51,1.81*l],[1.02*a,2.56,1.02*l],.082,Q),i.rod([a,9.7,l],[1.04*a,10.37,1.04*l],.039,ht),i.rod([.58*a,9.76,.58*l],[.48*a,10.9,.48*l],.028,Q)}for(const r of[-1,1])i.rod([.27*r,1.58,1.28],[.27*r,9.65,.82],.043,Q);for(let r=0;r<17;r++){const o=1.28-.028*r,a=1.9+.46*r;i.rod([-.3,a,o],[.3,a,o],.032,ht)}for(let r=0;r<3;r++){const o=7.5+r*4.62,a=[3735470,.21,.07,-1-r];for(const l of[-1,1])i.box([o,7+l*1.31,0],[4.73,.97,.32],a,0,[0,0,-l*.678])}return i.finish()}function hc(i,t){return new me({uniforms:{...i,litGate:{value:t?1:.095}},vertexShader:Fe+`
      attribute vec3 albedo,surface;
      varying vec3 tint,worldPos,normalW,localPos;
      varying float emit;
      void main(){
        tint=albedo; emit=surface.z;
        normalW=mat3(modelMatrix)*normal;
        localPos=position;
        worldPos=(modelMatrix*vec4(position,1.)).xyz;
        if(emit<0.)worldPos.y+=.27*sin(uTime*3.4+emit*.71);
        gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
      }`,fragmentShader:Fe+`
      varying vec3 tint,worldPos,normalW,localPos;
      varying float emit;
      uniform sampler2D uSteel;
      uniform float litGate;
      void main(){
        vec3 toEye=cameraPosition-worldPos;
        vec3 v=normalize(toEye);
        vec3 color;
        if(emit<0.){
          float band=pow(.5+.5*sin(7.3*uTime+emit*1.8),2.);
          color=tint*(.58+band*2.9)*litGate;
        } else {
          vec3 n=normalize(normalW);
          float weather=texture2D(uSteel,vec2(localPos.x+localPos.z,localPos.y)*vec2(.43,.18)).r;
          float rim=fifth(1.-sat(dot(v,n)));
          float sun=sat(dot(n,uLight));
          float beacon=pow(.5+.5*cos(uTime*5.),8.);
          float lamp=emit>2. ? emit*(.37+beacon) : emit;
          color=tint*((weather+.33)*(.27+.38*sun+uFlash*.42)+lamp*litGate);
          color+=vec3(.11,.16,.23)*(rim+glint(reflect(-v,n),uLight,36.));
          color+=searchColor*searchlight(worldPos)*tint*1.64;
        }
        gl_FragColor=vec4(air(color,-v,length(toEye)),1.);
      }`})}class Zm{constructor(t,e){this.markers=[],this.lamp=new F;const n=$m(),s=hc(e,!0),r=hc(e,!1);for(let o=0;o<4;o++){const a=new Jt(n,o<2?s:r);a.scale.x=o%2?-1:1,a.visible=!1,t.add(a),this.markers.push(a)}}hide(){for(const t of this.markers)t.visible=!1}update(t,e,{gates:n,activeGate:s},r){if(this.hide(),!(s<0||s>=n.length))for(let o=0;o<2;o++){const a=s+o,l=n[a];if(!l)break;const c=n[a-1],h=l.x-(c?.x??0),u=l.z-(c?.z??0),d=Math.atan2(h,-u),f=Math.sin(d),p=Math.cos(d),v=(.64+.69*(.5+.5*Math.cos(t*5))**8)*(o?.12:1);for(let g=0;g<2;g++){const m=g?1:-1,M=this.markers[o*2+g],_=l.x+m*32*p,x=l.z+m*32*f,T=e.height(_,x),E=.22*Math.atan((e.height(_+2*p,x+2*f)-e.height(_-2*p,x-2*f))*.25),A=.22*Math.atan((e.height(_+2*f,x-2*p)-e.height(_-2*f,x+2*p))*.25);M.position.set(_,T,x),M.rotation.set(A,-d,E,"YXZ"),M.visible=!0;const P=this.lamp.set(0,10.54,0).applyQuaternion(M.quaternion).add(M.position);r.add(P.x,P.y,P.z,9.1,v,2,1),r.add(_,T+.58,x,6.7,v*.36,2,1)}}}}const Gc=Math.PI*2,bs=i=>Math.min(1,Math.max(0,i));class Jm{constructor(t,e){this.alpha={value:0},this.segments=e?112:208;const n=this.segments;this.direction=new Float32Array((n+1)*2);const s=[],r=[];for(let l=0;l<=n;l++){const c=l*Gc/n;this.direction[l*2]=Math.cos(c),this.direction[l*2+1]=Math.sin(c);for(let h=0;h<3;h++){const u=l*3+h;r.push(l/n,h*.5),l<n&&h<2&&s.push(u,u+1,u+3,u+1,u+4,u+3)}}const o=new ie;this.positions=new be(new Float32Array((n+1)*9),3).setUsage(35048),o.setIndex(s),o.setAttribute("position",this.positions),o.setAttribute("uv",new be(new Float32Array(r),2));const a=new me({uniforms:{pulseAlpha:this.alpha},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,vertexShader:`
        varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 vUv;
        uniform float pulseAlpha;
        void main(){
          float r=vUv.y;
          float width=max(.056,min(.15,fwidth(r)));
          float band=1.-smoothstep(.01,width,abs(r-.86));
          float echo=1.-smoothstep(.0,width*.9,abs(r-.33));
          float tick=smoothstep(.83,.97,cos(603.18579*vUv.x));
          float glow=exp(-abs(r-.86)*5.);
          vec3 col=vec3(.015,.88,1.)*(band*.96+echo*.21+glow*.42+.28*tick*r);
          gl_FragColor=vec4(col,pulseAlpha*(1.-smoothstep(.92,1.,r))*smoothstep(.0,.17,r));
        }`});this.mesh=new Jt(o,a),this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,t.add(this.mesh)}hide(){this.mesh.visible=!1}update(t,e,n){if(this.mesh.visible=n>=0&&n<2.4,!this.mesh.visible)return;const s=n/2.4;this.alpha.value=bs(s*34)*bs((1-s)*6);const r=s*350,o=Math.min(r,5.8+s*13);for(let a=0;a<=this.segments;a++){const l=this.direction[a*2],c=this.direction[a*2+1];for(let h=0;h<3;h++){const u=r+(h*.5-.86)*o,d=e.x+l*u,f=e.z+c*u;this.positions.setXYZ(a*3+h,d,t.height(d,f)+.22+s*.59,f)}}this.positions.needsUpdate=!0}}class Qm{constructor(t){this.samples=Array.from({length:36},()=>({x:0,z:0,cs:0,sn:0,time:-1/0})),this.cursor=0,this.last=-1/0,this.stern=new F,this.compact=t}reset(){for(const t of this.samples)t.time=-1/0;this.last=-1/0}update(t,e,n,s,r){const o=bs(Math.abs(n.speed)/9),a=this.compact?.048:.032;if(s&&t-this.last>=a){const l=this.samples[this.cursor];this.cursor=(this.cursor+1)%this.samples.length;const c=n.local(this.stern,0,0,6.12);l.x=c.x,l.z=c.z,l.cs=Math.cos(n.heading),l.sn=Math.sin(n.heading),l.time=this.last=t}if(!(t-this.last>1.04))for(const l of this.samples){const c=t-l.time;if(c>=1.04||c<0)continue;const h=(1-c/1.04)**2*(.42+.58*o);for(let u=0;u<2;u++){const d=u?1:-1,f=l.time*16.2+u*4.8,p=d*(1.27+c*1.36+.133*Math.sin(f)),v=l.x+p*l.cs-l.sn*c*1.9,g=l.z+p*l.sn+l.cs*c*1.9,m=e.height(v,g),M=2.41+c*2.63;r.add(v,m+.21,g,M,h*.18,0,f),c<.25&&r.add(v,m+.29,g,1+c*3,h*.14,1,0);const _=this.compact?2:5;for(let x=0;x<_;x++){const T=Math.sin(127*f+78.1*x),E=Math.cos(24.5*f+12.32*x),A=d*(.46+.72*E+c*1.23),P=c*(.9+.92*E),y=.1+c*(3.68+2.1*T)-4.91*c*c;y<0||r.add(v+l.cs*A-l.sn*P,m+y,g+l.sn*A+l.cs*P,.062+.128*(1+T),h*.87,1,0)}}}}}class t1{constructor(t,e,n){this.pickupY=0,this.prevAge=99,this.target=new F,this.gates=new Zm(t,e),this.scan=new Jm(t,n),this.jets=new Qm(n),this.glints=new Km(t,e,n?320:640),this.count=n?24:48}reset(){this.gates.hide(),this.scan.hide(),this.jets.reset(),this.glints.flush(),this.prevAge=99}collect(t,e,{pickupPoint:n,pickupAge:s,combo:r}){if(s<this.prevAge&&s<1.03&&(this.pickupY=t.height(n.x,n.z)+1.14),this.prevAge=s,s<0||s>=1.03)return;const o=e.local(this.target,0,2.34,3.98),a=1+Math.min(4,Math.max(0,r-1))*.14;s<.18&&this.glints.add(n.x,this.pickupY,n.z,8.6+s*16,(1-s/.18)*a,3,0);for(let l=0;l<this.count;l++){const c=l*.61803399%1,h=Gc*c,u=Math.cos(h),d=Math.sin(h),f=bs(s*1.41),p=(1-(1-f)**3)*(2.73+1.84*Math.sin(71*l))+.18,v=this.pickupY+s*(4.8+4*c)-7*s*s;if(this.glints.add(n.x+p*u,v,n.z+p*d,(.21+.4*c)*a,(1-f)*a,3,1),l%3!==0)continue;const g=(s-.17*c)/.85;if(!(g<=0||g>=1))for(let m=0;m<4;m++){const M=Math.max(0,g-.018*m),_=M*M*(3-2*M),x=4*M*(1-M);this.glints.add(n.x+(o.x-n.x)*_+x*u*3.7,this.pickupY+(o.y-this.pickupY)*_+x*(2.5+3.1*c),n.z+(o.z-n.z)*_+x*d*3.7,(.73-.136*m)*a,(1-m*.237)*bs((1-g)*5),3,l%2)}}}update(t,e,n,s){this.gates.update(t,e,s,this.glints),this.scan.update(e,s.scanOrigin,s.scanAge),this.collect(e,n,s),this.jets.update(t,e,n,s.boost,this.glints),this.glints.flush()}}const Xn=["Storm Coast","Frozen Strait","Volcanic Abyss","Golden Shoals","Phantom Reach","Crown Fjord"],Kn=[{name:"Kestrel",role:"Response boat",cost:0,engine:1,armor:1,capacity:3,paint:"#ff6833"},{name:"Stingray",role:"Interceptor",cost:1750,engine:1.34,armor:.95,capacity:3,paint:"#eef5fd"},{name:"Atlas",role:"Heavy tug",cost:3300,engine:1.07,armor:1.44,capacity:6,paint:"#ffc650"},{name:"Endurance",role:"Polar rescue",cost:6100,engine:1.29,armor:1.72,capacity:5,paint:"#5ac4ed"},{name:"Marlin",role:"Offshore racer",cost:8650,engine:1.76,armor:1.13,capacity:3,paint:"#00dccf"},{name:"Valkyrie",role:"Fleet flagship",cost:13250,engine:1.47,armor:2.15,capacity:6,paint:"#ff5249"}],yo=[{name:"Engine",desc:"Higher thrust and boost speed",price:[300,800,1650]},{name:"Plating",desc:"Reinforced hull against impacts",price:[250,650,1250]},{name:"Winch",desc:"Longer reach and stronger tow lines",price:[325,775,1400]}],_n=[{name:"First light",length:740,goal:2,time:155},{name:"Last transmission",length:995,goal:2,time:158},{name:"Breakwater",length:1210,goal:3,time:183},{name:"Thin ice",length:1040,goal:2,time:140},{name:"Polar drift",length:1340,goal:3,time:171},{name:"Whiteout",length:1440,goal:3,time:168},{name:"Black tide",length:1280,goal:3,time:156},{name:"Cinder run",length:1600,goal:3,time:174},{name:"Eye of the storm",length:1850,goal:3,time:190},{name:"Sunken gardens",length:1530,goal:3,time:168},{name:"Monsoon market",length:1790,goal:3,time:179},{name:"Solar eclipse",length:1980,goal:3,time:189},{name:"Ghost signal",length:1640,goal:3,time:158},{name:"Graveyard shift",length:1880,goal:3,time:175},{name:"The lost convoy",length:2170,goal:3,time:198},{name:"Narrow waters",length:1820,goal:3,time:171},{name:"Icefall",length:2090,goal:3,time:190},{name:"Beyond the crown",length:2470,goal:3,time:211}],rr=[["Brass compass","A salvage diver carved the lighthouse bearing on its rim."],["Signal mirror","The coast patrol used this mirror before the radio tower was built."],["Whale recording","A hydrophone captured a song under the storm."],["Ice core","A sealed cylinder of seawater from a vanished glacier."],["Polar journal","The final sketch shows a route around the blue ice."],["Survey lens","The last intact part of a lost Arctic observatory."],["Obsidian bell","A midnight-black bell from the old harbor."],["Echo chart","A tracing of submerged streets in the caldera."],["First beacon","Its faded call sign matches the first rescue boat."],["Pearl diver’s mask","The glass still reflects the last light over the lagoon."],["Tide calendar","Twelve shells mark the full moons of a year at sea."],["Coral medallion","A brass relief of the reef before the monsoon."],["Glass float","A pale blue light moves under its surface."],["Wireless key","The distress call kept tapping after the batteries died."],["Ghost manifest","One ship appears on both the arrival and loss lists."],["Glacier map","A survey marks a passage under the ice."],["Fjord horn","The harbor pilot used this to guide boats through the mist."],["Northern crown","Six peaks cut from a single piece of jade."]],uc=["Cadet","Deckhand","Navigator","Lieutenant","Commander","Captain","Commodore","Admiral"],or=[0,250,750,1600,3e3,5200,8400,13200];function hi(i){return or.filter(t=>t<=i).length-1}const Vc="stormbound.rescue.v1";function di(){return new Date().toISOString().slice(0,10)}function So(){return Math.floor(Date.now()/864e5)}function e1(){const i=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,t={paint:0,assignments:{day:di(),counts:[0,0,0]},xp:0,chain:0,crossings:0,wins:0,bestLeg:0,voyage:{leg:0,life:100,engine:0,sonar:0},trials:Array(Xn.length*2).fill(0),medals:[],money:0,people:0,ship:0,owned:[0],upgrades:[0,0,0],stars:_n.map(()=>0),log:[],records:[],daily:"",bestDaily:0,sound:!0,music:!0,lightning:!i,quality:0,motion:!i};try{const e=JSON.parse(localStorage.getItem(Vc)||"{}"),n=(s,r=1e9)=>typeof s=="number"&&Number.isInteger(s)&&s>=0&&s<=r;for(const s of["money","people","bestDaily","xp","chain","crossings","wins","bestLeg"])n(e[s])&&(t[s]=e[s]);for(const s of["motion","sound","music","lightning"])typeof e[s]=="boolean"&&(t[s]=e[s]);n(e.quality,2)&&(t.quality=e.quality),typeof e.daily=="string"&&(t.daily=e.daily),Array.isArray(e.owned)&&(t.owned=Array.from(new Set([0,...e.owned.filter(s=>n(s,Kn.length-1))]))),t.owned.includes(e.ship)&&(t.ship=e.ship),Array.isArray(e.log)&&(t.log=e.log.filter(s=>n(s,rr.length-1)));for(const s of["upgrades","stars"])t[s]=t[s].map((r,o)=>n(e[s]?.[o],3)?e[s][o]:0);e.xp===void 0&&(t.wins=t.stars.filter(Boolean).length,t.xp=t.wins*150+t.people*10),n(e.paint,hi(t.xp))&&(t.paint=e.paint),e.assignments?.day===di()&&(t.assignments.counts=t.assignments.counts.map((s,r)=>n(e.assignments?.counts?.[r])?e.assignments.counts[r]:0)),Array.isArray(e.medals)&&(t.medals=Array.from(new Set(e.medals.filter(s=>n(s,Hi.length-1))))),t.trials=t.trials.map((s,r)=>n(e.trials?.[r],999999)?e.trials[r]:0);for(const s of["leg","life","engine","sonar"])n(e.voyage?.[s],s==="leg"?1e5:s==="life"?100:5)&&(t.voyage[s]=e.voyage[s]);Array.isArray(e.records)&&(t.records=e.records.filter(s=>s&&n(s.score)&&n(s.time)&&n(s.people)&&(["Daily patrol","Gate rush","Deep salvage","Expedition"].includes(s.route)||_n.some(r=>r.name===s.route))).slice(0,5))}catch{}return t}function gs(i){try{return localStorage.setItem(Vc,JSON.stringify(i)),!0}catch{return!1}}function Vi(i){const t=i.stars.findIndex(e=>e===0);return t<0?_n.length-1:t}function n1(i,t){const e=yo[t]?.price[i.upgrades[t]];return!e||i.money<e?!1:(i.money-=e,i.upgrades[t]++,!0)}function i1(i,t){if(!Kn[t])return!1;if(!i.owned.includes(t)){if(i.money<Kn[t].cost)return!1;i.money-=Kn[t].cost,i.owned.push(t)}return i.ship=t,!0}function Hc(i,t=i.ship){const e=Kn[t],[n,s,r]=i.upgrades;return{power:e.engine*(1+n*.14),protection:e.armor*(1+s*.18),capacity:Nt(e.capacity+Math.floor((r+1)/2),3,6),range:21+r*4,line:1+r*.25}}const Hi=[["First responder","People saved",i=>i.people,4,200],["Chain reaction","Best pickup chain",i=>i.chain,4,350],["Wave rider","Clean crossings",i=>i.crossings,10,500],["Race pilot","Rush courses won",i=>i.trials.slice(0,6).filter(Boolean).length,3,650],["Deep diver","Artifacts logged",i=>i.log.length,9,900],["Endurance","Expedition legs in one run",i=>i.bestLeg,4,1050],["Lifeline","People saved",i=>i.people,100,1400],["Collector","Artifacts logged",i=>i.log.length,18,1600],["World tour","Side courses won",i=>i.trials.filter(Boolean).length,12,1800],["All hands","Expedition legs in one run",i=>i.bestLeg,12,2200],["Master mariner","Stars earned",i=>i.stars.reduce((t,e)=>t+e,0),54,3e3],["Distinguished service","Victories",i=>i.wins,75,4e3]];function s1(i,t){const e=Hi[t];return!e||i.medals.includes(t)||e[2](i)<e[3]?!1:(i.medals.push(t),i.money+=e[4],!0)}const dc=[["Rescue survivors",12,500,i=>i.people],["Recover cargo",7,520,i=>i.cargo],["Cross waves cleanly",5,620,i=>i.waves],["Clear race gates",14,640,i=>i.gatesPassed],["Return with full hull",2,550,i=>+(i.life===100)],["Complete expedition legs",2,680,i=>Number(i.expedition)],["Finish with three stars",2,600,i=>+(i.stars===3)],["Build a chain of 3 or more",2,550,i=>+(i.bestChain>=3)]];function Wc(i=So()){return[0,3,5].map(t=>dc[(i+t)%dc.length])}function r1(i,t){i.assignments.day!==di()&&(i.assignments={day:di(),counts:[0,0,0]});let e=0;return Wc().forEach(([,n,s,r],o)=>{const a=i.assignments;a.counts[o]>=n||(a.counts[o]=Math.min(n,a.counts[o]+r(t)),a.counts[o]===n&&(e+=s))}),e}function Fi(i){const t=Math.max(0,Math.ceil(i));return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}const gn=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Bo=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z),ui=i=>Math.atan2(Math.sin(i),Math.cos(i));function o1(i,t){const e=Me(t),{length:n}=_n[i],s={x:0,z:-n},r=[],o=[];function a(d,f,p=0){o.push({x:d,z:f,heading:(e()-.5)*1.9,people:p,id:o.length+1,kind:p?"raft":"crate"})}const l=i===0,c=l?3:4+Math.min(4,Math.floor(i/3)),h=e()<.5?1:-1;if(l)a(5,-132,2),a(-53,-351,2),a(102,-528,3),a(-27,-218),a(34,-469),a(-36,-607);else for(let d=0;d<c;d++){const f=-(125+(n-307)*d/(c-1)),v=(d%2?1:-1)*h*(28+e()*(d?85+Math.min(10,i)*9:30));a(v,f,2+Math.floor(e()*2)),a(d%2?-v*.52:v*.34,f-62)}function u(d,f,p){if(!(gn({x:d,z:f},s)<p+118||o.some(v=>gn({x:d,z:f},v)<p+46))&&!r.some(v=>gn({x:d,z:f},v)<p+v.r+5)){if(i>=9){const v=[{x:0,z:0},...o.filter(g=>g.kind==="raft").slice(0,3),s];for(let g=1;g<v.length;g++){const m=v[g-1],M=v[g],_=M.x-m.x,x=M.z-m.z,T=Nt(((d-m.x)*_+(f-m.z)*x)/(_*_+x*x),0,1);if(Math.hypot(d-m.x-T*_,f-m.z-T*x)<p+21)return}}r.push({x:d,z:f,r:p})}}u(-175,-101,56),u(210,-96,60),u(-250,-290,95),i>=9&&!r.some(d=>d.x===-250)&&u(-330,-330,82),u(165,-290,35),u(-126,-428,30);for(let d=0;d<18;d++){const f=-(405+Math.floor(d/2)*(n-330)/8),p=(d%2?1:-1)*(174+e()*184);u(p,f,42+e()*84)}for(let d=0;d<Math.min(i+1,11)&&!l;d++)u((e()-.5)*210,-240-e()*(n-429),14+e()*14);return u(175,-n-168,127),u(-248,-n-190,105),u(-189,220,110),u(219,178,95),{port:s,items:o,rocks:r}}class a1{constructor(t,e,n=()=>{},s){this.fx={boost:!1,scanAge:99,scanOrigin:{x:0,z:0},gates:[],activeGate:-1,pickupAge:99,pickupPoint:{x:0,z:0},combo:0},this.picked=new Set,this.lastPickup=-100,this.engine=0,this.receiver=0,this.bestChain=0,this.gained=0,this.record=!1,this.ranked=!1,this.gatesPassed=0,this.vents=[],this.anchor=new Map,this.ventLock=0,this.ventRange=1/0,this.tows=[],this.day=di(),this.cooldown=0,this.hitDelay=0,this.tension=0,this.release=0,this.nextWave=0,this.waveAt=-100,this.wavePoint={x:0,z:0},this.crossed=!1,this.waveNumber=0,this.activeTarget=0,this.boostLocked=!1,this.hitFlash=0,this.bumpTimer=0,this.elapsed=0,this.life=100,this.boost=100,this.boosting=!1,this.cargo=0,this.waveAngle=0,this.waveDistance=1/0,this.warning=0,this.bonus=0,this.waves=0,this.outcome="",this.reason="",this.reward=0,this.orderBonus=0,this.dailyBonus=0,this.stars=0,this.score=0,this.finds=[],this.profile=t,this.profileShip=t.ship,this.signal=n,this.level=e,this.daily=e===-1,this.rush=e<=-10&&e>=-15,this.salvage=e<=-20&&e>=-25,this.expedition=e<=-30&&e>=-32,this.trial=this.rush?-10-e:this.salvage?-20-e+6:-1,this.leg=this.expedition?t.voyage.leg+1:0,this.perk=this.leg>1?-e-30:-1,this.id=this.daily?So()%_n.length:this.expedition?(this.leg-1)%6*3+Math.min(2,Math.floor((this.leg-1)/6)):this.trial>=0?this.trial%6*3+1:Nt(e,0,_n.length-1),this.zone=Math.floor(this.id/3);const r=_n[this.id],o=5+this.zone;this.route=this.rush?{...r,name:"Gate rush",goal:o,time:Math.ceil(r.length/16)+19}:this.salvage?{...r,name:"Deep salvage",goal:3+Math.floor(this.zone/2),time:Math.ceil(r.length/13)+38}:this.expedition?{...r,name:"Expedition",time:Math.ceil(r.time*Math.max(.66,1-(this.leg-1)*.022))}:r;const a=this.daily?So():this.trial>=0?25123+this.trial*535:s??Math.floor(Math.random()*4294967296);this.rand=Me(a^56379859);const l=o1(this.id,a);if(this.port=l.port,this.items=this.trial<0?l.items:this.salvage?l.items.filter(c=>c.kind==="crate"):[],this.rocks=this.salvage?l.rocks.filter(c=>c.z<-410||Math.abs(c.x)-c.r>82):l.rocks,this.rush){const c=Array.from({length:o},(h,u)=>({x:u===0?0:Math.sin(1.57*u+this.zone*.4)*(60+this.zone*7),z:-128-(r.length-275)*u/(o-1)}));this.fx.gates=c,this.fx.activeGate=0,this.rocks=this.rocks.filter(h=>Math.abs(h.x)-h.r>128||h.z>0||h.z<this.port.z)}if(this.zone===1||this.zone===4||this.zone===5||this.salvage)for(const c of this.items)(c.kind==="raft"||this.salvage)&&this.anchor.set(c.id,{x:c.x,z:c.z});if((this.zone===2||this.zone===5)&&!this.rush){const c=this.items.filter(h=>h.kind==="raft"||this.salvage);for(let h=1;h<c.length&&this.vents.length<5;h++){const u=c[h-1],d=c[h],f={x:(u.x+d.x)*.5,z:(u.z+d.z)*.5,r:29+h};this.rocks.some(p=>gn(p,f)<p.r+12)||this.vents.push(f)}}if(this.loadout=Hc(t),this.leg>1){const c=t.voyage;this.life=Math.min(100,c.life+(this.perk===0?38:0)),this.engine=Math.min(5,c.engine+ +(this.perk===1)),this.receiver=Math.min(5,c.sonar+ +(this.perk===2)),this.loadout.power*=1+this.engine*.09,this.loadout.range+=this.receiver*4}this.nextWave=this.id===0?12:8+this.rand()*5}depart(){!this.expedition||this.leg<2||(this.profile.voyage={leg:0,life:100,engine:0,sonar:0})}get progress(){return this.rush?this.gatesPassed:this.salvage?this.cargo:this.tows.length}get goalLabel(){return this.rush?"Gates":this.salvage?"Crates":"Rafts"}get mode(){return this.daily?"Daily":this.expedition?"Leg "+this.leg:this.rush?"Rush":this.salvage?"Salvage":String(this.id+1).padStart(2,"0")}get recharge(){return Math.max(0,(this.salvage?8:13)-this.receiver-this.fx.scanAge)}pulse(t){this.outcome||this.recharge>0||(this.fx.scanAge=0,this.fx.scanOrigin={x:t.x,z:t.z},this.boost=Math.min(100,this.boost+20),this.signal("scan",this.rush?"Sonar · Boost +20":"Sonar · Extended reach"))}get chainTime(){return Math.max(0,14-(this.elapsed-this.lastPickup))}collect(t,e){this.fx.pickupPoint={x:t.x,z:t.z},this.fx.pickupAge=0,!this.picked.has(e)&&(this.picked.add(e),this.fx.combo=this.chainTime?Math.min(8,this.fx.combo+1):1,this.lastPickup=this.elapsed,this.bestChain=Math.max(this.bestChain,this.fx.combo),this.fx.combo>1&&(this.bonus+=25*(this.fx.combo-1),this.signal("streak")))}get people(){return this.tows.reduce((t,e)=>t+e.people,0)}get remaining(){return this.route.time-this.elapsed}get complete(){return this.progress>=this.route.goal}get capacity(){return this.loadout.capacity}get damage(){return this.hitFlash}get strain(){return Nt(this.tension,0,1)}get estimated(){return this.people*125+this.bonus+this.cargo*165+this.zone*175}get risk(){return this.warning?Nt(1-this.waveDistance/470,.1,1):Math.max(0,1-this.remaining/24)}targets(){if(this.rush&&!this.complete)return[{...this.fx.gates[this.gatesPassed],id:-2}];if(this.salvage)return this.complete?[{...this.port,id:-1},...this.items]:this.items;const t=this.items.filter(e=>e.kind==="raft"&&this.tows.length<this.capacity);return this.complete?[{...this.port,id:-1},...t]:t}target(){const t=this.targets();return t.find(e=>e.id===this.activeTarget)??t[0]??{...this.port,id:-1}}cycle(){const t=this.targets();t.length>1&&(this.activeTarget=t[(t.findIndex(e=>e.id===this.target().id)+1)%t.length].id)}weather(t,e,n){this.elapsed+=t,this.fx.pickupAge+=t,this.fx.scanAge+=t,this.chainTime||(this.fx.combo=0);const s=e.position;if(this.anchor.size)for(const c of this.items){const h=this.anchor.get(c.id);if(!h)continue;const u=this.elapsed*.21+c.id;c.x=h.x+16*Math.sin(u),c.z=h.z+7*Math.cos(.84*u),c.heading=.52*Math.sin(u+.7)}this.elapsed>=this.nextWave&&this.elapsed-this.waveAt>17&&(this.waveAt=this.elapsed,this.nextWave=this.elapsed+Math.max(23,32-this.id*1.4)+this.rand()*5,this.waveAngle=this.waveNumber++===0&&this.id===0?0:e.heading+(this.rand()-.5)*(1.35+.15*Math.min(this.id,8)),this.wavePoint={x:s.x,z:s.z},this.crossed=!1,this.signal("wave"));const r=this.elapsed-this.waveAt;n.x=this.wavePoint.x,n.z=this.wavePoint.z,n.nx=Math.sin(this.waveAngle),n.nz=-Math.cos(this.waveAngle),n.distance=445-38*r,n.phase=this.elapsed*.41;const o=s.x-n.x,a=s.z-n.z;this.waveDistance=n.distance-o*n.nx-a*n.nz-n.bend(a*n.nx-o*n.nz);const l=68+Math.min(11,this.id)*6+Math.min(22,this.waveNumber*4);return n.amplitude=l*zt(0,2.5,r)*(1-zt(14,17,r)),this.warning=r>=0&&r<16&&!this.crossed&&this.waveDistance>0?Nt(this.waveDistance/445,.01,1):0,n.amplitude?Math.exp(-Math.pow((this.waveDistance-39)/152,2)):0}drive(t,e,n){this.boost<=0&&(this.boostLocked=!0),(this.boost>24||!n&&this.boost>7)&&(this.boostLocked=!1);const s=n&&!this.boostLocked;s&&!this.boosting&&this.signal("boost"),this.boosting=this.fx.boost=s,this.boost=Nt(this.boost+t*(s?-23:10),0,100);const r=1/(1+this.tows.length*.079/this.loadout.line);e.power=this.loadout.power*r*(s?2.08:1),e.agility=(1.61-.088*this.tows.length)*(s?.84:1)}hurt(t,e){const n=Math.ceil(t/this.loadout.protection);this.life=Math.max(0,this.life-n),this.hitFlash=1,this.signal("hit",e+"  −"+n+" hull"),this.life||this.finish(!1,"Hull breached")}collide(t,e,n){const s=t.position,r=gn(s,e);if(r>n+4)return;const o=(s.x-e.x)/(r||1),a=(s.z-e.z)/(r||1);if(s.x=e.x+o*(n+4.2),s.z=e.z+a*(n+4.2),this.hitDelay>0)return;this.hitDelay=2.4;const l=Math.abs(t.speed);t.speed=-Math.sign(t.speed||1)*5,this.hurt(11+Math.min(28,l*1.15),"Impact")}follow(t,e){let n=e.position.x-Math.sin(e.heading)*6.1,s=e.position.z+Math.cos(e.heading)*6.1;for(const r of this.tows){const o=n-r.x,a=s-r.z,l=Math.hypot(o,a);if(l>.01){const c=Nt(l-9.2,-6*t,Math.max(38*t,l-11));r.x+=o/l*c,r.z+=a/l*c,r.heading+=ui(Math.atan2(o,-a)-r.heading)*(1-Math.exp(-5*t))}n=r.x,s=r.z}}update(t,e){if(this.outcome)return;const n=e.position;if(this.cooldown-=t,this.release-=t,this.hitDelay-=t,this.bumpTimer-=t,this.hitFlash=Math.max(0,this.hitFlash-t*2),this.remaining<=0)return this.finish(!1,"Time expired");if(Math.max(Math.abs(n.x)-430,n.z-155,this.port.z-n.z-150)>0&&this.bumpTimer<=0&&(this.bumpTimer=3,this.hurt(11,"Outside patrol area · Turn back")),this.vents.length){this.ventLock-=t,this.ventRange=1/0;for(const o of this.vents){const a=gn(n,o)-o.r;a<0&&this.ventLock<=0&&!this.boosting&&(this.ventLock=2.4,this.hurt(19,"Steam vent")),(Math.abs(ui(Bo(n,o)-e.heading))<.85||a<0)&&(this.ventRange=Math.min(this.ventRange,a))}}for(const o of this.rocks)this.collide(e,o,o.r);if(this.collide(e,{x:this.port.x-83,z:this.port.z-46},35),n.z<this.port.z-50&&Math.abs(n.x-this.port.x)<87&&this.collide(e,{x:n.x,z:this.port.z-81},27),this.outcome)return;if(!this.crossed&&this.elapsed-this.waveAt<16&&this.waveDistance<=0){this.crossed=!0;const o=Math.abs(ui(e.heading-this.waveAngle));if(o<.61&&e.speed>5){const a=this.boosting?225:110;this.bonus+=a,this.boost=Math.min(100,this.boost+26),this.waves++,this.signal("perfect",(this.boosting?"Crest boost":"Clean crossing")+"  +"+a)}else this.tension+=o>1.14?.7:.26,this.hurt((o>1.14?31:18)+Math.min(13,this.zone*5),"Wave strike")}if(this.outcome)return;const r=Math.abs(e.yawRate)*Math.abs(e.speed)/this.loadout.line;if(this.tension=this.tows.length>0?Nt(this.tension+t*(r>14?.36*(this.boosting?2:1):-.23),0,1):0,this.tension>=1){const o=this.tows.pop();this.anchor.delete(o.id),this.items.unshift(o),this.tension=.05,this.release=1.8,this.activeTarget=0,this.signal("lost","Tow line snapped · Recover raft")}if(this.rush&&!this.complete){const o=this.gatesPassed,a=this.fx.gates[o],l=this.fx.gates[o-1]??{x:0,z:0},c=(a.x-l.x)/gn(l,a),h=(a.z-l.z)/gn(l,a),u=n.x-a.x,d=n.z-a.z;Math.abs(u*c+d*h)<7&&Math.abs(u*h-d*c)<=32&&(this.gatesPassed++,this.collect(a,-this.gatesPassed),this.fx.activeGate=this.complete?-1:this.gatesPassed,this.bonus+=125,this.boost=100,this.signal("ring",this.complete?"Final gate · Sprint to port":"Gate cleared · Full boost"))}for(let o=this.items.length-1;o>=0;o--){const a=this.items[o],l=this.fx.scanAge<=3.6&&gn(this.fx.scanOrigin,a)<=Math.min(350,this.fx.scanAge*350/2.4),c=a.kind==="raft"?this.loadout.range+(l?22:0):l?62:18;if(!(gn(n,a)>c)){if(a.kind==="raft"){if(this.release>0)continue;if(this.tows.length>=this.capacity){this.cooldown<=0&&(this.cooldown=4,this.signal("click","Tow full · Head to port"));continue}this.collect(a,a.id);const h=this.tows.at(-1),u=h?.heading??e.heading;a.x=(h?.x??n.x)-Math.sin(u)*(h?9:15),a.z=(h?.z??n.z)+Math.cos(u)*(h?9:15),a.heading=u,this.tows.push(a),this.activeTarget=0,this.signal("rescue","Raft secured · "+this.people+" in tow")}else{this.collect(a,a.id),this.activeTarget=0,this.cargo++,this.life=Math.min(100,this.life+12);const h=[0,1,2].map(u=>u+this.zone*3).find(u=>!this.profile.log.includes(u)&&!this.finds.includes(u));h!==void 0&&this.finds.push(h),this.signal("cargo",h!==void 0?"Relic recovered  +165":"Salvage  +165 · Hull repaired")}this.items.splice(o,1)}}if(this.follow(t,e),gn(n,this.port)<42){if(this.complete)return this.finish(!0,"Safe in port");this.cooldown<=0&&(this.cooldown=4,this.signal("click","Remaining "+this.goalLabel.toLowerCase()+" · Turn back"))}}finish(t,e){if(this.outcome)return;this.outcome=t?"win":"fail",this.reason=e;const n=this.profile;if(t){const s=Math.max(0,Math.floor(this.remaining));if(this.stars=1+ +(this.life>=70)+ +(this.rush?this.remaining>=this.route.time*.22:this.salvage?this.cargo>this.route.goal:this.cargo>=1),this.reward=this.estimated+s,this.score=this.reward+this.stars*200,this.daily)n.daily!==this.day&&(this.dailyBonus=750,n.daily=this.day,n.bestDaily=0),n.bestDaily=Math.max(n.bestDaily,this.score),this.reward+=this.dailyBonus;else if(this.expedition)n.voyage={life:this.life,leg:this.leg,engine:this.engine,sonar:this.receiver},n.bestLeg=Math.max(this.leg,n.bestLeg),this.reward+=Math.min(10,this.leg)*100;else if(this.trial>=0){const r=Math.round(this.elapsed*1e3);(!n.trials[this.trial]||r<n.trials[this.trial])&&(n.trials[this.trial]=Math.max(1,r),this.record=!0)}else n.stars[this.id]=Math.max(n.stars[this.id],this.stars);n.chain=Math.max(this.bestChain,n.chain),n.crossings+=this.waves,n.wins++,this.gained=70+35*this.stars+this.people*10+this.waves*20+this.bestChain*7,this.ranked=hi(n.xp+this.gained)>hi(n.xp),n.xp+=this.gained,this.orderBonus=r1(n,this),this.reward+=this.orderBonus,n.money+=this.reward,n.people+=this.people,n.log.push(...this.finds),n.records.push({score:this.score,people:this.people,time:Math.ceil(this.elapsed),route:this.daily?"Daily patrol":this.route.name}),n.records.sort((r,o)=>o.score-r.score),n.records=n.records.slice(0,5)}!t&&this.expedition&&(n.voyage={leg:0,life:100,engine:0,sonar:0}),this.signal(this.outcome),this.ranked&&this.signal("rank")}}const qi="#ff762f",c1="#69e4ef",Yi="#effbff",Wi=(i,t,e=0,n=Mt)=>{i.beginPath(),i.arc(0,0,t,e,n)};function Je(i,t,e,n,s=0,r=Mt){Wi(i,t,s,r),i.lineWidth=e,i.strokeStyle=n,i.stroke()}function vs(i,t,e,n,s,r,o){i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.lineWidth=r,i.strokeStyle=o,i.stroke()}function xs(i,t,e,n,s,r){const o=Math.cos(t),a=Math.sin(t);vs(i,o*e,a*e,o*n,a*n,s,r)}function Xc(i){i.setTransform(2,0,0,2,200,200),i.clearRect(-100,-100,200,200);const t=i.createRadialGradient(0,0,0,0,0,91);t.addColorStop(0,"rgba(11,37,52,.64)"),t.addColorStop(1,"rgba(2,15,25,.91)"),Wi(i,88),i.fillStyle=t,i.fill(),Je(i,88,1.5,"#acd4e680"),Je(i,92,.75,"#b2e3ff40")}function l1(i,t,e,n){Xc(i);const s=Math.PI*.76,r=Math.PI*1.48,o=Nt(t/80,0,1);Je(i,80,6,"#d3f1ff42",s,s+r),Je(i,80,6,qi,s,s+o*r);for(let l=0;l<=40;l++){const c=l%5===0,h=s+l*r/40;xs(i,h,c?65:70,75,c?1.8:1,l<=o*40?qi:c?Yi:"#bfd6e39c"),l%10===0&&(i.textAlign="center",i.textBaseline="middle",i.fillStyle="#c3d5dc",i.font="600 10px Mono,monospace",i.fillText(String(l*2),55*Math.cos(h),55*Math.sin(h)))}const a=s+r*o;i.save(),i.shadowColor=qi,i.shadowBlur=10,xs(i,a,65,86,3.6,"#ff9f54"),i.restore();for(let l=0;l<20;l++){const c=.286*Math.PI+l*.428*Math.PI/20;Je(i,79,6,l/20<e/100?n?"#fff":c1:"#55757d",c,c+.054)}}function h1(i,t,e,n){Xc(i);const s=e.heading,r=Math.cos(s),o=Math.sin(s),a=e.position;i.save(),Wi(i,79),i.clip();const l=n*.87%Mt,c=i.createConicGradient(l,0,0);c.addColorStop(0,"#49c7cf00"),c.addColorStop(.79,"#49c7cf00"),c.addColorStop(1,"#4aefea55"),i.fillStyle=c,i.fillRect(-80,-80,160,160),xs(i,l,0,81,1,"#74eceb99");for(let p=0;p<4;p++)xs(i,p*Math.PI/2,0,80,.9,"#91e8f149");Je(i,26,.9,"#9be4ed4a"),Je(i,52,.9,"#9be4ed4a"),Je(i,78,.9,"#9be4ed7f");function h(p){const v=(p.x-a.x)*.22,g=(p.z-a.z)*.22;return[v*r+g*o,g*r-v*o]}for(const p of t.rocks){const[v,g]=h(p),m=p.r*.22;if(!(Math.hypot(v,g)>80+m)){i.beginPath();for(let M=0;M<=18;M++){const _=Mt*M/18,x=m*(1+Math.sin(_*5+p.r)*.14);i.lineTo(v+x*Math.cos(_),g+x*Math.sin(_))}i.fillStyle="#8eb8c54b",i.fill(),i.strokeStyle="#b8d7e596",i.lineWidth=.85,i.stroke()}}for(const p of t.vents){const[v,g]=h(p);i.save(),i.translate(v,g),Wi(i,p.r*.22),i.fillStyle="#fd4d204f",i.fill(),Je(i,p.r*.22,1.2,"#ff6232"),Je(i,p.r*.11,1,"#ff9b45"),i.restore()}if(t.warning){i.save(),i.rotate(t.waveAngle-s);const p=-.22*t.waveDistance;vs(i,-80,p,80,p,4,"#ff622d"),vs(i,-80,p-6,80,p-6,1.4,qi),i.restore()}const u=t.target(),[d,f]=h(u);if(i.setLineDash([3,4]),vs(i,0,0,d,f,1.4,"#fff9"),i.setLineDash([]),t.fx.scanAge<2.4){const[p,v]=h(t.fx.scanOrigin);i.save(),i.translate(p,v),Je(i,77*t.fx.scanAge/2.4,2,"#87ffff"),i.restore()}for(const p of[...t.items,...u.id===-2?[{...u,kind:"gate"}]:[],{...t.port,id:-1,kind:"port"}]){let[v,g]=h(p);const m=Math.hypot(v,g),M=p.id===u.id;if(m>74&&!M&&p.kind!=="port")continue;const _=p.kind==="gate"?"#7cfff2":p.kind==="port"?"#55ffbc":p.kind==="crate"?"#ffc253":"#ff692c";m>71&&(v*=71/m,g*=71/m),i.save(),i.translate(v,g),i.fillStyle=_,p.kind==="crate"?(i.rotate(Math.PI/4),i.fillRect(-2.5,-2.5,5,5),M&&Je(i,7.5,1.5,_)):(Wi(i,4),i.fill(),M&&(Je(i,7.7+Math.sin(n*4)*1.3,1.4,_),Wi(i,1.6),i.fillStyle=Yi,i.fill())),i.restore()}i.restore();for(let p=0;p<60;p++)xs(i,Mt*p/60,p%5===0?80:82,85,p%5===0?1.8:1,"#bed9e3a0");i.save(),i.beginPath(),i.moveTo(0,-10),i.lineTo(7,7),i.lineTo(0,4),i.lineTo(-7,7),i.closePath(),i.strokeStyle="#042a3d",i.lineWidth=2,i.stroke(),i.fillStyle=Yi,i.fill(),i.restore(),i.font="800 15px Display,sans-serif",i.fillStyle=Yi,i.textAlign="center",i.textBaseline="middle",i.shadowColor="#06121b",i.shadowBlur=4,i.fillText("N",-83*o,-83*r),i.shadowBlur=0}function u1(i,t,e){i.setTransform(2,0,0,2,450,0),i.clearRect(-225,0,450,69);const n=e.heading/Mt*360,s=Math.floor(n/5);i.textAlign="center",i.textBaseline="middle",i.shadowColor="#041523",i.shadowBlur=5;for(let a=s-13;a<=s+13;a++){const l=(a*5-n)*3.8,c=(a*5%360+360)%360,h=c%45===0,u=c%15===0;i.globalAlpha=Nt((220-Math.abs(l))/62,0,1),vs(i,l,32,l,h?45:u?42:38,h?2:1.25,h?Yi:"#dcf3fbd1"),u&&(i.fillStyle=h?Yi:"#c4d3dd",i.font=h?"800 19px Display,sans-serif":"600 10px Mono,monospace",i.fillText(h?["N","NE","E","SE","S","SW","W","NW"][c/45]:String(c),l,18))}i.globalAlpha=1,i.shadowBlur=0,i.beginPath(),i.moveTo(-5,51),i.lineTo(0,42),i.lineTo(5,51),i.fillStyle=qi,i.fill();const r=t.target(),o=Nt(ui(Bo(e.position,r)-e.heading)/Mt*360*3.8,-209,209);Math.abs(o)>12&&(i.save(),i.translate(o,35),i.rotate(Math.PI/4),i.fillStyle=r.id===-1?"#5ff8bd":qi,i.fillRect(-4,-4,8,8),i.restore())}const d1={sonar:'<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',crate:'<path d="M3 6l9-4 9 4v12l-9 4-9-4ZM3 6l9 5 9-5m-9 5v11M7 4l9 5"/>',rescue:'<circle cx="12" cy="12" r="9.6" stroke-width="3.6"/><circle cx="12" cy="12" r="5.4"/><path d="m4.6 4.6 3.5 3.5m7.8 7.8 3.5 3.5M4.6 19.4l3.5-3.5m7.8-7.8 3.5-3.5" stroke-width="3" stroke="var(--cut,#0d2534)"/>',ship:'<path d="m2 12 10-3 10 3-3 7H5zM6 10V6h12v4m-8-4V3h4v3m-2 4v7m-10 5 5-1 5 1 5-1 5 1"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',coin:'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m12 5 6 7-6 7-6-7Z" fill="#91571f" stroke="none"/><path d="m12 8 3 4-3 4-3-4Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4" stroke-linecap="butt"/>',mute:'<path d="M11 4 5 9H2v6h3l6 5zm5 5 6 6m0-6-6 6"/>',sound:'<path d="M11 4 5 9H2v6h3l6 5zm4 5q3 3 0 6m3-10q7 7 0 14"/>',bolt:'<path fill="currentColor" stroke="none" d="M13.5 0 3 14h7L8.7 24 21 9h-8z"/>',target:'<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',wave:'<path d="M1 17c11-3 6-16 20-12-6 0-8 6-3 9l3 1M2 21q3-3 6-1t5 0 5 0 5 0"/>',arrow:'<path d="M3 12h17M13 5l7 7-7 7" stroke-width="2.5"/>',port:'<circle cx="12" cy="5" r="3"/><path d="M12 8v13M7 10h10M2 14q10 14 20 0m-19 4-1-4 4 1m12 0 4-1-1 4"/>',crew:'<circle cx="9" cy="7" r="4"/><path d="M1 21v-2a8 7 0 0 1 16 0v2M16 3q7 4 0 8m2 2q5 2 5 8"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 1 1 8 0v4"/>',star:'<path fill="currentColor" d="M12 1 15 8l8 1-6 6 2 7-7-4-7 4 2-7-6-6 8-1z"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 7-2 7-7 3 3-7z"/>',check:'<path d="m4 12 5 5L20 6" stroke-width="3"/>'};function _e(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d1[i]+"</svg>"}function f1(){for(const i of document.querySelectorAll("[data-icon]"))i.innerHTML=_e(i.dataset.icon)}const ce=i=>document.getElementById(i),ao=i=>ce(i).getContext("2d");function pn(i,t){const e=ce(i);e.textContent!==t&&(e.textContent=t)}class p1{constructor(){this.radar=ao("radar"),this.compass=ao("compass"),this.speed=ao("speed"),this.spot=new F,this.toastTimer=0,this.lastPrompt="",this.pin="",this.face="",this.count="",this.stamp=0,this.readAt=0}settings(t){pn("balance",t.money.toLocaleString("en-US")),ce("sound").innerHTML=_e(t.sound?"sound":"mute"),ce("sound").setAttribute("aria-pressed",String(t.sound)),document.body.classList.toggle("still",!t.motion)}toast(t,e){const n=ce("toast");clearTimeout(this.toastTimer),n.textContent=t,document.body.classList.contains("still")||n.animate([{scale:".91"},{scale:"1.05",offset:.56},{scale:"1"}],{duration:320,easing:"ease-out"}),n.className=["hit","lost"].includes(e)?"bad":"good",this.toastTimer=window.setTimeout(()=>n.className="",2150)}reset(){this.face=this.lastPrompt=this.count=this.pin="",ce("toast").className="",ce("prompt").innerHTML="",this.stamp=0}visible(t){ce("helm").hidden=!t}update(t,e,n,s,r,o,a){const l=e.position,c=t.target(),h=c.id===-1,u=Math.round(Math.hypot(l.x-c.x,l.z-c.z)),d=Math.round(Math.abs(e.speed)*1.944),f=t.tows.length;(o-this.stamp>.032||!this.stamp)&&(this.stamp=o,h1(this.radar,t,e,o),innerWidth>640&&u1(this.compass,t,e),l1(this.speed,d,t.boost,t.boosting));const p=t.level+" "+t.progress+" "+h+" "+t.daily;this.face!==p&&(this.face=p,pn("region",t.mode+" / "+Xn[t.zone]),ce("objective").innerHTML=t.complete?h?"Reach the harbor":t.salvage?"Bonus cargo":"Bonus rescue":(t.rush?"Clear gates":t.salvage?"Recover crates":"Rescue rafts")+" <b>"+t.progress+"<i>/</i>"+t.route.goal+"</b>",ce("inTow").innerHTML=t.people?_e("crew")+t.people+" in tow":"",ce("towBar").innerHTML=Array.from({length:t.trial>=0?t.route.goal:t.capacity},(L,I)=>'<i class="'+(I<t.progress?"full":"")+'"></i>').join("")+"<span>"+(t.rush?"GATE":t.salvage?"LOAD":"TOW")+"</span>",ce("pinIcon").innerHTML=_e(h?"port":t.rush?"compass":t.salvage?"crate":"rescue"),ce("mission").classList.toggle("completed",t.complete)),ce("chain").hidden=t.fx.combo<2,t.fx.combo>=2&&(pn("combo","×"+t.fx.combo),ce("chain").style.setProperty("--chain",String(t.chainTime/14))),pn("pulseLabel",t.recharge?String(Math.ceil(t.recharge)):a?"PING":"Q"),ce("scan").classList.toggle("cooldown",t.recharge>0),ce("scan").classList.toggle("pulse",t.fx.scanAge<3.6),ce("target").hidden=t.rush||t.salvage&&t.items.length===0,pn("clock",Fi(t.remaining)),ce("clockRow").classList.toggle("urgent",t.remaining<30),pn("hp",t.life+"%"),ce("health").style.transform="scaleX("+t.life/100+")",ce("boatStats").classList.toggle("urgent",t.life<36),ce("shock").style.opacity=String(t.damage),pn("velocity",String(d)),pn("unit",e.speed<-1?"REVERSE":"KNOTS"),ce("starboard").classList.toggle("hot",t.boosting);const v=ce("waypoint"),g=s.height(c.x,c.z)+3;this.spot.set(c.x,g,c.z).project(n);const m=ui(Bo(l,c)-e.heading);if(o>=this.readAt){this.readAt=o+.1;const L=ce("helm").dataset;L.heading=String(Math.round(ui(e.heading)*180/Math.PI)),L.turn=String(Math.round(m*180/Math.PI)),L.speed=String(d),L.rate=String(Math.round(e.yawRate*180/Math.PI)),L.range=String(u),L.x=String(Math.round(l.x)),L.z=String(Math.round(l.z)),L.tow=String(f),L.progress=String(t.progress),L.crest=String(Math.round(t.waveDistance)),L.elapsed=t.elapsed.toFixed(2)}const M=this.spot.z>1||Math.abs(this.spot.x)>.87,_=innerWidth,x=innerHeight,T=M?m>0?_-51:51:Nt((.5+.5*this.spot.x)*_,46,_-46),E=_<=820||x<=480,A=t.warning?E?x*.15+120:x*.11+153:E?116:Math.min(185,Math.max(149,x*.27)),P=M?x*.52:Nt((.5-.5*this.spot.y)*x-12,A,x*.69);v.style.transform="translate3d("+T+"px,"+P+"px,0)",v.className=(h||t.rush?"home ":t.salvage?"gold ":"")+(M?m>0?"right":"left":"");const y=(h?"HARBOR":"SOS")+" "+u;if(y!==this.pin&&(this.pin=y,ce("pinLabel").innerHTML=(h?"PORT":t.rush?"GATE":t.salvage?"CARGO":"SOS")+" <strong>"+u+" m</strong>"),ce("wave").hidden=!t.warning,t.warning){const L=ui(t.waveAngle-e.heading),I=Math.round(Math.abs(L)*180/Math.PI);pn("waveTitle","Rogue wave · "+Math.round(t.waveDistance)+" m"),pn("waveTip",I>30?"Turn "+(L>0?"right":"left")+" "+I+"° to face the wave":e.speed>5?"Hold course · Boost through the crest":"Accelerate into the wave")}let S="";if(t.strain>.52)S="Ease off · Tow line strained";else if(!r)S=a?"Push the stick forward to sail":"<span><kbd>W</kbd> Throttle</span><span><kbd>A</kbd><kbd>D</kbd> Steer</span><span><kbd>Space</kbd> Boost</span>";else if(t.ventRange<65)S=t.boosting?"Vent shield active":"Steam vent · Boost or steer clear";else if(t.warning)S=a?"Hold the bolt to boost":"Hold <kbd>Space</kbd> to boost";else if(Math.abs(e.speed)<3)S=a?"Push the stick forward":"Hold <kbd>W</kbd> to accelerate";else if(t.trial>=0){const L=a?"Tap sonar":"Press <kbd>Q</kbd>";S=t.complete&&h?t.salvage&&t.items.length?(a?"Tap target":"<kbd>E</kbd>")+" for bonus cargo":"Enter the green harbor gate":t.rush?"Pass between buoys to refill boost":t.fx.scanAge<3.6?"Sonar active · 62 m pickup":t.recharge?"Get within 18 m of amber crates":L+" near cargo to extend pickup range"}else t.complete&&f<t.capacity&&t.items.some(L=>L.kind==="raft")?S=a?"Tap target to switch routes":"<kbd>E</kbd> "+(h?"Track bonus raft":"Cycle targets"):u<96&&!h?S=t.fx.scanAge<3.6?"Sonar active · "+(22+t.loadout.range)+" m reach":t.recharge?"Get within "+t.loadout.range+" m to attach the tow":(a?"Tap sonar":"Press <kbd>Q</kbd>")+" to extend winch range":f===0&&t.elapsed<9?S=["Sail to the red flare","Watch the current · Rafts drift","Boost through red steam vents","Chain pickups within 14 seconds","Watch for drifting flares","Boost over vents · Track drifting rafts"][t.zone]:t.complete?S="Enter the green harbor gate":f===1&&!t.cargo&&t.elapsed<14&&(S="Collect amber crates for salvage");S!==this.lastPrompt&&(this.lastPrompt=S,ce("prompt").innerHTML=S);const C=String(t.estimated-t.zone*175);this.count!==C&&(this.count=C,pn("unbanked",C==="0"?"":"+"+Number(C).toLocaleString("en-US")+" at port"))}}const rn=i=>'<span class="coins">'+_e("coin")+i.toLocaleString("en-US")+"</span>",fc=i=>'<span class="stars">'+[0,1,2].map(t=>'<i class="'+(t<i?"won":"")+'">'+_e("star")+"</i>").join("")+"</span>",ae=(i,t,e="",n=!1)=>'<button data-act="'+i+'" class="'+e+'" '+(n?"disabled":"")+">"+t+"</button>",Ne=(i,t)=>'<div class="statRow"><span>'+i+"</span><b>"+t+"</b></div>",m1={pause:"On standby",result:"Debrief",settings:"Helm settings",log:"Captain’s log",charts:"Operations",yard:"Shipyard",confirm:"Leave patrol?"},co=["sound","music","motion","lightning"],g1=["Sound effects & music","Music","Camera motion","Lightning flashes"];class v1{constructor(t,e,n,s,r){this.started=!1,this.page="pause",this.root="pause",this.zone=0,this.planned=0,this.saved=!0,this.dialog=document.getElementById("dialog"),this.overlay=document.getElementById("overlay"),this.p=t,this.dispatch=e,this.resume=n,this.settings=s,this.sound=r,this.overlay.addEventListener("pointerover",o=>{const a=o.target.closest("button:not(:disabled)");a&&!a.contains(o.relatedTarget)&&o.pointerType==="mouse"&&this.sound.action("hover")}),this.overlay.addEventListener("click",o=>{const a=o.target.closest("button[data-act]");!a||a.disabled||(this.sound.unlock(),this.sound.cue("click"),this.click(a.dataset.act))}),this.overlay.addEventListener("keydown",o=>{if(o.key!=="Tab")return;const a=[...this.dialog.querySelectorAll("button:not(:disabled)")];a.length&&(o.shiftKey&&document.activeElement===a[0]?(o.preventDefault(),a.at(-1).focus()):!o.shiftKey&&document.activeElement===a.at(-1)&&(o.preventDefault(),a[0].focus()))})}save(){this.saved=gs(this.p),this.settings()}open(t,e,n){this.m=e,this.started=n,this.zone=e.zone,this.root=e.outcome?"result":"pause",this.overlay.hidden=!1,this.saved=gs(this.p),this.show(t)}close(){this.overlay.hidden=!0}back(){this.page!==this.root?this.show(this.root):this.m.outcome||this.resume()}begin(t){this.started&&!this.m.outcome?(this.planned=t,this.show("confirm")):this.dispatch(t)}click(t){const[e,n]=t.split("."),s=Number(n),r=this.m,o=this.p;switch(e){case"back":return this.back();case"retry":return this.begin(r.level);case"confirm":return this.dispatch(this.planned);case"next":return r.expedition?this.show("charts"):r.trial>=0?this.dispatch(r.zone===5?r.level+5:r.level-1):this.dispatch(r.daily?Vi(o):Math.min(r.id+1,Vi(o)));case"paint":s<=hi(o.xp)&&Bi[s]&&(o.paint=s,this.save(),this.sound.cue("buy"));break;case"claim":s1(o,s)&&(this.save(),this.sound.action("medal"));break;case"resume":return this.resume();case"run":return this.begin(s);case"tab":return this.show(n);case"zone":return this.zone=s,this.show("charts");case"upgrade":n1(o,s)&&(this.save(),this.sound.cue("buy"));break;case"ship":i1(o,s)&&(this.save(),this.sound.cue("buy"));break;case"toggle":o[co[s]]=!o[co[s]],this.save();break;case"quality":o.quality=(o.quality+1)%3,this.save();break}this.refresh()}refresh(){this.show(this.page,!0)}show(t,e=!1){const n=this.dialog.querySelector(".scroll")?.scrollTop??0,s=document.activeElement?.dataset.act;this.page=t;const r=this.m,o=r.outcome==="win",a=r.trial>=0?"Next course":r.id===_n.length-1?"Replay finale":"Next mission",l=t==="result"?o?r.rush?"Race complete":r.salvage?"Cargo secured":r.expedition?"Leg "+r.leg+" complete":"Rescue complete":"Mission failed":m1[t],c=t==="result"?Xn[r.zone]+" / "+r.route.name:"Stormbound Rescue",h=t==="pause"?this.pause():t==="result"?this.result():t==="yard"?this.yard():t==="charts"?this.charts():t==="settings"?this.options():t==="log"?this.log():"<p>"+(r.expedition?"Leaving now ends this expedition.":"Leaving now will forfeit this run’s rewards.")+' Your banked credits and upgrades are safe.</p><div class="pair">'+ae("back","Stay on patrol")+ae("confirm","Leave & launch","primary")+"</div>",d=[["charts","Missions"],["yard","Shipyard"],["log","Logbook"+(this.p.medals.length<Hi.length&&Hi.some((m,M)=>!this.p.medals.includes(M)&&m[2](this.p)>=m[3])?" •":"")],["settings","Settings"]].map(([m,M])=>ae("tab."+m,M,t===m?"selected":"")).join("");let f="";t!=="confirm"&&(r.outcome?f=o&&r.expedition&&t==="charts"?ae("back","Back to debrief"):o&&r.expedition?ae("run."+Vi(this.p),"Campaign")+ae("next","Choose crew perk"+_e("arrow"),"primary"):o?ae("retry","Retry")+ae("next",(r.daily?"Campaign":a)+_e("arrow"),"primary"):ae("tab.charts","Missions")+ae("retry","Try again"+_e("arrow"),"primary"):f=ae("retry","Restart")+ae("resume",(this.started?"Resume":"Return to helm")+_e("arrow"),"primary")),this.dialog.className="screen-"+t+(e?" refresh":""),this.dialog.innerHTML='<header><div class="deckMark">'+_e("rescue")+"</div><div><small>"+c+"</small><h2>"+l+'</h2></div><div class="spacer"></div>'+rn(this.p.money)+(t===this.root&&r.outcome?"":'<button data-act="back" class="iconBtn" aria-label="Back">'+_e("close")+"</button>")+"</header>"+(t==="confirm"?"":"<nav>"+d+"</nav>")+'<div class="scroll">'+h+"</div>"+(this.saved?"":'<div class="unsaved">Storage unavailable · This session only</div>')+(f?"<footer>"+f+"</footer>":"");const p=this.dialog.querySelector(".scroll");if(((e&&s?this.dialog.querySelector('[data-act="'+s+'"]:not(:disabled)'):null)??this.dialog.querySelector("footer .primary")??this.dialog.querySelector("button"))?.focus({preventScroll:!0}),p.scrollTop=e?n:0,!e&&t==="result"&&o&&this.p.motion){const m=p.querySelector(".total .coins"),M=m?.lastChild;if(M?.nodeType===Node.TEXT_NODE){const _=performance.now(),x=T=>{if(!m?.isConnected||this.overlay.hidden)return;const E=Math.max(0,Math.min(1,(T-_)/760));M.textContent=Math.round(r.reward*(1-(1-E)**3)).toLocaleString("en-US"),E<1&&requestAnimationFrame(x)};requestAnimationFrame(x)}}}pause(){const t=this.m;return'<div class="brief"><small>'+(t.level<0?t.mode:"Operation "+t.mode)+" / "+Xn[t.zone]+"</small><h3>"+t.route.name+"</h3><p>"+(t.rush?"Pass through the marked buoy pairs in order. Every gate refills boost. Race back to port before the clock runs out.":t.salvage?"Recover drifting amber crates then enter port. Ping sonar to increase collection range to 62 m. Find an extra crate for a star.":"Tow "+t.route.goal+" rafts into port. Get within "+t.loadout.range+" m of a flare or use sonar for an extra 22 m of reach. Pickups within 14 seconds build your chain.")+"</p></div>"+Ne("Time left",Fi(t.remaining))+Ne(t.goalLabel,t.progress+" / "+t.route.goal)+Ne("People in tow",String(t.people))+Ne("Vessel",Kn[t.profileShip].name)+'<p class="hint">Head into a rogue wave at speed. Boost at the crest to earn a bonus. Ease off during sharp turns to protect your tow.</p>'}result(){const t=this.m;return t.outcome==="fail"?'<div class="brief"><small>Dispatch closed</small><h3>'+t.reason+"</h3><p>"+(t.life===0?"Watch for rock outlines on the radar. Face the incoming wave and keep moving.":"Use boost in open water. Enter the green gate once all objectives are complete.")+"</p></div>"+Ne("Time at sea",Fi(t.elapsed))+Ne(t.goalLabel,String(t.progress))+(t.expedition?'<p class="hint">Expedition ended. Your earlier rewards are safe. Try again from leg one.</p>':'<p class="hint">Only cargo and survivors brought into port count.</p>'):'<div class="rating">'+fc(t.stars)+"<strong>"+(t.rush?Fi(t.elapsed):t.salvage?t.cargo+" crates":t.people+" rescued")+'</strong></div><p class="hint">One star each for returning, 70% hull or better, and '+(t.rush?"finishing with 22% time left.":t.salvage?"an extra crate.":"at least one crate.")+"</p>"+(t.record?"<small>Course best · "+t.elapsed.toFixed(2)+" s</small>":"")+(t.expedition?Ne("Endurance bonus",rn(Math.min(10,t.leg)*100)):"")+Ne("Rescue & sector pay",rn(t.people*125+175*t.zone))+Ne("Salvage, chains & skill",rn(t.cargo*165+t.bonus))+Ne("Time bonus",rn(Math.max(0,Math.floor(t.remaining))))+(t.orderBonus?Ne("Daily orders",rn(t.orderBonus)):"")+(t.dailyBonus?Ne("Daily bonus",rn(t.dailyBonus)):"")+'<div class="total">'+Ne("Credits earned",rn(t.reward))+"</div>"+this.rankBar(t.gained,t.ranked)+(t.ranked?ae("tab.yard",Bi[hi(this.p.xp)][0]+" paint unlocked "+_e("arrow"),"callout"):"")+(t.finds.length?'<p class="hint">Logged · '+t.finds.map(e=>rr[e][0]).join(" / ")+"</p>":"")+(t.id===_n.length-1&&t.level>=0?'<p class="hint">All sectors secured. Replay missions to collect the remaining stars or try today’s patrol.</p>':"")+(yo.some((e,n)=>e.price[this.p.upgrades[n]]<=this.p.money)?ae("tab.yard","Upgrade available "+_e("arrow"),"callout"):"")}yard(){const t=this.p;return"<small>Fleet upgrades · Applied on launch</small>"+yo.map((e,n)=>{const s=t.upgrades[n],r=e.price[s];return'<div class="listing"><div><h4>'+e.name+" <i>"+s+"/3</i></h4><p>"+e.desc+"</p></div>"+ae("upgrade."+n,r?rn(r):"Max","buy",!r||r>t.money)+"</div>"}).join("")+"<small>Fleet paint · "+Bi[t.paint][0]+'</small><div class="paints">'+Bi.map(([e,n,s,r],o)=>{const a=hi(t.xp)<o,l=o?"linear-gradient(120deg,"+Qr(n)+" 40%,"+Qr(r)+" 41% 54%,"+Qr(s)+" 55%)":Kn[t.ship].paint;return ae("paint."+o,'<span style="background:'+l+'">'+(a?_e("lock"):t.paint===o?_e("check"):"")+"</span>"+(a?uc[o]:e),t.paint===o?"wearing":"",a)}).join("")+'</div><p class="hint">Earn XP at port to unlock colors. Paint is applied on launch.</p><small>Rescue vessels</small>'+Kn.map((e,n)=>{const s=t.owned.includes(n),r=t.ship===n,o=Hc(t,n);return'<div class="listing ship"><span style="color:'+e.paint+'">'+_e("ship")+"</span><div><h4>"+e.name+" <i>"+e.role+"</i></h4><p>"+Math.round(o.power*100)+" power · "+Math.round(o.protection*100)+" armor · "+o.capacity+" tow</p></div>"+ae("ship."+n,r?"Selected":s?"Select":rn(e.cost),"buy"+(r?" using":""),r||!s&&e.cost>t.money)+"</div>"}).join("")}expedition(){const t=this.p.voyage;return t.leg?'<div class="leg"><small>Expedition · Leg '+(t.leg+1)+" / "+Xn[t.leg%6]+"</small><h4>Choose a perk to continue</h4><p>"+t.life+"% hull · Turbo "+t.engine+"/5 · Sonar "+t.sonar+'/5</p><div class="pair">'+ae("run.-30","Repair +38")+ae("run.-31","Power +9%","",t.engine>=5)+ae("run.-32","Reach +4 m","",t.sonar>=5)+"</div></div>":ae("run.-30",_e("wave")+"<div><h4>Expedition</h4><p>Endless rescue · Carry hull damage and pick upgrades. Leaving mid-leg ends the run.</p></div>"+_e("arrow"),"route daily")}rankBar(t=0,e=!1){const n=this.p,s=hi(n.xp),r=or[s+1],o=r?100*(n.xp-or[s])/(r-or[s]):100;return'<div class="rank"><small>'+(e?"Promoted · ":"")+uc[s]+(t?"  +"+t+" XP":"")+"</small><span>"+n.xp+(r?" / "+r:"")+' XP</span><div><i style="width:'+o+'%"></i></div></div>'}orders(){const t=this.p.assignments;return"<small>Daily orders · Paid at port</small>"+Wc().map(([e,n,s],r)=>{const o=t.day===di()?t.counts[r]:0;return Ne(e+" · "+o+"/"+n,o>=n?"Paid":rn(s))}).join("")}charts(){const t=this.p,e=Vi(t),n=t.daily===di();return(t.voyage.leg?this.expedition():"")+'<div class="zones">'+Xn.map((s,r)=>ae("zone."+r,s,this.zone===r?"active":"")).join("")+"</div>"+_n.map((s,r)=>Math.floor(r/3)!==this.zone?"":ae("run."+r,"<i>"+String(r+1).padStart(2,"0")+"</i><div><h4>"+s.name+"</h4><p>"+s.goal+" rafts · "+s.length+" m · "+Fi(s.time)+"</p></div>"+(r>e?_e("lock"):fc(t.stars[r])+_e("arrow")),"route",r>e)).join("")+"<small>"+Xn[this.zone]+' / Time trials</small><div class="pair trials">'+["Gate rush","Deep salvage"].map((s,r)=>{const o=t.trials[this.zone+r*6];return ae("run."+(-10-r*10-this.zone),"<div>"+s+"<p>"+(o?"Best "+(o/1e3).toFixed(2)+" s":r?"Recover "+(3+Math.floor(this.zone/2))+" crates":"Clear "+(5+this.zone)+" gates")+"</p></div>"+_e("arrow"))}).join("")+"</div>"+(t.voyage.leg?"":this.expedition())+"<small>Daily patrol · Resets at 00:00 UTC</small>"+ae("run.-1",_e("compass")+"<div><h4>Storm of the day</h4><p>"+(n?"Best score "+t.bestDaily+" · Bonus claimed":"One shared course · Earn 750 extra credits")+"</p></div>"+_e("arrow"),"route daily")+this.orders()}options(){const t=this.p;return"<small>Navigation</small><p>"+(document.body.classList.contains("touch")?"Left stick to steer and accelerate. Hold the bolt to boost. Use the target button to switch destinations and PING for longer reach and boost. Drag to look around and pinch to zoom.":"W / S for throttle and reverse, A / D to steer. Hold Space to boost. Q pings sonar for longer reach and extra boost. C opens missions. E changes target. Drag to look, scroll to zoom, R resets the view. Esc pauses and M toggles sound.")+"</p><small>Preferences</small>"+co.map((n,s)=>ae("toggle."+s,g1[s]+"<span>"+(t[n]?"On":"Off")+"</span>","setting"+(t[n]?" on":""))).join("")+ae("quality","Graphics quality <span>"+["Auto","Performance","High"][t.quality]+"</span>","setting on")+'<p class="hint">Progress saves in this browser on return to port. Stormbound Rescue 2.0 · Built with Storm Passage by Heldeneye and Three.js.</p>'}log(){const t=this.p;return this.rankBar()+'<div class="rating"><strong>'+t.people+" people saved</strong><span>"+t.stars.reduce((e,n)=>e+n,0)+" / "+_n.length*3+" "+_e("star")+"</span></div>"+Ne("Best expedition",t.bestLeg+" legs")+this.orders()+"<small>Service medals · "+t.medals.length+" / "+Hi.length+"</small>"+Hi.map(([e,n,s,r,o],a)=>{const l=t.medals.includes(a),c=s(t);return'<div class="listing"><div><h4>'+e+"</h4><p>"+n+" · "+Math.min(r,c)+"/"+r+"</p></div>"+ae("claim."+a,l?"Claimed":(c>=r?"Claim ":"")+rn(o),"buy",l||c<r)+"</div>"}).join("")+"<small>Best local runs</small>"+(t.records.map(e=>Ne(e.route+" · "+Fi(e.time),e.score+" pts")).join("")||"<p>Your best five runs will appear here after you reach the harbor.</p>")+"<small>Recovered artifacts · "+t.log.length+" / "+rr.length+"</small><p>Bring crates back to port to recover three relics per sector.</p>"+rr.map(([e,n],s)=>'<div class="entry"><h4>'+(t.log.includes(s)?e:"Uncharted · "+Xn[Math.floor(s/3)])+"</h4>"+(t.log.includes(s)?"<p>"+n+"</p>":"")+"</div>").join("")}}const Oo=document.getElementById("progress");Oo.dataset.started="true";Oo.textContent="Preparing the fleet";loadingProgress(12);function ar(i){document.documentElement.setAttribute("data-boot-error",""),console.error(i),document.getElementById("loading").hidden=!1,document.getElementById("loading").classList.remove("ready"),Oo.hidden=!0,document.getElementById("failure").textContent="The 3D scene could not start. Enable WebGL 2 and hardware acceleration, then retry.",document.getElementById("retry").hidden=!1}async function x1(){f1();const i=document.getElementById("ocean"),t=e1(),e=new zp({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"}),n=matchMedia("(pointer:coarse)").matches,s=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),r=e.getContext(),o=r.getExtension("WEBGL_debug_renderer_info"),a=o&&/swiftshader|llvmpipe|basic render/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL)),l=n&&(navigator.hardwareConcurrency<=4||(navigator.deviceMemory??8)<=4);let c=0;const h=Y0(await q0(n||!!a,()=>loadingProgress(20+15*++c))),u=new wc,d=new Hp,f=new tm(e,h,s,n||!!a),p=f.sea,v=new z0(h,s,n),g=new sm,m=new im(e,h,s,n||!!a),M=!!o&&/intel|iris|uhd graphics/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL)),_=new s0(h,n||!!a),x=crypto.getRandomValues(new Uint32Array(1))[0],T=new am(p.rogue,x,!0),E=new qp(h,t.lightning,x^608135816),A=new jm(u,h,n),P=new t1(u,h,n||!!a),y=new Um(u,h,n);let S=Za(h,t.ship,t.upgrades,t.paint),C=[t.ship,t.paint,...t.upgrades].join();u.add(Kp(h),f.mesh,S.group,_.group,E.mesh,Yp(h,n));let L=new ka,I,G=!1,W=!1,O=2.3,$=0,k=0,nt=0,rt=!0;const _t=a?43e4:l?72e4:n?112e4:M?185e4:24e5;let Ct=a?43e4:l?54e4:n?84e4:M?144e4:21e5;const Wt=new p1,ee=(J,at)=>{J==="scan"||J==="ring"||J==="streak"||J==="rank"||J==="deploy"||J==="storm"||J==="medal"||J==="hover"?d.action(J):d.cue(J),J==="wave"&&d.action("storm"),at&&Wt.toast(at,J)};function Yt(){const J=Math.max(1,innerWidth),at=Math.max(1,innerHeight),kt=[Ct,n?46e4:68e4,n?135e4:265e4][t.quality],pt=Math.min(devicePixelRatio,Math.sqrt(kt/(J*at)));m.samples(t.quality===2&&!n&&!a?2:n||a||t.quality===1||M||Ct<13e5?0:2),m.resize(Math.max(1,Math.round(J*pt)),Math.max(1,Math.round(at*pt))),g.resize(J/at),rt=!0}new URLSearchParams(location.search).get("lightning")==="off"&&(t.lightning=!1);function K(){t.sound===d.isMuted&&d.toggle(),d.setMusic(t.music),E.enabled=t.lightning,g.motion=t.motion,Wt.settings(t),Yt()}function mt(J){if(J>Vi(t)||J<-32)return;const at=[t.ship,t.paint,...t.upgrades].join();at!==C&&(S.dispose(),S=Za(h,t.ship,t.upgrades,t.paint),u.add(S.group),C=at),I=new a1(t,J,ee),h.uSector.value=I.zone,h.uVents.value.forEach((kt,pt)=>{const Ft=I.vents[pt];Ft?kt.set(Ft.x,Ft.z,Ft.r):kt.set(0,0,0)}),Wt.settings(t),L=new ka,L.speed=0,L.throttle=0,G=!1,document.getElementById("helm").classList.remove("sailing"),_.resetSurface(),h.uJet.value=0,P.reset(),A.reset(),f.wash.reset(),p.rogue.amplitude=0,g.restart(),Wt.reset(),we.clear(),bt()}function bt(J){W=!!J,we.clear(),d.setDocked(W),d.pause(document.hidden),Wt.visible(!W),J?gt.open(J,I,G):(gt.close(),i.focus({preventScroll:!0})),$=0,rt=!0}const gt=new v1(t,mt,()=>{!G&&C!==[t.ship,t.paint,...t.upgrades].join()?mt(I.level):bt()},K,d);function Bt(J){if(J==="hide"){!W&&G&&bt("pause"),d.pause(document.hidden);return}J==="pause"&&(W?gt.back():bt("pause")),J==="help"&&bt("settings"),(J==="mute"||J==="lightning")&&(J==="mute"?t.sound=!t.sound:t.lightning=!t.lightning,K(),gs(t),W&&gt.refresh()),J==="start"&&!G&&!W&&(G=g.startedRun=!0,document.getElementById("helm").classList.add("sailing"),I.expedition&&(I.depart(),gs(t)),d.action("deploy"),L.speed=5,L.throttle=.36),J==="charts"&&!W&&bt("charts"),J==="scan"&&!W&&(Bt("start"),I.pulse(L.position)),J==="target"&&I.cycle(),J==="reset"&&g.reset()}const we=new om(i,g,Bt,()=>!W,()=>d.unlock());document.getElementById("pause").onclick=()=>Bt("pause"),document.getElementById("sound").onclick=()=>Bt("mute"),document.addEventListener("visibilitychange",()=>{d.pause(document.hidden),$=0}),i.addEventListener("webglcontextlost",J=>{J.preventDefault(),d.pause(!0),ar("Graphics context lost")});let D=!1;window.addEventListener("resize",()=>{D=!0}),K(),mt(Vi(t));for(let J=6;J>0;J--)p.update(O-J*.18,.18);loadingProgress(96);function ue(J){const at=$===0?.016666666666666666:(J-$)/1e3;if($=J,document.hidden)return;if(D&&(D=!1,Yt()),W&&!rt){d.dockMusic();return}rt=!1;const kt=W?0:Math.min(.075,Math.max(0,at));O+=kt,h.uTime.value=O;const pt=L.position;W||T.update(O-2.3,pt),G&&!W?(I.drive(kt,L,we.boost),T.rumble=I.weather(kt,L,p.rogue)):G||(p.rogue.amplitude=T.rumble=0),kt>0&&(p.update(O,kt),G?(L.step(kt,p,we.sample()),I.update(kt,L)):(L.step(kt,p,{turn:0,thrust:0}),L.speed=L.throttle=pt.x=pt.z=0)),S.update(L,O,e),j0(h,L),f.upload(e,L,O),h.uStorm.value=p.surge;const Ft=I.boosting?Math.min(1,Math.max(0,L.speed/12)):0;h.uJet.value+=(Ft-h.uJet.value)*(1-Math.exp(-kt*(Ft?9:4))),g.towCount=I.tows.length,g.update(L,p,kt);const Ee=E.update(O-2.3,g.camera.position,pt,!0);if(kt>0&&(_.update(L,p,g.camera.position,O,kt),d.helm(I.boosting,I.strain,I.zone,L.speed),d.setDanger(I.risk),d.update(O,L,p.surge,Ee,g.camera,E.mesh.position,T,E.pressure)),P.update(O,p,L,I.fx),A.update(O,p,L,I.items,I.tows),y.update(O,p,L,I.zone,I.rocks,I.port),v.render(e,g.camera,T,E.reveal),m.render(u,g.camera,kt),W||Wt.update(I,L,g.camera,p,G,O,we.touch),I.outcome&&!W&&(gs(t),bt("result")),!W&&t.quality===0&&at>0&&at<.45&&(nt+=at,k++,nt>(k<32?1.1:3))){const ve=k/nt,R=ve<46?Math.max(a?26e4:n?34e4:48e4,Math.min(Ct,innerWidth*innerHeight*devicePixelRatio**2)*(ve<32?.7:.86)):ve>57?Math.min(_t,Ct*1.1):Ct;Math.abs(R-Ct)>5e3&&(Ct=R,(Ct<innerWidth*innerHeight*devicePixelRatio**2||i.width<Math.round(innerWidth*devicePixelRatio))&&Yt()),k=nt=0}}function Ot(J){try{ue(J),requestAnimationFrame(Ot)}catch(at){ar(at)}}requestAnimationFrame(J=>{try{ue(J),loadingProgress(100);const at=document.getElementById("loading");at.classList.add("ready"),setTimeout(()=>{at.hidden=!0,document.body.classList.add("at-helm")},window===window.top?350:0),requestAnimationFrame(Ot)}catch(at){ar(at)}})}x1().catch(ar);
