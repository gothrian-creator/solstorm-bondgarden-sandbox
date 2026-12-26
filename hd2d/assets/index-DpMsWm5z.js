var Zu=Object.defineProperty;var $u=(i,t,e)=>t in i?Zu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Me=(i,t,e)=>$u(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pc="175",Ku=0,Zc=1,Ju=2,Md=1,yd=2,xi=3,Wi=0,An=1,En=2,Gi=0,Ks=1,$o=2,$c=3,Kc=4,ju=5,as=100,Qu=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,vl=204,xl=205,lf=206,cf=207,hf=208,df=209,uf=210,ff=211,pf=212,mf=213,gf=214,Ml=0,yl=1,Sl=2,er=3,El=4,bl=5,wl=6,Tl=7,Sd=0,_f=1,vf=2,Vi=0,xf=1,Mf=2,yf=3,Ed=4,Sf=5,Ef=6,bf=7,bd=300,nr=301,ir=302,Al=303,Rl=304,oa=306,gs=1e3,$n=1001,Cl=1002,jn=1003,wf=1004,no=1005,fn=1006,xa=1007,ds=1008,Ri=1009,wd=1010,Td=1011,Nr=1012,mc=1013,_s=1014,Ei=1015,Xr=1016,gc=1017,_c=1018,Fr=1020,Ad=35902,Rd=1021,Cd=1022,Kn=1023,Pd=1024,Ld=1025,Or=1026,Br=1027,Dd=1028,vc=1029,Id=1030,xc=1031,Mc=1033,ko=33776,Ho=33777,Go=33778,Vo=33779,Pl=35840,Ll=35841,Dl=35842,Il=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37808,Bl=37809,zl=37810,kl=37811,Hl=37812,Gl=37813,Vl=37814,Wl=37815,Xl=37816,Yl=37817,ql=37818,Zl=37819,$l=37820,Kl=37821,Wo=36492,Jl=36494,jl=36495,Ud=36283,Ql=36284,tc=36285,ec=36286,Tf=3200,Af=3201,Nd=0,Rf=1,Hi="",Oe="srgb",sr="srgb-linear",Ko="linear",De="srgb",ws=7680,Jc=519,Cf=512,Pf=513,Lf=514,Fd=515,Df=516,If=517,Uf=518,Nf=519,nc=35044,jc="300 es",bi=2e3,Jo=2001;class cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qc=1234567;const Js=Math.PI/180,zr=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function yc(i,t){return(i%t+t)%t}function Ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function Bf(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function zf(i,t=1){return t-Math.abs(yc(i,t*2)-t)}function kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Wf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&(Qc=i);let t=Qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yf(i){return i*Js}function qf(i){return i*zr}function Zf(i){return(i&i-1)===0&&i!==0}function $f(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bi={DEG2RAD:Js,RAD2DEG:zr,generateUUID:ni,clamp:fe,euclideanModulo:yc,mapLinear:Ff,inverseLerp:Of,lerp:Lr,damp:Bf,pingpong:zf,smoothstep:kf,smootherstep:Hf,randInt:Gf,randFloat:Vf,randFloatSpread:Wf,seededRandom:Xf,degToRad:Yf,radToDeg:qf,isPowerOfTwo:Zf,ceilPowerOfTwo:$f,floorPowerOfTwo:Kf,setQuaternionFromProperEuler:Jf,normalize:Le,denormalize:qn};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,s,r,o,a,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],m=n[5],_=n[8],v=s[0],g=s[3],p=s[6],A=s[1],w=s[4],x=s[7],U=s[2],P=s[5],D=s[8];return r[0]=o*v+a*A+l*U,r[3]=o*g+a*w+l*P,r[6]=o*p+a*x+l*D,r[1]=c*v+u*A+h*U,r[4]=c*g+u*w+h*P,r[7]=c*p+u*x+h*D,r[2]=d*v+m*A+_*U,r[5]=d*g+m*w+_*P,r[8]=d*p+m*x+_*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,_=e*h+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new he;function Od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){const i=kr("canvas");return i.style.display="block",i}const th={};function Xo(i){i in th||(th[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function tp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ep(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const eh=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Ko:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:Ko,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:De,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const Te=np();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ts;class ip{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=kr("canvas")),Ts.width=t.width,Ts.height=t.height;const s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sp=0;class Sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ya(s[o].image)):r.push(ya(s[o]))}else r=ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rp=0;class mn extends cr{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,n=$n,s=$n,r=fn,o=ds,a=Kn,l=Ri,c=mn.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ni(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=bd;mn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,x=(m+1)/2,U=(p+1)/2,P=(u+d)/4,D=(h+v)/4,N=(_+g)/4;return w>x&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=P/n,r=D/n):x>U?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=P/s,r=N/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=D/r,s=N/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-_)*(g-_)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(h-v)/A,this.z=(d-u)/A,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class op extends cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vs extends op{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bd extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ap extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(h!==v||l!==d||c!==m||u!==_){let g=1-a;const p=l*d+c*m+u*_+h*v,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const U=Math.sqrt(w),P=Math.atan2(U,p*A);g=Math.sin(g*P)/U,a=Math.sin(a*P)/U}const x=a*A;if(l=l*g+d*x,c=c*g+m*x,u=u*g+_*x,h=h*g+v*x,g===1-a){const U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*m-c*d,t[e+1]=l*_+u*d+c*h-a*m,t[e+2]=c*_+u*m+a*d-l*h,t[e+3]=u*_-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h-d*m*_;break;case"YXZ":this._x=d*u*h+c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h+d*m*_;break;case"ZXY":this._x=d*u*h-c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h-d*m*_;break;case"ZYX":this._x=d*u*h-c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h+d*m*_;break;case"YZX":this._x=d*u*h+c*m*_,this._y=c*m*h+d*u*_,this._z=c*u*_-d*m*h,this._w=c*u*h-d*m*_;break;case"XZY":this._x=d*u*h-c*m*_,this._y=c*m*h-d*u*_,this._z=c*u*_+d*m*h,this._w=c*u*h+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new L,ih=new Yr;class qr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),so.subVectors(this.max,_r),As.subVectors(t.a,_r),Rs.subVectors(t.b,_r),Cs.subVectors(t.c,_r),Li.subVectors(Rs,As),Di.subVectors(Cs,Rs),ji.subVectors(As,Cs);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ji.z,ji.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return!Ea(e,As,Rs,Cs,so)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,As,Rs,Cs,so))?!1:(ro.crossVectors(Li,Di),e=[ro.x,ro.y,ro.z],Ea(e,As,Rs,Cs,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new L,new L,new L,new L,new L,new L,new L,new L],zn=new L,io=new qr,As=new L,Rs=new L,Cs=new L,Li=new L,Di=new L,ji=new L,_r=new L,so=new L,ro=new L,Qi=new L;function Ea(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const lp=new qr,vr=new L,ba=new L;class Zr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(ba)),this.expandByPoint(vr.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new L,wa=new L,oo=new L,Ii=new L,Ta=new L,ao=new L,Aa=new L;class aa{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(oo),a=Ii.dot(this.direction),l=-Ii.dot(oo),c=Ii.lengthSq(),u=Math.abs(1-o*o);let h,d,m,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const v=1/u;h*=v,d*=v,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wa).addScaledVector(oo,d),m}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Ta.subVectors(e,t),ao.subVectors(n,t),Aa.crossVectors(Ta,ao);let o=this.direction.dot(Aa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const l=a*this.direction.dot(ao.crossVectors(Ii,ao));if(l<0)return null;const c=a*this.direction.dot(Ta.cross(Ii));if(c<0||l+c>o)return null;const u=-a*Ii.dot(Aa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,n,s,r,o,a,l,c,u,h,d,m,_,v,g){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,m,_,v,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,m,_,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,m=o*h,_=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+_*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,m=l*h,_=c*u,v=c*h;e[0]=d+v*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-_,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,m=l*h,_=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,m=o*h,_=a*u,v=a*h;e[0]=l*u,e[4]=_*c-m,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=_*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+_,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=m*h-_,e[2]=_*h-m,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,hp)}lookAt(t,e,n){const s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ui.crossVectors(n,Ln),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ui.crossVectors(n,Ln)),Ui.normalize(),lo.crossVectors(Ln,Ui),s[0]=Ui.x,s[4]=lo.x,s[8]=Ln.x,s[1]=Ui.y,s[5]=lo.y,s[9]=Ln.y,s[2]=Ui.z,s[6]=lo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],m=n[13],_=n[2],v=n[6],g=n[10],p=n[14],A=n[3],w=n[7],x=n[11],U=n[15],P=s[0],D=s[4],N=s[8],T=s[12],y=s[1],F=s[5],K=s[9],q=s[13],rt=s[2],ot=s[6],it=s[10],ht=s[14],j=s[3],At=s[7],Bt=s[11],qt=s[15];return r[0]=o*P+a*y+l*rt+c*j,r[4]=o*D+a*F+l*ot+c*At,r[8]=o*N+a*K+l*it+c*Bt,r[12]=o*T+a*q+l*ht+c*qt,r[1]=u*P+h*y+d*rt+m*j,r[5]=u*D+h*F+d*ot+m*At,r[9]=u*N+h*K+d*it+m*Bt,r[13]=u*T+h*q+d*ht+m*qt,r[2]=_*P+v*y+g*rt+p*j,r[6]=_*D+v*F+g*ot+p*At,r[10]=_*N+v*K+g*it+p*Bt,r[14]=_*T+v*q+g*ht+p*qt,r[3]=A*P+w*y+x*rt+U*j,r[7]=A*D+w*F+x*ot+U*At,r[11]=A*N+w*K+x*it+U*Bt,r[15]=A*T+w*q+x*ht+U*qt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],_=t[3],v=t[7],g=t[11],p=t[15];return _*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*m-n*l*m)+v*(+e*l*m-e*c*d+r*o*d-s*o*m+s*c*u-r*l*u)+g*(+e*c*h-e*a*m-r*o*h+n*o*m+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],_=t[12],v=t[13],g=t[14],p=t[15],A=h*g*c-v*d*c+v*l*m-a*g*m-h*l*p+a*d*p,w=_*d*c-u*g*c-_*l*m+o*g*m+u*l*p-o*d*p,x=u*v*c-_*h*c+_*a*m-o*v*m-u*a*p+o*h*p,U=_*h*l-u*v*l-_*a*d+o*v*d+u*a*g-o*h*g,P=e*A+n*w+s*x+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return t[0]=A*D,t[1]=(v*d*r-h*g*r-v*s*m+n*g*m+h*s*p-n*d*p)*D,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*D,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*m-n*l*m)*D,t[4]=w*D,t[5]=(u*g*r-_*d*r+_*s*m-e*g*m-u*s*p+e*d*p)*D,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*p-e*l*p)*D,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*m+e*l*m)*D,t[8]=x*D,t[9]=(_*h*r-u*v*r-_*n*m+e*v*m+u*n*p-e*h*p)*D,t[10]=(o*v*r-_*a*r+_*n*c-e*v*c-o*n*p+e*a*p)*D,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*m-e*a*m)*D,t[12]=U*D,t[13]=(u*v*s-_*h*s+_*n*d-e*v*d-u*n*g+e*h*g)*D,t[14]=(_*a*s-o*v*s-_*n*l+e*v*l+o*n*g-e*a*g)*D,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,_=r*h,v=o*u,g=o*h,p=a*h,A=l*c,w=l*u,x=l*h,U=n.x,P=n.y,D=n.z;return s[0]=(1-(v+p))*U,s[1]=(m+x)*U,s[2]=(_-w)*U,s[3]=0,s[4]=(m-x)*P,s[5]=(1-(d+p))*P,s[6]=(g+A)*P,s[7]=0,s[8]=(_+w)*D,s[9]=(g-A)*D,s[10]=(1-(d+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ps.set(s[0],s[1],s[2]).length();const o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);const c=1/r,u=1/o,h=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bi){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let m,_;if(a===bi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Jo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,m=(n+s)*u;let _,v;if(a===bi)_=(o+r)*h,v=-2*h;else if(a===Jo)_=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ps=new L,kn=new Ne,cp=new L(0,0,0),hp=new L(1,1,1),Ui=new L,lo=new L,Ln=new L,sh=new Ne,rh=new Yr;class ii{constructor(t=0,e=0,n=0,s=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dp=0;const oh=new L,Ls=new Yr,mi=new Ne,co=new L,xr=new L,up=new L,fp=new Yr,ah=new L(1,0,0),lh=new L(0,1,0),ch=new L(0,0,1),hh={type:"added"},pp={type:"removed"},Ds={type:"childadded",child:null},Ra={type:"childremoved",child:null};class $e extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new L,e=new ii,n=new Yr,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new he}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(xr,co,this.up):mi.lookAt(co,xr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(mi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pp),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new L,gi=new L,Ca=new L,_i=new L,Is=new L,Us=new L,dh=new L,Pa=new L,La=new L,Da=new L,Ia=new Ue,Ua=new Ue,Na=new Ue;class Un{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),gi.subVectors(n,e),Ca.subVectors(t,e);const o=Hn.dot(Hn),a=Hn.dot(gi),l=Hn.dot(Ca),c=gi.dot(gi),u=gi.dot(Ca),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,m=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Ia.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(Ua,r.y),o.addScaledVector(Na,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),gi.subVectors(t,e),Hn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Is.subVectors(s,n),Us.subVectors(r,n),Pa.subVectors(t,n);const l=Is.dot(Pa),c=Us.dot(Pa);if(l<=0&&c<=0)return e.copy(n);La.subVectors(t,s);const u=Is.dot(La),h=Us.dot(La);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Is,o);Da.subVectors(t,r);const m=Is.dot(Da),_=Us.dot(Da);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Us,a);const g=u*_-m*h;if(g<=0&&h-u>=0&&m-_>=0)return dh.subVectors(r,s),a=(h-u)/(h-u+(m-_)),e.copy(s).addScaledVector(dh,a);const p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=yc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fa(o,r,t+1/3),this.g=Fa(o,r,t),this.b=Fa(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Te.fromWorkingColorSpace(dn.copy(this),t),Math.round(fe(dn.r*255,0,255))*65536+Math.round(fe(dn.g*255,0,255))*256+Math.round(fe(dn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(dn.copy(this),e);const n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Oe){Te.fromWorkingColorSpace(dn.copy(this),t);const e=dn.r,n=dn.g,s=dn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(ho);const n=Lr(Ni.h,ho.h,e),s=Lr(Ni.s,ho.s,e),r=Lr(Ni.l,ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Yt;Yt.NAMES=zd;let mp=0;class Yi extends cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Ks,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=xl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ie extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new L,uo=new Ft;let gp=0;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==nc&&(t.usage=this.usage),t}}class kd extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hd extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Fe extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _p=0;const Fn=new Ne,Oa=new $e,Ns=new L,Dn=new qr,Mr=new qr,tn=new L;class Ke extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?Hd:kd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Dn.min,Mr.min),Dn.expandByPoint(tn),tn.addVectors(Dn.max,Mr.max),Dn.expandByPoint(tn)):(Dn.expandByPoint(Mr.min),Dn.expandByPoint(Mr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),tn.add(Ns)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new L,l[N]=new L;const c=new L,u=new L,h=new L,d=new Ft,m=new Ft,_=new Ft,v=new L,g=new L;function p(N,T,y){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,N),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,y),u.sub(c),h.sub(c),m.sub(d),_.sub(d);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(F),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),a[N].add(v),a[T].add(v),a[y].add(v),l[N].add(g),l[T].add(g),l[y].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let N=0,T=A.length;N<T;++N){const y=A[N],F=y.start,K=y.count;for(let q=F,rt=F+K;q<rt;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const w=new L,x=new L,U=new L,P=new L;function D(N){U.fromBufferAttribute(s,N),P.copy(U);const T=a[N];w.copy(T),w.sub(U.multiplyScalar(U.dot(T))).normalize(),x.crossVectors(P,T);const F=x.dot(l[N])<0?-1:1;o.setXYZW(N,w.x,w.y,w.z,F)}for(let N=0,T=A.length;N<T;++N){const y=A[N],F=y.start,K=y.count;for(let q=F,rt=F+K;q<rt;q+=3)D(t.getX(q+0)),D(t.getX(q+1)),D(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,m=t.count;d<m;d+=3){const _=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let p=0;p<u;p++)d[_++]=c[m++]}return new Rn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uh=new Ne,ts=new aa,fo=new Zr,fh=new L,po=new L,mo=new L,go=new L,Ba=new L,_o=new L,ph=new L,vo=new L;class Nt extends $e{constructor(t=new Ke,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Ba.fromBufferAttribute(h,t),o?_o.addScaledVector(Ba,u):_o.addScaledVector(Ba.sub(e),u))}e.add(_o)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(fo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(fo,fh)===null||ts.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),ts.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const g=d[_],p=o[g.materialIndex],A=Math.max(g.start,m.start),w=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=A,U=w;x<U;x+=3){const P=a.getX(x),D=a.getX(x+1),N=a.getX(x+2);s=xo(this,p,t,n,c,u,h,P,D,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){const A=a.getX(g),w=a.getX(g+1),x=a.getX(g+2);s=xo(this,o,t,n,c,u,h,A,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=d.length;_<v;_++){const g=d[_],p=o[g.materialIndex],A=Math.max(g.start,m.start),w=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=A,U=w;x<U;x+=3){const P=x,D=x+1,N=x+2;s=xo(this,p,t,n,c,u,h,P,D,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){const A=g,w=g+1,x=g+2;s=xo(this,o,t,n,c,u,h,A,w,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function vp(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);const u=vp(i,t,e,n,po,mo,go,ph);if(u){const h=new L;Un.getBarycoord(ph,po,mo,go,h),s&&(u.uv=Un.getInterpolatedAttribute(s,a,l,c,h,new Ft)),r&&(u.uv1=Un.getInterpolatedAttribute(r,a,l,c,h,new Ft)),o&&(u.normal=Un.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};Un.getNormal(po,mo,go,d.normal),u.face=d,u.barycoord=h}return u}class Ms extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(h,2));function _(v,g,p,A,w,x,U,P,D,N,T){const y=x/D,F=U/N,K=x/2,q=U/2,rt=P/2,ot=D+1,it=N+1;let ht=0,j=0;const At=new L;for(let Bt=0;Bt<it;Bt++){const qt=Bt*F-q;for(let xt=0;xt<ot;xt++){const $t=xt*y-K;At[v]=$t*A,At[g]=qt*w,At[p]=rt,c.push(At.x,At.y,At.z),At[v]=0,At[g]=0,At[p]=P>0?1:-1,u.push(At.x,At.y,At.z),h.push(xt/D),h.push(1-Bt/N),ht+=1}}for(let Bt=0;Bt<N;Bt++)for(let qt=0;qt<D;qt++){const xt=d+qt+ot*Bt,$t=d+qt+ot*(Bt+1),G=d+(qt+1)+ot*(Bt+1),vt=d+(qt+1)+ot*Bt;l.push(xt,$t,vt),l.push($t,G,vt),j+=6}a.addGroup(m,j,T),m+=j,d+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function xp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const Mp={clone:rr,merge:Mn};var yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vd extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new L,mh=new Ft,gh=new Ft;class In extends Vd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fs=-90,Os=1;class Ep extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Fs,Os,t,e);s.layers=this.layers,this.add(s);const r=new In(Fs,Os,t,e);r.layers=this.layers,this.add(r);const o=new In(Fs,Os,t,e);o.layers=this.layers,this.add(o);const a=new In(Fs,Os,t,e);a.layers=this.layers,this.add(a);const l=new In(Fs,Os,t,e);l.layers=this.layers,this.add(l);const c=new In(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wd extends mn{constructor(t=[],e=nr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bp extends vs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Gi});r.uniforms.tEquirect.value=e;const o=new Nt(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=fn),new Ep(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class oe extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wp={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new bc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tp extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ap{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new L;class jo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wc extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const yr=new L,zs=new L,ks=new L,Hs=new Ft,Sr=new Ft,Xd=new Ne,Mo=new L,Er=new L,yo=new L,_h=new Ft,ka=new Ft,vh=new Ft;class Yd extends $e{constructor(t=new wc){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ap(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new jo(n,3,0,!1)),Bs.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Xd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-ks.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;So(Mo.set(-.5,-.5,0),ks,o,zs,s,r),So(Er.set(.5,-.5,0),ks,o,zs,s,r),So(yo.set(.5,.5,0),ks,o,zs,s,r),_h.set(0,0),ka.set(1,0),vh.set(1,1);let a=t.ray.intersectTriangle(Mo,Er,yo,!1,yr);if(a===null&&(So(Er.set(-.5,.5,0),ks,o,zs,s,r),ka.set(0,1),a=t.ray.intersectTriangle(Mo,yo,Er,!1,yr),a===null))return;const l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:Un.getInterpolation(yr,Mo,Er,yo,_h,ka,vh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function So(i,t,e,n,s,r){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Hs.x-s*Hs.y,Sr.y=s*Hs.x+r*Hs.y):Sr.copy(Hs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Xd)}const Ha=new L,Rp=new L,Cp=new he;class rs{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ha.subVectors(n,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Zr,Eo=new L;class Tc{constructor(t=new rs,e=new rs,n=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],m=s[8],_=s[9],v=s[10],g=s[11],p=s[12],A=s[13],w=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,g-m,x-p).normalize(),n[1].setComponents(l+r,d+c,g+m,x+p).normalize(),n[2].setComponents(l+o,d+u,g+_,x+A).normalize(),n[3].setComponents(l-o,d-u,g-_,x-A).normalize(),n[4].setComponents(l-a,d-h,g-v,x-w).normalize(),e===bi)n[5].setComponents(l+a,d+h,g+v,x+w).normalize();else if(e===Jo)n[5].setComponents(a,h,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ac extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qo=new L,ta=new L,xh=new Ne,br=new aa,bo=new Zr,Ga=new L,Mh=new L;class qd extends $e{constructor(t=new Ke,e=new Ac){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qo.fromBufferAttribute(e,s-1),ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(ta);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;xh.copy(s).invert(),br.copy(t.ray).applyMatrix4(xh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=m,g=_-1;v<g;v+=c){const p=u.getX(v),A=u.getX(v+1),w=wo(this,t,br,l,p,A,v);w&&e.push(w)}if(this.isLineLoop){const v=u.getX(_-1),g=u.getX(m),p=wo(this,t,br,l,v,g,_-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=m,g=_-1;v<g;v+=c){const p=wo(this,t,br,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=wo(this,t,br,l,_-1,m,_-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Qo.fromBufferAttribute(a,s),ta.fromBufferAttribute(a,r),e.distanceSqToSegment(Qo,ta,Ga,Mh)>n)return;Ga.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ga);if(!(c<t.near||c>t.far))return{distance:c,point:Mh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const yh=new L,Sh=new L;class Pp extends qd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yh.fromBufferAttribute(e,s),Sh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yh.distanceTo(Sh);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lp extends qd{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ea extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eh=new Ne,ic=new aa,To=new Zr,Ao=new L;class sc extends $e{constructor(t=new Ke,e=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Eh.copy(s).invert(),ic.copy(t.ray).applyMatrix4(Eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=d,v=m;_<v;_++){const g=c.getX(_);Ao.fromBufferAttribute(h,g),bh(Ao,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,v=m;_<v;_++)Ao.fromBufferAttribute(h,_),bh(Ao,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bh(i,t,e,n,s,r,o){const a=ic.distanceSqToPoint(i);if(a<e){const l=new L;ic.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Xs extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zd extends mn{constructor(t,e,n=_s,s,r,o,a=jn,l=jn,c,u=Or){if(u!==Or&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new Ne;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(fe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(fe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Rc extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*h+this.aX,c=d*h+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dp extends Rc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ro=new L,Va=new Cc,Wa=new Cc,Xa=new Cc;class Ip extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),c=Ro);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),Va.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,v,g),Wa.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,v,g),Xa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,v,g)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Wa.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Xa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Va.calc(l),Wa.calc(l),Xa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Up(i,t){const e=1-i;return e*e*t}function Np(i,t){return 2*(1-i)*i*t}function Fp(i,t){return i*i*t}function Dr(i,t,e,n){return Up(i,t)+Np(i,e)+Fp(i,n)}function Op(i,t){const e=1-i;return e*e*e*t}function Bp(i,t){const e=1-i;return 3*e*e*i*t}function zp(i,t){return 3*(1-i)*i*i*t}function kp(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return Op(i,t)+Bp(i,e)+zp(i,n)+kp(i,s)}class $d extends si{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hp extends si{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kd extends si{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gp extends si{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends si{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends si{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jd extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(wh(a,l.x,c.x,u.x,h.x),wh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Th=Object.freeze({__proto__:null,ArcCurve:Dp,CatmullRomCurve3:Ip,CubicBezierCurve:$d,CubicBezierCurve3:Hp,EllipseCurve:Rc,LineCurve:Kd,LineCurve3:Gp,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:Vp,SplineCurve:jd});class Wp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Th[s.type]().fromJSON(s))}return this}}class Ah extends Wp{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Kd(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Jd(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new $d(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Rc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class la extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],m=[];let _=0;const v=[],g=n/2;let p=0;A(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(m,2));function A(){const x=new L,U=new L;let P=0;const D=(e-t)/n;for(let N=0;N<=r;N++){const T=[],y=N/r,F=y*(e-t)+t;for(let K=0;K<=s;K++){const q=K/s,rt=q*l+a,ot=Math.sin(rt),it=Math.cos(rt);U.x=F*ot,U.y=-y*n+g,U.z=F*it,h.push(U.x,U.y,U.z),x.set(ot,D,it).normalize(),d.push(x.x,x.y,x.z),m.push(q,1-y),T.push(_++)}v.push(T)}for(let N=0;N<s;N++)for(let T=0;T<r;T++){const y=v[T][N],F=v[T+1][N],K=v[T+1][N+1],q=v[T][N+1];(t>0||T!==0)&&(u.push(y,F,q),P+=3),(e>0||T!==r-1)&&(u.push(F,K,q),P+=3)}c.addGroup(p,P,0),p+=P}function w(x){const U=_,P=new Ft,D=new L;let N=0;const T=x===!0?t:e,y=x===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,g*y,0),d.push(0,y,0),m.push(.5,.5),_++;const F=_;for(let K=0;K<=s;K++){const rt=K/s*l+a,ot=Math.cos(rt),it=Math.sin(rt);D.x=T*it,D.y=g*y,D.z=T*ot,h.push(D.x,D.y,D.z),d.push(0,y,0),P.x=ot*.5+.5,P.y=it*.5*y+.5,m.push(P.x,P.y),_++}for(let K=0;K<s;K++){const q=U+K,rt=F+K;x===!0?u.push(rt,rt+1,q):u.push(rt+1,rt,q),N+=3}c.addGroup(p,N,x===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zi extends la{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new zi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pc extends Ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const w=new L,x=new L,U=new L;for(let P=0;P<e.length;P+=3)m(e[P+0],w),m(e[P+1],x),m(e[P+2],U),l(w,x,U,A)}function l(A,w,x,U){const P=U+1,D=[];for(let N=0;N<=P;N++){D[N]=[];const T=A.clone().lerp(x,N/P),y=w.clone().lerp(x,N/P),F=P-N;for(let K=0;K<=F;K++)K===0&&N===P?D[N][K]=T:D[N][K]=T.clone().lerp(y,K/F)}for(let N=0;N<P;N++)for(let T=0;T<2*(P-N)-1;T++){const y=Math.floor(T/2);T%2===0?(d(D[N][y+1]),d(D[N+1][y]),d(D[N][y])):(d(D[N][y+1]),d(D[N+1][y+1]),d(D[N+1][y]))}}function c(A){const w=new L;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(A),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function u(){const A=new L;for(let w=0;w<r.length;w+=3){A.x=r[w+0],A.y=r[w+1],A.z=r[w+2];const x=g(A)/2/Math.PI+.5,U=p(A)/Math.PI+.5;o.push(x,1-U)}_(),h()}function h(){for(let A=0;A<o.length;A+=6){const w=o[A+0],x=o[A+2],U=o[A+4],P=Math.max(w,x,U),D=Math.min(w,x,U);P>.9&&D<.1&&(w<.2&&(o[A+0]+=1),x<.2&&(o[A+2]+=1),U<.2&&(o[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function m(A,w){const x=A*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function _(){const A=new L,w=new L,x=new L,U=new L,P=new Ft,D=new Ft,N=new Ft;for(let T=0,y=0;T<r.length;T+=9,y+=6){A.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),P.set(o[y+0],o[y+1]),D.set(o[y+2],o[y+3]),N.set(o[y+4],o[y+5]),U.copy(A).add(w).add(x).divideScalar(3);const F=g(U);v(P,y+0,A,F),v(D,y+2,w,F),v(N,y+4,x,F)}}function v(A,w,x,U){U<0&&A.x===1&&(o[w]=A.x-1),x.x===0&&x.z===0&&(o[w]=U/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.vertices,t.indices,t.radius,t.details)}}class ti extends Pc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ti(t.radius,t.detail)}}const Co=new L,Po=new L,Ya=new L,Lo=new Un;class Qd extends Ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Js*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:v,b:g,c:p}=Lo;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Lo.getNormal(Ya),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let A=0;A<3;A++){const w=(A+1)%3,x=h[A],U=h[w],P=Lo[u[A]],D=Lo[u[w]],N=`${x}_${U}`,T=`${U}_${x}`;T in d&&d[T]?(Ya.dot(d[T].normal)<=r&&(m.push(P.x,P.y,P.z),m.push(D.x,D.y,D.z)),d[T]=null):N in d||(d[N]={index0:c[A],index1:c[w],normal:Ya.clone()})}}for(const _ in d)if(d[_]){const{index0:v,index1:g}=d[_];Co.fromBufferAttribute(a,v),Po.fromBufferAttribute(a,g),m.push(Co.x,Co.y,Co.z),m.push(Po.x,Po.y,Po.z)}this.setAttribute("position",new Fe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class tu extends Ah{constructor(t){super(t),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ah().fromJSON(s))}return this}}function Xp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=eu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Kp(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const m=i[d],_=i[d+1];m<a&&(a=m),_<l&&(l=_),m>u&&(u=m),_>h&&(h=_)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Hr(r,o,e,a,l,c,0),o}function eu(i,t,e,n,s){let r;if(s===a0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rh(o/n|0,i[o],i[o+1],r);return r&&or(r,r.next)&&(Vr(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(or(e,e.next)||We(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&e0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?qp(i,n,s,r):Yp(i)){t.push(l.i,i.i,c.i),Vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Zp(xs(i),t),Hr(i,t,e,n,s,r,2)):o===2&&$p(i,t,e,n,s,r):Hr(xs(i),t,e,n,s,r,1);break}}}function Yp(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=m&&Ar(s,a,r,l,o,c,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function qp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,m=Math.min(a,l,c),_=Math.min(u,h,d),v=Math.max(a,l,c),g=Math.max(u,h,d),p=rc(m,_,t,e,n),A=rc(v,g,t,e,n);let w=i.prevZ,x=i.nextZ;for(;w&&w.z>=p&&x&&x.z<=A;){if(w.x>=m&&w.x<=v&&w.y>=_&&w.y<=g&&w!==s&&w!==o&&Ar(a,u,l,h,c,d,w.x,w.y)&&We(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=m&&x.x<=v&&x.y>=_&&x.y<=g&&x!==s&&x!==o&&Ar(a,u,l,h,c,d,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=p;){if(w.x>=m&&w.x<=v&&w.y>=_&&w.y<=g&&w!==s&&w!==o&&Ar(a,u,l,h,c,d,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=A;){if(x.x>=m&&x.x<=v&&x.y>=_&&x.y<=g&&x!==s&&x!==o&&Ar(a,u,l,h,c,d,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!or(n,s)&&iu(n,e,e.next,s)&&Gr(n,s)&&Gr(s,n)&&(t.push(n.i,e.i,s.i),Vr(e),Vr(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function $p(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s0(o,a)){let l=su(o,a);o=xs(o,o.next),l=xs(l,l.next),Hr(o,t,e,n,s,r,0),Hr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=eu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(i0(c))}s.sort(Jp);for(let r=0;r<s.length;r++)e=jp(s[r],e);return e}function Jp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jp(i,t){const e=Qp(i,t);if(!e)return t;const n=su(e,i);return xs(n,n.next),xs(e,e.next)}function Qp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(or(i,e))return e;do{if(or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Gr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&t0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function t0(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function e0(i,t,e,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function i0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nu(i,t,e,n,s,r,o,a)}function s0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r0(i,t)&&(Gr(i,t)&&Gr(t,i)&&o0(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||or(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function or(i,t){return i.x===t.x&&i.y===t.y}function iu(i,t,e,n){const s=Io(We(i,t,e)),r=Io(We(i,t,n)),o=Io(We(e,n,i)),a=Io(We(e,n,t));return!!(s!==r&&o!==a||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||o===0&&Do(e,i,n)||a===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function r0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function o0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function su(i,t){const e=oc(i.i,i.x,i.y),n=oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rh(i,t,e,n){const s=oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class l0{static triangulate(t,e,n=2){return Xp(t,e,n)}}class Ur{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ur.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ch(t),Ph(n,t);let o=t.length;e.forEach(Ch);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ph(n,e[l]);const a=l0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ch(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class un extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,m=[],_=[],v=[],g=[];for(let p=0;p<u;p++){const A=p*d-o;for(let w=0;w<c;w++){const x=w*h-r;_.push(x,-A,0),v.push(0,0,1),g.push(w/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const w=A+c*p,x=A+c*(p+1),U=A+1+c*(p+1),P=A+1+c*p;m.push(w,x,P),m.push(x,U,P)}this.setIndex(m),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class $r extends Ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,m=new L,_=new Ft;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}h+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const A=p+g,w=A,x=A+n+1,U=A+n+2,P=A+1;a.push(w,x,P),a.push(x,U,P)}}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Lc extends Ke{constructor(t=new tu([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let m=d.shape;const _=d.holes;Ur.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=_.length;g<p;g++){const A=_[g];Ur.isClockWise(A)===!0&&(_[g]=A.reverse())}const v=Ur.triangulateShape(m,_);for(let g=0,p=_.length;g<p;g++){const A=_[g];m=m.concat(A)}for(let g=0,p=m.length;g<p;g++){const A=m[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=v.length;g<p;g++){const A=v[g],w=A[0]+h,x=A[1]+h,U=A[2]+h;n.push(w,x,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return c0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Lc(n,t.curveSegments)}}function c0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ye extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new L,d=new L,m=[],_=[],v=[],g=[];for(let p=0;p<=n;p++){const A=[],w=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){const P=U/e;h.x=-t*Math.cos(s+P*r)*Math.sin(o+w*a),h.y=t*Math.cos(o+w*a),h.z=t*Math.sin(s+P*r)*Math.sin(o+w*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(P+x,1-w),A.push(c++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const w=u[p][A+1],x=u[p][A],U=u[p+1][A],P=u[p+1][A+1];(p!==0||o>0)&&m.push(w,x,P),(p!==n-1||l<Math.PI)&&m.push(x,U,P)}this.setIndex(m),this.setAttribute("position",new Fe(_,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gn extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const v=_/s*r,g=m/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const v=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,A=(s+1)*m+_;o.push(v,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vs extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class h0 extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class d0 extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class u0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const m=c[h],_=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const f0=new u0;class Dc{constructor(t){this.manager=t!==void 0?t:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";class p0 extends Dc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Lh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=kr("img");function l(){u(),Lh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class m0 extends Dc{constructor(t){super(t)}load(t,e,n,s){const r=new mn,o=new p0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ic extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class g0 extends Ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qa=new Ne,Dh=new L,Ih=new L;class ru{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ih),e.updateMatrixWorld(),qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Uh=new Ne,wr=new L,Za=new L;class _0 extends ru{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(wr),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),Uh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh)}}class v0 extends Ic{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ou extends Vd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class x0 extends ru{constructor(){super(new ou(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class M0 extends Ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new x0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class y0 extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Nh=new Ne;class S0{constructor(t,e,n=0,s=1/0){this.ray=new aa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nh),this}intersectObject(t,e=!0,n=[]){return ac(t,this,n,e),n.sort(Fh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ac(t[s],this,n,e);return n.sort(Fh),n}}function Fh(i,t){return i.distance-t.distance}function ac(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)ac(r[o],t,e,!0)}}function Oh(i,t,e,n){const s=E0(n);switch(e){case Rd:return i*t;case Pd:return i*t;case Ld:return i*t*2;case Dd:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case Id:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Cd:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case ko:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Jl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ud:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E0(i){switch(i){case Ri:case wd:return{byteLength:1,components:1};case Nr:case Td:case Xr:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case _s:case mc:case Ei:return{byteLength:4,components:1};case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function au(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<h.length;m++){const _=h[d],v=h[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++d,h[d]=v)}h.length=d+1;for(let m=0,_=h.length;m<_;m++){const v=h[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,Em=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:w0,alphahash_pars_fragment:T0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:I0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:z0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:q0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:J0,displacementmap_vertex:j0,emissivemap_fragment:Q0,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:_m,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:dm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:vm,lights_toon_pars_fragment:xm,lights_phong_fragment:Mm,lights_phong_pars_fragment:ym,lights_physical_fragment:Sm,lights_physical_pars_fragment:Em,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Tm,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Pm,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Im,map_particle_pars_fragment:Um,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:km,morphtarget_vertex:Hm,normal_fragment_begin:Gm,normal_fragment_maps:Vm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:Ym,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Km,iridescence_pars_fragment:Jm,opaque_fragment:jm,packing:Qm,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:dg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:Mg,uv_pars_vertex:yg,uv_vertex:Sg,worldpos_vertex:Eg,background_vert:bg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ig,equirect_vert:Ug,equirect_frag:Ng,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Hg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:Yg,meshphong_frag:qg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:jg,points_frag:Qg,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},Dt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ei={basic:{uniforms:Mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Mn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Mn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Mn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Mn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Mn([Dt.points,Dt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Mn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Mn([Dt.common,Dt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Mn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Mn([Dt.sprite,Dt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Mn([Dt.common,Dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Mn([Dt.lights,Dt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ei.physical={uniforms:Mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Uo={r:0,b:0,g:0},ns=new ii,s_=new Ne;function r_(i,t,e,n,s,r,o){const a=new Yt(0);let l=r===!0?0:1,c,u,h=null,d=0,m=null;function _(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function v(w){let x=!1;const U=_(w);U===null?p(a,l):U&&U.isColor&&(p(U,1),x=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,x){const U=_(x);U&&(U.isCubeTexture||U.mapping===oa)?(u===void 0&&(u=new Nt(new Ms(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:rr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,D,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(ns)),u.material.toneMapped=Te.getTransfer(U.colorSpace)!==De,(h!==U||d!==U.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=U,d=U.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new Nt(new un(2,2),new Xi({name:"BackgroundMaterial",uniforms:rr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Te.getTransfer(U.colorSpace)!==De,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||d!==U.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=U,d=U.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Uo,Gd(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,x,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:g,dispose:A}}function o_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,F,K,q,rt){let ot=!1;const it=h(q,K,F);r!==it&&(r=it,c(r.object)),ot=m(y,q,K,rt),ot&&_(y,q,K,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,x(y,F,K,q),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,F,K){const q=K.wireframe===!0;let rt=n[y.id];rt===void 0&&(rt={},n[y.id]=rt);let ot=rt[F.id];ot===void 0&&(ot={},rt[F.id]=ot);let it=ot[q];return it===void 0&&(it=d(l()),ot[q]=it),it}function d(y){const F=[],K=[],q=[];for(let rt=0;rt<e;rt++)F[rt]=0,K[rt]=0,q[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:q,object:y,attributes:{},index:null}}function m(y,F,K,q){const rt=r.attributes,ot=F.attributes;let it=0;const ht=K.getAttributes();for(const j in ht)if(ht[j].location>=0){const Bt=rt[j];let qt=ot[j];if(qt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(qt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(qt=y.instanceColor)),Bt===void 0||Bt.attribute!==qt||qt&&Bt.data!==qt.data)return!0;it++}return r.attributesNum!==it||r.index!==q}function _(y,F,K,q){const rt={},ot=F.attributes;let it=0;const ht=K.getAttributes();for(const j in ht)if(ht[j].location>=0){let Bt=ot[j];Bt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor));const qt={};qt.attribute=Bt,Bt&&Bt.data&&(qt.data=Bt.data),rt[j]=qt,it++}r.attributes=rt,r.attributesNum=it,r.index=q}function v(){const y=r.newAttributes;for(let F=0,K=y.length;F<K;F++)y[F]=0}function g(y){p(y,0)}function p(y,F){const K=r.newAttributes,q=r.enabledAttributes,rt=r.attributeDivisors;K[y]=1,q[y]===0&&(i.enableVertexAttribArray(y),q[y]=1),rt[y]!==F&&(i.vertexAttribDivisor(y,F),rt[y]=F)}function A(){const y=r.newAttributes,F=r.enabledAttributes;for(let K=0,q=F.length;K<q;K++)F[K]!==y[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function w(y,F,K,q,rt,ot,it){it===!0?i.vertexAttribIPointer(y,F,K,rt,ot):i.vertexAttribPointer(y,F,K,q,rt,ot)}function x(y,F,K,q){v();const rt=q.attributes,ot=K.getAttributes(),it=F.defaultAttributeValues;for(const ht in ot){const j=ot[ht];if(j.location>=0){let At=rt[ht];if(At===void 0&&(ht==="instanceMatrix"&&y.instanceMatrix&&(At=y.instanceMatrix),ht==="instanceColor"&&y.instanceColor&&(At=y.instanceColor)),At!==void 0){const Bt=At.normalized,qt=At.itemSize,xt=t.get(At);if(xt===void 0)continue;const $t=xt.buffer,G=xt.type,vt=xt.bytesPerElement,Vt=G===i.INT||G===i.UNSIGNED_INT||At.gpuType===mc;if(At.isInterleavedBufferAttribute){const Lt=At.data,te=Lt.stride,tt=At.offset;if(Lt.isInstancedInterleavedBuffer){for(let f=0;f<j.locationSize;f++)p(j.location+f,Lt.meshPerAttribute);y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let f=0;f<j.locationSize;f++)g(j.location+f);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let f=0;f<j.locationSize;f++)w(j.location+f,qt/j.locationSize,G,Bt,te*vt,(tt+qt/j.locationSize*f)*vt,Vt)}else{if(At.isInstancedBufferAttribute){for(let Lt=0;Lt<j.locationSize;Lt++)p(j.location+Lt,At.meshPerAttribute);y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Lt=0;Lt<j.locationSize;Lt++)g(j.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Lt=0;Lt<j.locationSize;Lt++)w(j.location+Lt,qt/j.locationSize,G,Bt,qt*vt,qt/j.locationSize*Lt*vt,Vt)}}else if(it!==void 0){const Bt=it[ht];if(Bt!==void 0)switch(Bt.length){case 2:i.vertexAttrib2fv(j.location,Bt);break;case 3:i.vertexAttrib3fv(j.location,Bt);break;case 4:i.vertexAttrib4fv(j.location,Bt);break;default:i.vertexAttrib1fv(j.location,Bt)}}}}A()}function U(){N();for(const y in n){const F=n[y];for(const K in F){const q=F[K];for(const rt in q)u(q[rt].object),delete q[rt];delete F[K]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;const F=n[y.id];for(const K in F){const q=F[K];for(const rt in q)u(q[rt].object),delete q[rt];delete F[K]}delete n[y.id]}function D(y){for(const F in n){const K=n[F];if(K[y.id]===void 0)continue;const q=K[y.id];for(const rt in q)u(q[rt].object),delete q[rt];delete K[y.id]}}function N(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:T,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:g,disableUnusedAttributes:A}}function a_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];e.update(m,n,1)}function l(c,u,h,d){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let v=0;v<h;v++)_+=u[v]*d[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function l_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Kn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const N=D===Xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Ri&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ei&&!N)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:U,maxSamples:P}}function c_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new rs,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){const _=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{const A=r?0:n,w=A*4;let x=p.clippingState||null;l.value=x,x=u(_,d,w,m);for(let U=0;U!==w;++U)x[U]=e[U];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,m,_){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const p=m+v*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,x=m;w!==v;++w,x+=4)o.copy(h[w]).applyMatrix4(A,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function h_(i){let t=new WeakMap;function e(o,a){return a===Al?o.mapping=nr:a===Rl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Al||a===Rl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new bp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ys=4,Bh=[.125,.215,.35,.446,.526,.582],ls=20,$a=new ou,zh=new Yt;let Ka=null,Ja=0,ja=0,Qa=!1;const os=(1+Math.sqrt(5))/2,Gs=1/os,kh=[new L(-os,Gs,0),new L(os,Gs,0),new L(-Gs,0,os),new L(Gs,0,os),new L(0,os,-Gs),new L(0,os,Gs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],d_=new L;class Hh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=d_}=r;Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,Ja,ja),this._renderer.xr.enabled=Qa,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Xr,format:Kn,colorSpace:sr,depthBuffer:!1},s=Gh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(r)),this._blurMaterial=f_(r,t,e)}return s}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,n,s,r){const l=new In(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(zh),h.toneMapping=Vi,h.autoClear=!1;const _=new Ie({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),v=new Nt(new Ms,_);let g=!1;const p=t.background;p?p.isColor&&(_.color.copy(p),t.background=null,g=!0):(_.color.copy(zh),g=!0);for(let A=0;A<6;A++){const w=A%3;w===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[A],r.y,r.z)):w===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[A]));const x=this._cubeSize;No(s,w*x,A>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(v,l),h.render(t,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=m,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;No(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,$a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kh[(s-r-1)%kh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Nt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ls-1),v=r/_,g=isFinite(r)?1+Math.floor(u*v):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);const p=[];let A=0;for(let D=0;D<ls;++D){const N=D/v,T=Math.exp(-N*N/2);p.push(T),D===0?A+=T:D<g&&(A+=2*T)}for(let D=0;D<p.length;D++)p[D]=p[D]/A;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=_,d.mipInt.value=w-n;const x=this._sizeLods[s],U=3*x*(s>w-Ys?s-w+Ys:0),P=4*(this._cubeSize-x);No(e,U,P,3*x,2*x),l.setRenderTarget(e),l.render(h,$a)}}function u_(i){const t=[],e=[],n=[];let s=i;const r=i-Ys+1+Bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ys?l=Bh[o-i+Ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,v=3,g=2,p=1,A=new Float32Array(v*_*m),w=new Float32Array(g*_*m),x=new Float32Array(p*_*m);for(let P=0;P<m;P++){const D=P%3*2/3-1,N=P>2?0:-1,T=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];A.set(T,v*_*P),w.set(d,g*_*P);const y=[P,P,P,P,P,P];x.set(y,p*_*P)}const U=new Ke;U.setAttribute("position",new Rn(A,v)),U.setAttribute("uv",new Rn(w,g)),U.setAttribute("faceIndex",new Rn(x,p)),t.push(U),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gh(i,t,e){const n=new vs(i,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function f_(i,t,e){const n=new Float32Array(ls),s=new L(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Vh(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Wh(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function p_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Al||l===Rl,u=l===nr||l===ir;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Hh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Hh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function m_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER)}function c(h){const d=[],m=h.index,_=h.attributes.position;let v=0;if(m!==null){const A=m.array;v=m.version;for(let w=0,x=A.length;w<x;w+=3){const U=A[w+0],P=A[w+1],D=A[w+2];d.push(U,P,P,D,D,U)}}else if(_!==void 0){const A=_.array;v=_.version;for(let w=0,x=A.length/3-1;w<x;w+=3){const U=w+0,P=w+1,D=w+2;d.push(U,P,P,D,D,U)}}else return;const g=new(Od(d)?Hd:kd)(d,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const d=r.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function __(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,d*o,_),e.update(m,n,_))}function u(d,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function h(d,m,_,v){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,_);let p=0;for(let A=0;A<_;A++)p+=m[A]*v[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function v_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x_(i,t,e){const n=new WeakMap,s=new Ue;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var m=y;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let U=a.attributes.position.count*x,P=1;U>t.maxTextureSize&&(P=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const D=new Float32Array(U*P*4*h),N=new Bd(D,U,P,h);N.type=Ei,N.needsUpdate=!0;const T=x*4;for(let F=0;F<h;F++){const K=p[F],q=A[F],rt=w[F],ot=U*P*4*F;for(let it=0;it<K.count;it++){const ht=it*T;_===!0&&(s.fromBufferAttribute(K,it),D[ot+ht+0]=s.x,D[ot+ht+1]=s.y,D[ot+ht+2]=s.z,D[ot+ht+3]=0),v===!0&&(s.fromBufferAttribute(q,it),D[ot+ht+4]=s.x,D[ot+ht+5]=s.y,D[ot+ht+6]=s.z,D[ot+ht+7]=0),g===!0&&(s.fromBufferAttribute(rt,it),D[ot+ht+8]=s.x,D[ot+ht+9]=s.y,D[ot+ht+10]=s.z,D[ot+ht+11]=rt.itemSize===4?s.w:1)}}d={count:h,texture:N,size:new Ft(U,P)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const lu=new mn,Xh=new Zd(1,1),cu=new Bd,hu=new ap,du=new Wd,Yh=[],qh=[],Zh=new Float32Array(16),$h=new Float32Array(9),Kh=new Float32Array(4);function hr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ca(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function E_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function w_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),Qe(e,n)}}function T_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Qe(e,n)}}function A_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Zh.set(n),i.uniformMatrix4fv(this.addr,!1,Zh),Qe(e,n)}}function R_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function L_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function D_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function U_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function F_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=Fd,r=Xh):r=lu,e.setTexture2D(t||r,s)}function O_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hu,s)}function B_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||du,s)}function z_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cu,s)}function k_(i){switch(i){case 5126:return y_;case 35664:return S_;case 35665:return E_;case 35666:return b_;case 35674:return w_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return I_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}function H_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){const e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function V_(i,t){const e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function W_(i,t){const e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function X_(i,t){const e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Y_(i,t){const e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){const e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function K_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function j_(i,t){i.uniform1uiv(this.addr,t)}function Q_(i,t){i.uniform2uiv(this.addr,t)}function tv(i,t){i.uniform3uiv(this.addr,t)}function ev(i,t){i.uniform4uiv(this.addr,t)}function nv(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lu,r[o])}function iv(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hu,r[o])}function sv(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||du,r[o])}function rv(i,t,e){const n=this.cache,s=t.length,r=ca(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cu,r[o])}function ov(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return Y_;case 35676:return q_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return J_;case 5125:return j_;case 36294:return Q_;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}class av{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}}class lv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}}class cv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function hv(i,t,e){const n=i.name,s=n.length;for(tl.lastIndex=0;;){const r=tl.exec(n),o=tl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(e,c===void 0?new av(a,i,t):new lv(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new cv(a),Jh(e,h)),e=h}}}class Yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function jh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dv=37297;let uv=0;function fv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Qh=new he;function pv(i){Te._getMatrix(Qh,Te.workingColorSpace,i);const t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Ko:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fv(i.getShaderSource(t),o)}else return s}function mv(i,t){const e=pv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gv(i,t){let e;switch(t){case xf:e="Linear";break;case Mf:e="Reinhard";break;case yf:e="Cineon";break;case Ed:e="ACESFilmic";break;case Ef:e="AgX";break;case bf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new L;function _v(){Te.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function xv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rr(i){return i!==""}function ed(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(yv,Ev)}const Sv=new Map;function Ev(i,t){let e=ue[t];if(e===void 0){const n=Sv.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}const bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(bv,wv)}function wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function Cv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sd:t="ENVMAP_BLENDING_MULTIPLY";break;case _f:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function Pv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Tv(e),c=Av(e),u=Rv(e),h=Cv(e),d=Pv(e),m=vv(e),_=xv(r),v=s.createProgram();let g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(g=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Vi?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,mv("linearToOutputTexel",e.outputColorSpace),_v(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),o=lc(o),o=ed(o,e),o=nd(o,e),a=lc(a),a=ed(a,e),a=nd(a,e),o=id(o),a=id(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=A+g+o,x=A+p+a,U=jh(s,s.VERTEX_SHADER,w),P=jh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,U),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(F){if(i.debug.checkShaderErrors){const K=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(U).trim(),rt=s.getShaderInfoLog(P).trim();let ot=!0,it=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,P);else{const ht=td(s,U,"vertex"),j=td(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+ht+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||rt==="")&&(it=!1);it&&(F.diagnostics={runnable:ot,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(U),s.deleteShader(P),N=new Yo(s,v),T=Mv(s,v)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,dv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=P,this}let Dv=0;class Iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Uv(t),e.set(t,n)),n}}class Uv{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}}function Nv(i,t,e,n,s,r,o){const a=new Ec,l=new Iv,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,y,F,K,q){const rt=K.fog,ot=q.geometry,it=T.isMeshStandardMaterial?K.environment:null,ht=(T.isMeshStandardMaterial?e:t).get(T.envMap||it),j=ht&&ht.mapping===oa?ht.image.height:null,At=_[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const Bt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,qt=Bt!==void 0?Bt.length:0;let xt=0;ot.morphAttributes.position!==void 0&&(xt=1),ot.morphAttributes.normal!==void 0&&(xt=2),ot.morphAttributes.color!==void 0&&(xt=3);let $t,G,vt,Vt;if(At){const Ee=ei[At];$t=Ee.vertexShader,G=Ee.fragmentShader}else $t=T.vertexShader,G=T.fragmentShader,l.update(T),vt=l.getVertexShaderID(T),Vt=l.getFragmentShaderID(T);const Lt=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),tt=q.isInstancedMesh===!0,f=q.isBatchedMesh===!0,O=!!T.map,I=!!T.matcap,$=!!ht,R=!!T.aoMap,yt=!!T.lightMap,_t=!!T.bumpMap,Zt=!!T.normalMap,bt=!!T.displacementMap,Wt=!!T.emissiveMap,Ht=!!T.metalnessMap,C=!!T.roughnessMap,M=T.anisotropy>0,W=T.clearcoat>0,at=T.dispersion>0,dt=T.iridescence>0,et=T.sheen>0,Xt=T.transmission>0,St=M&&!!T.anisotropyMap,Et=W&&!!T.clearcoatMap,re=W&&!!T.clearcoatNormalMap,Mt=W&&!!T.clearcoatRoughnessMap,It=dt&&!!T.iridescenceMap,Jt=dt&&!!T.iridescenceThicknessMap,jt=et&&!!T.sheenColorMap,Ot=et&&!!T.sheenRoughnessMap,pe=!!T.specularMap,ne=!!T.specularColorMap,_e=!!T.specularIntensityMap,z=Xt&&!!T.transmissionMap,wt=Xt&&!!T.thicknessMap,Q=!!T.gradientMap,lt=!!T.alphaMap,Ut=T.alphaTest>0,Ct=!!T.alphaHash,ae=!!T.extensions;let Be=Vi;T.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(Be=i.toneMapping);const Xe={shaderID:At,shaderType:T.type,shaderName:T.name,vertexShader:$t,fragmentShader:G,defines:T.defines,customVertexShaderID:vt,customFragmentShaderID:Vt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:f,batchingColor:f&&q._colorsTexture!==null,instancing:tt,instancingColor:tt&&q.instanceColor!==null,instancingMorph:tt&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:sr,alphaToCoverage:!!T.alphaToCoverage,map:O,matcap:I,envMap:$,envMapMode:$&&ht.mapping,envMapCubeUVHeight:j,aoMap:R,lightMap:yt,bumpMap:_t,normalMap:Zt,displacementMap:d&&bt,emissiveMap:Wt,normalMapObjectSpace:Zt&&T.normalMapType===Rf,normalMapTangentSpace:Zt&&T.normalMapType===Nd,metalnessMap:Ht,roughnessMap:C,anisotropy:M,anisotropyMap:St,clearcoat:W,clearcoatMap:Et,clearcoatNormalMap:re,clearcoatRoughnessMap:Mt,dispersion:at,iridescence:dt,iridescenceMap:It,iridescenceThicknessMap:Jt,sheen:et,sheenColorMap:jt,sheenRoughnessMap:Ot,specularMap:pe,specularColorMap:ne,specularIntensityMap:_e,transmission:Xt,transmissionMap:z,thicknessMap:wt,gradientMap:Q,opaque:T.transparent===!1&&T.blending===Ks&&T.alphaToCoverage===!1,alphaMap:lt,alphaTest:Ut,alphaHash:Ct,combine:T.combine,mapUv:O&&v(T.map.channel),aoMapUv:R&&v(T.aoMap.channel),lightMapUv:yt&&v(T.lightMap.channel),bumpMapUv:_t&&v(T.bumpMap.channel),normalMapUv:Zt&&v(T.normalMap.channel),displacementMapUv:bt&&v(T.displacementMap.channel),emissiveMapUv:Wt&&v(T.emissiveMap.channel),metalnessMapUv:Ht&&v(T.metalnessMap.channel),roughnessMapUv:C&&v(T.roughnessMap.channel),anisotropyMapUv:St&&v(T.anisotropyMap.channel),clearcoatMapUv:Et&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&v(T.sheenRoughnessMap.channel),specularMapUv:pe&&v(T.specularMap.channel),specularColorMapUv:ne&&v(T.specularColorMap.channel),specularIntensityMapUv:_e&&v(T.specularIntensityMap.channel),transmissionMapUv:z&&v(T.transmissionMap.channel),thicknessMapUv:wt&&v(T.thicknessMap.channel),alphaMapUv:lt&&v(T.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Zt||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ot.attributes.uv&&(O||lt),fog:!!rt,useFog:T.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:qt,morphTextureStride:xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:O&&T.map.isVideoTexture===!0&&Te.getTransfer(T.map.colorSpace)===De,decodeVideoTextureEmissive:Wt&&T.emissiveMap.isVideoTexture===!0&&Te.getTransfer(T.emissiveMap.colorSpace)===De,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===En,flipSided:T.side===An,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&T.extensions.multiDraw===!0||f)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(T){const y=[];if(T.shaderID?y.push(T.shaderID):(y.push(T.customVertexShaderID),y.push(T.customFragmentShaderID)),T.defines!==void 0)for(const F in T.defines)y.push(F),y.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(A(y,T),w(y,T),y.push(i.outputColorSpace)),y.push(T.customProgramCacheKey),y.join()}function A(T,y){T.push(y.precision),T.push(y.outputColorSpace),T.push(y.envMapMode),T.push(y.envMapCubeUVHeight),T.push(y.mapUv),T.push(y.alphaMapUv),T.push(y.lightMapUv),T.push(y.aoMapUv),T.push(y.bumpMapUv),T.push(y.normalMapUv),T.push(y.displacementMapUv),T.push(y.emissiveMapUv),T.push(y.metalnessMapUv),T.push(y.roughnessMapUv),T.push(y.anisotropyMapUv),T.push(y.clearcoatMapUv),T.push(y.clearcoatNormalMapUv),T.push(y.clearcoatRoughnessMapUv),T.push(y.iridescenceMapUv),T.push(y.iridescenceThicknessMapUv),T.push(y.sheenColorMapUv),T.push(y.sheenRoughnessMapUv),T.push(y.specularMapUv),T.push(y.specularColorMapUv),T.push(y.specularIntensityMapUv),T.push(y.transmissionMapUv),T.push(y.thicknessMapUv),T.push(y.combine),T.push(y.fogExp2),T.push(y.sizeAttenuation),T.push(y.morphTargetsCount),T.push(y.morphAttributeCount),T.push(y.numDirLights),T.push(y.numPointLights),T.push(y.numSpotLights),T.push(y.numSpotLightMaps),T.push(y.numHemiLights),T.push(y.numRectAreaLights),T.push(y.numDirLightShadows),T.push(y.numPointLightShadows),T.push(y.numSpotLightShadows),T.push(y.numSpotLightShadowsWithMaps),T.push(y.numLightProbes),T.push(y.shadowMapType),T.push(y.toneMapping),T.push(y.numClippingPlanes),T.push(y.numClipIntersection),T.push(y.depthPacking)}function w(T,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const y=_[T.type];let F;if(y){const K=ei[y];F=Mp.clone(K.uniforms)}else F=T.uniforms;return F}function U(T,y){let F;for(let K=0,q=u.length;K<q;K++){const rt=u[K];if(rt.cacheKey===y){F=rt,++F.usedTimes;break}}return F===void 0&&(F=new Lv(i,y,T,r),u.push(F)),F}function P(T){if(--T.usedTimes===0){const y=u.indexOf(T);u[y]=u[u.length-1],u.pop(),T.destroy()}}function D(T){l.remove(T)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:U,releaseProgram:P,releaseShaderCache:D,programs:u,dispose:N}}function Fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,m,_,v,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:_,renderOrder:h.renderOrder,z:v,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function a(h,d,m,_,v,g){const p=o(h,d,m,_,v,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(h,d,m,_,v,g){const p=o(h,d,m,_,v,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Ov),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function u(){for(let h=t,d=i.length;h<d;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Bv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function kv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Hv=0;function Gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vv(i){const t=new zv,e=kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Ne,o=new Ne;function a(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,_=0,v=0,g=0,p=0,A=0,w=0,x=0,U=0,P=0,D=0;c.sort(Gv);for(let T=0,y=c.length;T<y;T++){const F=c[T],K=F.color,q=F.intensity,rt=F.distance,ot=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=K.r*q,h+=K.g*q,d+=K.b*q;else if(F.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(F.sh.coefficients[it],q);D++}else if(F.isDirectionalLight){const it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ht=F.shadow,j=e.get(F);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=it,m++}else if(F.isSpotLight){const it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(K).multiplyScalar(q),it.distance=rt,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,n.spot[v]=it;const ht=F.shadow;if(F.map&&(n.spotLightMap[U]=F.map,U++,ht.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[v]=ht.matrix,F.castShadow){const j=e.get(F);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=ot,x++}v++}else if(F.isRectAreaLight){const it=t.get(F);it.color.copy(K).multiplyScalar(q),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=it,g++}else if(F.isPointLight){const it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){const ht=F.shadow,j=e.get(F);j.shadowIntensity=ht.intensity,j.shadowBias=ht.bias,j.shadowNormalBias=ht.normalBias,j.shadowRadius=ht.radius,j.shadowMapSize=ht.mapSize,j.shadowCameraNear=ht.camera.near,j.shadowCameraFar=ht.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=ot,n.pointShadowMatrix[_]=F.shadow.matrix,w++}n.point[_]=it,_++}else if(F.isHemisphereLight){const it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(q),it.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[p]=it,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==m||N.pointLength!==_||N.spotLength!==v||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==A||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==U||N.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+U-P,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,N.directionalLength=m,N.pointLength=_,N.spotLength=v,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=A,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=U,N.numLightProbes=D,n.version=Hv++)}function l(c,u){let h=0,d=0,m=0,_=0,v=0;const g=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const w=c[p];if(w.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(w.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(w.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ad(i){const t=new Vv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ad(i),t.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`;function qv(i,t,e){let n=new Tc;const s=new Ft,r=new Ft,o=new Ue,a=new h0({depthPacking:Af}),l=new d0,c={},u=e.maxTextureSize,h={[Wi]:An,[An]:Wi,[En]:En},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Xv,fragmentShader:Yv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ke;_.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Nt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let p=this.type;this.render=function(P,D,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const T=i.getRenderTarget(),y=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Gi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const q=p!==xi&&this.type===xi,rt=p===xi&&this.type!==xi;for(let ot=0,it=P.length;ot<it;ot++){const ht=P[ot],j=ht.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const At=j.getFrameExtents();if(s.multiply(At),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/At.x),s.x=r.x*At.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/At.y),s.y=r.y*At.y,j.mapSize.y=r.y)),j.map===null||q===!0||rt===!0){const qt=this.type!==xi?{minFilter:jn,magFilter:jn}:{};j.map!==null&&j.map.dispose(),j.map=new vs(s.x,s.y,qt),j.map.texture.name=ht.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const Bt=j.getViewportCount();for(let qt=0;qt<Bt;qt++){const xt=j.getViewport(qt);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),K.viewport(o),j.updateMatrices(ht,qt),n=j.getFrustum(),x(D,N,j.camera,ht,this.type)}j.isPointLightShadow!==!0&&this.type===xi&&A(j,N),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,y,F)};function A(P,D){const N=t.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new vs(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(D,null,N,m,v,null)}function w(P,D,N,T){let y=null;const F=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)y=F;else if(y=N.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const K=y.uuid,q=D.uuid;let rt=c[K];rt===void 0&&(rt={},c[K]=rt);let ot=rt[q];ot===void 0&&(ot=y.clone(),rt[q]=ot,D.addEventListener("dispose",U)),y=ot}if(y.visible=D.visible,y.wireframe=D.wireframe,T===xi?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:h[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const K=i.properties.get(y);K.light=N}return y}function x(P,D,N,T,y){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===xi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);const q=t.update(P),rt=P.material;if(Array.isArray(rt)){const ot=q.groups;for(let it=0,ht=ot.length;it<ht;it++){const j=ot[it],At=rt[j.materialIndex];if(At&&At.visible){const Bt=w(P,At,T,y);P.onBeforeShadow(i,P,D,N,q,Bt,j),i.renderBufferDirect(N,null,q,Bt,P,j),P.onAfterShadow(i,P,D,N,q,Bt,j)}}}else if(rt.visible){const ot=w(P,rt,T,y);P.onBeforeShadow(i,P,D,N,q,ot,null),i.renderBufferDirect(N,null,q,ot,P,null),P.onAfterShadow(i,P,D,N,q,ot,null)}}const K=P.children;for(let q=0,rt=K.length;q<rt;q++)x(K[q],D,N,T,y)}function U(P){P.target.removeEventListener("dispose",U);for(const N in c){const T=c[N],y=P.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}const Zv={[Ml]:yl,[Sl]:wl,[El]:Tl,[er]:bl,[yl]:Ml,[wl]:Sl,[Tl]:El,[bl]:er};function $v(i,t){function e(){let z=!1;const wt=new Ue;let Q=null;const lt=new Ue(0,0,0,0);return{setMask:function(Ut){Q!==Ut&&!z&&(i.colorMask(Ut,Ut,Ut,Ut),Q=Ut)},setLocked:function(Ut){z=Ut},setClear:function(Ut,Ct,ae,Be,Xe){Xe===!0&&(Ut*=Be,Ct*=Be,ae*=Be),wt.set(Ut,Ct,ae,Be),lt.equals(wt)===!1&&(i.clearColor(Ut,Ct,ae,Be),lt.copy(wt))},reset:function(){z=!1,Q=null,lt.set(-1,0,0,0)}}}function n(){let z=!1,wt=!1,Q=null,lt=null,Ut=null;return{setReversed:function(Ct){if(wt!==Ct){const ae=t.get("EXT_clip_control");Ct?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),wt=Ct;const Be=Ut;Ut=null,this.setClear(Be)}},getReversed:function(){return wt},setTest:function(Ct){Ct?Lt(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Ct){Q!==Ct&&!z&&(i.depthMask(Ct),Q=Ct)},setFunc:function(Ct){if(wt&&(Ct=Zv[Ct]),lt!==Ct){switch(Ct){case Ml:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Ut!==Ct&&(wt&&(Ct=1-Ct),i.clearDepth(Ct),Ut=Ct)},reset:function(){z=!1,Q=null,lt=null,Ut=null,wt=!1}}}function s(){let z=!1,wt=null,Q=null,lt=null,Ut=null,Ct=null,ae=null,Be=null,Xe=null;return{setTest:function(Ee){z||(Ee?Lt(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Ee){wt!==Ee&&!z&&(i.stencilMask(Ee),wt=Ee)},setFunc:function(Ee,an,Cn){(Q!==Ee||lt!==an||Ut!==Cn)&&(i.stencilFunc(Ee,an,Cn),Q=Ee,lt=an,Ut=Cn)},setOp:function(Ee,an,Cn){(Ct!==Ee||ae!==an||Be!==Cn)&&(i.stencilOp(Ee,an,Cn),Ct=Ee,ae=an,Be=Cn)},setLocked:function(Ee){z=Ee},setClear:function(Ee){Xe!==Ee&&(i.clearStencil(Ee),Xe=Ee)},reset:function(){z=!1,wt=null,Q=null,lt=null,Ut=null,Ct=null,ae=null,Be=null,Xe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,m=[],_=null,v=!1,g=null,p=null,A=null,w=null,x=null,U=null,P=null,D=new Yt(0,0,0),N=0,T=!1,y=null,F=null,K=null,q=null,rt=null;const ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let it=!1,ht=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(j)[1]),it=ht>=1):j.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),it=ht>=2);let At=null,Bt={};const qt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),$t=new Ue().fromArray(qt),G=new Ue().fromArray(xt);function vt(z,wt,Q,lt){const Ut=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<Q;ae++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(wt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Ct}const Vt={};Vt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(er),_t(!1),Zt(Zc),Lt(i.CULL_FACE),R(Gi);function Lt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function te(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function tt(z,wt){return h[z]!==wt?(i.bindFramebuffer(z,wt),h[z]=wt,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=wt),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function f(z,wt){let Q=m,lt=!1;if(z){Q=d.get(wt),Q===void 0&&(Q=[],d.set(wt,Q));const Ut=z.textures;if(Q.length!==Ut.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ae=Ut.length;Ct<ae;Ct++)Q[Ct]=i.COLOR_ATTACHMENT0+Ct;Q.length=Ut.length,lt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,lt=!0);lt&&i.drawBuffers(Q)}function O(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const I={[as]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};I[ef]=i.MIN,I[nf]=i.MAX;const $={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,wt,Q,lt,Ut,Ct,ae,Be,Xe,Ee){if(z===Gi){v===!0&&(te(i.BLEND),v=!1);return}if(v===!1&&(Lt(i.BLEND),v=!0),z!==ju){if(z!==g||Ee!==T){if((p!==as||x!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,x=as),Ee)switch(z){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}A=null,w=null,U=null,P=null,D.set(0,0,0),N=0,g=z,T=Ee}return}Ut=Ut||wt,Ct=Ct||Q,ae=ae||lt,(wt!==p||Ut!==x)&&(i.blendEquationSeparate(I[wt],I[Ut]),p=wt,x=Ut),(Q!==A||lt!==w||Ct!==U||ae!==P)&&(i.blendFuncSeparate($[Q],$[lt],$[Ct],$[ae]),A=Q,w=lt,U=Ct,P=ae),(Be.equals(D)===!1||Xe!==N)&&(i.blendColor(Be.r,Be.g,Be.b,Xe),D.copy(Be),N=Xe),g=z,T=!1}function yt(z,wt){z.side===En?te(i.CULL_FACE):Lt(i.CULL_FACE);let Q=z.side===An;wt&&(Q=!Q),_t(Q),z.blending===Ks&&z.transparent===!1?R(Gi):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Wt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Zt(z){z!==Ku?(Lt(i.CULL_FACE),z!==F&&(z===Zc?i.cullFace(i.BACK):z===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),F=z}function bt(z){z!==K&&(it&&i.lineWidth(z),K=z)}function Wt(z,wt,Q){z?(Lt(i.POLYGON_OFFSET_FILL),(q!==wt||rt!==Q)&&(i.polygonOffset(wt,Q),q=wt,rt=Q)):te(i.POLYGON_OFFSET_FILL)}function Ht(z){z?Lt(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+ot-1),At!==z&&(i.activeTexture(z),At=z)}function M(z,wt,Q){Q===void 0&&(At===null?Q=i.TEXTURE0+ot-1:Q=At);let lt=Bt[Q];lt===void 0&&(lt={type:void 0,texture:void 0},Bt[Q]=lt),(lt.type!==z||lt.texture!==wt)&&(At!==Q&&(i.activeTexture(Q),At=Q),i.bindTexture(z,wt||Vt[z]),lt.type=z,lt.texture=wt)}function W(){const z=Bt[At];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Mt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Jt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(z){$t.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$t.copy(z))}function Ot(z){G.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function pe(z,wt){let Q=c.get(wt);Q===void 0&&(Q=new WeakMap,c.set(wt,Q));let lt=Q.get(z);lt===void 0&&(lt=i.getUniformBlockIndex(wt,z.name),Q.set(z,lt))}function ne(z,wt){const lt=c.get(wt).get(z);l.get(wt)!==lt&&(i.uniformBlockBinding(wt,lt,z.__bindingPointIndex),l.set(wt,lt))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},At=null,Bt={},h={},d=new WeakMap,m=[],_=null,v=!1,g=null,p=null,A=null,w=null,x=null,U=null,P=null,D=new Yt(0,0,0),N=0,T=!1,y=null,F=null,K=null,q=null,rt=null,$t.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:te,bindFramebuffer:tt,drawBuffers:f,useProgram:O,setBlending:R,setMaterial:yt,setFlipSided:_t,setCullFace:Zt,setLineWidth:bt,setPolygonOffset:Wt,setScissorTest:Ht,activeTexture:C,bindTexture:M,unbindTexture:W,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:It,texImage3D:Jt,updateUBOMapping:pe,uniformBlockBinding:ne,texStorage2D:re,texStorage3D:Mt,texSubImage2D:et,texSubImage3D:Xt,compressedTexSubImage2D:St,compressedTexSubImage3D:Et,scissor:jt,viewport:Ot,reset:_e}}function Kv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return m?new OffscreenCanvas(C,M):kr("canvas")}function v(C,M,W){let at=1;const dt=Ht(C);if((dt.width>W||dt.height>W)&&(at=W/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor(at*dt.width),Xt=Math.floor(at*dt.height);h===void 0&&(h=_(et,Xt));const St=M?_(et,Xt):h;return St.width=et,St.height=Xt,St.getContext("2d").drawImage(C,0,0,et,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+et+"x"+Xt+")."),St}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,W,at,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=M;if(M===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),M===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),M===i.RGBA){const Xt=dt?Ko:Te.getTransfer(at);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=Xt===De?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,M){let W;return C?M===null||M===_s||M===Fr?W=i.DEPTH24_STENCIL8:M===Ei?W=i.DEPTH32F_STENCIL8:M===Nr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_s||M===Fr?W=i.DEPTH_COMPONENT24:M===Ei?W=i.DEPTH_COMPONENT32F:M===Nr&&(W=i.DEPTH_COMPONENT16),W}function U(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==jn&&C.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){const M=C.target;M.removeEventListener("dispose",P),N(M),M.isVideoTexture&&u.delete(M)}function D(C){const M=C.target;M.removeEventListener("dispose",D),y(M)}function N(C){const M=n.get(C);if(M.__webglInit===void 0)return;const W=C.source,at=d.get(W);if(at){const dt=at[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&T(C),Object.keys(at).length===0&&d.delete(W)}n.remove(C)}function T(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const W=C.source,at=d.get(W);delete at[M.__cacheKey],o.memory.textures--}function y(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let dt=0;dt<M.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)i.deleteFramebuffer(M.__webglFramebuffer[at]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=C.textures;for(let at=0,dt=W.length;at<dt;at++){const et=n.get(W[at]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[at])}n.remove(C)}let F=0;function K(){F=0}function q(){const C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function rt(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ot(C,M){const W=n.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const at=C.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,C,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function it(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){G(W,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function ht(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){G(W,C,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function j(C,M){const W=n.get(C);if(C.version>0&&W.__version!==C.version){vt(W,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}const At={[gs]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},Bt={[jn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},qt={[Cf]:i.NEVER,[Nf]:i.ALWAYS,[Pf]:i.LESS,[Fd]:i.LEQUAL,[Lf]:i.EQUAL,[Uf]:i.GEQUAL,[Df]:i.GREATER,[If]:i.NOTEQUAL};function xt(C,M){if(M.type===Ei&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===fn||M.magFilter===xa||M.magFilter===no||M.magFilter===ds||M.minFilter===fn||M.minFilter===xa||M.minFilter===no||M.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,At[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,At[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,At[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Bt[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Bt[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,qt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jn||M.minFilter!==no&&M.minFilter!==ds||M.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $t(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",P));const at=M.source;let dt=d.get(at);dt===void 0&&(dt={},d.set(at,dt));const et=rt(M);if(et!==C.__cacheKey){dt[et]===void 0&&(dt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),dt[et].usedTimes++;const Xt=dt[C.__cacheKey];Xt!==void 0&&(dt[C.__cacheKey].usedTimes--,Xt.usedTimes===0&&T(M)),C.__cacheKey=et,C.__webglTexture=dt[et].texture}return W}function G(C,M,W){let at=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(at=i.TEXTURE_3D);const dt=$t(C,M),et=M.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+W);const Xt=n.get(et);if(et.version!==Xt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);const St=Te.getPrimaries(Te.workingColorSpace),Et=M.colorSpace===Hi?null:Te.getPrimaries(M.colorSpace),re=M.colorSpace===Hi||St===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Mt=v(M.image,!1,s.maxTextureSize);Mt=Wt(M,Mt);const It=r.convert(M.format,M.colorSpace),Jt=r.convert(M.type);let jt=w(M.internalFormat,It,Jt,M.colorSpace,M.isVideoTexture);xt(at,M);let Ot;const pe=M.mipmaps,ne=M.isVideoTexture!==!0,_e=Xt.__version===void 0||dt===!0,z=et.dataReady,wt=U(M,Mt);if(M.isDepthTexture)jt=x(M.format===Br,M.type),_e&&(ne?e.texStorage2D(i.TEXTURE_2D,1,jt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,jt,Mt.width,Mt.height,0,It,Jt,null));else if(M.isDataTexture)if(pe.length>0){ne&&_e&&e.texStorage2D(i.TEXTURE_2D,wt,jt,pe[0].width,pe[0].height);for(let Q=0,lt=pe.length;Q<lt;Q++)Ot=pe[Q],ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ot.width,Ot.height,It,Jt,Ot.data):e.texImage2D(i.TEXTURE_2D,Q,jt,Ot.width,Ot.height,0,It,Jt,Ot.data);M.generateMipmaps=!1}else ne?(_e&&e.texStorage2D(i.TEXTURE_2D,wt,jt,Mt.width,Mt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,It,Jt,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,jt,Mt.width,Mt.height,0,It,Jt,Mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,jt,pe[0].width,pe[0].height,Mt.depth);for(let Q=0,lt=pe.length;Q<lt;Q++)if(Ot=pe[Q],M.format!==Kn)if(It!==null)if(ne){if(z)if(M.layerUpdates.size>0){const Ut=Oh(Ot.width,Ot.height,M.format,M.type);for(const Ct of M.layerUpdates){const ae=Ot.data.subarray(Ct*Ut/Ot.data.BYTES_PER_ELEMENT,(Ct+1)*Ut/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ct,Ot.width,Ot.height,1,It,ae)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ot.width,Ot.height,Mt.depth,It,Ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,jt,Ot.width,Ot.height,Mt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ot.width,Ot.height,Mt.depth,It,Jt,Ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,jt,Ot.width,Ot.height,Mt.depth,0,It,Jt,Ot.data)}else{ne&&_e&&e.texStorage2D(i.TEXTURE_2D,wt,jt,pe[0].width,pe[0].height);for(let Q=0,lt=pe.length;Q<lt;Q++)Ot=pe[Q],M.format!==Kn?It!==null?ne?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ot.width,Ot.height,It,Ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,jt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ot.width,Ot.height,It,Jt,Ot.data):e.texImage2D(i.TEXTURE_2D,Q,jt,Ot.width,Ot.height,0,It,Jt,Ot.data)}else if(M.isDataArrayTexture)if(ne){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,jt,Mt.width,Mt.height,Mt.depth),z)if(M.layerUpdates.size>0){const Q=Oh(Mt.width,Mt.height,M.format,M.type);for(const lt of M.layerUpdates){const Ut=Mt.data.subarray(lt*Q/Mt.data.BYTES_PER_ELEMENT,(lt+1)*Q/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,Mt.width,Mt.height,1,It,Jt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,It,Jt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,Mt.width,Mt.height,Mt.depth,0,It,Jt,Mt.data);else if(M.isData3DTexture)ne?(_e&&e.texStorage3D(i.TEXTURE_3D,wt,jt,Mt.width,Mt.height,Mt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,It,Jt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,jt,Mt.width,Mt.height,Mt.depth,0,It,Jt,Mt.data);else if(M.isFramebufferTexture){if(_e)if(ne)e.texStorage2D(i.TEXTURE_2D,wt,jt,Mt.width,Mt.height);else{let Q=Mt.width,lt=Mt.height;for(let Ut=0;Ut<wt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,jt,Q,lt,0,It,Jt,null),Q>>=1,lt>>=1}}else if(pe.length>0){if(ne&&_e){const Q=Ht(pe[0]);e.texStorage2D(i.TEXTURE_2D,wt,jt,Q.width,Q.height)}for(let Q=0,lt=pe.length;Q<lt;Q++)Ot=pe[Q],ne?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Jt,Ot):e.texImage2D(i.TEXTURE_2D,Q,jt,It,Jt,Ot);M.generateMipmaps=!1}else if(ne){if(_e){const Q=Ht(Mt);e.texStorage2D(i.TEXTURE_2D,wt,jt,Q.width,Q.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Jt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,jt,It,Jt,Mt);g(M)&&p(at),Xt.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function vt(C,M,W){if(M.image.length!==6)return;const at=$t(C,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const et=n.get(dt);if(dt.version!==et.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const Xt=Te.getPrimaries(Te.workingColorSpace),St=M.colorSpace===Hi?null:Te.getPrimaries(M.colorSpace),Et=M.colorSpace===Hi||Xt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const re=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!re&&!Mt?It[lt]=v(M.image[lt],!0,s.maxCubemapSize):It[lt]=Mt?M.image[lt].image:M.image[lt],It[lt]=Wt(M,It[lt]);const Jt=It[0],jt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),pe=w(M.internalFormat,jt,Ot,M.colorSpace),ne=M.isVideoTexture!==!0,_e=et.__version===void 0||at===!0,z=dt.dataReady;let wt=U(M,Jt);xt(i.TEXTURE_CUBE_MAP,M);let Q;if(re){ne&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,pe,Jt.width,Jt.height);for(let lt=0;lt<6;lt++){Q=It[lt].mipmaps;for(let Ut=0;Ut<Q.length;Ut++){const Ct=Q[Ut];M.format!==Kn?jt!==null?ne?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,0,0,Ct.width,Ct.height,jt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,pe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,0,0,Ct.width,Ct.height,jt,Ot,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut,pe,Ct.width,Ct.height,0,jt,Ot,Ct.data)}}}else{if(Q=M.mipmaps,ne&&_e){Q.length>0&&wt++;const lt=Ht(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,pe,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(Mt){ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,jt,Ot,It[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pe,It[lt].width,It[lt].height,0,jt,Ot,It[lt].data);for(let Ut=0;Ut<Q.length;Ut++){const ae=Q[Ut].image[lt].image;ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,0,0,ae.width,ae.height,jt,Ot,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,pe,ae.width,ae.height,0,jt,Ot,ae.data)}}else{ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,jt,Ot,It[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,pe,jt,Ot,It[lt]);for(let Ut=0;Ut<Q.length;Ut++){const Ct=Q[Ut];ne?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,0,0,jt,Ot,Ct.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ut+1,pe,jt,Ot,Ct.image[lt])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),et.__version=dt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Vt(C,M,W,at,dt,et){const Xt=r.convert(W.format,W.colorSpace),St=r.convert(W.type),Et=w(W.internalFormat,Xt,St,W.colorSpace),re=n.get(M),Mt=n.get(W);if(Mt.__renderTarget=M,!re.__hasExternalTextures){const It=Math.max(1,M.width>>et),Jt=Math.max(1,M.height>>et);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,et,Et,It,Jt,M.depth,0,Xt,St,null):e.texImage2D(dt,et,Et,It,Jt,0,Xt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Zt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,Mt.__webglTexture,0,_t(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,Mt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const at=M.depthTexture,dt=at&&at.isDepthTexture?at.type:null,et=x(M.stencilBuffer,dt),Xt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=_t(M);Zt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,et,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,et,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,C)}else{const at=M.textures;for(let dt=0;dt<at.length;dt++){const et=at[dt],Xt=r.convert(et.format,et.colorSpace),St=r.convert(et.type),Et=w(et.internalFormat,Xt,St,et.colorSpace),re=_t(M);W&&Zt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Et,M.width,M.height):Zt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(M.depthTexture);at.__renderTarget=M,(!at.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ot(M.depthTexture,0);const dt=at.__webglTexture,et=_t(M);if(M.depthTexture.format===Or)Zt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(M.depthTexture.format===Br)Zt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function tt(C){const M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),at){const dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=at}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");te(M.__webglFramebuffer,C)}else if(W){M.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[at]),M.__webglDepthbuffer[at]===void 0)M.__webglDepthbuffer[at]=i.createRenderbuffer(),Lt(M.__webglDepthbuffer[at],C,!1);else{const dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Lt(M.__webglDepthbuffer,C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function f(C,M,W){const at=n.get(C);M!==void 0&&Vt(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&tt(C)}function O(C){const M=C.texture,W=n.get(C),at=n.get(M);C.addEventListener("dispose",D);const dt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Xt=dt.length>1;if(Xt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=M.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let St=0;St<6;St++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[St]=[];for(let Et=0;Et<M.mipmaps.length;Et++)W.__webglFramebuffer[St][Et]=i.createFramebuffer()}else W.__webglFramebuffer[St]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let St=0;St<M.mipmaps.length;St++)W.__webglFramebuffer[St]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let St=0,Et=dt.length;St<Et;St++){const re=n.get(dt[St]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Zt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let St=0;St<dt.length;St++){const Et=dt[St];W.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[St]);const re=r.convert(Et.format,Et.colorSpace),Mt=r.convert(Et.type),It=w(Et.internalFormat,re,Mt,Et.colorSpace,C.isXRRenderTarget===!0),Jt=_t(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,It,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,W.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M);for(let St=0;St<6;St++)if(M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)Vt(W.__webglFramebuffer[St][Et],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Et);else Vt(W.__webglFramebuffer[St],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let St=0,Et=dt.length;St<Et;St++){const re=dt[St],Mt=n.get(re);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),xt(i.TEXTURE_2D,re),Vt(W.__webglFramebuffer,C,re,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,at.__webglTexture),xt(St,M),M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)Vt(W.__webglFramebuffer[Et],C,M,i.COLOR_ATTACHMENT0,St,Et);else Vt(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,St,0);g(M)&&p(St),e.unbindTexture()}C.depthBuffer&&tt(C)}function I(C){const M=C.textures;for(let W=0,at=M.length;W<at;W++){const dt=M[W];if(g(dt)){const et=A(C),Xt=n.get(dt).__webglTexture;e.bindTexture(et,Xt),p(et),e.unbindTexture()}}}const $=[],R=[];function yt(C){if(C.samples>0){if(Zt(C)===!1){const M=C.textures,W=C.width,at=C.height;let dt=i.COLOR_BUFFER_BIT;const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(C),St=M.length>1;if(St)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Et]);const re=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,dt,i.NEAREST),l===!0&&($.length=0,R.length=0,$.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(et),R.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Et]);const re=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _t(C){return Math.min(s.maxSamples,C.samples)}function Zt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(C){const M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Wt(C,M){const W=C.colorSpace,at=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==sr&&W!==Hi&&(Te.getTransfer(W)===De?(at!==Kn||dt!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=K,this.setTexture2D=ot,this.setTexture2DArray=it,this.setTexture3D=ht,this.setTextureCube=j,this.rebindTextures=f,this.setupRenderTarget=O,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=Zt}function Jv(i,t){function e(n,s=Hi){let r;const o=Te.getTransfer(s);if(n===Ri)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wd)return i.BYTE;if(n===Td)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Xr)return i.HALF_FLOAT;if(n===Rd)return i.ALPHA;if(n===Cd)return i.RGB;if(n===Kn)return i.RGBA;if(n===Pd)return i.LUMINANCE;if(n===Ld)return i.LUMINANCE_ALPHA;if(n===Or)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===Dd)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===Id)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===ko||n===Ho||n===Go||n===Vo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Dl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===Zl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Jl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ud||n===Ql||n===tc||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`;class tx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xi({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ex extends cr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,_=null;const v=new tx,g=e.getContextAttributes();let p=null,A=null;const w=[],x=[],U=new Ft;let P=null;const D=new In;D.viewport=new Ue;const N=new In;N.viewport=new Ue;const T=[D,N],y=new y0;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let vt=w[G];return vt===void 0&&(vt=new za,w[G]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(G){let vt=w[G];return vt===void 0&&(vt=new za,w[G]=vt),vt.getGripSpace()},this.getHand=function(G){let vt=w[G];return vt===void 0&&(vt=new za,w[G]=vt),vt.getHandSpace()};function q(G){const vt=x.indexOf(G.inputSource);if(vt===-1)return;const Vt=w[vt];Vt!==void 0&&(Vt.update(G.inputSource,G.frame,c||o),Vt.dispatchEvent({type:G.type,data:G.inputSource}))}function rt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ot);for(let G=0;G<w.length;G++){const vt=x[G];vt!==null&&(x[G]=null,w[G].disconnect(vt))}F=null,K=null,v.reset(),t.setRenderTarget(p),m=null,d=null,h=null,s=null,A=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Lt=null,te=null;g.depth&&(te=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=g.stencil?Br:Or,Lt=g.stencil?Fr:_s);const tt={colorFormat:e.RGBA8,depthFormat:te,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new vs(d.textureWidth,d.textureHeight,{format:Kn,type:Ri,depthTexture:new Zd(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new vs(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ot(G){for(let vt=0;vt<G.removed.length;vt++){const Vt=G.removed[vt],Lt=x.indexOf(Vt);Lt>=0&&(x[Lt]=null,w[Lt].disconnect(Vt))}for(let vt=0;vt<G.added.length;vt++){const Vt=G.added[vt];let Lt=x.indexOf(Vt);if(Lt===-1){for(let tt=0;tt<w.length;tt++)if(tt>=x.length){x.push(Vt),Lt=tt;break}else if(x[tt]===null){x[tt]=Vt,Lt=tt;break}if(Lt===-1)break}const te=w[Lt];te&&te.connect(Vt)}}const it=new L,ht=new L;function j(G,vt,Vt){it.setFromMatrixPosition(vt.matrixWorld),ht.setFromMatrixPosition(Vt.matrixWorld);const Lt=it.distanceTo(ht),te=vt.projectionMatrix.elements,tt=Vt.projectionMatrix.elements,f=te[14]/(te[10]-1),O=te[14]/(te[10]+1),I=(te[9]+1)/te[5],$=(te[9]-1)/te[5],R=(te[8]-1)/te[0],yt=(tt[8]+1)/tt[0],_t=f*R,Zt=f*yt,bt=Lt/(-R+yt),Wt=bt*-R;if(vt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Wt),G.translateZ(bt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),te[10]===-1)G.projectionMatrix.copy(vt.projectionMatrix),G.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const Ht=f+bt,C=O+bt,M=_t-Wt,W=Zt+(Lt-Wt),at=I*O/C*Ht,dt=$*O/C*Ht;G.projectionMatrix.makePerspective(M,W,at,dt,Ht,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function At(G,vt){vt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(vt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let vt=G.near,Vt=G.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Vt=v.depthFar)),y.near=N.near=D.near=vt,y.far=N.far=D.far=Vt,(F!==y.near||K!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),F=y.near,K=y.far),D.layers.mask=G.layers.mask|2,N.layers.mask=G.layers.mask|4,y.layers.mask=D.layers.mask|N.layers.mask;const Lt=G.parent,te=y.cameras;At(y,Lt);for(let tt=0;tt<te.length;tt++)At(te[tt],Lt);te.length===2?j(y,D,N):y.projectionMatrix.copy(D.projectionMatrix),Bt(G,y,Lt)};function Bt(G,vt,Vt){Vt===null?G.matrix.copy(vt.matrixWorld):(G.matrix.copy(Vt.matrixWorld),G.matrix.invert(),G.matrix.multiply(vt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(vt.projectionMatrix),G.projectionMatrixInverse.copy(vt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=zr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let qt=null;function xt(G,vt){if(u=vt.getViewerPose(c||o),_=vt,u!==null){const Vt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Lt=!1;Vt.length!==y.cameras.length&&(y.cameras.length=0,Lt=!0);for(let f=0;f<Vt.length;f++){const O=Vt[f];let I=null;if(m!==null)I=m.getViewport(O);else{const R=h.getViewSubImage(d,O);I=R.viewport,f===0&&(t.setRenderTargetTextures(A,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(A))}let $=T[f];$===void 0&&($=new In,$.layers.enable(f),$.viewport=new Ue,T[f]=$),$.matrix.fromArray(O.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(O.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(I.x,I.y,I.width,I.height),f===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Lt===!0&&y.cameras.push($)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const f=h.getDepthInformation(Vt[0]);f&&f.isValid&&f.texture&&v.init(t,f,s.renderState)}}for(let Vt=0;Vt<w.length;Vt++){const Lt=x[Vt],te=w[Vt];Lt!==null&&te!==void 0&&te.update(Lt,vt,c||o)}qt&&qt(G,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),_=null}const $t=new au;$t.setAnimationLoop(xt),this.setAnimationLoop=function(G){qt=G},this.dispose=function(){}}}const is=new ii,nx=new Ne;function ix(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Gd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,w,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===An&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===An&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=t.get(p),w=A.envMap,x=A.envMapRotation;w&&(g.envMap.value=w,is.copy(x),is.x*=-1,is.y*=-1,is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(is)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){const x=w.program;n.uniformBlockBinding(A,x)}function c(A,w){let x=s[A.id];x===void 0&&(_(A),x=u(A),s[A.id]=x,A.addEventListener("dispose",g));const U=w.program;n.updateUBOMapping(A,U);const P=t.render.frame;r[A.id]!==P&&(d(A),r[A.id]=P)}function u(A){const w=h();A.__bindingPointIndex=w;const x=i.createBuffer(),U=A.__size,P=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,U,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,x),x}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const w=s[A.id],x=A.uniforms,U=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,D=x.length;P<D;P++){const N=Array.isArray(x[P])?x[P]:[x[P]];for(let T=0,y=N.length;T<y;T++){const F=N[T];if(m(F,P,T,U)===!0){const K=F.__offset,q=Array.isArray(F.value)?F.value:[F.value];let rt=0;for(let ot=0;ot<q.length;ot++){const it=q[ot],ht=v(it);typeof it=="number"||typeof it=="boolean"?(F.__data[0]=it,i.bufferSubData(i.UNIFORM_BUFFER,K+rt,F.__data)):it.isMatrix3?(F.__data[0]=it.elements[0],F.__data[1]=it.elements[1],F.__data[2]=it.elements[2],F.__data[3]=0,F.__data[4]=it.elements[3],F.__data[5]=it.elements[4],F.__data[6]=it.elements[5],F.__data[7]=0,F.__data[8]=it.elements[6],F.__data[9]=it.elements[7],F.__data[10]=it.elements[8],F.__data[11]=0):(it.toArray(F.__data,rt),rt+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,w,x,U){const P=A.value,D=w+"_"+x;if(U[D]===void 0)return typeof P=="number"||typeof P=="boolean"?U[D]=P:U[D]=P.clone(),!0;{const N=U[D];if(typeof P=="number"||typeof P=="boolean"){if(N!==P)return U[D]=P,!0}else if(N.equals(P)===!1)return N.copy(P),!0}return!1}function _(A){const w=A.uniforms;let x=0;const U=16;for(let D=0,N=w.length;D<N;D++){const T=Array.isArray(w[D])?w[D]:[w[D]];for(let y=0,F=T.length;y<F;y++){const K=T[y],q=Array.isArray(K.value)?K.value:[K.value];for(let rt=0,ot=q.length;rt<ot;rt++){const it=q[rt],ht=v(it),j=x%U,At=j%ht.boundary,Bt=j+At;x+=At,Bt!==0&&U-Bt<ht.storage&&(x+=U-Bt),K.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=x,x+=ht.storage}}}const P=x%U;return P>0&&(x+=U-P),A.__size=x,A.__cache={},this}function v(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function g(A){const w=A.target;w.removeEventListener("dispose",g);const x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class rx{constructor(t={}){const{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let U=!1;this._outputColorSpace=Oe;let P=0,D=0,N=null,T=-1,y=null;const F=new Ue,K=new Ue;let q=null;const rt=new Yt(0);let ot=0,it=e.width,ht=e.height,j=1,At=null,Bt=null;const qt=new Ue(0,0,it,ht),xt=new Ue(0,0,it,ht);let $t=!1;const G=new Tc;let vt=!1,Vt=!1;const Lt=new Ne,te=new Ne,tt=new L,f=new Ue,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let I=!1;function $(){return N===null?j:1}let R=n;function yt(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),R===null){const k="webgl2";if(R=yt(k,S),R===null)throw yt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let _t,Zt,bt,Wt,Ht,C,M,W,at,dt,et,Xt,St,Et,re,Mt,It,Jt,jt,Ot,pe,ne,_e,z;function wt(){_t=new m_(R),_t.init(),ne=new Jv(R,_t),Zt=new l_(R,_t,t,ne),bt=new $v(R,_t),Zt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),Wt=new v_(R),Ht=new Fv,C=new Kv(R,_t,bt,Ht,Zt,ne,Wt),M=new h_(x),W=new p_(x),at=new b0(R),_e=new o_(R,at),dt=new g_(R,at,Wt,_e),et=new M_(R,dt,at,Wt),jt=new x_(R,Zt,C),Mt=new c_(Ht),Xt=new Nv(x,M,W,_t,Zt,_e,Mt),St=new ix(x,Ht),Et=new Bv,re=new Wv(_t),Jt=new r_(x,M,W,bt,et,m,l),It=new qv(x,et,Zt),z=new sx(R,Wt,Zt,bt),Ot=new a_(R,_t,Wt),pe=new __(R,_t,Wt),Wt.programs=Xt.programs,x.capabilities=Zt,x.extensions=_t,x.properties=Ht,x.renderLists=Et,x.shadowMap=It,x.state=bt,x.info=Wt}wt();const Q=new ex(x,R);this.xr=Q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=_t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=_t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(it,ht,!1))},this.getSize=function(S){return S.set(it,ht)},this.setSize=function(S,k,X=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=S,ht=k,e.width=Math.floor(S*j),e.height=Math.floor(k*j),X===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(it*j,ht*j).floor()},this.setDrawingBufferSize=function(S,k,X){it=S,ht=k,j=X,e.width=Math.floor(S*X),e.height=Math.floor(k*X),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(F)},this.getViewport=function(S){return S.copy(qt)},this.setViewport=function(S,k,X,Y){S.isVector4?qt.set(S.x,S.y,S.z,S.w):qt.set(S,k,X,Y),bt.viewport(F.copy(qt).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(xt)},this.setScissor=function(S,k,X,Y){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,k,X,Y),bt.scissor(K.copy(xt).multiplyScalar(j).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(S){bt.setScissorTest($t=S)},this.setOpaqueSort=function(S){At=S},this.setTransparentSort=function(S){Bt=S},this.getClearColor=function(S){return S.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,X=!0){let Y=0;if(S){let H=!1;if(N!==null){const ft=N.texture.format;H=ft===Mc||ft===xc||ft===vc}if(H){const ft=N.texture.type,Pt=ft===Ri||ft===_s||ft===Nr||ft===Fr||ft===gc||ft===_c,zt=Jt.getClearColor(),Gt=Jt.getClearAlpha(),ie=zt.r,ee=zt.g,Kt=zt.b;Pt?(_[0]=ie,_[1]=ee,_[2]=Kt,_[3]=Gt,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=ie,v[1]=ee,v[2]=Kt,v[3]=Gt,R.clearBufferiv(R.COLOR,0,v))}else Y|=R.COLOR_BUFFER_BIT}k&&(Y|=R.DEPTH_BUFFER_BIT),X&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt.dispose(),Et.dispose(),re.dispose(),Ht.dispose(),M.dispose(),W.dispose(),et.dispose(),_e.dispose(),z.dispose(),Xt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ys),Q.removeEventListener("sessionend",Ss),pt.stop()};function lt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const S=Wt.autoReset,k=It.enabled,X=It.autoUpdate,Y=It.needsUpdate,H=It.type;wt(),Wt.autoReset=S,It.enabled=k,It.autoUpdate=X,It.needsUpdate=Y,It.type=H}function Ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ae(S){const k=S.target;k.removeEventListener("dispose",ae),Be(k)}function Be(S){Xe(S),Ht.remove(S)}function Xe(S){const k=Ht.get(S).programs;k!==void 0&&(k.forEach(function(X){Xt.releaseProgram(X)}),S.isShaderMaterial&&Xt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,X,Y,H,ft){k===null&&(k=O);const Pt=H.isMesh&&H.matrixWorld.determinant()<0,zt=Ji(S,k,X,Y,H);bt.setMaterial(Y,Pt);let Gt=X.index,ie=1;if(Y.wireframe===!0){if(Gt=dt.getWireframeAttribute(X),Gt===void 0)return;ie=2}const ee=X.drawRange,Kt=X.attributes.position;let me=ee.start*ie,be=(ee.start+ee.count)*ie;ft!==null&&(me=Math.max(me,ft.start*ie),be=Math.min(be,(ft.start+ft.count)*ie)),Gt!==null?(me=Math.max(me,0),be=Math.min(be,Gt.count)):Kt!=null&&(me=Math.max(me,0),be=Math.min(be,Kt.count));const He=be-me;if(He<0||He===1/0)return;_e.setup(H,Y,zt,X,Gt);let ze,Se=Ot;if(Gt!==null&&(ze=at.get(Gt),Se=pe,Se.setIndex(ze)),H.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*$()),Se.setMode(R.LINES)):Se.setMode(R.TRIANGLES);else if(H.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),bt.setLineWidth(Qt*$()),H.isLineSegments?Se.setMode(R.LINES):H.isLineLoop?Se.setMode(R.LINE_LOOP):Se.setMode(R.LINE_STRIP)}else H.isPoints?Se.setMode(R.POINTS):H.isSprite&&Se.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Qt=H._multiDrawStarts,ke=H._multiDrawCounts,ge=H._multiDrawCount,wn=Gt?at.get(Gt).bytesPerElement:1,li=Ht.get(Y).currentProgram.getUniforms();for(let gn=0;gn<ge;gn++)li.setValue(R,"_gl_DrawID",gn),Se.render(Qt[gn]/wn,ke[gn])}else if(H.isInstancedMesh)Se.renderInstances(me,He,H.count);else if(X.isInstancedBufferGeometry){const Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ke=Math.min(X.instanceCount,Qt);Se.renderInstances(me,He,ke)}else Se.render(me,He)};function Ee(S,k,X){S.transparent===!0&&S.side===En&&S.forceSinglePass===!1?(S.side=An,S.needsUpdate=!0,oi(S,k,X),S.side=Wi,S.needsUpdate=!0,oi(S,k,X),S.side=En):oi(S,k,X)}this.compile=function(S,k,X=null){X===null&&(X=S),p=re.get(X),p.init(k),w.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ft=H.material;if(ft)if(Array.isArray(ft))for(let Pt=0;Pt<ft.length;Pt++){const zt=ft[Pt];Ee(zt,X,H),Y.add(zt)}else Ee(ft,X,H),Y.add(ft)}),p=w.pop(),Y},this.compileAsync=function(S,k,X=null){const Y=this.compile(S,k,X);return new Promise(H=>{function ft(){if(Y.forEach(function(Pt){Ht.get(Pt).currentProgram.isReady()&&Y.delete(Pt)}),Y.size===0){H(S);return}setTimeout(ft,10)}_t.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let an=null;function Cn(S){an&&an(S)}function ys(){pt.stop()}function Ss(){pt.start()}const pt=new au;pt.setAnimationLoop(Cn),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(S){an=S,Q.setAnimationLoop(S),S===null?pt.stop():pt.start()},Q.addEventListener("sessionstart",ys),Q.addEventListener("sessionend",Ss),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(k),k=Q.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,k,N),p=re.get(S,w.length),p.init(k),w.push(p),te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G.setFromProjectionMatrix(te),Vt=this.localClippingEnabled,vt=Mt.init(this.clippingPlanes,Vt),g=Et.get(S,A.length),g.init(),A.push(g),Q.enabled===!0&&Q.isPresenting===!0){const ft=x.xr.getDepthSensingMesh();ft!==null&&qi(ft,k,-1/0,x.sortObjects)}qi(S,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(At,Bt),I=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,I&&Jt.addToRenderList(g,S),this.info.render.frame++,vt===!0&&Mt.beginShadows();const X=p.state.shadowsArray;It.render(X,S,k),vt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,H=g.transmissive;if(p.setupLights(),k.isArrayCamera){const ft=k.cameras;if(H.length>0)for(let Pt=0,zt=ft.length;Pt<zt;Pt++){const Gt=ft[Pt];ln(Y,H,S,Gt)}I&&Jt.render(S);for(let Pt=0,zt=ft.length;Pt<zt;Pt++){const Gt=ft[Pt];ri(g,S,Gt,Gt.viewport)}}else H.length>0&&ln(Y,H,S,k),I&&Jt.render(S),ri(g,S,k);N!==null&&D===0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(x,S,k),_e.resetDefaultState(),T=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],vt===!0&&Mt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function qi(S,k,X,Y){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){Y&&f.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);const Pt=et.update(S),zt=S.material;zt.visible&&g.push(S,Pt,zt,X,f.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){const Pt=et.update(S),zt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),f.copy(S.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),f.copy(Pt.boundingSphere.center)),f.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(zt)){const Gt=Pt.groups;for(let ie=0,ee=Gt.length;ie<ee;ie++){const Kt=Gt[ie],me=zt[Kt.materialIndex];me&&me.visible&&g.push(S,Pt,me,X,f.z,Kt)}}else zt.visible&&g.push(S,Pt,zt,X,f.z,null)}}const ft=S.children;for(let Pt=0,zt=ft.length;Pt<zt;Pt++)qi(ft[Pt],k,X,Y)}function ri(S,k,X,Y){const H=S.opaque,ft=S.transmissive,Pt=S.transparent;p.setupLightsView(X),vt===!0&&Mt.setGlobalState(x.clippingPlanes,X),Y&&bt.viewport(F.copy(Y)),H.length>0&&bn(H,k,X),ft.length>0&&bn(ft,k,X),Pt.length>0&&bn(Pt,k,X),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function ln(S,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new vs(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Xr:Ri,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const ft=p.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||F;ft.setSize(Pt.z*x.transmissionResolutionScale,Pt.w*x.transmissionResolutionScale);const zt=x.getRenderTarget();x.setRenderTarget(ft),x.getClearColor(rt),ot=x.getClearAlpha(),ot<1&&x.setClearColor(16777215,.5),x.clear(),I&&Jt.render(X);const Gt=x.toneMapping;x.toneMapping=Vi;const ie=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),vt===!0&&Mt.setGlobalState(x.clippingPlanes,Y),bn(S,X,Y),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),_t.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Kt=0,me=k.length;Kt<me;Kt++){const be=k[Kt],He=be.object,ze=be.geometry,Se=be.material,Qt=be.group;if(Se.side===En&&He.layers.test(Y.layers)){const ke=Se.side;Se.side=An,Se.needsUpdate=!0,Zi(He,X,Y,ze,Se,Qt),Se.side=ke,Se.needsUpdate=!0,ee=!0}}ee===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}x.setRenderTarget(zt),x.setClearColor(rt,ot),ie!==void 0&&(Y.viewport=ie),x.toneMapping=Gt}function bn(S,k,X){const Y=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ft=S.length;H<ft;H++){const Pt=S[H],zt=Pt.object,Gt=Pt.geometry,ie=Pt.group;let ee=Pt.material;ee.allowOverride===!0&&Y!==null&&(ee=Y),zt.layers.test(X.layers)&&Zi(zt,k,X,Gt,ee,ie)}}function Zi(S,k,X,Y,H,ft){S.onBeforeRender(x,k,X,Y,H,ft),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(x,k,X,Y,S,ft),H.transparent===!0&&H.side===En&&H.forceSinglePass===!1?(H.side=An,H.needsUpdate=!0,x.renderBufferDirect(X,k,Y,H,S,ft),H.side=Wi,H.needsUpdate=!0,x.renderBufferDirect(X,k,Y,H,S,ft),H.side=En):x.renderBufferDirect(X,k,Y,H,S,ft),S.onAfterRender(x,k,X,Y,H,ft)}function oi(S,k,X){k.isScene!==!0&&(k=O);const Y=Ht.get(S),H=p.state.lights,ft=p.state.shadowsArray,Pt=H.state.version,zt=Xt.getParameters(S,H.state,ft,k,X),Gt=Xt.getProgramCacheKey(zt);let ie=Y.programs;Y.environment=S.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(S.isMeshStandardMaterial?W:M).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,ie===void 0&&(S.addEventListener("dispose",ae),ie=new Map,Y.programs=ie);let ee=ie.get(Gt);if(ee!==void 0){if(Y.currentProgram===ee&&Y.lightsStateVersion===Pt)return Ki(S,zt),ee}else zt.uniforms=Xt.getUniforms(S),S.onBeforeCompile(zt,x),ee=Xt.acquireProgram(zt,Gt),ie.set(Gt,ee),Y.uniforms=zt.uniforms;const Kt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),Ki(S,zt),Y.needsLights=cn(S),Y.lightsStateVersion=Pt,Y.needsLights&&(Kt.ambientLightColor.value=H.state.ambient,Kt.lightProbe.value=H.state.probe,Kt.directionalLights.value=H.state.directional,Kt.directionalLightShadows.value=H.state.directionalShadow,Kt.spotLights.value=H.state.spot,Kt.spotLightShadows.value=H.state.spotShadow,Kt.rectAreaLights.value=H.state.rectArea,Kt.ltc_1.value=H.state.rectAreaLTC1,Kt.ltc_2.value=H.state.rectAreaLTC2,Kt.pointLights.value=H.state.point,Kt.pointLightShadows.value=H.state.pointShadow,Kt.hemisphereLights.value=H.state.hemi,Kt.directionalShadowMap.value=H.state.directionalShadowMap,Kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Kt.spotShadowMap.value=H.state.spotShadowMap,Kt.spotLightMatrix.value=H.state.spotLightMatrix,Kt.spotLightMap.value=H.state.spotLightMap,Kt.pointShadowMap.value=H.state.pointShadowMap,Kt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=ee,Y.uniformsList=null,ee}function $i(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=Yo.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ki(S,k){const X=Ht.get(S);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Ji(S,k,X,Y,H){k.isScene!==!0&&(k=O),C.resetTextureUnits();const ft=k.fog,Pt=Y.isMeshStandardMaterial?k.environment:null,zt=N===null?x.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:sr,Gt=(Y.isMeshStandardMaterial?W:M).get(Y.envMap||Pt),ie=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Kt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,be=!!X.morphAttributes.color;let He=Vi;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(He=x.toneMapping);const ze=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Se=ze!==void 0?ze.length:0,Qt=Ht.get(Y),ke=p.state.lights;if(vt===!0&&(Vt===!0||S!==y)){const Je=S===y&&Y.id===T;Mt.setState(Y,S,Je)}let ge=!1;Y.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ke.state.version||Qt.outputColorSpace!==zt||H.isBatchedMesh&&Qt.batching===!1||!H.isBatchedMesh&&Qt.batching===!0||H.isBatchedMesh&&Qt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Qt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Qt.instancing===!1||!H.isInstancedMesh&&Qt.instancing===!0||H.isSkinnedMesh&&Qt.skinning===!1||!H.isSkinnedMesh&&Qt.skinning===!0||H.isInstancedMesh&&Qt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Qt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Qt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Qt.instancingMorph===!1&&H.morphTexture!==null||Qt.envMap!==Gt||Y.fog===!0&&Qt.fog!==ft||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Mt.numPlanes||Qt.numIntersection!==Mt.numIntersection)||Qt.vertexAlphas!==ie||Qt.vertexTangents!==ee||Qt.morphTargets!==Kt||Qt.morphNormals!==me||Qt.morphColors!==be||Qt.toneMapping!==He||Qt.morphTargetsCount!==Se)&&(ge=!0):(ge=!0,Qt.__version=Y.version);let wn=Qt.currentProgram;ge===!0&&(wn=oi(Y,k,H));let li=!1,gn=!1,ci=!1;const Ae=wn.getUniforms(),_n=Qt.uniforms;if(bt.useProgram(wn.program)&&(li=!0,gn=!0,ci=!0),Y.id!==T&&(T=Y.id,gn=!0),li||y!==S){bt.buffers.depth.getReversed()?(Lt.copy(S.projectionMatrix),tp(Lt),ep(Lt),Ae.setValue(R,"projectionMatrix",Lt)):Ae.setValue(R,"projectionMatrix",S.projectionMatrix),Ae.setValue(R,"viewMatrix",S.matrixWorldInverse);const en=Ae.map.cameraPosition;en!==void 0&&en.setValue(R,tt.setFromMatrixPosition(S.matrixWorld)),Zt.logarithmicDepthBuffer&&Ae.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,gn=!0,ci=!0)}if(H.isSkinnedMesh){Ae.setOptional(R,H,"bindMatrix"),Ae.setOptional(R,H,"bindMatrixInverse");const Je=H.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(R,"boneTexture",Je.boneTexture,C))}H.isBatchedMesh&&(Ae.setOptional(R,H,"batchingTexture"),Ae.setValue(R,"batchingTexture",H._matricesTexture,C),Ae.setOptional(R,H,"batchingIdTexture"),Ae.setValue(R,"batchingIdTexture",H._indirectTexture,C),Ae.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&Ae.setValue(R,"batchingColorTexture",H._colorsTexture,C));const Tn=X.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&jt.update(H,X,wn),(gn||Qt.receiveShadow!==H.receiveShadow)&&(Qt.receiveShadow=H.receiveShadow,Ae.setValue(R,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(_n.envMap.value=Gt,_n.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(_n.envMapIntensity.value=k.environmentIntensity),gn&&(Ae.setValue(R,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&ai(_n,ci),ft&&Y.fog===!0&&St.refreshFogUniforms(_n,ft),St.refreshMaterialUniforms(_n,Y,j,ht,p.state.transmissionRenderTarget[S.id]),Yo.upload(R,$i(Qt),_n,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Yo.upload(R,$i(Qt),_n,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(R,"center",H.center),Ae.setValue(R,"modelViewMatrix",H.modelViewMatrix),Ae.setValue(R,"normalMatrix",H.normalMatrix),Ae.setValue(R,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Je=Y.uniformsGroups;for(let en=0,ur=Je.length;en<ur;en++){const hi=Je[en];z.update(hi,wn),z.bind(hi,wn)}}return wn}function ai(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function cn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,k,X){const Y=Ht.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=k,Ht.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){const X=Ht.get(S);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};const Es=R.createFramebuffer();this.setRenderTarget=function(S,k=0,X=0){N=S,P=k,D=X;let Y=!0,H=null,ft=!1,Pt=!1;if(S){const Gt=Ht.get(S);if(Gt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(Gt.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Gt.__hasExternalTextures)C.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Kt=S.depthTexture;if(Gt.__boundDepthTexture!==Kt){if(Kt!==null&&Ht.has(Kt)&&(S.width!==Kt.image.width||S.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const ie=S.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Pt=!0);const ee=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ee[k])?H=ee[k][X]:H=ee[k],ft=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?H=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(ee)?H=ee[X]:H=ee,F.copy(S.viewport),K.copy(S.scissor),q=S.scissorTest}else F.copy(qt).multiplyScalar(j).floor(),K.copy(xt).multiplyScalar(j).floor(),q=$t;if(X!==0&&(H=Es),bt.bindFramebuffer(R.FRAMEBUFFER,H)&&Y&&bt.drawBuffers(S,H),bt.viewport(F),bt.scissor(K),bt.setScissorTest(q),ft){const Gt=Ht.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Gt.__webglTexture,X)}else if(Pt){const Gt=Ht.get(S.texture),ie=k;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gt.__webglTexture,X,ie)}else if(S!==null&&X!==0){const Gt=Ht.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gt.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(S,k,X,Y,H,ft,Pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){bt.bindFramebuffer(R.FRAMEBUFFER,zt);try{const Gt=S.texture,ie=Gt.format,ee=Gt.type;if(!Zt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Y&&X>=0&&X<=S.height-H&&R.readPixels(k,X,Y,H,ne.convert(ie),ne.convert(ee),ft)}finally{const Gt=N!==null?Ht.get(N).__webglFramebuffer:null;bt.bindFramebuffer(R.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,k,X,Y,H,ft,Pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt)if(k>=0&&k<=S.width-Y&&X>=0&&X<=S.height-H){bt.bindFramebuffer(R.FRAMEBUFFER,zt);const Gt=S.texture,ie=Gt.format,ee=Gt.type;if(!Zt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Kt),R.bufferData(R.PIXEL_PACK_BUFFER,ft.byteLength,R.STREAM_READ),R.readPixels(k,X,Y,H,ne.convert(ie),ne.convert(ee),0);const me=N!==null?Ht.get(N).__webglFramebuffer:null;bt.bindFramebuffer(R.FRAMEBUFFER,me);const be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Qf(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Kt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ft),R.deleteBuffer(Kt),R.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,X=0){const Y=Math.pow(2,-X),H=Math.floor(S.image.width*Y),ft=Math.floor(S.image.height*Y),Pt=k!==null?k.x:0,zt=k!==null?k.y:0;C.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Pt,zt,H,ft),bt.unbindTexture()};const dr=R.createFramebuffer(),Kr=R.createFramebuffer();this.copyTextureToTexture=function(S,k,X=null,Y=null,H=0,ft=null){ft===null&&(H!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=H,H=0):ft=0);let Pt,zt,Gt,ie,ee,Kt,me,be,He;const ze=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(X!==null)Pt=X.max.x-X.min.x,zt=X.max.y-X.min.y,Gt=X.isBox3?X.max.z-X.min.z:1,ie=X.min.x,ee=X.min.y,Kt=X.isBox3?X.min.z:0;else{const Tn=Math.pow(2,-H);Pt=Math.floor(ze.width*Tn),zt=Math.floor(ze.height*Tn),S.isDataArrayTexture?Gt=ze.depth:S.isData3DTexture?Gt=Math.floor(ze.depth*Tn):Gt=1,ie=0,ee=0,Kt=0}Y!==null?(me=Y.x,be=Y.y,He=Y.z):(me=0,be=0,He=0);const Se=ne.convert(k.format),Qt=ne.convert(k.type);let ke;k.isData3DTexture?(C.setTexture3D(k,0),ke=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),ke=R.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),ke=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);const ge=R.getParameter(R.UNPACK_ROW_LENGTH),wn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),li=R.getParameter(R.UNPACK_SKIP_PIXELS),gn=R.getParameter(R.UNPACK_SKIP_ROWS),ci=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ze.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ze.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ie),R.pixelStorei(R.UNPACK_SKIP_ROWS,ee),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Kt);const Ae=S.isDataArrayTexture||S.isData3DTexture,_n=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const Tn=Ht.get(S),Je=Ht.get(k),en=Ht.get(Tn.__renderTarget),ur=Ht.get(Je.__renderTarget);bt.bindFramebuffer(R.READ_FRAMEBUFFER,en.__webglFramebuffer),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let hi=0;hi<Gt;hi++)Ae&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,H,Kt+hi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.get(k).__webglTexture,ft,He+hi)),R.blitFramebuffer(ie,ee,Pt,zt,me,be,Pt,zt,R.DEPTH_BUFFER_BIT,R.NEAREST);bt.bindFramebuffer(R.READ_FRAMEBUFFER,null),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Ht.has(S)){const Tn=Ht.get(S),Je=Ht.get(k);bt.bindFramebuffer(R.READ_FRAMEBUFFER,dr),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Kr);for(let en=0;en<Gt;en++)Ae?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Tn.__webglTexture,H,Kt+en):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Tn.__webglTexture,H),_n?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,ft,He+en):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,ft),H!==0?R.blitFramebuffer(ie,ee,Pt,zt,me,be,Pt,zt,R.COLOR_BUFFER_BIT,R.NEAREST):_n?R.copyTexSubImage3D(ke,ft,me,be,He+en,ie,ee,Pt,zt):R.copyTexSubImage2D(ke,ft,me,be,ie,ee,Pt,zt);bt.bindFramebuffer(R.READ_FRAMEBUFFER,null),bt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _n?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(ke,ft,me,be,He,Pt,zt,Gt,Se,Qt,ze.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(ke,ft,me,be,He,Pt,zt,Gt,Se,ze.data):R.texSubImage3D(ke,ft,me,be,He,Pt,zt,Gt,Se,Qt,ze):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ft,me,be,Pt,zt,Se,Qt,ze.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ft,me,be,ze.width,ze.height,Se,ze.data):R.texSubImage2D(R.TEXTURE_2D,ft,me,be,Pt,zt,Se,Qt,ze);R.pixelStorei(R.UNPACK_ROW_LENGTH,ge),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,wn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,li),R.pixelStorei(R.UNPACK_SKIP_ROWS,gn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ci),ft===0&&k.generateMipmaps&&R.generateMipmap(ke),bt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,X=null,Y=null,H=0){return Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,X,Y,H)},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),bt.unbindTexture()},this.resetState=function(){P=0,D=0,N=null,bt.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}function ld(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function de(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function ve(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(o,a,2,o,a,l),u=n()>.45;c.addColorStop(0,u?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function xe(i,t=1,e=1,n=!1){const s=new Xs(i);return s.colorSpace=Oe,s.wrapS=n?$n:gs,s.wrapT=n?$n:gs,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function el(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function ox(){const i=ld(4219),t=(()=>{const[tt,f]=de(256,256);f.fillStyle="#8E3B2E",f.fillRect(0,0,256,256);const O=8,I=256/O;for(let $=0;$<O;$++){const R=(i()-.5)*18;f.fillStyle=`rgb(${142+R}, ${59+R*.45}, ${46+R*.35})`,f.fillRect($*I,0,I-1,256),f.strokeStyle="rgba(54, 18, 12, 0.24)",f.lineWidth=1.1;for(let yt=0;yt<6;yt++){const _t=$*I+3+i()*(I-6);f.beginPath(),f.moveTo(_t,0),f.bezierCurveTo(_t+(i()-.5)*4,85,_t+(i()-.5)*4,170,_t,256),f.stroke()}f.fillStyle="rgba(42, 16, 12, 0.55)",f.fillRect($*I+I-2,0,2,256)}return ve(f,256,256,i,.08),xe(tt,2,1)})(),e=(()=>{const[tt,f]=de(256,256);f.fillStyle="#C9BCA6",f.fillRect(0,0,256,256);for(let O=0;O<28;O++){const I=i()*256,$=i()*256,R=16+i()*48,yt=f.createRadialGradient(I,$,2,I,$,R);yt.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),yt.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=yt,f.fillRect(0,0,256,256)}f.strokeStyle="rgba(84, 68, 52, 0.36)",f.lineWidth=1.1;for(let O=0;O<6;O++){let I=i()*256,$=i()*200;f.beginPath(),f.moveTo(I,$);for(let R=0;R<5;R++)I+=(i()-.5)*22,$+=8+i()*16,f.lineTo(I,$);f.stroke()}return f.fillStyle="#735C44",f.fillRect(0,236,256,20),ve(f,256,256,i,.11),xe(tt,2,1)})(),n=(()=>{const[tt,f]=de(256,256),O=f.createLinearGradient(0,0,0,256);return O.addColorStop(0,"#F0E4CE"),O.addColorStop(1,"#E2D2B4"),f.fillStyle=O,f.fillRect(0,0,256,256),f.fillStyle="#7D5C3C",f.fillRect(0,230,256,26),f.fillStyle="rgba(46, 30, 16, 0.4)",f.fillRect(0,229,256,2),ve(f,256,256,i,.08),xe(tt,2,1)})(),s=(()=>{const[tt,f]=de(512,512);f.fillStyle="#8F7B64",f.fillRect(0,0,512,512);const O=10,I=512/O;for(let $=0;$<O;$++){const R=$*I,yt=(i()-.5)*18;f.fillStyle=`rgb(${142+yt}, ${122+yt*.8}, ${98+yt*.6})`,f.fillRect(0,R,512,I-1),f.fillStyle="rgba(54, 42, 30, 0.5)",f.fillRect(0,R+I-2,512,2)}for(let $=0;$<36;$++){const R=i()*512,yt=i()*512,_t=18+i()*52,Zt=f.createRadialGradient(R,yt,2,R,yt,_t);Zt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Zt.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=Zt,f.fillRect(0,0,512,512)}return ve(f,512,512,i,.1),xe(tt,2,2)})(),r=(()=>{const[tt,f]=de(256,128);f.fillStyle="#7C8E6E",f.fillRect(0,0,256,128);for(let O=0;O<3;O++){const I=10+O*82;f.fillStyle="#6B7D5E",f.fillRect(I,14,72,98),f.strokeStyle="#DFC89E",f.lineWidth=3,f.strokeRect(I+4,18,64,90),f.fillStyle="#D4A14E",f.beginPath(),f.moveTo(I+36,52),f.lineTo(I+44,63),f.lineTo(I+36,74),f.lineTo(I+28,63),f.closePath(),f.fill(),f.fillStyle="#523620",f.beginPath(),f.arc(I+60,62,4,0,Math.PI*2),f.fill()}return ve(f,256,128,i,.08),xe(tt,1,1,!0)})(),o=(()=>{const[tt,f]=de(256,128);f.fillStyle="#5B3E26",f.fillRect(0,0,256,128);const O=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let I=0;I<2;I++){const $=I===0?58:118;f.fillStyle="#7A5434",f.fillRect(6,$,244,8);let R=12;for(;R<236;){const yt=10+Math.floor(i()*11),_t=32+Math.floor(i()*16);f.fillStyle=O[Math.floor(i()*O.length)],f.fillRect(R,$-_t,yt-1,_t),f.strokeStyle="rgba(34, 22, 12, 0.5)",f.strokeRect(R,$-_t,yt-1,_t),R+=yt+1}}return ve(f,256,128,i,.07),xe(tt,1,1,!0)})(),a=(()=>{const[tt,f]=de(256,256);f.fillStyle="#F0E5CE",f.fillRect(0,0,256,256);const O=32;for(let I=0;I<256;I+=O){f.fillStyle="rgba(132, 149, 108, 0.26)",f.fillRect(I+4,0,12,176),f.fillStyle="rgba(196, 152, 86, 0.24)",f.fillRect(I+19,0,4,176);for(let $=18;$<168;$+=36)f.strokeStyle="rgba(92, 110, 68, 0.58)",f.lineWidth=1.4,f.beginPath(),f.moveTo(I+26,$+12),f.quadraticCurveTo(I+29,$,I+26,$-10),f.stroke(),f.fillStyle="rgba(104, 124, 74, 0.62)",f.beginPath(),f.ellipse(I+23,$+2,3.2,1.8,-.5,0,Math.PI*2),f.ellipse(I+29,$-3,3.2,1.8,.5,0,Math.PI*2),f.fill(),f.fillStyle="rgba(162, 68, 52, 0.72)",f.beginPath(),f.arc(I+26,$-10,2.2,0,Math.PI*2),f.fill()}return el(f,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),ve(f,256,256,i,.07),xe(tt,2,1)})(),l=(()=>{const[tt,f]=de(256,256);f.fillStyle="#EFE4CF",f.fillRect(0,0,256,256),f.strokeStyle="rgba(108, 132, 148, 0.22)",f.lineWidth=1.4;for(let $=-256;$<512;$+=42)f.beginPath(),f.moveTo($,0),f.lineTo($+176,176),f.moveTo($+176,0),f.lineTo($,176),f.stroke();const O=6,I=4;for(let $=0;$<I;$++)for(let R=0;R<O;R++){const yt=(R+$%2*.5)*(256/O),_t=20+$*40;f.fillStyle="rgba(112, 130, 84, 0.65)",f.beginPath(),f.ellipse(yt-6,_t+4,5,2.5,-.5,0,Math.PI*2),f.ellipse(yt+6,_t+4,5,2.5,.5,0,Math.PI*2),f.fill();const Zt=($+R)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";f.fillStyle=Zt;for(let bt=0;bt<5;bt++){const Wt=bt/5*Math.PI*2;f.beginPath(),f.arc(yt+Math.cos(Wt)*4.2,_t+Math.sin(Wt)*4.2,2.8,0,Math.PI*2),f.fill()}f.fillStyle="#D8A852",f.beginPath(),f.arc(yt,_t,2.4,0,Math.PI*2),f.fill()}return el(f,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),ve(f,256,256,i,.07),xe(tt,2,1)})(),c=(()=>{const[tt,f]=de(256,256);f.fillStyle="#B89266",f.fillRect(0,0,256,256);const O=8,I=256/O;for(let $=0;$<O;$++){const R=(i()-.5)*22;f.fillStyle=`rgb(${182+R}, ${144+R*.8}, ${100+R*.6})`,f.fillRect($*I,0,I-1,256),f.strokeStyle="rgba(72, 46, 22, 0.25)",f.lineWidth=1.1;for(let yt=0;yt<6;yt++){const _t=$*I+4+i()*(I-8);f.beginPath(),f.moveTo(_t,0),f.quadraticCurveTo(_t+(i()-.5)*5,128,_t,256),f.stroke()}i()>.5&&(f.fillStyle="rgba(74, 46, 22, 0.38)",f.beginPath(),f.ellipse($*I+I*.5,40+i()*170,3.5,6,0,0,Math.PI*2),f.fill()),f.fillStyle="rgba(54, 34, 16, 0.52)",f.fillRect($*I+I-2,0,2,256)}return f.fillStyle="#624328",f.fillRect(0,232,256,24),ve(f,256,256,i,.08),xe(tt,2,1)})(),u=(()=>{const[tt,f]=de(256,256);f.fillStyle="#ECDDC2",f.fillRect(0,0,256,256);for(let O=16;O<170;O+=32)for(let I=16;I<256;I+=32)f.strokeStyle="rgba(154, 114, 62, 0.38)",f.lineWidth=1.4,f.beginPath(),f.moveTo(I,O-10),f.lineTo(I+10,O),f.lineTo(I,O+10),f.lineTo(I-10,O),f.closePath(),f.stroke(),f.fillStyle="rgba(148, 72, 54, 0.45)",f.beginPath(),f.arc(I,O,2.5,0,Math.PI*2),f.fill();return el(f,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),ve(f,256,256,i,.07),xe(tt,2,1)})(),h=(()=>{const[tt,f]=de(512,512);f.fillStyle="#B48A5E",f.fillRect(0,0,512,512);const O=10,I=512/O;for(let $=0;$<O;$++){const R=$*I,yt=(i()-.5)*20;f.fillStyle=`rgb(${178+yt}, ${136+yt*.8}, ${92+yt*.6})`,f.fillRect(0,R,512,I-1);const _t=60+i()*390;f.fillStyle="rgba(62, 38, 18, 0.48)",f.fillRect(_t,R,2,I),f.strokeStyle="rgba(84, 54, 28, 0.2)",f.lineWidth=1.2;for(let Zt=0;Zt<5;Zt++){const bt=R+6+i()*(I-12);f.beginPath(),f.moveTo(0,bt),f.quadraticCurveTo(256,bt+(i()-.5)*6,512,bt),f.stroke()}i()>.55&&(f.fillStyle="rgba(82, 50, 24, 0.36)",f.beginPath(),f.ellipse(40+i()*430,R+I*.5,6,3,0,0,Math.PI*2),f.fill()),f.fillStyle="rgba(58, 36, 18, 0.5)",f.fillRect(0,R+I-2,512,2)}return ve(f,512,512,i,.08),xe(tt,3,2)})();function d(tt){return(tt+34)/68*1024}function m(tt){return(tt+29)/58*1024}function _(tt){const[f,O]=de(1024,1024),I=ld(tt?9921:7713);O.fillStyle=tt?"#E4ECF0":"#6E804B",O.fillRect(0,0,1024,1024);for(let R=0;R<120;R++){const yt=I()*1024,_t=I()*1024,Zt=45+I()*135,bt=O.createRadialGradient(yt,_t,4,yt,_t,Zt);if(tt){const Wt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];bt.addColorStop(0,Wt[Math.floor(I()*Wt.length)])}else{const Wt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];bt.addColorStop(0,Wt[Math.floor(I()*Wt.length)])}bt.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=bt,O.fillRect(0,0,1024,1024)}function $(R,yt,_t,Zt,bt=.92){O.save(),O.translate(d(R),m(yt)),O.scale(1,Zt/_t*(68/58));const Wt=_t/68*1024,Ht=O.createRadialGradient(0,0,Wt*.38,0,0,Wt);tt?(Ht.addColorStop(0,`rgba(206, 212, 214, ${bt})`),Ht.addColorStop(.72,`rgba(216, 222, 226, ${bt*.72})`),Ht.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ht.addColorStop(0,`rgba(192, 170, 138, ${bt})`),Ht.addColorStop(.7,`rgba(182, 160, 128, ${bt*.74})`),Ht.addColorStop(1,"rgba(182, 160, 128, 0)")),O.fillStyle=Ht,O.beginPath(),O.arc(0,0,Wt,0,Math.PI*2),O.fill(),O.restore()}$(.4,5.1,8.8,3.6,.95),$(.3,9.8,3.2,4.4,.85),$(-8.6,1,3.2,6.2,.92),$(-6.2,4.8,3.8,2.8,.85);for(let R=0;R<650;R++){const yt=-10.5+I()*20.5,_t=-2.5+I()*12;if(!(_t>2.4&&_t<8.4&&yt>-8.5&&yt<8.2||yt>-10.8&&yt<-6.4&&_t>-3.5&&_t<6.5))continue;const bt=d(yt),Wt=m(_t),Ht=1+I()*2.2;O.fillStyle=tt?I()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":I()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",O.beginPath(),O.ellipse(bt,Wt,Ht,Ht*.72,I()*Math.PI,0,Math.PI*2),O.fill()}for(let R=0;R<720;R++){const yt=I()*1024,_t=I()*1024;if(tt)O.strokeStyle="rgba(148, 146, 138, 0.28)",O.lineWidth=1,O.beginPath(),O.moveTo(yt,_t),O.lineTo(yt+(I()-.5)*4,_t-3-I()*4),O.stroke();else if(O.strokeStyle=I()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",O.lineWidth=1.3,O.beginPath(),O.moveTo(yt,_t),O.lineTo(yt+(I()-.5)*5,_t-4-I()*6),O.stroke(),I()>.9){const Zt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(I()*4)];O.fillStyle=Zt,O.beginPath(),O.arc(yt,_t-5,1.8,0,Math.PI*2),O.fill()}}return ve(O,1024,1024,I,tt?.05:.07),xe(f,1,1,!0)}const v=_(!1),g=_(!0),p=(()=>{const[tt,f]=de(256,128);f.fillStyle="#534F47",f.fillRect(0,0,256,128);for(let O=0;O<3;O++){let I=O%2*-18;for(;I<256;){const $=28+i()*26,R=36+(i()-.5)*6,yt=O*42+3,_t=110+Math.floor((i()-.5)*34);f.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,f.beginPath(),f.roundRect(I+2,yt,$-4,R,6),f.fill(),f.strokeStyle="rgba(38, 34, 28, 0.55)",f.lineWidth=2,f.stroke(),I+=$}}return ve(f,256,128,i,.07),xe(tt,4,1)})(),A=(()=>{const[tt,f]=de(256,128),O=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],I=256/16;for(let $=0;$<16;$++)f.fillStyle=O[$%O.length],f.fillRect($*I,0,I+1,128);for(let $=0;$<128;$+=4)f.fillStyle=$%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",f.fillRect(0,$,256,2);return ve(f,256,128,i,.07),xe(tt,1,1)})(),w=(()=>{const[tt,f]=de(256,256);f.fillStyle="#966A42",f.fillRect(0,0,256,256);for(let O=0;O<42;O++){f.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",f.lineWidth=1.5;const I=i()*256;f.beginPath(),f.moveTo(0,I),f.quadraticCurveTo(128,I+(i()-.5)*10,256,I),f.stroke()}return ve(f,256,256,i,.08),xe(tt,1,1)})(),x=(()=>{const[tt,f]=de(256,256);f.fillStyle="#5F422A",f.fillRect(0,0,256,256);for(let O=0;O<36;O++){f.strokeStyle="rgba(28, 16, 8, 0.32)",f.lineWidth=1.6;const I=i()*256;f.beginPath(),f.moveTo(0,I),f.lineTo(256,I+(i()-.5)*6),f.stroke()}return ve(f,256,256,i,.08),xe(tt,1,1)})(),U=(()=>{const[tt,f]=de(256,256),O=8,I=256/O,$=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let R=0;R<O;R++)for(let yt=0;yt<O;yt++)f.fillStyle=(yt+R)%2===0?$[0]:$[(yt+R*2)%2===0?1:3],(yt*3+R)%5===0&&(f.fillStyle=$[2]),f.fillRect(yt*I,R*I,I,I),f.strokeStyle="rgba(65, 36, 24, 0.28)",f.strokeRect(yt*I,R*I,I,I);return ve(f,256,256,i,.07),xe(tt,1,1)})(),P=(()=>{const[tt,f]=de(128,128);f.fillStyle="#F5EBDA",f.fillRect(0,0,128,128),f.fillStyle="rgba(168, 66, 52, 0.65)";for(let O=0;O<128;O+=16)f.fillRect(O,0,8,128),f.fillRect(0,O,128,8);return ve(f,128,128,i,.06),xe(tt,1,1)})(),D=(()=>{const[tt,f]=de(128,256);f.fillStyle="#EAE4D8",f.fillRect(0,0,128,256);for(let O=0;O<48;O++){const I=i()*256,$=i()*110,R=10+i()*28;f.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",f.fillRect($,I,R,2+i()*3)}return ve(f,128,256,i,.06),xe(tt,1,2)})(),N=(()=>{const[tt,f]=de(256,256);f.fillStyle="#6A7D43",f.fillRect(0,0,256,256);const O=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let I=0;I<240;I++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),f.fill();return ve(f,256,256,i,.08),xe(tt,1,1)})(),T=(()=>{const[tt,f]=de(256,256);f.fillStyle="#CFD9DD",f.fillRect(0,0,256,256);const O=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let I=0;I<200;I++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),f.fill();return ve(f,256,256,i,.06),xe(tt,1,1)})(),y=(()=>{const[tt,f]=de(256,256);f.fillStyle="#364A34",f.fillRect(0,0,256,256);const O=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let I=0;I<240;I++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),f.fill();return ve(f,256,256,i,.07),xe(tt,1,1)})(),F=(()=>{const[tt,f]=de(256,256);f.fillStyle="#4B5E52",f.fillRect(0,0,256,256);const O=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let I=0;I<240;I++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),f.fill();return ve(f,256,256,i,.06),xe(tt,1,1)})(),K=(()=>{const[tt,f]=de(128,128);return f.fillStyle="#333438",f.fillRect(0,0,128,128),ve(f,128,128,i,.12),xe(tt,1,1)})(),q=(()=>{const[tt,f]=de(256,256);f.fillStyle="#4B3E35",f.fillRect(0,0,256,256);for(let O=0;O<8;O++){const I=O*32;for(let $=0;$<8;$++){const R=$*32+O%2*16-16,yt=(i()-.5)*18;f.fillStyle=`rgb(${78+yt}, ${64+yt*.8}, ${55+yt*.7})`,f.fillRect(R,I,30,30),f.strokeStyle="rgba(26, 20, 16, 0.52)",f.strokeRect(R,I,30,30)}}return ve(f,256,256,i,.08),xe(tt,2,2)})(),rt=(()=>{const[tt,f]=de(256,256);return f.fillStyle="#E6EEF2",f.fillRect(0,0,256,256),ve(f,256,256,i,.06),xe(tt,1,1)})(),ot=(()=>{const[tt,f]=de(128,128);return f.fillStyle="#B89468",f.fillRect(0,0,128,128),f.fillStyle="#9C7A52",f.fillRect(0,58,128,12),f.strokeStyle="rgba(66, 46, 24, 0.48)",f.lineWidth=3,f.strokeRect(2,2,124,124),ve(f,128,128,i,.1),xe(tt,1,1)})(),it=(()=>{const[tt,f]=de(128,96);return f.fillStyle="#D9E4E8",f.fillRect(0,0,128,54),f.fillStyle="#849A5C",f.fillRect(0,54,128,42),f.fillStyle="#963C2E",f.fillRect(46,42,34,24),f.fillStyle="#4A3C32",f.beginPath(),f.moveTo(40,44),f.lineTo(63,26),f.lineTo(86,44),f.fill(),f.fillStyle="#F2E8D5",f.fillRect(58,50,8,8),ve(f,128,96,i,.08),xe(tt,1,1,!0)})(),ht=(()=>{const[tt,f]=de(128,128),O=f.createRadialGradient(64,64,6,64,64,58);O.addColorStop(0,"rgba(28, 18, 10, 0.52)"),O.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),O.addColorStop(1,"rgba(28, 18, 10, 0)"),f.fillStyle=O,f.fillRect(0,0,128,128);const I=new Xs(tt);return I.colorSpace=Oe,I})(),j=(()=>{const[tt,f]=de(256,256);f.fillStyle="#8FA07F",f.fillRect(0,0,256,256),f.strokeStyle="#53432E",f.lineWidth=6,f.strokeRect(18,18,220,220),f.fillStyle="#D5B57B",f.fillRect(28,28,200,200),f.strokeStyle="#6E7F5E",f.lineWidth=4,f.strokeRect(36,36,184,184),f.strokeStyle="#4B3624",f.lineWidth=2.5,f.beginPath(),f.moveTo(128,198),f.quadraticCurveTo(116,140,128,72),f.stroke(),f.fillStyle="#5E784B";for(const[O,I,$]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])f.save(),f.translate(O,I),f.rotate($),f.beginPath(),f.ellipse(0,0,20,9,0,0,Math.PI*2),f.fill(),f.stroke(),f.restore();f.fillStyle="#B8543A";for(let O=0;O<6;O++){const I=O/6*Math.PI*2;f.beginPath(),f.arc(128+Math.cos(I)*16,86+Math.sin(I)*16,12,0,Math.PI*2),f.fill(),f.stroke()}return f.fillStyle="#E5B85B",f.beginPath(),f.arc(128,86,11,0,Math.PI*2),f.fill(),f.stroke(),f.fillStyle="#38312B",f.fillRect(4,52,30,10),f.fillRect(4,192,30,10),ve(f,256,256,i,.1),xe(tt,1,1,!0)})(),At=(()=>{const[tt,f]=de(256,256);f.fillStyle="#B6844E",f.fillRect(0,0,256,256);for(let O=0;O<5;O++){const I=O*51;f.fillStyle=O%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",f.fillRect(0,I,256,51),f.strokeStyle="rgba(54, 34, 18, 0.55)",f.lineWidth=2,f.beginPath(),f.moveTo(0,I),f.lineTo(256,I),f.stroke();for(let $=0;$<6;$++){f.strokeStyle="rgba(66, 42, 20, 0.22)",f.lineWidth=1.2,f.beginPath();const R=I+8+$*7;f.moveTo(0,R),f.bezierCurveTo(85,R+(i()-.5)*8,170,R+(i()-.5)*8,256,R),f.stroke()}}for(const[O,I,$]of[[68,84,24],[185,166,18],[142,58,14]])f.strokeStyle="rgba(58, 36, 18, 0.34)",f.lineWidth=3,f.beginPath(),f.arc(O,I,$,0,Math.PI*2),f.stroke();for(let O=0;O<18;O++){f.strokeStyle="rgba(48, 28, 14, 0.38)",f.lineWidth=1.2;const I=20+i()*210,$=15+i()*220;f.beginPath(),f.moveTo(I,$),f.lineTo(I+(i()-.5)*28,$+(i()-.5)*14),f.stroke()}return ve(f,256,256,i,.11),xe(tt,1,1)})(),Bt=(()=>{const[tt,f]=de(256,256);f.fillStyle="#332E2A",f.fillRect(0,0,256,256),f.strokeStyle="#534B44",f.lineWidth=5,f.strokeRect(14,14,228,228),f.strokeStyle="#201C19",f.lineWidth=3,f.strokeRect(22,22,212,212);for(let O=0;O<420;O++)f.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",f.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return f.strokeStyle="rgba(118, 106, 94, 0.42)",f.lineWidth=2.5,f.beginPath(),f.ellipse(128,128,56,36,0,0,Math.PI*2),f.stroke(),ve(f,256,256,i,.08),xe(tt,1,1,!0)})(),qt=(()=>{const[tt,f]=de(256,160);f.fillStyle="#5B3A24",f.fillRect(0,0,256,160),f.strokeStyle="#2D1A0E",f.lineWidth=6,f.strokeRect(4,4,248,152),f.fillStyle="#D8C59E",f.fillRect(18,20,118,92),f.strokeStyle="rgba(92, 68, 42, 0.45)",f.lineWidth=2;for(let I=22;I<136;I+=6)f.beginPath(),f.moveTo(I,20),f.lineTo(I,112),f.stroke();for(let I=24;I<112;I+=6)f.beginPath(),f.moveTo(18,I),f.lineTo(136,I),f.stroke();const O=f.createLinearGradient(148,22,238,96);O.addColorStop(0,"#FFE394"),O.addColorStop(1,"#F2A83B"),f.fillStyle=O,f.fillRect(148,24,90,56),f.strokeStyle="#382212",f.lineWidth=3,f.strokeRect(148,24,90,56),f.strokeStyle="#4E2E14",f.lineWidth=1.5;for(let I=156;I<=230;I+=8)f.beginPath(),f.moveTo(I,48),f.lineTo(I,58),f.stroke();f.strokeStyle="#B83024",f.lineWidth=2.5,f.beginPath(),f.moveTo(192,26),f.lineTo(192,78),f.stroke();for(const I of[46,108,170,218])f.fillStyle="#C99A49",f.beginPath(),f.arc(I,134,11,0,Math.PI*2),f.fill(),f.strokeStyle="#3A2412",f.lineWidth=2,f.stroke();return ve(f,256,160,i,.06),xe(tt,1,1,!0)})(),xt=(()=>{const[tt,f]=de(256,160);f.fillStyle="#5C7485",f.fillRect(0,0,256,160),f.strokeStyle="rgba(32, 42, 50, 0.45)",f.lineWidth=2;for(const O of[40,80,120])f.beginPath(),f.moveTo(0,O),f.lineTo(256,O),f.stroke();return f.strokeStyle="#D5BC88",f.lineWidth=3,f.strokeRect(16,16,224,128),f.fillStyle="#2B2622",f.fillRect(42,0,16,135),f.fillRect(198,0,16,135),f.beginPath(),f.arc(128,48,12,0,Math.PI*2),f.fill(),ve(f,256,160,i,.1),xe(tt,1,1,!0)})(),$t=(()=>{const[tt,f]=de(256,160);f.clearRect(0,0,256,160);const O=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let $=0;$<O.length;$++){const R=120-$*13,yt=72-$*7.8;if(R<=6||yt<=4)break;f.fillStyle=O[$],f.beginPath(),f.ellipse(128,80,R,yt,0,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(54, 34, 18, 0.42)",f.lineWidth=2,f.setLineDash([5,3]),f.stroke(),f.setLineDash([])}const I=new Xs(tt);return I.colorSpace=Oe,I.needsUpdate=!0,I})(),G=(()=>{const[tt,f]=de(128,128);f.fillStyle="#9C4B3B",f.fillRect(0,0,128,128),f.strokeStyle="rgba(242, 224, 198, 0.45)",f.lineWidth=2;for(let O=8;O<128;O+=16)for(let I=0;I<128;I+=16)f.beginPath(),f.moveTo(I,O),f.lineTo(I+8,O+6),f.lineTo(I+16,O),f.stroke();return ve(f,128,128,i,.08),xe(tt,2,2)})(),vt=(()=>{const[tt,f]=de(128,160);f.fillStyle="#5C3D24",f.fillRect(0,0,128,160),f.fillStyle="#F2E8D2",f.fillRect(14,14,100,132),f.strokeStyle="#9B8768",f.lineWidth=2,f.strokeRect(20,20,88,120),f.strokeStyle="#4B633C",f.lineWidth=2.5,f.beginPath(),f.moveTo(64,132),f.quadraticCurveTo(56,86,66,38),f.stroke(),f.fillStyle="#658050";for(const[O,I,$]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])f.save(),f.translate(O,I),f.rotate($),f.beginPath(),f.ellipse(0,0,12,5,0,0,Math.PI*2),f.fill(),f.restore();f.fillStyle="#C4503B";for(const[O,I]of[[66,38],[54,48],[76,50],[62,58]])f.beginPath(),f.arc(O,I,6,0,Math.PI*2),f.fill();return ve(f,128,160,i,.08),xe(tt,1,1,!0)})(),Vt=(()=>{const[tt,f]=de(256,256);f.fillStyle="#6E695E",f.fillRect(0,0,256,256);for(let O=0;O<8;O++){const I=O*32,$=O%2*20;for(let R=-1;R<7;R++){const yt=R*42+$,_t=110+Math.floor(i()*44);f.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,f.beginPath(),f.roundRect(yt+2,I+2,38,28,6),f.fill(),f.strokeStyle="rgba(42, 36, 28, 0.55)",f.lineWidth=2,f.stroke(),i()>.65&&(f.fillStyle="rgba(92, 118, 62, 0.45)",f.beginPath(),f.arc(yt+12+i()*18,I+24,6+i()*6,0,Math.PI*2),f.fill())}}return ve(f,256,256,i,.1),xe(tt,2,1)})(),Lt=(()=>{const[tt,f]=de(64,64),O=f.createLinearGradient(0,0,0,64);O.addColorStop(0,"rgba(30, 18, 8, 0.42)"),O.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),O.addColorStop(1,"rgba(30, 18, 8, 0)"),f.fillStyle=O,f.fillRect(0,0,64,64);const I=new Xs(tt);return I.colorSpace=Oe,I})(),te=(()=>{const[tt,f]=de(128,128),O=f.createRadialGradient(64,64,2,64,64,60);O.addColorStop(0,"rgba(255, 240, 195, 0.95)"),O.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),O.addColorStop(1,"rgba(255, 160, 60, 0)"),f.fillStyle=O,f.fillRect(0,0,128,128);const I=new Xs(tt);return I.colorSpace=Oe,I})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:u,pineFloor:h,summerTerrain:v,winterTerrain:g,stoneFoundation:p,ragRug:A,woodFurniture:w,darkWood:x,quilt:U,curtainCheck:P,birchBark:D,birchFoliage:N,snowFoliage:T,spruceFoliage:y,snowSpruce:F,castIron:K,roofShingle:q,snowRoof:rt,cardboard:ot,cottageArt:it,contactShadow:ht,allmogePanel:j,workbenchTop:At,castIronRelief:Bt,radioFront:qt,hallChestBlue:xt,braidedRug:$t,knittedThrow:G,botanicalPrint:vt,mossyStone:Vt,aoStrip:Lt,glowHalo:te}}class Nc{constructor(t,e,n,s,r,o=.52){Me(this,"group",new oe);Me(this,"mesh");Me(this,"material");Me(this,"shadowMesh");Me(this,"shadowMat");Me(this,"textures",new Map);Me(this,"currentKey","");Me(this,"frame",0);Me(this,"accum",0);Me(this,"flipX",!1);Me(this,"currentTint",new Yt(16777215));for(const[u,h]of Object.entries(e)){const d=t.load(h.url);d.colorSpace=Oe,d.wrapS=$n,d.wrapT=$n,d.minFilter=fn,d.magFilter=fn,d.generateMipmaps=!1;const m=.5/(h.frames*256);d.repeat.set(1/h.frames-m*2,1),d.offset.set(m,0),this.textures.set(u,{tex:d,def:h})}const a=new un(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new Ie({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.mesh=new Nt(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new un(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new Ie({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Nt(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setDrawOnTop(t){this.material.depthTest===!t&&this.mesh.renderOrder===(t?6:0)||(this.material.depthTest=!t,this.mesh.renderOrder=t?6:0)}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,this.frame=(this.frame+1)%n.def.frames,this.applyUV())}this.mesh.quaternion.copy(e.quaternion)}}const ax={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},lx=new Ac({color:3876632,transparent:!0,opacity:.34});function kt(i,t=16777215,e=.92,n=.02){return new Vs({map:i??void 0,color:t,roughness:e,metalness:n})}function B(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const u=new Ms(i,t,e),h=new Nt(u,n);return h.position.set(s,r,o),h.castShadow=l,h.receiveShadow=c,a&&h.add(new Pp(new Qd(u),lx)),h}function ct(i,t,e,n,s,r=0,o=0,a=0,l=!0){const c=new Nt(new la(i,t,e,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function cx(i,t){const e=new oe,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,u=null;const h=[],d=[],m=[],_=[];let v=new Set,g=0,p=0;const A=[];let w=0;function x(E,V=1,b=1){const Z=t.load(E);return Z.colorSpace=Oe,Z.wrapS=gs,Z.wrapT=gs,Z.repeat.set(V,b),Z.anisotropy=4,Z}function U(E,V,b,Z,st,nt,gt,Tt=0){const ut=t.load(V);ut.colorSpace=Oe,ut.minFilter=fn,ut.magFilter=fn;const J=new Nt(new un(nt,gt),new Vs({map:ut,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));J.position.set(b,Z,st),J.rotation.y=Tt,E.add(J)}const P=x("./sprites/rooms/floor-base.webp",2.4,2.4),D=x("./sprites/rooms/floor-upgraded.webp",2.4,2.4),N=x("./sprites/rooms/wall-base.webp",1.4,1),T=x("./sprites/rooms/wall-t1.webp",1.4,1),y=x("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=x("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),K=x("./sprites/rooms/wall-workshop-t2.webp",1.5,1),q=x("./sprites/rooms/wall-hall-t2.webp",1.3,1),rt=x("./sprites/rooms/wall-exterior-falu.webp",2.2,1),ot=t.load("./sprites/props/trasmatta.webp");ot.colorSpace=Oe;const it=new Vs({map:ot,alphaTest:.2,transparent:!0,roughness:.95,metalness:0}),ht=kt(i.summerTerrain,16777215,.96,0),j=kt(i.stoneFoundation,16777215,.95,0),At=kt(rt,16777215,.92,0),Bt=kt(null,15722197,.9,0),qt=kt(i.woodFurniture,14204569,.92,0),xt=kt(i.woodFurniture,16777215,.9,.02),$t=kt(i.woodFurniture,12100488,.94,0),G=kt(i.darkWood,16777215,.92,.02),vt=kt(i.woodFurniture,10070411,.9,0),Vt=kt(i.hallChestBlue,16777215,.9,0),Lt=kt(i.allmogePanel,16777215,.88,.02),te=kt(i.workbenchTop,16777215,.9,.02),tt=kt(i.castIronRelief,16777215,.82,.12);kt(i.radioFront,16777215,.82,.04);const f=kt(i.knittedThrow,16777215,.96,0),O=kt(i.botanicalPrint,16777215,.88,0),I=kt(i.mossyStone,16777215,.95,0),$=new Vs({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),R=new Ie({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function yt(E,V,b,Z,st,nt,gt=.56){const Tt=new Nt(new un(st*2,nt*2),new Ie({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:gt}));Tt.rotation.x=-Math.PI/2,Tt.position.set(V,b+.01,Z),E.add(Tt)}function _t(E,V,b,Z,st,nt,gt,Tt=!1,ut){const J=Tt?.3:.42,mt=new Ie({color:Tt?13946308:16446955,transparent:!0,opacity:J,depthWrite:!1});for(let Rt=0;Rt<st;Rt++){const le=new Nt(new Ye(nt*(.75+Rt*.12),8,6),mt.clone());le.position.set(V,b,Z),E.add(le),l.push({mesh:le,baseX:V,baseY:b,baseZ:Z,phase:Rt*(1/st),speed:Tt?.24:.38,maxRise:gt,baseOpacity:J,tag:ut})}}function Zt(E,V,b,Z,st=1.6){const nt=new Yd(new wc({map:i.glowHalo,transparent:!0,blending:$o,depthWrite:!1,opacity:0}));nt.position.set(V,b,Z),nt.scale.set(st,st,1),E.add(nt),A.push(nt)}const bt=kt(i.woodFurniture,13806702,.9,0),Wt=kt(i.castIron,16777215,.84,.1),Ht=kt(i.castIron,9341830,.92,.06),C=kt(i.quilt,16777215,.94,0),M=kt(i.curtainCheck,16777215,.92,0),W=kt(i.birchBark,16777215,.92,0),at=kt(i.birchFoliage,16777215,.94,0),dt=kt(i.spruceFoliage,16777215,.94,0),et=kt(i.roofShingle,16777215,.93,0),Xt=kt(null,12086587,.68,.18),St=kt(null,9344668,.72,.18),Et=kt(null,13212748,.62,.22),re=kt(null,15919576,.94,0),Mt=kt(null,9209724,.96,0),It=kt(null,7570532,.95,0),Jt=kt(null,11952190,.88,.02),jt=kt(null,4549501,.45,.12),Ot=kt(null,10369582,.84,.08),pe=new Vs({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),ne=kt(N,16777215,.94,0),_e=kt(N,16777215,.94,0),z=kt(N,16777215,.94,0),wt=kt(N,16777215,.94,0),Q=kt(P,16777215,.94,0),lt=kt(P,16777215,.94,0),Ut=kt(P,16777215,.94,0),Ct=new Nt(new un(68,58),ht);Ct.rotation.x=-Math.PI/2,Ct.receiveShadow=!0,Ct.userData.walkable=!0,e.add(Ct),n.push(Ct);const ae=t.load("./sprites/horizon-summer.webp");ae.colorSpace=Oe;const Be=t.load("./sprites/horizon-winter.webp");Be.colorSpace=Oe;const Xe=new Ie({map:ae,fog:!1,color:16777215}),Ee=new Nt(new un(88,34),Xe);Ee.position.set(0,5.2,-24.5),Ee.rotation.x=.16,e.add(Ee);const an=kt(null,7307854,.96,0),Cn=new Nt(new Ye(18,20,12),an);Cn.scale.set(2,.26,.9),Cn.position.set(-19,-1.5,-20),e.add(Cn);const ys=new Nt(new Ye(20,20,12),an);ys.scale.set(2.1,.25,.95),ys.position.set(0,-1.7,-21.5),e.add(ys);const Ss=new Nt(new Ye(19,20,12),an);Ss.scale.set(2,.27,.9),Ss.position.set(19,-1.5,-20.5),e.add(Ss);const pt=.28;e.add(B(13.3,pt,6.7,j,0,pt/2,-1,!0,!0,!0));function qi(E,V,b,Z,st){const nt=new Nt(new un(E,V),st);nt.rotation.x=-Math.PI/2,nt.position.set(b,pt+.005,Z),nt.receiveShadow=!0,nt.userData.walkable=!0,e.add(nt),n.push(nt)}qi(6,6.3,-3.5,-1,Q),qi(7,3.6,3,-2.4,lt),qi(7,2.8,3,.8,Ut);function ri(E,V,b,Z=0){const st=new Nt(new un(E,.48),R);st.rotation.x=-Math.PI/2,st.rotation.z=Z,st.position.set(V,pt+.012,b),e.add(st)}ri(12.8,0,-3.86,0),ri(6,-6.16,-1,Math.PI/2),ri(6,6.16,-1,-Math.PI/2),ri(12.6,0,1.88,Math.PI),ri(5.6,-.78,-.9,-Math.PI/2),ri(5.6,-.22,-.9,Math.PI/2),e.add(B(1.5,.14,.55,G,2.9,.07,2.65)),e.add(B(1.4,.24,.35,xt,2.9,.12,2.38)),e.add(B(.55,.14,1.5,G,-6.95,.07,-.8)),e.add(B(.35,.24,1.4,xt,-6.68,.12,-.8));const ln=.22;function bn(E,V,b,Z,st,nt,gt){const Tt=[nt==="east"?At:gt,nt==="west"?At:gt,qt,G,nt==="south"?At:gt,nt==="north"?At:gt];e.add(B(E,V,b,Tt,Z,pt+V/2,st,!0,!0,!0))}function Zi(E,V,b,Z,st,nt,gt,Tt,ut){e.add(B(E,V,b,[nt,gt,qt,G,Tt,ut],Z,pt+V/2,st,!0,!0,!0))}bn(6,2.48,ln,-3.5,-4.2,"north",ne),bn(7,2.48,ln,3,-4.2,"north",_e),bn(ln,2.28,2.6,-6.5,-2.9,"west",ne),bn(ln,2.28,2.2,-6.5,1.1,"west",ne),bn(ln,2.28,3.6,6.5,-2.4,"east",_e),bn(ln,2.28,2.8,6.5,.8,"east",z),bn(6,.94,ln,-3.5,2.2,"south",ne),bn(2.7,.94,ln,.85,2.2,"south",wt),bn(2.9,.94,ln,5.05,2.2,"south",z);for(const[E,V,b]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(B(.18,b,.18,Bt,E,pt+b/2,V));for(const[E,V]of[[2.2,2.2],[3.6,2.2]])e.add(B(.14,1.04,.28,Bt,E,pt+.52,V));Zi(ln,2.15,1.8,-.5,-3.3,_e,ne,_e,_e),Zi(ln,1.95,3,-.5,.7,wt,ne,wt,wt),e.add(B(.26,2.1,.1,G,-.5,pt+1.05,-2.4)),e.add(B(.26,1.96,.1,G,-.5,pt+.98,-.8)),Zi(2.1,1.85,ln,.55,-.6,wt,wt,wt,_e),Zi(3.3,1.85,ln,4.85,-.6,z,z,z,_e),e.add(B(.1,1.86,.26,G,1.6,pt+.93,-.6)),e.add(B(.1,1.86,.26,G,3.2,pt+.93,-.6));function oi(E,V,b=1){const Z=new oe;Z.position.set(E,0,V),Z.add(ct(.13*b,.2*b,3.5*b,8,W,0,1.75*b,0));const st=[[0,3.6*b,0,1.4*b],[-.78*b,3.15*b,.42*b,1.05*b],[.75*b,3.2*b,-.35*b,1.1*b],[.15*b,4.35*b,.15*b,.92*b]];for(const[nt,gt,Tt,ut]of st){const J=new Nt(new ti(ut,1),at);J.position.set(nt,gt,Tt),J.scale.set(1.08,.84,1.02),J.castShadow=!0,Z.add(J)}o.push({group:Z,phase:E*.7+V*.5}),e.add(Z)}function $i(E,V,b=1){const Z=new oe;Z.position.set(E,0,V),Z.add(ct(.12*b,.2*b,1.2*b,7,G,0,.6*b,0));const st=[[1.45*b,1.7*b,1.55*b],[1.15*b,1.55*b,2.55*b],[.82*b,1.35*b,3.45*b],[.48*b,1.05*b,4.18*b]];for(const[nt,gt,Tt]of st){const ut=new Nt(new zi(nt,gt,8),dt);ut.position.y=Tt,ut.castShadow=!0,Z.add(ut)}o.push({group:Z,phase:E*.5+V*.8}),e.add(Z)}oi(-10.5,-9,1.15),oi(10.2,-8.5,1.08),oi(-12.2,6.2,.98),oi(13.2,3.4,.96),$i(-14.5,-13.5,1.25),$i(-6.2,-13.8,1.15),$i(5.6,-14.2,1.2),$i(14.8,-12.8,1.28);function Ki(E,V,b,Z){const st=b-E,nt=Z-V,gt=Math.hypot(st,nt),Tt=Math.atan2(st,nt),ut=new oe;ut.position.set((E+b)/2,0,(V+Z)/2),ut.rotation.y=Tt;const J=Math.max(2,Math.round(gt/2.2)+1);for(let mt=0;mt<J;mt++){const Rt=-gt/2+gt*mt/(J-1);ut.add(B(.11,.95,.11,G,0,.475,Rt))}ut.add(B(.06,.08,gt,xt,.05,.72,0)),ut.add(B(.06,.08,gt,xt,.05,.38,0)),e.add(ut)}Ki(-13,8.8,-2,8.8),Ki(3.8,8.8,13.5,8.8),Ki(-13,-7.8,-13,8.8),Ki(13.5,-7.8,13.5,8.8);const Ji=t.load("./sprites/chickens-sheet.webp");Ji.colorSpace=Oe,Ji.minFilter=fn,Ji.magFilter=fn,Ji.generateMipmaps=!1;function ai(E,V,b,Z,st=!1,nt=.88){const gt=Ji.clone();gt.needsUpdate=!0,gt.repeat.set(.25,1),gt.offset.set(Z%4*.25,0),st&&(gt.repeat.x=-.25,gt.offset.x=(Z%4+1)*.25);const Tt=new oe;Tt.position.set(V,0,b);const ut=new un(.76*nt,.76*nt);ut.translate(0,.35*nt,0);const J=new Nt(ut,new Vs({map:gt,alphaTest:.35,transparent:!0,depthWrite:!0,side:En,roughness:.92}));Tt.add(J);const mt=new un(.56*nt,.38*nt);mt.rotateX(-Math.PI/2);const Rt=new Nt(mt,new Ie({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));Rt.position.y=.015,Tt.add(Rt),E.add(Tt),r.push({mesh:J,baseY:0,phase:Z*1.7+V})}const cn={kitchen:[new oe,new oe,new oe],workshop:[new oe,new oe,new oe],bedroom:[new oe,new oe,new oe],yard:[new oe,new oe,new oe]};for(const E of Object.keys(cn))for(const V of cn[E])e.add(V);const Es=[],dr=[],Kr=[],S=[],k=[],X=[],Y=[],H=[];function ft(E,V,b,Z,st,nt,gt,Tt,ut,J,mt){const Rt=new v0(st,0,gt,1.6);Rt.position.set(V,b,Z),E.add(Rt),s.push({light:Rt,baseIntensity:nt,flicker:Tt,zone:ut,minTier:J,glowMesh:mt})}function Pt(E,V,b,Z,st=0,nt=!1){const gt=new oe;gt.position.set(V,b,Z),gt.rotation.y=st;const Tt=nt?$t:xt;gt.add(B(.46,.055,.44,Tt,0,.44,0));for(const[Rt,le]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]])gt.add(ct(.024,.018,.44,7,G,Rt,.22,le));gt.add(ct(.014,.014,.34,6,G,0,.16,-.16));const ut=ct(.014,.014,.32,6,G,-.17,.16,0);ut.rotation.x=Math.PI/2,gt.add(ut);const J=ct(.014,.014,.32,6,G,.17,.16,0);J.rotation.x=Math.PI/2,gt.add(J);for(const Rt of[-.18,.18]){const le=ct(.022,.024,.54,7,G,Rt,.7,-.19);le.rotation.x=-.1,gt.add(le)}const mt=B(.44,.08,.045,Tt,0,.94,-.22);mt.rotation.x=-.1,gt.add(mt);for(const Rt of[-.09,0,.09]){const le=ct(.012,.012,.46,6,Tt,Rt,.68,-.19);le.rotation.x=-.1,gt.add(le)}E.add(gt)}function zt(E,V){const b=new oe;b.position.set(-4.65,pt,-3.45);const Z=V===0?Ht:tt;yt(b,0,0,.05,.95,.68,.58),b.add(B(1.56,.05,1.08,j,0,.025,.02));for(const[mt,Rt]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const le=ct(.055,.036,.24,7,Z,mt,.14,Rt);le.rotation.z=mt<0?.14:-.14,b.add(le)}b.add(B(1.24,.08,.82,Z,0,.25,0));const st=B(1.18,.56,.78,Z,0,.56,0);st.userData.station="stove",Es.push(st),b.add(st);const nt=B(1.3,.07,.88,Z,0,.87,0);nt.userData.station="stove",Es.push(nt),b.add(nt),b.add(B(.42,.34,.04,Z,.26,.56,.4)),b.add(B(.04,.12,.05,V===2?Et:Z,.09,.56,.42,!1)),b.add(B(.38,.24,.04,Z,-.26,.62,.4)),b.add(B(.36,.12,.04,Z,-.26,.4,.4));for(const[mt,Rt,le]of[[-.28,.04,.18],[.24,-.04,.15]])b.add(ct(le,le+.015,.02,14,Z,mt,.915,Rt,!1));const gt=V===0?1.15:1.78;b.add(ct(.085,.095,gt,12,Z,-.36,.9+gt/2,-.22)),b.add(ct(.13,.13,.05,12,V===2?Et:Z,-.36,.93,-.22,!1));const Tt=V===0?13124630:V===1?15232040:16749629,ut=new Ie({color:Tt});V===0&&(c=ut),V===1&&(u=ut);const J=B(.28,.15,.03,ut,-.26,.62,.425,!1,!1,!1);b.add(J);for(const mt of[-.33,-.26,-.19])b.add(B(.018,.16,.035,Z,mt,.62,.435,!1,!1,!1));if(ft(E,-4.65,pt+.85,-2.75,V===0?16738342:V===1?16743984:16749115,V===0?1.65:V===1?2.85:4.4,V===0?4.8:V===1?6.5:8.4,V===0?.24:V===1?.34:.44,"kitchen",V,J),V===0&&(_t(b,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),_t(b,-.26,.96,.12,3,.048,.58,!0,"base-stove")),V>=1){const mt=V===2?Xt:St,Rt=new Nt(new Ye(.16,12,10),mt);Rt.scale.set(1,.78,1),Rt.position.set(-.26,1.03,.04),Rt.castShadow=!0,Rt.userData.station="stove",Es.push(Rt),h.push({mesh:Rt,baseY:1.03}),b.add(Rt),b.add(ct(.05,.08,.05,10,mt,-.26,1.15,.04,!1));const le=new Nt(new Ye(.025,8,6),G);le.position.set(-.26,1.19,.04),b.add(le);const vn=ct(.018,.03,.16,8,mt,-.1,1.08,.04,!1);vn.rotation.z=-.85,b.add(vn);const nn=new Nt(new Gn(.14,.015,6,14,Math.PI),G);nn.position.set(-.26,1.1,.04),b.add(nn),V===1?(_t(b,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),_t(b,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):_t(b,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const Pn=V===2?.92:-.92;b.add(B(.46,.3,.42,V===2?xt:G,Pn,.15,.05));for(const[bs,ui]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const gr=ct(.045,.048,.36,8,W,Pn+bs,ui,.05);gr.rotation.x=Math.PI/2,b.add(gr)}}if(V===2){const mt=ct(.014,.014,1.24,8,Et,0,.85,.48,!1);mt.rotation.z=Math.PI/2,b.add(mt),b.add(ct(.16,.14,.05,14,Wt,.24,.935,-.04));const Rt=B(.24,.025,.04,Wt,.46,.955,.05,!1);Rt.rotation.y=-.35,b.add(Rt),b.add(B(.22,.28,.025,M,.34,.72,.5,!1)),Zt(b,-.26,.62,.48,1.35)}E.add(b)}function Gt(E,V){const b=new oe;if(b.position.set(-2.15,pt,-3.55),V===0){for(const[mt,Rt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])b.add(B(.08,.12,.08,G,mt,.06,Rt));b.add(B(1.75,.72,.68,$t,0,.48,0));const ut=B(1.84,.07,.74,G,0,.86,0);ut.userData.station="counter",dr.push(ut),b.add(ut),b.add(B(.68,.56,.03,$t,-.42,.48,.35));const J=B(.68,.56,.03,$t,.46,.48,.4);J.rotation.y=.22,b.add(J),b.add(ct(.07,.07,.18,10,pe,-.5,.98,.05,!1))}else if(V===1){for(const[J,mt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])b.add(B(.09,.12,.09,G,J,.06,mt));b.add(B(1.9,.74,.72,xt,0,.49,0)),b.add(B(2,.075,.78,G,0,.88,0));for(const J of[-.58,0,.58]){b.add(B(.52,.56,.03,xt,J,.49,.37));const mt=new Nt(new Ye(.025,8,6),Wt);mt.position.set(J+.16,.52,.4),b.add(mt)}b.add(B(.46,.035,.3,$t,-.4,.935,.05)),b.add(ct(.08,.12,.28,12,re,.58,1.05,-.05));const ut=new Nt(new Gn(.07,.014,6,10,Math.PI),re);ut.position.set(.68,1.06,-.05),ut.rotation.z=-Math.PI/2,b.add(ut)}else{for(const[J,mt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])b.add(ct(.06,.04,.14,8,G,J,.07,mt));b.add(B(1.9,.78,.72,vt,0,.52,0)),b.add(B(2.02,.08,.78,xt,0,.93,0)),yt(b,0,0,.02,1.12,.5,.52);for(const J of[-.52,.52]){b.add(B(.76,.58,.035,Lt,J,.52,.37));const mt=new Nt(new Ye(.03,8,6),Et);mt.position.set(J>0?.22:-.22,.55,.41),b.add(mt)}b.add(B(1.84,1.12,.06,vt,0,1.52,-.3)),b.add(B(.08,1.12,.36,vt,-.88,1.52,-.15)),b.add(B(.08,1.12,.36,vt,.88,1.52,-.15)),b.add(B(1.76,.05,.34,xt,0,1.38,-.15)),b.add(B(1.76,.05,.34,xt,0,1.76,-.15)),b.add(B(2.02,.12,.44,vt,0,2.1,-.15)),b.add(B(2.08,.05,.48,bt,0,2.18,-.15));for(const J of[-.58,-.2,.18,.56]){const mt=ct(.14,.14,.025,14,re,J,1.92,-.24,!1);mt.rotation.x=Math.PI/2-.15,b.add(mt);const Rt=ct(.09,.09,.028,12,jt,J,1.92,-.235,!1);Rt.rotation.x=Math.PI/2-.15,b.add(Rt)}[12143160,14194232,7048022,12143160,13139250].forEach((J,mt)=>{const Rt=-.64+mt*.31;b.add(ct(.065,.068,.16,10,kt(null,J,.4,.05),Rt,1.49,-.12,!1)),b.add(ct(.055,.055,.03,10,re,Rt,1.58,-.12,!1))}),b.add(ct(.12,.11,.15,12,Xt,-.58,1.04,.05)),b.add(ct(.13,.08,.1,12,Jt,.45,1.02,.08))}const Z=V===0?.905:.935,st=B(.46,.03,.3,xt,-.05,Z,.06);st.userData.station="counter",dr.push(st),b.add(st);const nt=kt(null,14511656,.88,0),gt=kt(null,5210683,.9,0);for(const[ut,J]of[[-.14,.04],[-.08,.09],[-.02,.03]])b.add(ct(.028,.028,.022,8,nt,ut,Z+.026,J,!1));for(const[ut,J]of[[.05,.08],[.1,.04]])b.add(B(.06,.018,.03,gt,ut,Z+.024,J,!1));const Tt=B(.24,.022,.045,St,.02,Z+.035,.06,!1);Tt.rotation.y=.25,d.push({mesh:Tt,baseY:Z+.035}),b.add(Tt),E.add(b)}function ie(E,V){const b=new oe;b.position.set(-3.35,pt,.78);const Z=V===0?$t:xt,st=V===0?1.38:1.66,nt=V===0?.84:.98;for(const[Tt,ut]of[[-st/2+.11,-nt/2+.1],[st/2-.11,-nt/2+.1],[-st/2+.11,nt/2-.1],[st/2-.11,nt/2-.1]])b.add(ct(.044,.03,.7,8,G,Tt,.35,ut));b.add(B(st-.2,.09,nt-.2,G,0,.65,0,!1)),yt(b,0,0,0,st*.56,nt*.58,.45);const gt=B(st,.075,nt,Z,0,.72,0);if(gt.userData.station="table_serve",Kr.push(gt),b.add(gt),V===0&&Pt(E,-4.46,pt,.78,Math.PI/2),V>=1){const Tt=new Nt(new un(2.55,1.55),it);Tt.rotation.x=-Math.PI/2,Tt.position.set(.05,.018,-.72),b.add(Tt),Pt(E,-4.46,pt,.78,Math.PI/2),Pt(E,-2.24,pt,.78,-Math.PI/2)}if(V===2){b.add(B(.56,.015,nt+.04,M,0,.765,0,!1)),b.add(B(.56,.18,.015,M,0,.67,nt/2+.015,!1)),b.add(B(.56,.18,.015,M,0,.67,-nt/2-.015,!1)),b.add(ct(.07,.105,.22,12,jt,.16,.87,-.05));const Tt=new Nt(new Ye(.02,8,6),Wt);Tt.position.set(.16,.99,-.05),b.add(Tt);const ut=ct(.014,.024,.12,8,jt,.27,.91,-.05,!1);ut.rotation.z=-.8,b.add(ut);const J=new Nt(new Gn(.06,.012,6,10,Math.PI),Wt);J.position.set(.07,.88,-.05),J.rotation.z=Math.PI/2,b.add(J),b.add(B(.38,.025,.24,$t,-.26,.775,.06));const mt=new Nt(new Ye(.13,10,8),kt(null,12221506,.92,0));mt.scale.set(1.35,.65,.88),mt.position.set(-.26,.84,.06),mt.castShadow=!0,b.add(mt),b.add(ct(.085,.055,.06,12,re,.44,.79,.16,!1)),b.add(ct(.085,.055,.06,12,re,-.54,.79,-.14,!1)),b.add(B(.16,.05,.11,bt,.1,.79,.24,!1)),b.add(B(.24,.015,.03,St,-.04,.775,.18,!1)),b.add(ct(.042,.038,.08,10,jt,.56,.8,-.08,!1)),b.add(ct(.042,.038,.08,10,Jt,-.58,.8,.14,!1))}E.add(b)}function ee(E,V){const b=new oe;if(b.position.set(5.35,pt,.8),V===0){for(const nt of[-.62,.62]){const gt=B(.08,.78,.08,$t,-.28,.38,nt);gt.rotation.z=-.16,b.add(gt);const Tt=B(.08,.78,.08,$t,.28,.38,nt);Tt.rotation.z=.16,b.add(Tt)}const Z=B(.92,.08,1.78,$t,0,.76,0);Z.userData.station="workbench",S.push(Z),b.add(Z);const st=B(.06,1.15,.24,xt,-.58,.52,-.35);st.rotation.z=.32,b.add(st),b.add(B(.48,.24,.26,Ot,-.35,.12,.55)),b.add(B(.22,.04,.03,Wt,-.35,.26,.55,!1))}else{for(const[gt,Tt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])b.add(B(.1,.82,.1,G,gt,.41,Tt));b.add(B(.84,.06,1.66,xt,0,.22,0)),yt(b,0,0,0,.68,1.12,.52);const Z=B(1.06,.1,2.02,te,0,.84,0);Z.userData.station="workbench",S.push(Z),b.add(Z),b.add(B(.18,.16,.28,Wt,-.56,.79,.58));const st=ct(.016,.016,.28,8,Wt,-.68,.79,.58,!1);st.rotation.x=Math.PI/2,b.add(st),b.add(B(.12,.02,.55,St,-.15,.9,-.25,!1)),b.add(B(.1,.05,.14,G,-.15,.91,-.54));const nt=ct(.018,.018,.28,6,xt,.12,.91,.35,!1);if(nt.rotation.z=Math.PI/2,b.add(nt),b.add(B(.09,.09,.14,G,.26,.92,.35)),V===1){const gt=ct(.07,.07,.18,10,new Ie({color:16762990}),.22,1,-.72,!1);b.add(gt),b.add(ct(.09,.11,.04,10,Et,.22,.91,-.72,!1)),b.add(ct(.04,.11,.06,10,Et,.22,1.11,-.72,!1)),Zt(b,.22,1.02,-.72,1.05),ft(E,5.1,pt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,gt),b.add(B(.32,.18,.36,bt,.06,.98,.08)),b.add(B(.28,.04,.32,$t,.06,1.08,.08,!1)),b.add(ct(.055,.06,.11,10,Ot,-.22,.94,.44,!1));for(const[ut,J,mt]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Rt=new Nt(new Gn(.042,.013,5,8,Math.PI*1.4),$t);Rt.rotation.x=Math.PI/2,Rt.rotation.z=mt,Rt.position.set(ut,.018,J),b.add(Rt)}const Tt=B(.92,.02,1.56,It,-.95,.012,.12,!1,!0);b.add(Tt),b.add(B(.4,.1,1.15,$t,.08,.3,-.05));for(let ut=0;ut<3;ut++){const J=B(.06,1.08,.22,xt,6.02+ut*.1,pt+.52,1.9);J.rotation.x=-.22,E.add(J)}E.add(B(.06,.84,1.62,G,6.35,pt+1.46,.8)),E.add(B(.07,.72,1.48,$t,6.33,pt+1.46,.8,!1));for(let ut=0;ut<4;ut++){const J=.28+ut*.34;E.add(B(.04,.36,.06,Wt,6.27,pt+1.46,J,!1)),E.add(B(.05,.11,.13,xt,6.27,pt+1.62,J,!1))}}else{const gt=new oe;gt.position.set(.05,.89,.08),gt.rotation.y=-.35,gt.add(B(.28,.28,.26,bt,0,.14,0));const Tt=B(.24,.03,.34,G,-.09,.32,0);Tt.rotation.z=.6,gt.add(Tt);const ut=B(.24,.03,.34,G,.09,.32,0);ut.rotation.z=-.6,gt.add(ut);const J=ct(.045,.045,.03,10,Wt,-.14,.16,0,!1);J.rotation.z=Math.PI/2,gt.add(J),b.add(gt),b.add(ct(.09,.11,.04,10,Et,.26,.91,-.72));const mt=ct(.018,.018,.42,8,Et,.26,1.11,-.72);mt.rotation.z=.22,b.add(mt);const Rt=ct(.05,.16,.14,12,Et,.12,1.28,-.68);Rt.rotation.z=.45,b.add(Rt);const le=new Nt(new Ye(.06,8,6),new Ie({color:16765562}));le.position.set(.11,1.23,-.66),b.add(le),ft(E,5.15,pt+1.48,.2,16758876,4,7.8,.12,"workshop",2,le),Zt(b,.11,1.22,-.66,1.25),b.add(ct(.055,.065,.12,10,Ot,-.22,.95,.42,!1)),b.add(ct(.008,.018,.12,6,Et,-.22,1.06,.42,!1)),b.add(ct(.06,.06,.11,10,vt,.26,.94,.48,!1));for(const[nn,Pn,bs]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const ui=new Nt(new Gn(.045,.014,5,8,Math.PI*1.4),$t);ui.rotation.x=Math.PI/2,ui.rotation.z=bs,ui.position.set(nn,.018,Pn),b.add(ui)}const vn=new Nt(new Gn(.16,.038,7,14),$t);vn.rotation.x=Math.PI/2,vn.position.set(-.78,.04,-.92),b.add(vn),b.add(B(.46,.22,.28,xt,-.82,.11,.92)),b.add(B(.05,.28,.05,Wt,-.72,.24,.88,!1));for(let nn=0;nn<3;nn++){const Pn=B(.06,1.15,.22,xt,6.02+nn*.1,pt+.54,1.9);Pn.rotation.x=-.22,E.add(Pn)}b.add(B(.42,.12,1.2,$t,.1,.31,-.1)),b.add(ct(.08,.08,.18,10,Ot,-.22,.34,.45)),b.add(ct(.075,.075,.16,10,vt,-.22,.33,.65)),E.add(B(.06,.96,1.88,G,6.35,pt+1.48,.8)),E.add(B(.07,.84,1.74,$t,6.33,pt+1.48,.8,!1));for(let nn=0;nn<5;nn++){const Pn=.16+nn*.32;E.add(B(.04,.42,.06,Wt,6.27,pt+1.48,Pn,!1)),E.add(B(.05,.12,.14,xt,6.27,pt+1.66,Pn,!1))}}}E.add(b)}function Kt(E){const V=new oe;V.position.set(.55,pt,-.12),yt(V,0,0,0,.72,.36,.48),V.add(B(1.12,.44,.48,Vt,0,.22,0)),V.add(B(1.18,.06,.52,xt,0,.46,0)),V.add(B(.06,.2,.48,Vt,-.54,.54,0)),V.add(B(.06,.2,.48,Vt,.54,.54,0));for(const st of[.72,.86])V.add(ct(.052,.055,.28,8,It,st,.14,.06)),V.add(B(.09,.07,.16,It,st,.035,.11,!1));E.add(V),E.add(B(.92,.12,.05,G,.35,pt+1.28,-.46));for(let st=0;st<4;st++){const nt=ct(.016,.016,.09,6,Et,.02+st*.22,pt+1.26,-.42,!1);nt.rotation.x=Math.PI/2,E.add(nt)}E.add(B(.44,.58,.05,G,1.15,pt+1.32,-.46)),E.add(B(.34,.46,.06,pe,1.15,pt+1.32,-.45,!1)),E.add(B(.28,.62,.1,It,.06,pt+.96,-.38)),E.add(B(.11,.48,.06,Ot,.32,pt+1.02,-.37,!1));const b=ct(.18,.18,.02,12,bt,.66,pt+1.24,-.36,!1);b.rotation.x=Math.PI/2,E.add(b);const Z=ct(.09,.1,.08,10,bt,.66,pt+1.24,-.32,!1);Z.rotation.x=Math.PI/2,E.add(Z),E.add(B(1.15,.02,.58,$t,2.9,pt+.015,1.65,!1))}function me(E,V){const b=new oe;if(b.position.set(4.7,pt,-3.05),V===0){const Z=B(1.92,.13,.96,Mt,0,.065,0);Z.userData.station="bed",X.push(Z),b.add(Z),b.add(B(.9,.06,.98,It,-.45,.15,0));const st=new Nt(new Ye(.24,10,8),re);st.scale.set(.85,.32,1.4),st.position.set(.68,.17,0),b.add(st)}else if(V===1){for(const[gt,Tt,ut]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])b.add(B(.09,ut,.09,G,gt,ut/2,Tt));b.add(B(2.04,.18,1.16,xt,0,.32,0)),b.add(B(.08,.62,1.16,xt,1.02,.64,0));const Z=B(1.92,.18,1.08,re,0,.48,0);Z.userData.station="bed",X.push(Z),b.add(Z),b.add(B(1.42,.2,1.12,It,-.25,.51,0));const st=new Nt(new Ye(.26,10,8),re);st.scale.set(.82,.38,1.45),st.position.set(.68,.62,0),b.add(st),b.add(B(.48,.48,.48,$t,-1.45,.24,-.35));const nt=ct(.07,.08,.18,10,new Ie({color:16766346}),-1.45,.58,-.35,!1);b.add(nt),ft(E,3.25,pt+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,nt)}else{for(const[Rt,le,vn]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){b.add(ct(.048,.052,vn,8,G,Rt,vn/2,le));const nn=new Nt(new Ye(.065,8,6),Et);nn.position.set(Rt,vn+.05,le),b.add(nn)}b.add(B(2.14,.2,1.24,xt,0,.34,0)),b.add(B(.09,.72,1.22,xt,1.08,.72,0));const Z=ct(.48,.48,.09,14,xt,1.08,1.02,0);Z.rotation.z=Math.PI/2,Z.scale.set(.45,1,1.15),b.add(Z),b.add(B(.08,.38,1.22,xt,-1.08,.52,0)),yt(b,0,0,0,1.25,.78,.52),b.add(B(2.02,.22,1.14,re,0,.52,0));const st=B(1.52,.24,1.22,C,-.24,.56,0);st.userData.station="bed",X.push(st),b.add(st),b.add(B(.48,.26,1.26,f,-.78,.57,0));for(const Rt of[-.28,.28]){const le=new Nt(new Ye(.24,10,8),re);le.scale.set(.85,.42,1.1),le.position.set(.72,.68,Rt),b.add(le)}b.add(B(.54,.56,.52,xt,-1.48,.28,-.34)),b.add(B(.44,.16,.03,bt,-1.48,.4,-.07,!1));const nt=new Nt(new Ye(.022,8,6),Et);nt.position.set(-1.48,.4,-.04),b.add(nt),b.add(ct(.04,.075,.2,10,Jt,-1.48,.66,-.34));const gt=ct(.11,.2,.22,14,new Ie({color:16769180}),-1.48,.84,-.34,!1);b.add(gt),ft(E,3.25,pt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,gt),Zt(b,-1.48,.84,-.34,1.25),b.add(ct(.04,.036,.075,10,jt,-1.32,.6,-.18,!1)),b.add(B(.2,.025,.14,re,-1.62,.575,-.18,!1));const Tt=new oe;Tt.position.set(2.85,pt,-3.88),Tt.add(B(1.22,.96,.32,xt,0,.48,0)),Tt.add(B(1.3,.06,.36,G,0,.98,0));const ut=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const Rt of[.28,.66]){Tt.add(B(1.12,.04,.28,G,0,Rt-.12,.02,!1));for(let le=0;le<9;le++){const vn=.2+le*7%4*.025;Tt.add(B(.09,vn,.22,kt(null,ut[le%ut.length],.9,0),-.46+le*.115,Rt-.1+vn/2,.04,!1))}}E.add(Tt);const J=new Nt(new un(2,1.25),$);J.rotation.x=-Math.PI/2,J.position.set(4.15,pt+.018,-1.65),E.add(J),E.add(ct(.055,.075,.18,10,jt,3.22,pt+1.09,-3.86,!1));const mt=new Nt(new ti(.11,0),kt(null,14195778,.9,0));mt.position.set(3.22,pt+1.24,-3.86),E.add(mt),E.add(B(.52,.64,.04,O,2.85,pt+1.66,-4.06,!0,!1,!1))}E.add(b)}function be(E,V){const b=new oe;b.position.set(1.35,pt,-3.45);for(const[st,nt]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])b.add(ct(.036,.024,.72,8,G,st,.36,nt));b.add(B(1.24,.12,.58,xt,0,.65,0));const Z=B(1.36,.06,.68,G,0,.74,0);if(Z.userData.station="radio",k.push(Z),b.add(Z),V===1){const st=B(.42,.24,.24,It,-.18,.89,-.05);st.userData.station="radio",k.push(st),b.add(st);const nt=new Ie({color:15119450});m.push(nt),b.add(B(.16,.08,.02,nt,-.18,.91,.08,!1,!1,!1)),b.add(B(.24,.03,.3,re,.32,.785,.06))}else{b.add(B(.54,.32,.28,G,-.22,.93,-.08)),b.add(B(.46,.04,.24,xt,-.22,1.1,-.08,!1));const st=new Ie({color:16762467});m.push(st);const nt=B(.24,.1,.02,st,-.22,.97,.07,!1,!1,!1);nt.userData.station="radio",k.push(nt),b.add(nt);for(const Tt of[-.36,-.08]){const ut=ct(.026,.026,.03,8,Et,Tt,.86,.07,!1);ut.rotation.x=Math.PI/2,b.add(ut)}const gt=ct(.008,.012,.68,6,Wt,-.44,1.38,-.14,!1);gt.rotation.z=.12,b.add(gt),b.add(B(.38,.03,.28,re,.3,.785,.06)),b.add(ct(.032,.038,.06,8,Et,.54,.8,-.08,!1)),Pt(E,1.35,pt,-2.55,Math.PI)}E.add(b)}function He(E,V,b,Z){const st=new oe;st.position.set(V,b,Z),st.add(B(.56,.44,.48,$t,0,.22,0));const nt=B(.42,.34,.4,G,.46,.17,.18);nt.rotation.y=.35,st.add(nt);const gt=ct(.09,.09,.85,10,Mt,-.34,.38,-.12);gt.rotation.z=.28,st.add(gt),E.add(st)}function ze(E,V,b,Z,st){const nt=new oe;nt.position.set(V,0,b),nt.add(ct(.24,.3,.16,8,j,0,.08,0)),nt.add(B(.18,2.55,.18,G,0,1.4,0));const gt=B(.12,.85,.12,xt,.32,.48,0);gt.rotation.z=.68,nt.add(gt);const Tt=new Nt(new zi(.17,.16,4),G);Tt.position.set(0,2.75,0),nt.add(Tt),nt.add(B(.76,.055,.055,Wt,-.38,2.46,0));const ut=new Nt(new Gn(.22,.022,6,14,Math.PI*.85),Wt);ut.position.set(-.24,2.24,0),ut.rotation.z=.15,nt.add(ut);const J=-.68;nt.add(ct(.015,.015,.16,6,Wt,J,2.36,0,!1));const mt=new Nt(new zi(.23,.18,4),Xt);mt.position.set(J,2.24,0),nt.add(mt);const Rt=ct(.16,.12,.32,4,new Ie({color:16765562}),J,2.02,0,!1);Rt.rotation.y=Math.PI/4,nt.add(Rt);const le=ct(.14,.09,.08,4,Wt,J,1.84,0,!1);if(le.rotation.y=Math.PI/4,nt.add(le),Z){nt.add(B(.78,.3,.44,Ot,-.38,.15,.24));const vn=kt(null,4943420,.94,0),nn=kt(null,13187890,.88,0);for(const[Pn,bs]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const ui=new Nt(new ti(.14,1),vn);ui.position.set(Pn,.34,bs),nt.add(ui);const gr=new Nt(new ti(.075,0),nn);gr.position.set(Pn,.46,bs),nt.add(gr)}}E.add(nt),ft(E,V-.68,2.02,b,16757324,Z?4.8:2.8,Z?10:7,.22,"yard",st,Rt)}function Se(E,V,b){const Z=new oe;Z.position.set(V,0,b),yt(Z,0,0,0,1.15,1.05,.52);const st=ct(.86,.92,.92,14,I,0,.46,0);st.userData.station="well",Y.push(st),Z.add(st),Z.add(ct(.94,.94,.12,14,j,0,.95,0)),Z.add(ct(.72,.72,.06,12,kt(null,2504770,.35,.05),0,.98,0,!1));for(const J of[-.74,.74])Z.add(B(.12,1.48,.12,G,J,1.66,0));const nt=B(1.88,.08,.98,et,0,2.52,-.38);nt.rotation.x=-.62,Z.add(nt);const gt=B(1.88,.08,.98,et,0,2.52,.38);gt.rotation.x=.62,Z.add(gt);const Tt=ct(.06,.06,1.48,10,xt,0,1.72,0);Tt.rotation.z=Math.PI/2,Z.add(Tt),Z.add(ct(.014,.014,.46,6,$t,0,1.46,0,!1));const ut=ct(.18,.14,.28,10,xt,0,1.18,0);ut.userData.station="well",Y.push(ut),_.push({mesh:ut,baseY:1.18}),Z.add(ut),E.add(Z)}function Qt(E,V,b){const Z=new oe;Z.position.set(V,0,b),Z.add(B(.62,.46,.52,xt,0,.23,0));const st=B(.5,.38,.46,$t,-.45,.19,.32);st.rotation.y=.38,Z.add(st);const nt=new Nt(new Ye(.28,10,8),kt(null,11046760,.96,0));nt.scale.set(.95,1.15,.95),nt.position.set(.45,.28,.24),nt.castShadow=!0,Z.add(nt),Z.add(ct(.14,.16,.52,12,St,.78,.26,-.1)),Z.add(ct(.09,.12,.14,10,St,.78,.58,-.1)),E.add(Z)}{const E=cn.kitchen[0];U(E,"./sprites/props/window-base.webp",-3.55,pt+1.48,-4.06,1.18,1.38,0),zt(E,0),Gt(E,0),ie(E,0),He(E,-5.25,pt,.95)}{const E=cn.kitchen[1];U(E,"./sprites/props/window-base.webp",-3.55,pt+1.48,-4.06,1.18,1.38,0),zt(E,1),Gt(E,1),ie(E,1)}{const E=cn.kitchen[2];U(E,"./sprites/props/window-t2.webp",-3.55,pt+1.48,-4.06,1.24,1.44,0),zt(E,2),Gt(E,2),ie(E,2),E.add(B(.05,.05,1.35,Wt,-6.34,pt+1.65,-2.55,!1));for(let b=0;b<3;b++){const Z=-2.95+b*.4,st=ct(.14-b*.015,.14-b*.015,.03,12,Xt,-6.3,pt+1.38,Z,!1);st.rotation.z=Math.PI/2,E.add(st),E.add(B(.03,.22,.03,Wt,-6.3,pt+1.54,Z,!1))}for(const[b,Z]of[[-5.75,-4.04],[-5.45,-4.04]]){const st=new Nt(new zi(.09,.34,7),It);st.position.set(b,pt+1.72,Z),E.add(st)}E.add(B(.24,.05,.95,xt,-6.24,pt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((b,Z)=>{E.add(ct(.045,.048,.13,8,kt(null,b,.5,.05),-6.24,pt+1.24,-2.9+Z*.2,!1))}),E.add(B(.56,.68,.04,O,-1.05,pt+1.62,-4.06,!0,!1,!1)),E.add(ct(.11,.13,.06,12,Jt,-1.15,pt+.03,-2.75,!1)),E.add(ct(.11,.13,.06,12,jt,-.88,pt+.03,-2.68,!1)),E.add(B(.45,.02,.85,$t,-6.05,pt+.015,-.8,!1))}const ke=new oe;ke.position.set(.55,pt+.48,-.14),ke.add(B(.38,.22,.28,bt,-.14,.11,0)),ke.add(B(.4,.04,.3,G,-.14,.23,0));const ge=new oe;ge.position.set(.24,0,.02),ge.rotation.y=-.35,ge.add(B(.22,.24,.2,vt,0,.12,0));const wn=B(.2,.03,.26,G,-.07,.27,0);wn.rotation.z=.58,ge.add(wn);const li=B(.2,.03,.26,G,.07,.27,0);li.rotation.z=-.58,ge.add(li),ke.add(ge),ke.visible=!1,e.add(ke);function gn(E){ke.visible=E}const ci=new oe;ci.position.set(5.35,pt+.895,.8),e.add(ci);const Ae={wood:new oe,electronics:new oe,textile:new oe,items:new oe};for(const E of Object.values(Ae))E.visible=!1,ci.add(E);const _n=kt(i.woodFurniture,14728582,.9,0),Tn=kt(null,3107653,.7,.05),Je=kt(null,13073221,.5,.35),en=kt(null,9321266,.98,0),ur=kt(null,14206880,.98,0),hi=kt(null,15853256,.9,0),Eu=kt(null,8014376,.9,0),bu=kt(null,9276036,.95,0),wu=new Ie({color:16762990}),Tu=new Ie({color:16751164});{const E=Ae.wood;E.add(B(.34,.035,.9,_n,-.22,.018,-.05)),E.add(B(.3,.035,.82,$t,-.2,.053,-.02)),E.add(B(.26,.035,.7,_n,-.18,.088,0));const V=ct(.016,.018,.34,6,xt,.2,.02,.42,!1);V.rotation.x=Math.PI/2,E.add(V),E.add(B(.06,.05,.16,Wt,.2,.025,.6,!1)),E.add(B(.1,.018,.5,St,.22,.012,-.42,!1)),E.add(B(.09,.04,.13,G,.22,.022,-.7,!1))}{const E=Ae.electronics;E.add(B(.42,.02,.34,Tn,-.12,.01,.02));for(const[st,nt]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])E.add(B(.05,.035,.04,Wt,st,.035,nt,!1));E.add(ct(.035,.035,.06,10,Je,-.02,.04,.12,!1)),E.add(B(.2,.12,.16,xt,.26,.06,-.36)),E.add(ct(.045,.045,.02,12,Et,.26,.125,-.36,!1));const V=new Nt(new Gn(.06,.018,6,14),Je);V.rotation.x=Math.PI/2,V.position.set(.24,.02,.3),E.add(V);const b=ct(.018,.022,.3,8,St,.2,.025,.02,!1);b.rotation.x=Math.PI/2,b.rotation.z=.5,E.add(b);const Z=ct(.006,.012,.08,6,Tu,.1,.025,-.12,!1);Z.rotation.x=Math.PI/2,Z.rotation.z=.5,E.add(Z);for(const[st,nt,gt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const Tt=ct(.008,.008,.22,5,kt(null,gt,.8,0),st,.012,nt,!1);Tt.rotation.x=Math.PI/2,Tt.rotation.z=st*3,E.add(Tt)}}{const E=Ae.textile;E.add(B(.46,.04,.4,en,-.14,.02,-.02)),E.add(B(.42,.035,.36,en,-.13,.057,-.01)),E.add(B(.36,.03,.3,ur,-.12,.09,0)),E.add(ct(.05,.05,.12,12,hi,.24,.06,.32,!1)),E.add(ct(.065,.065,.012,12,xt,.24,.006,.32,!1)),E.add(ct(.065,.065,.012,12,xt,.24,.12,.32,!1)),E.add(ct(.045,.045,.1,12,Je,.26,.05,-.36,!1));const V=B(.025,.008,.22,St,.2,.008,-.02,!1);V.rotation.y=.25,E.add(V);const b=B(.025,.008,.22,St,.24,.008,-.02,!1);b.rotation.y=-.25,E.add(b)}{const E=Ae.items;E.add(ct(.085,.1,.03,10,Et,-.12,.015,0,!1)),E.add(ct(.07,.07,.16,10,wu,-.12,.11,0,!1)),E.add(ct(.05,.09,.05,10,Et,-.12,.215,0,!1));const V=new Nt(new Gn(.06,.008,5,12,Math.PI),Et);V.position.set(-.12,.24,0),E.add(V);for(const[Z,st]of[[.36,.2],[.46,-.35]]){const nt=B(.5,.012,.06,Eu,.12,.008,Z,!1);nt.rotation.y=st,E.add(nt)}E.add(B(.12,.035,.3,bu,.22,.018,-.34,!1));const b=B(.035,.01,.26,St,.22,.04,-.36,!1);b.rotation.y=.15,E.add(b),E.add(B(.03,.025,.1,G,.25,.04,-.2,!1))}function Au(E,V){for(const[b,Z]of Object.entries(Ae))Z.visible=V&&b===E}{const E=cn.workshop[0];ee(E,0),He(E,.65,pt,1.1)}{const E=cn.workshop[1];ee(E,1),E.add(B(1.06,.44,.46,Vt,.55,pt+.22,-.15)),E.add(B(1.12,.06,.5,xt,.55,pt+.46,-.15)),E.add(B(.84,.1,.05,G,.52,pt+1.24,-.46));for(const V of[1.22,1.36])E.add(ct(.05,.052,.26,8,It,V,pt+.13,-.08))}{const E=cn.workshop[2];ee(E,2),Kt(E)}{const E=cn.bedroom[0];U(E,"./sprites/props/window-base.webp",1.3,pt+1.48,-4.06,1.16,1.36,0),U(E,"./sprites/props/window-base.webp",4.6,pt+1.48,-4.06,1.16,1.36,0),U(E,"./sprites/props/window-base.webp",6.36,pt+1.38,-2.3,1.08,1.28,-Math.PI/2),me(E,0),He(E,.75,pt,-3.3)}{const E=cn.bedroom[1];U(E,"./sprites/props/window-base.webp",1.3,pt+1.48,-4.06,1.16,1.36,0),U(E,"./sprites/props/window-base.webp",4.6,pt+1.48,-4.06,1.16,1.36,0),U(E,"./sprites/props/window-base.webp",6.36,pt+1.38,-2.3,1.08,1.28,-Math.PI/2),me(E,1),be(E,1)}{const E=cn.bedroom[2];U(E,"./sprites/props/window-t2.webp",1.3,pt+1.48,-4.06,1.22,1.42,0),U(E,"./sprites/props/window-t2.webp",4.6,pt+1.48,-4.06,1.22,1.42,0),U(E,"./sprites/props/window-t2.webp",6.36,pt+1.38,-2.3,1.12,1.32,-Math.PI/2),me(E,2),be(E,2)}{const E=cn.yard[1];ze(E,1.15,5.2,!1,1),E.add(B(1.5,.08,.42,xt,.5,.44,2.72)),E.add(B(.12,.44,.36,G,-.1,.22,2.72)),E.add(B(.12,.44,.36,G,1.1,.22,2.72));const V=B(1.5,.85,.95,j,-9.8,.425,-2);V.userData.station="utekok",H.push(V),E.add(V),E.add(ct(.11,.12,1.5,10,Wt,-10.1,1.55,-2.2)),E.add(B(1.6,1.25,1.4,At,9.6,.625,-1.8));const b=new Nt(new zi(1.42,.78,4),et);b.rotation.y=Math.PI/4,b.position.set(9.6,1.62,-1.8),b.castShadow=!0,E.add(b),ai(E,8.2,-.4,0,!1,.92),ai(E,9.3,.1,1,!0,.88),ai(E,10.2,-.6,2,!1,.86),E.add(B(2.1,.35,1.05,G,8.8,.175,4.4)),E.add(B(1.9,.37,.88,kt(null,4930348,.96,0),8.8,.18,4.4,!1))}{const E=cn.yard[2];ze(E,1.15,5.2,!0,2),Se(E,-9.4,4.6),Qt(E,-3.4,5.3),E.add(B(1.6,.08,.45,xt,.5,.46,2.75)),E.add(B(1.6,.42,.08,xt,.5,.72,2.55)),E.add(B(.12,.46,.38,G,-.15,.23,2.75)),E.add(B(.12,.46,.38,G,1.15,.23,2.75));const V=B(2.1,.95,1.35,I,-9.8,.475,-2);V.userData.station="utekok",H.push(V),E.add(V),_t(E,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),_t(E,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),Zt(E,-9.8,.55,-1.25,1.3);const b=B(.45,.25,.05,new Ie({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);E.add(b),ft(E,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,b),E.add(ct(.24,.2,.3,12,Xt,-9.3,1.1,-2));for(const[ut,J]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])E.add(B(.14,2.35,.14,G,ut,1.175,J));const Z=B(3,.16,2.8,et,-9.75,2.4,-2);Z.rotation.z=.06,E.add(Z),E.add(ct(.13,.14,1.2,10,Wt,-10.1,2.95,-2.2)),E.add(B(2,1.6,1.5,G,-9,.8,-5)),E.add(B(2.3,.15,1.8,et,-9,1.68,-5)),E.add(B(2.2,1.45,1.75,At,9.6,.725,-2));const st=new Nt(new zi(1.9,.92,4),et);st.rotation.y=Math.PI/4,st.position.set(9.6,1.9,-2),st.castShadow=!0,E.add(st);const nt=B(.45,.08,.9,xt,9.6,.25,-.82);nt.rotation.x=.45,E.add(nt),ai(E,7.8,-.5,0,!1,.96),ai(E,9.1,.2,1,!0,.9),ai(E,10.6,.5,2,!1,.92),ai(E,8.7,.95,3,!0,.86);for(const[ut,J]of[[8.8,3.6],[9.4,5.4]]){E.add(B(2.3,.4,1.15,G,ut,.2,J)),E.add(B(2.1,.42,.98,kt(null,4930348,.96,0),ut,.21,J,!1));for(let mt=-1;mt<=1;mt++){const Rt=new Nt(new ti(.24,0),kt(null,6061128,.92,0));Rt.position.set(ut+mt*.65,.52,J),Rt.scale.set(1.1,.78,1),E.add(Rt)}}for(const ut of[7.8,9.8])E.add(B(.08,1.4,.08,xt,ut,.7,2.95));E.add(B(2.1,.06,.06,xt,8.8,1.32,2.95)),E.add(ct(.14,.16,.34,12,St,7.2,.17,4.1));const gt=ct(.02,.035,.32,8,St,7.42,.25,4.1,!1);gt.rotation.z=-.8,E.add(gt);for(const[ut,J,mt]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])E.add(ct(mt,mt*1.05,.05,9,I,ut,.025,J,!1));const Tt=[15123277,13193796,15262416,9282768];for(const[ut,J,mt]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const Rt=new Nt(new ti(.15,0),It);Rt.position.set(ut,.08,J),Rt.scale.set(1.2,.65,1.2),E.add(Rt);const le=new Nt(new ti(.06,0),kt(null,Tt[mt],.9,0));le.position.set(ut,.17,J),E.add(le)}for(let ut=0;ut<3;ut++)for(let J=0;J<5;J++){const mt=ct(.055,.058,.48,8,W,-5.8+J*.13,.12+ut*.11,2.55);mt.rotation.x=Math.PI/2,E.add(mt)}}const fr=new oe;fr.visible=!1,e.add(fr);const pr=new oe;pr.position.set(-7.5,.08,6);const Jr=new tu;Jr.moveTo(0,0);const Ru=8.4,Gc=.38;Jr.absarc(0,0,Ru,-Gc,Gc,!1),Jr.lineTo(0,0);const ma=new Lc(Jr,18);ma.rotateX(-Math.PI/2);const Cu=new Nt(ma,new Ie({color:15100482,transparent:!0,opacity:.24,side:En,depthWrite:!1}));pr.add(Cu);const Pu=new Lp(new Qd(ma),new Ac({color:16027752,transparent:!0,opacity:.75}));pr.add(Pu),fr.add(pr);const Lu=new Ie({color:6731992,transparent:!0,opacity:.55,side:En,depthWrite:!1});for(const[E,V]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const b=new Nt(new $r(.45,.62,18),Lu);b.rotation.x=-Math.PI/2,b.position.set(E,.09,V),fr.add(b)}function mr(E,V){cn[E].forEach((b,Z)=>{b.visible=Z===V}),E==="kitchen"?(ne.map=V===0?N:V===1?T:y,ne.needsUpdate=!0,Q.map=V===0?P:D,Q.needsUpdate=!0):E==="bedroom"?(_e.map=V===0?N:V===1?T:F,_e.needsUpdate=!0,lt.map=V===0?P:D,lt.needsUpdate=!0):E==="workshop"&&(z.map=V===0?N:V===1?T:K,z.needsUpdate=!0,wt.map=V===0?N:V===1?T:q,wt.needsUpdate=!0,Ut.map=V===0?P:D,Ut.needsUpdate=!0)}mr("kitchen",0),mr("workshop",0),mr("bedroom",0),mr("yard",0);function Du(E){ht.map=E?i.winterTerrain:i.summerTerrain,ht.needsUpdate=!0,at.map=E?i.snowFoliage:i.birchFoliage,at.needsUpdate=!0,dt.map=E?i.snowSpruce:i.spruceFoliage,dt.needsUpdate=!0,et.map=E?i.snowRoof:i.roofShingle,et.needsUpdate=!0,an.color.setHex(E?14279656:7307854),Xe.map=E?Be:ae,Xe.needsUpdate=!0}const jr=38,Qr=new Float32Array(jr*3),Vc=new Float32Array(jr);for(let E=0;E<jr;E++)Qr[E*3]=(Math.random()-.5)*11.5,Qr[E*3+1]=pt+.5+Math.random()*1.9,Qr[E*3+2]=-3.6+Math.random()*5.2,Vc[E]=Math.random()*Math.PI*2;const ga=new Ke;ga.setAttribute("position",new Rn(Qr,3));const Wc=new ea({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),Iu=new sc(ga,Wc);e.add(Iu);const to=18,eo=new Float32Array(to*3),di=new Float32Array(to*3);for(let E=0;E<to;E++)di[E*3]=(Math.random()-.5)*18,di[E*3+1]=.5+Math.random()*1.8,di[E*3+2]=3+Math.random()*5.5,eo[E*3]=di[E*3],eo[E*3+1]=di[E*3+1],eo[E*3+2]=di[E*3+2];const _a=new Ke;_a.setAttribute("position",new Rn(eo,3));const Xc=new ea({color:16770168,size:.16,transparent:!0,opacity:0,blending:$o,depthWrite:!1}),Uu=new sc(_a,Xc);e.add(Uu);const Yc=new Yt,Nu=new Yt(13124630),Fu=new Yt(16743726),Ou=new Yt(15232040),Bu=new Yt(16753738),zu=new Yt(15119450),ku=new Yt(16773286),Bn=new oe;Bn.position.set(-3.35,pt+.76,.78),Bn.visible=!1;const qc=kt(null,13136942,.75,0),Hu=kt(null,15918799,.72,.05),va=new Nt(new Ye(.145,12,10),Jt);va.scale.set(1,.72,1),va.position.set(.08,.09,-.06),Bn.add(va),Bn.add(ct(.11,.11,.03,12,qc,.08,.16,-.06,!1));for(const[E,V]of[[-.42,.02],[.42,.06]]){Bn.add(ct(.115,.072,.08,12,Hu,E,.042,V)),Bn.add(ct(.095,.095,.018,12,qc,E,.076,V,!1));const b=B(.16,.016,.026,xt,E+.08,.09,V+.05,!1);b.rotation.y=.45,b.rotation.z=.18,Bn.add(b)}_t(Bn,-.42,.12,.02,3,.042,.55,!1,"served-meal"),_t(Bn,.08,.2,-.06,3,.048,.65,!1,"served-meal"),e.add(Bn);function Gu(E){Bn.visible=E}function Vu(E){v=E}function Wu(E){w=E,Xe.color.setRGB(1-E*.65,1-E*.62,1-E*.45),Yc.setRGB(1-E*.55,.98-E*.48,.95-E*.3);for(const V of r)V.mesh.material.color.copy(Yc);Wc.opacity=(1-E)*.52,Xc.opacity=E*.85;for(const V of A)V.material.opacity=E*.55}function Xu(E,V){for(const J of r)J.mesh.quaternion.copy(V.quaternion),J.mesh.position.y=J.baseY+Math.max(0,Math.sin(E*4.2+J.phase))*.04;for(const J of o)J.group.rotation.z=Math.sin(E*.9+J.phase)*.018,J.group.rotation.x=Math.cos(E*.7+J.phase)*.012;for(const J of a)J.group.rotation.z=Math.sin(E*1.3+J.phase)*.035;const b=v.has("stove"),Z=v.has("utekok"),st=v.has("radio"),nt=v.has("well");g+=((b?1:0)-g)*.08,p+=((Z?1:0)-p)*.08;const gt=.5+.5*Math.sin(E*4.2);c&&c.color.copy(Nu).lerp(Fu,Math.min(1,g*.82+gt*.18)),u&&u.color.copy(Ou).lerp(Bu,Math.min(1,g*.72+gt*.2));const Tt=v.has("counter");for(const J of d)J.mesh.position.y=J.baseY+(Tt?Math.abs(Math.sin(E*13))*.065:0),J.mesh.rotation.z=Tt?Math.sin(E*13)*.22:0;for(const J of h)J.mesh.position.y=J.baseY+(g>.05?Math.abs(Math.sin(E*14))*.016*g:0);const ut=st?.45+.55*(.5+.5*Math.sin(E*6.5)):.15;for(const J of m)J.color.copy(zu).lerp(ku,ut);for(const J of _){const mt=J.baseY+(nt?Math.sin(E*3.8)*.16:0);J.mesh.position.y+=(mt-J.mesh.position.y)*.12}for(const J of l){const mt=J.tag==="base-stove"||J.tag==="t1-stove"||J.tag==="t2-stove"?g:J.tag==="utekok"?p:0,Rt=(E*(J.speed+mt*.1)+J.phase)%1;J.mesh.position.set(J.baseX+Math.sin(Rt*Math.PI*2+J.phase*6)*.14*Rt,J.baseY+Rt*J.maxRise*(1+mt*.25),J.baseZ+Math.cos(Rt*Math.PI*2+J.phase*5)*.08*Rt);const le=(.65+Rt*1.35)*(1+mt*.28);J.mesh.scale.setScalar(le),J.mesh.material.opacity=Math.sin(Rt*Math.PI)*(J.baseOpacity+mt*.18)}if(w<.95){const J=ga.attributes.position;for(let mt=0;mt<jr;mt++)J.setY(mt,pt+.55+(Vc[mt]+E*.08)%1.8);J.needsUpdate=!0}if(w>.05){const J=_a.attributes.position;for(let mt=0;mt<to;mt++)J.setXYZ(mt,di[mt*3]+Math.sin(E*.8+mt*1.7)*.55,di[mt*3+1]+Math.sin(E*1.5+mt*2.3)*.28,di[mt*3+2]+Math.cos(E*.7+mt*1.3)*.45);J.needsUpdate=!0}}const Yu=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:dr,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:E=>E===0?"Cooking over the low stove embers":E===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Es,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:Kr,occupantId:null},{id:"table_seat",zone:"kitchen",minTier:0,label:"Kitchen Chair",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.34,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.15,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:S,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:k,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:X,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:Y,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:H,occupantId:null}],qu={kitchen:new L(-3.5,1,-1),workshop:new L(4.5,1,.8),bedroom:new L(3.2,1,-2.5),yard:new L(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Yu,warmLights:s,tacticalGroup:fr,sightConePivot:pr,setZoneTier:mr,setSnow:Du,setNight:Wu,setActiveStations:Vu,setMealServed:Gu,setCraftStored:gn,setCraftCategoryProps:Au,updateProps:Xu,zoneCenters:qu}}const qs={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},hx=["wood","electronics","textile","items"];function uu(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Oo(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const u=s.animOverrides[n];if(t.has(u))return u}if(n!==void 0){const u=`${r}_${o}_${i}_t${n}`;if(t.has(u))return u}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const d=`${r}_${o}_craft_${l}_t${n}`;if(t.has(d))return d}const u=`${o}_craft_${l}`;if(t.has(u))return u;const h=`craft_${l}`;if(t.has(h))return h}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":"idle"}function cd(i){return i.faceTarget.x<i.standPos.x-.05}function dx(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Xs(t);return s.colorSpace=Oe,s.needsUpdate=!0,s}class ux{constructor(){Me(this,"fxGroup",new oe);Me(this,"anchors",new Map);Me(this,"iconSprites",new Map);Me(this,"iconTextures",new Map);Me(this,"particles",[]);Me(this,"radioRings",[]);Me(this,"sawdustGeo",new Ms(.055,.025,.035));Me(this,"dropletGeo",new Ye(.042,6,5));Me(this,"ringGeo",new $r(.1,.145,22));Me(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Me(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=dx(t.icon),this.iconTextures.set(t.icon,e));const n=new wc({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new Yd(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const u=l.occupantId!==null&&n[l.zone]>=l.minTier,h=c.material,d=u?.94:0;h.opacity+=(d-h.opacity)*Math.min(1,t*7),c.visible=h.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const u=new Ie({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),h=new Nt(this.sawdustGeo,u);h.position.set(s.faceTarget.x+(Math.random()-.5)*.45,1.22,s.faceTarget.z+(Math.random()-.5)*.28),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new L((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new Ie({color:u[c][l%2],transparent:!0,opacity:.92}),d=new Nt(c==="electronics"?this.dropletGeo:this.sawdustGeo,h);c==="electronics"&&d.scale.setScalar(.55+Math.random()*.35),d.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),d.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(d),this.particles.push({mesh:d,vel:c==="electronics"?new L((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new L((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new Ie({color:16766586,transparent:!0,opacity:.85,side:En,depthWrite:!1}),c=new Nt(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new L(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new Ie({color:10147051,transparent:!0,opacity:.88}),u=new Nt(this.dropletGeo,c);u.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new L((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const u=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+u*2.8),c.mesh.material.opacity=Math.max(0,(1-u)*.9)}}}const fx={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},Ws={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},fu=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],Vn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},px={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},mx=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function na(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function hd(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function cc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(na({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function ha(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function dd(i){for(const t of fu)if(na(i,t.rect))return t.name;return null}function ia(i){let t=i.x,e=i.z;for(const n of fu){const s=n.rect;if(t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ){const r=Math.abs(t-s.minX),o=Math.abs(s.maxX-t),a=Math.abs(e-s.minZ),l=Math.abs(s.maxZ-e),c=Math.min(r,o,a,l);c===l?e=s.maxZ+.04:c===a?e=s.minZ-.04:c===r?t=s.minX-.04:t=s.maxX+.04}}return{x:t,z:e}}function ud(i){const t=ha(i);if(t!=="yard"){let n=hd(i,fx[t]);if(t==="workshop"&&na(n,Ws)){const s=Math.abs(Ws.maxX-n.x);Math.abs(Ws.maxZ-n.z)<=s?n.z=Ws.maxZ+.06:n.x=Ws.maxX+.06}return n=ia(n),{point:n,region:t}}const e=hd(i,px);if(na(e,Vn)){const n=Math.abs(e.x-Vn.minX),s=Math.abs(Vn.maxX-e.x),r=Math.abs(e.z-Vn.minZ),o=Math.abs(Vn.maxZ-e.z),a=Math.min(n,s,r,o);a===n?e.x=Vn.minX-.1:a===s?e.x=Vn.maxX+.1:a===r?e.z=Vn.minZ-.1:e.z=Vn.maxZ+.1}return{point:e,region:"yard"}}function gx(i,t){if(!cc(i,t,Vn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let u=0;u<s;u++){let h=-1;for(let d=0;d<s;d++)!a[d]&&(h===-1||r[d]<r[h])&&(h=d);if(h===-1||r[h]===1/0)break;a[h]=!0;for(let d=0;d<s;d++){if(a[d]||h===d||cc(n[h],n[d],Vn))continue;const m=Math.hypot(n[h].x-n[d].x,n[h].z-n[d].z);r[h]+m<r[d]&&(r[d]=r[h]+m,o[d]=h)}}if(o[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function nl(i,t,e,n){if(n==="yard"){i.push(...gx(t,e));return}n==="workshop"&&cc(t,e,Ws)&&i.push({x:1.95,z:1.15}),i.push(e)}function ps(i,t){const e=ud(i),n=ud(t),s=e.point,r=n.point;if(e.region===n.region){const d=[];return nl(d,s,r,e.region),d}const o=[{region:e.region,portals:[]}],a=new Set([e.region]);let l=null;for(;o.length>0;){const d=o.shift();for(const m of mx){let _=null,v=!0;if(m.a===d.region?(_=m.b,v=!0):m.b===d.region&&(_=m.a,v=!1),!_||a.has(_))continue;const g=[...d.portals,{portal:m,forward:v}];if(_===n.region){l=g;break}a.add(_),o.push({region:_,portals:g})}if(l)break}if(!l)return[r];const c=[];let u=s,h=e.region;for(const d of l){const m=d.forward?d.portal.pointA:d.portal.pointB,_=d.forward?d.portal.pointB:d.portal.pointA;nl(c,u,m,h),c.push(d.portal.mid),c.push(_),u=_,h=d.forward?d.portal.b:d.portal.a}return nl(c,u,r,h),c}const sa={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},fd="solstorm_hd2d_state_v2";function sn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Bo(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class _x{constructor(){Me(this,"state");Me(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(fd);if(!n)return Bo();const s=JSON.parse(n),r=Bo();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Bo()}}save(){try{window.localStorage.setItem(fd,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Bo(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=sa[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=sa[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=sn(r.varme+8),r.humor=sn(r.humor+6),r.energi=sn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t){this.state.resources.maltider>0&&(this.state.resources.maltider-=1),this.state.tableMealServed=!1;const e=this.state.characters[t].needs,n=e.hunger,s=e.humor;return e.hunger=sn(e.hunger+34),e.humor=sn(e.humor+18),e.energi=sn(e.energi+10),e.varme=sn(e.varme+8),this.save(),{hungerGain:e.hunger-n,humorGain:e.humor-s}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=sn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=sn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=sn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=sn(n.energi+(e===2?32:e===1?24:18)),n.varme=sn(n.varme+(e===2?14:8)),n.humor=sn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=sn(c.hunger-14),c.energi=sn(c.energi+10);const u=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=sn(c.varme+u),c.humor=sn(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const vx={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},xx={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function zo(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function Mx(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=vx[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+zo("Hunger","🍲",i.needs.hunger,"fill-hunger")+zo("Energi","⚡",i.needs.energi,"fill-energy")+zo("Värme","🔥",i.needs.varme,"fill-warmth")+zo("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class yx{constructor(t,e){Me(this,"activeTab","player");Me(this,"isOpen",!1);Me(this,"resBarEl");Me(this,"dayBadgeEl");Me(this,"modalEl");Me(this,"bodyEl");Me(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,u;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=Mx(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(h=>{const d=t.zoneTiers[h],m=d===0?"Bas":"T"+d,_=sa[h][1],v=sa[h][2],g=d===2?"Fullt utbyggd (T2)":(()=>{const p=d===0?_:v,A=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(d+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+A})();return'<div class="cost-row"><div><strong>'+xx[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class Sx{constructor(t){Me(this,"root");Me(this,"selected","wood");Me(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of hx){const r=qs[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const ar="../assets/animations/",Ci=document.getElementById("scene"),Pi=new rx({canvas:Ci,antialias:!0,powerPreference:"high-performance"});Pi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Pi.setSize(window.innerWidth,window.innerHeight);Pi.outputColorSpace=Oe;Pi.toneMapping=Ed;Pi.toneMappingExposure=1.06;Pi.shadowMap.enabled=!0;Pi.shadowMap.type=yd;const pn=new Tp,pu=new Yt("#d8cdb8"),Ex=new Yt("#cfdbe3"),bx=new Yt("#121b2a");pn.background=pu.clone();pn.fog=new bc("#d8cdb8",.014);const Zn=new In(34,window.innerWidth/window.innerHeight,.5,95),mu=new g0(16774366,7037e3,.92);pn.add(mu);const Nn=new M0(16770749,1.55);Nn.position.set(14,21,12);Nn.castShadow=!0;Nn.shadow.mapSize.set(1024,1024);Nn.shadow.camera.left=-18;Nn.shadow.camera.right=18;Nn.shadow.camera.top=16;Nn.shadow.camera.bottom=-16;Nn.shadow.camera.near=2;Nn.shadow.camera.far=52;Nn.shadow.bias=-8e-4;pn.add(Nn);const da=new m0,ua=ox(),qe=cx(ua,da);pn.add(qe.root);const we=new ux;for(const i of qe.anchors)we.register(i);pn.add(we.fxGroup);const pd=new Set(["idle","walk","chop","cook","carry","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),md=new Set(["idle","walk","eat","craft"]),Re=new Nc(da,{idle:{url:ar+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:ar+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...ax,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2}},"idle",1.88,ua.contactShadow,.54);Re.group.position.set(-3.1,.28,-1.35);pn.add(Re.group);const Ce=new Nc(da,{idle:{url:ar+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:ar+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,ua.contactShadow,.54);Ce.group.position.set(1.2,0,5.2);pn.add(Ce.group);const Mi=new Nc(da,{idle:{url:ar+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:ar+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,ua.contactShadow,.28);Mi.group.position.set(2.4,.28,-1.8);pn.add(Mi.group);const Ai=new Nt(new $r(.18,.34,24),new Ie({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ai.rotation.x=-Math.PI/2;Ai.visible=!1;pn.add(Ai);let Cr=99;function wx(i,t,e){Ai.position.set(i,t+.04,e),Ai.scale.setScalar(.5),Ai.visible=!0,Cr=0}const qo=[],Tx=new ti(.12,0);function Ax(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Nt(Tx,new Ie({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new L((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),pn.add(n),qo.push({mesh:n,vel:new L(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const fa=260,Zo=new Float32Array(fa*3),gu=new Float32Array(fa);for(let i=0;i<fa;i++)Zo[i*3]=(Math.random()-.5)*32,Zo[i*3+1]=Math.random()*14,Zo[i*3+2]=(Math.random()-.5)*28,gu[i]=1.1+Math.random()*1.3;const Fc=new Ke;Fc.setAttribute("position",new Rn(Zo,3));const Oc=new sc(Fc,new ea({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Oc.visible=!1;pn.add(Oc);let cs=!1,On=!1,ki=!1,Sn=0,il=0;const Ve=new _x,Zs=Ve.get(),ye={kitchen:Zs.zoneTiers.kitchen,workshop:Zs.zoneTiers.workshop,bedroom:Zs.zoneTiers.bedroom,yard:Zs.zoneTiers.yard},hc=["Base","T1","T2"],Rx={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},sl=document.getElementById("toast"),_u=document.getElementById("hint"),Pr=document.getElementById("btn-action");let gd=0;function Pe(i){sl.textContent=i,sl.classList.add("show"),_u.classList.add("faded"),window.clearTimeout(gd),gd=window.setTimeout(()=>sl.classList.remove("show"),2e3)}function vu(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=ye[t];qe.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=hc[e])})}const pa=new yx(Ve,{onAdvanceDay:()=>{const{summary:i}=Ve.advanceDay(On);Pe(i)},onResetState:()=>{Ve.reset();const i=Ve.get();for(const t of["kitchen","workshop","bedroom","yard"])ye[t]=i.zoneTiers[t];Si=!1,Yn=!1,qe.setMealServed(!1),vu(),Pe("Testdata nollställd (Dag 1)")}}),dc=new Sx(i=>{zc(i)});vu();qe.setMealServed(Zs.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(ye[t]+1)%3;if(!Ve.payUpgradeIfEnabled(t,e)){Pe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}ye[t]=e,Ve.setZoneTier(t,e),qe.setZoneTier(t,e),se&&se.zone===t&&e<se.minTier&&(we.releaseByOccupant("player"),se=null,Re.setAnim("idle")),on&&on.zone===t&&e<on.minTier&&(on=null),ce&&ce.zone===t&&e<ce.minTier&&(we.releaseByOccupant("erik"),ce=null,Ce.setAnim("idle")),Ge&&Ge.zone===t&&e<Ge.minTier&&(Ge=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=hc[e]),Ax(qe.zoneCenters[t]),Pe(`${Rx[t]} → ${hc[e]}`)})});const rl=document.getElementById("btn-night"),ol=document.getElementById("btn-snow"),al=document.getElementById("btn-cam");rl.addEventListener("click",()=>{cs=!cs,rl.setAttribute("aria-pressed",String(cs)),rl.innerHTML=cs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Pe(cs?"Night · Warm lanterns lit":"Swedish afternoon sun")});ol.addEventListener("click",()=>{On=!On,ol.setAttribute("aria-pressed",String(On)),ol.innerHTML=On?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',qe.setSnow(On),Oc.visible=On,Pe(On?"Winter snow settled":"Summer meadow restored")});al.addEventListener("click",()=>{ki=!ki,al.setAttribute("aria-pressed",String(ki)),al.innerHTML=ki?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',qe.tacticalGroup.visible=ki,Pe(ki?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let uc=[],on=null,se=null;const Cx=3.6;let rn="none",hs=0,Si=Zs.tableMealServed,Yn=!1,us=0;const Px=2.8;let yn="none",$s=0,Wn="wood",ll="wood",Tr=0;const ra=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],Lx=["workbench","well","utekok"],_d={x:-.42,z:.06};let yi=[],Ge=null,ce=null,Oi=1.6,Qs=0;function Bc(i){((ce==null?void 0:ce.id)===i||(Ge==null?void 0:Ge.id)===i)&&(we.releaseByOccupant("erik"),ce=null,Ge=null,Qs=(Qs+1)%ra.length,yi=ps({x:Ce.group.position.x,z:Ce.group.position.z},ra[Qs]),Oi=2.6)}function Dx(){const i=we.get("table_seat");i&&(we.releaseByOccupant("erik"),ce=null,Ge=i,yi=ps({x:Ce.group.position.x,z:Ce.group.position.z},i.standPos))}function xu(){if(Ve.get().tableMealServed||Si)return Pe("Mat står redan på bordet — ät upp den först!"),!1;const i=we.get("counter");return i?(rn="chop",hs=0,Qn(i.standPos,i,!0),Pe("Går till bänken för att laga mat..."),!0):!1}function Mu(i){Wn=i,dc.setSelected(i)}function zc(i){i&&uu(i)&&Mu(i);const t=we.get("workbench");return t?ye[t.zone]<t.minTier?(Qn(t.standPos,null),Pe(t.coldMessage),!1):(yn="craft",$s=0,Qn(t.standPos,t,!1,!0),Pe(qs[Wn].startToast),!0):!1}function kc(){return Si||Ve.get().tableMealServed}function Ix(){if(!kc())return!1;if(Yn)return!0;const i=we.get("table_seat");return i?(Bc("table_seat"),Qn(i.standPos,i),Yn=!0,us=0,Pe("Sätter sig och äter varm gryta"),!0):!1}function Ux(){Yn=!1,us=0,kc()&&(Ve.eatTableMeal("player"),Si=!1,qe.setMealServed(!1),Pe("Mätt & varm (+Hunger, +Energi)")),we.releaseByOccupant("player"),se=null,Re.setAnim("idle")}function Qn(i,t=null,e=!1,n=!1){Yn=!1,us=0,e||(rn="none",hs=0),n||(yn="none",$s=0),we.releaseByOccupant("player"),se=null,on=t,t&&Bc(t.id),uc=ps({x:Re.group.position.x,z:Re.group.position.z},i);const s=ha(i)==="yard"?0:.28;wx(i.x,s,i.z),_u.classList.add("faded")}function Hc(i){if(i==="counter"||i==="stove")return xu();if(i==="workbench")return zc();if((i==="table_serve"||i==="table_seat")&&kc())return Ix();const t=we.get(i);return t?ye[t.zone]<t.minTier?(Qn(t.standPos,null),Pe(t.coldMessage),!1):(Qn(t.standPos,t),Pe(`Walking to ${t.label}`),!0):!1}let Xn=null;Pr.addEventListener("click",()=>{Xn&&Hc(Xn.id)});const vd=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let cl=[],hl=1.6,dl=0;function ul(i,t,e,n){if(t.length===0)return!1;const s=t[0],r=s.x-i.group.position.x,o=s.z-i.group.position.z,a=Math.hypot(r,o);Math.abs(r)>.04&&i.setFlipX(r<0),a<=e*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,t.shift()):(i.group.position.x+=r/a*e*n,i.group.position.z+=o/a*e*n);const l=ia({x:i.group.position.x,z:i.group.position.z});i.group.position.x=l.x,i.group.position.z=l.z;const c=ha(l)==="yard"?0:.28;return i.group.position.y+=(c-i.group.position.y)*Math.min(1,n*12),t.length>0}const wi=new L(0,.4,.3);let lr=window.innerWidth<520?1.38:.96;function fc(){wi.x=Math.max(-7.5,Math.min(7.5,wi.x)),wi.z=Math.max(-5,Math.min(6.5,wi.z)),lr=Math.max(.68,Math.min(1.9,lr))}function yu(i){il+=((ki?1:0)-il)*Math.min(1,i*5.5);const e=new L(0,14.5,16.5),n=new L(0,22,6.2),s=e.lerp(n,il).multiplyScalar(lr);Zn.position.copy(wi).add(s),Zn.lookAt(wi.x,.2,wi.z)}const fl=new S0,pl=new Ft,Jn=new Map;let ms=null,fs=null,Wr=!1,tr=0;function Nx(i,t){const e=Ci.getBoundingClientRect();pl.x=(i-e.left)/e.width*2-1,pl.y=-((t-e.top)/e.height)*2+1,fl.setFromCamera(pl,Zn);const n=[];for(const o of we.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=fl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(we.get(o)){Hc(o);return}}const r=fl.intersectObjects(qe.walkableMeshes,!1);if(r.length>0){const o=r[0].point;Qn({x:o.x,z:o.z},null)}}Ci.addEventListener("pointerdown",i=>{if(!pa.isDrawerOpen()){if(Ci.setPointerCapture(i.pointerId),Jn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Jn.size===1)ms={x:i.clientX,y:i.clientY},fs={x:i.clientX,y:i.clientY},Wr=!1;else if(Jn.size===2){const t=[...Jn.values()];tr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),Wr=!0}}});Ci.addEventListener("pointermove",i=>{if(Jn.has(i.pointerId)){if(Jn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Jn.size===2){const t=[...Jn.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);tr>0&&(lr*=tr/Math.max(10,e),fc()),tr=e;return}if(ms&&fs){if(Math.hypot(i.clientX-ms.x,i.clientY-ms.y)>9&&(Wr=!0),Wr){const e=i.clientX-fs.x,n=i.clientY-fs.y,s=.024*lr;wi.x-=e*s,wi.z-=n*s,fc()}fs={x:i.clientX,y:i.clientY}}}});Ci.addEventListener("pointerup",i=>{Jn.delete(i.pointerId),Jn.size===0&&(!Wr&&ms&&Nx(i.clientX,i.clientY),ms=null,fs=null,tr=0)});Ci.addEventListener("pointercancel",i=>{Jn.delete(i.pointerId),ms=null,fs=null,tr=0});Ci.addEventListener("wheel",i=>{i.preventDefault(),lr*=i.deltaY>0?1.07:.93,fc()},{passive:!1});window.addEventListener("resize",()=>{Zn.aspect=window.innerWidth/window.innerHeight,Zn.updateProjectionMatrix(),Pi.setSize(window.innerWidth,window.innerHeight)});const Fx={0:new Yt(11708828),1:new Yt(14143166),2:new Yt(15590095)},Ox={0:new Yt(4871531),1:new Yt(6581373),2:new Yt(8156786)},Bx=new Yt(16578282),zx=new Yt(14542576),kx=new Yt(6190745),Hx=new Yt(16754773),Gx=new Yt(16743994),ml=new Yt,vi=new Yt;function gl(i,t){const e=i.group.position.x,n=i.group.position.z,s=ha({x:e,z:n});if(s==="yard")ml.copy(On?zx:Bx).lerp(kx,Sn);else{const l=ye[s];ml.copy(Fx[l]).lerp(Ox[l],Sn)}let r=0,o=!1;for(const l of qe.warmLights){if(l.light.intensity<=.05||l.light.parent&&!l.light.parent.visible||l.zone==="yard"!==(s==="yard"))continue;const u=e-l.light.position.x,h=n-l.light.position.z,d=u*u+h*h,m=Math.max(3.2,l.light.distance*.85);if(d<m*m){const _=Math.sqrt(d),g=Math.pow(1-_/m,1.5)*Math.min(1,l.light.intensity/3);l.zone==="kitchen"&&ye.kitchen===0&&g>r&&(o=!0),r=Math.min(.78,r+g*(.42+Sn*.36))}}if(vi.copy(ml),r>.01){const l=o?Gx:Hx;vi.lerp(l,r*.55),vi.r=Math.min(1.08,vi.r+r*.22),vi.g=Math.min(1.02,vi.g+r*.13),vi.b=Math.min(.96,vi.b+r*.04)}const a=s==="yard"?Bi.lerp(.78,.42,Sn):Bi.lerp(.72,.48,Sn);i.setLighting(vi,a,t)}let xd=performance.now(),ss=0;const _l=new Yt;function Su(i){requestAnimationFrame(Su);const t=Math.min(.05,(i-xd)/1e3);xd=i,ss+=t,yu(t),Sn+=((cs?1:0)-Sn)*Math.min(1,t*3.8);const n=On?Ex:pu;_l.copy(n).lerp(bx,Sn),pn.background.copy(_l),pn.fog.color.copy(_l),Nn.intensity=Bi.lerp(On?1.45:1.55,.14,Sn),Nn.color.setRGB(Bi.lerp(1,.48,Sn),Bi.lerp(.9,.58,Sn),Bi.lerp(.75,.85,Sn)),mu.intensity=Bi.lerp(.92,.21,Sn),qe.setNight(Sn);const s=we.getActiveStationIds();qe.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const h of qe.warmLights){const m=(!h.light.parent||h.light.parent.visible)&&ye[h.zone]>=h.minTier,_=1+Math.sin(ss*7.5+h.light.position.x*2)*h.flicker*.25+Math.sin(ss*13.2)*h.flicker*.12,v=h.zone==="kitchen"?ye.kitchen===0?.48:ye.kitchen===1?.54:.6:h.zone==="workshop"&&o?.55:.18,g=Bi.lerp(v,1.35,Sn);let p=1;h.zone==="kitchen"&&r&&(p=ye.kitchen===0?1.48:1.25),h.zone==="workshop"&&o&&(p=1.38),h.zone==="yard"&&a&&h.light.position.x<-5&&(p=1.32),h.light.intensity=m?h.baseIntensity*g*_*p:0}if(ul(Re,uc,Cx,t))Re.setAnim(rn==="carry_serve"||yn==="carry_store"?"carry":"walk");else if(on)if(ye[on.zone]>=on.minTier)if(Bc(on.id),we.reserve(on.id,"player"),se=on,on=null,Re.setFlipX(cd(se)),Re.setAnim(Oo(se.verb,pd,{tier:ye[se.zone],anchor:se,craftCategory:Wn})),Pe(se.id==="workbench"?qs[Wn].workToast:se.activeToast(ye[se.zone])),rn==="chop"&&se.id==="counter")hs=3.4;else if(rn==="cook"&&se.id==="stove")hs=3.8;else if(Yn&&se.id==="table_seat")us=Px,Re.setAnim("eat");else if(rn==="carry_serve"&&se.id==="table_serve"){const h=Ve.completeMealCook(ye.kitchen);Si=!0,qe.setMealServed(!0);const d=h.leveledUp?" · Matlagning NIVA UPP!":"";Pe(`Mat serverad! +${h.yieldMeals} Måltid (+28 XP)${d}`),Dx(),rn="served_pause",hs=1.1}else if(yn==="craft"&&se.id==="workbench")$s=3.6;else if(yn==="carry_store"&&se.id==="hall_storage"){const h=Ve.completeWorkbenchCraft("player",ye.workshop);qe.setCraftStored(!0);const d=h.unlockedGear?` · Ny: ${h.unlockedGear}!`:"";Pe(`${qs[Wn].doneToast} +${h.virkeGain} Virke (+${qs[Wn].xp} XP)${d}`),yn="stored_pause",$s=1}else(se.id==="well"||se.id==="radio"||se.id==="bed"||se.id==="utekok")&&(Tr=2.8);else Pe(on.coldMessage),on=null,se=null,rn="none",Re.setAnim("idle");else if(se)if(ye[se.zone]>=se.minTier){if(Re.setAnim(Yn&&se.id==="table_seat"?"eat":Oo(se.verb,pd,{tier:ye[se.zone],anchor:se,craftCategory:Wn})),Yn&&se.id==="table_seat"&&(us-=t,us<=0&&Ux()),Tr>0&&(Tr-=t,Tr<=0&&se)){const h=se.id;if(h==="workbench"){const d=Ve.completeWorkbenchCraft("player",ye.workshop),m=d.unlockedGear?` · Ny: ${d.unlockedGear}!`:"";Pe(`+${d.virkeGain} Virke (+24 Snickeri XP)${m}`)}else if(h==="well"){const d=Ve.completeWellDraw("player",ye.yard);Pe(`+${d.waterGain} Vatten (+18 Överlevnad XP)`)}else if(h==="radio"){const d=Ve.completeRadioScan("player");Pe(`Radiosignal #${d.signals} mottagen! (+25 Överlevnad XP)`)}else if(h==="bed")Ve.completeBedRest("player",ye.bedroom),Pe("Utvilad! +Energi & +Värme");else if(h==="utekok"){const d=Ve.completeMealCook(ye.yard);Pe(`Utekök klart! +${d.yieldMeals} Måltider (+28 XP)`)}Tr=4.2}if(rn!=="none"&&(hs-=t,hs<=0))if(rn==="chop"){const h=we.get("stove");h&&(rn="cook",Qn(h.standPos,h,!0))}else if(rn==="cook"){const h=we.get("table_serve");h&&(rn="carry_serve",Qn(h.standPos,h,!0),Pe("Carrying hot stew to the kitchen table..."))}else rn==="served_pause"&&(we.releaseByOccupant("player"),se=null,rn="none",Re.setAnim("idle"));if(yn!=="none"&&($s-=t,$s<=0))if(yn==="craft"){const h=we.get("hall_storage");h&&(yn="carry_store",Qn(h.standPos,h,!1,!0),Pe(qs[Wn].carryToast))}else yn==="stored_pause"&&(we.releaseByOccupant("player"),se=null,yn="none",Re.setAnim("idle"))}else we.releaseByOccupant("player"),se=null,rn="none",Re.setAnim("idle");else Re.setAnim("idle");{const h=we.get("workbench"),d=!!h&&ye[h.zone]>=h.minTier,m=(se==null?void 0:se.id)==="workbench"||(on==null?void 0:on.id)==="workbench",_=(ce==null?void 0:ce.id)==="workbench",v=(Xn==null?void 0:Xn.id)==="workbench",g=d&&!pa.isDrawerOpen()&&(v||m||yn==="craft");dc.setVisible(g);const p=m||yn==="craft"?Wn:_?ll:Wn;qe.setCraftCategoryProps(p,d&&(m||_||yn==="craft")),we.setCraftCategory(p)}let c=null,u=2.45;for(const h of we.all()){if(h.id==="table_seat"||h.id==="table_serve"||ye[h.zone]<h.minTier)continue;const d=Math.hypot(Re.group.position.x-h.standPos.x,Re.group.position.z-h.standPos.z);d<u&&(u=d,c=h)}if(Xn=c,Xn&&!se?((Xn.id==="counter"||Xn.id==="stove")&&(Ve.get().tableMealServed||Si)?Pr.textContent="Mat står på bordet":Pr.textContent=Xn.actionLabel(ye[Xn.zone]),Pr.classList.remove("hidden")):Pr.classList.add("hidden"),yi.length>0){const h=(Ge==null?void 0:Ge.id)==="table_seat"?2.85:1.85;ul(Ce,yi,h,t),Ce.setAnim("walk")}else if(Ge)Ge.id==="table_seat"&&Yn?(Ge=null,Oi=1.5):ye[Ge.zone]>=Ge.minTier&&we.reserve(Ge.id,"erik")?(ce=Ge,Ge=null,Ce.setFlipX(cd(ce)),Ce.setAnim(Oo(ce.verb,md,{tier:ye[ce.zone],anchor:ce,craftCategory:ll})),ce.id==="table_seat"?(Oi=9.5,Pe("Erik sat down to enjoy the warm stew!")):Oi=5.5+Math.random()*2.5):(Ge=null,Oi=1.2);else if(Ce.setAnim(ce?Oo(ce.verb,md,{tier:ye[ce.zone],anchor:ce,craftCategory:ll}):"idle"),Oi-=t,Oi<=0){if(ce){if(!(ce.id==="table_seat"&&Yn)){if(ce.id==="table_seat"&&(Si||Ve.get().tableMealServed)){const d=Ve.eatTableMeal("erik");Si=!1,qe.setMealServed(!1),Pe(`Erik åt upp grytan! +${d.hungerGain} Hunger, +${d.humorGain} Humör`)}else if(ce.id==="workbench"){const d=Ve.completeWorkbenchCraft("erik",ye.workshop);Pe(`Erik snickrade: +${d.virkeGain} Virke`)}else if(ce.id==="well"){const d=Ve.completeWellDraw("erik",ye.yard);Pe(`Erik hämtade vatten: +${d.waterGain} Vatten`)}}we.releaseByOccupant("erik"),ce=null}const h=Math.random()<.72?we.pickNpcAnchor("erik",ye,Lx):null;h?(Ge=h,yi=ps({x:Ce.group.position.x,z:Ce.group.position.z},h.standPos)):(Qs=(Qs+1)%ra.length,yi=ps({x:Ce.group.position.x,z:Ce.group.position.z},ra[Qs]),Oi=3+Math.random()*2.2)}(ce==null?void 0:ce.id)==="workbench"&&yi.length===0&&(Ce.group.position.x=ce.standPos.x+_d.x,Ce.group.position.z=ce.standPos.z+_d.z);{const h=Re.group.position,d=Ce.group.position,m=d.x-h.x,_=d.z-h.z,v=Math.hypot(m,_);if(v>.001&&v<.72&&uc.length===0&&yi.length===0){const A=(.72-v)*.5,w=m/v,x=_/v;ce?se||(h.x-=w*A,h.z-=x*A):(d.x+=w*A,d.z+=x*A)}const g=ia({x:h.x,z:h.z});h.x=g.x,h.z=g.z;const p=ia({x:d.x,z:d.z});d.x=p.x,d.z=p.z}if(cl.length>0?(ul(Mi,cl,1.45,t),Mi.setAnim("walk")):(Mi.setAnim("idle"),hl-=t,hl<=0&&(dl=(dl+1)%vd.length,cl=ps({x:Mi.group.position.x,z:Mi.group.position.z},vd[dl]),hl=2.8+Math.random()*3)),Re.setDrawOnTop((se==null?void 0:se.id)==="table_seat"&&Re.getAnim()==="eat"),Ce.setDrawOnTop((ce==null?void 0:ce.id)==="table_seat"&&Ce.getAnim()==="eat"),gl(Re,t),gl(Ce,t),gl(Mi,t),Re.update(t,Zn),Ce.update(t,Zn),Mi.update(t,Zn),qe.updateProps(ss,Zn),we.update(t,ss,ye),window.__hd2dState={playerAnim:Re.getAnim(),playerFrame:Re.getFrame(),playerPos:{x:+Re.group.position.x.toFixed(2),z:+Re.group.position.z.toFixed(2)},playerWallViolation:dd({x:Re.group.position.x,z:Re.group.position.z}),erikPos:{x:+Ce.group.position.x.toFixed(2),z:+Ce.group.position.z.toFixed(2)},erikWallViolation:dd({x:Ce.group.position.x,z:Ce.group.position.z}),zoneTiers:{...ye},isNight:cs,workingStation:(se==null?void 0:se.id)??null,erikStation:(ce==null?void 0:ce.id)??null,erikAnim:Ce.getAnim(),mealStep:rn,mealServed:Si,playerEatingMeal:Yn,playerEatTimer:+us.toFixed(2),workshopStep:yn,craftCategory:Wn,craftPickerVisible:dc.isVisible(),activeStations:[...s]},ki&&(qe.sightConePivot.rotation.y=Math.PI*.85+Math.sin(ss*.75)*.52),Cr<.55){Cr+=t;const h=Cr/.55;Ai.scale.setScalar(.6+h*1.45),Ai.material.opacity=(1-h)*.85,Cr>=.55&&(Ai.visible=!1)}for(let h=qo.length-1;h>=0;h--){const d=qo[h];if(d.life+=t,d.life>=d.maxLife){pn.remove(d.mesh),d.mesh.material.dispose(),qo.splice(h,1);continue}d.vel.y-=4.2*t,d.mesh.position.addScaledVector(d.vel,t);const m=d.life/d.maxLife;d.mesh.scale.setScalar(1-m*.7),d.mesh.material.opacity=(1-m)*.9}if(On){const h=Fc.attributes.position;for(let d=0;d<fa;d++){let m=h.getY(d)-gu[d]*t,_=h.getX(d)+Math.sin(ss*1.2+d)*.35*t;m<.1&&(m=13.5,_=(Math.random()-.5)*32),h.setXY(d,_,m)}h.needsUpdate=!0}Pi.render(pn,Zn)}window.__hd2dGoToStation=i=>Hc(i);window.__hd2dStartMealFlow=()=>xu();window.__hd2dProject=(i,t,e)=>{const n=new L(i,t,e).project(Zn),s=Ci.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>zc(i);window.__hd2dSetCraftCategory=i=>uu(i)?(Mu(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>Qn({x:i,z:t},null);window.__hd2dGameState=()=>Ve.get();window.__hd2dOpenSheet=i=>pa.open(i);window.__hd2dCloseSheet=()=>pa.close();window.__hd2dAssignErik=i=>{const t=we.get(i);return!t||ye[t.zone]<t.minTier?!1:(we.releaseByOccupant("erik"),ce=null,Ge=t,yi=ps({x:Ce.group.position.x,z:Ce.group.position.z},t.standPos),!0)};yu(1);requestAnimationFrame(Su);
