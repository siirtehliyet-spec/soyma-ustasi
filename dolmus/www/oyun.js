(()=>{var Tm=0,$h=1,wm=2;var or=1,Am=2,ma=3,Pi=0,mn=1,fn=2,cr=0,ga=1,Ss=2,Qh=3,ed=4,Em=5;var lr=100,Rm=101,Cm=102,Pm=103,Im=104,Lm=200,km=201,Dm=202,Nm=203,td=204,nd=205,Fm=206,Um=207,Om=208,Bm=209,zm=210,Gm=211,Hm=212,Vm=213,Wm=214,il=0,sl=1,rl=2,Yr=3,al=4,ol=5,cl=6,ll=7,id=0,qm=1,Xm=2,Ii=0,sd=1,rd=2,ad=3,No=4,od=5,cd=6,ld=7,Fh="attached",Km="detached",ud=300,rs=301,Ts=302,Fo=303,Uo=304,Ti=1e3,$n=1001,Jr=1002,Ot=1003,ba=1004;var Oo=1005;var an=1006,kl=1007;var Li=1008;var On=1009,hd=1010,dd=1011,xa=1012,Dl=1013,fi=1014,Pn=1015,pi=1016,Nl=1017,Fl=1018,ur=1020,fd=35902,pd=35899,md=1021,gd=1022,ti=1023,wi=1026,ki=1027,Ul=1028,Ol=1029,ws=1030,Bl=1031;var zl=1033,Bo=33776,zo=33777,Go=33778,Ho=33779,Gl=35840,Hl=35841,Vl=35842,Wl=35843,ql=36196,Xl=37492,Kl=37496,jl=37488,Yl=37489,Vo=37490,Jl=37491,Zl=37808,$l=37809,Ql=37810,eu=37811,tu=37812,nu=37813,iu=37814,su=37815,ru=37816,au=37817,ou=37818,cu=37819,lu=37820,uu=37821,hu=36492,du=36494,fu=36495,pu=36283,mu=36284,Wo=36285,gu=36286;var Ws=2300,qs=2301,tl=2302,Uh=2303,Oh=2400,Bh=2401,zh=2402,jm=2500;var bd=0,qo=1,_a=2,Ym=3200,xd=3201;var bu=0,Jm=1,as="",zt="srgb",An="srgb-linear",co="linear",At="srgb";var nl=7680;var Zm=519,$m=512,Qm=513,eg=514,_d=515,tg=516,ng=517,yd=518,vd=519,Md=35044;var Sd="300 es",Qn=2e3,Zr=2001;function Fb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ub={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ub.Float16Array=Float16Array);function Ob(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){let i=$r("canvas");return i.style.display="block",i}var Ep={},Qr=null;function lo(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function sg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=sg(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=sg(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in Ep||(Ep[e]=!0,qe(...i))}function rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ag={[il]:il,[rl]:cl,[al]:al,[Yr]:ol,[sl]:sl,[cl]:rl,[ll]:ll,[ol]:Yr},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rp=1234567,so=Math.PI/180,Xs=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Td(i,e){return(i%e+e)%e}function Bb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zb(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function Gb(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function Hb(i,e=1){return e-Math.abs(Td(i,e*2)-e)}function Vb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xb(i,e){return i+Math.random()*(e-i)}function Kb(i){return i*(.5-Math.random())}function jb(i){i!==void 0&&(Rp=i);let e=Rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yb(i){return i*so}function Jb(i){return i*Xs}function Zb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $b(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _u={DEG2RAD:so,RAD2DEG:Xs,generateUUID:mi,clamp:ut,euclideanModulo:Td,mapLinear:Bb,inverseLerp:zb,lerp:ro,damp:Gb,pingpong:Hb,smoothstep:Vb,smootherstep:Wb,randInt:qb,randFloat:Xb,randFloatSpread:Kb,seededRandom:jb,degToRad:Yb,radToDeg:Jb,isPowerOfTwo:Zb,ceilPowerOfTwo:$b,floorPowerOfTwo:Xo,setQuaternionFromProperEuler:Qb,normalize:Ad,denormalize:wd},Ld=class Ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var de=Ld,vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||c!==h||l!==f||u!==p){let g=c*h+l*f+u*p+d*x;g<0&&(h=-h,f=-f,p=-p,x=-x,g=-g);let b=1-o;if(g<.9995){let M=Math.acos(g),v=Math.sin(M);b=Math.sin(b*M)/v,o=Math.sin(o*M)/v,c=c*b+h*o,l=l*b+f*o,u=u*b+p*o,d=d*b+x*o}else{c=c*b+h*o,l=l*b+f*o,u=u*b+p*o,d=d*b+x*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-o*f,e[t+2]=l*p+u*f+o*h-c*d,e[t+3]=u*p-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kd=class kd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kd.prototype.isVector3=!0;var N=kd,ah=new N,Cp=new vn,Dd=class Dd{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=s[0],g=s[3],b=s[6],M=s[1],v=s[4],y=s[7],T=s[2],S=s[5],m=s[8];return r[0]=a*x+o*M+c*T,r[3]=a*g+o*v+c*S,r[6]=a*b+o*y+c*m,r[1]=l*x+u*M+d*T,r[4]=l*g+u*v+d*S,r[7]=l*b+u*y+d*m,r[2]=h*x+f*M+p*T,r[5]=h*g+f*v+p*S,r[8]=h*b+f*y+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dd.prototype.isMatrix3=!0;var st=Dd,oh=new st,Pp=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ip=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ex(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:e,whitePoint:n,transfer:co,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Pp,fromXYZ:Ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var ht=ex();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=$r("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tx=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ch(s[a].image)):r.push(ch(s[a]))}else r=ch(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var nx=0,lh=new N,on=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=an,a=Li,o=ti,c=On,l=i.DEFAULT_ANISOTROPY,u=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=mi(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ud;on.DEFAULT_ANISOTROPY=1;var Nd=class Nd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],x=c[2],g=c[6],b=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,T=(b+1)/2,S=(u+h)/4,m=(d+x)/4,_=(p+g)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=m/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;var bt=Nd,hl=class extends Ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ll=class Ll{constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,p,x,g)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,p,x,g){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=s,b[1]=r,b[5]=a,b[9]=o,b[13]=c,b[2]=l,b[6]=u,b[10]=d,b[14]=h,b[3]=f,b[7]=p,b[11]=x,b[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,x=l*d;t[0]=h+x*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,x=o*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ix,e,sx)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),hs.crossVectors(n,Xn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),hs.crossVectors(n,Xn)),hs.normalize(),yc.crossVectors(Xn,hs),s[0]=hs.x,s[4]=yc.x,s[8]=Xn.x,s[1]=hs.y,s[5]=yc.y,s[9]=Xn.y,s[2]=hs.z,s[6]=yc.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],g=n[10],b=n[14],M=n[3],v=n[7],y=n[11],T=n[15],S=s[0],m=s[4],_=s[8],R=s[12],w=s[1],P=s[5],I=s[9],L=s[13],U=s[2],O=s[6],V=s[10],z=s[14],Z=s[3],H=s[7],J=s[11],W=s[15];return r[0]=a*S+o*w+c*U+l*Z,r[4]=a*m+o*P+c*O+l*H,r[8]=a*_+o*I+c*V+l*J,r[12]=a*R+o*L+c*z+l*W,r[1]=u*S+d*w+h*U+f*Z,r[5]=u*m+d*P+h*O+f*H,r[9]=u*_+d*I+h*V+f*J,r[13]=u*R+d*L+h*z+f*W,r[2]=p*S+x*w+g*U+b*Z,r[6]=p*m+x*P+g*O+b*H,r[10]=p*_+x*I+g*V+b*J,r[14]=p*R+x*L+g*z+b*W,r[3]=M*S+v*w+y*U+T*Z,r[7]=M*m+v*P+y*O+T*H,r[11]=M*_+v*I+y*V+T*J,r[15]=M*R+v*L+y*z+T*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],x=e[7],g=e[11],b=e[15],M=c*f-l*h,v=o*f-l*d,y=o*h-c*d,T=a*f-l*u,S=a*h-c*u,m=a*d-o*u;return t*(x*M-g*v+b*y)-n*(p*M-g*T+b*S)+s*(p*v-x*T+b*m)-r*(p*y-x*S+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],x=e[13],g=e[14],b=e[15],M=t*o-n*a,v=t*c-s*a,y=t*l-r*a,T=n*c-s*o,S=n*l-r*o,m=s*l-r*c,_=u*x-d*p,R=u*g-h*p,w=u*b-f*p,P=d*g-h*x,I=d*b-f*x,L=h*b-f*g,U=M*L-v*I+y*P+T*w-S*R+m*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return e[0]=(o*L-c*I+l*P)*O,e[1]=(s*I-n*L-r*P)*O,e[2]=(x*m-g*S+b*T)*O,e[3]=(h*S-d*m-f*T)*O,e[4]=(c*w-a*L-l*R)*O,e[5]=(t*L-s*w+r*R)*O,e[6]=(g*y-p*m-b*v)*O,e[7]=(u*m-h*y+f*v)*O,e[8]=(a*I-o*w+l*_)*O,e[9]=(n*w-t*I-r*_)*O,e[10]=(p*S-x*y+b*M)*O,e[11]=(d*y-u*S-f*M)*O,e[12]=(o*R-a*P-c*_)*O,e[13]=(t*P-n*R+s*_)*O,e[14]=(x*v-p*T-g*M)*O,e[15]=(u*T-d*v+h*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,p=r*d,x=a*u,g=a*d,b=o*d,M=c*l,v=c*u,y=c*d,T=n.x,S=n.y,m=n.z;return s[0]=(1-(x+b))*T,s[1]=(f+y)*T,s[2]=(p-v)*T,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(h+b))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(p+v)*m,s[9]=(g-M)*m,s[10]=(1-(h+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let l=1/a,u=1/o,d=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Zr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Qn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Zr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ll.prototype.isMatrix4=!0;var it=Ll,Ir=new N,ci=new it,ix=new N(0,0,0),sx=new N(1,1,1),hs=new N,yc=new N,Xn=new N,Lp=new it,kp=new vn,ji=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kp.setFromEuler(this),this.setFromQuaternion(kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rx=0,Dp=new N,Lr=new vn,Gi=new it,vc=new N,Wa=new N,ax=new N,ox=new vn,Np=new N(1,0,0),Fp=new N(0,1,0),Up=new N(0,0,1),Op={type:"added"},cx={type:"removed"},kr={type:"childadded",child:null},uh={type:"childremoved",child:null},hh=!0,dh=!0,_t=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ji,n=new vn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Up,e)}translateOnAxis(e,t){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Up,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Wa,vc,this.up):Gi.lookAt(vc,Wa,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Op),kr.child=e,this.dispatchEvent(kr),kr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Op),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=e}};_t.DEFAULT_UP=new N(0,1,0);var Ct=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),b=this._getHandJoint(l,x);g!==null&&(b.matrix.fromArray(g.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=g.radius),b.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Os={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Td(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=og[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ht.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=zt){ht.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Os),li.s===0&&(li.h=Os.h),Os.s===0&&(Os.h=li.h);let n=ro(li.h,Os.h,t),s=ro(li.s,Os.s,t),r=ro(li.l,Os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ne;Ne.NAMES=og;var fo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gs=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new N,Hi=new N,ph=new N,Vi=new N,Dr=new N,Nr=new N,Bp=new N,mh=new N,gh=new N,bh=new N,xh=new bt,_h=new bt,yh=new bt,na=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Hi.subVectors(n,t),ph.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Hi),c=ui.dot(ph),l=Hi.dot(Hi),u=Hi.dot(ph),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(e,t),_h.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(yh,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Hi.subVectors(e,t),ui.cross(Hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ui.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Nr.subVectors(r,n),mh.subVectors(e,n);let c=Dr.dot(mh),l=Nr.dot(mh);if(c<=0&&l<=0)return t.copy(n);gh.subVectors(e,s);let u=Dr.dot(gh),d=Nr.dot(gh);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Dr,a);bh.subVectors(e,r);let f=Dr.dot(bh),p=Nr.dot(bh);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Nr,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Bp.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Bp,o);let b=1/(g+x+h);return a=x*b,o=h*b,t.copy(n).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),Sc.subVectors(this.max,qa),Fr.subVectors(e.a,qa),Ur.subVectors(e.b,qa),Or.subVectors(e.c,qa),!vh(ux,Fr,Ur,Or,Sc)))return!1;ds.subVectors(Ur,Fr),fs.subVectors(Or,Ur),Bs.subVectors(Fr,Or);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return vh(t,Fr,Ur,Or,Sc)?(Tc.crossVectors(ds,fs),t=[Tc.x,Tc.y,Tc.z],vh(t,Fr,Ur,Or,Sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],hi=new N,Mc=new jn,Fr=new N,Ur=new N,Or=new N,ds=new N,fs=new N,Bs=new N,qa=new N,Sc=new N,Tc=new N,zs=new N,ux=[1,0,0,0,1,0,0,0,1];function vh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var nn=new N,wc=new de,hx=0,Gt=class extends Ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Md,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ad(e,this.array)}};var ia=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dx=new jn,Xa=new N,Mh=new N,Fn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);let t=Xa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Mh)),this.expandByPoint(Xa.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fx=0,Zn=new it,Sh=new _t,Br=new N,Kn=new jn,Ka=new jn,vi=new N,Ac=new N,Ec=new N,Mt=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fb(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,Kn.min),Ec.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Ec)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(Kn.min,Ka.min),Ec.addVectors(Kn.max,Ka.max),Kn.expandByPoint(Ac),Kn.expandByPoint(Ec)):(Kn.expandByPoint(Ka.min),Kn.expandByPoint(Ka.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)vi.fromBufferAttribute(o,l),c&&(Br.fromBufferAttribute(e,l),vi.add(Br)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new N,c[R]=new N;let u=new N,d=new N,h=new N,f=new de,p=new de,x=new de,g=new N,b=new N;function M(R,w,P){l[R]=l[w]=l[P]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,P),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(I),b.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(I),o[R].add(g),o[w].add(g),o[P].add(g),c[R].add(b),c[w].add(b),c[P].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){let P=v[R],I=P.start,L=P.count;for(let U=I,O=Math.min(e.count,I+L);U<O;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new N,T=new N,S=new N,m=new N;function _(R){S.fromBufferAttribute(s,R),m.copy(S);let w=o[R];y.copy(w),y.sub(S.multiplyScalar(S.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),T.crossVectors(m,w);let I=T.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,w=n.count;R<w;++R)l[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let b=0;b<u;b++)h[p++]=l[f++]}return new Gt(h,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Md,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new N,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ad(e,this.data.array)}},Th=new N,px=new N,mx=new st,di=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Th.subVectors(n,t).cross(px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mx.getNormalMatrix(e),s=this.coplanarPoint(Th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gx=0,Rn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=ga,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=nd,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},js=class extends Rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,ja=new N,Gr=new N,Hr=new N,Vr=new de,Ya=new de,cg=new it,Rc=new N,Ja=new N,Cc=new N,Gp=new de,wh=new de,Hp=new de,ra=class extends _t{constructor(e=new js){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ks(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new bs(n,3,0,!1)),zr.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Pc(Rc.set(-.5,-.5,0),Hr,a,Gr,s,r),Pc(Ja.set(.5,-.5,0),Hr,a,Gr,s,r),Pc(Cc.set(.5,.5,0),Hr,a,Gr,s,r),Gp.set(0,0),wh.set(1,0),Hp.set(1,1);let o=e.ray.intersectTriangle(Rc,Ja,Cc,!1,ja);if(o===null&&(Pc(Ja.set(-.5,.5,0),Hr,a,Gr,s,r),wh.set(0,1),o=e.ray.intersectTriangle(Rc,Cc,Ja,!1,ja),o===null))return;let c=e.ray.origin.distanceTo(ja);c<e.near||c>e.far||t.push({distance:c,point:ja.clone(),uv:na.getInterpolation(ja,Rc,Ja,Cc,Gp,wh,Hp,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pc(i,e,t,n,s,r){Vr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ya.x=r*Vr.x-s*Vr.y,Ya.y=s*Vr.x+r*Vr.y):Ya.copy(Vr),i.copy(e),i.x+=Ya.x,i.y+=Ya.y,i.applyMatrix4(cg)}var qi=new N,Ah=new N,Ic=new N,Lc=new N,Ys=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ah.copy(e).add(t).multiplyScalar(.5),Ic.copy(t).sub(e).normalize(),Lc.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ic),o=Lc.dot(this.direction),c=-Lc.dot(Ic),l=Lc.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*c-o,h=a*o-c,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ah).addScaledVector(Ic,h),f}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,b=n.x-a.x,M=n.y-a.y,v=n.z-a.z,y=Math.abs(c),T=Math.abs(l),S=Math.abs(u),m,_,R,w,P,I,L,U,O,V,z,Z;if(y>=T&&y>=S?(R=c,I=d,O=p,Z=b,c>=0?(m=l,_=u,w=h,P=f,L=x,U=g,V=M,z=v):(m=u,_=l,w=f,P=h,L=g,U=x,V=v,z=M)):T>=S?(R=l,I=h,O=x,Z=M,l>=0?(m=u,_=c,w=f,P=d,L=g,U=p,V=v,z=b):(m=c,_=u,w=d,P=f,L=p,U=g,V=b,z=v)):(R=u,I=f,O=g,Z=v,u>=0?(m=c,_=l,w=d,P=h,L=p,U=x,V=b,z=M):(m=l,_=c,w=h,P=d,L=x,U=p,V=M,z=b)),R===0)return null;let H=m/R,J=_/R,W=1/R,$=w-H*I,fe=P-J*I,j=L-H*O,re=U-J*O,ge=V-H*Z,Ee=z-J*Z,ue=ge*re-Ee*j,ve=$*Ee-fe*ge,rt=j*fe-re*$;if(s){if(ue<0||ve<0||rt<0)return null}else if((ue<0||ve<0||rt<0)&&(ue>0||ve>0||rt>0))return null;let we=ue+ve+rt;if(we===0)return null;let ke=W*(ue*I+ve*O+rt*Z);return(we>0?ke<0:ke>0)?null:this.at(ke/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vp=new it,Gs=new Ys,kc=new Fn,Wp=new N,Dc=new N,Nc=new N,Fc=new N,qp=new N,Xp=new N,Kp=new N,Uc=new de,Oc=new de,Bc=new de,Eh=new bt,zc=new bt,jp=new N,Gc=new N,je=class extends _t{constructor(e=new Mt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){zc.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(Eh.fromBufferAttribute(a[l],t),o?zc.addScaledVector(Eh,d):zc.addScaledVector(Eh.sub(n),d))}n.add(zc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kc.copy(n.boundingSphere),kc.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(kc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(kc,Wp)===null||Gs.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Vp.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Vp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],b=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=o.getX(y),m=o.getX(y+1),_=o.getX(y+2);s=Hc(this,b,e,n,l,u,d,S,m,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,b=x;g<b;g+=3){let M=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=Hc(this,a,e,n,l,u,d,M,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],b=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=y,m=y+1,_=y+2;s=Hc(this,b,e,n,l,u,d,S,m,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,b=x;g<b;g+=3){let M=g,v=g+1,y=g+2;s=Hc(this,a,e,n,l,u,d,M,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function bx(i,e,t,n,s,r,a,o){let c;if(e.side===mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Pi,o),c===null)return null;Gc.copy(o),Gc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gc);return l<t.near||l>t.far?null:{distance:l,point:Gc.clone(),object:i}}function Hc(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Dc),i.getVertexAttribute("position",c,Nc),i.getVertexAttribute("position",l,Fc);let u=bx(i,e,t,n,Dc,Nc,Fc,jp);if(u){let d=new N;na.getBarycoord(jp,Dc,Nc,Fc,d),s&&(i.getVertexAttribute("uv",o,Uc),i.getVertexAttribute("uv",c,Oc),i.getVertexAttribute("uv",l,Bc),u.uv=new de().addScaledVector(Uc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z)),r&&(i.getVertexAttribute("uv1",o,Uc),i.getVertexAttribute("uv1",c,Oc),i.getVertexAttribute("uv1",l,Bc),u.uv1=new de().addScaledVector(Uc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z)),a&&(i.getVertexAttribute("normal",o,qp),i.getVertexAttribute("normal",c,Xp),i.getVertexAttribute("normal",l,Kp),u.normal=new N().addScaledVector(qp,d.x).addScaledVector(Xp,d.y).addScaledVector(Kp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new N,materialIndex:0};na.getNormal(Dc,Nc,Fc,h.normal),u.face=h,u.barycoord=d}return u}var Za=new bt,Yp=new bt,Jp=new bt,Zp=new bt,$a=new bt,Vc=new N,Rh=new Fn,$p=new it,Ch=new Ys,Js=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingBox.expandByPoint(Vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vc),this.boundingSphere.expandByPoint(Vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rh.copy(this.boundingSphere),Rh.applyMatrix4(s),e.ray.intersectsSphere(Rh)!==!1&&($p.copy(s).invert(),Ch.copy(e.ray).applyMatrix4($p),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ch)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&($a.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,$a),n.x=$a.x,n.y=$a.y,n.z=$a.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Km?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yp.fromBufferAttribute(s.attributes.skinIndex,e),Jp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Za.copy(t),t.set(0,0,0,0)):(Za.set(t.x,t.y,t.z,1),t.set(0,0,0)),Za.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jp.getComponent(r);if(a!==0){let o=Yp.getComponent(r);Zp.copy(Za).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Zp,a)}}return t.isVector4&&(t.w=Za.w),t.applyMatrix4(this.bindMatrixInverse)}},xs=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},aa=class extends on{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ot,u=Ot,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qp=new it,xx=new it,Zs=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:xx;Qp.multiplyMatrices(o,t[r]),Qp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new aa(t,e,e,ti,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new xs),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Yi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new it,em=new it,Wc=[],tm=new jn,_x=new it,Qa=new je,eo=new Fn,pn=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),tm.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),eo.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),em.multiplyMatrices(n,Wr),Qa.matrixWorld=em,Qa.raycast(e,Wc);for(let a=0,o=Wc.length;a<o;a++){let c=Wc[a];c.instanceId=r,c.object=this,t.push(c)}Wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,Ul,Pn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new Fn,yx=new de(.5,.5),qc=new N,_s=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],g=r[10],b=r[11],M=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,b-p,T-M).normalize(),s[1].setComponents(l+a,f+u,b+p,T+M).normalize(),s[2].setComponents(l+o,f+d,b+x,T+v).normalize(),s[3].setComponents(l-o,f-d,b-x,T-v).normalize(),n)s[4].setComponents(c,h,g,y).normalize(),s[5].setComponents(l-c,f-h,b-g,T-y).normalize();else if(s[4].setComponents(l-c,f-h,b-g,T-y).normalize(),t===Qn)s[5].setComponents(l+c,f+h,b+g,T+y).normalize();else if(t===Zr)s[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=yx.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qc.x=s.normal.x>0?e.max.x:e.min.x,qc.y=s.normal.y>0?e.max.y:e.min.y,qc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new it,fl=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oa=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pl=new N,ml=new N,im=new it,to=new Ys,Xc=new Fn,Ph=new N,sm=new N,$s=class extends _t{constructor(e=new Mt,t=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new et(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,e.ray.intersectsSphere(Xc)===!1)return;im.copy(s).invert(),to.copy(e.ray).applyMatrix4(im);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let b=u.getX(x),M=u.getX(x+1),v=Kc(this,e,to,c,b,M,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),b=Kc(this,e,to,c,x,g,p-1);b&&t.push(b)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let b=Kc(this,e,to,c,x,x+1,x);b&&t.push(b)}if(this.isLineLoop){let x=Kc(this,e,to,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,r),t.distanceSqToSegment(pl,ml,Ph,sm)>n)return;Ph.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ph);if(!(l<e.near||l>e.far))return{distance:l,point:sm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var rm=new N,am=new N,Qs=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rm.fromBufferAttribute(t,s),am.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rm.distanceTo(am);e.setAttribute("lineDistance",new et(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ys=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new it,Gh=new Ys,jc=new Fn,Yc=new N,er=class extends _t{constructor(e=new Mt,t=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,e.ray.intersectsSphere(jc)===!1)return;om.copy(s).invert(),Gh.copy(e.ray).applyMatrix4(om);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=h,x=f;p<x;p++){let g=l.getX(p);Yc.fromBufferAttribute(d,g),cm(Yc,g,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,x=f;p<x;p++)Yc.fromBufferAttribute(d,p),cm(Yc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cm(i,e,t,n,s,r,a){let o=Gh.distanceSqToPoint(i);if(o<t){let c=new N;Gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var mo=class extends on{constructor(e=[],t=rs,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},go=class extends on{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends on{constructor(e,t,n=fi,s,r,a,o=Ot,c=Ot,l,u=wi,d=1){if(u!==wi&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bo=class extends Ji{constructor(e,t=fi,n=rs,s,r,a=Ot,o=Ot,c,l=wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function p(x,g,b,M,v,y,T,S,m,_,R){let w=y/m,P=T/_,I=y/2,L=T/2,U=S/2,O=m+1,V=_+1,z=0,Z=0,H=new N;for(let J=0;J<V;J++){let W=J*P-L;for(let $=0;$<O;$++){let fe=$*w-I;H[x]=fe*M,H[g]=W*v,H[b]=U,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[b]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push($/m),d.push(1-J/_),z+=1}}for(let J=0;J<_;J++)for(let W=0;W<m;W++){let $=h+W+O*J,fe=h+W+O*(J+1),j=h+(W+1)+O*(J+1),re=h+(W+1)+O*J;c.push($,fe,re),c.push(fe,j,re),Z+=6}o.addGroup(f,Z,R),f+=Z,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tr=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,u=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$i=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],g=n/2,b=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function M(){let y=new N,T=new N,S=0,m=(t-e)/n;for(let _=0;_<=r;_++){let R=[],w=_/r,P=w*(t-e)+e;for(let I=0;I<=s;I++){let L=I/s,U=L*c+o,O=Math.sin(U),V=Math.cos(U);T.x=P*O,T.y=-w*n+g,T.z=P*V,d.push(T.x,T.y,T.z),y.set(O,m,V).normalize(),h.push(y.x,y.y,y.z),f.push(L,1-w),R.push(p++)}x.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let w=x[R][_],P=x[R+1][_],I=x[R+1][_+1],L=x[R][_+1];(e>0||R!==0)&&(u.push(w,P,L),S+=3),(t>0||R!==r-1)&&(u.push(P,I,L),S+=3)}l.addGroup(b,S,0),b+=S}function v(y){let T=p,S=new de,m=new N,_=0,R=y===!0?e:t,w=y===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,g*w,0),h.push(0,w,0),f.push(.5,.5),p++;let P=p;for(let I=0;I<=s;I++){let U=I/s*c+o,O=Math.cos(U),V=Math.sin(U);m.x=R*V,m.y=g*w,m.z=R*O,d.push(m.x,m.y,m.z),h.push(0,w,0),S.x=O*.5+.5,S.y=V*.5*w+.5,f.push(S.x,S.y),p++}for(let I=0;I<s;I++){let L=T+I,U=P+I;y===!0?u.push(U,U+1,L):u.push(U+1,U,L),_+=3}l.addGroup(b,_,y===!0?1:2),b+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_o=class i extends $i{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new it;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ca=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends ca{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var lm=new N,um=new N,Ih=new Ed,Lh=new Ed,kh=new Ed,bl=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(um.subVectors(s[0],s[1]).add(s[0]),l=um);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(lm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=lm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ih.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,x,g),Lh.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,x,g),kh.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Lh.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),kh.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ih.calc(c),Lh.calc(c),kh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function vx(i,e){let t=1-i;return t*t*e}function Mx(i,e){return 2*(1-i)*i*e}function Sx(i,e){return i*i*e}function ao(i,e,t,n){return vx(i,e)+Mx(i,t)+Sx(i,n)}function Tx(i,e){let t=1-i;return t*t*t*e}function wx(i,e){let t=1-i;return 3*t*t*i*e}function Ax(i,e){return 3*(1-i)*i*i*e}function Ex(i,e){return i*i*i*e}function oo(i,e,t,n,s){return Tx(i,e)+wx(i,t)+Ax(i,n)+Ex(i,s)}var yo=class extends Yn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,s.x,r.x,a.x,o.x),oo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends Yn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(e,s.x,r.x,a.x,o.x),oo(e,s.y,r.y,a.y,o.y),oo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends Yn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Yn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Yn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ao(e,s.x,r.x,a.x),ao(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Yn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ao(e,s.x,r.x,a.x),ao(e,s.y,r.y,a.y),ao(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hm(o,c.x,l.x,u.x,d.x),hm(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Hh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:bl,CubicBezierCurve:yo,CubicBezierCurve3:xl,EllipseCurve:ca,LineCurve:vo,LineCurve3:_l,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:yl,SplineCurve:So}),vl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},To=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vo(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Mo(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new yo(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ca(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},la=class extends To{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new To().fromJSON(s))}return this}};function Rx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=kx(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>d&&(d=p)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return wo(r,a,t,o,c,l,0),a}function lg(i,e,t,n,s){let r;if(s===Wx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=dm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=dm(a/n|0,i[a],i[a+1],r);return r&&ua(r,r.next)&&(Eo(r),r=r.next),r}function nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||qt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ox(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Px(i,n,s,r):Cx(i)){e.push(c.i,i.i,l.i),Eo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ix(nr(i),e),wo(i,e,t,n,s,r,2)):a===2&&Lx(i,e,t,n,s,r):wo(nr(i),e,t,n,s,r,1);break}}}function Cx(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&no(s,o,r,c,a,l,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Px(i,e,t,n){let s=i.prev,r=i,a=i.next;if(qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,c,l),p=Math.min(u,d,h),x=Math.max(o,c,l),g=Math.max(u,d,h),b=Vh(f,p,e,t,n),M=Vh(x,g,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=b&&y&&y.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&no(o,u,c,d,l,h,v.x,v.y)&&qt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&no(o,u,c,d,l,h,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=b;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&no(o,u,c,d,l,h,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&no(o,u,c,d,l,h,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ix(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ua(n,s)&&hg(n,t,t.next,s)&&Ao(n,s)&&Ao(s,n)&&(e.push(n.i,t.i,s.i),Eo(t),Eo(t.next),t=i=s),t=t.next}while(t!==i);return nr(t)}function Lx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gx(a,o)){let c=dg(a,o);a=nr(a,a.next),c=nr(c,c.next),wo(a,e,t,n,s,r,0),wo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=lg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zx(l))}s.sort(Dx);for(let r=0;r<s.length;r++)t=Nx(s[r],t);return t}function Dx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nx(i,e){let t=Fx(i,e);if(!t)return e;let n=dg(t,i);return nr(n,n.next),nr(t,t.next)}function Fx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ua(i,t))return t;do{if(ua(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ug(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ao(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Ux(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Ux(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function Ox(i,e,t,n){let s=i;do s.z===0&&(s.z=Vh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bx(s)}function Bx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Vh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ug(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function no(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ug(i,e,t,n,s,r,a,o)}function Gx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hx(i,e)&&(Ao(i,e)&&Ao(e,i)&&Vx(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||ua(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function hg(i,e,t,n){let s=Zc(qt(i,e,t)),r=Zc(qt(i,e,n)),a=Zc(qt(t,n,i)),o=Zc(qt(t,n,e));return!!(s!==r&&a!==o||s===0&&Jc(i,t,e)||r===0&&Jc(i,n,e)||a===0&&Jc(t,i,n)||o===0&&Jc(t,e,n))}function Jc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zc(i){return i>0?1:i<0?-1:0}function Hx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function Vx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dg(i,e){let t=Wh(i.i,i.x,i.y),n=Wh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dm(i,e,t,n){let s=Wh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var qh=class{static triangulate(e,t,n=2){return Rx(e,t,n)}},Vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fm(e),pm(n,e);let a=e.length;t.forEach(fm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,pm(n,t[c]);let o=qh.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function fm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ro=class i extends Mt{constructor(e=new la([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:qx,v,y=!1,T,S,m,_;if(b){v=b.getSpacedPoints(u),y=!0,h=!1;let ee=b.isCatmullRomCurve3?b.closed:!1;T=b.computeFrenetFrames(u,ee),S=new N,m=new N,_=new N}h||(g=0,f=0,p=0,x=0);let R=o.extractPoints(l),w=R.shape,P=R.holes;!Vs.isClockWise(w)&&(w=w.reverse());for(let ee=0,le=P.length;ee<le;ee++){let he=P[ee];Vs.isClockWise(he)&&(P[ee]=he.reverse())}function L(ee){let he=10000000000000001e-36,Le=ee[0];for(let me=1;me<=ee.length;me++){let $e=me%ee.length,ze=ee[$e],at=ze.x-Le.x,ft=ze.y-Le.y,Tt=at*at+ft*ft,B=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Le.x),Math.abs(Le.y)),en=he*B*B;if(Tt<=en){ee.splice($e,1),me--;continue}Le=ze}}L(w),P.forEach(L);let U=P.length,O=w;for(let ee=0;ee<U;ee++){let le=P[ee];w=w.concat(le)}function V(ee,le,he){return le||Je("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(le,he)}let z=w.length;function Z(ee,le,he){let Le,me,$e,ze=ee.x-le.x,at=ee.y-le.y,ft=he.x-ee.x,Tt=he.y-ee.y,B=ze*ze+at*at,en=ze*Tt-at*ft;if(Math.abs(en)>Number.EPSILON){let pt=Math.sqrt(B),Lt=Math.sqrt(ft*ft+Tt*Tt),be=le.x-at/pt,Jt=le.y+ze/pt,Ye=he.x-Tt/Lt,nt=he.y+ft/Lt,C=((Ye-be)*Tt-(nt-Jt)*ft)/(ze*Tt-at*ft);Le=be+ze*C-ee.x,me=Jt+at*C-ee.y;let A=Le*Le+me*me;if(A<=2)return new de(Le,me);$e=Math.sqrt(A/2)}else{let pt=!1;ze>Number.EPSILON?ft>Number.EPSILON&&(pt=!0):ze<-Number.EPSILON?ft<-Number.EPSILON&&(pt=!0):Math.sign(at)===Math.sign(Tt)&&(pt=!0),pt?(Le=-at,me=ze,$e=Math.sqrt(B)):(Le=ze,me=at,$e=Math.sqrt(B/2))}return new de(Le/$e,me/$e)}let H=[];for(let ee=0,le=O.length,he=le-1,Le=ee+1;ee<le;ee++,he++,Le++)he===le&&(he=0),Le===le&&(Le=0),H[ee]=Z(O[ee],O[he],O[Le]);let J=[],W,$=H.concat();for(let ee=0,le=U;ee<le;ee++){let he=P[ee];W=[];for(let Le=0,me=he.length,$e=me-1,ze=Le+1;Le<me;Le++,$e++,ze++)$e===me&&($e=0),ze===me&&(ze=0),W[Le]=Z(he[Le],he[$e],he[ze]);J.push(W),$=$.concat(W)}let fe;if(g===0)fe=Vs.triangulateShape(O,P);else{let ee=[],le=[];for(let he=0;he<g;he++){let Le=he/g,me=f*Math.cos(Le*Math.PI/2),$e=p*Math.sin(Le*Math.PI/2)+x;for(let ze=0,at=O.length;ze<at;ze++){let ft=V(O[ze],H[ze],$e);ve(ft.x,ft.y,-me),Le===0&&ee.push(ft)}for(let ze=0,at=U;ze<at;ze++){let ft=P[ze];W=J[ze];let Tt=[];for(let B=0,en=ft.length;B<en;B++){let pt=V(ft[B],W[B],$e);ve(pt.x,pt.y,-me),Le===0&&Tt.push(pt)}Le===0&&le.push(Tt)}}fe=Vs.triangulateShape(ee,le)}let j=fe.length,re=p+x;for(let ee=0;ee<z;ee++){let le=h?V(w[ee],$[ee],re):w[ee];y?(m.copy(T.normals[0]).multiplyScalar(le.x),S.copy(T.binormals[0]).multiplyScalar(le.y),_.copy(v[0]).add(m).add(S),ve(_.x,_.y,_.z)):ve(le.x,le.y,0)}for(let ee=1;ee<=u;ee++)for(let le=0;le<z;le++){let he=h?V(w[le],$[le],re):w[le];y?(m.copy(T.normals[ee]).multiplyScalar(he.x),S.copy(T.binormals[ee]).multiplyScalar(he.y),_.copy(v[ee]).add(m).add(S),ve(_.x,_.y,_.z)):ve(he.x,he.y,d/u*ee)}for(let ee=g-1;ee>=0;ee--){let le=ee/g,he=f*Math.cos(le*Math.PI/2),Le=p*Math.sin(le*Math.PI/2)+x;for(let me=0,$e=O.length;me<$e;me++){let ze=V(O[me],H[me],Le);ve(ze.x,ze.y,d+he)}for(let me=0,$e=P.length;me<$e;me++){let ze=P[me];W=J[me];for(let at=0,ft=ze.length;at<ft;at++){let Tt=V(ze[at],W[at],Le);y?ve(Tt.x,Tt.y+v[u-1].y,v[u-1].x+he):ve(Tt.x,Tt.y,d+he)}}}ge(),Ee();function ge(){let ee=s.length/3;if(h){let le=0,he=z*le;for(let Le=0;Le<j;Le++){let me=fe[Le];rt(me[2]+he,me[1]+he,me[0]+he)}le=u+g*2,he=z*le;for(let Le=0;Le<j;Le++){let me=fe[Le];rt(me[0]+he,me[1]+he,me[2]+he)}}else{for(let le=0;le<j;le++){let he=fe[le];rt(he[2],he[1],he[0])}for(let le=0;le<j;le++){let he=fe[le];rt(he[0]+z*u,he[1]+z*u,he[2]+z*u)}}n.addGroup(ee,s.length/3-ee,0)}function Ee(){let ee=s.length/3,le=0;ue(O,le),le+=O.length;for(let he=0,Le=P.length;he<Le;he++){let me=P[he];ue(me,le),le+=me.length}n.addGroup(ee,s.length/3-ee,1)}function ue(ee,le){let he=ee.length;for(;--he>=0;){let Le=he,me=he-1;me<0&&(me=ee.length-1);for(let $e=0,ze=u+g*2;$e<ze;$e++){let at=z*$e,ft=z*($e+1),Tt=le+Le+at,B=le+me+at,en=le+me+ft,pt=le+Le+ft;we(Tt,B,en,pt)}}}function ve(ee,le,he){c.push(ee),c.push(le),c.push(he)}function rt(ee,le,he){ke(ee),ke(le),ke(he);let Le=s.length/3,me=M.generateTopUV(n,s,Le-3,Le-2,Le-1);Ve(me[0]),Ve(me[1]),Ve(me[2])}function we(ee,le,he,Le){ke(ee),ke(le),ke(Le),ke(le),ke(he),ke(Le);let me=s.length/3,$e=M.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Ve($e[0]),Ve($e[1]),Ve($e[3]),Ve($e[1]),Ve($e[2]),Ve($e[3])}function ke(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Ve(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hh[s.type]().fromJSON(s)),new i(n,e.options)}},qx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],b=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-d),new de(h,1-p),new de(x,1-b)]:[new de(o,1-c),new de(u,1-d),new de(f,1-p),new de(g,1-b)]}};function Xx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],p=[],x=[],g=[];for(let b=0;b<u;b++){let M=b*h-a;for(let v=0;v<l;v++){let y=v*d-r;p.push(y,-M,0),x.push(0,0,1),g.push(v/o),g.push(1-b/c)}}for(let b=0;b<c;b++)for(let M=0;M<o;M++){let v=M+l*b,y=M+l*(b+1),T=M+1+l*(b+1),S=M+1+l*b;f.push(v,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ir=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new N,p=new de;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let b=r+g/n*a;f.x=d*Math.cos(b),f.y=d*Math.sin(b),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let x=0;x<s;x++){let g=x*(n+1);for(let b=0;b<n;b++){let M=b+g,v=M,y=M+n+1,T=M+n+2,S=M+1;o.push(v,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vs=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new N,h=new N,f=[],p=[],x=[],g=[];for(let b=0;b<=n;b++){let M=[],v=b/n,y=a+v*o,T=e*Math.cos(y),S=Math.sqrt(e*e-T*T),m=0;b===0&&a===0?m=.5/t:b===n&&c===Math.PI&&(m=-.5/t);for(let _=0;_<=t;_++){let R=_/t,w=s+R*r;d.x=-S*Math.cos(w),d.y=T,d.z=S*Math.sin(w),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(R+m,1-v),M.push(l++)}u.push(M)}for(let b=0;b<n;b++)for(let M=0;M<t;M++){let v=u[b][M+1],y=u[b][M],T=u[b+1][M],S=u[b+1][M+1];(b!==0||a>0)&&f.push(v,y,S),(b!==n-1||c<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mm(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let s in n)e[s]=n[s]}return e}function mm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var fg={clone:hr,merge:Sn},jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ha=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Zx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,o=2*t-n;break;case zh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:a=e,c=2*n-t;break;case zh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,b=-h*g+2*h*x-h*p,M=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let T=0;T!==o;++T)r[T]=b*a[u+T]+M*a[l+T]+v*a[c+T]+y*a[d+T];return r}},wl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Al=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],b=f*h+p*2,M=d[b],v=d[b+1],y=e*h+p*2,T=u[y],S=u[y+1],m=Qx(n,t,M,T,s);r[p]=pg(m,x,v,S,g)}return r}};function pg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $x(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=$x(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),io(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case Uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;io(this.settings)&&(bm(this.settings.inTangents,e),bm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;io(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ob(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[h+p]||x!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=qs;var Qi=class extends Un{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ws;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var es=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="number";var Rl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)vn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ts=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Un{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ws;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ms.prototype.ValueTypeName="vector";var Po=class{constructor(e="",t=-1,n=[],s=jm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(t_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Jx(c);c=gm(c,1,u),l=gm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new es(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function e_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Co;case"quaternion":return ts;case"bool":case"boolean":return Qi;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function t_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=e_(i.type);if(i.times===void 0){let n=[],s=[];Zx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),io(i.settings)&&(t.settings={inTangents:ms(i.settings.inTangents,Float32Array),outTangents:ms(i.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_m(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_m(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _m(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mg=new Cl,Ri=class{constructor(e){this.manager=e!==void 0?e:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},Xh=class extends Error{constructor(e,t){super(e),this.response=t}},da=class extends Ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:s});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Xi[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,x=0,g=new ReadableStream({start(b){M();function M(){d.read().then(({done:v,value:y})=>{if(v)b.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,m=u.length;S<m;S++){let _=u[S];_.onProgress&&_.onProgress(T)}b.enqueue(y),M()}},v=>{b.error(v)})}}});return new Response(g)}else throw new Xh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Si.add(`file:${e}`,l);let u=Xi[e];delete Xi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Xi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Xi[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=new WeakMap,Pl=class extends Ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=qr.get(a);d===void 0&&(d=[],qr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=$r("img");function c(){u(),t&&t(this);let d=qr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Si.remove(`image:${e}`);let h=qr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ci=class extends Ri{constructor(e){super(e)}load(e,t,n,s){let r=new on,a=new Pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},sr=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Io=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dh=new it,ym=new N,vm=new N,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$c=new N,Qc=new vn,Mi=new N,Lo=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($c,Qc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Qc,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($c,Qc,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($c,Qc,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ps=new N,Mm=new de,Sm=new de,Qt=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,Sm),t.subVectors(Sm,Mm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kh=class extends fa{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rr=class extends sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},jh=class extends fa{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},ko=class extends sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends fa{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nh=new WeakMap,Do=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Nh.has(a)===!0?(s&&s(Nh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Nh.set(c,l),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=-90,Kr=1,pa=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Xr,Kr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Xr,Kr,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Xr,Kr,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Xr,Kr,e,t);o.layers=this.layers,this.add(o);let c=new Qt(Xr,Kr,e,t);c.layers=this.layers,this.add(c);let l=new Qt(Xr,Kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Il=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cd="\\[\\]\\.:\\/",n_=new RegExp("["+Cd+"]","g"),Pd="[^"+Cd+"]",i_="[^"+Cd.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",Pd),r_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),c_=new RegExp("^"+s_+r_+a_+o_+"$"),l_=["material","materials","bones","map"],el=["__proto__","constructor","prototype"],Jh=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(el.includes(n)||el.includes(t.objectIndex)||el.includes(s)||el.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Jh;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dT=new Float32Array(1);var Fd=class Fd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fd.prototype.isMatrix2=!0;var Zh=Fd;function Id(i,e,t,n){let s=u_(n);switch(t){case md:return i*e;case Ul:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case ws:return i*e*2/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case gd:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Xl:case jl:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Vo:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hu:case du:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pu:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wo:case gu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u_(i){switch(i){case On:case hd:return{byteLength:1,components:1};case xa:case dd:case pi:return{byteLength:2,components:1};case Nl:case Fl:return{byteLength:2,components:4};case fi:case Dl:case Pn:return{byteLength:4,components:1};case fd:case pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ug(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function d_(i){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let x=h[f],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,U_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sy=`#ifdef USE_ANISOTROPY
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
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,uy=`uniform sampler2D dfgLUT;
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
}`,hy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,py=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform float backgroundBlurriness;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define STANDARD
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
}`,Uv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 color;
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
}`,Wv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:b_,alphatest_pars_fragment:x_,aomap_fragment:__,aomap_pars_fragment:y_,batching_pars_vertex:v_,batching_vertex:M_,begin_vertex:S_,beginnormal_vertex:T_,bsdfs:w_,iridescence_fragment:A_,bumpmap_pars_fragment:E_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:P_,clipping_planes_vertex:I_,color_fragment:L_,color_pars_fragment:k_,color_pars_vertex:D_,color_vertex:N_,common:F_,defaultnormal_vertex:U_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:z_,emissivemap_pars_fragment:G_,colorspace_fragment:H_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:q_,envmap_pars_fragment:X_,envmap_pars_vertex:K_,envmap_physical_pars_fragment:sy,envmap_vertex:j_,fog_vertex:Y_,fog_pars_vertex:J_,fog_fragment:Z_,fog_pars_fragment:$_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:ey,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:ry,lights_toon_pars_fragment:ay,lights_phong_fragment:oy,lights_phong_pars_fragment:cy,lights_physical_fragment:ly,lights_physical_pars_fragment:uy,lights_fragment_begin:hy,lights_fragment_maps:dy,lights_fragment_end:fy,lightprobes_pars_fragment:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:xy,map_fragment:_y,map_pars_fragment:yy,map_particle_fragment:vy,map_particle_pars_fragment:My,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:wy,morphcolor_vertex:Ay,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ry,morphtarget_vertex:Cy,normal_fragment_begin:Py,normal_fragment_maps:Iy,normal_pars_fragment:Ly,normal_pars_vertex:ky,normal_vertex:Dy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:By,opaque_fragment:zy,packing:Gy,premultiplied_alpha_fragment:Hy,project_vertex:Vy,dithering_fragment:Wy,dithering_pars_fragment:qy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:jy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Jy,shadowmask_pars_fragment:Zy,skinbase_vertex:$y,skinning_pars_vertex:Qy,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:cv,uv_pars_vertex:lv,uv_vertex:uv,worldpos_vertex:hv,background_vert:dv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:bv,depth_vert:xv,depth_frag:_v,distance_vert:yv,distance_frag:vv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:Tv,linedashed_frag:wv,meshbasic_vert:Av,meshbasic_frag:Ev,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Iv,meshnormal_vert:Lv,meshnormal_frag:kv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Fv,meshphysical_frag:Uv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:zv,points_frag:Gv,shadow_vert:Hv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:qv},Yo=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:cr});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=an),new pa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pa(1,10,null),this._boxMesh=new je(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Su(i,e,t){return new Yo(i,{minFilter:Li,generateMipmaps:e,type:pi,colorSpace:An,depthBuffer:t})}function Ma(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:mn,blending:cr,depthTest:!1,depthWrite:!1})}function gg(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bg(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xv=256,xg=256,Kv=512,Bd=class{constructor(e){this._cubeMapGenerator=new Mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xo(6/r),16),Xv),o=Math.min(2*a,xg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Su(a,!1,!1),n.texture.minFilter=an);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===Ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xo(s),xg),Kv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Su(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jv(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ni={basic:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Sn([Pe.common,Pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Sn([Pe.lights,Pe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ni.physical={uniforms:Sn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var yu={r:0,b:0,g:0},Yv=new it,Og=new st;Og.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e,t,n,s,r){let a=new Ne(0),o=s===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let m=S.mapping;(m===rs||m===Ts||m===Fo||m===Uo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=e.get(S)}return S}function g(T){let S=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let _=T.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==_){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Bd(i)),m.renderTarget=p.fromTexture(S,_,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=_}return m.renderTarget.texture}function b(T){let S=!1,m=x(T);m===null?v(a,o):m&&m.isColor&&(v(m,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,S){let m=x(S);m&&m.isCubeTexture?(l===void 0&&(l=new je(new Zi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:hr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Og),l.material.toneMapped=ht.getTransfer(m.colorSpace)!==At,(u!==m||d!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new je(new sn(2,2),new Mn({name:"BackgroundMaterial",uniforms:hr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ht.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function v(T,S){T.getRGB(yu,Rd(i)),t.buffers.color.setClear(yu.r,yu.g,yu.b,S,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,v(a,o)},render:b,addToRenderList:M,dispose:y}}function Zv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(P,I,L,U,O){let V=!1,z=d(P,U,L,I);r!==z&&(r=z,l(r.object)),V=f(P,U,L,O),V&&p(P,U,L,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(P,I,L,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,I,L,U){let O=U.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let z=P.isInstancedMesh===!0?P.id:0,Z=V[z];Z===void 0&&(Z={},V[z]=Z);let H=Z[L.id];H===void 0&&(H={},Z[L.id]=H);let J=H[O];return J===void 0&&(J=h(c()),H[O]=J),J}function h(P){let I=[],L=[],U=[];for(let O=0;O<t;O++)I[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:U,object:P,attributes:{},index:null}}function f(P,I,L,U){let O=r.attributes,V=I.attributes,z=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let W=O[H],$=V[H];if($===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),W===void 0||W.attribute!==$||$&&W.data!==$.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function p(P,I,L,U){let O={},V=I.attributes,z=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let W=V[H];W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let $={};$.attribute=W,W&&W.data&&($.data=W.data),O[H]=$,z++}r.attributes=O,r.attributesNum=z,r.index=U}function x(){let P=r.newAttributes;for(let I=0,L=P.length;I<L;I++)P[I]=0}function g(P){b(P,0)}function b(P,I){let L=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;L[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),O[P]!==I&&(i.vertexAttribDivisor(P,I),O[P]=I)}function M(){let P=r.newAttributes,I=r.enabledAttributes;for(let L=0,U=I.length;L<U;L++)I[L]!==P[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function v(P,I,L,U,O,V,z){z===!0?i.vertexAttribIPointer(P,I,L,O,V):i.vertexAttribPointer(P,I,L,U,O,V)}function y(P,I,L,U){x();let O=U.attributes,V=L.getAttributes(),z=I.defaultAttributeValues;for(let Z in V){let H=V[Z];if(H.location>=0){let J=O[Z];if(J===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let W=J.normalized,$=J.itemSize,fe=e.get(J);if(fe===void 0)continue;let j=fe.buffer,re=fe.type,ge=fe.bytesPerElement,Ee=re===i.INT||re===i.UNSIGNED_INT||J.gpuType===Dl;if(J.isInterleavedBufferAttribute){let ue=J.data,ve=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,rt=J.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)b(H.location+we,ue.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let we=0;we<H.locationSize;we++)g(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,j);for(let we=0;we<H.locationSize;we++)v(H.location+we,$/H.locationSize,re,W,ve*ge,(rt+$/H.locationSize*we)*ge,Ee)}else{if(J.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)b(H.location+ue,J.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ue=0;ue<H.locationSize;ue++)g(H.location+ue);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ue=0;ue<H.locationSize;ue++)v(H.location+ue,$/H.locationSize,re,W,$*ge,$/H.locationSize*ue*ge,Ee)}}else if(z!==void 0){let W=z[Z];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(H.location,W);break;case 3:i.vertexAttrib3fv(H.location,W);break;case 4:i.vertexAttrib4fv(H.location,W);break;default:i.vertexAttrib1fv(H.location,W)}}}}M()}function T(){R();for(let P in n){let I=n[P];for(let L in I){let U=I[L];for(let O in U){let V=U[O];for(let z in V)u(V[z].object),delete V[z];delete U[O]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let L in I){let U=I[L];for(let O in U){let V=U[O];for(let z in V)u(V[z].object),delete V[z];delete U[O]}}delete n[P.id]}function m(P){for(let I in n){let L=n[I];for(let U in L){let O=L[U];if(O[P.id]===void 0)continue;let V=O[P.id];for(let z in V)u(V[z].object),delete V[z];delete O[P.id]}}}function _(P){for(let I in n){let L=n[I],U=P.isInstancedMesh===!0?P.id:0,O=L[U];if(O!==void 0){for(let V in O){let z=O[V];for(let Z in z)u(z[Z].object),delete z[Z];delete O[V]}delete L[U],Object.keys(L).length===0&&delete n[I]}}}function R(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function $v(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ti&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let _=m===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==On&&m!==Pn&&!_&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:b,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:T,samples:S}}function eM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,b=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,v=M*4,y=b.clippingState||null;c.value=y,y=u(p,h,v,f);for(let T=0;T!==v;++T)y[T]=t[T];b.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let b=f+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<b)&&(g=new Float32Array(b));for(let v=0,y=f;v!==x;++v,y+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var _g=256,tM=3,nM=20,Bg=256,zg=16,iM=3,sM=new N,rM=new Ne,va=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sM}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(rM));let g=new pa(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,Xo(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ts?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Su(e,!1,!1),n=Math.log2(e)-tM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Su(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aM(),this._integrationMaterial=oM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Bg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function aM(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bg}u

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
	`)}function oM(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zg}},`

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
	`)}function cM(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nM}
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
	`)}function lM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fo||f===Uo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Yo(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Fo||f===Uo,x=f===rs||f===Ts;if(p||x){let g=t.get(h),b=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==b)return n===null&&(n=new va(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return p&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new va(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Fo?h.mapping=rs:f===Uo&&(h.mapping=Ts),h}function c(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function uM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function hM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,b=0;if(g===void 0)return;let M=x!==null?x.count:g.count-1,v=g.count>=65535?sa:ia,y=new v(Math.ceil(M/3)*6,1),T=y.array;if(x!==null){let m=x.array;b=x.version;for(let _=0,R=0;_<M;_+=3){let w=m[_+0],P=m[_+1],I=m[_+2];T[R++]=w,T[R++]=P,T[R++]=P,T[R++]=I,T[R++]=I,T[R++]=w}}else{b=g.version;for(let m=0,_=0;m<M;m+=3){let R=m+0,w=m+1,P=m+2;T[_++]=R,T[_++]=w,T[_++]=w,T[_++]=P,T[_++]=P,T[_++]=R}}y.version=b;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function dM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function fM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pM(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*d),m=new uo(S,y,T,d);m.type=Pn,m.needsUpdate=!0;let _=v*4;for(let w=0;w<d;w++){let P=g[w],I=b[w],L=M[w],U=y*T*4*w;for(let O=0;O<P.count;O++){let V=O*_;f===!0&&(s.fromBufferAttribute(P,O),S[U+V+0]=s.x,S[U+V+1]=s.y,S[U+V+2]=s.z,S[U+V+3]=0),p===!0&&(s.fromBufferAttribute(I,O),S[U+V+4]=s.x,S[U+V+5]=s.y,S[U+V+6]=s.z,S[U+V+7]=0),x===!0&&(s.fromBufferAttribute(L,O),S[U+V+8]=s.x,S[U+V+9]=s.y,S[U+V+10]=s.z,S[U+V+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:m,size:new de(y,T)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function mM(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var gM={[sd]:"LINEAR_TONE_MAPPING",[rd]:"REINHARD_TONE_MAPPING",[ad]:"CINEON_TONE_MAPPING",[No]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[ld]:"NEUTRAL_TONE_MAPPING",[od]:"CUSTOM_TONE_MAPPING"};function bM(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Mt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let d=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new je(u,d),f=new is(-1,1,1,-1,0,1),p=null,x=null,g=!1,b,M=null,v=[],y=!1,T=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),c!==null&&c.setSize(S,m);for(let _=0;_<v.length;_++){let R=v[_];R.setSize&&R.setSize(S,m)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let m=a.width,_=a.height;v.length>0&&o===null&&(o=new En(m,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new En(m,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&v.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Ji(m,_),r===!0&&(l.format=ki,l.type=ur)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<v.length;w++){let P=v[w];P.setSize&&P.setSize(m,_),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(S,m){if(g||S.toneMapping===Ii&&v.length===0)return!1;if(M=m,m!==null){let _=m.width,R=m.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return y===!1&&S.setRenderTarget(a),b=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=b,g=!0;let m=performance.now(),_=(m-T)/1e3;T=m;let R=a,w=o;for(let P=0;P<v.length;P++){let I=v[P];I.enabled!==!1&&(I.render(S,w,R,_),I.needsSwap!==!1&&(R=w,w=w===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},ht.getTransfer(p)===At&&(d.defines.SRGB_TRANSFER="");let P=gM[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(h,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Gg=new on,Hg=new Ji(1,1),Vg=new bo(1),Wg=new uo,qg=new dl,Xg=new mo,yg=[],vg=[],Mg=new Float32Array(16),Sg=new Float32Array(9),Tg=new Float32Array(4);function Sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yg[s];if(r===void 0&&(r=new Float32Array(s),yg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wu(i,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function yM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function MM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Tg.set(n),i.uniformMatrix2fv(this.addr,!1,Tg),ln(t,n)}}function SM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Sg.set(n),i.uniformMatrix3fv(this.addr,!1,Sg),ln(t,n)}}function TM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Mg.set(n),i.uniformMatrix4fv(this.addr,!1,Mg),ln(t,n)}}function wM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function CM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Au(i){return i.version===0&&(i.compareFunction=vd,i.needsUpdate=!0),i}function kM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Au(Hg):r=Gg,t.setTexture2D(e||r,s)}function DM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qg,s)}function NM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Au(Vg):r=Xg,t.setTextureCube(e||r,s)}function FM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wg,s)}function UM(i){switch(i){case 5126:return xM;case 35664:return _M;case 35665:return yM;case 35666:return vM;case 35674:return MM;case 35675:return SM;case 35676:return TM;case 5124:case 35670:return wM;case 35667:case 35671:return AM;case 35668:case 35672:return EM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return FM}}function OM(i,e){i.uniform1fv(this.addr,e)}function BM(i,e){let t=Sa(e,this.size,2);i.uniform2fv(this.addr,t)}function zM(i,e){let t=Sa(e,this.size,3);i.uniform3fv(this.addr,t)}function GM(i,e){let t=Sa(e,this.size,4);i.uniform4fv(this.addr,t)}function HM(i,e){let t=Sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function VM(i,e){let t=Sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function WM(i,e){let t=Sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qM(i,e){i.uniform1iv(this.addr,e)}function XM(i,e){i.uniform2iv(this.addr,e)}function KM(i,e){i.uniform3iv(this.addr,e)}function jM(i,e){i.uniform4iv(this.addr,e)}function YM(i,e){i.uniform1uiv(this.addr,e)}function JM(i,e){i.uniform2uiv(this.addr,e)}function ZM(i,e){i.uniform3uiv(this.addr,e)}function $M(i,e){i.uniform4uiv(this.addr,e)}function QM(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Au(Hg):a=Gg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eS(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qg,r[a])}function tS(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Au(Vg):a=Xg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nS(i,e,t){let n=this.cache,s=e.length,r=wu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wg,r[a])}function iS(i){switch(i){case 5126:return OM;case 35664:return BM;case 35665:return zM;case 35666:return GM;case 35674:return HM;case 35675:return VM;case 35676:return WM;case 5124:case 35670:return qM;case 35667:case 35671:return XM;case 35668:case 35672:return KM;case 35669:case 35673:return jM;case 5125:return YM;case 36294:return JM;case 36295:return ZM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}var zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=UM(t.type)}},Gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iS(t.type)}},Hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function wg(i,e){i.seq.push(e),i.map[e.id]=e}function sS(i,e,t){let n=i.name,s=n.length;for(Ud.lastIndex=0;;){let r=Ud.exec(n),a=Ud.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){wg(t,l===void 0?new zd(o,i,e):new Gd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Hd(o),wg(t,d)),t=d}}}var ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);sS(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ag(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rS=37297,aS=0;function oS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eg=new st;function cS(i){ht._getMatrix(Eg,ht.workingColorSpace,i);let e=`mat3( ${Eg.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+oS(i.getShaderSource(e),o)}else return r}function lS(i,e){let t=cS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uS={[sd]:"Linear",[rd]:"Reinhard",[ad]:"Cineon",[No]:"ACESFilmic",[cd]:"AgX",[ld]:"Neutral",[od]:"Custom"};function hS(i,e){let t=uS[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new N;function dS(){ht.getLuminanceCoefficients(vu);let i=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function pS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jo(i){return i!==""}function Cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(i){return i.replace(gS,bS)}function bS(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vd(t)}var xS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(i){return i.replace(xS,_S)}function _S(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lg(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yS={[or]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function vS(i){return yS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MS={[Ts]:"ENVMAP_MODE_REFRACTION"};function SS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TS={[id]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Xm]:"ENVMAP_BLENDING_ADD"};function wS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":TS[i.combine]||"ENVMAP_BLENDING_NONE"}function AS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=vS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=SS(t),d=wS(t),h=fS(t),f=pS(r),p=s.createProgram(),x,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),g.length>0&&(g+=`
`)):(x=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),g=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ii?hS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,lS("linearToOutputTexel",t.outputColorSpace),dS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=Vd(a),a=Cg(a,t),a=Pg(a,t),o=Vd(o),o=Cg(o,t),o=Pg(o,t),a=Ig(a),o=Ig(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=b+x+a,v=b+g+o,y=Ag(s,s.VERTEX_SHADER,M),T=Ag(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",U=P.trim(),O=I.trim(),V=L.trim(),z=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let H=Rg(s,y,"vertex"),J=Rg(s,T,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+H+`
`+J)}else U!==""?qe("WebGLProgram: Program Info Log:",U):(O===""||V==="")&&(Z=!1);Z&&(w.diagnostics={runnable:z,programLog:U,vertexShader:{log:O,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(y),s.deleteShader(T),m=new ya(s,p),_=mS(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,rS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var ES=0,Wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qd(e),t.set(e,n)),n}},qd=class{constructor(e){this.id=ES++,this.code=e,this.usedTimes=0}};function RS(i){return i===ws||i===Vo||i===Wo}function CS(i,e,t,n,s,r){let a=new ho,o=new Wd,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,_,R,w,P,I){let L=w.fog,U=P.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||O,V),Z=h[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&qe("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=J!==void 0?J.length:0,$=0;U.morphAttributes.position!==void 0&&($=1),U.morphAttributes.normal!==void 0&&($=2),U.morphAttributes.color!==void 0&&($=3);let fe,j,re,ge;if(Z){let Ce=Ni[Z];fe=Ce.vertexShader,j=Ce.fragmentShader}else{fe=m.vertexShader,j=m.fragmentShader;let Ce=o.getVertexShaderStage(m),lt=o.getFragmentShaderStage(m);o.update(m,Ce,lt),re=Ce.id,ge=lt.id}let Ee=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),ve=P.isInstancedMesh===!0,rt=P.isBatchedMesh===!0,we=!!m.map,ke=!!m.matcap,Ve=!!z,ee=Ve&&z.isPMREMTexture===!0,le=!!m.aoMap,he=!!m.lightMap,Le=!!m.bumpMap&&m.wireframe===!1,me=!!m.normalMap,$e=!!m.displacementMap,ze=!!m.emissiveMap,at=!!m.metalnessMap,ft=!!m.roughnessMap,Tt=m.anisotropy>0,B=m.clearcoat>0,en=m.diffuseRoughness>0,pt=m.dispersion>0,Lt=m.retroreflectivity>0,be=m.iridescence>0,Jt=m.sheen>0,Ye=m.transmission>0,nt=Tt&&!!m.anisotropyMap,C=B&&!!m.clearcoatMap,A=B&&!!m.clearcoatNormalMap,q=B&&!!m.clearcoatRoughnessMap,ae=en&&!!m.diffuseRoughnessMap,se=be&&!!m.iridescenceMap,xe=be&&!!m.iridescenceThicknessMap,Me=Jt&&!!m.sheenColorMap,ne=Jt&&!!m.sheenRoughnessMap,ie=!!m.specularMap,ye=!!m.specularColorMap,Fe=!!m.specularIntensityMap,D=Ye&&!!m.transmissionMap,te=Ye&&!!m.thicknessMap,oe=!!m.gradientMap,pe=!!m.alphaMap,Ae=m.alphaTest>0,Re=!!m.alphaHash,Qe=!!m.extensions,ce=Ii;m.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ct=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,We={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:fe,fragmentShader:j,defines:m.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:rt,batchingColor:rt&&P._colorsTexture!==null,instancing:ve,instancingColor:ve&&P.instanceColor!==null,instancingMorph:ve&&P.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:ke,envMap:Ve,envMapMode:Ve&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?ct.length-1:null,envMapSize:ee?ct[0].width:null,aoMap:le,lightMap:he,bumpMap:Le,normalMap:me,displacementMap:$e,emissiveMap:ze,normalMapObjectSpace:me&&m.normalMapType===Jm,normalMapTangentSpace:me&&m.normalMapType===bu,packedNormalMap:me&&m.normalMapType===bu&&RS(m.normalMap.format),metalnessMap:at,roughnessMap:ft,anisotropy:Tt,anisotropyMap:nt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:en,diffuseRoughnessMap:ae,dispersion:pt,retroreflection:Lt,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:Jt,sheenColorMap:Me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ye,specularIntensityMap:Fe,transmission:Ye,transmissionMap:D,thicknessMap:te,gradientMap:oe,opaque:m.transparent===!1&&m.blending===ga&&m.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ae,alphaHash:Re,combine:m.combine,mapUv:we&&f(m.map.channel),aoMapUv:le&&f(m.aoMap.channel),lightMapUv:he&&f(m.lightMap.channel),bumpMapUv:Le&&f(m.bumpMap.channel),normalMapUv:me&&f(m.normalMap.channel),displacementMapUv:$e&&f(m.displacementMap.channel),emissiveMapUv:ze&&f(m.emissiveMap.channel),metalnessMapUv:at&&f(m.metalnessMap.channel),roughnessMapUv:ft&&f(m.roughnessMap.channel),anisotropyMapUv:nt&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(m.sheenRoughnessMap.channel),specularMapUv:ie&&f(m.specularMap.channel),specularColorMapUv:ye&&f(m.specularColorMap.channel),specularIntensityMapUv:Fe&&f(m.specularIntensityMap.channel),transmissionMapUv:D&&f(m.transmissionMap.channel),thicknessMapUv:te&&f(m.thicknessMap.channel),alphaMapUv:pe&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(me||Tt),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(we||pe),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&me===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:$,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&ht.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:ze&&m.emissiveMap.isVideoTexture===!0&&ht.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===fn,flipSided:m.side===mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&m.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function x(m){let _=[];if(m.shaderID?_.push(m.shaderID):(_.push(m.customVertexShaderID),_.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)_.push(R),_.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(g(_,m),b(_,m)),_.push(m.customProgramCacheKey),_.join()}function g(m,_){m.push(_.precision),m.push(_.outputColorSpace),m.push(_.envMapMode),m.push(_.envMapPMREM),m.push(_.envMapMaxLod),m.push(_.envMapSize),m.push(_.mapUv),m.push(_.alphaMapUv),m.push(_.lightMapUv),m.push(_.aoMapUv),m.push(_.bumpMapUv),m.push(_.normalMapUv),m.push(_.displacementMapUv),m.push(_.emissiveMapUv),m.push(_.metalnessMapUv),m.push(_.roughnessMapUv),m.push(_.anisotropyMapUv),m.push(_.clearcoatMapUv),m.push(_.clearcoatNormalMapUv),m.push(_.clearcoatRoughnessMapUv),m.push(_.diffuseRoughnessMapUv),m.push(_.iridescenceMapUv),m.push(_.iridescenceThicknessMapUv),m.push(_.sheenColorMapUv),m.push(_.sheenRoughnessMapUv),m.push(_.specularMapUv),m.push(_.specularColorMapUv),m.push(_.specularIntensityMapUv),m.push(_.transmissionMapUv),m.push(_.thicknessMapUv),m.push(_.combine),m.push(_.fogExp2),m.push(_.sizeAttenuation),m.push(_.morphTargetsCount),m.push(_.numSunLights),m.push(_.numDirLights),m.push(_.numPointLights),m.push(_.numSpotLights),m.push(_.numSpotLightMaps),m.push(_.numHemiLights),m.push(_.numRectAreaLights),m.push(_.numSunLightShadows),m.push(_.numDirLightShadows),m.push(_.numPointLightShadows),m.push(_.numSpotLightShadows),m.push(_.numSpotLightShadowsWithMaps),m.push(_.numLightProbeGrids),m.push(_.shadowMapType),m.push(_.toneMapping),m.push(_.numClippingPlanes),m.push(_.numClipIntersection),m.push(_.depthPacking)}function b(m,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let _=h[m.type],R;if(_){let w=Ni[_];R=fg.clone(w.uniforms)}else R=m.uniforms;return R}function v(m,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new AS(i,_,m,s),l.push(R),u.set(_,R)),R}function y(m){if(--m.usedTimes===0){let _=l.indexOf(m);l[_]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:S}}function PS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function IS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,x,g,b){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:b},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=a(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=g,M.group=b),e++,M}function c(h,f,p,x,g,b,M){M.reversedDepth===!0&&(g=-g);let v=o(h,f,p,x,g,b);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(h,f,p,x,g,b){let M=o(h,f,p,x,g,b);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||IS),n.length>1&&n.sort(f||kg),s.length>1&&s.sort(f||kg)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function LS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dg,i.set(n,[a])):s>=r.length?(a=new Dg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ne};break;case"SpotLight":t={position:new N,direction:new N,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function DS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var NS=0;function FS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function US(i){let e=new kS,t=DS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new it,a=new it;function o(l){let u=0,d=0,h=0,f=0,p=0,x=0,g=0,b=0,M=0,v=0,y=0,T=0,S=0,m=0,_=0,R=0;l.sort(FS);for(let P=0,I=l.length;P<I;P++){let L=l[P],U=L.color,O=L.intensity,V=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ws?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*O,d+=U.g*O,h+=U.b*O;else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,J=t.get(L);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=z;let W=H.getViewportCount();for(let $=0;$<W;$++)n.sunShadowMatrix[x+$]=H.getMatrix($),n.sunShadowCascade[x+$]=H._cascadeData[$];x+=W,p++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,J=t.get(L);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=Z,g++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(U).multiplyScalar(O),Z.distance=V,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[M]=Z;let H=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,H.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[M]=H.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=z,m++}M++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(U).multiplyScalar(O),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=Z,v++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let H=L.shadow,J=t.get(L);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,n.pointShadow[b]=J,n.pointShadowMap[b]=z,n.pointShadowMatrix[b]=L.shadow.matrix,S++}n.point[b]=Z,b++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(O),Z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[y]=Z,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==b||w.spotLength!==M||w.rectAreaLength!==v||w.hemiLength!==y||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==m||w.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=v,n.point.length=b,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,w.sunLength=f,w.directionalLength=g,w.pointLength=b,w.spotLength=M,w.rectAreaLength=v,w.hemiLength=y,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=m,w.numSpotMaps=_,n.version=NS++)}function c(l,u){let d=0,h=0,f=0,p=0,x=0,g=0,b=u.matrixWorldInverse;for(let M=0,v=l.length;M<v;M++){let y=l[M];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(b),d++}else if(y.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(b),h++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(b),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(b),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(b),a.identity(),r.copy(y.matrixWorld),r.premultiply(b),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(b),f++}else if(y.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(b),g++}}}return{setup:o,setupView:c,state:n}}function Ng(i){let e=new US(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function OS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ng(i),e.set(s,[o])):r>=a.length?(o=new Ng(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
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
}`,GS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],HS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Fg=new it,Ko=new N,Od=new N;function VS(i,e,t){let n=new _s,s=new de,r=new de,a=new bt,o=new ha,c=new Sl,l={},u=t.maxTextureSize,d={[Pi]:mn,[mn]:Pi,[fn]:fn},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:BS,fragmentShader:zS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let b=this.type;this.render=function(S,m,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Am&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(cr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=b!==this.type;L&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=S.length;U<O;U++){let V=S[U],z=V.shadow;if(z===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ma){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new En(s.x,s.y,{format:ws,type:pi,minFilter:an,magFilter:an,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Ji(s.x,s.y,Pn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot}else V.isPointLight?(z.map=new Yo(s.x),z.map.depthTexture=new bo(s.x,fi)):(z.map=new En(s.x,s.y),z.map.depthTexture=new Ji(s.x,s.y,fi)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=wi,this.type===or?(z.map.depthTexture.compareFunction=H?yd:_d,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,_);let W=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let $=0;$<J;$++){let fe=z.getCamera($);if(V.isPointLight){let j=z.camera,re=z.matrix,ge=V.distance||j.far;ge!==j.far&&(j.far=ge,j.updateProjectionMatrix()),Ko.setFromMatrixPosition(V.matrixWorld),j.position.copy(Ko),Od.copy(j.position),Od.add(GS[$]),j.up.copy(HS[$]),j.lookAt(Od),j.updateMatrixWorld(),re.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Fg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Fg,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,$),i.clear();else{$===0&&(i.setRenderTarget(z.map),i.clear());let j=z.getViewport($);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),I.viewport(a)}n=z.getFrustum($),y(m,_,fe,V,W,this.type)}z.isPointLightShadow!==!0&&this.type===ma&&M(z,_),z.needsUpdate=!1}b=this.type,g.needsUpdate=!1,i.setRenderTarget(R,w,P)};function M(S,m){let _=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(s.x,s.y,{format:ws,type:pi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,_,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,_,f,x,null)}function v(S,m,_,R){let w=null,P=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=_.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=w.uuid,L=m.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let O=U[L];O===void 0&&(O=w.clone(),U[L]=O,m.addEventListener("dispose",T)),w=O}if(w.visible=m.visible,w.wireframe=m.wireframe,R===ma?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:d[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=_}return w}function y(S,m,_,R,w,P){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ma)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let V=U.groups;for(let z=0,Z=V.length;z<Z;z++){let H=V[z],J=O[H.materialIndex];if(J&&J.visible){let W=v(S,J,R,P);S.onBeforeShadow(i,S,m,_,U,W,H),i.renderBufferDirect(_,null,U,W,S,H),S.onAfterShadow(i,S,m,_,U,W,H)}}}else if(O.visible){let V=v(S,O,R,P);S.onBeforeShadow(i,S,m,_,U,V,null),i.renderBufferDirect(_,null,U,V,S,null),S.onAfterShadow(i,S,m,_,U,V,null)}}let L=S.children;for(let U=0,O=L.length;U<O;U++)y(L[U],m,_,R,w,P)}function T(S){S.target.removeEventListener("dispose",T);for(let _ in l){let R=l[_],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function WS(i,e){function t(){let D=!1,te=new bt,oe=null,pe=new bt(0,0,0,0);return{setMask:function(Ae){oe!==Ae&&!D&&(i.colorMask(Ae,Ae,Ae,Ae),oe=Ae)},setLocked:function(Ae){D=Ae},setClear:function(Ae,Re,Qe,ce,ct){ct===!0&&(Ae*=ce,Re*=ce,Qe*=ce),te.set(Ae,Re,Qe,ce),pe.equals(te)===!1&&(i.clearColor(Ae,Re,Qe,ce),pe.copy(te))},reset:function(){D=!1,oe=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,oe=null,pe=null,Ae=null;return{setReversed:function(Re){if(te!==Re){let Qe=e.get("EXT_clip_control");Re?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),te=Re;let ce=Ae;Ae=null,this.setClear(ce)}},getReversed:function(){return te},setTest:function(Re){Re?ue(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!D&&(i.depthMask(Re),oe=Re)},setFunc:function(Re){if(te&&(Re=ag[Re]),pe!==Re){switch(Re){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Re}},setLocked:function(Re){D=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,te&&(Re=1-Re),i.clearDepth(Re))},reset:function(){D=!1,oe=null,pe=null,Ae=null,te=!1}}}function s(){let D=!1,te=null,oe=null,pe=null,Ae=null,Re=null,Qe=null,ce=null,ct=null;return{setTest:function(We){D||(We?ue(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(We){te!==We&&!D&&(i.stencilMask(We),te=We)},setFunc:function(We,Ce,lt){(oe!==We||pe!==Ce||Ae!==lt)&&(i.stencilFunc(We,Ce,lt),oe=We,pe=Ce,Ae=lt)},setOp:function(We,Ce,lt){(Re!==We||Qe!==Ce||ce!==lt)&&(i.stencilOp(We,Ce,lt),Re=We,Qe=Ce,ce=lt)},setLocked:function(We){D=We},setClear:function(We){ct!==We&&(i.clearStencil(We),ct=We)},reset:function(){D=!1,te=null,oe=null,pe=null,Ae=null,Re=null,Qe=null,ce=null,ct=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],x=null,g=!1,b=null,M=null,v=null,y=null,T=null,S=null,m=null,_=new Ne(0,0,0),R=0,w=!1,P=null,I=null,L=null,U=null,O=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2);let J=null,W={},$=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),j=new bt().fromArray($),re=new bt().fromArray(fe);function ge(D,te,oe,pe){let Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(D,Re),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<oe;Qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(te+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}let Ee={};Ee[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Yr),me(!1),$e($h),ue(i.CULL_FACE),he(cr);function ue(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ve(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function rt(D,te){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===te&&h[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),h[i.DRAW_FRAMEBUFFER]=te,h[i.READ_FRAMEBUFFER]=te,!0):h[D]===te?!1:(i.bindFramebuffer(D,te),h[D]=te,!0)}function we(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function ke(D,te){let oe=p,pe=!1;if(D){oe=f.get(te),oe===void 0&&(oe=[],f.set(te,oe));let Ae=D.textures;if(oe.length!==Ae.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Qe=Ae.length;Re<Qe;Re++)oe[Re]=i.COLOR_ATTACHMENT0+Re;oe.length=Ae.length,pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(oe)}function Ve(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ee={[lr]:i.FUNC_ADD,[Rm]:i.FUNC_SUBTRACT,[Cm]:i.FUNC_REVERSE_SUBTRACT};ee[Pm]=i.MIN,ee[Im]=i.MAX;let le={[Lm]:i.ZERO,[km]:i.ONE,[Dm]:i.SRC_COLOR,[td]:i.SRC_ALPHA,[zm]:i.SRC_ALPHA_SATURATE,[Om]:i.DST_COLOR,[Fm]:i.DST_ALPHA,[Nm]:i.ONE_MINUS_SRC_COLOR,[nd]:i.ONE_MINUS_SRC_ALPHA,[Bm]:i.ONE_MINUS_DST_COLOR,[Um]:i.ONE_MINUS_DST_ALPHA,[Gm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Wm]:i.ONE_MINUS_CONSTANT_ALPHA};function he(D,te,oe,pe,Ae,Re,Qe,ce,ct,We){if(D===cr){g===!0&&(ve(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),D!==Em){if(D!==b||We!==w){if((M!==lr||T!==lr)&&(i.blendEquation(i.FUNC_ADD),M=lr,T=lr),We)switch(D){case ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}v=null,y=null,S=null,m=null,_.set(0,0,0),R=0,b=D,w=We}return}Ae=Ae||te,Re=Re||oe,Qe=Qe||pe,(te!==M||Ae!==T)&&(i.blendEquationSeparate(ee[te],ee[Ae]),M=te,T=Ae),(oe!==v||pe!==y||Re!==S||Qe!==m)&&(i.blendFuncSeparate(le[oe],le[pe],le[Re],le[Qe]),v=oe,y=pe,S=Re,m=Qe),(ce.equals(_)===!1||ct!==R)&&(i.blendColor(ce.r,ce.g,ce.b,ct),_.copy(ce),R=ct),b=D,w=!1}function Le(D,te){D.side===fn?ve(i.CULL_FACE):ue(i.CULL_FACE);let oe=D.side===mn;te&&(oe=!oe),me(oe),D.blending===ga&&D.transparent===!1?he(cr):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),at(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function $e(D){D!==Tm?(ue(i.CULL_FACE),D!==I&&(D===$h?i.cullFace(i.BACK):D===wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),I=D}function ze(D){D!==L&&(z&&i.lineWidth(D),L=D)}function at(D,te,oe){D?(ue(i.POLYGON_OFFSET_FILL),(U!==te||O!==oe)&&(U=te,O=oe,a.getReversed()&&(te=-te,oe=-oe),i.polygonOffset(te,oe))):ve(i.POLYGON_OFFSET_FILL)}function ft(D){D?ue(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Tt(D){D===void 0&&(D=i.TEXTURE0+V-1),J!==D&&(i.activeTexture(D),J=D)}function B(D,te,oe){oe===void 0&&(J===null?oe=i.TEXTURE0+V-1:oe=J);let pe=W[oe];pe===void 0&&(pe={type:void 0,texture:void 0},W[oe]=pe),(pe.type!==D||pe.texture!==te)&&(J!==oe&&(i.activeTexture(oe),J=oe),i.bindTexture(D,te||Ee[D]),pe.type=D,pe.texture=te)}function en(){let D=W[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function be(){try{i.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function se(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function xe(D,te){d[D]!==te&&(i.pixelStorei(D,te),d[D]=te)}function Me(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function ne(D){re.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function ie(D,te){let oe=l.get(te);oe===void 0&&(oe=new WeakMap,l.set(te,oe));let pe=oe.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,pe,pe),oe.set(D,pe))}function ye(D,te,oe){let Ae=l.get(te).get(D);c[Ae]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,oe),c[Ae]=oe)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,W={},h={},c={},f=new WeakMap,p=[],x=null,g=!1,b=null,M=null,v=null,y=null,T=null,S=null,m=null,_=new Ne(0,0,0),R=0,w=!1,P=null,I=null,L=null,U=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:ve,bindFramebuffer:rt,getBoundFramebuffer:we,drawBuffers:ke,useProgram:Ve,setBlending:he,setMaterial:Le,setFlipSided:me,setCullFace:$e,setLineWidth:ze,setPolygonOffset:at,setScissorTest:ft,activeTexture:Tt,bindTexture:B,unbindTexture:en,compressedTexImage2D:pt,compressedTexImage3D:Lt,texImage2D:q,texImage3D:ae,pixelStorei:xe,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:ye,texStorage2D:C,texStorage3D:A,texSubImage2D:be,texSubImage3D:Jt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:nt,scissor:Me,viewport:ne,reset:Fe}}function qS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(C,A){return g?new OffscreenCanvas(C,A):$r("canvas")}function M(C,A,q){let ae=1,se=nt(C);if((se.width>q||se.height>q)&&(ae=q/Math.max(se.width,se.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(ae*se.width),Me=Math.floor(ae*se.height);h===void 0&&(h=b(xe,Me));let ne=A?b(xe,Me):h;return ne.width=xe,ne.height=Me,ne.getContext("2d").drawImage(C,0,0,xe,Me),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+Me+")."),ne}else return"data"in C&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function v(C){return C.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,A,q,ae,se,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;ae&&(Me=e.get("EXT_texture_norm16"),Me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=A;if(A===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.R16_EXT),q===i.SHORT&&Me&&(ne=Me.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RG16_EXT),q===i.SHORT&&Me&&(ne=Me.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGB16_EXT),q===i.SHORT&&Me&&(ne=Me.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),A===i.RGBA){let ie=xe?co:ht.getTransfer(se);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=ie===At?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Me&&(ne=Me.RGBA16_EXT),q===i.SHORT&&Me&&(ne=Me.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(C,A){let q;return C?A===null||A===fi||A===ur?q=i.DEPTH24_STENCIL8:A===Pn?q=i.DEPTH32F_STENCIL8:A===xa&&(q=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===ur?q=i.DEPTH_COMPONENT24:A===Pn?q=i.DEPTH_COMPONENT32F:A===xa&&(q=i.DEPTH_COMPONENT16),q}function _(C,A){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function R(C){let A=new WeakRef(C);n.get(C).__ref=A,p.add(A),x.register(C,A,A)}function w(C){let A=n.get(C).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function P(C){L(C.target)}function I(C){U(C.target)}function L(C){C.removeEventListener("dispose",P),w(C),V(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function U(C){C.removeEventListener("dispose",I),w(C),Z(C)}function O(){for(let C of p){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):L(A))}p.clear(),d.clear()}function V(C){let A=n.get(C);if(A.__webglInit===void 0)return;let q=C.source,ae=f.get(q);if(ae){let se=ae[A.__cacheKey];se.usedTimes--,se.usedTimes===0&&z(C),Object.keys(ae).length===0&&f.delete(q)}n.remove(C)}function z(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let q=C.source,ae=f.get(q);delete ae[A.__cacheKey],a.memory.textures--}function Z(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let xe=0;xe<A.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(A.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)i.deleteFramebuffer(A.__webglFramebuffer[se]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ae=C.textures;for(let se=0,xe=ae.length;se<xe;se++){let Me=n.get(ae[se]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(ae[se])}n.remove(C)}let H=0;function J(){H=0}function W(){return H}function $(C){H=C}function fe(){let C=H;return C>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function j(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function re(C,A){let q=n.get(C);if(C.isVideoTexture&&Jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ae=C.image;if(ae===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,C,A);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function ge(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){he(q,C,A);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Ee(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){he(q,C,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function ue(C,A){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Le(q,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let ve={[Ti]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},rt={[Ot]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},we={[$m]:i.NEVER,[vd]:i.ALWAYS,[Qm]:i.LESS,[_d]:i.LEQUAL,[eg]:i.EQUAL,[yd]:i.GEQUAL,[tg]:i.GREATER,[ng]:i.NOTEQUAL};function ke(C,A){let q=A.magFilter,ae=A.minFilter;if(A.type===Pn&&A.format!==wi&&A.format!==ki&&e.has("OES_texture_float_linear")===!1&&((q!==Ot||ae!==Ot&&ae!==ba)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ot,ae=ae!==Ot&&ae!==an&&A.mipmaps.length>0?ba:Ot),i.texParameteri(C,i.TEXTURE_WRAP_S,ve[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ve[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ve[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,rt[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,rt[ae]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,we[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ot||A.minFilter!==Oo&&A.minFilter!==Li||A.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ve(C,A){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",P),R(A));let ae=A.source,se=f.get(ae);se===void 0&&(se={},f.set(ae,se));let xe=j(A);if(xe!==C.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[xe].usedTimes++;let Me=se[C.__cacheKey];Me!==void 0&&(se[C.__cacheKey].usedTimes--,Me.usedTimes===0&&z(A)),C.__cacheKey=xe,C.__webglTexture=se[xe].texture}return q}function ee(C,A,q){return Math.floor(Math.floor(C/q)/A)}function le(C,A,q,ae){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,ae,A.data);else{xe.sort((Fe,D)=>Fe.start-D.start);let Me=0;for(let Fe=1;Fe<xe.length;Fe++){let D=xe[Me],te=xe[Fe],oe=D.start+D.count,pe=ee(te.start,A.width,4),Ae=ee(D.start,A.width,4);te.start<=oe+1&&pe===Ae&&ee(te.start+te.count-1,A.width,4)===pe?D.count=Math.max(D.count,te.start+te.count-D.start):(++Me,xe[Me]=te)}xe.length=Me+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Fe=0,D=xe.length;Fe<D;Fe++){let te=xe[Fe],oe=Math.floor(te.start/4),pe=Math.ceil(te.count/4),Ae=oe%A.width,Re=Math.floor(oe/A.width),Qe=pe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Re,Qe,ce,q,ae,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function he(C,A,q){let ae=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=i.TEXTURE_3D);let se=Ve(C,A),xe=A.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+q);let Me=n.get(xe);if(xe.version!==Me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ce=ht.getPrimaries(ht.workingColorSpace),ct=A.colorSpace===as?null:ht.getPrimaries(A.colorSpace),We=A.colorSpace===as||ce===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=M(A.image,!1,s.maxTextureSize);ie=Ye(A,ie);let ye=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),D=S(A.internalFormat,ye,Fe,A.normalized,A.colorSpace,A.isVideoTexture);ke(ae,A);let te,oe=A.mipmaps,pe=A.isVideoTexture!==!0,Ae=Me.__version===void 0||se===!0,Re=xe.dataReady,Qe=_(A,ie);if(A.isDepthTexture)D=m(A.format===ki,A.type),Ae&&(pe?t.texStorage2D(i.TEXTURE_2D,1,D,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,ye,Fe,null));else if(A.isDataTexture)if(oe.length>0){pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Qe,D,oe[0].width,oe[0].height);for(let ce=0,ct=oe.length;ce<ct;ce++)te=oe[ce],pe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,ye,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ce,D,te.width,te.height,0,ye,Fe,te.data);A.generateMipmaps=!1}else pe?(Ae&&t.texStorage2D(i.TEXTURE_2D,Qe,D,ie.width,ie.height),Re&&le(A,ie,ye,Fe)):t.texImage2D(i.TEXTURE_2D,0,D,ie.width,ie.height,0,ye,Fe,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,D,oe[0].width,oe[0].height,ie.depth);for(let ce=0,ct=oe.length;ce<ct;ce++)if(te=oe[ce],A.format!==ti)if(ye!==null)if(pe){if(Re)if(A.layerUpdates.size>0){let We=Id(te.width,te.height,A.format,A.type);for(let Ce of A.layerUpdates){let lt=te.data.subarray(Ce*We/te.data.BYTES_PER_ELEMENT,(Ce+1)*We/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ce,te.width,te.height,1,ye,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,ye,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,D,te.width,te.height,ie.depth,0,te.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,ye,Fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,D,te.width,te.height,ie.depth,0,ye,Fe,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Qe,D,oe[0].width,oe[0].height);for(let ce=0,ct=oe.length;ce<ct;ce++)te=oe[ce],A.format!==ti?ye!==null?pe?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,ye,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,D,te.width,te.height,0,te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,ye,Fe,te.data):t.texImage2D(i.TEXTURE_2D,ce,D,te.width,te.height,0,ye,Fe,te.data)}else if(A.isDataArrayTexture)if(pe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,D,ie.width,ie.height,ie.depth),Re)if(A.layerUpdates.size>0){let ce=Id(ie.width,ie.height,A.format,A.type);for(let ct of A.layerUpdates){let We=ie.data.subarray(ct*ce/ie.data.BYTES_PER_ELEMENT,(ct+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ie.width,ie.height,1,ye,Fe,We)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,ye,Fe,ie.data);else if(A.isData3DTexture)pe?(Ae&&t.texStorage3D(i.TEXTURE_3D,Qe,D,ie.width,ie.height,ie.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,ye,Fe,ie.data);else if(A.isFramebufferTexture){if(Ae)if(pe)t.texStorage2D(i.TEXTURE_2D,Qe,D,ie.width,ie.height);else{let ce=ie.width,ct=ie.height;for(let We=0;We<Qe;We++)t.texImage2D(i.TEXTURE_2D,We,D,ce,ct,0,ye,Fe,null),ce>>=1,ct>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==ce){ce.appendChild(ie),d.add(A),ce.onpaint=lt=>{let tn=lt.changedElements;for(let ai of d)tn.includes(ai.image)&&(ai.needsUpdate=!0)},ce.requestPaint();return}let ct;try{ct=ce.getElementImageDefaultSize(ie)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ce.requestPaint();return}let We=Math.ceil(ct.width),Ce=Math.ceil(ct.height);if(We===0||Ce===0)return;(Ae||C.__width!==We||C.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=We,C.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:We,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(pe&&Ae){let ce=nt(oe[0]);t.texStorage2D(i.TEXTURE_2D,Qe,D,ce.width,ce.height)}for(let ce=0,ct=oe.length;ce<ct;ce++)te=oe[ce],pe?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ye,Fe,te):t.texImage2D(i.TEXTURE_2D,ce,D,ye,Fe,te);A.generateMipmaps=!1}else if(pe){if(Ae){let ce=nt(ie);t.texStorage2D(i.TEXTURE_2D,Qe,D,ce.width,ce.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,D,ye,Fe,ie);v(A)&&A.mipmapsAutoUpdate===!0&&y(ae),Me.__version=xe.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Le(C,A,q){if(A.image.length!==6)return;let ae=Ve(C,A),se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let xe=n.get(se);if(se.version!==xe.__version||ae===!0){t.activeTexture(i.TEXTURE0+q);let Me=ht.getPrimaries(ht.workingColorSpace),ne=A.colorSpace===as?null:ht.getPrimaries(A.colorSpace),ie=A.colorSpace===as||Me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Fe=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Ce=0;Ce<6;Ce++)!ye&&!Fe?D[Ce]=M(A.image[Ce],!0,s.maxCubemapSize):D[Ce]=Fe?A.image[Ce].image:A.image[Ce],D[Ce]=Ye(A,D[Ce]);let te=D[0],oe=r.convert(A.format,A.colorSpace),pe=r.convert(A.type),Ae=S(A.internalFormat,oe,pe,A.normalized,A.colorSpace),Re=A.isVideoTexture!==!0,Qe=xe.__version===void 0||ae===!0,ce=se.dataReady,ct=_(A,te);ke(i.TEXTURE_CUBE_MAP,A);let We;if(A.isDepthTexture){if(Ae=m(A.format===ki,A.type),Qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,te.width,te.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,te.width,te.height,0,oe,pe,null)}else if(ye){Re&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ae,te.width,te.height);for(let Ce=0;Ce<6;Ce++){We=D[Ce].mipmaps;for(let lt=0;lt<We.length;lt++){let tn=We[lt];A.format!==ti?oe!==null?Re?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,tn.width,tn.height,oe,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Ae,tn.width,tn.height,0,tn.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,tn.width,tn.height,oe,pe,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Ae,tn.width,tn.height,0,oe,pe,tn.data)}}}else{if(We=A.mipmaps,Re&&Qe){We.length>0&&ct++;let Ce=nt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Fe){Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,D[Ce].width,D[Ce].height,oe,pe,D[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,D[Ce].width,D[Ce].height,0,oe,pe,D[Ce].data);for(let lt=0;lt<We.length;lt++){let ai=We[lt].image[Ce].image;Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,ai.width,ai.height,oe,pe,ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Ae,ai.width,ai.height,0,oe,pe,ai.data)}}else{Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,oe,pe,D[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,oe,pe,D[Ce]);for(let lt=0;lt<We.length;lt++){let tn=We[lt];Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,oe,pe,tn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Ae,oe,pe,tn.image[Ce])}}}v(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xe.__version=se.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function me(C,A,q,ae,se,xe){let Me=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),ie=S(q.internalFormat,Me,ne,q.normalized,q.colorSpace),ye=n.get(A),Fe=n.get(q);if(Fe.__renderTarget=A,!ye.__hasExternalTextures){let D=Math.max(1,A.width>>xe),te=Math.max(1,A.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,ie,D,te,A.depth,0,Me,ne,null):t.texImage2D(se,xe,ie,D,te,0,Me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,Fe.__webglTexture,0,Lt(A)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,Fe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let ae=A.depthTexture,se=ae&&ae.isDepthTexture?ae.type:null,xe=m(A.stencilBuffer,se),Me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(A),xe,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(A),xe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let ae=A.textures;for(let se=0;se<ae.length;se++){let xe=ae[se],Me=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),ie=S(xe.internalFormat,Me,ne,xe.normalized,xe.colorSpace);be(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(A),ie,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(C,A,q){let ae=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(A.depthTexture);se.__renderTarget=A;let xe=ae?A.depthTexture.image[0]:A.depthTexture.image;(!se.__webglTexture||xe.width!==A.width||xe.height!==A.height)&&(xe.width=A.width,xe.height=A.height,A.depthTexture.needsUpdate=!0),ae?ue(A.depthTexture,0):re(A.depthTexture,0);let Me=se.__webglTexture,ne=Lt(A),ie=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ye=A.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===wi)be(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Me,0);else if(A.depthTexture.format===ki)be(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,Me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(C){let A=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",se)};ae.addEventListener("dispose",se),A.__depthDisposeCallback=se}A.__boundDepthTexture=ae}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let ae=0;ae<6;ae++)ze(A.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?ze(A.__webglFramebuffer[0],C,0):ze(A.__webglFramebuffer,C,0);else if(q){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=i.createRenderbuffer(),$e(A.__webglDepthbuffer[ae],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),$e(A.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,A,q){let ae=n.get(C);A!==void 0&&me(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&at(C)}function Tt(C){let A=C.texture,q=n.get(C),ae=n.get(A);C.addEventListener("dispose",I),R(C);let se=C.textures,xe=C.isWebGLCubeRenderTarget===!0,Me=se.length>1;if(Me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=A.version,a.memory.textures++),xe){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let ie=0;ie<A.mipmaps.length;ie++)q.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else q.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<A.mipmaps.length;ne++)q.__webglFramebuffer[ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ne=0,ie=se.length;ne<ie;ne++){let ye=n.get(se[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<se.length;ne++){let ie=se[ne];q.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let ye=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),D=S(ie.internalFormat,ye,Fe,ie.normalized,ie.colorSpace,C.isXRRenderTarget===!0),te=Lt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ke(i.TEXTURE_CUBE_MAP,A);for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)me(q.__webglFramebuffer[ne][ie],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else me(q.__webglFramebuffer[ne],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);v(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ne=0,ie=se.length;ne<ie;ne++){let ye=se[ne],Fe=n.get(ye),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Fe.__webglTexture),ke(D,ye),me(q.__webglFramebuffer,C,ye,i.COLOR_ATTACHMENT0+ne,D,0),v(ye)&&y(D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),ke(ne,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)me(q.__webglFramebuffer[ie],C,A,i.COLOR_ATTACHMENT0,ne,ie);else me(q.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,ne,0);v(A)?y(ne):A.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&at(C)}function B(C){let A=C.textures;for(let q=0,ae=A.length;q<ae;q++){let se=A[q];if(v(se)&&se.mipmapsAutoUpdate===!0){let xe=T(C),Me=n.get(se).__webglTexture;t.bindTexture(xe,Me),y(xe),t.unbindTexture()}}}let en=[];function pt(C){if(C.samples>0){if(be(C)===!1){let A=C.textures,q=C.width,ae=C.height,se=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),ne=A.length>1;if(ne)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Fe=n.get(A[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,q,ae,0,0,q,ae,se,i.NEAREST),c===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&en.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let Fe=n.get(A[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Lt(C){return Math.min(s.maxSamples,C.samples)}function be(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Jt(C){let A=a.render.frame;u.get(C)!==A&&(u.set(C,A),C.update())}function Ye(C,A){let q=C.colorSpace,ae=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==An&&q!==as&&(ht.getTransfer(q)===At?(ae!==ti||se!==On)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",q)),A}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=J,this.getTextureUnits=W,this.setTextureUnits=$,this.setTexture2D=re,this.setTexture2DArray=ge,this.setTexture3D=Ee,this.setTextureCube=ue,this.rebindTextures=ft,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=O}function XS(i,e){function t(n,s=as){let r,a=ht.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===dd)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===ti)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Go||n===Ho)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Xl||n===Kl||n===jl||n===Yl||n===Vo||n===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Xl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===$l||n===Ql||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou||n===cu||n===lu||n===uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===iu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===su)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ru)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===au)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ou)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uu)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hu||n===du||n===fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hu)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===mu||n===Wo||n===gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var KS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jS=`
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

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:KS,fragmentShader:jS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends Ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Xd,b={},M=t.getContextAttributes(),v=null,y=null,T=[],S=[],m=new de,_=null,R=null,w=new Qt;w.viewport=new bt;let P=new Qt;P.viewport=new bt;let I=[w,P],L=new Il,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=T[j];return re===void 0&&(re=new ta,T[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=T[j];return re===void 0&&(re=new ta,T[j]=re),re.getGripSpace()},this.getHand=function(j){let re=T[j];return re===void 0&&(re=new ta,T[j]=re),re.getHandSpace()};function V(j){let re=S.indexOf(j.inputSource);if(re===-1)return;let ge=T[re];ge!==void 0&&(ge.update(j.inputSource,j.frame,l||a),ge.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){let re=S[j];re!==null&&(S[j]=null,T[j].disconnect(re))}U=null,O=null,g.reset();for(let j in b)delete b[j];if(e.setRenderTarget(v),f=null,h=null,d=null,s=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(m.width,m.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?ki:wi,Ee=M.stencil?ur:fi);let ve={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new En(h.textureWidth,h.textureHeight,{format:ti,type:On,depthTexture:new Ji(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:ti,type:On,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let re=0;re<j.removed.length;re++){let ge=j.removed[re],Ee=S.indexOf(ge);Ee>=0&&(S[Ee]=null,T[Ee].disconnect(ge))}for(let re=0;re<j.added.length;re++){let ge=j.added[re],Ee=S.indexOf(ge);if(Ee===-1){for(let ve=0;ve<T.length;ve++)if(ve>=S.length){S.push(ge),Ee=ve;break}else if(S[ve]===null){S[ve]=ge,Ee=ve;break}if(Ee===-1)break}let ue=T[Ee];ue&&ue.connect(ge)}}function H(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let re=j.near,ge=j.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),L.near=P.near=w.near=re,L.far=P.far=w.far=ge,(U!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,O=L.far),L.layers.mask=j.layers.mask|6,w.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Ee=j.parent,ue=L.cameras;H(L,Ee);for(let ve=0;ve<ue.length;ve++)H(ue[ve],Ee);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),J(j,L,Ee)};function J(j,re,ge){ge===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(ge.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(j){return b[j]};let W=null;function $(j,re){if(u=re.getViewerPose(l||a),p=re,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ee=!1;ge.length!==L.cameras.length&&(L.cameras.length=0,Ee=!0);for(let we=0;we<ge.length;we++){let ke=ge[we],Ve=null;if(f!==null)Ve=f.getViewport(ke);else{let le=d.getViewSubImage(h,ke);Ve=le.viewport,we===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let ee=I[we];ee===void 0&&(ee=new Qt,ee.layers.enable(we),ee.viewport=new bt,I[we]=ee),ee.matrix.fromArray(ke.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ke.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),we===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ee===!0&&L.cameras.push(ee)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let we=d.getDepthInformation(ge[0]);we&&we.isValid&&we.texture&&g.init(we,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let we=0;we<ge.length;we++){let ke=ge[we].camera;if(ke){let Ve=b[ke];Ve||(Ve=new xo,b[ke]=Ve);let ee=d.getCameraImage(ke);Ve.sourceTexture=ee}}}}for(let ge=0;ge<T.length;ge++){let Ee=S[ge],ue=T[ge];Ee!==null&&ue!==void 0&&ue.update(Ee,re,l||a)}W&&W(j,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let fe=new Ug;fe.setAnimationLoop($),this.setAnimationLoop=function(j){W=j},this.dispose=function(){}}},YS=new it,Kg=new st;Kg.set(-1,0,0,0,1,0,0,0,1);function JS(i,e){function t(g,b){g.matrixAutoUpdate===!0&&g.updateMatrix(),b.value.copy(g.matrix)}function n(g,b){b.color.getRGB(g.fogColor.value,Rd(i)),b.isFog?(g.fogNear.value=b.near,g.fogFar.value=b.far):b.isFogExp2&&(g.fogDensity.value=b.density)}function s(g,b,M,v,y){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?r(g,b):b.isMeshLambertMaterial?(r(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(r(g,b),d(g,b)):b.isMeshPhongMaterial?(r(g,b),u(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(r(g,b),h(g,b),b.isMeshPhysicalMaterial&&f(g,b,y)):b.isMeshMatcapMaterial?(r(g,b),p(g,b)):b.isMeshDepthMaterial?r(g,b):b.isMeshDistanceMaterial?(r(g,b),x(g,b)):b.isMeshNormalMaterial?r(g,b):b.isLineBasicMaterial?(a(g,b),b.isLineDashedMaterial&&o(g,b)):b.isPointsMaterial?c(g,b,M,v):b.isSpriteMaterial?l(g,b):b.isShadowMaterial?(g.color.value.copy(b.color),g.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function r(g,b){g.opacity.value=b.opacity,b.color&&g.diffuse.value.copy(b.color),b.emissive&&g.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.bumpMap&&(g.bumpMap.value=b.bumpMap,t(b.bumpMap,g.bumpMapTransform),g.bumpScale.value=b.bumpScale,b.side===mn&&(g.bumpScale.value*=-1)),b.normalMap&&(g.normalMap.value=b.normalMap,t(b.normalMap,g.normalMapTransform),g.normalScale.value.copy(b.normalScale),b.side===mn&&g.normalScale.value.negate()),b.displacementMap&&(g.displacementMap.value=b.displacementMap,t(b.displacementMap,g.displacementMapTransform),g.displacementScale.value=b.displacementScale,g.displacementBias.value=b.displacementBias),b.emissiveMap&&(g.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,g.emissiveMapTransform)),b.specularMap&&(g.specularMap.value=b.specularMap,t(b.specularMap,g.specularMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest);let M=e.get(b),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kg),g.reflectivity.value=b.reflectivity,g.ior.value=b.ior,g.refractionRatio.value=b.refractionRatio),b.lightMap&&(g.lightMap.value=b.lightMap,g.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,g.lightMapTransform)),b.aoMap&&(g.aoMap.value=b.aoMap,g.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,g.aoMapTransform))}function a(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform))}function o(g,b){g.dashSize.value=b.dashSize,g.totalSize.value=b.dashSize+b.gapSize,g.scale.value=b.scale}function c(g,b,M,v){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.size.value=b.size*M,g.scale.value=v*.5,b.map&&(g.map.value=b.map,t(b.map,g.uvTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function l(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.rotation.value=b.rotation,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function u(g,b){g.specular.value.copy(b.specular),g.shininess.value=Math.max(b.shininess,1e-4)}function d(g,b){b.gradientMap&&(g.gradientMap.value=b.gradientMap)}function h(g,b){g.metalness.value=b.metalness,b.metalnessMap&&(g.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,g.metalnessMapTransform)),g.roughness.value=b.roughness,b.roughnessMap&&(g.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,g.roughnessMapTransform)),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)}function f(g,b,M){g.ior.value=b.ior,b.diffuseRoughness>0&&(g.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),b.sheen>0&&(g.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),g.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(g.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,g.sheenColorMapTransform)),b.sheenRoughnessMap&&(g.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,g.sheenRoughnessMapTransform))),b.clearcoat>0&&(g.clearcoat.value=b.clearcoat,g.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(g.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,g.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(g.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===mn&&g.clearcoatNormalScale.value.negate())),b.dispersion>0&&(g.dispersion.value=b.dispersion),b.retroreflectivity>0&&(g.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(g.iridescence.value=b.iridescence,g.iridescenceIOR.value=b.iridescenceIOR,g.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(g.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,g.iridescenceMapTransform)),b.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),b.transmission>0&&(g.transmission.value=b.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),b.transmissionMap&&(g.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,g.transmissionMapTransform)),g.thickness.value=b.thickness,b.thicknessMap&&(g.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=b.attenuationDistance,g.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(g.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(g.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=b.specularIntensity,g.specularColor.value.copy(b.specularColor),b.specularColorMap&&(g.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,g.specularColorMapTransform)),b.specularIntensityMap&&(g.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,b){b.matcap&&(g.matcap.value=b.matcap)}function x(g,b){let M=e.get(b).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ZS(i,e,t,n){let s={},r={};function a(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,v){let y=s[M.id];y===void 0&&(p(M),y=c(M),s[M.id]=y,M.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(l(M),r[M.id]=S)}function c(M){let v=i.createBuffer(),y=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(M){let v=s[M.id],y=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,m=y.length;S<m;S++){let _=y[S];if(Array.isArray(_))for(let R=0,w=_.length;R<w;R++)u(_[R],S,R,T);else u(_,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,v,y,T){if(h(M,v,y,T)===!0){let S=M.__offset,m=M.value;if(Array.isArray(m)){let _=0;for(let R=0;R<m.length;R++){let w=m[R],P=x(w,!0);d(w,M.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function h(M,v,y,T){let S=M.value,m=v+"_"+y;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let _=T[m],R=!1;for(let w=0;w<S.length;w++)f(S[w],_,w)===!0&&(R=!0);return R}return f(S,T,m)}function f(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let T=v[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let v=M.uniforms,y=0,T=16;for(let m=0,_=v.length;m<_;m++){let R=Array.isArray(v[m])?v[m]:[v[m]];for(let w=0,P=R.length;w<P;w++){let I=R[w],L=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(v[m])||Array.isArray(I.value),O=y;for(let z=0,Z=L.length;z<Z;z++){let H=L[z],J=x(H,U),W=y%T,$=W%J.boundary,fe=W+$;y+=$,fe!==0&&T-fe<J.storage&&(y+=T-fe),z===0&&(O=y),y+=J.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((y-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function x(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){let v=M.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function b(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:b}}var $S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function QS(){return Di===null&&(Di=new aa($S,16,16,ws,pi),Di.name="DFG_LUT",Di.minFilter=an,Di.magFilter=an,Di.wrapS=$n,Di.wrapT=$n,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Tu=class{constructor(e={}){let{canvas:t=ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([zl,Bl,Ol]),b=new Set([On,fi,xa,ur,Nl,Fl]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,m=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,I=null,L=null,U=null,O=null;this._outputColorSpace=zt;let V=0,z=0,Z=null,H=-1,J=null,W=new bt,$=new bt,fe=null,j=new Ne(0),re=0,ge=t.width,Ee=t.height,ue=1,ve=null,rt=null,we=new bt(0,0,ge,Ee),ke=new bt(0,0,ge,Ee),Ve=!1,ee=new _s,le=new fl,he=!1,Le=!1,me=new it,$e=new N,ze=new bt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Tt(){return Z===null?ue:1}let B=n;function en(E,F){return t.getContext(E,F)}let pt,Lt,be,Jt,Ye,nt,C,A,q,ae,se,xe,Me,ne,ie,ye,Fe,D,te,oe,pe,Ae,Re;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){let F="webgl2";if(B=en(F,E),B===null)throw en(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Je("WebGLRenderer: "+E.message),E}function Qe(){pt=new uM(B),pt.init(),pe=new XS(B,pt),Lt=new Qv(B,pt,e,pe),be=new WS(B,pt),Lt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),L=B.createFramebuffer(),U=B.createFramebuffer(),O=B.createFramebuffer(),Jt=new fM(B),Ye=new PS,nt=new qS(B,pt,be,Ye,Lt,pe,Jt),C=new lM(w),A=new d_(B),Ae=new Zv(B,A),q=new hM(B,A,Jt,Ae),ae=new mM(B,q,A,Ae,Jt),D=new pM(B,Lt,nt),ie=new eM(Ye),se=new CS(w,C,pt,Lt,Ae,ie),xe=new JS(w,Ye),Me=new LS,ne=new OS(pt),Fe=new Jv(w,C,be,ae,p,c),ye=new VS(w,ae,Lt),Re=new ZS(B,Jt,Lt,be),te=new $v(B,pt,Jt),oe=new dM(B,pt,Jt),Jt.programs=se.programs,w.capabilities=Lt,w.extensions=pt,w.properties=Ye,w.renderLists=Me,w.shadowMap=ye,w.state=be,w.info=Jt}x!==On&&(R=new bM(x,t.width,t.height,o,s,r));let ce=new Kd(w,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E===void 0||E===ue||(ue=E,this.setSize(ge,Ee,!1))},this.getSize=function(E){return E.set(ge,Ee)},this.setSize=function(E,F,Y=!0){if(ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=E,Ee=F,t.width=Math.floor(E*ue),t.height=Math.floor(F*ue),Y===!0&&(t.style.width=E+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(ge*ue,Ee*ue).floor()},this.setDrawingBufferSize=function(E,F,Y){ge=E,Ee=F,ue=Y,t.width=Math.floor(E*Y),t.height=Math.floor(F*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===On){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,F,Y,X){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,F,Y,X),be.viewport(W.copy(we).multiplyScalar(Tt()).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,F,Y,X){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,F,Y,X),be.scissor($.copy(ke).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(E){be.setScissorTest(Ve=E)},this.setOpaqueSort=function(E){ve=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Y=!0){let X=0;if(E){let K=!1;if(Z!==null){let Se=Z.texture.format;K=g.has(Se)}if(K){let Se=Z.texture.type,Ue=b.has(Se),Te=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Xe=Te.r,tt=Te.g,gt=Te.b;Ue?(M[0]=Xe,M[1]=tt,M[2]=gt,M[3]=Ie,B.clearBufferuiv(B.COLOR,0,M)):(v[0]=Xe,v[1]=tt,v[2]=gt,v[3]=Ie,B.clearBufferiv(B.COLOR,0,v))}else X|=B.COLOR_BUFFER_BIT}F&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),R!==null&&R.dispose(),Fe.dispose(),Me.dispose(),ne.dispose(),nt.dispose(),Ye.dispose(),C.dispose(),ae.dispose(),q.dispose(),Ae.dispose(),Re.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",bp),ce.removeEventListener("sessionend",xp),Ns.stop()};function ct(E){E.preventDefault(),lo("WebGLRenderer: Context Lost."),P=!0}function We(){lo("WebGLRenderer: Context Restored."),P=!1;let E=Jt.autoReset,F=ye.enabled,Y=ye.autoUpdate,X=ye.needsUpdate,K=ye.type;Qe(),Jt.autoReset=E,ye.enabled=F,ye.autoUpdate=Y,ye.needsUpdate=X,ye.type=K}function Ce(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let F=E.target;F.removeEventListener("dispose",lt),tn(F)}function tn(E){ai(E),Ye.remove(E)}function ai(E){let F=Ye.get(E).programs;F!==void 0&&(F.forEach(function(Y){se.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,X,K,Se){F===null&&(F=at);let Ue=K.isMesh&&K.matrixWorld.determinantAffine()<0,Te=kb(E,F,Y,X,K);be.setMaterial(X,Ue);let Ie=Y.index,Xe=1;if(X.wireframe===!0){if(Ie=q.getWireframeAttribute(Y),Ie===void 0)return;Xe=2}let tt=Y.drawRange,gt=Y.attributes.position,Ge=tt.start*Xe,mt=(tt.start+tt.count)*Xe;Se!==null&&(Ge=Math.max(Ge,Se.start*Xe),mt=Math.min(mt,(Se.start+Se.count)*Xe)),Ie!==null?(Ge=Math.max(Ge,0),mt=Math.min(mt,Ie.count)):gt!=null&&(Ge=Math.max(Ge,0),mt=Math.min(mt,gt.count));let Zt=mt-Ge;if(Zt<0||Zt===1/0)return;Ae.setup(K,X,Te,Y,Ie);let Ut,kt=te;if(Ie!==null&&(Ut=A.get(Ie),kt=oe,kt.setIndex(Ut)),K.isMesh)X.wireframe===!0?(be.setLineWidth(X.wireframeLinewidth*Tt()),kt.setMode(B.LINES)):kt.setMode(B.TRIANGLES);else if(K.isLine){let bn=X.linewidth;bn===void 0&&(bn=1),be.setLineWidth(bn*Tt()),K.isLineSegments?kt.setMode(B.LINES):K.isLineLoop?kt.setMode(B.LINE_LOOP):kt.setMode(B.LINE_STRIP)}else K.isPoints?kt.setMode(B.POINTS):K.isSprite&&kt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))kt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let bn=K._multiDrawStarts,Oe=K._multiDrawCounts,Tn=K._multiDrawCount,wt=Ie?A.get(Ie).bytesPerElement:1,Fs=Ye.get(X).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)Fs.setValue(B,"_gl_DrawID",xn),kt.render(bn[xn]/wt,Oe[xn])}else if(K.isInstancedMesh)kt.renderInstances(Ge,Zt,K.count);else if(Y.isInstancedBufferGeometry){let bn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,bn);kt.renderInstances(Ge,Zt,Oe)}else kt.render(Ge,Zt)};function gp(E,F,Y,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),he===!0&&ie.setState(E,Y,!1),E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Va(E,F,X),E.side=Pi,E.needsUpdate=!0,Va(E,F,X),E.side=fn):Va(E,F,X)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),I!==null&&I.renderStart(E,F,Y),S=ne.get(Y),S.init(F),_.push(S),Y.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),E!==Y&&E.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Le=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Le),he===!0&&ie.setGlobalState(this.clippingPlanes,F),I!==null&&ye.render(S.state.shadowsArray,Y,F);let X=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let Te=Se[Ue];gp(Te,Y,F,K),X.add(Te)}else gp(Se,Y,F,K),X.add(Se)}),S=_.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,F,Y=null){let X=this.compile(E,F,Y);return new Promise(K=>{function Se(){if(X.forEach(function(Ue){let Ie=Ye.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&X.delete(Ue)}),X.size===0){K(E);return}setTimeout(Se,10)}pt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let sh=null;function Ib(E){sh&&sh(E)}function bp(){Ns.stop()}function xp(){Ns.start()}let Ns=new Ug;Ns.setAnimationLoop(Ib),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(E){sh=E,ce.setAnimationLoop(E),E===null?Ns.stop():Ns.start()},ce.addEventListener("sessionstart",bp),ce.addEventListener("sessionend",xp),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(E,F);let Y=ce.enabled===!0&&ce.isPresenting===!0,X=R!==null&&(Z===null||Y)&&R.begin(w,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,F,Z),S=ne.get(E,_.length),S.init(F),S.state.textureUnits=nt.getTextureUnits(),_.push(S),me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?le.setFromArrayCamera(F):ee.setFromProjectionMatrix(me,Qn,F.reversedDepth),Le=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Le),T=Me.get(E,m.length),T.init(),m.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&rh(Ue,F,-1/0,w.sortObjects)}rh(E,F,0,w.sortObjects),T.finish(),I!==null&&I.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(ve,rt),ft=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ft&&Fe.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&ie.beginShadows();let K=S.state.shadowsArray;if(ye.render(K,E,F),he===!0&&ie.endShadows(),(X&&R.hasRenderPass())===!1){let Ue=T.opaque,Te=T.transmissive;if(S.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(Te.length>0)for(let Xe=0,tt=Ie.length;Xe<tt;Xe++){let gt=Ie[Xe];yp(Ue,Te,E,gt)}ft&&Fe.render(E);for(let Xe=0,tt=Ie.length;Xe<tt;Xe++){let gt=Ie[Xe];_p(T,E,gt,gt.viewport)}}else Te.length>0&&yp(Ue,Te,E,F),ft&&Fe.render(E),_p(T,E,F)}Z!==null&&z===0&&(nt.updateMultisampleRenderTarget(Z),nt.updateRenderTargetMipmap(Z)),X&&R.end(w),E.isScene===!0&&E.onAfterRender(w,E,F),Ae.resetDefaultState(),H=-1,J=null,_.pop(),_.length>0?(S=_[_.length-1],nt.setTextureUnits(S.state.textureUnits),he===!0&&ie.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,I!==null&&I.renderEnd()};function rh(E,F,Y,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ue=F.isArrayCamera?le:ee;if(!E.frustumCulled||E.intersectsFrustum(Ue)){X&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);let Te=ae.update(E),Ie=E.material;Ie.visible&&T.push(E,Te,Ie,Y,ze.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ue=F.isArrayCamera?le:ee;if(!E.frustumCulled||E.intersectsFrustum(Ue)){let Te=ae.update(E),Ie=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(Ie)){let Xe=Te.groups;for(let tt=0,gt=Xe.length;tt<gt;tt++){let Ge=Xe[tt],mt=Ie[Ge.materialIndex];mt&&mt.visible&&T.push(E,Te,mt,Y,ze.z,Ge,F)}}else Ie.visible&&T.push(E,Te,Ie,Y,ze.z,null,F)}}}let Se=E.children;for(let Ue=0,Te=Se.length;Ue<Te;Ue++)rh(Se[Ue],F,Y,X)}function _p(E,F,Y,X){let{opaque:K,transmissive:Se,transparent:Ue}=E;S.setupLightsView(Y),he===!0&&ie.setGlobalState(w.clippingPlanes,Y),X&&be.viewport(W.copy(X)),K.length>0&&xc(K,F,Y),Se.length>0&&xc(Se,F,Y),Ue.length>0&&xc(Ue,F,Y),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function yp(E,F,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Ge=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:Ge?pi:On,minFilter:Li,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Se=S.state.transmissionRenderTarget[X.id],Ue=X.viewport||W;Se.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let Te=w.getRenderTarget(),Ie=w.getActiveCubeFace(),Xe=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(j),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ft&&Fe.render(Y);let tt=w.toneMapping;w.toneMapping=Ii;let gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),he===!0&&ie.setGlobalState(w.clippingPlanes,X),xc(E,Y,X),nt.updateMultisampleRenderTarget(Se),nt.updateRenderTargetMipmap(Se),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let mt=0,Zt=F.length;mt<Zt;mt++){let Ut=F[mt],{object:kt,geometry:bn,material:Oe,group:Tn}=Ut;if(Oe.side===fn&&kt.layers.test(X.layers)){let wt=Oe.side;Oe.side=mn,Oe.needsUpdate=!0,vp(kt,Y,X,bn,Oe,Tn),Oe.side=wt,Oe.needsUpdate=!0,Ge=!0}}Ge===!0&&(nt.updateMultisampleRenderTarget(Se),nt.updateRenderTargetMipmap(Se))}w.setRenderTarget(Te,Ie,Xe),w.setClearColor(j,re),gt!==void 0&&(X.viewport=gt),w.toneMapping=tt}function xc(E,F,Y){let X=F.isScene===!0?F.overrideMaterial:null;for(let K=0,Se=E.length;K<Se;K++){let Ue=E[K],{object:Te,geometry:Ie,group:Xe}=Ue,tt=Ue.material;tt.allowOverride===!0&&X!==null&&(tt=X),Te.layers.test(Y.layers)&&vp(Te,F,Y,Ie,tt,Xe)}}function vp(E,F,Y,X,K,Se){I!==null&&K.isNodeMaterial&&I.setObject(E,K),E.onBeforeRender(w,F,Y,X,K,Se),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(w,F,Y,X,E,Se),K.transparent===!0&&K.side===fn&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,w.renderBufferDirect(Y,F,X,K,E,Se),K.side=Pi,K.needsUpdate=!0,w.renderBufferDirect(Y,F,X,K,E,Se),K.side=fn):w.renderBufferDirect(Y,F,X,K,E,Se),E.onAfterRender(w,F,Y,X,K,Se)}function Mp(E){let F=0;for(let Y of E)Y.texture!==null&&F++;return F}function Va(E,F,Y){F.isScene!==!0&&(F=at);let X=Ye.get(E),K=S.state.lights,Se=S.state.shadowsArray,Ue=K.state.version,Te=se.getParameters(E,K.state,Se,F,Y,S.state.lightProbeGridArray),Ie=se.getProgramCacheKey(Te),Xe=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=C.get(E.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",lt),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let gt=Xe.get(Ie);if(gt!==void 0){if(X.currentProgram===gt&&X.lightsStateVersion===Ue)return Tp(E,Te),gt}else Te.uniforms=se.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Y,Te),E.onBeforeCompile(Te,w),gt=se.acquireProgram(Te,Ie),Xe.set(Ie,gt),X.uniforms=Te.uniforms;let Ge=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ie.uniform),Tp(E,Te),X.needsLights=Nb(E),X.lightsStateVersion=Ue,X.needsLights&&(Ge.ambientLightColor.value=K.state.ambient,Ge.sunLights.value=K.state.sun,Ge.sunLightShadows.value=K.state.sunShadow,Ge.directionalLights.value=K.state.directional,Ge.directionalLightShadows.value=K.state.directionalShadow,Ge.spotLights.value=K.state.spot,Ge.spotLightShadows.value=K.state.spotShadow,Ge.rectAreaLights.value=K.state.rectArea,Ge.ltc_1.value=K.state.rectAreaLTC1,Ge.ltc_2.value=K.state.rectAreaLTC2,Ge.pointLights.value=K.state.point,Ge.pointLightShadows.value=K.state.pointShadow,Ge.hemisphereLights.value=K.state.hemi,Ge.sunShadowMatrix.value=K.state.sunShadowMatrix,Ge.sunShadowCascade.value=K.state.sunShadowCascade,Ge.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ge.spotLightMatrix.value=K.state.spotLightMatrix,Ge.spotLightMap.value=K.state.spotLightMap,Ge.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=Mp(S.state.lightProbeGridArray),X.currentProgram=gt,X.uniformsList=null,gt}function Lb(E,F,Y,X,K){let Se=Ye.get(E),Ue=Se.currentProgram.id+","+X+","+K,Te=Se.programVariants.get(Ue);return Te===void 0?(Te=Va(E,F,Y),Se.programVariants.set(Ue,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=X,Se.toneMapping=K),Te}function Sp(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=ya.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Tp(E,F){let Y=Ye.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function kb(E,F,Y,X,K){F.isScene!==!0&&(F=at),nt.resetTextureUnits();let Se=F.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Te=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ht.workingColorSpace,Ie=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=C.get(X.envMap||Ue,Ie),tt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,gt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ge=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,Zt=!!Y.morphAttributes.color,Ut=Ii;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ut=w.toneMapping);let kt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bn=kt!==void 0?kt.length:0,Oe=Ye.get(X),Tn=S.state.lights;if(he===!0&&(Le===!0||E!==J)){let Bt=E===J&&X.id===H;ie.setState(X,E,Bt)}let wt=!1,Fs=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Tn.state.version||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==Xe||X.fog===!0&&Oe.fog!==Se||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==tt||Oe.vertexTangents!==gt||Oe.morphTargets!==Ge||Oe.morphNormals!==mt||Oe.morphColors!==Zt||Oe.morphTargetsCount!==bn||Oe.numLightProbeGrids!==Mp(S.state.lightProbeGridArray)?wt=!0:(Oe.outputColorSpace!==Te||Oe.toneMapping!==Ut)&&(Fs=!0):(wt=!0,Oe.__version=X.version);let xn=Oe.currentProgram;(wt===!0||Fs===!0)&&(xn=Fs===!0?Lb(X,F,K,Te,Ut):Va(X,F,K),I&&X.isNodeMaterial&&I.onUpdateProgram(X,xn,Oe));let _c=!1,us=!1,Us=!1,vt=xn.getUniforms(),dn=Oe.uniforms;if(be.useProgram(xn.program)&&(_c=!0,us=!0,Us=!0),X.id!==H&&(H=X.id,us=!0),_c||J!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",E.projectionMatrix),vt.setValue(B,"viewMatrix",E.matrixWorldInverse);let rn=vt.map.cameraPosition;rn!==void 0&&rn.setValue(B,$e.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,us=!0,Us=!0)}if(Oe.needsLights&&(Tn.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",Tn.state.sunShadowMap,nt),Tn.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",Tn.state.directionalShadowMap,nt),Tn.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",Tn.state.spotShadowMap,nt),Tn.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",Tn.state.pointShadowMap,nt)),K.isSkinnedMesh){vt.setOptional(B,K,"bindMatrix"),vt.setOptional(B,K,"bindMatrixInverse");let Bt=K.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),vt.setValue(B,"boneTexture",Bt.boneTexture,nt))}K.isBatchedMesh&&(vt.setOptional(B,K,"batchingTexture"),vt.setValue(B,"batchingTexture",K._matricesTexture,nt),vt.setOptional(B,K,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",K._indirectTexture,nt),vt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",K._colorsTexture,nt));let oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&D.update(K,Y,xn),(us||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,vt.setValue(B,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(dn.envMapIntensity.value=F.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=QS()),us){if(vt.setValue(B,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&Db(dn,Us),Se&&X.fog===!0&&xe.refreshFogUniforms(dn,Se),xe.refreshMaterialUniforms(dn,X,ue,Ee,S.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Bt=y,rn=0;for(let yi of S.state.lightProbeGridArray)yi.texture!==null&&(Bt.textures[rn]=yi.texture,Bt.min[rn]=yi.boundingBox.min,Bt.max[rn]=yi.boundingBox.max,Bt.resolution[rn]=yi.resolution,Bt.intensity[rn]=yi.intensity,rn++);for(let yi in Bt)Bt[yi].length=rn;dn.probesSH.value=Bt.textures,dn.probesMin.value=Bt.min,dn.probesMax.value=Bt.max,dn.probesResolution.value=Bt.resolution,dn.probesIntensity.value=Bt.intensity}ya.upload(B,Sp(Oe),dn,nt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ya.upload(B,Sp(Oe),dn,nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(B,"center",K.center),vt.setValue(B,"modelViewMatrix",K.modelViewMatrix),vt.setValue(B,"normalMatrix",K.normalMatrix),vt.setValue(B,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Bt=X.uniformsGroups;for(let rn=0,yi=Bt.length;rn<yi;rn++){let Ap=Bt[rn];Re.update(Ap,xn),Re.bind(Ap,xn)}}return xn}function Db(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Nb(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,F,Y){let X=Ye.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ye.get(E.texture).__webglTexture=F,Ye.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Y=Ye.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){Z=E,V=F,z=Y;let X=null,K=!1,Se=!1;if(E){let Te=Ye.get(E);if(Te.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),W.copy(E.viewport),$.copy(E.scissor),fe=E.scissorTest,be.viewport(W),be.scissor($),be.setScissorTest(fe),H=-1;return}else if(Te.__webglFramebuffer===void 0)nt.setupRenderTarget(E);else if(Te.__hasExternalTextures)nt.rebindTextures(E,Ye.get(E.texture).__webglTexture,Ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let tt=E.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&Ye.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=!0);let Xe=Ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?X=Xe[F][Y]:X=Xe[F],K=!0):E.samples>0&&nt.useMultisampledRTT(E)===!1?X=Ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[Y]:X=Xe,W.copy(E.viewport),$.copy(E.scissor),fe=E.scissorTest}else W.copy(we).multiplyScalar(ue).round(),$.copy(ke).multiplyScalar(ue).round(),fe=Ve;if(Y!==0&&(X=L),be.bindFramebuffer(B.FRAMEBUFFER,X)&&be.drawBuffers(E,X),be.viewport(W),be.scissor($),be.setScissorTest(fe),K){let Te=Ye.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,Y)}else if(Se){let Te=F;for(let Ie=0;Ie<E.textures.length;Ie++){let Xe=Ye.get(E.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,Y,Te)}}else if(E!==null&&Y!==0){let Te=Ye.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,Y)}H=-1};function wp(E){let F=Ye.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Lt.textureFormatReadable(E.format),F.__typeReadable=Lt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Y,X,K,Se,Ue,Te=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Xe=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);try{let tt=E.textures[Te],gt=tt.format,Ge=tt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let mt=wp(tt);if(mt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&Y>=0&&Y<=E.height-K&&B.readPixels(F,Y,X,K,pe.convert(gt),pe.convert(Ge),Se)}finally{be.bindFramebuffer(B.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,X,K,Se,Ue,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=E.width-X&&Y>=0&&Y<=E.height-K){let Xe=be.getBoundFramebuffer(B.READ_FRAMEBUFFER);be.bindFramebuffer(B.READ_FRAMEBUFFER,Ie);let tt=E.textures[Te],gt=tt.format,Ge=tt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let mt=wp(tt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(F,Y,X,K,pe.convert(gt),pe.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rg(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Zt),B.deleteSync(Ut),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Y=0){let X=Math.pow(2,-Y),K=Math.floor(E.image.width*X),Se=Math.floor(E.image.height*X),Ue=F!==null?F.x:0,Te=F!==null?F.y:0;nt.setTexture2D(E,0),be.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ue,Te,K,Se),be.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,X=null,K=0,Se=0){let Ue,Te,Ie,Xe,tt,gt,Ge,mt,Zt,Ut=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(Y!==null)Ue=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,tt=Y.min.y,gt=Y.isBox3?Y.min.z:0;else{let vt=Math.pow(2,-K);Ue=Math.floor(E.width*vt),Te=Math.floor(E.height*vt),E.isDataArrayTexture?Ie=Ut.depth:E.isData3DTexture?Ie=Math.floor(Ut.depth*vt):Ie=1,Xe=0,tt=0,gt=0}X!==null?(Ge=X.x,mt=X.y,Zt=X.z):(Ge=0,mt=0,Zt=0);let kt=pe.convert(F.format),bn=pe.convert(F.type),Oe;F.isData3DTexture?(nt.setTexture3D(F,0),Oe=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(nt.setTexture2DArray(F,0),Oe=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(F,0),Oe=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Tn=be.getParameter(B.UNPACK_ROW_LENGTH),wt=be.getParameter(B.UNPACK_IMAGE_HEIGHT),Fs=be.getParameter(B.UNPACK_SKIP_PIXELS),xn=be.getParameter(B.UNPACK_SKIP_ROWS),_c=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,Ut.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(B.UNPACK_SKIP_ROWS,tt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);let us=E.isDataArrayTexture||E.isData3DTexture,Us=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let vt=Ye.get(E),dn=Ye.get(F),oi=Ye.get(vt.__renderTarget),Bt=Ye.get(dn.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,oi.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let rn=0;rn<Ie;rn++)us&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(E).__webglTexture,K,gt+rn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,Se,Zt+rn)),B.blitFramebuffer(Xe,tt,Xe+Ue,tt+Te,Ge,mt,Ge+Ue,mt+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ye.has(E)){let vt=Ye.get(E),dn=Ye.get(F);be.bindFramebuffer(B.READ_FRAMEBUFFER,U),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let oi=0;oi<Ie;oi++)us?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,K,gt+oi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,K),Us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,Se,Zt+oi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,Se),K!==0?B.blitFramebuffer(Xe,tt,Xe+Ue,tt+Te,Ge,mt,Ge+Ue,mt+Te,B.COLOR_BUFFER_BIT,B.NEAREST):Us?B.copyTexSubImage3D(Oe,Se,Ge,mt,Zt+oi,Xe,tt,Ue,Te):B.copyTexSubImage2D(Oe,Se,Ge,mt,Xe,tt,Ue,Te);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Us?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Oe,Se,Ge,mt,Zt,Ue,Te,Ie,kt,bn,Ut.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,Se,Ge,mt,Zt,Ut.width,Ut.height,Ie,kt,Ut.data):B.texSubImage3D(Oe,Se,Ge,mt,Zt,Ue,Te,Ie,kt,bn,Ut):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,Ge,mt,Ue,Te,kt,bn,Ut.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,Ge,mt,Ut.width,Ut.height,kt,Ut.data):B.texSubImage2D(B.TEXTURE_2D,Se,Ge,mt,Ue,Te,kt,bn,Ut);be.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),be.pixelStorei(B.UNPACK_SKIP_PIXELS,Fs),be.pixelStorei(B.UNPACK_SKIP_ROWS,xn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,_c),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Oe),be.unbindTexture()},this.initRenderTarget=function(E){Ye.get(E).__webglFramebuffer===void 0&&nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?nt.setTextureCube(E,0):E.isData3DTexture?nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?nt.setTexture2DArray(E,0):nt.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){V=0,z=0,Z=null,be.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Xt=[0,100,200,300],Kt=[0,84,168,252],Pt=6.8,Bn=1.9,e1=5.45,Eu=11.2,Jd=3.2,fr=(i=>()=>(i=i*16807%2147483647,(i-1)/2147483646))(90210),Yd=(i,e,t)=>new N(i,e,t),Zo=["Otogar","\xC7ar\u015F\u0131","Hastane","\xDCniversite","Sanayi","Meydan"],t1=[[0,2],[1,2],[2,2],[2,1],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2]];function Zd(i){let e=[0];for(let n=1;n<i.length;n++)e.push(e[n-1]+Math.max(.001,Math.hypot(i[n][0]-i[n-1][0],i[n][1]-i[n-1][1])));let t={pts:i,S:e,L:e[e.length-1]};return t.at=n=>{n=Math.max(0,Math.min(t.L-.01,n));let s=0,r=e.length-1;for(;r-s>1;){let u=s+r>>1;e[u]<=n?s=u:r=u}let a=(n-e[s])/(e[r]-e[s]),o=i[s],c=i[r],l=e[r]-e[s];return{x:o[0]+(c[0]-o[0])*a,z:o[1]+(c[1]-o[1])*a,dx:(c[0]-o[0])/l,dz:(c[1]-o[1])/l,i:s}},t.yakin=(n,s,r)=>{let a=r,o=1e9;for(let c=Math.max(0,r-12);c<=Math.min(t.L,r+22);c+=1){let l=t.at(c),u=Math.hypot(l.x-n,l.z-s);u<o&&(o=u,a=c)}return[a,o]},t}function Yg(){let i=t1.map(([l,u])=>[Xt[l],Kt[u]]),e=[],t=9.5,n=[],s=i.length-1,r=[];for(let l=0;l<s;l++){let u=i[l],d=i[l+1],h=Math.hypot(d[0]-u[0],d[1]-u[1]);r.push([(d[0]-u[0])/h,(d[1]-u[1])/h,h])}let a=l=>[-r[l][1]*Bn,r[l][0]*Bn];for(let l=0;l<s;l++){let[u,d,h]=r[l],f=a(l),p=i[l],x=l?t:22,g=l<s-1?h-t:h-22;n.push({k:l,i0:e.length});for(let b=x;b<=g;b+=2)e.push([p[0]+u*b+f[0],p[1]+d*b+f[1]]);if(n[l].i1=e.length-1,l<s-1&&(r[l][0]!==r[l+1][0]||r[l][1]!==r[l+1][1])){let b=[p[0]+u*g+f[0],p[1]+d*g+f[1]],M=a(l+1),v=i[l+1],y=[v[0]+r[l+1][0]*t+M[0],v[1]+r[l+1][1]*t+M[1]],T=[u?y[0]:b[0],u?b[1]:y[1]];for(let S=.1;S<1;S+=.1){let m=1-S;e.push([m*m*b[0]+2*m*S*T[0]+S*S*y[0],m*m*b[1]+2*m*S*T[1]+S*S*y[1]])}}}let o=Zd(e),c=o.S;return o.durak=[[0,.36],[1,.62],[3,.5],[5,.5],[7,.52],[8,.66]].map(([l,u],d)=>{let h=n[l],f=Math.round(h.i0+(h.i1-h.i0)*u),p=o.at(c[f]);return{n:d,ad:Zo[d],s:c[f],dx:p.dx,dz:p.dz,rx:-p.dz,rz:p.dx,x:p.x-p.dz*(5.1-Bn),z:p.z+p.dx*(5.1-Bn)}}),o}function Jg(i){let e=new Ci,t=Math.min(8,i.capabilities.getMaxAnisotropy()),n=(r,a,o)=>{let c=e.load(r);return a&&(c.colorSpace=zt),o&&(c.wrapS=c.wrapT=Ti),c.anisotropy=t,c},s={};s.sehir=new St({map:n("img/sehir.webp",1),vertexColors:!0,roughness:.86,metalness:0}),s.sehir.map.flipY=!1,s.yol=new St({map:n("img/asph.jpg",1,1),normalMap:n("img/asph_n.jpg",0,1),color:"#c9c6c2",roughness:.93}),s.kaldirim=new St({map:n("img/pave.jpg",1,1),normalMap:n("img/pave_n.jpg",0,1),color:"#ffffff",roughness:.9}),s.kaldirim.color.setRGB(2.1,2,1.9),s.bordur=new St({color:"#b9b3a8",roughness:.9}),s.duz=new St({vertexColors:!0,roughness:.7}),s.metal=new St({color:"#3a4046",roughness:.45,metalness:.7}),s.cam=new St({color:"#bcd3da",roughness:.08,metalness:.1,transparent:!0,opacity:.28,depthWrite:!1}),s.cizgi=new St({color:"#e9e6dd",roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s.golge=new Nt({color:"#000",transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),s.golge.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>","diffuseColor.a*=vColor.r;")};for(let r of[s.yol,s.kaldirim])r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
float q=nn(vW.xz*.11)*.55+nn(vW.xz*.45)*.3+nn(vW.xz*1.7)*.15;diffuseColor.rgb*=.74+q*.5;`)};return s}var Jo=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}q(e,t,n,s,r,a=[1,1,1]){let o=this.p.length/3,c=Yd(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=Yd(s[0]-e[0],s[1]-e[1],s[2]-e[2]),u=c.cross(l).normalize();for(let d of[e,t,n,s])this.p.push(...d),this.n.push(u.x,u.y,u.z),this.c.push(...a);this.u.push(...r||[.5,.995,.5,.995,.5,.995,.5,.995]),this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let e=new Mt;return e.setAttribute("position",new et(this.p,3)),e.setAttribute("normal",new et(this.n,3)),e.setAttribute("uv",new et(this.u,2)),e.setAttribute("color",new et(this.c,3)),e.setIndex(this.i),e.computeBoundingSphere(),e}},jg=2592,n1=i=>{let e=new Ne(i);return[e.r,e.g,e.b]},Zg=[["#d9ab98","#b9bec4","#cfa853","#a9bfa1"]][0].map(n1),i1=[[[93,245,92,132],[93,245,200,242],[93,245,308,344],[93,245,414,448],[93,245,508,544]],[[280,404,14,546]],[[88,246,80,140],[88,246,188,246],[88,246,296,343],[88,246,402,446],[88,246,508,544]],[[94,236,94,139],[94,236,202,246],[94,236,308,346],[94,236,414,450],[94,236,508,546]]],s1=[1.1,1,.95,1.1];function jd(i,e,t,n,s,r,a,o){let u=r*3.05,d=a%2*1024,h=(a>>1)*1024,f=(P,I,L=0)=>[e[0]+t[0]*P+n[0]*L,I,e[1]+t[1]*P+n[1]*L],p=(P,I)=>[(d+P*1024)/2048,(h+I*1024)/jg],x=s>13?1:s/15,g=r/5,b=p(.002,g),M=p(x-.002,g),v=p(x-.002,.002),y=p(.002,.002);i.q(f(0,4.7),f(s,4.7),f(s,4.7+u),f(0,4.7+u),[...b,...M,...v,...y]);let T=P=>4.7+u-P*5*3.05;for(let[P,I,L,U]of i1[a]){let O=(P-12)/524,V=(I-12)/524,z=(L-14)/530,Z=Math.min((U-14)/530,g);if(z>=g||V>x)continue;z=Math.max(z,0);let H=s1[a],J=O/x*s,W=V/x*s,$=T(z),fe=T(Z),j=Zg[a].map(re=>re*.92);i.q(f(J,fe,H),f(W,fe,H),f(W,$,H),f(J,$,H),[...p(O,Z),...p(V,Z),...p(V,z),...p(O,z)]),i.q(f(J,fe,0),f(J,fe,H),f(J,$,H),f(J,$,0),0,j),i.q(f(W,fe,H),f(W,fe,0),f(W,$,0),f(W,$,H),0,j),i.q(f(J,fe,0),f(W,fe,0),f(W,fe,H),f(J,fe,H),0,[.42,.4,.37]),i.q(f(J,$,H),f(W,$,H),f(W,$,0),f(J,$,0),0,[.62,.6,.56])}let S=Math.max(2,Math.round(s/3.9)),m=s/S;for(let P=0;P<S;P++){let I=(o+P)%6,L=P*m,U=L+m,O=(H,J)=>[(I+H)*341.33/2048,(2048+J*512)/jg],V=.35;i.q(f(L,.14),f(U,.14),f(U,4.7),f(L,4.7),[...O(.01,.985),...O(.99,.985),...O(.99,.01),...O(.01,.01)]);let z=4.7*(1-.205),Z=4.7*(1-.29);i.q(f(L+.1,Z-.12,1.25),f(U-.1,Z-.12,1.25),f(U-.1,z,.05),f(L+.1,z,.05),[...O(.03,.285),...O(.97,.285),...O(.97,.207),...O(.03,.207)]),i.q(f(L+.1,z,.04),f(U-.1,z,.04),f(U-.1,Z-.13,1.24),f(L+.1,Z-.13,1.24),0,[.35,.3,.28]),i.q(f(L+.06,4.7*.808,V),f(U-.06,4.7*.808,V),f(U-.06,4.7*.985,V),f(L+.06,4.7*.985,V),[...O(.015,.19),...O(.985,.19),...O(.985,.015),...O(.015,.015)]),i.q(f(L+.06,4.7*.985,V),f(U-.06,4.7*.985,V),f(U-.06,4.7*.985,0),f(L+.06,4.7*.985,0),0,[.5,.5,.5]),i.q(f(L+.06,4.7*.808,0),f(L+.06,4.7*.808,V),f(L+.06,4.7*.985,V),f(L+.06,4.7*.985,0),0,[.4,.4,.4]),i.q(f(U-.06,4.7*.808,V),f(U-.06,4.7*.808,0),f(U-.06,4.7*.985,0),f(U-.06,4.7*.985,V),0,[.4,.4,.4])}let _=.45,R=4.7+u,w=[.55,.5,.46];return i.q(f(-0,R,0),f(s,R,0),f(s,R,_),f(0,R,_),0,[.3,.28,.26]),i.q(f(0,R,_),f(s,R,_),f(s,R+.35,_),f(0,R+.35,_),0,w),R+.35}function r1(i,e,t,n,s,r,a,o,c,l){let u=jd(i,e,t,n,s,a,o,c),d=(m,_,R)=>[e[0]+t[0]*m-n[0]*_,R,e[1]+t[1]*m-n[1]*_],h=Zg[o].map(m=>m*.86);if(l&1){let m=d(0,r,0);jd(i,[m[0],m[2]],n,[-t[0],-t[1]],r,a,o,c+3)}else i.q(d(0,r,0),d(0,0,0),d(0,0,u),d(0,r,u),0,h);if(l&2){let m=d(s,0,0);jd(i,[m[0],m[2]],[-n[0],-n[1]],t,r,a,o,c+2)}else i.q(d(s,0,0),d(s,r,0),d(s,r,u),d(s,0,u),0,h);i.q(d(s,r,0),d(0,r,0),d(0,r,u),d(s,r,u),0,h);let f=u+2.3,p=.5,x=d(-p,-p,u),g=d(s+p,-p,u),b=d(s+p,r+p,u),M=d(-p,r+p,u),v=d(s*.28,r/2,f),y=d(s*.72,r/2,f),T=[.42,.17,.1],S=[.36,.14,.085];i.q(x,g,y,v,0,T),i.q(b,M,v,y,0,T),i.q(g,b,y,y,0,S),i.q(M,x,v,v,0,S)}function a1(i,e,t,n,s){let r=new la;return r.moveTo(i+s,-e),r.lineTo(t-s,-e),r.quadraticCurveTo(t,-e,t,-(e+s)),r.lineTo(t,-(n-s)),r.quadraticCurveTo(t,-n,t-s,-n),r.lineTo(i+s,-n),r.quadraticCurveTo(i,-n,i,-(n-s)),r.lineTo(i,-(e+s)),r.quadraticCurveTo(i,-e,i+s,-e),r}function $g(i,e,t){let n=new Ct;i.add(n);let s={G:n,blok:[],park:[],agac:[],lamba:[]};{let p=new sn(700,640,1,1);p.rotateX(-Math.PI/2);let x=p.attributes.uv;for(let b=0;b<x.count;b++)x.setXY(b,x.getX(b)*100,x.getY(b)*91);let g=new je(p,e.yol);g.position.set(150,0,126),g.receiveShadow=!0,n.add(g)}let r=[-60,...Xt,360],a=[-60,...Kt,312],o=new Jo,c=(p,x,g)=>t.durak.every(b=>Math.hypot(b.x-p,b.z-x)>g),l=0,u=0;for(let p=0;p<5;p++)for(let x=0;x<5;x++){let g=p?r[p]+Pt:-90,b=p<4?r[p+1]-Pt:390,M=x?a[x]+Pt:-90,v=x<4?a[x+1]-Pt:342;s.blok.push([g,M,b,v]);let y=a1(g,M,b,v,Jd),T=new Ro(y,{depth:.16,bevelEnabled:!1,curveSegments:5});T.rotateX(-Math.PI/2);let S=T.attributes.uv,m=T.attributes.position;for(let W=0;W<S.count;W++)S.setXY(W,m.getX(W)/3.4,m.getZ(W)/3.4);let _=new je(T,[e.kaldirim,e.bordur]);_.receiveShadow=!0,n.add(_);let R=new Jo,w=g+Eu-Pt,P=b-(Eu-Pt),I=M+Eu-Pt,L=v-(Eu-Pt),U=12,O=(W,$,fe,j,re,ge)=>{let Ee=Math.max(1,Math.round(j/15.5)),ue=j/Ee;for(let ve=0;ve<Ee;ve++){l=(l+1+(fr()*2|0))%4;let rt=3+(fr()*3|0);r1(R,[W[0]+$[0]*ve*ue,W[1]+$[1]*ve*ue],$,fe,ue,U,rt,l,u,(ve===0&&re?1:0)|(ve===Ee-1&&ge?2:0)),u+=Math.round(ue/3.9)+1;let we=[W[0]+$[0]*ve*ue,W[1]+$[1]*ve*ue],ke=[we[0]+$[0]*ue,we[1]+$[1]*ue],Ve=.175;o.q([we[0],Ve,we[1]],[we[0]+fe[0]*1.6,Ve,we[1]+fe[1]*1.6],[ke[0]+fe[0]*1.6,Ve,ke[1]+fe[1]*1.6],[ke[0],Ve,ke[1]],0,[1,1,1]);let ee=o.c,le=ee.length;for(let he of[le-12,le-3])ee[he]=.62;for(let he of[le-9,le-6])ee[he]=0}},V=W=>W>0&&W<4;x<4&&O([w,L],[1,0],[0,1],P-w,p>0,p<4),x>0&&O([P,I],[-1,0],[0,-1],P-w,p<4,p>0);let z=I+(x>0?U:0),Z=L-(x<4?U:0);p<4&&O([P,Z],[0,-1],[1,0],Z-z,0,0),p>0&&O([w,z],[0,1],[-1,0],Z-z,0,0);let H=new je(R.geo(),e.sehir);H.castShadow=H.receiveShadow=!0,n.add(H);let J=(W,$,fe,j,re,ge,Ee,ue)=>{let ve=0;for(let rt=8;rt<Ee-6;rt+=6.5,ve++){let we=W+fe*rt,ke=$+j*rt;if(ve%2===0?c(we,ke,11)&&s.agac.push([we-re*1.25,ke-ge*1.25,7+fr()*2.6,fr()*3|0,fr()*3]):ve%4===1&&c(we,ke,7)&&s.lamba.push([we-re*.7,ke-ge*.7,Math.atan2(re,ge)]),ue&&rt>12&&rt<Ee-13&&fr()<.62){let Ve=Pt-e1,ee=we+re*Ve,le=ke+ge*Ve;c(ee,le,15)&&s.park.push([ee,le,Math.atan2(j,fe),fr()*10|0])}}};x<4&&J(b,v,-1,0,0,1,b-g,p>0&&p<4),x>0&&J(g,M,1,0,0,-1,b-g,p>0&&p<4),p<4&&J(b,M,0,1,1,0,v-M,x>0&&x<4),p>0&&J(g,v,0,-1,-1,0,v-M,x>0&&x<4)}{let p=new je(o.geo(),e.golge);p.renderOrder=1,n.add(p)}let d=new Jo,h=(p,x,g,b,M=.012)=>d.q([p-g/2,M,x+b/2],[p+g/2,M,x+b/2],[p+g/2,M,x-b/2],[p-g/2,M,x-b/2]),f=Pt+1.2;s.cizgiDur=f+4.6;for(let p=0;p<4;p++)for(let x=0;x<4;x++){let g=Xt[p],b=Kt[x];if(p<3)for(let v=g+f+6;v<Xt[p+1]-f-6;v+=5)h(v+1.3,b,2.6,.14);if(x<3)for(let v=b+f+6;v<Kt[x+1]-f-6;v+=5)h(g,v+1.3,.14,2.6);let M=[[1,0,p<3],[-1,0,p>0],[0,1,x<3],[0,-1,x>0]];for(let[v,y,T]of M)if(T){for(let m=-Pt+.7;m<Pt-.3;m+=1.05)v?h(g+v*(f+1.6),b+m+.25,3,.5):h(g+m+.25,b+y*(f+1.6),.5,3);let S=Pt/2;v?h(g+v*(f+4.2),b-v*S,.4,Pt-.6):h(g+y*S,b+y*(f+4.2),Pt-.6,.4)}}for(let p of t.durak){let b=(M,v,y,T)=>{let S=p.x+p.dx*M+p.rx*v,m=p.z+p.dz*M+p.rz*v;Math.abs(p.dx)>.5?h(S,m,y,T):h(S,m,T,y)};b(0,-2.7/2,15,.13),b(-15/2,0,.13,2.7),b(15/2,0,.13,2.7);for(let M=-15/2+1.5;M<15/2-1;M+=2.4)b(M,-.35,1.1,.13)}{let p=new je(d.geo(),e.cizgi);p.receiveShadow=!0,n.add(p)}o1(n,s),c1(n,s,e),s.isik=l1(n,e);for(let p of t.durak)u1(n,e,p);return h1(n),s}function o1(i,e){let t=new Ci().load("img/agac.webp");t.colorSpace=zt,t.anisotropy=4;let n=new St({map:t,alphaTest:.45,side:fn,roughness:1});n.color.setRGB(1.25,1.22,1.15),n.alphaToCoverage=!0;let s=e.agacYakin={value:1.6};n.onBeforeCompile=a=>{a.uniforms.agY=s,a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float agY;`).replace("#include <map_fragment>",`if(vViewPosition.z<agY)discard;
#include <map_fragment>`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let r=new ha({depthPacking:xd,map:t,alphaTest:.45});for(let a=0;a<3;a++){let o=e.agac.filter(x=>x[3]===a);if(!o.length)continue;let c=[],l=[],u=[],d=[];for(let x=0;x<3;x++){let g=x*Math.PI/3,b=Math.cos(g)*.5,M=Math.sin(g)*.5,v=c.length/3;c.push(-b,0,-M,b,0,M,b,1,M,-b,1,-M);for(let[y,T]of[[-1,0],[1,0],[1,1],[-1,1]])l.push(y*b*.8,.75+.4*T,y*M*.8);u.push(a/3+.002,0,(a+1)/3-.002,0,(a+1)/3-.002,1,a/3+.002,1),d.push(v,v+1,v+2,v,v+2,v+3)}let h=new Mt;h.setAttribute("position",new et(c,3)),h.setAttribute("normal",new et(l,3)),h.setAttribute("uv",new et(u,2)),h.setIndex(d);let f=new pn(h,n,o.length),p=new _t;o.forEach((x,g)=>{p.position.set(x[0],.1,x[1]),p.rotation.y=x[4],p.scale.set(x[2],x[2],x[2]),p.updateMatrix(),f.setMatrixAt(g,p.matrix)}),f.castShadow=!0,f.receiveShadow=!1,f.customDepthMaterial=r,i.add(f)}}function c1(i,e,t){let n=Ta([Et(.09,6.4,.09,0,3.2,0),Et(.07,.07,1.9,0,6.35,.9),Et(.2,.09,.62,0,6.32,1.9),Et(.24,.5,.24,0,.35,0)]),s=new pn(n,t.metal,e.lamba.length),r=new _t;e.lamba.forEach((a,o)=>{r.position.set(a[0],.1,a[1]),r.rotation.y=a[2],r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),s.castShadow=!0,i.add(s)}function Et(i,e,t,n=0,s=0,r=0){let a=new Zi(i,e,t);return a.translate(n,s,r),a}function Ta(i){let e=[],t=[],n=[],s=[],r=0;for(let o of i){e.push(...o.attributes.position.array),t.push(...o.attributes.normal.array),n.push(...o.attributes.uv.array);for(let c of o.index.array)s.push(c+r);r+=o.attributes.position.count}let a=new Mt;return a.setAttribute("position",new et(e,3)),a.setAttribute("normal",new et(t,3)),a.setAttribute("uv",new et(n,2)),a.setIndex(s),a}function l1(i,e){let t=[],n=Pt+1.2;for(let f=1;f<3;f++)for(let p=1;p<3;p++)for(let[x,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let b=Xt[f]-x*(n+4.4)-g*(Pt+.6),M=Kt[p]-g*(n+4.4)+x*(Pt+.6);t.push({i:f,j:p,ns:!!g,dx:x,dz:g,x:b,z:M})}let s=Ta([Et(.14,4.6,.14,0,2.3,0),Et(.42,1.25,.3,0,4.3,.05),Et(2.7,.1,.1,-1.3,5.6,0),Et(.14,1.4,.14,0,5,0),Et(.42,1.25,.3,-2.6,5,.05)]),r=new pn(s,new St({color:"#23282c",roughness:.5,metalness:.3}),t.length),a=new _t,o=new tr(.145,16),c=new pn(o,new Nt({toneMapped:!1}),t.length*6),l=new Ne;t.forEach((f,p)=>{let x=Math.atan2(-f.dx,-f.dz);a.position.set(f.x,.1,f.z),a.rotation.set(0,x,0),a.updateMatrix(),r.setMatrixAt(p,a.matrix);for(let g=0;g<6;g++){let b=Yd(g<3?0:-2.6,(g<3?4.3:5)+.38-g%3*.38,.215).applyMatrix4(a.matrix),M=a.matrix.clone();M.setPosition(b),c.setMatrixAt(p*6+g,M),c.setColorAt(p*6+g,l.set("#111"))}}),r.castShadow=!0,c.frustumCulled=r.frustumCulled=!1,i.add(r,c);let u=["#ff2a1a","#ffb300","#19e36b"],d=["#2a0b08","#2a1f05","#06240f"],h={L:t,t:3,ns:0,son:-1};return h.durum=f=>{let p=h.t%22,x=p<9?2:p<11?1:0,g=p<11?0:p<20?2:1;return f?x:g},h.tick=f=>{h.t+=f;let p=h.durum(!0),x=h.durum(!1),g=p*3+x;g!==h.son&&(h.son=g,t.forEach((b,M)=>{let v=b.ns?p:x;for(let y=0;y<6;y++){let T=2-(2-y%3);c.setColorAt(M*6+y,l.set(y%3===v?u[y%3]:d[y%3]))}}),c.instanceColor.needsUpdate=!0)},h.tick(0),h}function In(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new go(n);return s.colorSpace=zt,s.anisotropy=4,s}function u1(i,e,t){let n=new Ct;n.position.set(t.x+t.rx*3.9,.16,t.z+t.rz*3.9),n.rotation.y=Math.atan2(-t.rx,-t.rz),i.add(n);let s=new St({color:"#2d3a42",roughness:.4,metalness:.6}),r=new je(Ta([Et(4.6,.12,1.7,0,2.55,-.1),Et(.09,2.5,.09,-2.15,1.25,-.8),Et(.09,2.5,.09,2.15,1.25,-.8),Et(.09,2.5,.09,-2.15,1.25,.5),Et(4.4,.06,.05,0,.3,-.85),Et(3,.07,.42,0,.5,-.5),Et(.08,.5,.35,-1.3,.25,-.5),Et(.08,.5,.35,1.3,.25,-.5)]),s);r.castShadow=r.receiveShadow=!0,n.add(r);let a=new je(Ta([Et(4.3,1.95,.03,0,1.4,-.86),Et(.03,1.95,1.3,-2.15,1.4,-.15)]),e.cam);n.add(a);let o=In(512,72,(f,p,x)=>{f.fillStyle="#0f7f8c",f.fillRect(0,0,p,x),f.fillStyle="#fff",f.font="700 46px BarlowC,sans-serif",f.textBaseline="middle",f.textAlign="center",f.fillText(t.ad.toLocaleUpperCase("tr")+" DURA\u011EI",p/2,x/2+3)}),c=new je(new sn(4.4,.6),new St({map:o,roughness:.5,emissive:"#ffffff",emissiveMap:o,emissiveIntensity:.25}));c.position.set(0,2.9,.76),n.add(c);let l=new je(Et(4.44,.64,.08),s);l.position.set(0,2.9,.7),l.castShadow=!0,n.add(l);let u=In(128,160,(f,p,x)=>{f.fillStyle="#1357b8",f.fillRect(0,0,p,x),f.strokeStyle="#fff",f.lineWidth=7,f.strokeRect(8,8,p-16,x-16),f.fillStyle="#fff",f.font="800 104px BarlowC,sans-serif",f.textAlign="center",f.textBaseline="middle",f.fillText("D",p/2,x/2+6)}),d=new je(Et(.07,2.7,.07,3.3,1.35,.7),e.metal);d.castShadow=!0,n.add(d);for(let f of[1,-1]){let p=new je(new sn(.62,.78),new St({map:u,roughness:.5}));p.position.set(3.3+.04*f,2.5,.7),p.rotation.y=f*Math.PI/2,n.add(p)}let h=In(256,384,(f,p,x)=>{let g=f.createLinearGradient(0,0,0,x);g.addColorStop(0,"#13a3b0"),g.addColorStop(1,"#0a4e63"),f.fillStyle=g,f.fillRect(0,0,p,x),f.fillStyle="#ffd23c",f.font="800 58px BarlowC,sans-serif",f.textAlign="center",f.fillText("\u0130ND\u0130 B\u0130ND\u0130",p/2,120),f.fillStyle="#fff",f.font="800 120px BarlowC,sans-serif",f.fillText("27 \u20BA",p/2,240),f.font="700 34px BarlowC,sans-serif",f.fillText("Bozuk para haz\u0131r olsun",p/2,320)});for(let f of[1,-1]){let p=new je(new sn(1.15,1.75),new St({map:h,roughness:.4}));p.position.set(-2.14+.035*f,1.4,-.15),p.rotation.y=f*Math.PI/2,n.add(p)}}function h1(i){let e=new St({color:"#d9cdb6",roughness:.9}),t=new St({color:"#6f8791",roughness:.45,metalness:.5}),n=new Ct,s=(r,a,o,c,l=e)=>{let u=new je(r,l);u.position.set(a,o,c),u.castShadow=!0,n.add(u)};s(new Zi(22,15,22),0,7.5,0),s(new vs(9,32,16,0,7,0,1.57),0,17,0,t),s(new $i(9.2,9.6,3,32),0,16,0);for(let[r,a]of[[-8,-8],[8,-8],[8,8],[-8,8]])s(new vs(3,20,10,0,7,0,1.57),r,15,a,t);for(let r of[-14,14])s(new $i(1.15,1.5,34,16),r,17,8),s(new $i(1.9,1.3,1.6,16),r,27,8),s(new $i(.9,1,8,16),r,37,8),s(new _o(1.2,7,16),r,44.5,8,t);n.position.set(150,0,-46),i.add(n)}var d1=new Float64Array(1),ZA=new Int32Array(d1.buffer);function $d(i,e){if(e===bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_a||e===qo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_a)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Qg(i){let e=new Map,t=new Map,n=i.clone();return e0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function e0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)e0(i.children[n],e.children[n],t)}var Ru=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new Cu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);a=ss.resolveURL(l,this.path)}else a=ss.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new da(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===r0){try{a[dt.KHR_BINARY_GLTF]=new vf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case dt.KHR_MATERIALS_UNLIT:a[d]=new sf;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Mf(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[d]=new Sf;break;case dt.KHR_MESH_QUANTIZATION:a[d]=new Tf;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function f1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nf=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ne(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],An);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ar(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ko(u),l.distance=d;break;case"spot":l=new rr(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},sf=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],An),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(r,r)}return Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],An)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],An),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],An),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},xf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},_f=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Cu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},yf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let p of d){let x=new it,g=new N,b=new vn,M=new N(1,1,1),v=new pn(p.geometry,p.material,h);for(let T=0;T<h;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&b.fromBufferAttribute(c.ROTATION,T),c.SCALE&&M.fromBufferAttribute(c.SCALE,T),v.setMatrixAt(T,x.compose(g,b,M));let y=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];v.instanceColor=new Yi(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(y===null){let m=v.geometry;y=new Mt,y.name=m.name;for(let _ in m.attributes)y.setAttribute(_,m.attributes[_]);for(let _ in m.morphAttributes)y.morphAttributes[_]=m.morphAttributes[_];m.index!==null&&y.setIndex(m.index),y.morphTargetsRelative=m.morphTargetsRelative;for(let _ of m.groups)y.addGroup(_.start,_.count,_.materialIndex);m.boundingBox!==null&&(y.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(y.boundingSphere=m.boundingSphere.clone()),y.drawRange.start=m.drawRange.start,y.drawRange.count=m.drawRange.count,y.userData=Object.assign({},m.userData),v.geometry=y}let S=c[T];y.setAttribute(T,new Yi(S.array,S.itemSize,S.normalized))}_t.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},r0="glTF",$o=12,t0={JSON:1313821514,BIN:5130562},vf=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$o,r=new DataView(e,$o),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===t0.JSON){let l=new Uint8Array(e,$o+a,o);this.content=n.decode(l)}else if(c===t0.BIN){let l=$o+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Af[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Af[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=wa[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}d(f)},o,l,An,h)})})}},Sf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Tf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Pu=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,p=e*l,x=p-l,g=-2*f+3*h,b=f-h,M=1-g,v=b-h+d;for(let y=0;y!==o;y++){let T=a[x+y+o],S=a[x+y+c]*u,m=a[p+y+o],_=a[p+y]*u;r[y]=M*T+v*S+g*m+b*_}return r}},p1=new vn,wf=class extends Pu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return p1.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n0={9728:Ot,9729:an,9984:ba,9985:kl,9986:Oo,9987:Li},i0={33071:$n,33648:Jr,10497:Ti},Qd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m1={CUBICSPLINE:void 0,LINEAR:qs,STEP:Ws},ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function x1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _1(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tf(t.attributes):e=i.indices+":"+tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tf(i.targets[n]);return e}function tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function y1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var v1=new it,Rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ci(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Do(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return pr(r,o,s),Fi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Qd[s.type],o=wa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Gt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Qd[s.type],l=wa[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==d){let b=Math.floor(h/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+b+":"+s.count,v=t.cache.get(M);v||(x=new l(o,b*f,s.count*f/u),v=new Ks(x,f/u),t.cache.add(M,v)),g=new bs(v,c,h%f/u,p)}else o===null?x=new l(s.count*c):x=new l(o,h,s.count*c),g=new Gt(x,c,p);if(s.sparse!==void 0){let b=Qd.SCALAR,M=wa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new M(a[1],v,s.sparse.count*b),S=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,_=T.length;m<_;m++){let R=T[m];if(g.setX(R,S[m*c]),c>=2&&g.setY(R,S[m*c+1]),c>=3&&g.setZ(R,S[m*c+2]),c>=4&&g.setW(R,S[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=n0[h.magFilter]||an,u.minFilter=n0[h.minFilter]||Li,u.wrapS=i0[h.wrapS]||Ti,u.wrapT=i0[h.wrapT]||Ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ot&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,p){t.parse(h,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let b=new on(g);b.needsUpdate=!0,f(b)}),t.load(ss.resolveURL(h,r.path),x,void 0,p)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Fi(h,a),h.userData.mimeType=a.mimeType||y1(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ys,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new oa,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let d=s[dt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],An),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,zt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=fn);let u=r.alphaMode||ef.OPAQUE;if(u===ef.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ef.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Nt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){let d=r.emissiveFactor;o.emissive=new Ne().setRGB(d[0],d[1],d[2],An)}return r.emissiveTexture!==void 0&&a!==Nt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Fi(d,r),t.associations.set(d,{materials:e}),r.extensions&&pr(s,d,r),d})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return s0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=_1(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=s0(new Mt,l,t),l.mode===ni.TRIANGLE_STRIP?h=h.then(f=>$d(f,qo)):l.mode===ni.TRIANGLE_FAN&&(h=h.then(f=>$d(f,_a))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?g1(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],g=a[f],b,M=l[f];if(g.mode===ni.TRIANGLES||g.mode===ni.TRIANGLE_STRIP||g.mode===ni.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),b=v&&y?new Js(x,M):new je(x,M),b.isSkinnedMesh===!0&&b.normalizeSkinWeights()}else if(g.mode===ni.LINES)b=new Qs(x,M);else if(g.mode===ni.LINE_STRIP)b=new $s(x,M);else if(g.mode===ni.LINE_LOOP)b=new po(x,M);else if(g.mode===ni.POINTS)b=new er(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(b.geometry.morphAttributes).length>0&&x1(b,r),b.name=t.createUniqueName(r.name||"mesh_"+e),Fi(b,r),g.extensions&&pr(s,b,g),t.assignFinalMaterial(b),d.push(b)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&pr(s,d[0],r),d[0];let h=new Ct;r.extensions&&pr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(_u.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new it;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zs(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],p=s.samplers[f.sampler],x=f.target,g=x.node,b=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",b)),c.push(this.getDependency("accessor",M)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],x=d[3],g=d[4],b=[];for(let v=0,y=h.length;v<y;v++){let T=h[v],S=f[v],m=p[v],_=x[v],R=g[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,S,m,_,R);if(w)for(let P=0;P<w.length;P++)b.push(w[P])}let M=new Po(r,void 0,b);return Fi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,v1)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new N().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new xs:l.length>1?u=new Ct:l.length===1?u=l[0]:u=new _t,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Fi(u,r),r.extensions&&pr(n,u,r),r.matrix!==void 0){let d=new it;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&pr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(Qg(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Rn||h instanceof on)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}As[r.path]===As.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(As[r.path]){case As.weights:u=es;break;case As.rotation:u=ts;break;case As.translation:case As.scale:u=Ms;break;default:n.itemSize===1?u=es:u=Ms;break}let d=s.interpolation!==void 0?m1[s.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new u(c[f]+"."+As[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ef(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ts?wf:Pu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function M1(i,e,t){let n=e.attributes,s=new jn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let u=Ef(wa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let x=Ef(wa[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function s0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Af[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ht.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),Fi(i,e),M1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?b1(i,e.targets,t):i})}var a0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(b){r=b.instance,r.exports.__wasm_call_ctors()});function o(b){for(var M=new Uint8Array(b.length),v=0;v<b.length;++v){var y=b.charCodeAt(v);M[v]=y>96?y-97:y>64?y-39:y+4}for(var T=0,v=0;v<b.length;++v)M[T++]=M[v]<60?n[M[v]]:(M[v]-60)*64+M[++v];return M.buffer.slice(0,T)}function c(b,M,v,y,T,S,m){var _=b.exports.sbrk,R=y+3&-4,w=_(R*T),P=_(S.length),I=new Uint8Array(b.exports.memory.buffer);I.set(S,P);var L=M(w,y,T,P,S.length);if(L==0&&m&&m(w,R,T),v.set(I.subarray(w,w+y*T)),_(w-_(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(b){var M={object:new Worker(b),pending:0,requests:{}};return M.object.onmessage=function(v){var y=v.data;M.pending-=y.count,M.requests[y.id][y.action](y.value),delete M.requests[y.id]},M}function p(b){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),v=new Blob([M],{type:"text/javascript"}),y=URL.createObjectURL(v),T=d.length;T<b;++T)d[T]=f(y);for(var T=b;T<d.length;++T)d[T].object.postMessage({});d.length=b,URL.revokeObjectURL(y)}function x(b,M,v,y,T){for(var S=d[0],m=1;m<d.length;++m)d[m].pending<S.pending&&(S=d[m]);return new Promise(function(_,R){var w=new Uint8Array(v),P=++h;S.pending+=b,S.requests[P]={resolve:_,reject:R},S.object.postMessage({id:P,count:b,size:M,source:w,mode:y,filter:T},[w.buffer])})}function g(b){var M=b.data;self.ready.then(function(v){if(!M.id)return self.close();try{var y=new Uint8Array(M.count*M.size);c(v,v.exports[M.mode],y,M.count,M.size,M.source,v.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:M.id,count:M.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(b){p(b)},decodeVertexBuffer:function(b,M,v,y,T){c(r,r.exports.meshopt_decodeVertexBuffer,b,M,v,y,r.exports[l[T]])},decodeIndexBuffer:function(b,M,v,y){c(r,r.exports.meshopt_decodeIndexBuffer,b,M,v,y)},decodeIndexSequence:function(b,M,v,y){c(r,r.exports.meshopt_decodeIndexSequence,b,M,v,y)},decodeGltfBuffer:function(b,M,v,y,T,S){c(r,r.exports[u[T]],b,M,v,y,r.exports[l[S]])},decodeGltfBufferAsync:function(b,M,v,y,T){return d.length>0?x(b,M,v,u[y],l[T]):a.then(function(){var S=new Uint8Array(b*M);return c(r,r.exports[u[y]],S,b,M,v,r.exports[l[T]]),S})}}})();var c0=Math.PI,zn={gece:{value:0},islak:{value:0},t:{value:0},doy:{value:1.1},kon:{value:.14}};function l0(){ot.tonemapping_fragment+=`
#if defined( TONE_MAPPING )
{vec3 q=gl_FragColor.rgb;float l=dot(q,vec3(.2126,.7152,.0722));q=mix(vec3(l),q,1.13);vec3 e=clamp(q,0.,1.);q=mix(q,e*e*(3.-2.*e),.16);q+=mix(vec3(.004,.007,.013),vec3(.008,.004,-.006),smoothstep(0.,.75,l));gl_FragColor.rgb=max(q,0.);}
#endif
`}function u0(i){i.sehir.onBeforeCompile=e=>{e.uniforms.uG=zn.gece,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uG;float hs(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(uG>0.){vec3 b=diffuseColor.rgb;float l=dot(b,vec3(.3,.6,.1));if(vMapUv.y>.7902&&vMapUv.y<.9895)totalEmissiveRadiance+=b*b*vec3(1.5,1.2,.92)*uG*1.5*(.55+.45*hs(vec3(floor(vMapUv.x*6.),1.,2.)));
else if(vMapUv.y<.7902){float c=hs(floor(vec3(vW.x/2.7,(vW.y-4.7)/3.05,vW.z/2.7))),m=1.-smoothstep(.10,.2,l);totalEmissiveRadiance+=m*step(.62,c)*mix(vec3(1.,.62,.28),vec3(.75,.85,1.),step(.93,c))*(.35+.5*fract(c*37.))*uG*1.15;}}`)};for(let[e,t]of[[i.yol,1],[i.kaldirim,.45]]){let n=e.onBeforeCompile;e.onBeforeCompile=s=>{n(s),s.uniforms.uI=zn.islak,s.fragmentShader=s.fragmentShader.replace("varying vec3 vW;","varying vec3 vW;uniform float uI;float su=0.;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
su=smoothstep(.5,.62,nn(vW.xz*.23+7.)*.6+nn(vW.xz*.9)*.4)*uI*${t.toFixed(2)};roughnessFactor=mix(roughnessFactor,mix(.42,.05,su),uI*${t.toFixed(2)});diffuseColor.rgb*=1.-uI*(.36+.2*su)*${(t*.6+.4).toFixed(2)};`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,su*.94));`)}}}var o0=null,h0=()=>o0=o0||In(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),d0=i=>new Nt({map:h0(),transparent:!0,depthWrite:!1,blending:Ss,fog:!0,...i});function f0(i,e){let t=e.lamba.length,n=new sn(17,17);n.rotateX(-c0/2);let s=d0({color:"#ffb765",opacity:.62,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),r=new pn(n,s,t),a=new _t,o=[];e.lamba.forEach((u,d)=>{let h=u[0]+Math.sin(u[2])*1.9,f=u[1]+Math.cos(u[2])*1.9;a.position.set(h,.19,f),a.updateMatrix(),r.setMatrixAt(d,a.matrix),o.push(h,6.33,f)}),r.renderOrder=3,r.frustumCulled=!1;let c=new Mt;c.setAttribute("position",new et(o,3));let l=new er(c,new ys({map:h0(),color:"#ffd9a0",size:2.6,transparent:!0,depthWrite:!1,blending:Ss,toneMapped:!1}));return l.frustumCulled=!1,i.add(r,l),r.visible=l.visible=!1,u=>{r.visible=l.visible=u>0}}var Cf=null;function Pf(i,e,t,n,s=.62){let r=[],a=[],o=[],c=[],l=0,u=(f,p,x,g,b)=>{r.push(...f,...p,...x,...g),a.push(0,0,1,0,1,1,0,1);for(let M=0;M<4;M++)o.push(...b);c.push(l,l+1,l+2,l,l+2,l+3),l+=4};for(let f of[1,-1]){let p=f*t;u([p+s,n-s,-i],[p-s,n-s,-i],[p-s,n+s,-i],[p+s,n+s,-i],[1.5,1.35,1.05]);let x=s*.62;u([p-x,n+.14-x,e],[p+x,n+.14-x,e],[p+x,n+.14+x,e],[p-x,n+.14+x,e],[1.1,.06,.03])}u([-2.3,.05,-i],[2.3,.05,-i],[2.9,.05,-i-11],[-2.9,.05,-i-11],[.34,.31,.24]);let d=new Mt;d.setAttribute("position",new et(r,3)),d.setAttribute("uv",new et(a,2)),d.setAttribute("color",new et(o,3)),d.setIndex(c),Cf=Cf||d0({vertexColors:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});let h=new je(d,Cf);return h.renderOrder=4,h.visible=!1,h}function p0(i){let t=[],n=[];for(let h=0;h<1100;h++){let f=Math.random()*36,p=Math.random()*16,x=Math.random()*36;t.push(f,p,x,f,p,x),n.push(0,1)}let s=new Mt;s.setAttribute("position",new et(t,3)),s.setAttribute("e",new et(n,1));let r=new Mn({transparent:!0,depthWrite:!1,uniforms:{t:zn.t,k:{value:new N},r:{value:new Ne("#c3d2dc")},hz:{value:new N}},vertexShader:"attribute float e;uniform float t;uniform vec3 k,hz;varying float a;void main(){vec3 p=position;p.y-=t*13.;p.x+=t*1.2;p-=k-vec3(18.,6.,18.);p=mod(p,vec3(36.,16.,36.))+k-vec3(18.,6.,18.);p+=e*(vec3(-.04,.5,0.)+hz*.03);vec4 v=viewMatrix*vec4(p,1.);a=(.42-e*.3)*smoothstep(1.,4.,-v.z);gl_Position=projectionMatrix*v;}",fragmentShader:"uniform vec3 r;varying float a;void main(){gl_FragColor=vec4(r,a*.75);}"}),a=new Qs(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=6,i.add(a);let o=90,c=new ir(.05,.075,12);c.rotateX(-c0/2);let l=new pn(c,new Nt({color:"#dfe9ee",transparent:!0,opacity:.22,depthWrite:!1}),o),u=[];for(let h=0;h<o;h++)u.push([0,0,Math.random()]);l.frustumCulled=!1,l.visible=!1,i.add(l);let d=new _t;return{ac(h){a.visible=l.visible=!!h},tik(h,f,p,x){if(a.visible){r.uniforms.k.value.copy(f.position),r.uniforms.hz.value.set(-p,0,-x);for(let g=0;g<o;g++){let b=u[g];if(b[2]+=h*2.6,b[2]>1){b[2]=0,f.getWorldDirection(d.position);let v=4+Math.random()*24,y=(Math.random()-.5)*v*1.3,T=d.position,S=Math.hypot(T.x,T.z)||1,m=T.x/S,_=T.z/S;b[0]=f.position.x+m*v-_*y,b[1]=f.position.z+_*v+m*y}d.position.set(b[0],.03,b[1]);let M=.2+b[2]*1.1;d.scale.set(M,1,M),b[2]>.97&&d.scale.set(0,0,0),d.updateMatrix(),l.setMatrixAt(g,d.matrix)}l.instanceMatrix.needsUpdate=!0}}}}var Aa=[["Fabrika",null],["Kar beyaz\u0131","#f1f2ef"],["Krem","#e6d9b8"],["Bal sar\u0131s\u0131","#e8a812"],["Turuncu","#d9591a"],["Al","#b3161b"],["Bordo","#5e0f1c"],["Mor","#54337d"],["G\xF6k mavisi","#4f93c8"],["Bo\u011Faz mavisi","#12488f"],["Lacivert","#0f1f45"],["Turkuaz","#10949c"],["\xC7am ye\u015Fili","#1c5a3a"],["F\u0131st\u0131k","#8fae4b"],["F\xFCme","#4a5157"],["Siyah","#121416"]];function If(i,e){let t=i.userData.bu={rA:{value:new Ne},rB:{value:new Ne},kA:{value:0},kB:{value:0},ton:{value:new bt(...e.ton||[0,0,2,1])},bey:{value:new de(...e.bey||[2,1])},yer:{value:new it},lmA:{value:new bt(...(e.lm||[0,0,1,1]).slice(0,4))},lmB:{value:e.lm?e.lm[4]:0}};i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 yer;varying vec3 vBu;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBu=(yer*vec4(position,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rA,rB;uniform float kA,kB;uniform vec4 ton;uniform vec2 bey;uniform vec4 lmA;uniform float lmB;varying vec3 vBu;`).replace("#include <map_fragment>",`#include <map_fragment>
if(kA+kB>0.){vec3 p=sqrt(max(diffuseColor.rgb,0.));float mx=max(p.r,max(p.g,p.b)),mn=min(p.r,min(p.g,p.b)),dd=mx-mn,sa=dd/max(mx,1e-3);
float h=dd<1e-3?0.:mx==p.r?mod((p.g-p.b)/dd,6.):mx==p.g?(p.b-p.r)/dd+2.:(p.r-p.g)/dd+4.;h*=60.;float ha=abs(mod(h-ton.x+540.,360.)-180.);
float qA=(1.-smoothstep(ton.y*.75,ton.y,ha))*smoothstep(ton.z*.75,ton.z*1.15,sa)*kA;
float qB=smoothstep(bey.x-.1,bey.x,mx)*(1.-smoothstep(.14,.24,sa))*kB;
if(lmB>0.&&vBu.z<-1.){vec2 d=abs(vec2(abs(vBu.x)-lmA.x,vBu.y-lmA.y))/lmA.zw;float lm=smoothstep(.92,1.04,pow(pow(d.x,lmB)+pow(d.y,lmB),1./lmB));qA*=lm;qB*=lm;} // far cam\u0131 boyanmaz
float lA=mx/ton.w,lB=mx/bey.y;diffuseColor.rgb=mix(diffuseColor.rgb,rA*min(lA*lA,1.35),qA);diffuseColor.rgb=mix(diffuseColor.rgb,rB*min(lB*lB,1.15),qB);}`)},i.customProgramCacheKey=()=>"boya",i.needsUpdate=!0}function m0(i,e,t){let n=i.userData.bu;if(!n)return;let s=(r,a,o)=>{let c=Aa[o]&&Aa[o][1];n[r].value=c?1:0,c&&n[a].value.set(c)};s("kA","rA",e||0),s("kB","rB",t||0)}var Ln=Math.PI,g0=i=>fetch(i).then(e=>e.arrayBuffer()).then(e=>{let t=new DataView(e).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),b:e,o:4+t}});function ec(i,e){let t="g_"+e;if(i[t])return i[t];let n=i.h[e],s=new Mt,r=n.n,a=new Uint16Array(i.b,i.o+n.p,r*3),o=new Float32Array(r*3);for(let c=0;c<r*3;c++)o[c]=n.lo[c%3]+(n.hi[c%3]-n.lo[c%3])*a[c]/65535;if(s.setAttribute("position",new Gt(o,3)),s.setAttribute("normal",new Gt(new Int8Array(i.b,i.o+n.N,r*3).slice(),3,!0)),n.u!==void 0){let c=new Uint16Array(i.b,i.o+n.u,r*2),l=new Float32Array(r*2);for(let u=0;u<r*2;u++)l[u]=c[u]/65535;s.setAttribute("uv",new Gt(l,2))}return n.s!==void 0&&(s.setAttribute("skinIndex",new Gt(new Uint8Array(i.b,i.o+n.s,r*4).slice(),4)),s.setAttribute("skinWeight",new Gt(new Uint8Array(i.b,i.o+n.w,r*4).slice(),4,!0))),s.setIndex(new Gt(r<65536?new Uint16Array(i.b,i.o+n.f,n.t*3).slice():new Uint32Array(i.b,i.o+n.f,n.t*3).slice(),1)),s.computeBoundingSphere(),i[t]=s}var y0=(i,e=1)=>{let t=new Ci().load(i);return t.flipY=!1,e&&(t.colorSpace=zt),t.anisotropy=4,t},Lf=null;function Lu(i,e,t=.72){Lf=Lf||In(64,128,(r,a,o)=>{let c=r.createRadialGradient(a/2,a/2,2,a/2,a/2,a/2);c.addColorStop(0,"rgba(0,0,0,1)"),c.addColorStop(.55,"rgba(0,0,0,.75)"),c.addColorStop(1,"rgba(0,0,0,0)"),r.save(),r.scale(1,2),r.fillStyle=c,r.fillRect(0,0,a,a),r.restore()});let n=new sn(i,e);n.rotateX(-Ln/2);let s=new je(n,new Nt({map:Lf,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return s.position.y=.02,s.renderOrder=2,s}var b0=new N,x0=new N,S1=new vn,T1=new vn,Qo={};function w1(i,e){let t=i+e;if(Qo[t])return Qo[t];let n=new St({map:Qo["t"+i]||(Qo["t"+i]=y0("model/"+i+".webp")),roughness:.85});return n.color.set(["#ffffff","#ffe9d2","#d8e4ff","#e4ffe6","#ffdfe0"][e%5]),Qo[t]=n}function Ff(i,e,t){let n=i.h[e],s=n.b.map(u=>{let d=new xs;return d.name=u[0].replace(/^rp_nathan_animated_003_walking_/,"").replace(/_\d+$/,""),d}),r={};n.b.forEach((u,d)=>{let h=u[1]<0?[0,0,0]:n.b[u[1]].slice(2);s[d].position.set(u[2]-h[0],u[3]-h[1],u[4]-h[2]),u[1]>=0&&s[u[1]].add(s[d]),r[s[d].name]=s[d]});let a=new Js(ec(i,e),w1(e,t)),o=new Ct,c=new Ct;o.rotation.y=Ln,o.add(a),n.b.forEach((u,d)=>{u[1]<0&&a.add(s[d])}),c.add(o),o.scale.setScalar([1,.97,1.02,.95,1][t%5]),a.updateMatrixWorld(!0),a.bind(new Zs(s)),a.castShadow=!0,a.frustumCulled=!1,c.add(Lu(.8,.7,.55));let l={g:c,m:a,B:r,ad:e,faz:Math.random()*6,h0:r.hip?r.hip.position.y:0,yuru:0,el:0};return ku(l,{}),l}function Ea(i,e,t,n,s,r){let a=i.B[e],o=i.B[t];if(!a||!o)return;let c=S1.set(0,0,0,1),l=a.parent,u=[];for(;l&&l.isBone;)u.push(l),l=l.parent;for(let d=u.length-1;d>=0;d--)c.multiply(u[d].quaternion);b0.set(n,s,r).normalize().applyQuaternion(T1.copy(c).invert()),x0.copy(o.position).normalize(),a.quaternion.setFromUnitVectors(x0,b0)}function ku(i,e){let t=i.B,n=e.yuru||0,s=i.faz,r=Math.sin(s)*n,a=Math.cos(s)*n,o=(c,l,u)=>{t[c]&&t[c].rotation.set(l,u||0,0)};o("spine_01",.02,-r*.05),o("spine_02",0,-r*.05),o("spine_03",0,0),o("neck",0,(e.bak||0)*.35),o("head",e.egil||0,(e.bak||0)*.65),t.hip&&(t.hip.position.y=i.h0-Math.abs(r)*.018);for(let[c,l]of[["l",1],["r",-1]]){let u=r*l,d=Math.max(0,-a*l)*.85+.06*n;if(Ea(i,"upperleg_"+c,"lowerleg_"+c,l*.05,-1,u*.52),Ea(i,"lowerleg_"+c,"foot_"+c,l*.02,-1,u*.52-d*.9),l<0&&e.el>.02){let h=e.el,f=Math.sin(i.faz*3)*.25*h;Ea(i,"upperarm_r","lowerarm_r",-.35-.3*h,-1+1.5*h,.35*h),Ea(i,"lowerarm_r","hand_r",-.1+f,-1+2.1*h,.2*h)}else Ea(i,"upperarm_"+c,"lowerarm_"+c,l*.19,-1,-u*.42),Ea(i,"lowerarm_"+c,"hand_"+c,l*.08,-1,-u*.42+.22)}}var Nf=[6,2,1,3,8,5];function A1(i){i.updateWorldMatrix(!0,!1);let e=new Mt,t=i.geometry.attributes,n=(s,r)=>{let a=s.count,o=new Float32Array(a*r);for(let c=0;c<a;c++)o[c*r]=s.getX(c),o[c*r+1]=s.getY(c),r>2&&(o[c*r+2]=s.getZ(c));return new Gt(o,r)};return e.setAttribute("position",n(t.position,3)),e.setAttribute("normal",n(t.normal,3)),e.setAttribute("uv",n(t.uv,2)),e.setIndex(i.geometry.index),e.applyMatrix4(i.matrixWorld),e.rotateY(-Ln/2),e.computeBoundingSphere(),e}function _0(i){if(i.pm)return i.pm;let e=i.pm=i.m.clone();return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#if defined(USE_COLOR)||defined(USE_COLOR_ALPHA)||defined(USE_INSTANCING_COLOR)
{vec3 p=diffuseColor.rgb;float mx=max(p.r,max(p.g,p.b)),sa=(mx-min(p.r,min(p.g,p.b)))/max(mx,1e-3);diffuseColor.rgb*=mix(vec3(1.),vColor.rgb,smoothstep(.36,.56,mx)*(1.-smoothstep(.16,.28,sa)));}
#endif`)},e.customProgramCacheKey=()=>"parkboya",e}var kf={};function E1(i,e,t){let n=e+t;if(kf[n])return kf[n];let s=i.kl[e].m.clone();return If(s,{bey:[.66,.96]}),s.userData.bu.kB.value=1,s.userData.bu.rB.value.set(t),kf[n]=s}async function v0(){let i=new Ru;i.setMeshoptDecoder(a0);let[e,t,n]=await Promise.all([g0("model/arac.bin"),g0("model/insan.bin"),i.loadAsync("model/trafik.glb")]),s={};n.scene.traverse(o=>{if(!o.isMesh)return;let[c,l]=o.name.split("_");s[c]=s[c]||{},s[c][l]=A1(o),s[c].m=o.material,o.material.envMapIntensity=1.1,o.material.map&&(o.material.map.anisotropy=4)});let r=new St({map:y0("model/oto.webp"),roughness:.32,metalness:.25,envMapIntensity:1.25}),a=r.clone();return a.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <map_fragment>",`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.33)),mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vO.y>.34&&mx>.09&&(mx-mn>.12||l>.3)){float b=step(.62,vO.y)*step(vO.y,.86)*step(.72,abs(vO.x));diffuseColor.rgb=mix(vec3(.82,.84,.85),vec3(.012,.05,.28),b);}}`)},a.customProgramCacheKey=()=>"polis",{A:e,I:t,om:r,pm:a,L:i,kl:s,glb:{}}}var Uf=(i,e)=>i.glb[e.dosya]||(i.glb[e.dosya]=i.L.loadAsync("model/"+e.dosya+".glb").catch(t=>{throw delete i.glb[e.dosya],t}));function M0(i,e,t){let n=new _t,s=(f,p)=>{let x=(f[3]*7+p*3)%11;return x<6?Nf[x]:["kerkenez","toygar","turna","kerkenez","toygar"][x-6]},r=t.map(s),a=[...new Set(r)],o=["#f4f3ee","#b3161b","#12488f","#e6d9b8","#4a5157","#1c5a3a","#4f93c8","#5e0f1c","#dfe3e6"].map(f=>new Ne(f)),c={},l=(f,p,x,g)=>{let b=new pn(f,x,p);return b.count=0,b.frustumCulled=!1,b.castShadow=b.receiveShadow=!g,i.add(b),b};for(let f of a){let p=r.filter(g=>g===f).length,x=e.kl[f];c[f]=x?[l(x.y,Math.min(p,14),_0(x)),l(x.u,p,_0(x))]:[l(ec(e.A,"oto"+f),Math.min(p,14),e.om),l(ec(e.A,"oto"+f+"u"),p,e.om)],c[f][1].castShadow=!1}let u=Lu(2.5,5.2),d=l(u.geometry,t.length,u.material,1);d.renderOrder=2;let h=t.map((f,p)=>{n.position.set(f[0],.01,f[1]),n.rotation.y=-f[2]-Ln/2,n.updateMatrix();let x=n.matrix.clone();return n.position.y=.03,n.updateMatrix(),[x,n.matrix.clone(),r[p],o[(p*5+f[3])%o.length]]});return(f,p,x,g,b)=>{let M={};for(let y of a)M[y]=[0,0];let v=0;t.forEach((y,T)=>{let S=y[0]-f,m=y[1]-p,_=Math.hypot(S,m);if(_>170||S*x+m*g<(b?-60:-14))return;let R=h[T],w=R[2],P=_<(e.kl[w]?19:30)&&M[w][0]<14?0:1;e.kl[w]&&c[w][P].setColorAt(M[w][P],R[3]),c[w][P].setMatrixAt(M[w][P]++,R[0]),_<110&&d.setMatrixAt(v++,R[1])});for(let y of a)for(let T of[0,1])c[y][T].count=M[y][T],c[y][T].instanceMatrix.needsUpdate=!0,c[y][T].instanceColor&&(c[y][T].instanceColor.needsUpdate=!0);d.count=v,d.instanceMatrix.needsUpdate=!0}}function R1(){let i=new Ct,e=new je(Et(1.05,.1,.26,0,1.5,.12),new St({color:"#20262b",roughness:.4})),t=(r,a)=>{let o=new je(Et(.44,.13,.22,a,1.6,.12),new Nt({color:r,toneMapped:!1}));return i.add(o),o},n=t("#1840ff",-.29),s=t("#ff1e14",.29);return i.add(e),{g:i,tik(r,a){let o=r*(a?5:2.2)%1<.5;n.material.color.set(o?"#5b86ff":"#0a1238"),s.material.color.set(o?"#330806":"#ff4a38")}}}var C1={0:["kerkenez","#f4f3ee"],3:["toygar","#b3161b"],4:["turna","#dfe3e6"],5:["kerkenez","#f2a900",1],8:["kerkenez","#12488f"],10:["toygar","#e6d9b8"],11:["kerkenez","#5e0f1c"],14:["kerkenez","#f2a900",1],15:["turna","#10949c"],16:["toygar","#4f93c8"]},Df=null,P1=()=>(Df=Df||new Nt({map:In(128,48,(i,e,t)=>{i.fillStyle="#ffd23c",i.fillRect(0,0,e,t),i.fillStyle="#14181c",i.font="800 38px BarlowC,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("TAKS\u0130",e/2,t/2+3)})}),new je(Et(.44,.15,.16,0,1.52,-.1),Df)),Iu=class{constructor(e,t,n,s=2){this.L=[],this.om=t.om,this.pm=t.pm,this.isik=n;let r=0;for(let a=0;a<3;a++)for(let o=0;o<3;o++){let c=Xt[a]+Bn,l=Xt[a+1]-Bn,u=Kt[o]+Bn,d=Kt[o+1]-Bn,h=7.2,f=l-c-2*h,p=d-u-2*h,x=Ln/2*h,g=2*(f+p)+4*x,b=v=>{v=(v%g+g)%g;let y=[[f,1,0,c+h,u],[x,0],[p,0,1,l,u+h],[x,1],[f,-1,0,l-h,d],[x,2],[p,0,-1,c,d-h],[x,3]],T=[[l-h,u+h,-Ln/2],[l-h,d-h,0],[c+h,d-h,Ln/2],[c+h,u+h,Ln]];for(let S of y){if(v<S[0]){if(S.length>2)return[S[3]+S[1]*v,S[4]+S[2]*v,S[1],S[2]];let m=T[S[1]],_=m[2]+v/h;return[m[0]+Math.cos(_)*h,m[1]+Math.sin(_)*h,-Math.sin(_),Math.cos(_)]}v-=S[0]}},M=[[f-5.4,a+1,o,0],[f+x+p-5.4,a+1,o+1,1],[2*f+2*x+p-5.4,a,o+1,0],[2*f+3*x+2*p-5.4,a,o,1]].filter(v=>v[1]>0&&v[1]<3&&v[2]>0&&v[2]<3);for(let v=0;v<s;v++){let y=new Ct,T=Nf[r%Nf.length],S=C1[r],m=S&&t.kl[S[0]],_=S?E1(t,S[0],S[1]):t.om,R=new je(m?m.y:ec(t.A,"oto"+T),_),w=new je(m?m.u:ec(t.A,"oto"+T+"u"),_);S&&S[2]&&y.add(P1()),R.castShadow=R.receiveShadow=!0,y.add(R,w,Lu(2.5,5.2));let P=new je(Ta([Et(.3,.12,.03,-.62,.78,2.2),Et(.3,.12,.03,.62,.78,2.2)]),new Nt({color:"#ff2a18",toneMapped:!1}));P.visible=!1;let I=Pf(2.12,2.12,.62,.72);y.add(I);let L=null;r%5===2&&(L=R1(),y.add(L.g),R.material=w.material=t.pm),e.add(y),this.L.push({kls:!!m,kos:[f,f+x+p,2*f+2*x+p,2*f+3*x+2*p],kq:x,po:L,far:I,g:y,m:R,mu:w,yol:b,Lt:g,s:g*(v/s)+r*13%30,v:6,dur:M,ad:a*3+o,fr:P,mx:7.5+r*37%10/5,x:0,z:0,dx:1,dz:0,kz:0,ky:0,kc:0}),r++}}}ac(e,t){for(let n=0;n<6;n++)for(let s of this.L){let r=s.yol(s.s);(Math.hypot(r[0]-e,r[1]-t)<24||this.L.some(a=>a!==s&&a.ad===s.ad&&((a.s-s.s)%s.Lt+s.Lt)%s.Lt<12))&&(s.s=(s.s+17)%s.Lt),s.kc=s.kz=s.ky=s.carp=0}}tick(e,t,n,s){this.zt=(this.zt||0)+e,t&&(t.nok=[[t.x,t.z],[t.x+t.fx*t.b,t.z+t.fz*t.b],[t.x-t.fx*t.b,t.z-t.fz*t.b],[t.x+t.fx*t.b*.5,t.z+t.fz*t.b*.5],[t.x-t.fx*t.b*.5,t.z-t.fz*t.b*.5]]);for(let r of this.L){r.po&&(r.po.g.visible=!!this.polis,r.m.material=r.mu.material=this.polis?this.pm:this.om,this.polis&&r.po.tik(this.zt,r.uyari)),r.far.visible=!!this.gece;let a=Math.hypot(r.x-n,r.z-s);r.g.visible=a<190&&a>3.1;{let x=r.kls?19:30;r.m.visible=a<x,r.mu.visible=a>=x}let o=r.mx,c=r.yol(r.s),l=r.yol(r.s+6);Math.abs(c[2]*l[3]-c[3]*l[2])>.25&&(o=4.2);for(let x of r.dur){let g=x[0]-r.s%r.Lt;g>-1&&g<22&&this.isik.durum(!!x[3])<2&&(o=Math.min(o,g<1?0:g*.62))}for(let x of this.L)if(x!==r&&x.ad===r.ad){let g=((x.s-r.s)%r.Lt+r.Lt)%r.Lt;g<16&&(o=Math.min(o,Math.max(0,(g-7)*.7)))}let u=0;if(t&&Math.abs(t.x-r.x)+Math.abs(t.z-r.z)<34){let x=b=>{for(let M=1.5;M<17;M+=1.5){let v=r.yol(r.s+M),y=v[0]-v[3]*b,T=v[1]+v[2]*b;for(let S of t.nok)if(Math.abs(S[0]-y)<2.2&&Math.abs(S[1]-T)<2.2&&Math.hypot(S[0]-y,S[1]-T)<2.12)return M}return 99};for(let b of r.kos){let M=((b-r.s)%r.Lt+r.Lt)%r.Lt;if(M>7)continue;let v=r.yol(b+r.kq+3),y=v[0]-t.x,T=v[1]-t.z,S=y*t.fx+T*t.fz;Math.abs(y*t.fz-T*t.fx)<2.6&&t.v>1&&S>-3&&S<9+t.v*2.4&&t.fx*v[2]+t.fz*v[3]>.6&&(o=Math.min(o,M<1.2?0:M*.7))}let g=x(r.ky);if(g<99){if(o=Math.min(o,Math.max(0,(g-4.4)*.8)),g<8&&(r.kz+=e,(r.kz>3&&r.kz-e<=3||r.kz>10&&(r.kz-e)%6>r.kz%6)&&t.korna&&t.korna(r),r.kz>3.4&&!r.kc)){let b=0,M=0;for(let v of[1,1.7,-1.4,-2.4,-3.4]){let y=x(v)-Math.abs(v-r.ky)*.6;y>M&&(M=y,b=v)}M>9&&(r.kc=1,r.kh=b,r.kt=9)}}else r.kc||(r.kz=0);if(r.kc){u=r.kh,r.kt-=e,o=Math.min(o,2.6),Math.abs(u-r.ky)>.5&&g<5.5&&(o=Math.max(o,.7)),g<3.1&&(o=0);let b=Math.hypot(t.x-r.x,t.z-r.z);((t.x-r.x)*r.dx+(t.z-r.z)*r.dz<-4.5||r.kt<0||b>26)&&(r.kc=0,r.kz=0)}}else r.kc=0,r.kz=0;let d=u-r.ky,h=(.25+r.v*.45)*e;r.ky+=Math.max(-h,Math.min(h,d)),r.carp>0&&(r.carp-=e,o=0),r.v+=Math.max(-9*e,Math.min(2.6*e,o-r.v)),r.v<.02&&(r.v=0),r.s=(r.s+r.v*e)%r.Lt;let f=r.yol(r.s);r.dx=f[2],r.dz=f[3],r.x=f[0]-f[3]*r.ky,r.z=f[1]+f[2]*r.ky;let p=Math.max(-.35,Math.min(.35,d))*(r.v>.2?1:0);r.sa=(r.sa||0)+(p-(r.sa||0))*Math.min(1,e*3),r.g.position.set(r.x,.01,r.z),r.g.rotation.y=Math.atan2(-f[2],-f[3])-r.sa}}},Gn=[{id:0,ad:"G\xFCvercin",dosya:"emektar",ton:[184,26,.45,.61],bey:[.7,.95],ra:"\u015Eerit",rb:"G\xF6vde",far:[2.88,3,.75,.97],img:"1-emektar",oz:"Al\xE7ak ve kolay s\xFCr\xFC\u015F",on:-1.705,arka:1.62,ty:.815,ry:.395,yb:3,yan:1.065,lv:[-1.55,2.93],pO:[-3.005,.6],pA:[2.93,.98,.36],kx:-.52,pl:"56 D 001"},{id:1,ad:"Kumru",dosya:"nostalji",ton:[205,26,.2,.72],bey:[.68,.95],ra:"Alt g\xF6vde",rb:"\xDCst g\xF6vde",far:[3.06,3.12,.745,.99],kor:"eski",img:"2-nostalji",oz:"Yolcu daha zor k\u0131zar",on:-1.861,arka:1.489,ty:.775,ry:.433,yb:3.15,yan:1.085,lv:[-1.75,2.73],pO:[-3.16,.72],pA:[3.165,.72,0],kx:-.95,mem:.6,cam:[-2.35,2.5,1.34,2.1,1],pl:"56 D 056"},{id:2,ad:"Atmaca",dosya:"modern",ton:[184,26,.45,.66],bey:[.7,.95],ra:"\u015Eerit",rb:"G\xF6vde",far:[3.13,3.4,.74,.98],kor:"havali",img:"3-modern",oz:"\xC7abuk kalkar, iyi durur",on:-2.396,arka:1.771,ty:.85,ry:.345,yb:3.4,yan:.955,lv:[-1.15,2.67],pO:[-3.41,.62],pA:[3.41,.8,0],kx:-.35,guc:1.25,pl:"56 D 734"},{id:3,ad:"\u015Eahbaz",dosya:"agirabi",ton:[357,22,.6,.42],bey:[.68,.95],ra:"Alt g\xF6vde",rb:"\xDCst g\xF6vde",far:[3.22,3.45,.74,1.01],kor:"tir",img:"4-agir-abi",oz:"18 yolcu al\u0131r",on:-2.439,arka:1.822,ty:.829,ry:.355,yb:3.45,yan:.975,lv:[-1.1,2.67],pO:[-3.46,.56],pA:[3.43,.8,0],kx:-.35,kap:18,pl:"56 D 999"},{id:4,ad:"H\xFCma",dosya:"vip",ton:[215,34,.55,.2],ra:"G\xF6vde",far:[2.98,3.35,.86,1.08],kor:"zarif",img:"5-vip",oz:"Yar\u0131 yar\u0131ya fazla kazan\xE7",on:-2.233,arka:1.996,ty:.905,ry:.401,yb:3.3,yan:1.13,lv:[-1.1,2.82],pO:[-3.31,.6],pA:[3.3,.78,0],kx:-.3,guc:1.1,kaz:1.5,renk:[1.3,1.45,1.9],pl:"56 D 777"},{id:5,ad:"K\u0131rlang\u0131\xE7",dosya:"hatch",img:"6-kirlangic",oz:"K\xFC\xE7\xFCk ve \xE7evik",tip:"oto",on:-1.196,arka:1.345,ty:.697,ry:.34,yb:2.02,yan:.9,dir:2,pO:[-2.03,.44],pA:[2.03,.74,0],kx:0,guc:1.45,mxd:.62,bey:[.66,.96],rb:"G\xF6vde",far:[1.84,2,.64,.7],kor:"klasik",hz:21,pl:"56 KR 056"},{id:6,ad:"Kerkenez",dosya:"kerkenez",img:"7-kerkenez",oz:"Seksenlerin k\xF6\u015Feli efsanesi",tip:"oto",on:-1.371,arka:1.16,ty:.68,ry:.302,yb:2.15,yan:.86,pO:[-2.155,.47],pA:[2.085,.78,0],kx:0,guc:1.15,bey:[.66,.98],rb:"G\xF6vde",far:[2.08,2.1,.55,.68],lm:[.55,.68,.155,.095,8],kor:"eski",hz:18,pl:"56 KZ 086",bo:[0,6],dir:0},{id:7,ad:"Toygar",dosya:"toygar",img:"8-toygar",oz:"Port bagajl\u0131 yetmi\u015Fler",tip:"oto",on:-1.411,arka:1.156,ty:.7,ry:.312,yb:2.17,yan:.84,pO:[-2.185,.46],pA:[2.12,.77,0],kx:0,guc:1,bey:[.66,.93],rb:"G\xF6vde",far:[2.09,2.12,.64,.75],lm:[.642,.752,.105,.105,2],kor:"eski",hz:16.5,pl:"56 TY 074",bo:[0,8],dir:1},{id:8,ad:"Turna",dosya:"turna",img:"9-turna",oz:"Elektrikli, sessiz ve h\u0131zl\u0131",tip:"oto",el:1,on:-1.421,arka:1.365,ty:.79,ry:.372,yb:2.3,yan:.97,pO:[-2.305,.5],pA:[2.305,.66,0],kx:0,guc:1.9,bey:[.66,.96],rb:"G\xF6vde",far:[2.06,2.2,.72,.89],kor:"zarif",hz:24,pl:"56 TR 100",bo:[0,11],dir:3}];function S0(){let i=new Ct,e=new Ct;i.add(e);let t={g:i,ic:e,tek:[],a:Gn[0]},n=In(256,80,(p,x,g)=>{p.fillStyle="#ffc21a",p.fillRect(0,0,x,g),p.fillStyle="#14181c",p.font="800 62px BarlowC,sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText("DOLMU\u015E",x/2,g/2+4)}),s=new St({map:n,emissive:"#ffffff",emissiveMap:n,emissiveIntensity:.55,roughness:.4}),r=new St({color:"#e0a50c",roughness:.4}),a=new je(Et(.16,.3,.96),[s,s,r,r,r,r]),o=p=>In(512,110,(x,g,b)=>{x.fillStyle="#f6f6f2",x.fillRect(0,0,g,b),x.fillStyle="#1747a8",x.fillRect(0,0,54,b),x.fillStyle="#fff",x.font="700 30px Barlow,sans-serif",x.textAlign="center",x.fillText("TR",27,96),x.strokeStyle="#111",x.lineWidth=6,x.strokeRect(3,3,g-6,b-6),x.fillStyle="#111",x.font="700 92px BarlowC,sans-serif",x.textBaseline="middle",x.fillText(p,g/2+26,b/2+6)}),c=In(256,460,(p,x,g)=>{let b=p.createLinearGradient(0,0,0,g);b.addColorStop(0,"#3a342c"),b.addColorStop(.6,"#17171a"),b.addColorStop(1,"#0c0c0e"),p.fillStyle=b,p.fillRect(0,0,x,g),p.fillStyle="#ffe2ae",p.globalAlpha=.5,p.fillRect(60,18,136,12),p.globalAlpha=1,p.fillStyle="#24407a",p.fillRect(22,170,92,150),p.fillStyle="#1b3160",p.fillRect(22,300,104,40),p.fillStyle="#d9a915",p.fillRect(196,40,12,360),p.fillRect(128,210,74,9),p.fillStyle="#3b3b40",p.fillRect(0,372,x,40),p.fillStyle="#2a2a2e",p.fillRect(0,412,x,48),p.fillStyle="#d9a915",p.fillRect(0,408,x,5),p.strokeStyle="#0a0a0b",p.lineWidth=14,p.strokeRect(0,0,x,g)}),l=new je(new sn(1.1,1.95),new St({map:c,roughness:.6,emissive:"#fff",emissiveMap:c,emissiveIntensity:.35}));l.rotation.y=Ln,l.visible=!1,t.kapi=l;let u=In(64,64,(p,x,g)=>{let b=p.createRadialGradient(32,32,2,32,32,32);b.addColorStop(0,"#ffd0b8"),b.addColorStop(.25,"#ff3a1c"),b.addColorStop(1,"#000"),p.fillStyle=b,p.fillRect(0,0,x,g)}),d=new Nt({map:u,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,blending:Ss,fog:!1});t.stop=d;let h=null,f=null;return t.tak=(p,x)=>{h&&e.remove(h),f&&i.remove(f),t.a=x,t.tek.length=0,h=new Ct,h.rotation.y=-Ln/2,e.add(h);let g=[];if(p.scene.traverse(S=>{if(!S.isMesh)return;let m=S.material;m.envMapIntensity=x.id===4?1.6:1.15,m.map&&(m.map.anisotropy=8),S.castShadow=S.receiveShadow=!0,g.push(S)}),g.sort((S,m)=>m.geometry.index.count-S.geometry.index.count),x.renk&&g[0].material.color.setRGB(...x.renk),!g[0].material.userData.bu){let S=g[0].material=g[0].material.clone();If(S,x),g.forEach(m=>{m!==g[0]&&(m.material.envMapIntensity=1)}),p.bm=S}t.bm=g[0].material;let b=S=>{let m=new Ct;S.updateWorldMatrix(!0,!1);let _=S.clone();return _.matrixAutoUpdate=!1,_.matrix.copy(S.matrixWorld),m.add(_),m};h.add(b(g[0])),t.bm.userData.bu.yer.value.makeRotationY(-Ln/2).multiply(g[0].matrixWorld);let M=b(g[1]);for(let[S,m]of[[x.on,1],[x.on,-1],[x.arka,1],[x.arka,-1]]){let _=new Ct,R=new Ct,w=M.clone(!0);m>0&&(w.rotation.y=Ln),R.add(w),_.add(R),_.position.set(S,x.ry,m*x.ty),h.add(_),t.tek.push({p:_,s:R,on:S<0,y:m})}if(x.cam){let[S,m,_,R,w]=x.cam,P=new je(Et(m-S,R-_,w*2,(S+m)/2,(_+R)/2,0),new St({color:"#16242c",roughness:.06,metalness:.1,transparent:!0,opacity:.52,depthWrite:!1,envMapIntensity:1.5}));h.add(P)}x.lv&&(a.position.set(x.lv[0],x.lv[1],0),h.add(a));let v=new St({map:o(x.pl),roughness:.5}),y=new je(new sn(.52,.112),v);y.position.set(x.pO[0],x.pO[1],0),y.rotation.y=-Ln/2;let T=new je(new sn(.52,.112),v);T.position.set(...x.pA),T.rotation.y=Ln/2,h.add(y,T),l.position.set(x.kx,1.3,-x.yan-.01),x.tip!=="oto"&&h.add(l);for(let S of[1,-1]){let m=new je(new sn(.75,.75),d);x.tip==="oto"&&m.scale.setScalar(.7),m.position.set(x.yb+.05,x.tip==="oto"?.82:1.02,S*(x.yan-.16)),m.rotation.y=Ln/2,h.add(m)}f=Lu(x.yan*2+1,x.yb*2+1.2,.85),i.add(f),t.far&&i.remove(t.far),t.far=Pf(x.far[0],x.far[1],x.far[2],x.far[3],.7),t.far.visible=!!t.gece,i.add(t.far)},t.boya=(p,x)=>m0(t.bm,p,x),t}var T0=[1,5,10,20,50,100],I1={5:["#8a6f4b","#cbb083"],10:["#b4453f","#e59a86"],20:["#3f8f5b","#9ed3a5"],50:["#c0772a","#f0bd77"],100:["#3e6fb5","#9dc0ee"],200:["#7d4fa6","#c9a6e4"]},L1=[{y:0,p:[262,526,150,132],ad:"Kemal Bey",v:"v_kemal",s:i=>i>1?"\u0130ki ki\u015Fi uzat\u0131r m\u0131s\u0131n kaptan?":"Selam\xFCnaleyk\xFCm kaptan, bir ki\u015Fi al\u0131r m\u0131s\u0131n?"},{y:1,p:[225,478,152,142],ad:"Ay\u015Fe Teyze",v:"v_ayse",s:i=>i>1?"\u0130ki ki\u015Fi yavrum, torunla beraberiz.":"Bir ki\u015Fi al yavrum."},{y:2,p:[232,520,148,132],ad:"Emre",v:"v_emre",s:i=>i>1?"Abi iki ki\u015Fi, arkada\u015F da var.":"Abi bir ki\u015Fi al\u0131r m\u0131s\u0131n?"},{y:3,p:[201,452,124,102],ad:"Selin Han\u0131m",v:"v_selin",s:i=>i>1?"\u0130ki ki\u015Fi rica edeyim.":"Bir ki\u015Fi, kolay gelsin."},{y:4,p:[200,464,124,110],ad:"Hasan Amca",s:i=>i>1?"Evlad\u0131m iki ki\u015Fi kes.":"Evlad\u0131m bir ki\u015Fi al bakal\u0131m."},{y:5,p:[230,466,122,106],ad:"Murat Usta",s:i=>i>1?"Ustam iki ki\u015Fi, sanayiye.":"Ustam bir ki\u015Fi al."}],A0=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},Ra={};function Of(i,e){let t=i+(e?"k":"");if(Ra[t])return Ra[t];let[n,s]=I1[i],r=e?300:480,a=e?270:230;return Ra[t]=A0(r,a,(o,c,l)=>{let u=o.createLinearGradient(0,0,c,l);u.addColorStop(0,s),u.addColorStop(.5,"#fbf4e4"),u.addColorStop(1,s),o.fillStyle=u,o.fillRect(0,0,c,l),o.strokeStyle=n,o.globalAlpha=.32,o.lineWidth=1.4;for(let d=0;d<26;d++){o.beginPath();for(let h=0;h<=60;h++){let f=h/60*c,p=l/2+Math.sin(h*.22+d*.34)*l*.46*Math.cos(d*.2);h?o.lineTo(f,p):o.moveTo(f,p)}o.stroke()}if(o.globalAlpha=1,o.lineWidth=7,o.strokeRect(9,9,c-18,l-18),o.lineWidth=2,o.strokeRect(17,17,c-34,l-34),o.fillStyle=n,o.font="800 "+(e?150:118)+"px BarlowC,sans-serif",o.textBaseline="middle",o.textAlign=e?"center":"left",o.fillText(i,e?c/2:34,l/2+6),!e){o.save(),o.translate(c-190,l/2-42),o.fillStyle=n,o.beginPath(),o.roundRect(0,6,150,64,[22,10,6,6]),o.fill(),o.fillStyle="#fbf4e4",o.fillRect(14,18,28,20);for(let d=0;d<3;d++)o.fillRect(50+d*32,18,25,20);o.fillStyle=n;for(let d of[34,114])o.beginPath(),o.arc(d,72,15,0,7),o.fill(),o.fillStyle="#fbf4e4",o.beginPath(),o.arc(d,72,6,0,7),o.fill(),o.fillStyle=n;o.restore(),o.font="700 25px BarlowC,sans-serif",o.textAlign="right",o.fillText("DOLMU\u015E PARASI",c-34,l-38)}o.font="700 27px BarlowC,sans-serif",o.textAlign="left",o.fillText(i+" \u20BA",30,40)}).toDataURL()}function w0(){return Ra.k1?Ra.k1:Ra.k1=A0(200,200,i=>{let e=i.createRadialGradient(75,65,10,100,100,98);e.addColorStop(0,"#fff6d6"),e.addColorStop(.55,"#dcb35a"),e.addColorStop(1,"#8c6522"),i.fillStyle=e,i.beginPath(),i.arc(100,100,96,0,7),i.fill(),i.strokeStyle="#7c5819",i.lineWidth=5,i.stroke();let t=i.createRadialGradient(85,75,5,100,100,66);t.addColorStop(0,"#fff"),t.addColorStop(1,"#aab2ba"),i.fillStyle=t,i.beginPath(),i.arc(100,100,66,0,7),i.fill(),i.strokeStyle="#78818a",i.lineWidth=3,i.stroke(),i.fillStyle="#4c555e",i.font="800 96px BarlowC,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("1",100,106)}).toDataURL()}var Du=(i,e)=>{i.addEventListener("pointerdown",t=>{t.button>0||(t.preventDefault(),i.classList.add("bs1"),setTimeout(()=>i.classList.remove("bs1"),130),e())}),i.addEventListener("click",t=>{t.detail===0&&e()})};function E0(i,e,t){let n={acik:!1},s=null,r=[],a=null,o=0,c=0,l=null,u=-1;i.innerHTML='<div class="sah"><img class="ar" src="img/ic.webp" alt=""><img class="yo" alt=""><img class="bk" alt=""><div class="tep"></div></div><div class="ust"><span>\xDCcret <b class="u1"></b></span><i></i><span>Verilen <b class="u2"></b></span></div><div class="sr"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34"/><circle class="h" cx="40" cy="40" r="34"/></svg><b></b></div><div class="bal"></div><div class="elim"><div class="ey">Yolcuya verece\u011Fin</div><div class="el"></div><div class="eb"><div class="et">0 \u20BA</div><button type="button" class="bos" hidden>Bo\u015Falt</button></div></div><button type="button" class="ver">PARA \xDCST\xDC VER</button><div class="cvp"></div>';let d=v=>i.querySelector(v),h=d(".sah"),f=d(".tep");T0.forEach((v,y)=>{let T=document.createElement("button");T.type="button",T.className="kup"+(v===1?" ko":""),T.setAttribute("aria-label",v+" lira ekle"),T.innerHTML=`<span class="yg">${[0,1,2].map(S=>`<img src="${v===1?w0():Of(v)}" alt="" style="--k:${S}">`).join("")}</span><em>${v} \u20BA</em>`,T.style.left=16.3+y*6.02+"%",Du(T,()=>{if(s){if(r.length>=40){x("Elin doldu, Bo\u015Falt\u2019a bas");return}r.push(v),e("tik"),p()}}),f.append(T)});function p(){let v=d(".el");v.innerHTML="",[...T0].reverse().forEach(y=>{let T=r.filter(m=>m===y).length;if(!T)return;let S=document.createElement("button");S.type="button",S.setAttribute("aria-label",`${T} tane ${y} lira, birini geri al`),S.className=y===1?"ko":"",S.innerHTML=`<img src="${y===1?w0():Of(y)}" alt="">${T>1?`<i>\xD7${T}</i>`:""}`,Du(S,()=>{r.splice(r.lastIndexOf(y),1),e("tik"),p()}),v.append(S)}),d(".et").textContent=r.reduce((y,T)=>y+T,0)+" \u20BA",d(".bos").hidden=!r.length}function x(v){let y=d(".cvp");y.textContent=v,y.className="cvp ac",clearTimeout(x.z),x.z=setTimeout(()=>s&&(y.className="cvp"),1200)}function g(){let v=i.clientWidth,y=i.clientHeight,T=Math.max(v/1456,y/820);h.style.width=1456*T+"px",h.style.height=820*T+"px",h.style.left=(v-1456*T)*.5+"px",h.style.top=y-820*T+"px",i.style.setProperty("--s",T)}n.sor=(v,y)=>{let T=v.kisi*v.uc,S=[50,100,200].filter(J=>J>T),m=S[Math.random()<.6?0:Math.min(1,S.length-1)];s={top:T,v:m,ust:m-T},a=y,r=[],p();let _;do _=Math.random()*6|0;while(_===u);u=_;let R=L1[_];d(".yo").src=`img/y${R.y}.webp`,d(".bal").textContent=R.s(v.kisi),d(".u1").textContent=T+" \u20BA",d(".u2").textContent=m+" \u20BA";let w=Of(m,1),P=d(".bk");P.src=w;let I=d(".yo"),L=[471,459,471,402,455,443][_],U=[740,679,740,686,687,711][_],O=690,V=O/U,z=L*V,Z=985-z/2,H=820-O+38;I.style.cssText=`left:${Z/14.56}%;top:${H/8.2}%;width:${z/14.56}%`,P.style.cssText=`left:${(Z+(R.p[0]-R.p[2]/2)*V)/14.56}%;top:${(H+(R.p[1]-R.p[3]/2)*V)/8.2}%;width:${R.p[2]*V/14.56}%;height:${R.p[3]*V/8.2}%`,n.acik=!0,n.q=s,i.hidden=!1,g(),d(".cvp").className="cvp",c=v.sure||30,o=performance.now(),clearInterval(l),l=setInterval(b,200),b();{let J=i.querySelector(".ar"),W="img/"+(v.ic||"ic")+".webp";J.src.endsWith(W)||(J.src=W)}n.v=R.v,R.v?t(R.v+(v.kisi>1?"_iki":"_bir")):e("zil")};function b(){let v=c-(performance.now()-o)/1e3;d(".sr b").textContent=Math.max(0,Math.ceil(v)),d(".h").style.strokeDashoffset=213.6*(1-Math.max(0,v)/c),d(".sr").classList.toggle("az",v<8),v<=0&&M({ok:!1,sure:!0,fark:0},"Yolcu beklemekten s\u0131k\u0131ld\u0131")}function M(v,y){if(clearInterval(l),!s)return;let T=s.ust;s=null;let S=d(".cvp");S.textContent=y,S.className="cvp ac "+(v.ok?"y":"k"),e(v.ok?"para":"kayip");let m=n.v&&(v.ok?Math.random()<.45:v.fark>0);m&&setTimeout(()=>t(n.v+(v.ok?"_sag":"_eks")),v.ok?260:380),setTimeout(()=>{n.acik=!1,i.hidden=!0;let _=a;a=null,_&&_(v)},v.ok?m?2100:1e3:m?2700:2100)}return n.ver=()=>{if(!s)return;let v=r.reduce((S,m)=>S+m,0),y=v-s.ust;if(!v){x("Kutudan para se\xE7");return}let T=1-(performance.now()-o)/1e3/c;M({ok:y===0,fark:-y,hiz:T},y===0?"Bereket versin!":y<0?`${-y} \u20BA eksik verdin. Do\u011Frusu ${s.ust} \u20BA`:`${y} \u20BA fazla verdin. Do\u011Frusu ${s.ust} \u20BA`)},Du(d(".ver"),()=>n.ver()),Du(d(".bos"),()=>{r=[],e("tik"),p()}),n.kapat=()=>{clearInterval(l),s=null,a=null,n.acik=!1,i.hidden=!0},n.koy=v=>{r.push(v),p()},addEventListener("resize",()=>n.acik&&g()),n}var R0=null,Ia=null,La=null,Fu=null,ii=null,F0=.32,U0=.075,O0=[0,0],_e=null,xr=1,Bf={},Pa=null,nc=null,un=null;var Uu=null,Ou=null,C0={korna:"horn.mp3",kemer:"belt.mp3",kazan:"win.mp3",kayip:"fail.mp3",motor:"idle.wav"},B0=[["klasik","Klasik"],["h_E1","Eski usul 1"],["h_E2","Eski usul 2"],["h_A1","Haval\u0131 1"],["h_A2","Haval\u0131 2"],["h_A3","Haval\u0131 3"],["h_A4","Haval\u0131 4"],["h_T1","T\u0131r 1"],["h_T2","T\u0131r 2"],["h_L1","Zarif 1"],["h_L2","Zarif 2"]],hn=null,P0={},zf=i=>P0[i]||(P0[i]=!hn||!hn.h[i]?Promise.resolve(null):_e.decodeAudioData(hn.b.slice(hn.o+hn.h[i][0],hn.o+hn.h[i][0]+hn.h[i][1])).catch(()=>null)),Oi=(i,e,t,n=1)=>{if(!hn||!hn.h[i])return null;let s={g:null,s:null,ip:0};return zf(i).then(r=>{if(!r||s.ip)return;let a=s.s=_e.createBufferSource(),o=s.g=_e.createGain();a.buffer=r,a.playbackRate.value=n,o.gain.value=e;let c=hn.h[i][2];c&&s.d&&(a.loop=!0,a.loopStart=c[0],a.loopEnd=c[1]),a.connect(o).connect(t||un),a.start(),s.t=_e.currentTime,s.bitti&&(a.onended=s.bitti)}),s},I0=(i,e)=>{let t=_e.sampleRate*i|0,n=_e.createBuffer(1,t,_e.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<t;a++){let o=Math.random()*2-1;e?(r=(r+.03*o)/1.03,s[a]=r*3.2):s[a]=o}for(let a=0;a<2e3;a++){let o=a/2e3;s[a]=s[a]*o+s[t-2e3+a]*(1-o)}return n},L0=(i,e,t,n,s)=>{let r=_e.createBufferSource(),a=_e.createBiquadFilter(),o=_e.createGain();return r.buffer=i,r.loop=!0,a.type=e,a.frequency.value=t,a.Q.value=n,o.gain.value=s,r.connect(a).connect(o).connect(un),r.start(0,Math.random()),o};function Bi(){if(_e){_e.state!=="running"&&!qf&&_e.resume();return}try{_e=new(window.AudioContext||window.webkitAudioContext)}catch{return}un=_e.createGain(),un.gain.value=xr?1:0;let i=_e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,un.connect(i).connect(_e.destination),R0=()=>Gu&&Hu(1),Ou=L0(I0(4,1),"lowpass",420,.3,0),Uu=L0(I0(3,0),"bandpass",2600,.35,0),Fu=_e.createGain(),Fu.connect(un),ii=_e.createGain(),ii.gain.value=Bu();{let e=_e.createBiquadFilter(),t=_e.createBiquadFilter();e.type="lowshelf",e.frequency.value=160,e.gain.value=-5,t.type="highshelf",t.frequency.value=6500,t.gain.value=-5,ii.connect(e).connect(t).connect(un)}Be.el&&H0(),fetch("snd/ses.bin").then(e=>e.arrayBuffer()).then(async e=>{let t=new DataView(e).getUint32(0,!0);hn={h:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),b:e,o:4+t};let n=async a=>{let o=await zf(a);if(!o)return null;let c=_e.createBufferSource(),l=_e.createGain(),u=hn.h[a][2];return c.buffer=o,c.loop=!0,c.loopStart=u[0],c.loopEnd=u[1],l.gain.value=0,c.connect(l).connect(un),c.start(0,u[0]),{s:c,g:l}};for(let a of["kapiK","kapiA","carp1","carp2","para1","para2","tarama1","tarama2"])zf(a);Ia=await n("dizel");let s=await n("sehir"),r=await n("yagmur");s&&(Ou.gain.value=0,Ou=s.g,F0=.55),r&&(Uu.gain.value=0,Uu=r.g,U0=.6),sc(...O0)}).catch(()=>{});{let e=_e.createOscillator(),t=_e.createOscillator(),n=_e.createGain(),s=_e.createBiquadFilter();e.type="sine",t.type="triangle",e.frequency.value=90,t.frequency.value=270,s.type="lowpass",s.frequency.value=1400,n.gain.value=0;let r=_e.createGain();r.gain.value=.25,e.connect(n),t.connect(r).connect(n),n.connect(s).connect(un),e.start(),t.start(),La={o:e,o2:t,g:n}}(location.search.includes("test")||window.__OTO)&&(window.__au={A:_e,AN:un,RG:ii,SK:Fu,RD:Be,PK:()=>hn,DZ:()=>Ia,EL:La,soz:rc,kornaBas:ic,kornaBirak:gi,ses:Ft,motor:_r}),R0();for(let e in C0)fetch("snd/"+C0[e]).then(t=>t.arrayBuffer()).then(t=>_e.decodeAudioData(t)).then(t=>{if(Bf[e]=t,e==="motor"){Pa=_e.createBufferSource(),Pa.buffer=t,Pa.loop=!0,nc=_e.createGain(),nc.gain.value=0;let n=_e.createBiquadFilter();n.type="lowpass",n.frequency.value=900,Pa.connect(n).connect(nc).connect(un),Pa.start()}}).catch(()=>{})}var k0=(i,e=.6,t=1)=>{if(!Bf[i])return;let n=_e.createBufferSource(),s=_e.createGain();n.buffer=Bf[i],n.playbackRate.value=t,s.gain.value=e,n.connect(s).connect(un),n.start()},Ca=(i,e,t,n=.12,s="sine")=>{let r=_e.createOscillator(),a=_e.createGain(),o=_e.currentTime+e;r.type=s,r.frequency.value=i,a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(n,o+.008),a.gain.exponentialRampToValueAtTime(8e-4,o+t),r.connect(a).connect(un),r.start(o),r.stop(o+t+.05)},tc=(i,e,t,n)=>{let s=_e.sampleRate*i|0,r=_e.createBuffer(1,s,_e.sampleRate),a=r.getChannelData(0);for(let u=0;u<s;u++)a[u]=(Math.random()*2-1)*(1-u/s);let o=_e.createBufferSource(),c=_e.createBiquadFilter(),l=_e.createGain();c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(t,_e.currentTime),c.frequency.exponentialRampToValueAtTime(n,_e.currentTime+i),l.gain.value=e,o.buffer=r,o.connect(c).connect(l).connect(un),o.start()},k1=(()=>{let i=new Float32Array(1024);for(let e=0;e<1024;e++){let t=e/512-1;i[e]=Math.tanh(t*3.2)}return i})(),D0={klasik:{f:[405,508],lp:2600,v:.17,a:.012},eski:{f:[298],lp:1500,v:.24,a:.02,egim:-22},tir:{f:[148,186,221],lp:1100,v:.26,a:.07},zarif:{f:[466,587],lp:3200,v:.12,a:.02}};var ka=null;function z0(i,e,t,n){let s=_e.createGain(),r=_e.createBiquadFilter(),a=_e.createWaveShaper(),o=_e.createBiquadFilter();a.curve=k1,r.type="lowpass",r.frequency.value=e.lp,o.type="peaking",o.frequency.value=e.lp*.55,o.gain.value=7,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(e.v,t+e.a);let c=[];for(let u of i)for(let d of[-4,5]){let h=_e.createOscillator(),f=_e.createGain();h.type="sawtooth",h.frequency.setValueAtTime(u*(e.egim?1.06:1),t),h.frequency.exponentialRampToValueAtTime(u,t+.06),h.detune.value=d,f.gain.value=.5/i.length,h.connect(f).connect(a),h.start(t),c.push(h)}a.connect(o).connect(r).connect(s).connect(un);let l=u=>{s.gain.cancelScheduledValues(u),s.gain.setTargetAtTime(0,u,.035),c.forEach(d=>d.stop(u+.3))};return n&&l(t+n),l}function ic(i){if(!_e||!xr)return;gi();let e=_e.currentTime+.005;if(i[1]==="_"&&hn){let s=Oi(i,.8);if(s){s.d=1;let r=i[2]==="A";ka={t:e,b:a=>{if(s.ip=1,!r&&s.g){let o=Math.max(a,(s.t||a)+.18);s.g.gain.setTargetAtTime(0,o,.04),s.s.stop(o+.3)}}},r&&(s.d=0,ka=null)}return}let t=D0[i]||D0.klasik;ka={b:z0(t.f,t,e),t:e}}function gi(){if(!ka||!_e)return;let i=ka;ka=null,i.b(Math.max(_e.currentTime,i.t+.16))}function G0(i){xr=i,un&&un.gain.setTargetAtTime(i?1:0,_e.currentTime,.03),i||gi()}function sc(i,e){if(O0=[i,e],!_e)return;let t=_e.currentTime;Ou.gain.setTargetAtTime(i*F0,t,.6),Uu.gain.setTargetAtTime(e*U0,t,.8)}var Bu=()=>Be.v*Be.v*2.1,Es=null;function rc(i,e=1.05){if(!_e||!xr||!hn||!hn.h[i])return!1;if(Es&&(Es.ip=1,Es.g)){Es.g.gain.setTargetAtTime(0,_e.currentTime,.03);try{Es.s.stop(_e.currentTime+.15)}catch{}}let t=Es=Oi(i,e,Fu);return ii.gain.setTargetAtTime(Bu()*.3,_e.currentTime,.08),t.bitti=()=>{Es===t&&(Es=null,ii.gain.setTargetAtTime(Bu(),_e.currentTime,.35))},!0}function Ft(i){if(!(!_e||!xr))try{if(i==="korna2")z0([392,494],{lp:1700,v:.05,a:.012},_e.currentTime+.01,.38);else if(i==="kazan")k0("kazan",.5);else if(i==="kayip")k0("kayip",.4);else if(i==="kapi")Oi("kapiA",.7),tc(.5,.22,2600,500);else if(i==="kapiO")Oi("kapiK",.8)||(Ca(92,0,.13,.4),tc(.12,.5,420,120));else if(i==="para")Oi(Math.random()<.5?"para1":"para2",.7)||(Ca(1870,0,.18),Ca(2490,.07,.3));else if(i==="tik")Ca(1500,0,.06,.09);else if(i==="zil")Ca(1320,0,.35,.16),Ca(1046,.2,.5,.16);else if(i==="carp"){if(Oi(Math.random()<.5?"carp1":"carp2",1))return;tc(.35,.9,500,90),tc(.5,.25,3200,900)}else if(i==="adim")tc(.09,.2,320,160);else if(i==="siren"){if(Oi("siren",.7))return;let e=_e.currentTime,t=_e.createOscillator(),n=_e.createGain();t.type="triangle";for(let s=0;s<4;s++)t.frequency.setValueAtTime(620,e+s*.42),t.frequency.linearRampToValueAtTime(1180,e+s*.42+.21),t.frequency.linearRampToValueAtTime(620,e+s*.42+.42);n.gain.setValueAtTime(.1,e),n.gain.setValueAtTime(.1,e+1.5),n.gain.linearRampToValueAtTime(0,e+1.68),t.connect(n).connect(un),t.start(e),t.stop(e+1.7)}}catch{}}function _r(i,e=0,t=0,n=0,s=0){if(!_e)return;let r=_e.currentTime,a=e<3?e/3:e<7?(e-3)/4*.8+.15:e<12?(e-7)/5*.7+.2:(e-12)/9*.6+.3,o=Ia&&!n;nc&&(nc.gain.setTargetAtTime(i&&!s&&!o?.13+t*.1:0,r,.12),Pa.playbackRate.setTargetAtTime((n?1.12:.78)+a*.75+t*.12,r,.12)),Ia&&(Ia.g.gain.setTargetAtTime(i&&o?.17+t*.17:0,r,.14),Ia.s.playbackRate.setTargetAtTime(.92+a*.7+t*.12,r,.14)),La&&(La.g.gain.setTargetAtTime(i&&s&&e>.2?.012+Math.min(.05,e*.0022)+t*.012:0,r,.1),La.o.frequency.setTargetAtTime(110+e*34,r,.09),La.o2.frequency.setTargetAtTime(330+e*71,r,.09))}var Be={L:[],i:-1,v:.55,el:null,ad:"",cb:null},N0=0;function H0(){if(!(N0||!_e||!Be.el)){N0=1;try{_e.createMediaElementSource(Be.el).connect(ii)}catch{}}}async function V0(){try{let e=await fetch("snd/radyo.json");if(!e.ok)return!1;Be.L=(await e.json()).istasyon||[]}catch{return!1}if(!Be.L.length)return!1;let i=Be.el=new Audio;return i.preload="none",i.addEventListener("ended",()=>Hf()),i.addEventListener("error",()=>{Be.i>=0&&i.src&&(Be.ad="Yay\u0131n al\u0131namad\u0131",Be.cb&&Be.cb())}),H0(),!0}var mr=[],zu=0,gr=null;function Hf(){let i=Be.L[Be.i];if(!i||!_e)return;clearTimeout(gr);let e=i.anons&&i.anons.length&&zu++%2===0,t=e&&i.anons[zu%4===1?0:i.anons.length-1];if(t&&hn&&hn.h[t]&&xr){Be.ad=i.ad,Be.cb&&Be.cb();let n=Oi(t,.95,ii);gr=setTimeout(Gf,0),n&&(n.bitti=()=>{});return}Gf()}function Gf(){let i=Be.L[Be.i];if(!i)return;mr.length||(mr=i.parca.map((t,n)=>n).sort(()=>Math.random()-.5),i.parca.length>1&&i.parca[mr[mr.length-1]].d===Be.son&&mr.reverse());let e=i.parca[mr.pop()];Be.son=e.d,Be.ad=e.ad,Be.el.src="snd/"+e.d,Be.el.play().catch(()=>{}),Be.cb&&Be.cb()}function Vf(i){if(Be.el){if(Be.i=i,mr=[],zu=0,clearTimeout(gr),Be.el.pause(),i<0){Be.ad="",Be.cb&&Be.cb();return}_e&&xr&&Oi(Math.random()<.5?"tarama1":"tarama2",.5,ii),gr=setTimeout(()=>{Be.i===i&&Hf()},650),Be.ad="Aran\u0131yor\u2026",Be.cb&&Be.cb()}}var W0=()=>{Be.i<0||(Be.el.pause(),zu=1,Oi("tarama2",.35,ii),Be.ad="Aran\u0131yor\u2026",Be.cb&&Be.cb(),clearTimeout(gr),gr=setTimeout(Gf,450))};function Wf(i){Be.v=i,ii&&_e&&ii.gain.setTargetAtTime(Bu(),_e.currentTime,.05)}function br(i){!Be.el||Be.i<0||(i?(clearTimeout(gr),Be.el.pause()):Be.el.src?Be.el.play().catch(()=>{}):Hf())}var Ui=null,Nu=null,Gu=0;function Hu(i){if(Gu=i,!_e)return;if(!Ui){if(!i)return;Ui=new Audio("snd/r/menu.mp3"),Ui.loop=!0,Nu=_e.createGain(),Nu.gain.value=0;try{_e.createMediaElementSource(Ui).connect(Nu).connect(un)}catch{}}let e=_e.currentTime;Nu.gain.setTargetAtTime(i?.3:0,e,.3),i?Ui.play().catch(()=>{}):setTimeout(()=>{Gu||Ui.pause()},900)}var q0=0,qf=0;function X0(i){qf=i,K0()}document.addEventListener("visibilitychange",()=>{q0=document.hidden,K0()});function K0(){_e&&(q0||qf?(gi(),_e.suspend(),br(1),Ui&&Ui.pause()):(_e.resume(),window.__radyoAc&&br(0),Ui&&Gu&&Ui.play().catch(()=>{})))}var yr=1344,ac=756,D1=Math.PI,oc=(i,e,t)=>i<e?e:i>t?t:i,Da={0:{k:[537,472,-122,33,160],c:"#ff9a3c",hub:[501,532,318],dir:0},1:{k:[456,472.5,-132,33,180],c:"#7a2318",hub:[502,533,326],dir:1},2:{k:[472,471.7,-123,27,260],c:"#8fe3ff",hub:[500,533,306],dir:2},3:{k:[536.7,470.7,-124,33,160],c:"#ff4a35",hub:[500,533,318],dir:0},4:{k:[603.7,470.3,-125.6,29,260],c:"#ffd79a",hub:[501,532,312],dir:3},6:{k:[420.3,541,-120,34,180],c:"#ffe2a8",hub:[472,618,318],dir:0},7:{k:[481.7,583,-58,64,140],c:"#ff6a2c",hub:[482,618,326],dir:1,kes:[400,500,166,53]},8:{k:[461.7,528.3,-131,34,200],c:"#e6fbff",hub:[458,606,306],dir:3,ic:12,dj:1}};for(let i of[0,1,2,3,4])Object.assign(Da[i],{ay:[760,90,973,149],sus:[800,163,i===1?930:i===4?905:890,i===2||i===4?300:335],v:[600,238],cam:[118,40,1330,392]});for(let i of[6,7,8])Object.assign(Da[i],{ay:i===8?[650,117,874,175]:[643,109,883,179],sus:[700,188,830,350],v:[560,262],cam:[140,52,1235,470]});Da[5]=Da[2];function j0(i,e,t){let n=i("kkp");n.innerHTML='<div class="ki"><canvas class="yg" width="600" height="180"></canvas><img class="kk" alt=""><div class="gl"></div><div class="ks"><i class="ib"></i></div><b class="dj"></b><img class="ss" alt=""><div class="dk"><img class="dd" alt=""></div></div>';let s=W=>n.querySelector(W),r=s(".ki"),a=s(".kk"),o=s(".ib"),c=s(".ks"),l=s(".ss"),u=s(".dk"),d=s(".dd"),h=s(".dj"),f=s(".yg"),p=s(".gl"),x={on:!1,a:null,s:1,L:0,U:0,vx:.45,vy:.38},g=null,b=0,M=0,v=0,y=0,T="",S=(W,$,fe,j,re)=>{W.style.left=$/yr*100+"%",W.style.top=fe/ac*100+"%",j&&(W.style.width=j/yr*100+"%"),re&&(W.style.height=re/ac*100+"%")},m=new En(420,112,{samples:0}),_=new Qt(17,3.75,.4,150),R=new gs,w=new is(0,1,1,0,-1,1),P=new sn(1,1),I=P.attributes.uv;for(let W=0;W<I.count;W++)I.setX(W,1-I.getX(W));let L=new je(P,new Mn({uniforms:{t:{value:m.texture}},depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb*vec3(.86,.9,.94);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));R.add(L);let U=0;x.arac=W=>{let $=W.id in Da?W.id:2;if(x.a===W.id)return;x.a=W.id,g=Da[$];let fe=$===5?2:$;a.src=`kok/k${fe}.webp`,l.src=`kok/s${fe}.webp`,d.src=`kok/d${W.dir!==void 0?W.dir:g.dir}.webp`;let[j,re,,ge]=g.k;S(l,g.sus[0],g.sus[1],g.sus[2]-g.sus[0],g.sus[3]-g.sus[1]),S(u,g.hub[0]-g.hub[2]/2,g.hub[1]-g.hub[2]/2,g.hub[2],g.hub[2]);let Ee=g.kes||[j-50,re-50,100,100];S(c,...Ee),o.style.cssText=`left:${(j-Ee[0])/Ee[2]*100}%;top:${(re-ge-Ee[1])/Ee[3]*100}%;height:${(ge-(g.ic||0))/Ee[3]*100}%;background:${g.c};transform-origin:50% ${ge/(ge-(g.ic||0))*100}%`,S(f,g.cam[0],g.cam[1],g.cam[2]-g.cam[0],g.cam[3]-g.cam[1]),h.hidden=!g.dj,S(h,j-30,re-14,60,26),S(p,j-90,re-70,180,140),p.style.background=`radial-gradient(closest-side,${g.c}66,transparent)`},x.boy=(W,$)=>{let fe=x.s=Math.max(W*1.13/yr,$*1/(ac*.8));x.w=W,x.h=$,x.L=(W-yr*fe)/2+(yr*fe-W)*.12,x.U=-$*.035,r.style.width=yr*fe+"px",r.style.height=ac*fe+"px",g&&(x.vx=(x.L+g.v[0]*fe)/W,x.vy=(x.U+g.v[1]*fe)/$),h.style.fontSize=17*fe+"px"},x.ac=W=>{x.on!==W&&(x.on=W,n.hidden=!W)},x.tik=(W,$)=>{if(!x.on||!g)return;let fe=x.s,j=x.h/2/Math.tan($.fov*D1/360),re=Math.abs($.v),ge=(Math.sin($.z*31)+Math.sin($.z*47))*.35*Math.min(1,re/9)*fe+(re<.3?Math.sin($.z*62)*.22*fe:0),Ee=oc(-Math.tan($.yaw)*j,-x.w*.055,x.w*.055),ue=oc(Math.tan($.pit)*j,-x.h*.03,x.h*.03)-$.yun*26*fe;x.tx=Ee,x.ty=ue+ge,x.ro=$.rol*.55,r.style.transform=`translate(${(x.L+Ee).toFixed(2)}px,${(x.U+x.ty).toFixed(2)}px) rotate(${x.ro.toFixed(4)}rad)`;let ve=oc($.dir*($.v>=0,1)*4.1,-3.2,3.2);d.style.transform=`rotate(${ve.toFixed(3)}rad)`;let[,,rt,,we]=g.k;o.style.transform=`translateX(-50%) rotate(${(rt+oc(re*3.6/we,0,1.02)*-2*rt+(re<.4?Math.sin($.z*40)*.4:0)).toFixed(2)}deg)`,g.dj&&(h.textContent=Math.round(re*3.6));let ke=$.w*$.v*.05,Ve=$.iv*.02;M+=(-26*b-1.5*M+ke*26)*W+(Math.random()-.5)*.05*Math.min(1,re/8),b=oc(b+M*W,-.7,.7),l.style.transform=`rotate(${b.toFixed(3)}rad) scaleY(${(1-Math.abs(Ve)).toFixed(3)})`;let ee=($.gece?"g":"")+($.yag?"y":"");(ee!==T||n.className!==ee)&&(T=ee,n.className=ee),$.yag?J(W,re,$.yag):V.length&&(V.length=0,O.clearRect(0,0,600,180))};let O=f.getContext("2d"),V=[],z=document.createElement("canvas");z.width=z.height=32;{let W=z.getContext("2d"),$=W.createRadialGradient(16,16,1,16,16,15);$.addColorStop(0,"rgba(210,225,235,.10)"),$.addColorStop(.7,"rgba(150,170,185,.20)"),$.addColorStop(.92,"rgba(20,30,38,.42)"),$.addColorStop(1,"rgba(20,30,38,0)"),W.fillStyle=$,W.fillRect(0,0,32,32),W.fillStyle="rgba(255,255,255,.75)",W.beginPath(),W.ellipse(11,10,3.2,2.2,-.6,0,7),W.fill()}let Z=0,H=0;function J(W,$,fe){for(Z+=W*(70+$*7);Z>1;)Z--,V.push([Math.random()*600,Math.random()*180,1.6+Math.random()*Math.random()*6.5,0]),V.length>420&&V.shift();H=(H+W/1.55)%1;let j=H<.72?H/.72:0,re=j<.5?j*2:2-j*2,ge=re*re*(3-2*re),Ee=-1.36+ge*2.5;O.clearRect(0,0,600,180);let ue=[[150,196,205],[400,196,215]],ve=Math.sin(Ee),rt=Math.cos(Ee);for(let we=V.length-1;we>=0;we--){let ke=V[we];if(ke[2]>5&&(ke[1]+=W*(8+$*3)*(ke[2]-4)),ke[1]>185){V.splice(we,1);continue}if(j>0){let ee=0;for(let[le,he,Le]of ue){let me=ke[0]-le,$e=ke[1]-he,ze=me*ve-$e*rt,at=Math.abs(me*rt+$e*ve);if(ze>30&&ze<Le&&at<13){ee=1;break}}if(ee){V.splice(we,1);continue}}let Ve=ke[2];O.drawImage(z,ke[0]-Ve,ke[1]-Ve*1.1,Ve*2,Ve*2.2)}O.strokeStyle="#0b0d0f",O.lineCap="round";for(let[we,ke,Ve]of ue)O.lineWidth=2.4,O.beginPath(),O.moveTo(we,ke),O.lineTo(we+ve*Ve*.62,ke-rt*Ve*.62),O.stroke(),O.lineWidth=3.6,O.beginPath(),O.moveTo(we+ve*Ve*.2,ke-rt*Ve*.2),O.lineTo(we+ve*Ve,ke-rt*Ve),O.stroke()}return x.ayna=(W,$,fe,j)=>{if(!x.on||!g||x.aynaYok)return;if(U++%j===0){let at=fe.tip==="oto"?1.32:2.05;_.position.set(W.x-$.fx*(fe.yb-.1),at,W.z-$.fz*(fe.yb-.1)),_.lookAt(W.x-$.fx*(fe.yb+20),at-1.1,W.z-$.fz*(fe.yb+20));let ft=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,e.setRenderTarget(m),e.clear(),e.render(t,_),e.setRenderTarget(null),e.shadowMap.autoUpdate=ft}let[re,ge,Ee,ue]=g.ay,ve=x.s,rt=x.w,we=x.h;w.right=rt,w.top=we,w.updateProjectionMatrix();let ke=(re+Ee)/2*ve,Ve=(ge+ue)/2*ve,ee=yr*ve/2,le=ac*ve/2,he=Math.cos(x.ro),Le=Math.sin(x.ro),me=ee+(ke-ee)*he-(Ve-le)*Le+x.L+x.tx,$e=le+(ke-ee)*Le+(Ve-le)*he+x.U+x.ty;L.position.set(me,we-$e,0),L.scale.set((Ee-re)*ve,(ue-ge)*ve,1),L.rotation.z=-x.ro-.02;let ze=e.autoClear;e.autoClear=!1,e.render(R,w),e.autoClear=ze},x}function Y0(i,e){let t=window.Capacitor,n=t&&t.Plugins&&t.Plugins.AdMob;if(!n)return null;let s=t.getPlatform()==="ios",r=window.REKLAM_ID[s?"ios":"android"],a={},o={},c=!1,l=0,u=0,d=Date.now(),h=0,f=x=>{!c||a[x]||o[x]||(o[x]=1,(x==="odul"?n.prepareRewardVideoAd({adId:r.odul}):n.prepareInterstitial({adId:r.ara})).then(()=>{a[x]=1}).catch(()=>setTimeout(()=>f(x),3e4)).finally(()=>{o[x]=0}))},p=x=>new Promise(g=>{let b=x==="odul";if(u)return g(!1);if(!a[x])return f(x),b&&e("\u015Eu an reklam yok, birazdan tekrar dene"),g(!1);a[x]=0,u=1;let M=!1,v=0,y=[];i(1);let T=()=>{v||(v=1,u=0,clearTimeout(S),y.forEach(R=>{try{R.remove()}catch{}}),d=Date.now(),i(0),g(b?M:!0),setTimeout(()=>f(x),800))},S=setTimeout(T,18e4),m=(R,w)=>Promise.resolve(n.addListener(R,w)).then(P=>{v?P.remove():y.push(P)}).catch(()=>{}),_=b?"onRewardedVideoAd":"interstitialAd";b&&m("onRewardedVideoAdReward",()=>{M=!0}),m(_+"Dismissed",()=>setTimeout(T,250)),m(_+"FailedToShow",T),(b?n.showRewardVideoAd():n.showInterstitial()).then(()=>{b&&(M=!0)}).catch(T)});return{odul:()=>p("odul"),ara:async()=>{if(h++,h<3||Date.now()-d<15e4||!a.ara){f("ara");return}h=0,await p("ara")},gizlilik:async()=>{try{await n.showPrivacyOptionsForm()}catch{e("Reklam tercihleri bu b\xF6lgede kullan\u0131lm\u0131yor")}},ac:async()=>{if(!l){l=1;try{let x=await n.requestConsentInfo();x&&x.isConsentFormAvailable&&x.status==="REQUIRED"&&await n.showConsentForm()}catch{}try{if(s){let x=await n.trackingAuthorizationStatus();x&&x.status==="notDetermined"&&await n.requestTrackingAuthorization()}}catch{}try{await n.initialize({maxAdContentRating:"General"}),c=!0,f("odul"),f("ara")}catch{l=0}}}}}var jf=(i,e,t)=>i<e?e:i>t?t:i,N1=["Ziraat Lojmanlar\u0131","Eski Hamam","Kapal\u0131 Pazar","\u015Eehir Park\u0131","Saat Kulesi","Bal\u0131k\xE7\u0131lar","Hal\u0131 Saha","D\xFC\u011F\xFCn Salonu","Sanat Okulu","Un Fabrikas\u0131","Garaj Arkas\u0131","K\xFCt\xFCphane"];function F1(i,e){let t=null,n=1e9;for(let s=0;s<4;s++)for(let r=0;r<4;r++)for(let[a,o]of[[1,0],[0,1]]){if(s+a>3||r+o>3)continue;let c=Xt[s],l=Kt[r],u=Xt[s+a],d=Kt[r+o],h=Math.hypot(u-c,d-l),f=jf(((i-c)*(u-c)+(e-l)*(d-l))/h,0,h),p=Math.hypot(i-(c+a*f),e-(l+o*f));p<n-.01&&(n=p,t={i:s,j:r,a,c:o,t:f,l:h})}return t.u=n,t}function Vu(i,e,t,n,s){let r=F1(i,e),a=t*r.a+n*r.c>=0?1:-1,o=new Map,c=[],l=[Xt[r.i]+r.a*r.t,Kt[r.j]+r.c*r.t],u=s.yon>0?[s.i,s.j]:[s.i+s.a,s.j+s.c],d=s.yon>0?[s.i+s.a,s.j+s.c]:[s.i,s.j],h=[Xt[s.i]+s.a*s.t,Kt[s.j]+s.c*s.t];if(r.i===s.i&&r.j===s.j&&r.a===s.a&&a===s.yon&&(s.t-r.t)*a>6)return Xf([l,h]);let f=[[r.i+r.a,r.j+r.c],[r.i,r.j]];f.forEach((g,b)=>{let M=b?-1:1,v=(b?r.t:r.l-r.t)+(M===a?0:90),y=b?f[0]:f[1];c.push([v,g[0],g[1],y[0],y[1],null])});let p=null;for(;c.length;){c.sort((m,_)=>m[0]-_[0]);let g=c.shift(),[b,M,v,y,T]=g,S=M+","+v+","+y+","+T;if(!o.has(S)){if(o.set(S,1),M===u[0]&&v===u[1]&&!(y===d[0]&&T===d[1])){p=g;break}for(let[m,_]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=M+m,w=v+_;R<0||w<0||R>3||w>3||R===y&&w===T||c.push([b+(m?100:84)+(m*(M-y)+_*(v-T)?0:7),R,w,M,v,g])}}}if(!p)return Xf([l,h]);let x=[h];for(let g=p;g;g=g[5])x.unshift([Xt[g[1]],Kt[g[2]]]);return x.unshift(l),Xf(x)}function Xf(i){let e=[i[0]];for(let o=1;o<i.length;o++)Math.hypot(i[o][0]-e[e.length-1][0],i[o][1]-e[e.length-1][1])>1.5&&e.push(i[o]);e.length<2&&e.push([e[0][0]+2,e[0][1]]);let t=e.length-1,n=[];for(let o=0;o<t;o++){let c=e[o],l=e[o+1],u=Math.hypot(l[0]-c[0],l[1]-c[1]);n.push([(l[0]-c[0])/u,(l[1]-c[1])/u,u])}let s=[],r=9.5,a=o=>[-n[o][1]*Bn,n[o][0]*Bn];for(let o=0;o<t;o++){let[c,l,u]=n[o],d=a(o),h=e[o],f=Math.min(r,u*.45),p=o?f:0,x=o<t-1?u-f:u;for(let b=p;b<=x+.01;b+=2)s.push([h[0]+c*b+d[0],h[1]+l*b+d[1]]);let g=[h[0]+c*x+d[0],h[1]+l*x+d[1]];if(s.push(g),o<t-1){let b=n[o+1],M=a(o+1),v=e[o+1],y=Math.min(r,b[2]*.45),T=[v[0]+b[0]*y+M[0],v[1]+b[1]*y+M[1]];if(c*b[0]+l*b[1]>.9)continue;let S=Math.abs(c)>.5?[T[0],g[1]]:[g[0],T[1]];for(let m=.1;m<1;m+=.1){let _=1-m;s.push([_*_*g[0]+2*_*m*S[0]+m*m*T[0],_*_*g[1]+2*_*m*S[1]+m*m*T[1]])}}}return Zd(s)}var J0=[];function Kf(i,e,t,n,s){for(let r=0;r<200;r++){let a=Math.random()<.5,o=Math.random()*(a?3:4)|0,c=Math.random()*(a?4:3)|0,l=a?1:0,u=1-l,d=a?100:84,h=24+Math.random()*(d-48),f=Math.random()<.5?1:-1,p=l*f,x=u*f,g=-x,b=p,M=Xt[o]+l*h,v=Kt[c]+u*h,y=Math.hypot(M-e,v-t);if(y<n||y>s)continue;let T=M+g*(Pt-1.45),S=v+b*(Pt-1.45);if(!J0.some(m=>Math.hypot(m[0]-T,m[1]-S)<7.6)&&!i.durak.some(m=>Math.hypot(m.x-T,m.z-S)<13))return{i:o,j:c,a:l,c:u,t:h,yon:f,dx:p,dz:x,rx:g,rz:b,x:T,z:S,bx:M+g*(Pt+1),bz:v+b*(Pt+1)}}return null}var cc=[{ad:"G\xFCnd\xFCz vardiyas\u0131",isik:"ogle",sure:240,hed:[450,750,1100],polis:.85,acik:"Sokaklar kalabal\u0131k, m\xFC\u015Fteri bol"},{ad:"Ak\u015Fam vardiyas\u0131",isik:"aksam",sure:240,hed:[600,950,1350],polis:1.05,acik:"Polis daha dikkatli"},{ad:"Gece vardiyas\u0131",isik:"gece",yag:1,sure:270,hed:[750,1150,1650],polis:1.2,acik:"Ya\u011Fmur var, yol kaygan, \xFCcretler y\xFCksek"}];function Z0(i){let{$:e,G:t,ses:n,tost:s,soz:r}=i;J0=i.S().park;let a=new Nt({color:"#ffc21a",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),o=new ir(1.9,2.2,40);o.rotateX(-Math.PI/2);let c=In(128,128,m=>{m.fillStyle="#ffc21a",m.beginPath(),m.moveTo(64,122),m.bezierCurveTo(60,96,14,82,14,50),m.arc(64,50,50,Math.PI,0),m.bezierCurveTo(114,82,68,96,64,122),m.fill(),m.fillStyle="#1c1606",m.font="800 74px BarlowC,sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText("\u20BA",64,54)}),l=In(128,128,m=>{m.shadowColor="rgba(0,0,0,.5)",m.shadowBlur=8,m.fillStyle="rgba(240,250,255,.55)",m.beginPath(),m.moveTo(38,16),m.quadraticCurveTo(34,44,48,58),m.quadraticCurveTo(38,80,46,104),m.lineTo(82,104),m.quadraticCurveTo(90,80,80,58),m.quadraticCurveTo(94,44,90,16),m.closePath(),m.fill(),m.shadowBlur=0,m.fillStyle="#b3240c",m.beginPath(),m.moveTo(39,30),m.quadraticCurveTo(38,46,51,59),m.quadraticCurveTo(43,80,49,99),m.lineTo(79,99),m.quadraticCurveTo(85,80,77,59),m.quadraticCurveTo(90,46,89,30),m.closePath(),m.fill(),m.fillStyle="rgba(255,170,90,.6)",m.fillRect(52,34,6,16),m.fillStyle="#f4f1ea",m.beginPath(),m.ellipse(64,108,38,9,0,0,7),m.fill(),m.strokeStyle="#c22a1c",m.lineWidth=3,m.stroke()}),u=[];for(let m=0;m<4;m++){let _=new Ct,R=new je(o,a);R.renderOrder=3;let w=new ra(new js({map:c,depthTest:!0,toneMapped:!1,fog:!1}));w.scale.set(.95,.95,1),w.position.y=2.75,_.add(R,w),_.visible=!1,i.sc.add(_),u.push({g:_,h:R,s:w})}let d=[];for(let m=0;m<12;m++){let _=new ra(new js({map:l,toneMapped:!1}));_.scale.set(1.25,1.25,1),_.visible=!1,i.sc.add(_),d.push(_)}let h={tip:null,yol:null,T:null,Z:null};h.temizle=()=>{h.tip=null,h.yol=null,u.forEach(m=>m.g.visible=!1),d.forEach(m=>m.visible=!1),e("pzr").hidden=!0,i.polis(!1)},h.gez=m=>{h.temizle(),h.tip="gez";let _=h.Z={m:0,cay:0,para:0,sm:0};d.forEach((R,w)=>{for(let P=0;P<60;P++){let I=Kf(i.hat(),150,126,0,400);if(!I)continue;let L=Xt[I.i]+I.a*I.t+I.rx*Bn,U=Kt[I.j]+I.c*I.t+I.rz*Bn;if(d.slice(0,w).every(O=>Math.hypot(O.position.x-L,O.position.z-U)>34)&&Math.hypot(L-t.x,U-t.z)>22){R.position.set(L,1.15,U),R.visible=!0;break}}}),e("hdurY").textContent="\xC7ay barda\u011F\u0131 topla: ",e("hdur").textContent="0 / 12",e("hmt").textContent="",h.yaz()},h.gezTik=m=>{let _=h.Z,R=Math.abs(t.v);_.m+=R*m,_.sm+=R*m,_.sm>500&&(_.sm-=500,_.para+=10,n("para"));let w=i.zaman();d.forEach((P,I)=>{if(!P.visible)return;P.position.y=1.15+Math.sin(w*2+I)*.12;let L=i.SAG(),U=P.position.x-t.x,O=P.position.z-t.z,V=U*L.fx+O*L.fz,z=U*L.rx+O*L.rz;Math.abs(V)<i.AR().yb+.7&&Math.abs(z)<i.AR().yan+.9&&(P.visible=!1,_.cay++,_.para+=20,n("para"),_.cay===12?(_.para+=250,n("kazan"),s("Demli\u011Fin tamam! 250 \u20BA \xF6d\xFCl","y")):s(`Afiyet olsun, ${_.cay} / 12`,"y"))}),h.yaz()},h.taksi=m=>{h.temizle(),h.tip="taksi";let _=cc[m];i.polis(!0);let R=h.T={i:m,V:_,kal:_.sure,para:0,bah:0,tas:0,ceza:0,sup:0,L:[],y:null,dur:0,sak:0,uy:0,mol:0};for(let w=0;w<3;w++)p(w);g(),h.yaz(),s("El kald\u0131ran\u0131 al, polise yakalanma","i")};let f=()=>i.insan.find(m=>!m.g.visible&&m.hal==="");function p(m){let _=h.T,R=f(),w=null;for(let P=0;P<20&&!w;P++)if(w=Kf(i.hat(),t.x,t.z,35,P<12?120:220),w&&_.L.some(I=>I&&I!==_.L[m]&&Math.hypot(I.p.x-w.x,I.p.z-w.z)<40)&&(w=null),w&&m===0&&P<16){let I=i.SAG();Vu(t.x,t.z,I.fx,I.fz,w).L>190&&(w=null)}if(!R||!w){_.L[m]=null;return}R.g.visible=!0,R.hal="bekle",R.el=1,R.g.position.set(w.bx,.16,w.bz),R.g.rotation.y=Math.atan2(w.rx,w.rz),_.L[m]={o:R,p:w}}function x(m){let _=i.SAG();h.yol=Vu(t.x,t.z,_.fx,_.fz,m),t.s=0,h.sp=0}function g(){let m=h.T;if(m.y){x(m.y.h);return}let _=null,R=1e9;m.L.forEach(w=>{if(!w)return;let P=i.SAG(),I=Vu(t.x,t.z,P.fx,P.fz,w.p);I.L<R&&(R=I.L,_=w)}),m.h=_,_?x(_.p):h.yol=null}let b=["\xC7ar\u015F\u0131ya yeti\u015Fmem laz\u0131m","Otob\xFCs\xFC ka\xE7\u0131rd\u0131m kaptan","D\xFC\u011F\xFCne ge\xE7 kald\u0131m","Hastam var, acele edelim","Ya\u011Fmur ba\u015Flamadan gidelim"];function M(m){let _=h.T,R=Kf(i.hat(),t.x,t.z,90,260);if(!R)return;let w=i.SAG(),P=Vu(t.x,t.z,w.fx,w.fz,R),I=Math.round((60+P.L*.42)*(_.i===2?1.35:_.i===1?1.12:1)/5)*5,L=N1[(R.i*5+R.j*3+R.a*7+(R.yon>0?1:0))%12];_.pz={q:m,h:R,taban:I,yer:L,L:P.L},i.dur(!0);let U=[[I,1],[Math.round(I*1.3/5)*5,.68],[Math.round(I*1.7/5)*5,.33]];e("pzc").textContent=`"${L} ne kadar?"`,e("pza").textContent=b[Math.random()*4|0]+". Yol "+Math.round(P.L)+" m";let O=e("pzb");O.innerHTML="",U.forEach(([V,z],Z)=>{let H=document.createElement("button");H.type="button",H.innerHTML=`<b>${V} \u20BA</b><small>${["Hak etti\u011Fi","Biraz fazla","Kaz\u0131k"][Z]}</small>`,H.onclick=()=>v(V,z),O.append(H)}),e("pzr").hidden=!1,n("tik")}function v(m,_){let R=h.T,w=R.pz;if(!w)return;R.pz=null,e("pzr").hidden=!0,i.dur(!1);let P=R.L.indexOf(w.q);if(Math.random()>_){s('"Yok art\u0131k! Taksiye binerim daha iyi."',"k"),w.q.o.hal="git",w.q.o.el=0;let I=w.q.p;w.q.o.yol=[[I.bx+I.rx*1.5,I.bz+I.rz*1.5],[I.bx+I.rx*2+I.dx*16,I.bz+I.rz*2+I.dz*16]],w.q.o.yi=0,R.L[P]=null,R.mol=2.5,R.yeni=P,g();return}n("kapiO"),w.q.o.g.visible=!1,w.q.o.hal="",w.q.o.el=0,R.L.forEach((I,L)=>{I&&I!==w.q&&(I.o.g.visible=!1,I.o.hal="",I.o.el=0),R.L[L]=null}),R.y={h:w.h,yer:w.yer,ucret:m,sure:w.L/6.2+16,ilk:w.L/6.2+16,mem:100},x(w.h),r("v_korsan_"+(Math.random()<.5?"bin":"bas")),s(`"Tamam kaptan, ${w.yer}."`,"y")}function y(){let m=h.T,_=m.y;m.y=null,n("kapiO");let R=jf(_.sure/_.ilk,0,1),w=_.mem>70&&R>.12?Math.round(_.ucret*(.1+R*.35)/5)*5:0;m.para+=_.ucret+w,m.bah+=w,m.tas++,n("para"),setTimeout(()=>r("v_korsan_"+(_.sure<=0?"gec":w?Math.random()<.5?"tam":"ara":"tam")),350),s(w?`${_.ucret} \u20BA ald\u0131n, ${w} \u20BA bah\u015Fi\u015F b\u0131rakt\u0131`:`${_.ucret} \u20BA ald\u0131n`,"y");let P=f(),I=_.h;P&&(P.g.visible=!0,P.hal="git",P.el=0,P.g.position.set(I.bx,.16,I.bz),P.yol=[[I.bx+I.rx*1.6,I.bz+I.rz*1.6],[I.bx+I.rx*2+I.dx*18,I.bz+I.rz*2+I.dz*18]],P.yi=0);for(let L=0;L<3;L++)p(L);g()}h.carpti=m=>{h.tip==="taksi"&&h.T.y&&(h.T.y.mem-=m>5?30:15,h.T.sup=Math.min(99,h.T.sup+12))};function T(){let m=h.T;m.sup=0,m.sak=14,m.ceza++;let _=Math.min(250,m.para);if(m.para-=_,t.v*=.2,n("siren"),setTimeout(()=>r("v_polis_cek"),500),setTimeout(()=>r("v_polis_ceza"),1700),m.y){let R=f(),w=i.SAG();if(R){R.g.visible=!0,R.hal="git",R.el=0;let P=t.x+w.rx*3,I=t.z+w.rz*3;R.g.position.set(P,.16,I),R.yol=[[P+w.rx*4,I+w.rz*4],[P+w.rx*4+w.fx*14,I+w.rz*4+w.fz*14]],R.yi=0}m.y=null}if(m.ceza>=3){i.bitir();return}for(let R=0;R<3;R++)m.L[R]||p(R);g(),e("czn").textContent=`${m.ceza}. ceza. ${_?_+" \u20BA kesildi.":"Cebin bo\u015F, bu sefer para kesilmedi."} ${3-m.ceza===1?"Bir daha yakalan\u0131rsan ara\xE7 ba\u011Flan\u0131r.":"\xDC\xE7\xFCnc\xFCde ara\xE7 ba\u011Flan\u0131r."}`,e("cez").hidden=!1,i.dur(!0)}e("czk").onclick=()=>{r("v_polis_dev"),e("cez").hidden=!0,i.dur(!1)},h.taksiTik=m=>{let _=h.T,R=i.SAG(),w=Math.abs(t.v);if(i.durdu())return;if(_.kal-=m,_.kal<=0){i.bitir();return}if(_.y&&(_.y.sure-=m),_.mol>0&&(_.mol-=m)<=0)for(let z=0;z<3;z++)!_.L[z]&&!_.y&&p(z);if(h.sp-=m,h.yol){let[z,Z]=h.yol.yakin(t.x,t.z,t.s);Z<14&&(t.s=z),Z>13&&h.sp<=0&&(h.sp=1.2,g(),h.sp=1.2)}else h.sp<=0&&(h.sp=1,g(),h.sp=1);let P=_.y?_.y.h:null,I=null;if(P)Math.hypot(t.x-P.x,t.z-P.z)<6.5&&(I=P);else for(let z of _.L)z&&Math.hypot(t.x-z.p.x,t.z-z.p.z)<6.5&&(I=z);if(I&&w<.4){if(_.dur+=m,_.dur>.55&&(_.dur=0,P?y():M(I),i.durdu()))return}else _.dur=0;let L=1e9,U=0;for(let z of i.tr().L){if(z.uyari=0,!z.po)continue;let Z=z.x-t.x,H=z.z-t.z,J=Math.hypot(Z,H);if(J<L&&(L=J),J<38&&(Math.abs(Z)<8.5||Math.abs(H)<8.5)){let W=(-Z*z.dx-H*z.dz)/Math.max(J,1);U=Math.max(U,(W>.2?1:.45)*(1-J/55)),_.sup>35&&(z.uyari=1)}}_.en=L,_.sak>0&&(_.sak-=m,U=0);let O=w*3.6>52,V=U*(_.y?7:1.5)+(U&&O?15:0)*U+(U&&I&&w<1.5?20*U:0);_.sup=jf(_.sup+(V?V*_.V.polis:-7)*m,0,100),V&&_.sup>30&&_.uy<=0&&(_.uy=9,_.y&&!O&&r("v_korsan_pol"),s(O?"Polis bak\u0131yor, yava\u015Fla!":"Polis yak\u0131nda, dikkat \xE7ekme","k")),_.uy-=m,_.sup>=100&&T(),h.yaz()},h.kirmizi=()=>{h.tip==="taksi"&&(h.T.en<60?(h.T.sup=Math.min(100,h.T.sup+45),s("Polisin \xF6n\xFCnde k\u0131rm\u0131z\u0131da ge\xE7tin!","k")):s("K\u0131rm\u0131z\u0131da ge\xE7tin","k"),h.T.y&&(h.T.y.mem-=8))};let S=m=>(m=Math.max(0,Math.ceil(m)),(m/60|0)+":"+String(m%60).padStart(2,"0"));return h.yaz=()=>{let m=i.zaman();if(h.tip==="gez"){let w=h.Z;e("kaz").textContent=i.fmt(w.para)+" \u20BA",e("yol").textContent=(w.m/1e3).toFixed(1).replace(".",",")+" km",e("hdur").textContent=w.cay+" / 12";return}let _=h.T;e("kaz").textContent=i.fmt(_.para)+" \u20BA",e("yol").textContent=S(_.kal),e("memb").style.width=_.sup+"%",e("memb").className=_.sup>66?"k":_.sup>33?"s":"";let R=h.yol?Math.max(0,Math.round(h.yol.L-t.s)):0;_.y?(e("hdurY").textContent=_.y.yer+" ",e("hdur").textContent=_.y.ucret+" \u20BA",e("hmt").textContent=(R>9?R+" m":"Kenara dur")+(_.y.sure>0?" \xB7 "+S(_.y.sure):" \xB7 ge\xE7 kald\u0131n")):(e("hdurY").textContent=_.h?"M\xFC\u015Fteri bekliyor":"M\xFC\u015Fteri aran\u0131yor",e("hdur").textContent="",e("hmt").textContent=_.h?R>9?R+" m":"Yan\u0131nda dur":""),u.forEach((w,P)=>{let I=_.y?P===3?_.y.h:null:P<3&&_.L[P]?_.L[P].p:null;w.g.visible=!!I,I&&(w.g.position.set(I.x,.05,I.z),w.h.scale.setScalar(1+Math.sin(m*4)*.05),w.s.position.set(I.bx-I.x,2.75+Math.sin(m*3+P)*.1,I.bz-I.z))})},h.harita=m=>{if(h.tip==="gez"&&d.forEach(w=>{w.visible&&(m.fillStyle="#ff6a4a",m.beginPath(),m.arc(w.position.x,w.position.z,3.6,0,7),m.fill())}),h.tip!=="taksi")return;let _=h.T,R=(w,P,I)=>{m.fillStyle=I,m.beginPath(),m.arc(w.x,w.z,P,0,7),m.fill()};_.y?R(_.y.h,6,"#ffc21a"):_.L.forEach(w=>w&&R(w.p,5,"#ffc21a"));for(let w of i.tr().L)w.po&&R(w,5.5,(i.zaman()*3|0)%2?"#3d6bff":"#ff3b30")},h}var G=i=>document.getElementById(i),gn=Math.PI,$t=(i,e,t)=>i<e?e:i>t?t:i,zi=(i,e,t)=>i+(e-i)*t,$f=new URLSearchParams(location.search),hb="https://siirtehliyet-spec.github.io/soyma-ustasi-site/dolmus/",Ke={g:(i,e)=>{try{return JSON.parse(localStorage.getItem("du_"+i))??e}catch{return e}},s:(i,e)=>{try{localStorage.setItem("du_"+i,JSON.stringify(e))}catch{}}},bi=i=>Math.round(i).toLocaleString("tr-TR"),U1=[2.4,2.8,3.2,3.2,3.5,3.8,3.8,4.1,4.3,4.3,4.6,4.9],$0=["\u0130lk hatt\u0131n","\xC7ar\u015F\u0131 kalabal\u0131\u011F\u0131","\u0130\u015F \xE7\u0131k\u0131\u015F\u0131","Bayram yo\u011Funlu\u011Fu"],Qu=U1.map((i,e)=>{let t=e%3;return{b:e/3|0,g:t,ad:e===8?"Gece seferi":["Sabah seferi","\xD6\u011Fle seferi","Ak\u015Fam seferi"][t]+(e===4||e===10?" (ya\u011Fmurlu)":""),min:Math.round(i*4),isik:e===8?"gece":["sabah","ogle","aksam"][t],yag:e===4||e===8||e===10?1:0,ist:e?.45+e*.04:0,dolu:i,sure:Math.round(30-e)}});Qu.forEach((i,e)=>i.hed=i.min+" yolcu ta\u015F\u0131"+(e===1?', "m\xFCsait bir yerde" diyeni indir':e===2?", yolcuyu memnun et":""));var op=()=>{let i=Ke.g("yildiz",[]);return Qu.map((e,t)=>i[t]||0)},Ua=i=>i===0||op().slice(i*3-3,i*3).every(e=>e>0),Oa=5,Ba=i=>i>=5?!0:i===4?Ke.g("vip",0)>=Oa:Ua(i),De=Gn[0],O1={sabah:{yon:[-.62,.62,.48],g:"#ffe2b8",gg:3.1,ust:"#5d9fdb",ufk:"#fbe3c0",sis:"#ecd9bd",d:.0042,hem:.62},ogle:{yon:[-.4,.86,.35],g:"#fff3df",gg:3.3,ust:"#4a94dc",ufk:"#dcebf4",sis:"#d5e2e8",d:.0034,hem:.72},aksam:{yon:[-.74,.45,.5],g:"#ffc48a",gg:3.5,ust:"#6d8fbf",ufk:"#ffc98d",sis:"#e9c6a0",d:.0044,hem:1.1},gece:{yon:[-.4,.7,.5],g:"#8fa9dd",gg:.62,ust:"#0a1430",ufk:"#2b3350",sis:"#1d2438",d:.0062,hem:1.25,gece:1}},Na={g:.32,ust:"#7d8c98",ufk:"#b4bdc3",sis:"#a6b0b6",d:.0085,hem:1.35},za=!1,B1=!1,Ku=[],Hn,Yt,Ht,Yf,It,qn,vr,Vt,xi,ri,dc,Ps,Jn=[],Is,Q=null,yt="yukle",Er,db,Xu,fb,Q0=0,eb=0,Cs=1,k={x:0,z:0,a:0,v:0,dir:0,gaz:0,fren:0,geri:!1,kapi:!1,rol:0,yun:0,rolv:0,yunv:0,s:0},z1=["v_kemal","v_ayse","v_emre","v_selin"],Qf=i=>rc(z1[Math.random()*4|0]+"_"+i),si=null,tb="",nb={ic:[1,1,0],yakin:[.84,.86,.6],normal:[1,1,1],uzak:[1.5,1.42,.8],on:[1,1,0],sinema:[1,1,1]},G1={ic:"Ara\xE7 i\xE7i kamera",yakin:"Yak\u0131n kamera",normal:"Normal kamera",uzak:"Uzak kamera",on:"\xD6n cam kameras\u0131",sinema:"Sinema kameras\u0131"},Ze={dy:0,dp:0,tt:0,p:new N,b:new N,ilk:!0,yan:0};function H1(){Ps=new je(new vs(900,32,20),new Mn({side:mn,depthWrite:!1,fog:!1,uniforms:{u:{value:new Ne},h:{value:new Ne},g:{value:new Ne},y:{value:new N},gc:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 u,h,g,y;uniform float gc;float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 n=normalize(d);float t=pow(clamp(n.y,0.,1.),.55);vec3 c=mix(h,u,t);float s=max(dot(n,y),0.);c+=g*(pow(s,8.)*.25+pow(s,60.)*.5+smoothstep(.9994,.9998,s)*18.);
  if(n.y>.02){vec2 p=n.xz/(n.y+.12)*1.4;float q=nn(p)*.5+nn(p*2.1+3.)*.3+nn(p*4.3+9.)*.2;float b=smoothstep(.5,.82,q)*smoothstep(.02,.25,n.y);c=mix(c,mix(h,g,.45)*1.12,b*.6);}
  if(gc>0.&&n.y>0.){vec2 p=floor(vec2(atan(n.z,n.x)*150.,n.y*190.));float s=step(.9955,hh(p))*smoothstep(.05,.35,n.y);c+=vec3(.55,.6,.75)*s*hh(p+3.);}
  if(n.y<0.)c=mix(h,h*.55,clamp(-n.y*4.,0.,1.));gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`})),Ps.frustumCulled=!1,Yt.add(Ps)}var Ls,ep=null,ju=null,Jf={},xt=null;function Ga(i,e=0){if(Jf.k===i&&Jf.yag===e&&Vt)return;let t=O1[i];e&&(t=t.gece?{...t,d:.0095,sis:"#1f2635",gg:.3}:{...t,gg:t.gg*Na.g,ust:Na.ust,ufk:Na.ufk,sis:Na.sis,d:Na.d,hem:Na.hem,g:"#e6ebee"});let n=Ps.material.uniforms;n.u.value.set(t.ust),n.h.value.set(t.ufk),n.g.value.set(t.g);let s=new N(...t.yon).normalize();n.y.value.copy(s),ri.color.set(t.g),ri.intensity=t.gg,ri.userData.y=s,dc.color.set(t.ust).lerp(new Ne(t.ufk),.4),dc.groundColor.set("#8a7a66"),dc.intensity=t.hem,Yt.fog.color.set(t.sis),Yt.fog.density=t.d;let r=new gs,a=Ps.clone();a.material=Ps.material.clone(),a.material.toneMapped=!1,r.add(a);let o=new je(new tr(800,24),new Nt({color:"#8b8378"}));o.rotation.x=-gn/2,o.position.y=-8,r.add(o);let c=db.fromScene(r,.03,1,1e3);Xu&&Xu.dispose(),Xu=c,Yt.environment=c.texture,Yt.environmentIntensity=t.gece?.8:.62,Ps.material.uniforms.gc.value=t.gece||0;let l=t.gece||0;zn.gece.value=l,zn.islak.value=e?1:0,ep&&ep(l),ju&&ju.ac(e),xi&&(xi.gece=l||e),Vt&&(Vt.gece=!!(l||e),Vt.far&&(Vt.far.visible=Vt.gece)),Ls.visible=!!l,Hn.toneMappingExposure=l?1.25:e?1.12:1.02,Jf={k:i,yag:e,G1:l},G("para").classList.toggle("gece",!!l),G("para").classList.toggle("yag",!!e)}async function V1(){await window.__ac,Hn=new Tu({canvas:G("c"),antialias:!0,powerPreference:"high-performance"}),Hn.shadowMap.enabled=!0,Hn.shadowMap.type=or,Hn.toneMapping=No,Hn.toneMappingExposure=1.02,l0(),Yt=new gs,Yt.fog=new fo("#ddd",.004),Ht=new Qt(52,1,.3,1e3),db=new va(Hn),ri=new ar("#fff",3),ri.castShadow=!0;let i=ri.shadow;i.mapSize.set(2048,2048),i.camera.left=i.camera.bottom=-46,i.camera.right=i.camera.top=46,i.camera.near=1,i.camera.far=190,i.bias=-6e-4,i.normalBias=.05,i.radius=2.2,Yt.add(ri,ri.target),dc=new Io("#fff","#777",.6),Yt.add(dc),Ls=new rr("#fff0d2",420,60,.56,.8,1.55),Ls.visible=!1,Yt.add(Ls,Ls.target),H1(),Yu(),addEventListener("resize",Yu),await Promise.all(["700 20px Barlow","800 20px BarlowC","700 20px BarlowC","600 20px Barlow"].map(t=>document.fonts.load(t).catch(()=>{}))),_i=Y0(X0,t=>Wt(t,"k")),G("ayRt").hidden=!_i,lc(.2),It=Yg(),Yf=Jg(Hn),u0(Yf),qn=$g(Yt,Yf,It),ep=f0(qn.G,qn),ju=p0(Yt),lc(.45),vr=await v0(),lc(.8),fb=M0(Yt,vr,qn.park),xi=new Iu(Yt,vr,qn.isik,2),Vt=S0(),Yt.add(Vt.g),De=Gn[Ba(Ke.g("arac",0))?Ke.g("arac",0):0],Vt.tak(await Uf(vr,De),De),nh();let e=["eric","claudia","nathan"];for(let t=0;t<15;t++){let n=Ff(vr.I,e[t%3],t);n.g.visible=!1,n.hal="",Yt.add(n.g),Jn.push(n)}for(let t=0;t<9;t++){let n=Ff(vr.I,e[(t*2+1)%3],t+2);n.g.visible=!1,Yt.add(n.g),Ku.push(n)}{let t=new Mt;t.setAttribute("position",new et([-1.15,0,.55,0,0,-.6,0,0,.05,-1.15,0,1.2,1.15,0,.55,1.15,0,1.2],3)),t.setIndex([0,3,2,0,2,1,1,2,5,1,5,4]),t.computeVertexNormals(),Is=new pn(t,new Nt({color:"#12e0f5",transparent:!0,opacity:.85,toneMapped:!1,fog:!1,depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),16),Is.frustumCulled=!1,Is.renderOrder=3,Yt.add(Is)}si=j0(G,Hn,Yt),Er=E0(G("para"),Ft,rc),xt=Z0({$:G,G:k,ses:Ft,tost:Wt,fmt:bi,sc:Yt,insan:Jn,hat:()=>It,S:()=>qn,tr:()=>xi,AR:()=>De,SAG:Nn,soz:rc,zaman:()=>Wn,bitir:()=>hp(),dur:t=>{za=t},durdu:()=>za,polis:t=>{xi.polis=t}}),V0().then(t=>{B1=t,G("rady").hidden=!t}),Ga("aksam"),lc(.95),eh(),Rr(),Hn.compile(Yt,Ht),lc(1),requestAnimationFrame(vb),q1()}var W1=[[.2,"Yollar a\xE7\u0131l\u0131yor"],[.45,"Minib\xFCs \u0131s\u0131n\u0131yor"],[.8,"Yolcular dura\u011Fa geliyor"],[1,"Hadi bismillah"]],lc=i=>{G("yb").style.transform=`translateX(${i*100-100}%)`,G("ybus").style.transform=`translateX(${i*100}%)`;let e=W1.filter(t=>t[0]<=i).pop();e&&(G("yt").textContent=e[1])};function q1(){let i=G("yuk"),e=G("menu");e.classList.add("gz");let t=0,n=()=>{if(t)return;t=1,i.removeEventListener("pointerup",n);let s=G("alo"),r=e.querySelector(".lg"),a=r.offsetWidth/s.offsetWidth;i.classList.add("git"),s.style.transform=`translate(${r.offsetLeft-s.offsetLeft}px,${r.offsetTop-s.offsetTop}px) scale(${a})`,setTimeout(()=>{e.classList.remove("gz"),i.remove(),_i&&setTimeout(_i.ac,900)},780)};i.addEventListener("pointerup",n),setTimeout(n,Math.max(250,3300-(performance.now()-(window.__acT||0))))}var os=1,cs=1,Fa=!1,X1=i=>{try{let e=window.Capacitor&&Capacitor.Plugins.Haptics;e&&e.impact({style:i>5?"HEAVY":"MEDIUM"})}catch{}};function Yu(){Fa=innerHeight>innerWidth,G("kok").classList.toggle("dik",Fa);let i=os=Fa?innerHeight:innerWidth,e=cs=Fa?innerWidth:innerHeight;Hn.setPixelRatio(Math.min(devicePixelRatio,2)*Cs),Hn.setSize(i,e,!1),Ht.aspect=i/e,Ht.fov=i/e>1.6?48:56,Ht.updateProjectionMatrix()}function eh(){Vt&&Vt.kapi&&(Vt.kapi.visible=!1);let i=It.at(Math.max(0,It.durak[0].s-26));k.x=i.x,k.z=i.z,k.a=Math.atan2(i.dx,-i.dz),k.v=0,k.dir=0,k.s=Math.max(0,It.durak[0].s-26),k.kapi=!1,k.geri=!1,k.rol=k.yun=0,Ze.ilk=!0}function Ds(i){for(let e of["menu","bolum","hud","son","garaj","modsec"])G(e).hidden=e!==i}function Rr(){yt="menu",Q=null,xt&&xt.temizle(),za=!1,G("cez").hidden=!0,gi(),Ds("menu"),window.__radyoAc=0,br(1),sc(0,0),Hu(1),De.tip==="oto"&&Ha(Ke.g("arac",0),1),Ga("aksam"),eh();let i=It.durak[0];k.x=i.x,k.z=i.z,k.s=i.s,G("mpara").textContent=bi(Ke.g("para",0)),Jn.forEach(e=>e.g.visible=!1),K1(),_r(0)}function K1(){let i=It.durak[0];[0,1,2].forEach(e=>{let t=Jn[e];t.g.visible=!0,pb(t,i,e,3)})}function pb(i,e,t,n){let s=-2.4+t*(4.4/Math.max(1,n-1)),r=2.2+t*7%3*.45;i.g.position.set(e.x+e.dx*s+e.rx*r,.16,e.z+e.dz*s+e.rz*r),i.g.rotation.y=Math.atan2(e.rx,e.rz)+(t*5%7-3)*.12,i.hal="bekle",i.el=t===0?1:0}var th=i=>[1,2,3].map(e=>`<svg viewBox="0 0 24 24" class="${i>=e?"d":""}"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.700 21.2l1.500-7L2 9.400l7-.8z"/></svg>`).join(""),Rs=null,ib=0;async function Ha(i,e){if(!Ba(i)&&!e)return;let t=++ib;if(De===Gn[i])return;let n=Gn[i];try{G("arl").classList.add("yk");let s=await Uf(vr,n);if(t!==ib)return;De=n,Vt.tak(s,n),nh(),e||Ke.s("arac",i),e||Ft("tik")}catch{Wt("Ara\xE7 y\xFCklenemedi, tekrar dene","k")}G("arl").classList.remove("yk"),G("bolum").hidden||bc()}function bc(){yt="menu",Ds("bolum");let i=op();if(Rs===null){Rs=0;for(let s=1;s<4;s++)Ua(s)&&(Rs=s)}let e=G("arl");e.innerHTML="",Gn.forEach((s,r)=>{if(s.tip==="oto")return;let a=Ba(r),o=document.createElement("button");o.type="button",o.className="ark"+(De===s?" s":"")+(a?"":" kl")+(r===4?" vp":"");let c=Ke.g("vip",0);o.innerHTML=`<img src="img/${s.img}.webp" alt=""><div><b>${s.ad}</b><small>${a?s.oz:r===4?`<em>\u25B6\uFE0E Reklam izle ${c}/${Oa}</em>`:`${r}. b\xF6l\xFCm\xFC bitir`}</small></div>${a?"":r===4?"<u>HED\u0130YE</u>":'<svg class="kil" viewBox="0 0 24 24"><path d="M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zm2.500 0h7V8a3.500 3.500 0 0 0-7 0z"/></svg>'}`,o.onclick=()=>a?Ha(r):r===4?cp():Wt(`${s.ad} i\xE7in ${r}. b\xF6l\xFCm\xFCn \xFC\xE7 seferini bitir`),e.append(o)});let t=G("bll");t.innerHTML="",$0.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.textContent=r+1+". B\xF6l\xFCm",a.className=(Rs===r?"s":"")+(Ua(r)?"":" kl"),a.onclick=()=>{if(!Ua(r)){Wt(`\xD6nce ${r}. b\xF6l\xFCm\xFC bitir`);return}Rs=r,Ft("tik"),bc()},t.append(a)}),G("bla").textContent=$0[Rs];let n=G("sefl");n.innerHTML="",Qu.forEach((s,r)=>{if(s.b!==Rs)return;let a=s.g===0||i[r-1]>0,o=document.createElement("button");o.type="button",o.className="sef",o.disabled=!a,o.innerHTML=`<b>${s.ad}</b><span>${a?s.hed:"\xD6nceki seferi bitir"}</span><i class="yl">${th(i[r])}</i>`,o.onclick=()=>Ju(r),n.append(o)})}var _i=null,mb=()=>_i?_i.odul():Promise.resolve(!1),j1=()=>_i?_i.ara():Promise.resolve();var fc=0;function gb(i){fc=Math.round(i);let e=G("s2x");e.hidden=!(fc>=50&&_i),e.innerHTML=`\u25B6\uFE0E Reklam izle, +${bi(fc)} \u20BA`}async function Y1(){let i=fc;!i||!await mb()||(fc=0,G("s2x").hidden=!0,Ke.s("para",Ke.g("para",0)+i),Ft("kazan"),Wt(`+${bi(i)} \u20BA kasana eklendi`,"y"))}function cp(){let i=Ke.g("vip",0);G("hed").hidden=!1,G("hedn").textContent=`${i} / ${Oa}`,G("hedc").innerHTML=Array.from({length:Oa},(e,t)=>`<i class="${t<i?"d":""}"></i>`).join("")}async function J1(){if(!await mb())return;let i=Math.min(Oa,Ke.g("vip",0)+1);Ke.s("vip",i),i>=Oa?(G("hed").hidden=!0,Ft("kazan"),Wt("H\xFCma art\u0131k senin. Hay\u0131rl\u0131 olsun kaptan!","y"),await Ha(4)):(Ft("para"),cp(),bc())}function Ju(i){Bi(),xt.temizle(),Eb("");let e=Qu[i];Ga(e.isik,e.yag||0),eh(),xi.ac(k.x,k.z),Jn.forEach(t=>{t.g.visible=!1,t.hal=""}),Q={i,f:e,kap:De.kap||14,ic:[],tas:0,kaz:0,mem:100,hdf:0,para:[],bek:It.durak.map((t,n)=>n===5?0:Math.max(1,Math.round(e.dolu+Math.random()*1.6-.8))),ist:null,istS:0,t:0,son:!1,krm:0,dogru:0,yanlis:0,kv:null},yt="oyun",sc(1,zn.islak.value),Ds("hud"),lp(),Wt(i?"Hedef: "+e.hed:"\xC7ar\u015F\u0131ya do\u011Fru yola \xE7\u0131k. \u0130lk durak: Otogar","i"),Ar(!0)}function lp(){let i=It.durak[Q.hdf],e=Jn.filter(n=>n.hal===""||n.hal==="bekle"||!n.hal);e.forEach(n=>{n.g.visible=!1,n.hal=""});let t=Q.bek[Q.hdf];for(let n=0;n<t&&n<e.length;n++)e[n].g.visible=!0,pb(e[n],i,n,t)}function Wt(i,e=""){let t=G("tost");t.textContent=i,t.className="ac "+e,clearTimeout(t._t),t._t=setTimeout(()=>t.className="",3200)}function ls(i,e){if(!Q||xt.tip){e&&i<0&&xt.tip==="taksi"&&Wt(e,"k");return}i<0&&(i*=De.mem||1),Q.mem=$t(Q.mem+i,0,100),e&&(Wt(e,i<0?"k":"y"),i<0&&e[0]==='"'&&Qf("yav"))}var Nn=()=>({rx:Math.cos(k.a),rz:Math.sin(k.a),fx:Math.sin(k.a),fz:-Math.cos(k.a)});function bb(){let i=Nn();return{x:k.x-i.fx*De.kx+i.rx*(De.yan+.42),z:k.z-i.fz*De.kx+i.rz*(De.yan+.42)}}var Zf=i=>{let e=It.at(Math.min(i,It.L));return Xt.some(t=>Math.abs(e.x-t)<Pt+5)&&Kt.some(t=>Math.abs(e.z-t)<Pt+5)};function pc(){let i=Nn();for(let e=1;e<9;e+=.25)if(np(k.x+i.rx*e,k.z+i.rz*e))return e-1.05;return 9}function up(){if(yt!=="oyun"||Er.acik||xt.tip)return;if(k.kapi){xb();return}if(Math.abs(k.v)>.35){Wt("\xD6nce tamamen dur","k");return}let i=It.durak[Q.hdf],e=Math.hypot(k.x-i.x,k.z-i.z);if(e<8.5&&pc()<2.9){sb(),Z1(i);return}if(e<14){Wt(pc()>=2.9?"Kald\u0131r\u0131ma biraz daha yana\u015F":"Durak \xE7izgisinin i\xE7ine gir","k");return}if(Q.ist){if(pc()<4.4){sb(),_b([Q.ist],!0),Q.ist=null;return}Wt("Kald\u0131r\u0131ma biraz daha yana\u015F","k");return}Wt("Burada inecek yok. Dura\u011Fa yana\u015F","k")}function sb(){k.kapi=!0,Vt.kapi.visible=!0,Ft("kapi"),Ar(!0)}function xb(){if(Q.is){Wt("Yolcular bitmeden kapatma","k");return}k.kapi=!1,Vt.kapi.visible=!1,Ft("kapi"),Ar(!0)}function _b(i,e){let t=Nn(),n=bb();i.forEach((s,r)=>{Q.ic.splice(Q.ic.indexOf(s),1);let a=Jn.find(o=>!o.g.visible);a&&setTimeout(()=>{if(!Q)return;a.g.visible=!0,a.hal="git",a.g.position.set(n.x,.16,n.z);let o=r%2?1:-1;a.yol=[[n.x+t.rx*2.6,n.z+t.rz*2.6],[n.x+t.rx*3.4+t.fx*14*o,n.z+t.rz*3.4+t.fz*14*o]],a.yi=0,a.el=0},r*700)}),e&&(ls(4,'"Allah raz\u0131 olsun kaptan!"'),Q.kaz+=5,Ft("para"))}function Z1(i){Q.is=!0;let e=Q.ic.filter(a=>a.in<=i.n);i.n===5&&Q.ic.forEach(a=>{e.includes(a)||e.push(a)}),_b(e);let t=Jn.filter(a=>a.hal==="bekle"),n=Q.kap-Q.ic.length,s=t.slice(0,n),r=e.length*700+400;s.forEach((a,o)=>setTimeout(()=>{if(!Q)return;let c=bb();a.hal="bin",a.el=0,a.yol=[[c.x,c.z]],a.yi=0},r+o*650)),Q.bekBin=s.length,Q.bin=0,Q.durN=i.n,s.length||setTimeout(()=>{Q&&yb()},r+300)}function $1(i){i.g.visible=!1,i.hal="",Q.bin++;let e=Q.durN,t=Math.min(5,e+1+(Math.random()*(5-e)|0));Q.ic.push({in:t}),Q.tas++,Ft("adim"),Q.bin>=Q.bekBin&&setTimeout(yb,350)}function yb(){if(!Q||!Q.is)return;let i=Q.durN,e=Q.bin;if(Q.bek[i]=0,i===5){Q.is=!1,setTimeout(hp,900);return}let t=Math.min(2,e),n=[27,35,27,35,27,35][i],s=e;Q.kaz+=Math.max(0,e-t-1)*n;let r=[];for(let c=0;c<t;c++){let l=c===0&&e>2&&Math.random()<.5?2:1;r.push({kisi:l,uc:n})}let a=()=>{Q.is=!1,Q.hdf=i+1,xb(),Q.istS=k.s+38+Math.random()*20,Q.istV=Math.random()<Q.f.ist&&Q.ic.length>1,lp(),Wt("Sonraki durak: "+Zo[i+1],"i"),Ar(!0)},o=()=>{let c=r.shift();if(!c){a();return}Er.sor({...c,ic:{1:"ic1",2:"ic2",4:"ic4"}[De.id],sure:Q.f.sure},l=>{Q&&(l.ok?(Q.dogru++,Q.kaz+=c.kisi*c.uc+(l.hiz>.55?5:0),ls(2)):(Q.yanlis++,Q.kaz+=Math.max(0,c.kisi*c.uc+Math.min(0,l.fark)),ls(l.sure?-5:-6)),Ar(!0),o())})};r.length?o():a()}function hp(){if(!Q)return;if(gi(),xt.tip==="taksi"){hT();return}yt="son",Ds("son"),_r(0);let i=op(),e=[1,2,3].map(Ua),t=Q.tas>=Q.f.min-1||Q.tas>=Q.f.min,n=Q.mem>=85?3:Q.mem>=65?2:Q.mem>=40?1:0,s=t?Math.max(1,n):Math.min(1,n);i[Q.i]=Math.max(i[Q.i],s),Ke.s("yildiz",i),Q.kaz=Math.round(Q.kaz*(De.kaz||1));let r=[1,2,3].find((o,c)=>!e[c]&&Ua(o));G("sy2").hidden=!r,r&&(Rs=r,G("sy2").textContent=`${r+1}. b\xF6l\xFCm a\xE7\u0131ld\u0131, ${Gn[r].ad} art\u0131k senin!`);let a=Ke.g("para",0)+Q.kaz;Ke.s("para",a),gb(Q.kaz),G("sb").textContent=s>=2?"Eline sa\u011Fl\u0131k kaptan!":s?"Sefer tamam":"Yolcular pek memnun kalmad\u0131",G("sy").innerHTML=th(s),G("st").innerHTML=`<li><span>Ta\u015F\u0131nan yolcu</span><b>${Q.tas}</b></li><li><span>Kazan\xE7</span><b>${bi(Q.kaz)} \u20BA</b></li><li><span>Memnuniyet</span><b>%${Math.round(Q.mem)}</b></li><li><span>Do\u011Fru para \xFCst\xFC</span><b>${Q.dogru} / ${Q.dogru+Q.yanlis}</b></li>`,G("ss").hidden=!(Q.i<11&&s>0),G("ss").textContent="Sonraki sefer",Ft(s?"kazan":"kayip"),Vt.kapi.visible=!1,k.kapi=!1}function tp(i){if(xt.tip){let r=xt.yol,a=r.at($t(i,0,r.L)),o=r.L-i;if(o>20)return a;let c=$t((20-o)/14,0,1);return c=c*c*(3-2*c)*3.3,{x:a.x-a.dz*c,z:a.z+a.dx*c,dx:a.dx,dz:a.dz}}let e=It.at($t(i,0,It.L));if(!Q)return e;let t=It.durak[Q.hdf],n=Math.abs(i-t.s);if(n>20)return e;let s=$t((20-n)/14,0,1);return s=s*s*(3-2*s)*3,{x:e.x+t.rx*s,z:e.z+t.rz*s,dx:e.dx,dz:e.dz}}function np(i,e,t=0){for(let[n,s,r,a]of qn.blok){if(n+=t,s+=t,r-=t,a-=t,i<=n||i>=r||e<=s||e>=a)continue;let o=Jd*.75,c=i<n+o?n+o:i>r-o?r-o:i,l=e<s+o?s+o:e>a-o?a-o:e;if(c!==i&&l!==e){let d=Math.hypot(i-c,e-l);return d>o?null:[(i-c)/d,(e-l)/d,o-d]}let u=[[i-n,-1,0],[r-i,1,0],[e-s,0,-1],[a-e,0,1]].sort((d,h)=>d[0]-h[0])[0];return[u[1],u[2],u[0]]}return null}var Q1=[[1,1],[-1,1],[1,0],[-1,0],[1,-1],[-1,-1]],hc=0,Wu=0;function eT(i){let e=Nn(),t=0;Wu>0&&(Wu-=i);for(let[r,a]of[[1,-De.on],[-1,-De.on],[1,-De.arka],[-1,-De.arka]]){let o=np(k.x+e.rx*r*(De.ty+.1)+e.fx*a,k.z+e.rz*r*(De.ty+.1)+e.fz*a);if(o){k.x+=o[0]*o[2],k.z+=o[1]*o[2];let c=Math.abs((e.fx*o[0]+e.fz*o[1])*k.v);c>.9?(k.v*=Math.max(.55,1-c*.09),k.rolv+=(r>0?-1:1)*Math.min(.5,c*.07),Wu<=0&&(Wu=1.6,Ft("adim"),Ft("kapiO"),c>2.2&&ls(-3,xt.tip?"":'"Kaptan kald\u0131r\u0131ma \xE7\u0131kt\u0131k!"'))):k.v*=1-i*.7}}for(let[r,a]of Q1){let o=a*(De.yb-.2),c=np(k.x+e.rx*r*De.yan*.95+e.fx*o,k.z+e.rz*r*De.yan*.95+e.fz*o,.62);if(c){k.x+=c[0]*c[2],k.z+=c[1]*c[2];let l=Math.abs((e.fx*c[0]+e.fz*c[1])*k.v);l>1.4?(t=Math.max(t,l),k.v*=.45):k.v*=1-i*1.2}}let n=[1.05-De.yb,0,De.yb-1.05],s=(r,a,o,c)=>{for(let l of n){let u=k.x+e.fx*l,d=k.z+e.fz*l,h=u-r,f=d-a,p=Math.hypot(h,f),x=1.08+o;if(p<x&&p>.01){k.x+=h/p*(x-p),k.z+=f/p*(x-p);let g=Math.abs(k.v);g>1&&(t=Math.max(t,g)),g>1||c&&c.v>1?(c&&(c.carp=1.5),k.v*=.35):k.v*=1-i*2}}};for(let r of qn.park){if(Math.abs(r[0]-k.x)+Math.abs(r[1]-k.z)>9)continue;let a=Math.cos(r[2])*1.15,o=Math.sin(r[2])*1.15;s(r[0]+a,r[1]+o,.88),s(r[0]-a,r[1]-o,.88)}for(let r of xi.L)Math.abs(r.x-k.x)+Math.abs(r.z-k.z)>9||(s(r.x+r.dx*1.15,r.z+r.dz*1.15,.88,r),s(r.x-r.dx*1.15,r.z-r.dz*1.15,.88,r));hc>0&&(hc-=i),t>1.6&&hc<=0&&(hc=1.4,Ft("carp"),X1(t),xt.carpti(t),ls(t>5?-10:-5,xt.tip==="gez"?"":t>5?'"Kaptan yava\u015F, \xF6ld\xFCrecek misin bizi!"':'"Aman kaptan dikkat!"'),Ze.sar=.35,k.yunv-=1.5)}function tT(i){let e=k.kapi||Er.acik||za,t=zn.islak.value,n=e?0:k.gaz,s=e?1:k.fren,r=k.v;k.geri?(n&&(k.v-=n*2.4*(1-$t(-k.v/4,0,1))*i),s&&(k.v-=Math.sign(k.v)*Math.min(Math.abs(k.v),s*8.4*i))):(n&&(k.v+=n*3.4*(De.guc||1)*(1-$t(k.v/(De.hz||16),0,1)*.86)*(k.v>(De.hz||16)?0:1)*i),s&&(k.v-=Math.sign(k.v)*Math.min(Math.abs(k.v),s*8.4*(1-t*.24)*Math.min(1.15,De.guc||1)*i))),n||(k.v-=Math.sign(k.v)*Math.min(Math.abs(k.v),(.55+Math.abs(k.v)*.05)*i));let a=zi(.68,.2-t*.03,$t(Math.abs(k.v)/13,0,1));k.dir=zi(k.dir,Rt.d*a,1-Math.exp(-i*7));let o=Nn(),c=k.x-o.fx*De.arka,l=k.z-o.fz*De.arka;c+=o.fx*k.v*i,l+=o.fz*k.v*i;let u=k.v/(De.arka-De.on)*Math.tan(k.dir);{let f=Math.abs(u*k.v),p=t?4.6:6.6;f>p&&(u*=p/f)}k.a+=u*i;let d=Nn();k.x=c+d.fx*De.arka,k.z=l+d.fz*De.arka,eT(i);let h=k.iv=(k.v-r)/i;k.rolv+=(-u*k.v*(De.tip==="oto"?.006:.011)-k.rol)*60*i-k.rolv*7*i,k.rol+=k.rolv*i,k.yunv+=($t(h,-9,4)*.0052-k.yun)*70*i-k.yunv*7*i,k.yun+=k.yunv*i,k.rol=$t(k.rol,-.07,.07),k.yun=$t(k.yun,-.06,.05),h<-7.6&&r>5&&Q&&!xt.tip&&hc<=0?(Q.sf=(Q.sf||0)+i,Q.sf>.55&&(Q.sf=-2,ls(-2,'"Sert basma \u015Fu frene kaptan!"'))):Q&&(Q.sf=Math.min(0,(Q.sf||0)+i)),Vt.tek.forEach(f=>{f.s.rotation.z+=k.v*i/De.ry,f.on&&(f.p.rotation.y=-k.dir)}),Vt.stop.opacity=s>.1&&!e||e?.85:0}function nT(){let i=Nn(),e=k.x+i.fx*2.9,t=k.z+i.fz*2.9,n=null;for(let s=1;s<3;s++)for(let r=1;r<3;r++)Math.abs(e-Xt[s])<Pt+2.4&&Math.abs(t-Kt[r])<Pt+2.4&&(n=s+"-"+r);if(n&&n!==Q.kv){let s=Math.abs(i.fz)>.7;(s||Math.abs(i.fx)>.7)&&qn.isik.durum(s)===0&&k.v>1&&(xt.tip?xt.kirmizi():(ls(-8,"K\u0131rm\u0131z\u0131da ge\xE7tin!"),Ft("kayip")))}Q.kv=n}var Wn=0,qu=16,rb=0;function vb(i){requestAnimationFrame(vb);let e=Math.min(.05,(i-eb)/1e3||.016);eb=i,$f.has("test")&&window.__dt&&(e=window.__dt),Mb(e),window.__cizme||Sb(),qu=zi(qu,e*1e3,.03),++rb>150&&!$f.has("test")&&(rb=0,qu>27&&Cs>.55?(Cs=Math.max(.55,Cs-.12),Yu()):qu<17.2&&Cs<1&&(Cs=Math.min(1,Cs+.06),Yu()))}function iT(){let[i,e]=It.yakin(k.x,k.z,k.s);e<30&&(k.s=i);let t=It.durak[Q.hdf];!Q.is&&!k.kapi&&k.s>t.s+16&&Q.hdf<5&&(ls(-10,Zo[Q.hdf]+" dura\u011F\u0131n\u0131 ka\xE7\u0131rd\u0131n!"),Qf("kac"),Q.ic.forEach(n=>{n.in===Q.hdf&&n.in++}),Q.hdf++,lp(),Q.istV=0,Ar(!0)),Q.istV&&!Q.ist&&k.s>Q.istS&&t.s-k.s>45&&!Zf(k.s+6)&&!Zf(k.s+18)&&!Zf(k.s+30)&&(Q.ist=Q.ic[Math.random()*Q.ic.length|0],Q.istB=k.s+75,Q.istV=0,Q.ist&&(Ft("zil"),Qf("yer"),G("ist").hidden=!1)),Q.ist&&k.s>Q.istB&&(Q.ist=null,ls(-7,'"Kaptan ge\xE7tik ya, orada inecektim!"')),Q.ist||(G("ist").hidden=!0)}function Mb(i){zn.t.value=(zn.t.value+i)%1e3,Wn+=i,qn.isik.tick(i),yt==="oyun"&&(Q.t+=i,Rt.tik(i),tT(i),nT(),xt.tip==="gez"?xt.gezTik(i):xt.tip==="taksi"?xt.taksiTik(i):iT(),Q&&yt==="oyun"&&(Ar(),_r(1,Math.abs(k.v),za?0:k.gaz,De.tip==="oto",De.el))),yt!=="garaj"&&xi.tick(i,yt==="oyun"?{x:k.x,z:k.z,fx:Math.sin(k.a),fz:-Math.cos(k.a),b:De.yb-1,v:k.v,korna:()=>Ft("korna2")}:null,Ht.position.x,Ht.position.z);for(let t of Jn){if(!t.g.visible)continue;let n=t.yol&&(t.hal==="bin"||t.hal==="git");if(t.faz+=i*(n?6.6:1.1),t.yuru=zi(t.yuru,n?1:0,Math.min(1,i*8)),n){let r=t.yol[t.yi],a=r[0]-t.g.position.x,o=r[1]-t.g.position.z,c=Math.hypot(a,o),u=Math.atan2(-a,-o)-t.g.rotation.y;for(;u>gn;)u-=2*gn;for(;u<-gn;)u+=2*gn;t.g.rotation.y+=u*Math.min(1,i*9);let d=Math.min(c,1.9*i);t.g.position.x+=a/(c||1)*d,t.g.position.z+=o/(c||1)*d,c<.35&&++t.yi>=t.yol.length&&(t.hal==="bin"&&Q?$1(t):(t.g.visible=!1,t.hal=""),t.yol=null)}let s=t.hal==="bekle"&&t.el?$t(1.6-Math.abs((Wn+t.h0)%5-2.5),0,1):0;Math.abs(t.g.position.x-Ht.position.x)+Math.abs(t.g.position.z-Ht.position.z)<90&&ku(t,{yuru:t.yuru,el:s,bak:Math.sin(Wn*.5+t.faz*.2)*.5*(1-t.yuru)})}if(cT(i),Vt.g.position.set(k.x,Math.abs(k.v)>.3?Math.sin(Wn*31)*.0025:Math.sin(Wn*44)*.0016,k.z),Vt.g.rotation.y=-k.a,Vt.ic.rotation.set(k.yun,0,k.rol),rT(i),si.tik(i,{v:k.v,dir:k.dir,rol:k.rol,yun:k.yun,w:k.v/(De.arka-De.on)*Math.tan(k.dir),iv:k.iv||0,yaw:Ze.yw||0,pit:Ze.dp*.1,fov:58,gece:zn.gece.value,yag:zn.islak.value,z:Wn}),G("hud").classList.toggle("icv",si.on),ju.tik(i,Ht,Nn().fx*k.v,Nn().fz*k.v),Ls.visible){let t=Nn();Ls.position.set(k.x+t.fx*(De.yb-.3),.8+.25,k.z+t.fz*(De.yb-.3)),Ls.target.position.set(k.x+t.fx*(De.yb+13),-.6,k.z+t.fz*(De.yb+13))}if((Q0-=i)<=0){Q0=.25,Ht.getWorldDirection(Mr);let t=Math.hypot(Mr.x,Mr.z)||1;fb(Ht.position.x,Ht.position.z,Mr.x/t,Mr.z/t,si.on)}let e=xt&&xt.tip?xt.yol:It;if(Is.visible=yt==="oyun"&&!k.kapi&&!!e,Is.visible){let t=sT;for(let n=0;n<16;n++){let s=k.s+(xt.tip?4:7)+(n*4-Wn*3%4),r=xt.tip?e.L-.2:It.durak[Q.hdf].s,a=tp(Math.min(s,r)),o=tp(Math.min(s,r)-1);t.position.set(a.x,.03,a.z),t.rotation.set(0,s>r?Math.atan2(-a.dx,-a.dz):Math.atan2(o.x-a.x,o.z-a.z),0);let c=s>r+1?0:$t(1-n/17,.25,1)*1.05;t.scale.set(c,1,c),t.updateMatrix(),Is.setMatrixAt(n,t.matrix)}Is.instanceMatrix.needsUpdate=!0}}var sT=new _t,Mr=new N;function rT(i){let e=Nn(),t=yt==="oyun"&&He.kam==="ic"&&!k.kapi,n=0;si.ac(t||yt==="dur"&&He.kam==="ic"&&!k.kapi),yt!=="dur"&&(Vt.g.visible=!t);{let b=t||si.on?os+"x"+cs+De.id:"";b!==tb&&(tb=b,b?(si.arac(De),si.boy(os,cs),Ht.fov=58,Ht.setViewOffset(os,cs,(.5-si.vx)*os,(.5-si.vy)*cs,os,cs)):(Ht.fov=os/cs>1.6?48:56,Ht.clearViewOffset()),Ht.updateProjectionMatrix(),Ze.ilk=!0)}let s,r,a,o,c,l,u=5;if(yt==="garaj"){let b=De.tip==="oto",M=k.a+kn.a,v=Math.abs(Math.sin(kn.a)),y=(b?6.1:9.6-v*2.2)*(os/cs<1.5?1.15:1);s=k.x+Math.sin(M)*y,a=k.z-Math.cos(M)*y,r=1.15+kn.p*2.4,o=k.x,l=k.z,c=b?.75:1.25;let T=o-s,S=l-a,m=Math.hypot(T,S),_=b?1.5:2.3;o-=S/m*-_,l-=T/m*_,u=9,Ze.tt||(kn.a>.7?kn.y=-1:kn.a<-2.7&&(kn.y=1),kn.a+=i*.11*kn.y),Ze.dy=0}else if(yt==="menu"||yt==="son"){let b=It.durak[0],M=G("bolum").hidden?0:1,v=Math.sin(Wn*.12)*.22,y=8.2+M,T=-4.7;s=k.x+e.fx*(y*Math.cos(v))+e.rx*(T+v*5),a=k.z+e.fz*(y*Math.cos(v))+e.rz*(T+v*5),r=1.75;let S=os/cs>1.3?2.3:0;o=k.x-e.rx*S*0+e.fx*1.4*0,l=k.z,c=1.55;let m=o-s,_=l-a,R=Math.hypot(m,_);o+=_/R*S,l-=m/R*S,u=2.2}else if(k.kapi)s=k.x+e.fx*10.2+e.rx*3.5,a=k.z+e.fz*10.2+e.rz*3.5,r=2.35,o=k.x+e.rx*1.2-e.fx*.3,l=k.z+e.rz*1.2-e.fz*.3,c=1.35,u=2.6;else{let b=De.tip==="oto",M=Math.abs(k.v),v=nb[He.kam]||nb.normal;if(He.kam==="ic"){let y=b?.12:De.yb-1.25,T=b?-.36:-.5,S=b?1.2:1.98;Ze.dy=$t(Ze.dy,-.55,.55);let m=Ze.dy+k.dir*.16;Ze.yw=zi(Ze.yw||0,m,1-Math.exp(-i*9));let _=Math.cos(Ze.yw),R=Math.sin(Ze.yw),w=e.fx*_-e.fz*R,P=e.fx*R+e.fz*_;s=k.x+e.fx*y+e.rx*T,a=k.z+e.fz*y+e.rz*T,r=S,o=s+w*20,l=a+P*20,c=S+k.yun*5+Ze.dp*2,n=1}else if(He.kam==="on"){let y=b?.15:De.yb-.35,T=b?1.62:1.72;s=k.x+e.fx*y,a=k.z+e.fz*y,r=T,o=k.x+e.fx*(y+12),l=k.z+e.fz*(y+12),c=T-1.15+k.yun*9,u=60}else if(He.kam==="sinema"){let y=k.a+gn*.5+Math.sin(Wn*.11)*2.2,T=b?6.2:9.5;s=k.x+Math.sin(y)*T,a=k.z-Math.cos(y)*T,r=1.5+Math.sin(Wn*.17)*.9+.6,o=k.x+e.fx*1.2,l=k.z+e.fz*1.2,c=1.2,u=3.2}else{let y=((b?5.4:7.6)*v[0]+1.6)*(He.uz||1)+M*.1,T=b?-1:-2.5*v[2];s=k.x-e.fx*y+e.rx*T,a=k.z-e.fz*y+e.rz*T,r=(b?2.9:4.9)*v[1]*(He.yk||1),o=k.x+e.fx*7-e.rx*.7*v[2],l=k.z+e.fz*7-e.rz*.7*v[2],c=b?.7:.9,u=5.2}if(k.geri&&k.v<-.4&&He.kam!=="on"&&!n&&(c=.4,o=k.x-e.fx*1,l=k.z-e.fz*1),(Ze.dy||Ze.dp)&&!n){let y=k.x,T=k.z,S=Math.cos(Ze.dy),m=Math.sin(Ze.dy),_=(R,w)=>[y+(R-y)*S-(w-T)*m,T+(R-y)*m+(w-T)*S];if(He.kam==="on"){let R=[s+(o-s)*S-(l-a)*m,a+(o-s)*m+(l-a)*S];o=R[0],l=R[1]}else{[s,a]=_(s,a);let R=Math.min(1,Math.abs(Ze.dy)*1.2);[o,l]=_(o,l),o=zi(o,y,R),l=zi(l,T,R)}r=Math.max(.7,r+Ze.dp*3)}}if(!Ze.tt&&yt==="oyun"){let b=Math.exp(-i*3);Ze.dy=Math.abs(Ze.dy*b)<.004?0:Ze.dy*b,Ze.dp=Math.abs(Ze.dp*b)<.004?0:Ze.dp*b}(Ze.ilk||n)&&(Ze.p.set(s,r,a),Ze.b.set(o,c,l),Ze.ilk=!1);let d=1-Math.exp(-i*u);Ze.p.lerp(Mr.set(s,r,a),d),Ze.b.lerp(Mr.set(o,c,l),1-Math.exp(-i*u*1.7)),Ht.position.copy(Ze.p),Ze.sar>0&&(Ze.sar-=i,Ht.position.y+=Math.sin(Wn*70)*Ze.sar*.12),Ht.lookAt(Ze.b),n&&Ht.rotateZ(-k.rol*.5),Ps.position.copy(Ht.position);let h=ri.userData.y,f=yt==="oyun"&&!k.kapi?22:2,p=k.x+e.fx*f,x=k.z+e.fz*f,g=92/2048;ri.target.position.set(Math.round(p/g)*g,0,Math.round(x/g)*g),ri.position.copy(ri.target.position).addScaledVector(h,95)}addEventListener("pointerup",Bi,!0);var kn={a:.6,p:.25,y:-1};function Sb(){qn.agacYakin.value=yt==="garaj"?8.2:1.6,Hn.render(Yt,Ht),si.on&&si.ayna(k,Nn(),De,Cs<.8?4:3)}var ab=-1;function Ar(i){let e=Math.round(Math.abs(k.v)*3.6);if(e!==ab&&(ab=e,G("hiz").textContent=e),!i&&(Wn*10|0)%2)return;if(xt.tip){ob();return}let t=It.durak[Q.hdf],n=Math.max(0,Math.round(t.s-k.s));G("hdur").textContent=Zo[Q.hdf],G("hmt").textContent=n>12?n+" m":"Geldin",G("kaz").textContent=bi(Q.kaz)+" \u20BA",G("yol").textContent=Q.ic.length+" / "+Q.kap,G("memb").style.width=Q.mem+"%",G("memb").className=Q.mem<50?"k":Q.mem<75?"s":"";let s=Math.hypot(k.x-t.x,k.z-t.z)<8.5&&Math.abs(k.v)<.35||Q.ist&&Math.abs(k.v)<.35&&pc()<4.4;G("kapiB").className=k.kapi?"ac":s?"par":"",G("kapiY").textContent=k.kapi?"KAPAT":"KAPI",ob()}var aT=()=>G("har").getContext("2d");function ob(){let i=aT(),e=220;i.save(),i.clearRect(0,0,e,e),i.beginPath(),i.arc(110,110,108,0,7),i.clip(),i.fillStyle="#1d262d",i.fillRect(0,0,e,e),i.translate(110,132),i.rotate(-k.a);let t=1.55;i.scale(t,t),i.translate(-k.x,-k.z),i.strokeStyle="#5d6a73",i.lineWidth=11,i.beginPath();for(let s of Xt)i.moveTo(s,Kt[0]),i.lineTo(s,Kt[3]);for(let s of Kt)i.moveTo(Xt[0],s),i.lineTo(Xt[3],s);i.stroke(),i.strokeStyle="#19d3e6",i.lineWidth=4.5,i.lineJoin="round",i.beginPath();let n=xt.tip?xt.yol:It;if(n){let s=n.at(k.s).i;for(let r=s;r<Math.min(n.pts.length,s+130);r++){let a=n.pts[r];r===s?i.moveTo(a[0],a[1]):i.lineTo(a[0],a[1])}i.stroke()}xt.tip?xt.harita(i):It.durak.forEach(s=>{i.fillStyle=s.n===Q.hdf?"#ffc21a":s.n<Q.hdf?"#53616b":"#fff",i.beginPath(),i.arc(s.x,s.z,s.n===Q.hdf?6:4,0,7),i.fill()}),i.restore(),i.fillStyle="#fff",i.beginPath(),i.moveTo(110,118),i.lineTo(120,144),i.lineTo(110,138),i.lineTo(100,144),i.closePath(),i.fill()}var He=Object.assign({k:"dir",h:1,ses:1,kam:"normal",uz:1,yk:1,rad:.55},Ke.g("ayar",{})),Rt={d:0,aci:0,tut:null,ks:0,eg:0,cal:0,egt:0,tik(i){let e=He.h;if(He.k==="egim"&&!this.ks){let t=(this.eg-this.cal)*180/gn;t=Math.sign(t)*Math.max(0,Math.abs(t)-1.5),this.aci=zi(this.aci,$t(t*4.6*e,-150,150),1-Math.exp(-i*11))}else this.ks?this.aci=$t(this.aci+this.ks*i*(this.aci*this.ks<0?620:300)*e,-150,150):this.tut===null&&(this.aci=zi(this.aci,0,1-Math.exp(-i*(He.k==="tus"?6:3+Math.abs(k.v)*.7))));this.d=$t(this.aci/130,-1,1),G("dir").style.transform=`rotate(${this.aci}deg)`}};function cb(i){if(i.beta===null||i.gamma===null||i.beta===void 0)return;let e=i.beta*gn/180,t=i.gamma*gn/180,n=Math.cos(e)*Math.sin(t),s=-Math.sin(e),r=((screen.orientation&&screen.orientation.angle)??window.orientation??0)*gn/180+(Fa?gn/2:0);Rt.eg=Math.asin($t(n*Math.cos(r)-s*Math.sin(r),-1,1)),Rt.egt=performance.now(),Rt.calB&&(Rt.cal=Rt.eg,Rt.calB=0)}async function ip(){let i=window.DeviceOrientationEvent;if(!i)return!1;try{if(i.requestPermission&&await i.requestPermission()!=="granted")return!1}catch{return!1}return removeEventListener("deviceorientation",cb),addEventListener("deviceorientation",cb),Rt.calB=1,Rt.egt=0,await new Promise(e=>setTimeout(e,900)),Rt.egt>0}function ks(){G("dirK").hidden=He.k==="tus",G("oklar").hidden=He.k!=="tus",G("hud").classList.toggle("tus",He.k==="tus"),document.querySelectorAll("#kum button").forEach(i=>i.setAttribute("aria-pressed",i.dataset.k===He.k)),G("kal").hidden=He.k!=="egim",G("has").value=He.h,G("sesB").setAttribute("aria-checked",!!He.ses),document.querySelectorAll("#kms button").forEach(i=>i.setAttribute("aria-pressed",i.dataset.k===He.kam)),G("kuz").value=He.uz,G("kyk").value=He.yk,G("kay").hidden=["on","sinema","ic"].includes(He.kam),G0(He.ses),Ke.s("ayar",He)}var Zu=[];function oT(i){Zu.length||qn.blok.forEach((e,t)=>{let s=e[0]+3.45,r=e[1]+3.45,a=e[2]-3.45,o=e[3]-3.45;Zu.push([s,r,a,o,2*(a-s+o-r)])})}function lb(i,e){let[t,n,s,r,a]=i,o=s-t,c=r-n;return e=(e%a+a)%a,e<o?[t+e,n,1,0]:(e-=o,e<c?[s,n+e,0,1]:(e-=c,e<o?[s-e,r,-1,0]:[t,r-(e-o),0,-1]))}function cT(i){oT();let e=yt==="menu"||yt==="son"||yt==="garaj"?0:1,t=Nn();for(let n=0;n<Ku.length;n++){let s=Ku[n],r=s.g.position.x-k.x,a=s.g.position.z-k.z,o=Math.hypot(r,a);if(!s.bl||o>78||o>30&&r*t.fx+a*t.fz<-30){if(s.bk>0){s.bk-=i;continue}s.bk=.3+Math.random()*.5;for(let h=0;h<14;h++){let f=Zu[Math.random()*Zu.length|0],p=Math.random()*f[4],x=lb(f,p),g=x[0]-k.x,b=x[1]-k.z,M=Math.hypot(g,b),v=g*t.fx+b*t.fz;if(!(M>74||s.bl&&(M<34||v<10)||!s.bl&&M<12||x[0]<-20||x[0]>320||x[1]<-20||x[1]>272)){s.bl=f,s.ys=p,s.yy=Math.random()<.5?1:-1,s.yv=1.05+Math.random()*.5,s.dr=0;break}}if(!s.bl)continue}s.g.visible=!0,s.dr>0?s.dr-=i:Math.random()<i*.02&&(s.dr=2+Math.random()*4);let c=s.dr>0?0:s.yv;s.ys+=c*s.yy*i;let l=lb(s.bl,s.ys);s.g.position.set(l[0],.16,l[1]);let d=Math.atan2(-l[2]*s.yy,-l[3]*s.yy)-s.g.rotation.y;for(;d>gn;)d-=2*gn;for(;d<-gn;)d+=2*gn;s.g.rotation.y+=d*Math.min(1,i*5),s.yuru=zi(s.yuru,c?1:0,Math.min(1,i*6)),s.faz+=i*(c?4.7*s.yv:1),o<60&&ku(s,{yuru:s.yuru*.9,bak:Math.sin(Wn*.4+n)*.5*(c?.35:1)})}}var Tb=i=>{Ke.s("para",Math.max(0,Ke.g("para",0)+i)),G("mpara").textContent=G("gpara").textContent=bi(Ke.g("para",0))},sp=()=>Ke.g("boya",{})[De.id]||De.bo||[0,0],wb={eski:"h_E1",havali:"h_A1",tir:"h_T1",zarif:"h_L1"},dp=()=>{let i=Ke.g("korna",{})[De.id]||De.kor||"klasik";return wb[i]||i};function nh(){let i=Dn||sp();Vt.boya(i[0],i[1])}var Dn=null,mc="a",lT="menu",gc={boya:250,korna:300},uc=null;function uT(){if(!uc){let i=-1;for(let[e,t]of[[1,0],[0,1]])for(let n=0;n<4;n++)for(let s=0;s<4;s++){if(n+e>3||s+t>3)continue;let r=e?100:84;for(let a=26;a<r-26;a+=4){let o=Xt[n]+e*a,c=Kt[s]+t*a,l=40;for(let u of qn.park)l=Math.min(l,Math.hypot(u[0]-o,u[1]-c));for(let u of It.durak)l=Math.min(l,Math.hypot(u.x-o,u.z-c));l>i&&(i=l,uc={x:o,z:c,a:e?gn/2:0})}}}k.x=uc.x,k.z=uc.z,k.a=uc.a,k.v=0,k.dir=0}function Ab(){uT(),Jn.forEach(i=>{i.g.visible=!1,i.hal=""}),xi.L.forEach(i=>i.g.visible=!1),yt="garaj",lT="menu",Ds("garaj"),kn.a=.6,kn.y=-1,Ze.ilk=!0,mc=De.ton?"a":"b",Dn=null,Ga("ogle"),Tr(),G("gpara").textContent=bi(Ke.g("para",0))}function Tr(){G("gad").textContent=De.ad,G("goz").textContent=De.oz;let i=Dn||sp(),e=mc==="a"?0:1,t=sp();G("gpr").innerHTML="";for(let[l,u]of[["a",De.ra],["b",De.rb]])if(u){let d=document.createElement("button");d.type="button",d.textContent=u,d.className=mc===l?"s":"",d.onclick=()=>{mc=l,Tr()},G("gpr").append(d)}let n=G("grk");n.innerHTML="",Aa.forEach(([l,u],d)=>{let h=document.createElement("button");h.type="button",h.className="rk"+(i[e]===d?" s":""),h.title=l,h.setAttribute("aria-label",l),u?h.style.background=u:h.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 3-6.200M4 4v4h4"/></svg>',h.onclick=()=>{Dn=[...i],Dn[e]=d,nh(),Tr(),Ft("tik")},n.append(h)});let s=Dn&&(Dn[0]!==t[0]||Dn[1]!==t[1]),r=Dn?[0,1].reduce((l,u)=>l+(Dn[u]!==t[u]&&Dn[u]?gc.boya:0),0):0;G("gal").disabled=!s,G("gal").textContent=s?r?`Boyat \xB7 ${r} \u20BA`:"Eski rengine d\xF6nd\xFCr":"Renk se\xE7",G("gal").dataset.u=r,G("gra").textContent=Aa[i[e]][0];let a=G("gko");a.innerHTML="";let o=Ke.g("kornaS",[]),c=dp();B0.forEach(([l,u])=>{let d=De.kor||"klasik",h=l===(wb[d]||d)||o.includes(l),f=document.createElement("button");f.type="button",f.className=(c===l?"s":"")+(h?"":" kl"),f.innerHTML=`<span>${u}</span>${h?"":`<small>${gc.korna} \u20BA</small>`}`;let p=0;f.onpointerdown=()=>{Bi(),ic(l),p=1},f.onpointerup=f.onpointerleave=()=>{p&&(p=0,gi())},f.onclick=()=>{Sr=l;let x=Ke.g("korna",{});h?(x[De.id]=l,Ke.s("korna",x),Tr()):(G("gka").hidden=!1,G("gka").textContent=`${u} kornay\u0131 al \xB7 ${gc.korna} \u20BA`)},a.append(f)}),(!Sr||c===Sr||o.includes(Sr))&&(G("gka").hidden=!0)}var Sr=null;G("gka").onclick=()=>{if(Ke.g("para",0)<gc.korna){Wt("Paran yetmiyor, birka\xE7 sefer yap","k");return}Tb(-gc.korna);let i=Ke.g("kornaS",[]);i.push(Sr),Ke.s("kornaS",i);let e=Ke.g("korna",{});e[De.id]=Sr,Ke.s("korna",e),Ft("para"),Wt("Korna tak\u0131ld\u0131, hay\u0131rl\u0131 olsun","y"),Tr()};G("gal").onclick=()=>{let i=+G("gal").dataset.u;if(Ke.g("para",0)<i){Wt("Paran yetmiyor, birka\xE7 sefer yap","k");return}Tb(-i);let e=Ke.g("boya",{});e[De.id]=Dn,Ke.s("boya",e),Dn=null,Ft(i?"kazan":"tik"),Tr(),i&&Wt("Boya tamam, p\u0131r\u0131l p\u0131r\u0131l oldu","y")};async function fp(i){let e=Gn.map((n,s)=>s).filter(n=>Ba(n)),t=e[(e.indexOf(Gn.indexOf(De))+i+e.length)%e.length];Dn=null,Sr=null,await Ha(t,Gn[t].tip==="oto"),mc=De.ton?"a":"b",Tr()}G("gon").onclick=()=>fp(-1);G("gso").onclick=()=>fp(1);G("gge").onclick=()=>{Dn=null,nh(),Rr()};G("garB").onclick=()=>{Bi(),Ab()};var rp=Ke.g("taksiArac",6),Vn={a:0,k:"ogle",yag:0,...Ke.g("gez",{})},ub=(i,e,t,n)=>{let s=document.createElement("button");return s.type="button",s.className="ark"+(t?" s":""),s.innerHTML=`<img src="img/${i.img}.webp" alt=""><div><b>${i.ad}</b><small>${i.oz}</small></div>`,s.onclick=n,s};function wr(i){if(yt="menu",Ds("modsec"),G("mst").hidden=i!=="taksi",G("msg").hidden=i!=="gez",G("msb").textContent=i==="taksi"?"Korsan taksi":"Serbest s\xFCr\xFC\u015F",i==="taksi"){{let s=G("mstA");s.innerHTML="",Gn.forEach((r,a)=>{r.tip==="oto"&&s.append(ub(r,a,rp===a,()=>{rp=a,Ke.s("taksiArac",a),Ft("tik"),wr("taksi")}))})}let t=Ke.g("taksi",[0,0,0]),n=G("mstl");n.innerHTML="",cc.forEach((s,r)=>{let a=r===0||t[r-1]>0,o=document.createElement("button");o.type="button",o.className="sef v"+r,o.disabled=!a,o.innerHTML=`<b>${s.ad}</b><span>${a?s.acik+`. Hedef ${s.hed[0]} \u20BA, s\xFCre ${s.sure/60|0} dakika${s.sure%60?" "+s.sure%60+" saniye":""}`:"\xD6nceki vardiyada y\u0131ld\u0131z al"}</span><i class="yl">${th(t[r]||0)}</i>`,o.onclick=()=>$u(r),n.append(o)});return}let e=G("msa");e.innerHTML="",Ba(Vn.a)||(Vn.a=0),Gn.forEach((t,n)=>{Ba(n)&&e.append(ub(t,n,Vn.a===n,()=>{Vn.a=n,Ft("tik"),wr("gez")}))}),document.querySelectorAll("#msz button").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.k===Vn.k),t.onclick=()=>{Vn.k=t.dataset.k,Ft("tik"),wr("gez")}}),G("msy").setAttribute("aria-checked",!!Vn.yag),Ke.s("gez",Vn)}G("msy").onclick=()=>{Vn.yag=Vn.yag?0:1,wr("gez")};G("msk").onclick=Rr;G("takB").onclick=()=>{Bi(),wr("taksi")};G("gezB").onclick=()=>{Bi(),wr("gez")};var Eb=i=>{G("hud").classList.remove("taksi","gez"),i&&G("hud").classList.add(i),G("hdurY").textContent=i?"":"Sonraki durak: ",G("mmy").textContent=i==="taksi"?"Polis \u015F\xFCphesi":"Memnuniyet",G("memb").style.width=i==="taksi"?"0%":"100%",Hu(0),Be.L.length&&(Be.i<0&&(He.rs===void 0?0:He.rs)>=0&&Vf(He.rs||0),Be.i>=0&&(window.__radyoAc=1,br(0)))};async function Rb(i,e,t,n){if(Bi(),G("modsec").classList.add("yk"),await Ha(e,1),G("modsec").classList.remove("yk"),Ga(t,n),eh(),Jn.forEach(s=>{s.g.visible=!1,s.hal="",s.yol=null}),i==="gez"||i==="taksi"){let s=It.at(It.durak[0].s+20);k.x=s.x,k.z=s.z,k.a=Math.atan2(s.dx,-s.dz)}xi.ac(k.x,k.z),Q={i:-1,ic:[],mem:100,kaz:0,t:0,kv:null,hdf:0,bek:[]},za=!1,yt="oyun",sc(1,zn.islak.value),Ds("hud"),Eb(i)}async function Cb(){await Rb("gez",Vn.a,Vn.k,Vn.yag),xt.gez(),Wt("\u015Eehir senin, keyfine bak","i")}async function $u(i){await Rb("taksi",rp,cc[i].isik,cc[i].yag||0),Q.tk=i,xt.taksi(i)}G("msba").onclick=Cb;function hT(){let i=xt.T,e=i.V.hed,t=i.ceza>=3?0:e.filter(r=>i.para>=r).length,n=Ke.g("taksi",[0,0,0]);n[i.i]=Math.max(n[i.i]||0,t),Ke.s("taksi",n),Ke.s("para",Ke.g("para",0)+i.para),gb(i.para),xt.temizle(),yt="son",Ds("son"),_r(0),G("sy2").hidden=!0,G("sb").textContent=i.ceza>=3?"Ara\xE7 ba\u011Fland\u0131":t?"Vardiya bitti, iyi i\u015F":"Hedefe yeti\u015Femedin",G("sy").innerHTML=th(t);let s=e.find(r=>i.para<r);G("st").innerHTML=`<li><span>Kazan\xE7</span><b>${bi(i.para)} \u20BA</b></li><li><span>M\xFC\u015Fteri</span><b>${i.tas}</b></li><li><span>Bah\u015Fi\u015F</span><b>${bi(i.bah)} \u20BA</b></li><li><span>${s?"Sonraki y\u0131ld\u0131z":"Polis cezas\u0131"}</span><b>${s?bi(s)+" \u20BA":i.ceza}</b></li>`,G("ss").hidden=!(i.i<2&&n[i.i]>0),G("ss").textContent="Sonraki vardiya",Ft(t?"kazan":"kayip"),Jn.forEach(r=>{r.g.visible=!1,r.hal=""})}function pp(){let i=["normal","ic","yakin","uzak","on","sinema"];He.kam=i[(i.indexOf(He.kam)+1)%6],Ze.ilk=!0,Ze.dy=Ze.dp=0,Ke.s("ayar",He),Wt(G1[He.kam],"i"),ks()}{let i=G("c"),e=null,t=0,n=0,s=a=>Fa?[a.clientY,-a.clientX]:[a.clientX,a.clientY];i.addEventListener("pointerdown",a=>{yt!=="oyun"&&yt!=="garaj"||e!==null||(e=a.pointerId,i.setPointerCapture(e),[t,n]=s(a),Ze.tt=1)}),i.addEventListener("pointermove",a=>{if(a.pointerId!==e)return;let[o,c]=s(a),l=o-t,u=c-n;t=o,n=c,yt==="garaj"?(kn.a-=l*.008,kn.p=$t(kn.p+u*.004,0,1)):(Ze.dy=$t(Ze.dy-l*.007*(He.kam==="on"||He.kam==="ic"?-1:1),-3,3),Ze.dp=$t(Ze.dp+u*.006,-1.2,1.4))});let r=a=>{a.pointerId===e&&(e=null,Ze.tt=0)};i.addEventListener("pointerup",r),i.addEventListener("pointercancel",r)}var mp=i=>{Bi(),He.rs=i,Ke.s("ayar",He),window.__radyoAc=i>=0?1:0,Vf(i),ih()};{let i=G("radb");for(let e=0;e<5;e++){let t=document.createElement("button");t.type="button",t.style.left=24.1+e*10.72+"%",t.setAttribute("aria-label","\u0130stasyon "+(e+1)),t.onclick=()=>mp(Be.i===e?-1:e),i.append(t)}}function ih(){let i=Be.L[Be.i];G("radi").textContent=i?i.f+"  "+i.ad.toLocaleUpperCase("tr"):"RADYO KAPALI",G("rada").textContent=i?Be.ad===i.ad?"Yay\u0131nda":Be.ad:"Bir istasyon tu\u015Funa bas",G("radv").value=He.rad,[...G("radb").children].forEach((e,t)=>e.className=Be.i===t?"s":""),G("radk1").style.transform=`rotate(${He.rad*270-135}deg)`}Be.cb=ih;G("rady").onclick=()=>{G("radp").hidden=!G("radp").hidden,ih()};G("radv").oninput=i=>{He.rad=+i.target.value,Wf(He.rad),Ke.s("ayar",He),ih()};G("radk1").onclick=()=>mp(Be.i<0?He.rs1||0:(He.rs1=Be.i,-1));G("radk2").onclick=()=>{Be.i<0?mp(0):W0()};Wf(He.rad);setInterval(()=>{yt==="oyun"&&Q&&!k.kapi&&!Er.acik&&He.kam!=="ic"&&k.v>3&&!Ke.g("icip",0)&&(Ke.s("icip",1),Wt("Foto\u011Fraf makinesi tu\u015Fuyla ara\xE7 i\xE7ine ge\xE7ebilirsin"))},9e3);var ap=null;function Pb(){ap=G("mola").hidden?null:"mola",ap&&(G("mola").hidden=!0),G("ayar").hidden=!1,G("ayn").textContent="",ks()}document.querySelectorAll("#kum button").forEach(i=>i.onclick=async()=>{let e=i.dataset.k;if(G("ayn").textContent="",e==="egim"){if(G("ayn").textContent="Telefonun e\u011Fimi okunuyor, telefonu s\xFCr\xFC\u015F konumunda tut",!await ip()){G("ayn").textContent="Telefonun e\u011Fimi okunamad\u0131. Oyunu kapat\u0131p a\xE7t\u0131ktan sonra hareket iznine izin ver ya da direksiyon veya tu\u015F se\xE7.";return}G("ayn").textContent="Haz\u0131r. Telefonu direksiyon gibi sa\u011Fa sola e\u011F."}He.k=e,Rt.aci=0,ks()});G("kal").onclick=()=>{Rt.calB=1,G("ayn").textContent="\u015Eu anki duru\u015F d\xFCz say\u0131lacak"};G("has").oninput=i=>{He.h=+i.target.value,Ke.s("ayar",He)};G("sesB").onclick=()=>{He.ses=He.ses?0:1,ks()};G("ayk").onclick=()=>{G("ayar").hidden=!0,ap&&(G("mola").hidden=!1)};G("ayM").onclick=G("ayD").onclick=Pb;{let i=G("dir"),e=r=>{let a=G("dirK").getBoundingClientRect();return Math.atan2(r.clientY-a.top-a.height/2,r.clientX-a.left-a.width/2)*180/gn},t=0,n=G("dirK");n.addEventListener("pointerdown",r=>{r.preventDefault(),Rt.tut=r.pointerId,n.setPointerCapture(r.pointerId),t=e(r)}),n.addEventListener("pointermove",r=>{if(r.pointerId!==Rt.tut)return;let a=e(r),o=a-t;o>180&&(o-=360),o<-180&&(o+=360),t=a,Rt.aci=$t(Rt.aci+o,-150,150)});let s=r=>{r.pointerId===Rt.tut&&(Rt.tut=null)};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)}var Cr=(i,e,t)=>{let n=G(i);n.addEventListener("pointerdown",r=>{r.preventDefault(),n.setPointerCapture(r.pointerId),n.classList.add("b"),e()});let s=()=>{n.classList.remove("b"),t&&t()};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s)};Cr("sol",()=>Rt.ks=-1,()=>{Rt.ks<0&&(Rt.ks=0)});Cr("sag",()=>Rt.ks=1,()=>{Rt.ks>0&&(Rt.ks=0)});Cr("gaz",()=>k.gaz=1,()=>k.gaz=0);Cr("fren",()=>k.fren=1,()=>k.fren=0);Cr("kapiB",up);G("kamB").onclick=pp;document.querySelectorAll("#kms button").forEach(i=>i.onclick=()=>{He.kam=i.dataset.k,Ze.ilk=!0,ks()});G("kuz").oninput=i=>{He.uz=+i.target.value,Ke.s("ayar",He)};G("kyk").oninput=i=>{He.yk=+i.target.value,Ke.s("ayar",He)};Cr("korna",()=>ic(dp()),gi);Cr("vites",()=>{if(Math.abs(k.v)>.6){Wt("Vites i\xE7in dur","k");return}k.geri=!k.geri,G("vites").textContent=k.geri?"R":"D",G("vites").classList.toggle("r",k.geri)});addEventListener("keydown",i=>{if(i.repeat)return;let e=i.key.toLowerCase();(e==="arrowup"||e==="w")&&(k.gaz=1),(e==="arrowdown"||e==="s")&&(k.fren=1),(e==="arrowleft"||e==="a")&&(Rt.ks=-1),(e==="arrowright"||e==="d")&&(Rt.ks=1),(e===" "||e==="e")&&up(),e==="h"&&ic(dp()),e==="c"&&pp(),e==="r"&&G("vites").dispatchEvent(new PointerEvent("pointerdown",{pointerId:1}))});addEventListener("keyup",i=>{let e=i.key.toLowerCase();e==="h"&&gi(),(e==="arrowup"||e==="w")&&(k.gaz=0),(e==="arrowdown"||e==="s")&&(k.fren=0),["arrowleft","a","arrowright","d"].includes(e)&&(Rt.ks=0)});addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("gesturestart",i=>i.preventDefault());G("oyna").onclick=()=>{Bi(),bc()};G("geri").onclick=Rr;{let i=0,e=t=>async()=>{if(i)return;i=1;let n=Q;try{await j1()}finally{i=0}Q=n,t()};G("st2").onclick=e(Rr),G("ss").onclick=e(()=>Q.tk!==void 0?$u(Q.tk+1):Ju(Q.i+1)),G("stk").onclick=e(()=>Q.tk!==void 0?$u(Q.tk):Ju(Q.i))}G("s2x").onclick=Y1;G("ayGz").onclick=()=>window.open(hb+"privacy.html","_blank");G("ayDs").onclick=()=>window.open(hb,"_blank");G("ayKy").onclick=()=>{G("kyn").hidden=!1};G("kynK").onclick=()=>{G("kyn").hidden=!0};G("ayRt").onclick=()=>_i&&_i.gizlilik();{let i=0;G("aySf").onclick=()=>{if(!i){i=1,G("aySf").textContent="Emin misin? Tekrar bas",setTimeout(()=>{i=0,G("aySf").textContent="\u0130lerlemeyi s\u0131f\u0131rla"},3500);return}Object.keys(localStorage).filter(e=>e.startsWith("du_")).forEach(e=>localStorage.removeItem(e)),location.reload()}}G("dur").onclick=()=>{yt==="oyun"&&(yt="dur",gi(),G("mola").hidden=!1,_r(0),br(1),window.__radyoAc=0)};G("dev").onclick=()=>{yt="oyun",Be.i>=0&&(br(0),window.__radyoAc=1),G("mola").hidden=!0};G("cik").onclick=()=>{G("mola").hidden=!0,Er.kapat(),Rr()};G("hedi").onclick=J1;G("hedk").onclick=()=>G("hed").hidden=!0;ks();He.k==="egim"&&(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission?G("oyna").addEventListener("click",()=>ip().then(i=>{i||(He.k="dir",ks())}),{once:!0}):ip().then(i=>{i||(He.k="dir",ks())}));($f.has("test")||window.__OTO)&&(window.__O={mk:()=>xt,isikAyar:Ga,env:()=>Xu,garajAc:Ab,modAc:wr,taksiBasla:$u,gezBasla:Cb,SB:Vn,GR:kn,kamDegis:pp,yaya:Ku,insan:Jn,bus_:()=>Vt,HV:zn,RENK:Aa,garajGez:fp,sagBosluk:pc,bus:()=>Vt,ARAC:Gn,aracSec:Ha,bolumAc:bc,ayarAc:Pb,AY:He,LS:Ke,hediyeAc:cp,cizgi:tp,G:k,IN:Rt,get D(){return Q},get hat(){return It},adim:Mb,ciz:Sb,basla:Ju,kapiBas:up,para:()=>Er,ren:()=>Hn,mod:()=>yt,S:()=>qn,tr:()=>xi,kam:()=>Ht,KAM:Ze,bitir:hp,SAG:Nn,menuAc:Rr,sc:()=>Yt});try{let i=window.Capacitor&&Capacitor.Plugins.StatusBar;i&&i.hide().catch(()=>{})}catch{}V1().catch(i=>{console.error(i),G("yt").textContent="A\xE7\u0131lamad\u0131: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
