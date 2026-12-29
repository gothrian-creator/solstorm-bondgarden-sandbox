var qh=Object.defineProperty;var $h=(n,e,t)=>e in n?qh(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Fe=(n,e,t)=>$h(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="175",Kh=0,ed=1,jh=2,Du=1,Iu=2,fi=3,Wi=0,vn=1,bn=2,Gi=0,jr=1,Sl=2,td=3,nd=4,Jh=5,ar=100,Qh=101,ef=102,tf=103,nf=104,rf=200,sf=201,af=202,of=203,bl=204,Ml=205,lf=206,cf=207,df=208,uf=209,hf=210,ff=211,pf=212,mf=213,gf=214,wl=0,El=1,Tl=2,is=3,Al=4,Rl=5,Cl=6,Pl=7,ku=0,_f=1,xf=2,Vi=0,vf=1,yf=2,Sf=3,Uu=4,bf=5,Mf=6,wf=7,Fu=300,rs=301,ss=302,Ll=303,Dl=304,no=306,Is=1e3,jn=1001,Il=1002,ti=1003,Ef=1004,ea=1005,Mn=1006,go=1007,ur=1008,wi=1009,zu=1010,Nu=1011,ks=1012,Mc=1013,Sr=1014,_i=1015,Xs=1016,wc=1017,Ec=1018,Us=1020,Bu=35902,Ou=1021,Hu=1022,Jn=1023,Gu=1024,Vu=1025,Fs=1026,zs=1027,Xu=1028,Tc=1029,Wu=1030,Ac=1031,Rc=1033,za=33776,Na=33777,Ba=33778,Oa=33779,kl=35840,Ul=35841,Fl=35842,zl=35843,Nl=36196,Bl=37492,Ol=37496,Hl=37808,Gl=37809,Vl=37810,Xl=37811,Wl=37812,Zl=37813,Yl=37814,ql=37815,$l=37816,Kl=37817,jl=37818,Jl=37819,Ql=37820,ec=37821,Ha=36492,tc=36494,nc=36495,Zu=36283,ic=36284,rc=36285,sc=36286,Tf=3200,Af=3201,Yu=0,Rf=1,zi="",Zt="srgb",as="srgb-linear",qa="linear",kt="srgb",Tr=7680,id=519,Cf=512,Pf=513,Lf=514,qu=515,Df=516,If=517,kf=518,Uf=519,ac=35044,rd="300 es",xi=2e3,$a=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sd=1234567;const Jr=Math.PI/180,Ns=180/Math.PI;function yi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Cc(n,e){return(n%e+e)%e}function Ff(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function zf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ls(n,e,t){return(1-t)*n+t*e}function Nf(n,e,t,i){return Ls(n,e,1-Math.exp(-t*i))}function Bf(n,e=1){return e-Math.abs(Cc(n,e*2)-e)}function Of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Vf(n,e){return n+Math.random()*(e-n)}function Xf(n){return n*(.5-Math.random())}function Wf(n){n!==void 0&&(sd=n);let e=sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zf(n){return n*Jr}function Yf(n){return n*Ns}function qf(n){return(n&n-1)===0&&n!==0}function $f(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jf(n,e,t,i,r){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),d=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),x=o((i-e)/2);switch(r){case"XYX":n.set(l*u,c*h,c*f,l*d);break;case"YZY":n.set(c*f,l*u,c*h,l*d);break;case"ZXZ":n.set(c*h,c*f,l*u,l*d);break;case"XZX":n.set(l*u,c*x,c*m,l*d);break;case"YXY":n.set(c*m,l*u,c*x,l*d);break;case"ZYZ":n.set(c*x,c*m,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function It(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fi={DEG2RAD:Jr,RAD2DEG:Ns,generateUUID:yi,clamp:vt,euclideanModulo:Cc,mapLinear:Ff,inverseLerp:zf,lerp:Ls,damp:Nf,pingpong:Bf,smoothstep:Of,smootherstep:Hf,randInt:Gf,randFloat:Vf,randFloatSpread:Xf,seededRandom:Wf,degToRad:Zf,radToDeg:Yf,isPowerOfTwo:qf,ceilPowerOfTwo:$f,floorPowerOfTwo:Kf,setQuaternionFromProperEuler:jf,normalize:It,denormalize:qn};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,i,r,s,o,l,c,d){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,d)}set(e,t,i,r,s,o,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],c=i[6],d=i[1],u=i[4],h=i[7],f=i[2],m=i[5],x=i[8],S=r[0],g=r[3],p=r[6],L=r[1],D=r[4],T=r[7],G=r[2],U=r[5],z=r[8];return s[0]=o*S+l*L+c*G,s[3]=o*g+l*D+c*U,s[6]=o*p+l*T+c*z,s[1]=d*S+u*L+h*G,s[4]=d*g+u*D+h*U,s[7]=d*p+u*T+h*z,s[2]=f*S+m*L+x*G,s[5]=f*g+m*D+x*U,s[8]=f*p+m*T+x*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*o*u-t*l*d-i*s*u+i*l*c+r*s*d-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*o-l*d,f=l*c-u*s,m=d*s-o*c,x=t*h+i*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return e[0]=h*S,e[1]=(r*d-u*i)*S,e[2]=(l*i-r*o)*S,e[3]=f*S,e[4]=(u*t-r*c)*S,e[5]=(r*s-l*t)*S,e[6]=m*S,e[7]=(i*c-d*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){const c=Math.cos(s),d=Math.sin(s);return this.set(i*c,i*d,-i*(c*o+d*l)+o+e,-r*d,r*c,-r*(-d*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(_o.makeScale(e,t)),this}rotate(e){return this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new st;function $u(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jf(){const n=Bs("canvas");return n.style.display="block",n}const ad={};function Ga(n){n in ad||(ad[n]=!0,console.warn(n))}function Qf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ep(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const od=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?qa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:od,fromXYZ:ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:od,fromXYZ:ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const At=np();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ar;class ip{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=Bs("canvas")),Ar.width=e.width,Ar.height=e.height;const r=Ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rp=0;class Pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(xo(r[o].image)):s.push(xo(r[o]))}else s=xo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ip.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sp=0;class pn extends ds{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,i=jn,r=jn,s=Mn,o=ur,l=Jn,c=wi,d=pn.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=yi(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Fu;pn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,i=0,r=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],x=c[9],S=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+S)<.1&&Math.abs(x+g)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(d+1)/2,T=(m+1)/2,G=(p+1)/2,U=(u+f)/4,z=(h+S)/4,C=(x+g)/4;return D>T&&D>G?D<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(D),r=U/i,s=z/i):T>G?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=U/r,s=C/r):G<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(G),i=z/s,r=C/s),this.set(i,r,s,t),this}let L=Math.sqrt((g-x)*(g-x)+(h-S)*(h-S)+(f-u)*(f-u));return Math.abs(L)<.001&&(L=1),this.x=(g-x)/L,this.y=(h-S)/L,this.z=(f-u)/L,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class br extends ap{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ku extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let c=i[r+0],d=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],m=s[o+1],x=s[o+2],S=s[o+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=S;return}if(h!==S||c!==f||d!==m||u!==x){let g=1-l;const p=c*f+d*m+u*x+h*S,L=p>=0?1:-1,D=1-p*p;if(D>Number.EPSILON){const G=Math.sqrt(D),U=Math.atan2(G,p*L);g=Math.sin(g*U)/G,l=Math.sin(l*U)/G}const T=l*L;if(c=c*g+f*T,d=d*g+m*T,u=u*g+x*T,h=h*g+S*T,g===1-l){const G=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=G,d*=G,u*=G,h*=G}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const l=i[r],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o],f=s[o+1],m=s[o+2],x=s[o+3];return e[t]=l*x+u*h+c*m-d*f,e[t+1]=c*x+u*f+d*h-l*m,e[t+2]=d*x+u*m+l*f-c*h,e[t+3]=u*x-l*h-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,d=l(i/2),u=l(r/2),h=l(s/2),f=c(i/2),m=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"YXZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"ZXY":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"ZYX":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"YZX":this._x=f*u*h+d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h-f*m*x;break;case"XZY":this._x=f*u*h-d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=i+l+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-d)*m,this._z=(o-r)*m}else if(i>l&&i>h){const m=2*Math.sqrt(1+i-l-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+d)/m}else if(l>h){const m=2*Math.sqrt(1+l-i-h);this._w=(s-d)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-l);this._w=(o-r)/m,this._x=(s+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+o*l+r*d-s*c,this._y=r*u+o*c+s*l-i*d,this._z=s*u+o*d+i*c-r*l,this._w=o*u-i*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,d=2*(o*r-l*i),u=2*(l*t-s*r),h=2*(s*i-o*t);return this.x=t+c*d+o*h-l*u,this.y=i+c*u+l*d-s*h,this.z=r+c*h+s*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new O,cd=new Ws;class us{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),na.subVectors(this.max,gs),Rr.subVectors(e.a,gs),Cr.subVectors(e.b,gs),Pr.subVectors(e.c,gs),Ri.subVectors(Cr,Rr),Ci.subVectors(Pr,Cr),ji.subVectors(Rr,Pr);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!yo(t,Rr,Cr,Pr,na)||(t=[1,0,0,0,1,0,0,0,1],!yo(t,Rr,Cr,Pr,na))?!1:(ia.crossVectors(Ri,Ci),t=[ia.x,ia.y,ia.z],yo(t,Rr,Cr,Pr,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new O,new O,new O,new O,new O,new O,new O,new O],Gn=new O,ta=new us,Rr=new O,Cr=new O,Pr=new O,Ri=new O,Ci=new O,ji=new O,gs=new O,na=new O,ia=new O,Ji=new O;function yo(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ji.fromArray(n,s);const l=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),c=e.dot(Ji),d=t.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const lp=new us,_s=new O,So=new O;class Zs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):lp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(So.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(So)),this.expandByPoint(_s.copy(e.center).sub(So))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new O,bo=new O,ra=new O,Pi=new O,Mo=new O,sa=new O,wo=new O;class io{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bo.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(bo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ra),l=Pi.dot(this.direction),c=-Pi.dot(ra),d=Pi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,x;if(u>0)if(h=o*c-l,f=o*l-c,x=s*u,h>=0)if(f>=-x)if(f<=x){const S=1/u;h*=S,f*=S,m=h*(h+o*f+2*l)+f*(o*h+f+2*c)+d}else f=s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f<=-x?(h=Math.max(0,-(-o*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+d):(h=Math.max(0,-(o*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d);else f=o>0?-s:s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bo).addScaledVector(ra,f),m}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,r,s){Mo.subVectors(t,e),sa.subVectors(i,e),wo.crossVectors(Mo,sa);let o=this.direction.dot(wo),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Pi.subVectors(this.origin,e);const c=l*this.direction.dot(sa.crossVectors(Pi,sa));if(c<0)return null;const d=l*this.direction.dot(Mo.cross(Pi));if(d<0||c+d>o)return null;const u=-l*Pi.dot(wo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,i,r,s,o,l,c,d,u,h,f,m,x,S,g){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,d,u,h,f,m,x,S,g)}set(e,t,i,r,s,o,l,c,d,u,h,f,m,x,S,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=x,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),o=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*h,x=l*u,S=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+x*d,t[5]=f-S*d,t[9]=-l*c,t[2]=S-f*d,t[6]=x+m*d,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,m=c*h,x=d*u,S=d*h;t[0]=f+S*l,t[4]=x*l-m,t[8]=o*d,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=m*l-x,t[6]=S+f*l,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,m=c*h,x=d*u,S=d*h;t[0]=f-S*l,t[4]=-o*h,t[8]=x+m*l,t[1]=m+x*l,t[5]=o*u,t[9]=S-f*l,t[2]=-o*d,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,m=o*h,x=l*u,S=l*h;t[0]=c*u,t[4]=x*d-m,t[8]=f*d+S,t[1]=c*h,t[5]=S*d+f,t[9]=m*d-x,t[2]=-d,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,m=o*d,x=l*c,S=l*d;t[0]=c*u,t[4]=S-f*h,t[8]=x*h+m,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-d*u,t[6]=m*h+x,t[10]=f-S*h}else if(e.order==="XZY"){const f=o*c,m=o*d,x=l*c,S=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+S,t[5]=o*u,t[9]=m*h-x,t[2]=x*h-m,t[6]=l*u,t[10]=S*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cp,e,dp)}lookAt(e,t,i){const r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Li.crossVectors(i,En),Li.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Li.crossVectors(i,En)),Li.normalize(),aa.crossVectors(En,Li),r[0]=Li.x,r[4]=aa.x,r[8]=En.x,r[1]=Li.y,r[5]=aa.y,r[9]=En.y,r[2]=Li.z,r[6]=aa.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],c=i[8],d=i[12],u=i[1],h=i[5],f=i[9],m=i[13],x=i[2],S=i[6],g=i[10],p=i[14],L=i[3],D=i[7],T=i[11],G=i[15],U=r[0],z=r[4],C=r[8],y=r[12],M=r[1],N=r[5],q=r[9],K=r[13],J=r[2],ie=r[6],re=r[10],ce=r[14],ne=r[3],le=r[7],he=r[11],Te=r[15];return s[0]=o*U+l*M+c*J+d*ne,s[4]=o*z+l*N+c*ie+d*le,s[8]=o*C+l*q+c*re+d*he,s[12]=o*y+l*K+c*ce+d*Te,s[1]=u*U+h*M+f*J+m*ne,s[5]=u*z+h*N+f*ie+m*le,s[9]=u*C+h*q+f*re+m*he,s[13]=u*y+h*K+f*ce+m*Te,s[2]=x*U+S*M+g*J+p*ne,s[6]=x*z+S*N+g*ie+p*le,s[10]=x*C+S*q+g*re+p*he,s[14]=x*y+S*K+g*ce+p*Te,s[3]=L*U+D*M+T*J+G*ne,s[7]=L*z+D*N+T*ie+G*le,s[11]=L*C+D*q+T*re+G*he,s[15]=L*y+D*K+T*ce+G*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],m=e[14],x=e[3],S=e[7],g=e[11],p=e[15];return x*(+s*c*h-r*d*h-s*l*f+i*d*f+r*l*m-i*c*m)+S*(+t*c*m-t*d*f+s*o*f-r*o*m+r*d*u-s*c*u)+g*(+t*d*h-t*l*m-s*o*h+i*o*m+s*l*u-i*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*o*h-i*o*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],m=e[11],x=e[12],S=e[13],g=e[14],p=e[15],L=h*g*d-S*f*d+S*c*m-l*g*m-h*c*p+l*f*p,D=x*f*d-u*g*d-x*c*m+o*g*m+u*c*p-o*f*p,T=u*S*d-x*h*d+x*l*m-o*S*m-u*l*p+o*h*p,G=x*h*c-u*S*c-x*l*f+o*S*f+u*l*g-o*h*g,U=t*L+i*D+r*T+s*G;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=L*z,e[1]=(S*f*s-h*g*s-S*r*m+i*g*m+h*r*p-i*f*p)*z,e[2]=(l*g*s-S*c*s+S*r*d-i*g*d-l*r*p+i*c*p)*z,e[3]=(h*c*s-l*f*s-h*r*d+i*f*d+l*r*m-i*c*m)*z,e[4]=D*z,e[5]=(u*g*s-x*f*s+x*r*m-t*g*m-u*r*p+t*f*p)*z,e[6]=(x*c*s-o*g*s-x*r*d+t*g*d+o*r*p-t*c*p)*z,e[7]=(o*f*s-u*c*s+u*r*d-t*f*d-o*r*m+t*c*m)*z,e[8]=T*z,e[9]=(x*h*s-u*S*s-x*i*m+t*S*m+u*i*p-t*h*p)*z,e[10]=(o*S*s-x*l*s+x*i*d-t*S*d-o*i*p+t*l*p)*z,e[11]=(u*l*s-o*h*s-u*i*d+t*h*d+o*i*m-t*l*m)*z,e[12]=G*z,e[13]=(u*S*r-x*h*r+x*i*f-t*S*f-u*i*g+t*h*g)*z,e[14]=(x*l*r-o*S*r-x*i*c+t*S*c+o*i*g-t*l*g)*z,e[15]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*f+t*l*f)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,c=e.z,d=s*o,u=s*l;return this.set(d*o+i,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+i,u*c-r*o,0,d*c-r*l,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,d=s+s,u=o+o,h=l+l,f=s*d,m=s*u,x=s*h,S=o*u,g=o*h,p=l*h,L=c*d,D=c*u,T=c*h,G=i.x,U=i.y,z=i.z;return r[0]=(1-(S+p))*G,r[1]=(m+T)*G,r[2]=(x-D)*G,r[3]=0,r[4]=(m-T)*U,r[5]=(1-(f+p))*U,r[6]=(g+L)*U,r[7]=0,r[8]=(x+D)*z,r[9]=(g-L)*z,r[10]=(1-(f+S))*z,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Lr.set(r[0],r[1],r[2]).length();const o=Lr.set(r[4],r[5],r[6]).length(),l=Lr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);const d=1/s,u=1/o,h=1/l;return Vn.elements[0]*=d,Vn.elements[1]*=d,Vn.elements[2]*=d,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,o,l=xi){const c=this.elements,d=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(l===xi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(l===$a)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=xi){const c=this.elements,d=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*d,m=(i+r)*u;let x,S;if(l===xi)x=(o+s)*h,S=-2*h;else if(l===$a)x=s*h,S=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=S,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Lr=new O,Vn=new Bt,cp=new O(0,0,0),dp=new O(1,1,1),Li=new O,aa=new O,En=new O,dd=new Bt,ud=new Ws;class oi{constructor(e=0,t=0,i=0,r=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let up=0;const hd=new O,Dr=new Ws,di=new Bt,oa=new O,xs=new O,hp=new O,fp=new Ws,fd=new O(1,0,0),pd=new O(0,1,0),md=new O(0,0,1),gd={type:"added"},pp={type:"removed"},Ir={type:"childadded",child:null},Eo={type:"childremoved",child:null};class Qt extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new O,t=new oi,i=new Ws,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new st}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(xs,oa,this.up):di.lookAt(oa,xs,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(di),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),d=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),x=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Qt.DEFAULT_UP=new O(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new O,ui=new O,To=new O,hi=new O,kr=new O,Ur=new O,_d=new O,Ao=new O,Ro=new O,Co=new O,Po=new Ut,Lo=new Ut,Do=new Ut;class Pn{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xn.subVectors(e,t),r.cross(Xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xn.subVectors(r,t),ui.subVectors(i,t),To.subVectors(e,t);const o=Xn.dot(Xn),l=Xn.dot(ui),c=Xn.dot(To),d=ui.dot(ui),u=ui.dot(To),h=o*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(d*c-l*u)*f,x=(o*u-l*c)*f;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,r,s,o,l,c){return this.getBarycoord(e,t,i,r,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(l,hi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Po.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(e,t),Lo.fromBufferAttribute(e,i),Do.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Po,s.x),o.addScaledVector(Lo,s.y),o.addScaledVector(Do,s.z),o}static isFrontFacing(e,t,i,r){return Xn.subVectors(i,t),ui.subVectors(e,t),Xn.cross(ui).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Xn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Pn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,l;kr.subVectors(r,i),Ur.subVectors(s,i),Ao.subVectors(e,i);const c=kr.dot(Ao),d=Ur.dot(Ao);if(c<=0&&d<=0)return t.copy(i);Ro.subVectors(e,r);const u=kr.dot(Ro),h=Ur.dot(Ro);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(kr,o);Co.subVectors(e,s);const m=kr.dot(Co),x=Ur.dot(Co);if(x>=0&&m<=x)return t.copy(s);const S=m*d-c*x;if(S<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(i).addScaledVector(Ur,l);const g=u*x-m*h;if(g<=0&&h-u>=0&&m-x>=0)return _d.subVectors(s,r),l=(h-u)/(h-u+(m-x)),t.copy(r).addScaledVector(_d,l);const p=1/(g+S+f);return o=S*p,l=f*p,t.copy(i).addScaledVector(kr,o).addScaledVector(Ur,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},la={h:0,s:0,l:0};function Io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=Cc(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Io(o,s,e+1/3),this.g=Io(o,s,e),this.b=Io(o,s,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=ju[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return At.fromWorkingColorSpace(un.copy(this),e),Math.round(vt(un.r*255,0,255))*65536+Math.round(vt(un.g*255,0,255))*256+Math.round(vt(un.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(un.copy(this),t);const i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,d;const u=(l+o)/2;if(l===o)c=0,d=0;else{const h=o-l;switch(d=u<=.5?h/(o+l):h/(2-o-l),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Zt){At.fromWorkingColorSpace(un.copy(this),e);const t=un.r,i=un.g,r=un.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(la);const i=Ls(Di.h,la.h,t),r=Ls(Di.s,la.s,t),s=Ls(Di.l,la.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new He;He.NAMES=ju;let mp=0;class qi extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=jr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zt extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new O,ca=new nt;let gp=0;class Bn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}}class Ju extends Bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qu extends Bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Yt extends Bn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let _p=0;const Un=new Bt,ko=new Qt,Fr=new O,Tn=new us,vs=new us,rn=new O;class mn extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?Qu:Ju)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];vs.setFromBufferAttribute(l),this.morphTargetsRelative?(rn.addVectors(Tn.min,vs.min),Tn.expandByPoint(rn),rn.addVectors(Tn.max,vs.max),Tn.expandByPoint(rn)):(Tn.expandByPoint(vs.min),Tn.expandByPoint(vs.max))}Tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)rn.fromBufferAttribute(l,d),c&&(Fr.fromBufferAttribute(e,d),rn.add(Fr)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let C=0;C<i.count;C++)l[C]=new O,c[C]=new O;const d=new O,u=new O,h=new O,f=new nt,m=new nt,x=new nt,S=new O,g=new O;function p(C,y,M){d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),x.fromBufferAttribute(s,M),u.sub(d),h.sub(d),m.sub(f),x.sub(f);const N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(S.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),l[C].add(S),l[y].add(S),l[M].add(S),c[C].add(g),c[y].add(g),c[M].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let C=0,y=L.length;C<y;++C){const M=L[C],N=M.start,q=M.count;for(let K=N,J=N+q;K<J;K+=3)p(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const D=new O,T=new O,G=new O,U=new O;function z(C){G.fromBufferAttribute(r,C),U.copy(G);const y=l[C];D.copy(y),D.sub(G.multiplyScalar(G.dot(y))).normalize(),T.crossVectors(U,y);const N=T.dot(c[C])<0?-1:1;o.setXYZW(C,D.x,D.y,D.z,N)}for(let C=0,y=L.length;C<y;++C){const M=L[C],N=M.start,q=M.count;for(let K=N,J=N+q;K<J;K+=3)z(e.getX(K+0)),z(e.getX(K+1)),z(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new O,s=new O,o=new O,l=new O,c=new O,d=new O,u=new O,h=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,g),l.add(u),c.add(u),d.add(u),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let m=0,x=0;for(let S=0,g=c.length;S<g;S++){l.isInterleavedBufferAttribute?m=c[S]*l.data.stride+l.offset:m=c[S]*u;for(let p=0;p<u;p++)f[x++]=d[m++]}return new Bn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],m=e(f,i);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xd=new Bt,Qi=new io,da=new Zs,vd=new O,ua=new O,ha=new O,fa=new O,Uo=new O,pa=new O,yd=new O,ma=new O;class mt extends Qt{constructor(e=new mn,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){pa.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(Uo.fromBufferAttribute(h,e),o?pa.addScaledVector(Uo,u):pa.addScaledVector(Uo.sub(t),u))}t.add(pa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(da.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(da,vd)===null||Qi.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(xd.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(xd),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){const g=f[x],p=o[g.materialIndex],L=Math.max(g.start,m.start),D=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let T=L,G=D;T<G;T+=3){const U=l.getX(T),z=l.getX(T+1),C=l.getX(T+2);r=ga(this,p,e,i,d,u,h,U,z,C),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let g=x,p=S;g<p;g+=3){const L=l.getX(g),D=l.getX(g+1),T=l.getX(g+2);r=ga(this,o,e,i,d,u,h,L,D,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){const g=f[x],p=o[g.materialIndex],L=Math.max(g.start,m.start),D=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=L,G=D;T<G;T+=3){const U=T,z=T+1,C=T+2;r=ga(this,p,e,i,d,u,h,U,z,C),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let g=x,p=S;g<p;g+=3){const L=g,D=g+1,T=g+2;r=ga(this,o,e,i,d,u,h,L,D,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function xp(n,e,t,i,r,s,o,l){let c;if(e.side===vn?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Wi,l),c===null)return null;ma.copy(l),ma.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(ma);return d<t.near||d>t.far?null:{distance:d,point:ma.clone(),object:n}}function ga(n,e,t,i,r,s,o,l,c,d){n.getVertexPosition(l,ua),n.getVertexPosition(c,ha),n.getVertexPosition(d,fa);const u=xp(n,e,t,i,ua,ha,fa,yd);if(u){const h=new O;Pn.getBarycoord(yd,ua,ha,fa,h),r&&(u.uv=Pn.getInterpolatedAttribute(r,l,c,d,h,new nt)),s&&(u.uv1=Pn.getInterpolatedAttribute(s,l,c,d,h,new nt)),o&&(u.normal=Pn.getInterpolatedAttribute(o,l,c,d,h,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new O,materialIndex:0};Pn.getNormal(ua,ha,fa,f.normal),u.face=f,u.barycoord=h}return u}class Ti extends mn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],d=[],u=[],h=[];let f=0,m=0;x("z","y","x",-1,-1,i,t,e,o,s,0),x("z","y","x",1,-1,i,t,-e,o,s,1),x("x","z","y",1,1,e,i,t,r,o,2),x("x","z","y",1,-1,e,i,-t,r,o,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function x(S,g,p,L,D,T,G,U,z,C,y){const M=T/z,N=G/C,q=T/2,K=G/2,J=U/2,ie=z+1,re=C+1;let ce=0,ne=0;const le=new O;for(let he=0;he<re;he++){const Te=he*N-K;for(let rt=0;rt<ie;rt++){const _t=rt*M-q;le[S]=_t*L,le[g]=Te*D,le[p]=J,d.push(le.x,le.y,le.z),le[S]=0,le[g]=0,le[p]=U>0?1:-1,u.push(le.x,le.y,le.z),h.push(rt/z),h.push(1-he/C),ce+=1}}for(let he=0;he<C;he++)for(let Te=0;Te<z;Te++){const rt=f+Te+ie*he,_t=f+Te+ie*(he+1),se=f+(Te+1)+ie*(he+1),ve=f+(Te+1)+ie*he;c.push(rt,_t,ve),c.push(_t,se,ve),ne+=6}l.addGroup(m,ne,y),m+=ne,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const r in i)e[r]=i[r]}return e}function vp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function eh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const yp={clone:os,merge:xn};var Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class th extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new O,Sd=new nt,bd=new nt;class Cn extends th{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,bd),t.subVectors(bd,Sd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/d,r*=o.width/c,i*=o.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zr=-90,Nr=1;class Mp extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(zr,Nr,e,t);r.layers=this.layers,this.add(r);const s=new Cn(zr,Nr,e,t);s.layers=this.layers,this.add(s);const o=new Cn(zr,Nr,e,t);o.layers=this.layers,this.add(o);const l=new Cn(zr,Nr,e,t);l.layers=this.layers,this.add(l);const c=new Cn(zr,Nr,e,t);c.layers=this.layers,this.add(c);const d=new Cn(zr,Nr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,c]=t;for(const d of t)this.remove(d);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,d),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class nh extends pn{constructor(e=[],t=rs,i,r,s,o,l,c,d,u){super(e,t,i,r,s,o,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wp extends br{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Gi});s.uniforms.tEquirect.value=t;const o=new mt(r,s),l=t.minFilter;return t.minFilter===ur&&(t.minFilter=Mn),new Mp(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Ct extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ep={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,i),p=this._getHandJoint(d,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,x=.005;d.inputState.pinching&&f>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new Dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tp extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ap{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new O;class Ka{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ka(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oc extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Br;const ys=new O,Or=new O,Hr=new O,Gr=new nt,Ss=new nt,ih=new Bt,_a=new O,bs=new O,xa=new O,Md=new nt,zo=new nt,wd=new nt;class ja extends Qt{constructor(e=new oc){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new mn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ap(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new Ka(i,3,0,!1)),Br.setAttribute("uv",new Ka(i,2,3,!1))}this.geometry=Br,this.material=e,this.center=new nt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),ih.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Hr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;va(_a.set(-.5,-.5,0),Hr,o,Or,r,s),va(bs.set(.5,-.5,0),Hr,o,Or,r,s),va(xa.set(.5,.5,0),Hr,o,Or,r,s),Md.set(0,0),zo.set(1,0),wd.set(1,1);let l=e.ray.intersectTriangle(_a,bs,xa,!1,ys);if(l===null&&(va(bs.set(-.5,.5,0),Hr,o,Or,r,s),zo.set(0,1),l=e.ray.intersectTriangle(_a,xa,bs,!1,ys),l===null))return;const c=e.ray.origin.distanceTo(ys);c<e.near||c>e.far||t.push({distance:c,point:ys.clone(),uv:Pn.getInterpolation(ys,_a,bs,xa,Md,zo,wd,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function va(n,e,t,i,r,s){Gr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ss.x=s*Gr.x-r*Gr.y,Ss.y=r*Gr.x+s*Gr.y):Ss.copy(Gr),n.copy(e),n.x+=Ss.x,n.y+=Ss.y,n.applyMatrix4(ih)}const No=new O,Rp=new O,Cp=new st;class rr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=No.subVectors(i,t).cross(Rp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(No),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cp.getNormalMatrix(e),r=this.coplanarPoint(No).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const er=new Zs,ya=new O;class Ic{constructor(e=new rr,t=new rr,i=new rr,r=new rr,s=new rr,o=new rr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi){const i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],S=r[10],g=r[11],p=r[12],L=r[13],D=r[14],T=r[15];if(i[0].setComponents(c-s,f-d,g-m,T-p).normalize(),i[1].setComponents(c+s,f+d,g+m,T+p).normalize(),i[2].setComponents(c+o,f+u,g+x,T+L).normalize(),i[3].setComponents(c-o,f-u,g-x,T-L).normalize(),i[4].setComponents(c-l,f-h,g-S,T-D).normalize(),t===xi)i[5].setComponents(c+l,f+h,g+S,T+D).normalize();else if(t===$a)i[5].setComponents(l,h,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ya.x=r.normal.x>0?e.max.x:e.min.x,ya.y=r.normal.y>0?e.max.y:e.min.y,ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new O,Qa=new O,Ed=new Bt,Ms=new io,Sa=new Zs,Bo=new O,Td=new O;class Pp extends Qt{constructor(e=new mn,t=new kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ja.fromBufferAttribute(t,r-1),Qa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=s,e.ray.intersectsSphere(Sa)===!1)return;Ed.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Ed);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let S=m,g=x-1;S<g;S+=d){const p=u.getX(S),L=u.getX(S+1),D=ba(this,e,Ms,c,p,L,S);D&&t.push(D)}if(this.isLineLoop){const S=u.getX(x-1),g=u.getX(m),p=ba(this,e,Ms,c,S,g,x-1);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let S=m,g=x-1;S<g;S+=d){const p=ba(this,e,Ms,c,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=ba(this,e,Ms,c,x-1,m,x-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function ba(n,e,t,i,r,s,o){const l=n.geometry.attributes.position;if(Ja.fromBufferAttribute(l,r),Qa.fromBufferAttribute(l,s),t.distanceSqToSegment(Ja,Qa,Bo,Td)>i)return;Bo.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(Bo);if(!(d<e.near||d>e.far))return{distance:d,point:Td.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Ad=new O,Rd=new O;class rh extends Pp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ad.fromBufferAttribute(t,r),Rd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ad.distanceTo(Rd);e.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sh extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cd=new Bt,lc=new io,Ma=new Zs,wa=new O;class Lp extends Qt{constructor(e=new mn,t=new sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;Cd.copy(r).invert(),lc.copy(e.ray).applyMatrix4(Cd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=i.index,h=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,S=m;x<S;x++){const g=d.getX(x);wa.fromBufferAttribute(h,g),Pd(wa,g,c,r,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,S=m;x<S;x++)wa.fromBufferAttribute(h,x),Pd(wa,x,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Pd(n,e,t,i,r,s,o){const l=lc.distanceSqToPoint(n);if(l<t){const c=new O;lc.closestPointToPoint(n,c),c.applyMatrix4(i);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ni extends pn{constructor(e,t,i,r,s,o,l,c,d){super(e,t,i,r,s,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ah extends pn{constructor(e,t,i=Sr,r,s,o,l=ti,c=ti,d,u=Fs){if(u!==Fs&&u!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,l,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ys extends mn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let x=0;const S=[],g=i/2;let p=0;L(),o===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function L(){const T=new O,G=new O;let U=0;const z=(t-e)/i;for(let C=0;C<=s;C++){const y=[],M=C/s,N=M*(t-e)+e;for(let q=0;q<=r;q++){const K=q/r,J=K*c+l,ie=Math.sin(J),re=Math.cos(J);G.x=N*ie,G.y=-M*i+g,G.z=N*re,h.push(G.x,G.y,G.z),T.set(ie,z,re).normalize(),f.push(T.x,T.y,T.z),m.push(K,1-M),y.push(x++)}S.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const M=S[y][C],N=S[y+1][C],q=S[y+1][C+1],K=S[y][C+1];(e>0||y!==0)&&(u.push(M,N,K),U+=3),(t>0||y!==s-1)&&(u.push(N,q,K),U+=3)}d.addGroup(p,U,0),p+=U}function D(T){const G=x,U=new nt,z=new O;let C=0;const y=T===!0?e:t,M=T===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,g*M,0),f.push(0,M,0),m.push(.5,.5),x++;const N=x;for(let q=0;q<=r;q++){const J=q/r*c+l,ie=Math.cos(J),re=Math.sin(J);z.x=y*re,z.y=g*M,z.z=y*ie,h.push(z.x,z.y,z.z),f.push(0,M,0),U.x=ie*.5+.5,U.y=re*.5*M+.5,m.push(U.x,U.y),x++}for(let q=0;q<r;q++){const K=G+q,J=N+q;T===!0?u.push(J,J+1,K):u.push(J+1,J,K),C+=3}d.addGroup(p,C,T===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qs extends Ys{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,i,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends mn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];l(r),d(i),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(L){const D=new O,T=new O,G=new O;for(let U=0;U<t.length;U+=3)m(t[U+0],D),m(t[U+1],T),m(t[U+2],G),c(D,T,G,L)}function c(L,D,T,G){const U=G+1,z=[];for(let C=0;C<=U;C++){z[C]=[];const y=L.clone().lerp(T,C/U),M=D.clone().lerp(T,C/U),N=U-C;for(let q=0;q<=N;q++)q===0&&C===U?z[C][q]=y:z[C][q]=y.clone().lerp(M,q/N)}for(let C=0;C<U;C++)for(let y=0;y<2*(U-C)-1;y++){const M=Math.floor(y/2);y%2===0?(f(z[C][M+1]),f(z[C+1][M]),f(z[C][M])):(f(z[C][M+1]),f(z[C+1][M+1]),f(z[C+1][M]))}}function d(L){const D=new O;for(let T=0;T<s.length;T+=3)D.x=s[T+0],D.y=s[T+1],D.z=s[T+2],D.normalize().multiplyScalar(L),s[T+0]=D.x,s[T+1]=D.y,s[T+2]=D.z}function u(){const L=new O;for(let D=0;D<s.length;D+=3){L.x=s[D+0],L.y=s[D+1],L.z=s[D+2];const T=g(L)/2/Math.PI+.5,G=p(L)/Math.PI+.5;o.push(T,1-G)}x(),h()}function h(){for(let L=0;L<o.length;L+=6){const D=o[L+0],T=o[L+2],G=o[L+4],U=Math.max(D,T,G),z=Math.min(D,T,G);U>.9&&z<.1&&(D<.2&&(o[L+0]+=1),T<.2&&(o[L+2]+=1),G<.2&&(o[L+4]+=1))}}function f(L){s.push(L.x,L.y,L.z)}function m(L,D){const T=L*3;D.x=e[T+0],D.y=e[T+1],D.z=e[T+2]}function x(){const L=new O,D=new O,T=new O,G=new O,U=new nt,z=new nt,C=new nt;for(let y=0,M=0;y<s.length;y+=9,M+=6){L.set(s[y+0],s[y+1],s[y+2]),D.set(s[y+3],s[y+4],s[y+5]),T.set(s[y+6],s[y+7],s[y+8]),U.set(o[M+0],o[M+1]),z.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),G.copy(L).add(D).add(T).divideScalar(3);const N=g(G);S(U,M+0,L,N),S(z,M+2,D,N),S(C,M+4,T,N)}}function S(L,D,T,G){G<0&&L.x===1&&(o[D]=L.x-1),T.x===0&&T.z===0&&(o[D]=G/2/Math.PI+.5)}function g(L){return Math.atan2(L.z,-L.x)}function p(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.details)}}class $s extends Uc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $s(e.radius,e.detail)}}const Ea=new O,Ta=new O,Oo=new O,Aa=new Pn;class Dp extends mn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Jr*t),o=e.getIndex(),l=e.getAttribute("position"),c=o?o.count:l.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let x=0;x<c;x+=3){o?(d[0]=o.getX(x),d[1]=o.getX(x+1),d[2]=o.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:S,b:g,c:p}=Aa;if(S.fromBufferAttribute(l,d[0]),g.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),Aa.getNormal(Oo),h[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let L=0;L<3;L++){const D=(L+1)%3,T=h[L],G=h[D],U=Aa[u[L]],z=Aa[u[D]],C=`${T}_${G}`,y=`${G}_${T}`;y in f&&f[y]?(Oo.dot(f[y].normal)<=s&&(m.push(U.x,U.y,U.z),m.push(z.x,z.y,z.z)),f[y]=null):C in f||(f[C]={index0:d[L],index1:d[D],normal:Oo.clone()})}}for(const x in f)if(f[x]){const{index0:S,index1:g}=f[x];Ea.fromBufferAttribute(l,S),Ta.fromBufferAttribute(l,g),m.push(Ea.x,Ea.y,Ea.z),m.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new Yt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class On extends mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(i),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,m=[],x=[],S=[],g=[];for(let p=0;p<u;p++){const L=p*f-o;for(let D=0;D<d;D++){const T=D*h-s;x.push(T,-L,0),S.push(0,0,1),g.push(D/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let L=0;L<l;L++){const D=L+d*p,T=L+d*(p+1),G=L+1+d*(p+1),U=L+1+d*p;m.push(D,T,U),m.push(T,G,U)}this.setIndex(m),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ks extends mn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let h=e;const f=(t-e)/r,m=new O,x=new nt;for(let S=0;S<=r;S++){for(let g=0;g<=i;g++){const p=s+g/i*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let S=0;S<r;S++){const g=S*(i+1);for(let p=0;p<i;p++){const L=p+g,D=L,T=L+i+1,G=L+i+2,U=L+1;l.push(D,T,U),l.push(T,G,U)}}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class js extends mn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let d=0;const u=[],h=new O,f=new O,m=[],x=[],S=[],g=[];for(let p=0;p<=i;p++){const L=[],D=p/i;let T=0;p===0&&o===0?T=.5/t:p===i&&c===Math.PI&&(T=-.5/t);for(let G=0;G<=t;G++){const U=G/t;h.x=-e*Math.cos(r+U*s)*Math.sin(o+D*l),h.y=e*Math.cos(o+D*l),h.z=e*Math.sin(r+U*s)*Math.sin(o+D*l),x.push(h.x,h.y,h.z),f.copy(h).normalize(),S.push(f.x,f.y,f.z),g.push(U+T,1-D),L.push(d++)}u.push(L)}for(let p=0;p<i;p++)for(let L=0;L<t;L++){const D=u[p][L+1],T=u[p][L],G=u[p+1][L],U=u[p+1][L+1];(p!==0||o>0)&&m.push(D,T,U),(p!==i-1||c<Math.PI)&&m.push(T,G,U)}this.setIndex(m),this.setAttribute("position",new Yt(x,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xr extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ip extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kp extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ld={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Up{constructor(e,t,i){const r=this;let s=!1,o=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const m=d[h],x=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Fp=new Up;class Fc{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";class zp extends Fc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ld.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const l=Bs("img");function c(){u(),Ld.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class Np extends Fc{constructor(e){super(e)}load(e,t,i,r){const s=new pn,o=new zp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class zc extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Bp extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ho=new Bt,Dd=new O,Id=new O;class oh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kd=new Bt,ws=new O,Go=new O;class Op extends oh{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(ws),Go.copy(i.position),Go.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Go),i.updateMatrixWorld(),r.makeTranslation(-ws.x,-ws.y,-ws.z),kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kd)}}class Ra extends zc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class lh extends th{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hp extends oh{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gp extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Hp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vp extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Ud=new Bt;class Xp{constructor(e,t,i=0,r=1/0){this.ray=new io(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ud),this}intersectObject(e,t=!0,i=[]){return cc(e,this,i,t),i.sort(Fd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)cc(e[r],this,i,t);return i.sort(Fd),i}}function Fd(n,e){return n.distance-e.distance}function cc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,l=s.length;o<l;o++)cc(s[o],e,t,!0)}}function zd(n,e,t,i){const r=Wp(i);switch(t){case Ou:return n*e;case Gu:return n*e;case Vu:return n*e*2;case Xu:return n*e/r.components*r.byteLength;case Tc:return n*e/r.components*r.byteLength;case Wu:return n*e*2/r.components*r.byteLength;case Ac:return n*e*2/r.components*r.byteLength;case Hu:return n*e*3/r.components*r.byteLength;case Jn:return n*e*4/r.components*r.byteLength;case Rc:return n*e*4/r.components*r.byteLength;case za:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ba:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case zl:return Math.max(n,16)*Math.max(e,8)/4;case kl:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ha:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zu:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(n){switch(n){case wi:case zu:return{byteLength:1,components:1};case ks:case Nu:case Xs:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case Sr:case Mc:case _i:return{byteLength:4,components:1};case Bu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ch(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Zp(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<h.length;m++){const x=h[f],S=h[m];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,h[f]=S)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){const S=h[m];n.bufferSubData(d,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,Wm=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,eg=`#define DISTANCE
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
}`,tg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,fg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,xg=`#define TOON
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
}`,vg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Yp,alphahash_pars_fragment:qp,alphamap_fragment:$p,alphamap_pars_fragment:Kp,alphatest_fragment:jp,alphatest_pars_fragment:Jp,aomap_fragment:Qp,aomap_pars_fragment:em,batching_pars_vertex:tm,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:rm,bsdfs:sm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:um,color_fragment:hm,color_pars_fragment:fm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:_m,defaultnormal_vertex:xm,displacementmap_pars_vertex:vm,displacementmap_vertex:ym,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:Mm,colorspace_pars_fragment:wm,envmap_fragment:Em,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Am,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Im,gradientmap_pars_fragment:km,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:zm,lights_pars_begin:Nm,lights_toon_fragment:Om,lights_toon_pars_fragment:Hm,lights_phong_fragment:Gm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Xm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Zm,lights_fragment_maps:Ym,lights_fragment_end:qm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Jm,map_fragment:Qm,map_pars_fragment:e0,map_particle_fragment:t0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:r0,morphinstance_vertex:s0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:d0,normal_fragment_maps:u0,normal_pars_fragment:h0,normal_pars_vertex:f0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:v0,opaque_fragment:y0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:M0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:I0,skinning_vertex:k0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:z0,tonemapping_fragment:N0,tonemapping_pars_fragment:B0,transmission_fragment:O0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:V0,uv_vertex:X0,worldpos_vertex:W0,background_vert:Z0,background_frag:Y0,backgroundCube_vert:q0,backgroundCube_frag:$0,cube_vert:K0,cube_frag:j0,depth_vert:J0,depth_frag:Q0,distanceRGBA_vert:eg,distanceRGBA_frag:tg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:rg,linedashed_frag:sg,meshbasic_vert:ag,meshbasic_frag:og,meshlambert_vert:lg,meshlambert_frag:cg,meshmatcap_vert:dg,meshmatcap_frag:ug,meshnormal_vert:hg,meshnormal_frag:fg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:_g,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:yg,points_frag:Sg,shadow_vert:bg,shadow_frag:Mg,sprite_vert:wg,sprite_frag:Eg},we={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ri={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ri.physical={uniforms:xn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Ca={r:0,b:0,g:0},tr=new oi,Tg=new Bt;function Ag(n,e,t,i,r,s,o){const l=new He(0);let c=s===!0?0:1,d,u,h=null,f=0,m=null;function x(D){let T=D.isScene===!0?D.background:null;return T&&T.isTexture&&(T=(D.backgroundBlurriness>0?t:e).get(T)),T}function S(D){let T=!1;const G=x(D);G===null?p(l,c):G&&G.isColor&&(p(G,1),T=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(D,T){const G=x(T);G&&(G.isCubeTexture||G.mapping===no)?(u===void 0&&(u=new mt(new Ti(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:os(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),tr.copy(T.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(tr)),u.material.toneMapped=At.getTransfer(G.colorSpace)!==kt,(h!==G||f!==G.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=G,f=G.version,m=n.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(d===void 0&&(d=new mt(new On(2,2),new Zi({name:"BackgroundMaterial",uniforms:os(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=G,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=At.getTransfer(G.colorSpace)!==kt,G.matrixAutoUpdate===!0&&G.updateMatrix(),d.material.uniforms.uvTransform.value.copy(G.matrix),(h!==G||f!==G.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=G,f=G.version,m=n.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null))}function p(D,T){D.getRGB(Ca,eh(n)),i.buffers.color.setClear(Ca.r,Ca.g,Ca.b,T,o)}function L(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(D,T=1){l.set(D),c=T,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(D){c=D,p(l,c)},render:S,addToRenderList:g,dispose:L}}function Rg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function l(M,N,q,K,J){let ie=!1;const re=h(K,q,N);s!==re&&(s=re,d(s.object)),ie=m(M,K,q,J),ie&&x(M,K,q,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ie||o)&&(o=!1,T(M,N,q,K),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function d(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,N,q){const K=q.wireframe===!0;let J=i[M.id];J===void 0&&(J={},i[M.id]=J);let ie=J[N.id];ie===void 0&&(ie={},J[N.id]=ie);let re=ie[K];return re===void 0&&(re=f(c()),ie[K]=re),re}function f(M){const N=[],q=[],K=[];for(let J=0;J<t;J++)N[J]=0,q[J]=0,K[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:K,object:M,attributes:{},index:null}}function m(M,N,q,K){const J=s.attributes,ie=N.attributes;let re=0;const ce=q.getAttributes();for(const ne in ce)if(ce[ne].location>=0){const he=J[ne];let Te=ie[ne];if(Te===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),he===void 0||he.attribute!==Te||Te&&he.data!==Te.data)return!0;re++}return s.attributesNum!==re||s.index!==K}function x(M,N,q,K){const J={},ie=N.attributes;let re=0;const ce=q.getAttributes();for(const ne in ce)if(ce[ne].location>=0){let he=ie[ne];he===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));const Te={};Te.attribute=he,he&&he.data&&(Te.data=he.data),J[ne]=Te,re++}s.attributes=J,s.attributesNum=re,s.index=K}function S(){const M=s.newAttributes;for(let N=0,q=M.length;N<q;N++)M[N]=0}function g(M){p(M,0)}function p(M,N){const q=s.newAttributes,K=s.enabledAttributes,J=s.attributeDivisors;q[M]=1,K[M]===0&&(n.enableVertexAttribArray(M),K[M]=1),J[M]!==N&&(n.vertexAttribDivisor(M,N),J[M]=N)}function L(){const M=s.newAttributes,N=s.enabledAttributes;for(let q=0,K=N.length;q<K;q++)N[q]!==M[q]&&(n.disableVertexAttribArray(q),N[q]=0)}function D(M,N,q,K,J,ie,re){re===!0?n.vertexAttribIPointer(M,N,q,J,ie):n.vertexAttribPointer(M,N,q,K,J,ie)}function T(M,N,q,K){S();const J=K.attributes,ie=q.getAttributes(),re=N.defaultAttributeValues;for(const ce in ie){const ne=ie[ce];if(ne.location>=0){let le=J[ce];if(le===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){const he=le.normalized,Te=le.itemSize,rt=e.get(le);if(rt===void 0)continue;const _t=rt.buffer,se=rt.type,ve=rt.bytesPerElement,Le=se===n.INT||se===n.UNSIGNED_INT||le.gpuType===Mc;if(le.isInterleavedBufferAttribute){const Se=le.data,Y=Se.stride,ut=le.offset;if(Se.isInstancedInterleavedBuffer){for(let Be=0;Be<ne.locationSize;Be++)p(ne.location+Be,Se.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<ne.locationSize;Be++)g(ne.location+Be);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Be=0;Be<ne.locationSize;Be++)D(ne.location+Be,Te/ne.locationSize,se,he,Y*ve,(ut+Te/ne.locationSize*Be)*ve,Le)}else{if(le.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)p(ne.location+Se,le.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Se=0;Se<ne.locationSize;Se++)g(ne.location+Se);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Se=0;Se<ne.locationSize;Se++)D(ne.location+Se,Te/ne.locationSize,se,he,Te*ve,Te/ne.locationSize*Se*ve,Le)}}else if(re!==void 0){const he=re[ce];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(ne.location,he);break;case 3:n.vertexAttrib3fv(ne.location,he);break;case 4:n.vertexAttrib4fv(ne.location,he);break;default:n.vertexAttrib1fv(ne.location,he)}}}}L()}function G(){C();for(const M in i){const N=i[M];for(const q in N){const K=N[q];for(const J in K)u(K[J].object),delete K[J];delete N[q]}delete i[M]}}function U(M){if(i[M.id]===void 0)return;const N=i[M.id];for(const q in N){const K=N[q];for(const J in K)u(K[J].object),delete K[J];delete N[q]}delete i[M.id]}function z(M){for(const N in i){const q=i[N];if(q[M.id]===void 0)continue;const K=q[M.id];for(const J in K)u(K[J].object),delete K[J];delete q[M.id]}}function C(){y(),o=!0,s!==r&&(s=r,d(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:y,dispose:G,releaseStatesOfGeometry:U,releaseStatesOfProgram:z,initAttributes:S,enableAttribute:g,disableUnusedAttributes:L}}function Cg(n,e,t){let i;function r(d){i=d}function s(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function o(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),t.update(u,i,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];t.update(m,i,1)}function c(d,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)o(d[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,u,0,f,0,h);let x=0;for(let S=0;S<h;S++)x+=u[S]*f[S];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Pg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(z){return!(z!==Jn&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(z){const C=z===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==wi&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==_i&&!C)}function c(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),L=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=x>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:L,maxVaryings:D,maxFragmentUniforms:T,vertexTextures:G,maxSamples:U}}function Lg(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new rr,l=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const x=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):d();else{const L=s?0:i,D=L*4;let T=p.clippingState||null;c.value=T,T=u(x,f,D,m);for(let G=0;G!==D;++G)T[G]=t[G];p.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,x){const S=h!==null?h.length:0;let g=null;if(S!==0){if(g=c.value,x!==!0||g===null){const p=m+S*4,L=f.matrixWorldInverse;l.getNormalMatrix(L),(g===null||g.length<p)&&(g=new Float32Array(p));for(let D=0,T=m;D!==S;++D,T+=4)o.copy(h[D]).applyMatrix4(L,l),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}function Dg(n){let e=new WeakMap;function t(o,l){return l===Ll?o.mapping=rs:l===Dl&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===Ll||l===Dl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new wp(c.height);return d.fromEquirectangularTexture(n,o),e.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Yr=4,Nd=[.125,.215,.35,.446,.526,.582],or=20,Vo=new lh,Bd=new He;let Xo=null,Wo=0,Zo=0,Yo=!1;const sr=(1+Math.sqrt(5))/2,Vr=1/sr,Od=[new O(-sr,Vr,0),new O(sr,Vr,0),new O(-Vr,0,sr),new O(Vr,0,sr),new O(0,sr,-Vr),new O(0,sr,Vr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ig=new O;class Hd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:l=Ig}=s;Xo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Wo,Zo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Xs,format:Jn,colorSpace:as,depthBuffer:!1},r=Gd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kg(s)),this._blurMaterial=Ug(s,e,t)}return r}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,i,r,s){const c=new Cn(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Bd),h.toneMapping=Vi,h.autoClear=!1;const x=new zt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),S=new mt(new Ti,x);let g=!1;const p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,g=!0):(x.color.copy(Bd),g=!0);for(let L=0;L<6;L++){const D=L%3;D===0?(c.up.set(0,d[L],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[L],s.y,s.z)):D===1?(c.up.set(0,0,d[L]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[L],s.z)):(c.up.set(0,d[L],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[L]));const T=this._cubeSize;Pa(r,D*T,L>2?T:0,T,T),h.setRenderTarget(r),g&&h.render(S,c),h.render(e,c)}S.geometry.dispose(),S.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Pa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Vo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Od[(r-s-1)%Od.length];this._blur(e,s-1,s,o,l)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new mt(this._lodPlanes[r],d),f=d.uniforms,m=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*or-1),S=s/x,g=isFinite(s)?1+Math.floor(u*S):or;g>or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);const p=[];let L=0;for(let z=0;z<or;++z){const C=z/S,y=Math.exp(-C*C/2);p.push(y),z===0?L+=y:z<g&&(L+=2*y)}for(let z=0;z<p.length;z++)p[z]=p[z]/L;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:D}=this;f.dTheta.value=x,f.mipInt.value=D-i;const T=this._sizeLods[r],G=3*T*(r>D-Yr?r-D+Yr:0),U=4*(this._cubeSize-T);Pa(t,G,U,3*T,2*T),c.setRenderTarget(t),c.render(h,Vo)}}function kg(n){const e=[],t=[],i=[];let r=n;const s=n-Yr+1+Nd.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);t.push(l);let c=1/l;o>n-Yr?c=Nd[o-n+Yr-1]:o===0&&(c=0),i.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,x=6,S=3,g=2,p=1,L=new Float32Array(S*x*m),D=new Float32Array(g*x*m),T=new Float32Array(p*x*m);for(let U=0;U<m;U++){const z=U%3*2/3-1,C=U>2?0:-1,y=[z,C,0,z+2/3,C,0,z+2/3,C+1,0,z,C,0,z+2/3,C+1,0,z,C+1,0];L.set(y,S*x*U),D.set(f,g*x*U);const M=[U,U,U,U,U,U];T.set(M,p*x*U)}const G=new mn;G.setAttribute("position",new Bn(L,S)),G.setAttribute("uv",new Bn(D,g)),G.setAttribute("faceIndex",new Bn(T,p)),e.push(G),r>Yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gd(n,e,t){const i=new br(n,e,t);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ug(n,e,t){const i=new Float32Array(or),r=new O(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Vd(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Xd(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function Fg(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Ll||c===Dl,u=c===rs||c===ss;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new Hd(n)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const m=l.image;return d&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Hd(n)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function zg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ga("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ng(n,e,t,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(h){const f=[],m=h.index,x=h.attributes.position;let S=0;if(m!==null){const L=m.array;S=m.version;for(let D=0,T=L.length;D<T;D+=3){const G=L[D+0],U=L[D+1],z=L[D+2];f.push(G,U,U,z,z,G)}}else if(x!==void 0){const L=x.array;S=x.version;for(let D=0,T=L.length/3-1;D<T;D+=3){const G=D+0,U=D+1,z=D+2;f.push(G,U,U,z,z,G)}}else return;const g=new($u(f)?Qu:Ju)(f,1);g.version=S;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Bg(n,e,t){let i;function r(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*o),t.update(m,i,1)}function d(f,m,x){x!==0&&(n.drawElementsInstanced(i,m,s,f*o,x),t.update(m,i,x))}function u(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,i,1)}function h(f,m,x,S){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],S[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,S,0,x);let p=0;for(let L=0;L<x;L++)p+=m[L]*S[L];t.update(p,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Og(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Hg(n,e,t){const i=new WeakMap,r=new Ut;function s(o,l,c){const d=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let M=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],L=l.morphAttributes.normal||[],D=l.morphAttributes.color||[];let T=0;x===!0&&(T=1),S===!0&&(T=2),g===!0&&(T=3);let G=l.attributes.position.count*T,U=1;G>e.maxTextureSize&&(U=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const z=new Float32Array(G*U*4*h),C=new Ku(z,G,U,h);C.type=_i,C.needsUpdate=!0;const y=T*4;for(let N=0;N<h;N++){const q=p[N],K=L[N],J=D[N],ie=G*U*4*N;for(let re=0;re<q.count;re++){const ce=re*y;x===!0&&(r.fromBufferAttribute(q,re),z[ie+ce+0]=r.x,z[ie+ce+1]=r.y,z[ie+ce+2]=r.z,z[ie+ce+3]=0),S===!0&&(r.fromBufferAttribute(K,re),z[ie+ce+4]=r.x,z[ie+ce+5]=r.y,z[ie+ce+6]=r.z,z[ie+ce+7]=0),g===!0&&(r.fromBufferAttribute(J,re),z[ie+ce+8]=r.x,z[ie+ce+9]=r.y,z[ie+ce+10]=r.z,z[ie+ce+11]=J.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new nt(G,U)},i.set(l,f),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<d.length;g++)x+=d[g];const S=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",S),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Gg(n,e,t,i){let r=new WeakMap;function s(c){const d=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const dh=new pn,Wd=new ah(1,1),uh=new Ku,hh=new op,fh=new nh,Zd=[],Yd=[],qd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zd[r];if(s===void 0&&(s=new Float32Array(r),Zd[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ro(n,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function Wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function Yg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Kd.set(i),n.uniformMatrix2fv(this.addr,!1,Kd),tn(t,i)}}function qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;$d.set(i),n.uniformMatrix3fv(this.addr,!1,$d),tn(t,i)}}function $g(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;qd.set(i),n.uniformMatrix4fv(this.addr,!1,qd),tn(t,i)}}function Kg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function e_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function n_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function r_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Wd.compareFunction=qu,s=Wd):s=dh,t.setTexture2D(e||s,r)}function s_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||hh,r)}function a_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||fh,r)}function o_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||uh,r)}function l_(n){switch(n){case 5126:return Vg;case 35664:return Xg;case 35665:return Wg;case 35666:return Zg;case 35674:return Yg;case 35675:return qg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){const t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function u_(n,e){const t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function h_(n,e){const t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function f_(n,e){const t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function p_(n,e){const t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function m_(n,e){const t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function g_(n,e){n.uniform1iv(this.addr,e)}function __(n,e){n.uniform2iv(this.addr,e)}function x_(n,e){n.uniform3iv(this.addr,e)}function v_(n,e){n.uniform4iv(this.addr,e)}function y_(n,e){n.uniform1uiv(this.addr,e)}function S_(n,e){n.uniform2uiv(this.addr,e)}function b_(n,e){n.uniform3uiv(this.addr,e)}function M_(n,e){n.uniform4uiv(this.addr,e)}function w_(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||dh,s[o])}function E_(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hh,s[o])}function T_(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||fh,s[o])}function A_(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||uh,s[o])}function R_(n){switch(n){case 5126:return c_;case 35664:return d_;case 35665:return u_;case 35666:return h_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return S_;case 36295:return b_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}}class P_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class L_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function jd(n,e){n.seq.push(e),n.map[e.id]=e}function D_(n,e,t){const i=n.name,r=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),o=qo.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===r){jd(t,d===void 0?new C_(l,n,e):new P_(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new L_(l),jd(t,h)),t=h}}}class Va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);D_(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Jd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const I_=37297;let k_=0;function U_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const Qd=new st;function F_(n){At._getMatrix(Qd,At.workingColorSpace,n);const e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case qa:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function eu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+U_(n.getShaderSource(e),o)}else return r}function z_(n,e){const t=F_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function N_(n,e){let t;switch(e){case vf:t="Linear";break;case yf:t="Reinhard";break;case Sf:t="Cineon";break;case Uu:t="ACESFilmic";break;case Mf:t="AgX";break;case wf:t="Neutral";break;case bf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new O;function B_(){At.getLuminanceCoefficients(La);const n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function H_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Rs(n){return n!==""}function tu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(n){return n.replace(V_,W_)}const X_=new Map;function W_(n,e){let t=at[e];if(t===void 0){const i=X_.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(n){return n.replace(Z_,Y_)}function Y_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ru(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function q_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function $_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function j_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ku:e="ENVMAP_BLENDING_MULTIPLY";break;case _f:e="ENVMAP_BLENDING_MIX";break;case xf:e="ENVMAP_BLENDING_ADD";break}return e}function J_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q_(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=q_(t),d=$_(t),u=K_(t),h=j_(t),f=J_(t),m=O_(t),x=H_(s),S=r.createProgram();let g,p,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(g=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?at.tonemapping_pars_fragment:"",t.toneMapping!==Vi?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=dc(o),o=tu(o,t),o=nu(o,t),l=dc(l),l=tu(l,t),l=nu(l,t),o=iu(o),l=iu(l),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const D=L+g+o,T=L+p+l,G=Jd(r,r.VERTEX_SHADER,D),U=Jd(r,r.FRAGMENT_SHADER,T);r.attachShader(S,G),r.attachShader(S,U),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function z(N){if(n.debug.checkShaderErrors){const q=r.getProgramInfoLog(S).trim(),K=r.getShaderInfoLog(G).trim(),J=r.getShaderInfoLog(U).trim();let ie=!0,re=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,G,U);else{const ce=eu(r,G,"vertex"),ne=eu(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+ce+`
`+ne)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(K===""||J==="")&&(re=!1);re&&(N.diagnostics={runnable:ie,programLog:q,vertexShader:{log:K,prefix:g},fragmentShader:{log:J,prefix:p}})}r.deleteShader(G),r.deleteShader(U),C=new Va(r,S),y=G_(r,S)}let C;this.getUniforms=function(){return C===void 0&&z(this),C};let y;this.getAttributes=function(){return y===void 0&&z(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(S,I_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=G,this.fragmentShader=U,this}let ex=0;class tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new nx(e),t.set(e,i)),i}}class nx{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}}function ix(n,e,t,i,r,s,o){const l=new Lc,c=new tx,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return d.add(y),y===0?"uv":`uv${y}`}function g(y,M,N,q,K){const J=q.fog,ie=K.geometry,re=y.isMeshStandardMaterial?q.environment:null,ce=(y.isMeshStandardMaterial?t:e).get(y.envMap||re),ne=ce&&ce.mapping===no?ce.image.height:null,le=x[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const he=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Te=he!==void 0?he.length:0;let rt=0;ie.morphAttributes.position!==void 0&&(rt=1),ie.morphAttributes.normal!==void 0&&(rt=2),ie.morphAttributes.color!==void 0&&(rt=3);let _t,se,ve,Le;if(le){const xe=ri[le];_t=xe.vertexShader,se=xe.fragmentShader}else _t=y.vertexShader,se=y.fragmentShader,c.update(y),ve=c.getVertexShaderID(y),Le=c.getFragmentShaderID(y);const Se=n.getRenderTarget(),Y=n.state.buffers.depth.getReversed(),ut=K.isInstancedMesh===!0,Be=K.isBatchedMesh===!0,Ht=!!y.map,Ft=!!y.matcap,ht=!!ce,B=!!y.aoMap,Xt=!!y.lightMap,ft=!!y.bumpMap,pt=!!y.normalMap,De=!!y.displacementMap,St=!!y.emissiveMap,Ue=!!y.metalnessMap,I=!!y.roughnessMap,_=y.anisotropy>0,a=y.clearcoat>0,b=y.dispersion>0,v=y.iridescence>0,P=y.sheen>0,H=y.transmission>0,X=_&&!!y.anisotropyMap,j=a&&!!y.clearcoatMap,de=a&&!!y.clearcoatNormalMap,$=a&&!!y.clearcoatRoughnessMap,oe=v&&!!y.iridescenceMap,Ae=v&&!!y.iridescenceThicknessMap,ze=P&&!!y.sheenColorMap,be=P&&!!y.sheenRoughnessMap,Oe=!!y.specularMap,Ge=!!y.specularColorMap,yt=!!y.specularIntensityMap,V=H&&!!y.transmissionMap,R=H&&!!y.thicknessMap,w=!!y.gradientMap,k=!!y.alphaMap,F=y.alphaTest>0,E=!!y.alphaHash,te=!!y.extensions;let fe=Vi;y.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(fe=n.toneMapping);const pe={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:_t,fragmentShader:se,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Be,batchingColor:Be&&K._colorsTexture!==null,instancing:ut,instancingColor:ut&&K.instanceColor!==null,instancingMorph:ut&&K.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Se===null?n.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:as,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:Ft,envMap:ht,envMapMode:ht&&ce.mapping,envMapCubeUVHeight:ne,aoMap:B,lightMap:Xt,bumpMap:ft,normalMap:pt,displacementMap:f&&De,emissiveMap:St,normalMapObjectSpace:pt&&y.normalMapType===Rf,normalMapTangentSpace:pt&&y.normalMapType===Yu,metalnessMap:Ue,roughnessMap:I,anisotropy:_,anisotropyMap:X,clearcoat:a,clearcoatMap:j,clearcoatNormalMap:de,clearcoatRoughnessMap:$,dispersion:b,iridescence:v,iridescenceMap:oe,iridescenceThicknessMap:Ae,sheen:P,sheenColorMap:ze,sheenRoughnessMap:be,specularMap:Oe,specularColorMap:Ge,specularIntensityMap:yt,transmission:H,transmissionMap:V,thicknessMap:R,gradientMap:w,opaque:y.transparent===!1&&y.blending===jr&&y.alphaToCoverage===!1,alphaMap:k,alphaTest:F,alphaHash:E,combine:y.combine,mapUv:Ht&&S(y.map.channel),aoMapUv:B&&S(y.aoMap.channel),lightMapUv:Xt&&S(y.lightMap.channel),bumpMapUv:ft&&S(y.bumpMap.channel),normalMapUv:pt&&S(y.normalMap.channel),displacementMapUv:De&&S(y.displacementMap.channel),emissiveMapUv:St&&S(y.emissiveMap.channel),metalnessMapUv:Ue&&S(y.metalnessMap.channel),roughnessMapUv:I&&S(y.roughnessMap.channel),anisotropyMapUv:X&&S(y.anisotropyMap.channel),clearcoatMapUv:j&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:de&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:be&&S(y.sheenRoughnessMap.channel),specularMapUv:Oe&&S(y.specularMap.channel),specularColorMapUv:Ge&&S(y.specularColorMap.channel),specularIntensityMapUv:yt&&S(y.specularIntensityMap.channel),transmissionMapUv:V&&S(y.transmissionMap.channel),thicknessMapUv:R&&S(y.thicknessMap.channel),alphaMapUv:k&&S(y.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(pt||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ie.attributes.uv&&(Ht||k),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Y,skinning:K.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===kt,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=d.has(1),pe.vertexUv2s=d.has(2),pe.vertexUv3s=d.has(3),d.clear(),pe}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const N in y.defines)M.push(N),M.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(L(M,y),D(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function L(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function D(y,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),y.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reverseDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),y.push(l.mask)}function T(y){const M=x[y.type];let N;if(M){const q=ri[M];N=yp.clone(q.uniforms)}else N=y.uniforms;return N}function G(y,M){let N;for(let q=0,K=u.length;q<K;q++){const J=u[q];if(J.cacheKey===M){N=J,++N.usedTimes;break}}return N===void 0&&(N=new Q_(n,M,y,s),u.push(N)),N}function U(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function z(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:G,releaseProgram:U,releaseShaderCache:z,programs:u,dispose:C}}function rx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,c){n.get(o)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function su(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function au(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,m,x,S,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:S,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=S,p.group=g),e++,p}function l(h,f,m,x,S,g){const p=o(h,f,m,x,S,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,x,S,g){const p=o(h,f,m,x,S,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||sx),i.length>1&&i.sort(f||su),r.length>1&&r.sort(f||su)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function ax(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new au,n.set(i,[o])):r>=s.length?(o=new au,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ox(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function lx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let cx=0;function dx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ux(n){const e=new ox,t=lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new O);const r=new O,s=new Bt,o=new Bt;function l(d){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,x=0,S=0,g=0,p=0,L=0,D=0,T=0,G=0,U=0,z=0;d.sort(dx);for(let y=0,M=d.length;y<M;y++){const N=d[y],q=N.color,K=N.intensity,J=N.distance,ie=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=q.r*K,h+=q.g*K,f+=q.b*K;else if(N.isLightProbe){for(let re=0;re<9;re++)i.probe[re].addScaledVector(N.sh.coefficients[re],K);z++}else if(N.isDirectionalLight){const re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ce=N.shadow,ne=t.get(N);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,i.directionalShadow[m]=ne,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=N.shadow.matrix,L++}i.directional[m]=re,m++}else if(N.isSpotLight){const re=e.get(N);re.position.setFromMatrixPosition(N.matrixWorld),re.color.copy(q).multiplyScalar(K),re.distance=J,re.coneCos=Math.cos(N.angle),re.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),re.decay=N.decay,i.spot[S]=re;const ce=N.shadow;if(N.map&&(i.spotLightMap[G]=N.map,G++,ce.updateMatrices(N),N.castShadow&&U++),i.spotLightMatrix[S]=ce.matrix,N.castShadow){const ne=t.get(N);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,i.spotShadow[S]=ne,i.spotShadowMap[S]=ie,T++}S++}else if(N.isRectAreaLight){const re=e.get(N);re.color.copy(q).multiplyScalar(K),re.halfWidth.set(N.width*.5,0,0),re.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=re,g++}else if(N.isPointLight){const re=e.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity),re.distance=N.distance,re.decay=N.decay,N.castShadow){const ce=N.shadow,ne=t.get(N);ne.shadowIntensity=ce.intensity,ne.shadowBias=ce.bias,ne.shadowNormalBias=ce.normalBias,ne.shadowRadius=ce.radius,ne.shadowMapSize=ce.mapSize,ne.shadowCameraNear=ce.camera.near,ne.shadowCameraFar=ce.camera.far,i.pointShadow[x]=ne,i.pointShadowMap[x]=ie,i.pointShadowMatrix[x]=N.shadow.matrix,D++}i.point[x]=re,x++}else if(N.isHemisphereLight){const re=e.get(N);re.skyColor.copy(N.color).multiplyScalar(K),re.groundColor.copy(N.groundColor).multiplyScalar(K),i.hemi[p]=re,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==S||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==L||C.numPointShadows!==D||C.numSpotShadows!==T||C.numSpotMaps!==G||C.numLightProbes!==z)&&(i.directional.length=m,i.spot.length=S,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=D,i.pointShadowMap.length=D,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=D,i.spotLightMatrix.length=T+G-U,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=z,C.directionalLength=m,C.pointLength=x,C.spotLength=S,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=L,C.numPointShadows=D,C.numSpotShadows=T,C.numSpotMaps=G,C.numLightProbes=z,i.version=cx++)}function c(d,u){let h=0,f=0,m=0,x=0,S=0;const g=u.matrixWorldInverse;for(let p=0,L=d.length;p<L;p++){const D=d[p];if(D.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(D.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),m++}else if(D.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(D.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(D.width*.5,0,0),T.halfHeight.set(0,D.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(D.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(D.matrixWorld),T.position.applyMatrix4(g),f++}else if(D.isHemisphereLight){const T=i.hemi[S];T.direction.setFromMatrixPosition(D.matrixWorld),T.direction.transformDirection(g),S++}}}return{setup:l,setupView:c,state:i}}function ou(n){const e=new ux(n),t=[],i=[];function r(u){d.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function hx(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new ou(n),e.set(r,[l])):s>=o.length?(l=new ou(n),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`;function mx(n,e,t){let i=new Ic;const r=new nt,s=new nt,o=new Ut,l=new Ip({depthPacking:Af}),c=new kp,d={},u=t.maxTextureSize,h={[Wi]:vn,[vn]:Wi,[bn]:bn},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:fx,fragmentShader:px}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new mn;x.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new mt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(U,z,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Gi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const K=p!==fi&&this.type===fi,J=p===fi&&this.type!==fi;for(let ie=0,re=U.length;ie<re;ie++){const ce=U[ie],ne=ce.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);const le=ne.getFrameExtents();if(r.multiply(le),s.copy(ne.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/le.x),r.x=s.x*le.x,ne.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/le.y),r.y=s.y*le.y,ne.mapSize.y=s.y)),ne.map===null||K===!0||J===!0){const Te=this.type!==fi?{minFilter:ti,magFilter:ti}:{};ne.map!==null&&ne.map.dispose(),ne.map=new br(r.x,r.y,Te),ne.map.texture.name=ce.name+".shadowMap",ne.camera.updateProjectionMatrix()}n.setRenderTarget(ne.map),n.clear();const he=ne.getViewportCount();for(let Te=0;Te<he;Te++){const rt=ne.getViewport(Te);o.set(s.x*rt.x,s.y*rt.y,s.x*rt.z,s.y*rt.w),q.viewport(o),ne.updateMatrices(ce,Te),i=ne.getFrustum(),T(z,C,ne.camera,ce,this.type)}ne.isPointLightShadow!==!0&&this.type===fi&&L(ne,C),ne.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,M,N)};function L(U,z){const C=e.update(S);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new br(r.x,r.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(z,null,C,f,S,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(z,null,C,m,S,null)}function D(U,z,C,y){let M=null;const N=C.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(N!==void 0)M=N;else if(M=C.isPointLight===!0?c:l,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const q=M.uuid,K=z.uuid;let J=d[q];J===void 0&&(J={},d[q]=J);let ie=J[K];ie===void 0&&(ie=M.clone(),J[K]=ie,z.addEventListener("dispose",G)),M=ie}if(M.visible=z.visible,M.wireframe=z.wireframe,y===fi?M.side=z.shadowSide!==null?z.shadowSide:z.side:M.side=z.shadowSide!==null?z.shadowSide:h[z.side],M.alphaMap=z.alphaMap,M.alphaTest=z.alphaTest,M.map=z.map,M.clipShadows=z.clipShadows,M.clippingPlanes=z.clippingPlanes,M.clipIntersection=z.clipIntersection,M.displacementMap=z.displacementMap,M.displacementScale=z.displacementScale,M.displacementBias=z.displacementBias,M.wireframeLinewidth=z.wireframeLinewidth,M.linewidth=z.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const q=n.properties.get(M);q.light=C}return M}function T(U,z,C,y,M){if(U.visible===!1)return;if(U.layers.test(z.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&M===fi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,U.matrixWorld);const K=e.update(U),J=U.material;if(Array.isArray(J)){const ie=K.groups;for(let re=0,ce=ie.length;re<ce;re++){const ne=ie[re],le=J[ne.materialIndex];if(le&&le.visible){const he=D(U,le,y,M);U.onBeforeShadow(n,U,z,C,K,he,ne),n.renderBufferDirect(C,null,K,he,U,ne),U.onAfterShadow(n,U,z,C,K,he,ne)}}}else if(J.visible){const ie=D(U,J,y,M);U.onBeforeShadow(n,U,z,C,K,ie,null),n.renderBufferDirect(C,null,K,ie,U,null),U.onAfterShadow(n,U,z,C,K,ie,null)}}const q=U.children;for(let K=0,J=q.length;K<J;K++)T(q[K],z,C,y,M)}function G(U){U.target.removeEventListener("dispose",G);for(const C in d){const y=d[C],M=U.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const gx={[wl]:El,[Tl]:Cl,[Al]:Pl,[is]:Rl,[El]:wl,[Cl]:Tl,[Pl]:Al,[Rl]:is};function _x(n,e){function t(){let V=!1;const R=new Ut;let w=null;const k=new Ut(0,0,0,0);return{setMask:function(F){w!==F&&!V&&(n.colorMask(F,F,F,F),w=F)},setLocked:function(F){V=F},setClear:function(F,E,te,fe,pe){pe===!0&&(F*=fe,E*=fe,te*=fe),R.set(F,E,te,fe),k.equals(R)===!1&&(n.clearColor(F,E,te,fe),k.copy(R))},reset:function(){V=!1,w=null,k.set(-1,0,0,0)}}}function i(){let V=!1,R=!1,w=null,k=null,F=null;return{setReversed:function(E){if(R!==E){const te=e.get("EXT_clip_control");E?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),R=E;const fe=F;F=null,this.setClear(fe)}},getReversed:function(){return R},setTest:function(E){E?Se(n.DEPTH_TEST):Y(n.DEPTH_TEST)},setMask:function(E){w!==E&&!V&&(n.depthMask(E),w=E)},setFunc:function(E){if(R&&(E=gx[E]),k!==E){switch(E){case wl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}k=E}},setLocked:function(E){V=E},setClear:function(E){F!==E&&(R&&(E=1-E),n.clearDepth(E),F=E)},reset:function(){V=!1,w=null,k=null,F=null,R=!1}}}function r(){let V=!1,R=null,w=null,k=null,F=null,E=null,te=null,fe=null,pe=null;return{setTest:function(xe){V||(xe?Se(n.STENCIL_TEST):Y(n.STENCIL_TEST))},setMask:function(xe){R!==xe&&!V&&(n.stencilMask(xe),R=xe)},setFunc:function(xe,ge,ye){(w!==xe||k!==ge||F!==ye)&&(n.stencilFunc(xe,ge,ye),w=xe,k=ge,F=ye)},setOp:function(xe,ge,ye){(E!==xe||te!==ge||fe!==ye)&&(n.stencilOp(xe,ge,ye),E=xe,te=ge,fe=ye)},setLocked:function(xe){V=xe},setClear:function(xe){pe!==xe&&(n.clearStencil(xe),pe=xe)},reset:function(){V=!1,R=null,w=null,k=null,F=null,E=null,te=null,fe=null,pe=null}}}const s=new t,o=new i,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,m=[],x=null,S=!1,g=null,p=null,L=null,D=null,T=null,G=null,U=null,z=new He(0,0,0),C=0,y=!1,M=null,N=null,q=null,K=null,J=null;const ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,ce=0;const ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ne)[1]),re=ce>=1):ne.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),re=ce>=2);let le=null,he={};const Te=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),_t=new Ut().fromArray(Te),se=new Ut().fromArray(rt);function ve(V,R,w,k){const F=new Uint8Array(4),E=n.createTexture();n.bindTexture(V,E),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<w;te++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(R+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return E}const Le={};Le[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Se(n.DEPTH_TEST),o.setFunc(is),ft(!1),pt(ed),Se(n.CULL_FACE),B(Gi);function Se(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Y(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ut(V,R){return h[V]!==R?(n.bindFramebuffer(V,R),h[V]=R,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=R),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=R),!0):!1}function Be(V,R){let w=m,k=!1;if(V){w=f.get(R),w===void 0&&(w=[],f.set(R,w));const F=V.textures;if(w.length!==F.length||w[0]!==n.COLOR_ATTACHMENT0){for(let E=0,te=F.length;E<te;E++)w[E]=n.COLOR_ATTACHMENT0+E;w.length=F.length,k=!0}}else w[0]!==n.BACK&&(w[0]=n.BACK,k=!0);k&&n.drawBuffers(w)}function Ht(V){return x!==V?(n.useProgram(V),x=V,!0):!1}const Ft={[ar]:n.FUNC_ADD,[Qh]:n.FUNC_SUBTRACT,[ef]:n.FUNC_REVERSE_SUBTRACT};Ft[tf]=n.MIN,Ft[nf]=n.MAX;const ht={[rf]:n.ZERO,[sf]:n.ONE,[af]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[lf]:n.DST_ALPHA,[of]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function B(V,R,w,k,F,E,te,fe,pe,xe){if(V===Gi){S===!0&&(Y(n.BLEND),S=!1);return}if(S===!1&&(Se(n.BLEND),S=!0),V!==Jh){if(V!==g||xe!==y){if((p!==ar||T!==ar)&&(n.blendEquation(n.FUNC_ADD),p=ar,T=ar),xe)switch(V){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}L=null,D=null,G=null,U=null,z.set(0,0,0),C=0,g=V,y=xe}return}F=F||R,E=E||w,te=te||k,(R!==p||F!==T)&&(n.blendEquationSeparate(Ft[R],Ft[F]),p=R,T=F),(w!==L||k!==D||E!==G||te!==U)&&(n.blendFuncSeparate(ht[w],ht[k],ht[E],ht[te]),L=w,D=k,G=E,U=te),(fe.equals(z)===!1||pe!==C)&&(n.blendColor(fe.r,fe.g,fe.b,pe),z.copy(fe),C=pe),g=V,y=!1}function Xt(V,R){V.side===bn?Y(n.CULL_FACE):Se(n.CULL_FACE);let w=V.side===vn;R&&(w=!w),ft(w),V.blending===jr&&V.transparent===!1?B(Gi):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const k=V.stencilWrite;l.setTest(k),k&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),St(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):Y(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function pt(V){V!==Kh?(Se(n.CULL_FACE),V!==N&&(V===ed?n.cullFace(n.BACK):V===jh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Y(n.CULL_FACE),N=V}function De(V){V!==q&&(re&&n.lineWidth(V),q=V)}function St(V,R,w){V?(Se(n.POLYGON_OFFSET_FILL),(K!==R||J!==w)&&(n.polygonOffset(R,w),K=R,J=w)):Y(n.POLYGON_OFFSET_FILL)}function Ue(V){V?Se(n.SCISSOR_TEST):Y(n.SCISSOR_TEST)}function I(V){V===void 0&&(V=n.TEXTURE0+ie-1),le!==V&&(n.activeTexture(V),le=V)}function _(V,R,w){w===void 0&&(le===null?w=n.TEXTURE0+ie-1:w=le);let k=he[w];k===void 0&&(k={type:void 0,texture:void 0},he[w]=k),(k.type!==V||k.texture!==R)&&(le!==w&&(n.activeTexture(w),le=w),n.bindTexture(V,R||Le[V]),k.type=V,k.texture=R)}function a(){const V=he[le];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function v(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function P(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(V){_t.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),_t.copy(V))}function be(V){se.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),se.copy(V))}function Oe(V,R){let w=d.get(R);w===void 0&&(w=new WeakMap,d.set(R,w));let k=w.get(V);k===void 0&&(k=n.getUniformBlockIndex(R,V.name),w.set(V,k))}function Ge(V,R){const k=d.get(R).get(V);c.get(R)!==k&&(n.uniformBlockBinding(R,k,V.__bindingPointIndex),c.set(R,k))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,he={},h={},f=new WeakMap,m=[],x=null,S=!1,g=null,p=null,L=null,D=null,T=null,G=null,U=null,z=new He(0,0,0),C=0,y=!1,M=null,N=null,q=null,K=null,J=null,_t.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Se,disable:Y,bindFramebuffer:ut,drawBuffers:Be,useProgram:Ht,setBlending:B,setMaterial:Xt,setFlipSided:ft,setCullFace:pt,setLineWidth:De,setPolygonOffset:St,setScissorTest:Ue,activeTexture:I,bindTexture:_,unbindTexture:a,compressedTexImage2D:b,compressedTexImage3D:v,texImage2D:oe,texImage3D:Ae,updateUBOMapping:Oe,uniformBlockBinding:Ge,texStorage2D:de,texStorage3D:$,texSubImage2D:P,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:j,scissor:ze,viewport:be,reset:yt}}function xx(n,e,t,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new nt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,_){return m?new OffscreenCanvas(I,_):Bs("canvas")}function S(I,_,a){let b=1;const v=Ue(I);if((v.width>a||v.height>a)&&(b=a/Math.max(v.width,v.height)),b<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const P=Math.floor(b*v.width),H=Math.floor(b*v.height);h===void 0&&(h=x(P,H));const X=_?x(P,H):h;return X.width=P,X.height=H,X.getContext("2d").drawImage(I,0,0,P,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+v.width+"x"+v.height+") to ("+P+"x"+H+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+v.width+"x"+v.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(I,_,a,b,v=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let P=_;if(_===n.RED&&(a===n.FLOAT&&(P=n.R32F),a===n.HALF_FLOAT&&(P=n.R16F),a===n.UNSIGNED_BYTE&&(P=n.R8)),_===n.RED_INTEGER&&(a===n.UNSIGNED_BYTE&&(P=n.R8UI),a===n.UNSIGNED_SHORT&&(P=n.R16UI),a===n.UNSIGNED_INT&&(P=n.R32UI),a===n.BYTE&&(P=n.R8I),a===n.SHORT&&(P=n.R16I),a===n.INT&&(P=n.R32I)),_===n.RG&&(a===n.FLOAT&&(P=n.RG32F),a===n.HALF_FLOAT&&(P=n.RG16F),a===n.UNSIGNED_BYTE&&(P=n.RG8)),_===n.RG_INTEGER&&(a===n.UNSIGNED_BYTE&&(P=n.RG8UI),a===n.UNSIGNED_SHORT&&(P=n.RG16UI),a===n.UNSIGNED_INT&&(P=n.RG32UI),a===n.BYTE&&(P=n.RG8I),a===n.SHORT&&(P=n.RG16I),a===n.INT&&(P=n.RG32I)),_===n.RGB_INTEGER&&(a===n.UNSIGNED_BYTE&&(P=n.RGB8UI),a===n.UNSIGNED_SHORT&&(P=n.RGB16UI),a===n.UNSIGNED_INT&&(P=n.RGB32UI),a===n.BYTE&&(P=n.RGB8I),a===n.SHORT&&(P=n.RGB16I),a===n.INT&&(P=n.RGB32I)),_===n.RGBA_INTEGER&&(a===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),a===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),a===n.UNSIGNED_INT&&(P=n.RGBA32UI),a===n.BYTE&&(P=n.RGBA8I),a===n.SHORT&&(P=n.RGBA16I),a===n.INT&&(P=n.RGBA32I)),_===n.RGB&&a===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),_===n.RGBA){const H=v?qa:At.getTransfer(b);a===n.FLOAT&&(P=n.RGBA32F),a===n.HALF_FLOAT&&(P=n.RGBA16F),a===n.UNSIGNED_BYTE&&(P=H===kt?n.SRGB8_ALPHA8:n.RGBA8),a===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),a===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return(P===n.R16F||P===n.R32F||P===n.RG16F||P===n.RG32F||P===n.RGBA16F||P===n.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function T(I,_){let a;return I?_===null||_===Sr||_===Us?a=n.DEPTH24_STENCIL8:_===_i?a=n.DEPTH32F_STENCIL8:_===ks&&(a=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Sr||_===Us?a=n.DEPTH_COMPONENT24:_===_i?a=n.DEPTH_COMPONENT32F:_===ks&&(a=n.DEPTH_COMPONENT16),a}function G(I,_){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==ti&&I.minFilter!==Mn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function U(I){const _=I.target;_.removeEventListener("dispose",U),C(_),_.isVideoTexture&&u.delete(_)}function z(I){const _=I.target;_.removeEventListener("dispose",z),M(_)}function C(I){const _=i.get(I);if(_.__webglInit===void 0)return;const a=I.source,b=f.get(a);if(b){const v=b[_.__cacheKey];v.usedTimes--,v.usedTimes===0&&y(I),Object.keys(b).length===0&&f.delete(a)}i.remove(I)}function y(I){const _=i.get(I);n.deleteTexture(_.__webglTexture);const a=I.source,b=f.get(a);delete b[_.__cacheKey],o.memory.textures--}function M(I){const _=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(_.__webglFramebuffer[b]))for(let v=0;v<_.__webglFramebuffer[b].length;v++)n.deleteFramebuffer(_.__webglFramebuffer[b][v]);else n.deleteFramebuffer(_.__webglFramebuffer[b]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[b])}else{if(Array.isArray(_.__webglFramebuffer))for(let b=0;b<_.__webglFramebuffer.length;b++)n.deleteFramebuffer(_.__webglFramebuffer[b]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let b=0;b<_.__webglColorRenderbuffer.length;b++)_.__webglColorRenderbuffer[b]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[b]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const a=I.textures;for(let b=0,v=a.length;b<v;b++){const P=i.get(a[b]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),o.memory.textures--),i.remove(a[b])}i.remove(I)}let N=0;function q(){N=0}function K(){const I=N;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),N+=1,I}function J(I){const _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function ie(I,_){const a=i.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.version>0&&a.__version!==I.version){const b=I.image;if(b===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(b.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(a,I,_);return}}t.bindTexture(n.TEXTURE_2D,a.__webglTexture,n.TEXTURE0+_)}function re(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){se(a,I,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,a.__webglTexture,n.TEXTURE0+_)}function ce(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){se(a,I,_);return}t.bindTexture(n.TEXTURE_3D,a.__webglTexture,n.TEXTURE0+_)}function ne(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){ve(a,I,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,a.__webglTexture,n.TEXTURE0+_)}const le={[Is]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},he={[ti]:n.NEAREST,[Ef]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[go]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},Te={[Cf]:n.NEVER,[Uf]:n.ALWAYS,[Pf]:n.LESS,[qu]:n.LEQUAL,[Lf]:n.EQUAL,[kf]:n.GEQUAL,[Df]:n.GREATER,[If]:n.NOTEQUAL};function rt(I,_){if(_.type===_i&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Mn||_.magFilter===go||_.magFilter===ea||_.magFilter===ur||_.minFilter===Mn||_.minFilter===go||_.minFilter===ea||_.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,le[_.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,le[_.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,le[_.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,he[_.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,he[_.minFilter]),_.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ti||_.minFilter!==ea&&_.minFilter!==ur||_.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const a=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function _t(I,_){let a=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",U));const b=_.source;let v=f.get(b);v===void 0&&(v={},f.set(b,v));const P=J(_);if(P!==I.__cacheKey){v[P]===void 0&&(v[P]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,a=!0),v[P].usedTimes++;const H=v[I.__cacheKey];H!==void 0&&(v[I.__cacheKey].usedTimes--,H.usedTimes===0&&y(_)),I.__cacheKey=P,I.__webglTexture=v[P].texture}return a}function se(I,_,a){let b=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(b=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(b=n.TEXTURE_3D);const v=_t(I,_),P=_.source;t.bindTexture(b,I.__webglTexture,n.TEXTURE0+a);const H=i.get(P);if(P.version!==H.__version||v===!0){t.activeTexture(n.TEXTURE0+a);const X=At.getPrimaries(At.workingColorSpace),j=_.colorSpace===zi?null:At.getPrimaries(_.colorSpace),de=_.colorSpace===zi||X===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let $=S(_.image,!1,r.maxTextureSize);$=St(_,$);const oe=s.convert(_.format,_.colorSpace),Ae=s.convert(_.type);let ze=D(_.internalFormat,oe,Ae,_.colorSpace,_.isVideoTexture);rt(b,_);let be;const Oe=_.mipmaps,Ge=_.isVideoTexture!==!0,yt=H.__version===void 0||v===!0,V=P.dataReady,R=G(_,$);if(_.isDepthTexture)ze=T(_.format===zs,_.type),yt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ze,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,ze,$.width,$.height,0,oe,Ae,null));else if(_.isDataTexture)if(Oe.length>0){Ge&&yt&&t.texStorage2D(n.TEXTURE_2D,R,ze,Oe[0].width,Oe[0].height);for(let w=0,k=Oe.length;w<k;w++)be=Oe[w],Ge?V&&t.texSubImage2D(n.TEXTURE_2D,w,0,0,be.width,be.height,oe,Ae,be.data):t.texImage2D(n.TEXTURE_2D,w,ze,be.width,be.height,0,oe,Ae,be.data);_.generateMipmaps=!1}else Ge?(yt&&t.texStorage2D(n.TEXTURE_2D,R,ze,$.width,$.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,oe,Ae,$.data)):t.texImage2D(n.TEXTURE_2D,0,ze,$.width,$.height,0,oe,Ae,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ge&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,R,ze,Oe[0].width,Oe[0].height,$.depth);for(let w=0,k=Oe.length;w<k;w++)if(be=Oe[w],_.format!==Jn)if(oe!==null)if(Ge){if(V)if(_.layerUpdates.size>0){const F=zd(be.width,be.height,_.format,_.type);for(const E of _.layerUpdates){const te=be.data.subarray(E*F/be.data.BYTES_PER_ELEMENT,(E+1)*F/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,w,0,0,E,be.width,be.height,1,oe,te)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,w,0,0,0,be.width,be.height,$.depth,oe,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,w,ze,be.width,be.height,$.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,w,0,0,0,be.width,be.height,$.depth,oe,Ae,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,w,ze,be.width,be.height,$.depth,0,oe,Ae,be.data)}else{Ge&&yt&&t.texStorage2D(n.TEXTURE_2D,R,ze,Oe[0].width,Oe[0].height);for(let w=0,k=Oe.length;w<k;w++)be=Oe[w],_.format!==Jn?oe!==null?Ge?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,w,0,0,be.width,be.height,oe,be.data):t.compressedTexImage2D(n.TEXTURE_2D,w,ze,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?V&&t.texSubImage2D(n.TEXTURE_2D,w,0,0,be.width,be.height,oe,Ae,be.data):t.texImage2D(n.TEXTURE_2D,w,ze,be.width,be.height,0,oe,Ae,be.data)}else if(_.isDataArrayTexture)if(Ge){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,R,ze,$.width,$.height,$.depth),V)if(_.layerUpdates.size>0){const w=zd($.width,$.height,_.format,_.type);for(const k of _.layerUpdates){const F=$.data.subarray(k*w/$.data.BYTES_PER_ELEMENT,(k+1)*w/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,k,$.width,$.height,1,oe,Ae,F)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,oe,Ae,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,$.width,$.height,$.depth,0,oe,Ae,$.data);else if(_.isData3DTexture)Ge?(yt&&t.texStorage3D(n.TEXTURE_3D,R,ze,$.width,$.height,$.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,oe,Ae,$.data)):t.texImage3D(n.TEXTURE_3D,0,ze,$.width,$.height,$.depth,0,oe,Ae,$.data);else if(_.isFramebufferTexture){if(yt)if(Ge)t.texStorage2D(n.TEXTURE_2D,R,ze,$.width,$.height);else{let w=$.width,k=$.height;for(let F=0;F<R;F++)t.texImage2D(n.TEXTURE_2D,F,ze,w,k,0,oe,Ae,null),w>>=1,k>>=1}}else if(Oe.length>0){if(Ge&&yt){const w=Ue(Oe[0]);t.texStorage2D(n.TEXTURE_2D,R,ze,w.width,w.height)}for(let w=0,k=Oe.length;w<k;w++)be=Oe[w],Ge?V&&t.texSubImage2D(n.TEXTURE_2D,w,0,0,oe,Ae,be):t.texImage2D(n.TEXTURE_2D,w,ze,oe,Ae,be);_.generateMipmaps=!1}else if(Ge){if(yt){const w=Ue($);t.texStorage2D(n.TEXTURE_2D,R,ze,w.width,w.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Ae,$)}else t.texImage2D(n.TEXTURE_2D,0,ze,oe,Ae,$);g(_)&&p(b),H.__version=P.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function ve(I,_,a){if(_.image.length!==6)return;const b=_t(I,_),v=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+a);const P=i.get(v);if(v.version!==P.__version||b===!0){t.activeTexture(n.TEXTURE0+a);const H=At.getPrimaries(At.workingColorSpace),X=_.colorSpace===zi?null:At.getPrimaries(_.colorSpace),j=_.colorSpace===zi||H===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const de=_.isCompressedTexture||_.image[0].isCompressedTexture,$=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let k=0;k<6;k++)!de&&!$?oe[k]=S(_.image[k],!0,r.maxCubemapSize):oe[k]=$?_.image[k].image:_.image[k],oe[k]=St(_,oe[k]);const Ae=oe[0],ze=s.convert(_.format,_.colorSpace),be=s.convert(_.type),Oe=D(_.internalFormat,ze,be,_.colorSpace),Ge=_.isVideoTexture!==!0,yt=P.__version===void 0||b===!0,V=v.dataReady;let R=G(_,Ae);rt(n.TEXTURE_CUBE_MAP,_);let w;if(de){Ge&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,R,Oe,Ae.width,Ae.height);for(let k=0;k<6;k++){w=oe[k].mipmaps;for(let F=0;F<w.length;F++){const E=w[F];_.format!==Jn?ze!==null?Ge?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F,0,0,E.width,E.height,ze,E.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F,Oe,E.width,E.height,0,E.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F,0,0,E.width,E.height,ze,be,E.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F,Oe,E.width,E.height,0,ze,be,E.data)}}}else{if(w=_.mipmaps,Ge&&yt){w.length>0&&R++;const k=Ue(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,R,Oe,k.width,k.height)}for(let k=0;k<6;k++)if($){Ge?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,oe[k].width,oe[k].height,ze,be,oe[k].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Oe,oe[k].width,oe[k].height,0,ze,be,oe[k].data);for(let F=0;F<w.length;F++){const te=w[F].image[k].image;Ge?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F+1,0,0,te.width,te.height,ze,be,te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F+1,Oe,te.width,te.height,0,ze,be,te.data)}}else{Ge?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,ze,be,oe[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Oe,ze,be,oe[k]);for(let F=0;F<w.length;F++){const E=w[F];Ge?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F+1,0,0,ze,be,E.image[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F+1,Oe,ze,be,E.image[k])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),P.__version=v.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Le(I,_,a,b,v,P){const H=s.convert(a.format,a.colorSpace),X=s.convert(a.type),j=D(a.internalFormat,H,X,a.colorSpace),de=i.get(_),$=i.get(a);if($.__renderTarget=_,!de.__hasExternalTextures){const oe=Math.max(1,_.width>>P),Ae=Math.max(1,_.height>>P);v===n.TEXTURE_3D||v===n.TEXTURE_2D_ARRAY?t.texImage3D(v,P,j,oe,Ae,_.depth,0,H,X,null):t.texImage2D(v,P,j,oe,Ae,0,H,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,b,v,$.__webglTexture,0,ft(_)):(v===n.TEXTURE_2D||v>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&v<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,b,v,$.__webglTexture,P),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(I,_,a){if(n.bindRenderbuffer(n.RENDERBUFFER,I),_.depthBuffer){const b=_.depthTexture,v=b&&b.isDepthTexture?b.type:null,P=T(_.stencilBuffer,v),H=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=ft(_);pt(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,P,_.width,_.height):a?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,P,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,P,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,I)}else{const b=_.textures;for(let v=0;v<b.length;v++){const P=b[v],H=s.convert(P.format,P.colorSpace),X=s.convert(P.type),j=D(P.internalFormat,H,X,P.colorSpace),de=ft(_);a&&pt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,j,_.width,_.height):pt(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,j,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const b=i.get(_.depthTexture);b.__renderTarget=_,(!b.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ie(_.depthTexture,0);const v=b.__webglTexture,P=ft(_);if(_.depthTexture.format===Fs)pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,v,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,v,0);else if(_.depthTexture.format===zs)pt(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,v,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,v,0);else throw new Error("Unknown depthTexture format")}function ut(I){const _=i.get(I),a=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){const b=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),b){const v=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,b.removeEventListener("dispose",v)};b.addEventListener("dispose",v),_.__depthDisposeCallback=v}_.__boundDepthTexture=b}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(a)throw new Error("target.depthTexture not supported in Cube render targets");Y(_.__webglFramebuffer,I)}else if(a){_.__webglDepthbuffer=[];for(let b=0;b<6;b++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[b]),_.__webglDepthbuffer[b]===void 0)_.__webglDepthbuffer[b]=n.createRenderbuffer(),Se(_.__webglDepthbuffer[b],I,!1);else{const v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=_.__webglDepthbuffer[b];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,v,n.RENDERBUFFER,P)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Se(_.__webglDepthbuffer,I,!1);else{const b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,v=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,v),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,v)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(I,_,a){const b=i.get(I);_!==void 0&&Le(b.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),a!==void 0&&ut(I)}function Ht(I){const _=I.texture,a=i.get(I),b=i.get(_);I.addEventListener("dispose",z);const v=I.textures,P=I.isWebGLCubeRenderTarget===!0,H=v.length>1;if(H||(b.__webglTexture===void 0&&(b.__webglTexture=n.createTexture()),b.__version=_.version,o.memory.textures++),P){a.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer[X]=[];for(let j=0;j<_.mipmaps.length;j++)a.__webglFramebuffer[X][j]=n.createFramebuffer()}else a.__webglFramebuffer[X]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)a.__webglFramebuffer[X]=n.createFramebuffer()}else a.__webglFramebuffer=n.createFramebuffer();if(H)for(let X=0,j=v.length;X<j;X++){const de=i.get(v[X]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){a.__webglMultisampledFramebuffer=n.createFramebuffer(),a.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let X=0;X<v.length;X++){const j=v[X];a.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,a.__webglColorRenderbuffer[X]);const de=s.convert(j.format,j.colorSpace),$=s.convert(j.type),oe=D(j.internalFormat,de,$,j.colorSpace,I.isXRRenderTarget===!0),Ae=ft(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,a.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(a.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(a.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture),rt(n.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Le(a.__webglFramebuffer[X][j],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else Le(a.__webglFramebuffer[X],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let X=0,j=v.length;X<j;X++){const de=v[X],$=i.get(de);t.bindTexture(n.TEXTURE_2D,$.__webglTexture),rt(n.TEXTURE_2D,de),Le(a.__webglFramebuffer,I,de,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,0),g(de)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,b.__webglTexture),rt(X,_),_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Le(a.__webglFramebuffer[j],I,_,n.COLOR_ATTACHMENT0,X,j);else Le(a.__webglFramebuffer,I,_,n.COLOR_ATTACHMENT0,X,0);g(_)&&p(X),t.unbindTexture()}I.depthBuffer&&ut(I)}function Ft(I){const _=I.textures;for(let a=0,b=_.length;a<b;a++){const v=_[a];if(g(v)){const P=L(I),H=i.get(v).__webglTexture;t.bindTexture(P,H),p(P),t.unbindTexture()}}}const ht=[],B=[];function Xt(I){if(I.samples>0){if(pt(I)===!1){const _=I.textures,a=I.width,b=I.height;let v=n.COLOR_BUFFER_BIT;const P=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(I),X=_.length>1;if(X)for(let j=0;j<_.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let j=0;j<_.length;j++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(v|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(v|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);const de=i.get(_[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,a,b,0,0,a,b,v,n.NEAREST),c===!0&&(ht.length=0,B.length=0,ht.push(n.COLOR_ATTACHMENT0+j),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ht.push(P),B.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let j=0;j<_.length;j++){t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,H.__webglColorRenderbuffer[j]);const de=i.get(_[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const _=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ft(I){return Math.min(r.maxSamples,I.samples)}function pt(I){const _=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function De(I){const _=o.render.frame;u.get(I)!==_&&(u.set(I,_),I.update())}function St(I,_){const a=I.colorSpace,b=I.format,v=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||a!==as&&a!==zi&&(At.getTransfer(a)===kt?(b!==Jn||v!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",a)),_}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.setTexture2D=ie,this.setTexture2DArray=re,this.setTexture3D=ce,this.setTextureCube=ne,this.rebindTextures=Be,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=pt}function vx(n,e){function t(i,r=zi){let s;const o=At.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.BYTE;if(i===Nu)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Jn)return n.RGBA;if(i===Gu)return n.LUMINANCE;if(i===Vu)return n.LUMINANCE_ALPHA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Xu)return n.RED;if(i===Tc)return n.RED_INTEGER;if(i===Wu)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===za||i===Na||i===Ba||i===Oa)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Ul||i===Fl||i===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Bl||i===Ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nl||i===Bl)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Gl||i===Vl||i===Xl||i===Wl||i===Zl||i===Yl||i===ql||i===$l||i===Kl||i===jl||i===Jl||i===Ql||i===ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===tc||i===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ha)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zu||i===ic||i===rc||i===sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ha)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`;class bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new pn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zi({vertexShader:yx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mx extends ds{constructor(e,t){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,x=null;const S=new bx,g=t.getContextAttributes();let p=null,L=null;const D=[],T=[],G=new nt;let U=null;const z=new Cn;z.viewport=new Ut;const C=new Cn;C.viewport=new Ut;const y=[z,C],M=new Vp;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ve=D[se];return ve===void 0&&(ve=new Fo,D[se]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(se){let ve=D[se];return ve===void 0&&(ve=new Fo,D[se]=ve),ve.getGripSpace()},this.getHand=function(se){let ve=D[se];return ve===void 0&&(ve=new Fo,D[se]=ve),ve.getHandSpace()};function K(se){const ve=T.indexOf(se.inputSource);if(ve===-1)return;const Le=D[ve];Le!==void 0&&(Le.update(se.inputSource,se.frame,d||o),Le.dispatchEvent({type:se.type,data:se.inputSource}))}function J(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",ie);for(let se=0;se<D.length;se++){const ve=T[se];ve!==null&&(T[se]=null,D[se].disconnect(ve))}N=null,q=null,S.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,L=null,_t.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(se){d=se},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",J),r.addEventListener("inputsourceschange",ie),g.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Se=null,Y=null;g.depth&&(Y=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=g.stencil?zs:Fs,Se=g.stencil?Us:Sr);const ut={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ut),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),L=new br(f.textureWidth,f.textureHeight,{format:Jn,type:wi,depthTexture:new ah(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),L=new br(m.framebufferWidth,m.framebufferHeight,{format:Jn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await r.requestReferenceSpace(l),_t.setContext(r),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ie(se){for(let ve=0;ve<se.removed.length;ve++){const Le=se.removed[ve],Se=T.indexOf(Le);Se>=0&&(T[Se]=null,D[Se].disconnect(Le))}for(let ve=0;ve<se.added.length;ve++){const Le=se.added[ve];let Se=T.indexOf(Le);if(Se===-1){for(let ut=0;ut<D.length;ut++)if(ut>=T.length){T.push(Le),Se=ut;break}else if(T[ut]===null){T[ut]=Le,Se=ut;break}if(Se===-1)break}const Y=D[Se];Y&&Y.connect(Le)}}const re=new O,ce=new O;function ne(se,ve,Le){re.setFromMatrixPosition(ve.matrixWorld),ce.setFromMatrixPosition(Le.matrixWorld);const Se=re.distanceTo(ce),Y=ve.projectionMatrix.elements,ut=Le.projectionMatrix.elements,Be=Y[14]/(Y[10]-1),Ht=Y[14]/(Y[10]+1),Ft=(Y[9]+1)/Y[5],ht=(Y[9]-1)/Y[5],B=(Y[8]-1)/Y[0],Xt=(ut[8]+1)/ut[0],ft=Be*B,pt=Be*Xt,De=Se/(-B+Xt),St=De*-B;if(ve.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(St),se.translateZ(De),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Y[10]===-1)se.projectionMatrix.copy(ve.projectionMatrix),se.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const Ue=Be+De,I=Ht+De,_=ft-St,a=pt+(Se-St),b=Ft*Ht/I*Ue,v=ht*Ht/I*Ue;se.projectionMatrix.makePerspective(_,a,b,v,Ue,I),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function le(se,ve){ve===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ve.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let ve=se.near,Le=se.far;S.texture!==null&&(S.depthNear>0&&(ve=S.depthNear),S.depthFar>0&&(Le=S.depthFar)),M.near=C.near=z.near=ve,M.far=C.far=z.far=Le,(N!==M.near||q!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,q=M.far),z.layers.mask=se.layers.mask|2,C.layers.mask=se.layers.mask|4,M.layers.mask=z.layers.mask|C.layers.mask;const Se=se.parent,Y=M.cameras;le(M,Se);for(let ut=0;ut<Y.length;ut++)le(Y[ut],Se);Y.length===2?ne(M,z,C):M.projectionMatrix.copy(z.projectionMatrix),he(se,M,Se)};function he(se,ve,Le){Le===null?se.matrix.copy(ve.matrixWorld):(se.matrix.copy(Le.matrixWorld),se.matrix.invert(),se.matrix.multiply(ve.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ve.projectionMatrix),se.projectionMatrixInverse.copy(ve.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Ns*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(se){c=se,f!==null&&(f.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(M)};let Te=null;function rt(se,ve){if(u=ve.getViewerPose(d||o),x=ve,u!==null){const Le=u.views;m!==null&&(e.setRenderTargetFramebuffer(L,m.framebuffer),e.setRenderTarget(L));let Se=!1;Le.length!==M.cameras.length&&(M.cameras.length=0,Se=!0);for(let Be=0;Be<Le.length;Be++){const Ht=Le[Be];let Ft=null;if(m!==null)Ft=m.getViewport(Ht);else{const B=h.getViewSubImage(f,Ht);Ft=B.viewport,Be===0&&(e.setRenderTargetTextures(L,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(L))}let ht=y[Be];ht===void 0&&(ht=new Cn,ht.layers.enable(Be),ht.viewport=new Ut,y[Be]=ht),ht.matrix.fromArray(Ht.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ht.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Be===0&&(M.matrix.copy(ht.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Se===!0&&M.cameras.push(ht)}const Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const Be=h.getDepthInformation(Le[0]);Be&&Be.isValid&&Be.texture&&S.init(e,Be,r.renderState)}}for(let Le=0;Le<D.length;Le++){const Se=T[Le],Y=D[Le];Se!==null&&Y!==void 0&&Y.update(Se,ve,d||o)}Te&&Te(se,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),x=null}const _t=new ch;_t.setAnimationLoop(rt),this.setAnimationLoop=function(se){Te=se},this.dispose=function(){}}}const nr=new oi,wx=new Bt;function Ex(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,eh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,L,D,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),S(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,L,D):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const L=e.get(p),D=L.envMap,T=L.envMapRotation;D&&(g.envMap.value=D,nr.copy(T),nr.x*=-1,nr.y*=-1,nr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),g.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(nr)),g.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,L,D){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*L,g.scale.value=D*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,L){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){const L=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Tx(n,e,t,i){let r={},s={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(L,D){const T=D.program;i.uniformBlockBinding(L,T)}function d(L,D){let T=r[L.id];T===void 0&&(x(L),T=u(L),r[L.id]=T,L.addEventListener("dispose",g));const G=D.program;i.updateUBOMapping(L,G);const U=e.render.frame;s[L.id]!==U&&(f(L),s[L.id]=U)}function u(L){const D=h();L.__bindingPointIndex=D;const T=n.createBuffer(),G=L.__size,U=L.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,G,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,D,T),T}function h(){for(let L=0;L<l;L++)if(o.indexOf(L)===-1)return o.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(L){const D=r[L.id],T=L.uniforms,G=L.__cache;n.bindBuffer(n.UNIFORM_BUFFER,D);for(let U=0,z=T.length;U<z;U++){const C=Array.isArray(T[U])?T[U]:[T[U]];for(let y=0,M=C.length;y<M;y++){const N=C[y];if(m(N,U,y,G)===!0){const q=N.__offset,K=Array.isArray(N.value)?N.value:[N.value];let J=0;for(let ie=0;ie<K.length;ie++){const re=K[ie],ce=S(re);typeof re=="number"||typeof re=="boolean"?(N.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,q+J,N.__data)):re.isMatrix3?(N.__data[0]=re.elements[0],N.__data[1]=re.elements[1],N.__data[2]=re.elements[2],N.__data[3]=0,N.__data[4]=re.elements[3],N.__data[5]=re.elements[4],N.__data[6]=re.elements[5],N.__data[7]=0,N.__data[8]=re.elements[6],N.__data[9]=re.elements[7],N.__data[10]=re.elements[8],N.__data[11]=0):(re.toArray(N.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(L,D,T,G){const U=L.value,z=D+"_"+T;if(G[z]===void 0)return typeof U=="number"||typeof U=="boolean"?G[z]=U:G[z]=U.clone(),!0;{const C=G[z];if(typeof U=="number"||typeof U=="boolean"){if(C!==U)return G[z]=U,!0}else if(C.equals(U)===!1)return C.copy(U),!0}return!1}function x(L){const D=L.uniforms;let T=0;const G=16;for(let z=0,C=D.length;z<C;z++){const y=Array.isArray(D[z])?D[z]:[D[z]];for(let M=0,N=y.length;M<N;M++){const q=y[M],K=Array.isArray(q.value)?q.value:[q.value];for(let J=0,ie=K.length;J<ie;J++){const re=K[J],ce=S(re),ne=T%G,le=ne%ce.boundary,he=ne+le;T+=le,he!==0&&G-he<ce.storage&&(T+=G-he),q.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=T,T+=ce.storage}}}const U=T%G;return U>0&&(T+=G-U),L.__size=T,L.__cache={},this}function S(L){const D={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(D.boundary=4,D.storage=4):L.isVector2?(D.boundary=8,D.storage=8):L.isVector3||L.isColor?(D.boundary=16,D.storage=12):L.isVector4?(D.boundary=16,D.storage=16):L.isMatrix3?(D.boundary=48,D.storage=48):L.isMatrix4?(D.boundary=64,D.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),D}function g(L){const D=L.target;D.removeEventListener("dispose",g);const T=o.indexOf(D.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function p(){for(const L in r)n.deleteBuffer(r[L]);o=[],r={},s={}}return{bind:c,update:d,dispose:p}}class Ax{constructor(e={}){const{canvas:t=Jf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),S=new Int32Array(4);let g=null,p=null;const L=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let G=!1;this._outputColorSpace=Zt;let U=0,z=0,C=null,y=-1,M=null;const N=new Ut,q=new Ut;let K=null;const J=new He(0);let ie=0,re=t.width,ce=t.height,ne=1,le=null,he=null;const Te=new Ut(0,0,re,ce),rt=new Ut(0,0,re,ce);let _t=!1;const se=new Ic;let ve=!1,Le=!1;const Se=new Bt,Y=new Bt,ut=new O,Be=new Ut,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function ht(){return C===null?ne:1}let B=i;function Xt(A,W){return t.getContext(A,W)}try{const A={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bc}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",E,!1),B===null){const W="webgl2";if(B=Xt(W,A),B===null)throw Xt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,pt,De,St,Ue,I,_,a,b,v,P,H,X,j,de,$,oe,Ae,ze,be,Oe,Ge,yt,V;function R(){ft=new zg(B),ft.init(),Ge=new vx(B,ft),pt=new Pg(B,ft,e,Ge),De=new _x(B,ft),pt.reverseDepthBuffer&&f&&De.buffers.depth.setReversed(!0),St=new Og(B),Ue=new rx,I=new xx(B,ft,De,Ue,pt,Ge,St),_=new Dg(T),a=new Fg(T),b=new Zp(B),yt=new Rg(B,b),v=new Ng(B,b,St,yt),P=new Gg(B,v,b,St),ze=new Hg(B,pt,I),$=new Lg(Ue),H=new ix(T,_,a,ft,pt,yt,$),X=new Ex(T,Ue),j=new ax,de=new hx(ft),Ae=new Ag(T,_,a,De,P,m,c),oe=new mx(T,P,pt),V=new Tx(B,St,pt,De),be=new Cg(B,ft,St),Oe=new Bg(B,ft,St),St.programs=H.programs,T.capabilities=pt,T.extensions=ft,T.properties=Ue,T.renderLists=j,T.shadowMap=oe,T.state=De,T.info=St}R();const w=new Mx(T,B);this.xr=w,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize(re,ce,!1))},this.getSize=function(A){return A.set(re,ce)},this.setSize=function(A,W,Q=!0){if(w.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=A,ce=W,t.width=Math.floor(A*ne),t.height=Math.floor(W*ne),Q===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(re*ne,ce*ne).floor()},this.setDrawingBufferSize=function(A,W,Q){re=A,ce=W,ne=Q,t.width=Math.floor(A*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,W,Q,ee){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,W,Q,ee),De.viewport(N.copy(Te).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,W,Q,ee){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,W,Q,ee),De.scissor(q.copy(rt).multiplyScalar(ne).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){De.setScissorTest(_t=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,Q=!0){let ee=0;if(A){let Z=!1;if(C!==null){const _e=C.texture.format;Z=_e===Rc||_e===Ac||_e===Tc}if(Z){const _e=C.texture.type,Ee=_e===wi||_e===Sr||_e===ks||_e===Us||_e===wc||_e===Ec,Pe=Ae.getClearColor(),ke=Ae.getClearAlpha(),et=Pe.r,je=Pe.g,We=Pe.b;Ee?(x[0]=et,x[1]=je,x[2]=We,x[3]=ke,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=et,S[1]=je,S[2]=We,S[3]=ke,B.clearBufferiv(B.COLOR,0,S))}else ee|=B.COLOR_BUFFER_BIT}W&&(ee|=B.DEPTH_BUFFER_BIT),Q&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",E,!1),Ae.dispose(),j.dispose(),de.dispose(),Ue.dispose(),_.dispose(),a.dispose(),P.dispose(),yt.dispose(),V.dispose(),H.dispose(),w.dispose(),w.removeEventListener("sessionstart",gt),w.removeEventListener("sessionend",xt),Me.stop()};function k(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const A=St.autoReset,W=oe.enabled,Q=oe.autoUpdate,ee=oe.needsUpdate,Z=oe.type;R(),St.autoReset=A,oe.enabled=W,oe.autoUpdate=Q,oe.needsUpdate=ee,oe.type=Z}function E(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){const W=A.target;W.removeEventListener("dispose",te),fe(W)}function fe(A){pe(A),Ue.remove(A)}function pe(A){const W=Ue.get(A).programs;W!==void 0&&(W.forEach(function(Q){H.releaseProgram(Q)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,Q,ee,Z,_e){W===null&&(W=Ht);const Ee=Z.isMesh&&Z.matrixWorld.determinant()<0,Pe=Pt(A,W,Q,ee,Z);De.setMaterial(ee,Ee);let ke=Q.index,et=1;if(ee.wireframe===!0){if(ke=v.getWireframeAttribute(Q),ke===void 0)return;et=2}const je=Q.drawRange,We=Q.attributes.position;let bt=je.start*et,Lt=(je.start+je.count)*et;_e!==null&&(bt=Math.max(bt,_e.start*et),Lt=Math.min(Lt,(_e.start+_e.count)*et)),ke!==null?(bt=Math.max(bt,0),Lt=Math.min(Lt,ke.count)):We!=null&&(bt=Math.max(bt,0),Lt=Math.min(Lt,We.count));const jt=Lt-bt;if(jt<0||jt===1/0)return;yt.setup(Z,ee,Pe,Q,ke);let Wt,Et=be;if(ke!==null&&(Wt=b.get(ke),Et=Oe,Et.setIndex(Wt)),Z.isMesh)ee.wireframe===!0?(De.setLineWidth(ee.wireframeLinewidth*ht()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(Z.isLine){let Ze=ee.linewidth;Ze===void 0&&(Ze=1),De.setLineWidth(Ze*ht()),Z.isLineSegments?Et.setMode(B.LINES):Z.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else Z.isPoints?Et.setMode(B.POINTS):Z.isSprite&&Et.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Et.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ze=Z._multiDrawStarts,on=Z._multiDrawCounts,Dt=Z._multiDrawCount,Hn=ke?b.get(ke).bytesPerElement:1,Er=Ue.get(ee).currentProgram.getUniforms();for(let wn=0;wn<Dt;wn++)Er.setValue(B,"_gl_DrawID",wn),Et.render(Ze[wn]/Hn,on[wn])}else if(Z.isInstancedMesh)Et.renderInstances(bt,jt,Z.count);else if(Q.isInstancedBufferGeometry){const Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,on=Math.min(Q.instanceCount,Ze);Et.renderInstances(bt,jt,on)}else Et.render(bt,jt)};function xe(A,W,Q){A.transparent===!0&&A.side===bn&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,ct(A,W,Q),A.side=Wi,A.needsUpdate=!0,ct(A,W,Q),A.side=bn):ct(A,W,Q)}this.compile=function(A,W,Q=null){Q===null&&(Q=A),p=de.get(Q),p.init(W),D.push(p),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),A!==Q&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const ee=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const _e=Z.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){const Pe=_e[Ee];xe(Pe,Q,Z),ee.add(Pe)}else xe(_e,Q,Z),ee.add(_e)}),p=D.pop(),ee},this.compileAsync=function(A,W,Q=null){const ee=this.compile(A,W,Q);return new Promise(Z=>{function _e(){if(ee.forEach(function(Ee){Ue.get(Ee).currentProgram.isReady()&&ee.delete(Ee)}),ee.size===0){Z(A);return}setTimeout(_e,10)}ft.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ge=null;function ye(A){ge&&ge(A)}function gt(){Me.stop()}function xt(){Me.start()}const Me=new ch;Me.setAnimationLoop(ye),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(A){ge=A,w.setAnimationLoop(A),A===null?Me.stop():Me.start()},w.addEventListener("sessionstart",gt),w.addEventListener("sessionend",xt),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),w.enabled===!0&&w.isPresenting===!0&&(w.cameraAutoUpdate===!0&&w.updateCamera(W),W=w.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,W,C),p=de.get(A,D.length),p.init(W),D.push(p),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),se.setFromProjectionMatrix(Y),Le=this.localClippingEnabled,ve=$.init(this.clippingPlanes,Le),g=j.get(A,L.length),g.init(),L.push(g),w.enabled===!0&&w.isPresenting===!0){const _e=T.xr.getDepthSensingMesh();_e!==null&&Ie(_e,W,-1/0,T.sortObjects)}Ie(A,W,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(le,he),Ft=w.enabled===!1||w.isPresenting===!1||w.hasDepthSensing()===!1,Ft&&Ae.addToRenderList(g,A),this.info.render.frame++,ve===!0&&$.beginShadows();const Q=p.state.shadowsArray;oe.render(Q,A,W),ve===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=g.opaque,Z=g.transmissive;if(p.setupLights(),W.isArrayCamera){const _e=W.cameras;if(Z.length>0)for(let Ee=0,Pe=_e.length;Ee<Pe;Ee++){const ke=_e[Ee];it(ee,Z,A,ke)}Ft&&Ae.render(A);for(let Ee=0,Pe=_e.length;Ee<Pe;Ee++){const ke=_e[Ee];qe(g,A,ke,ke.viewport)}}else Z.length>0&&it(ee,Z,A,W),Ft&&Ae.render(A),qe(g,A,W);C!==null&&z===0&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(T,A,W),yt.resetDefaultState(),y=-1,M=null,D.pop(),D.length>0?(p=D[D.length-1],ve===!0&&$.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function Ie(A,W,Q,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){ee&&Be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Y);const Ee=P.update(A),Pe=A.material;Pe.visible&&g.push(A,Ee,Pe,Q,Be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){const Ee=P.update(A),Pe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Be.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Be.copy(Ee.boundingSphere.center)),Be.applyMatrix4(A.matrixWorld).applyMatrix4(Y)),Array.isArray(Pe)){const ke=Ee.groups;for(let et=0,je=ke.length;et<je;et++){const We=ke[et],bt=Pe[We.materialIndex];bt&&bt.visible&&g.push(A,Ee,bt,Q,Be.z,We)}}else Pe.visible&&g.push(A,Ee,Pe,Q,Be.z,null)}}const _e=A.children;for(let Ee=0,Pe=_e.length;Ee<Pe;Ee++)Ie(_e[Ee],W,Q,ee)}function qe(A,W,Q,ee){const Z=A.opaque,_e=A.transmissive,Ee=A.transparent;p.setupLightsView(Q),ve===!0&&$.setGlobalState(T.clippingPlanes,Q),ee&&De.viewport(N.copy(ee)),Z.length>0&&nn(Z,W,Q),_e.length>0&&nn(_e,W,Q),Ee.length>0&&nn(Ee,W,Q),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function it(A,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new br(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Xs:wi,minFilter:ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const _e=p.state.transmissionRenderTarget[ee.id],Ee=ee.viewport||N;_e.setSize(Ee.z*T.transmissionResolutionScale,Ee.w*T.transmissionResolutionScale);const Pe=T.getRenderTarget();T.setRenderTarget(_e),T.getClearColor(J),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),Ft&&Ae.render(Q);const ke=T.toneMapping;T.toneMapping=Vi;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),ve===!0&&$.setGlobalState(T.clippingPlanes,ee),nn(A,Q,ee),I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e),ft.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let We=0,bt=W.length;We<bt;We++){const Lt=W[We],jt=Lt.object,Wt=Lt.geometry,Et=Lt.material,Ze=Lt.group;if(Et.side===bn&&jt.layers.test(ee.layers)){const on=Et.side;Et.side=vn,Et.needsUpdate=!0,cn(jt,Q,ee,Wt,Et,Ze),Et.side=on,Et.needsUpdate=!0,je=!0}}je===!0&&(I.updateMultisampleRenderTarget(_e),I.updateRenderTargetMipmap(_e))}T.setRenderTarget(Pe),T.setClearColor(J,ie),et!==void 0&&(ee.viewport=et),T.toneMapping=ke}function nn(A,W,Q){const ee=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,_e=A.length;Z<_e;Z++){const Ee=A[Z],Pe=Ee.object,ke=Ee.geometry,et=Ee.group;let je=Ee.material;je.allowOverride===!0&&ee!==null&&(je=ee),Pe.layers.test(Q.layers)&&cn(Pe,W,Q,ke,je,et)}}function cn(A,W,Q,ee,Z,_e){A.onBeforeRender(T,W,Q,ee,Z,_e),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(T,W,Q,ee,A,_e),Z.transparent===!0&&Z.side===bn&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,T.renderBufferDirect(Q,W,ee,Z,A,_e),Z.side=Wi,Z.needsUpdate=!0,T.renderBufferDirect(Q,W,ee,Z,A,_e),Z.side=bn):T.renderBufferDirect(Q,W,ee,Z,A,_e),A.onAfterRender(T,W,Q,ee,Z,_e)}function ct(A,W,Q){W.isScene!==!0&&(W=Ht);const ee=Ue.get(A),Z=p.state.lights,_e=p.state.shadowsArray,Ee=Z.state.version,Pe=H.getParameters(A,Z.state,_e,W,Q),ke=H.getProgramCacheKey(Pe);let et=ee.programs;ee.environment=A.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(A.isMeshStandardMaterial?a:_).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",te),et=new Map,ee.programs=et);let je=et.get(ke);if(je!==void 0){if(ee.currentProgram===je&&ee.lightsStateVersion===Ee)return Kt(A,Pe),je}else Pe.uniforms=H.getUniforms(A),A.onBeforeCompile(Pe,T),je=H.acquireProgram(Pe,ke),et.set(ke,je),ee.uniforms=Pe.uniforms;const We=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=$.uniform),Kt(A,Pe),ee.needsLights=ni(A),ee.lightsStateVersion=Ee,ee.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.lightProbe.value=Z.state.probe,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.directionalShadowMap.value=Z.state.directionalShadowMap,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotShadowMap.value=Z.state.spotShadowMap,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMap.value=Z.state.pointShadowMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=je,ee.uniformsList=null,je}function qt(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Va.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Kt(A,W){const Q=Ue.get(A);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Pt(A,W,Q,ee,Z){W.isScene!==!0&&(W=Ht),I.resetTextureUnits();const _e=W.fog,Ee=ee.isMeshStandardMaterial?W.environment:null,Pe=C===null?T.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:as,ke=(ee.isMeshStandardMaterial?a:_).get(ee.envMap||Ee),et=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!Q.morphAttributes.position,bt=!!Q.morphAttributes.normal,Lt=!!Q.morphAttributes.color;let jt=Vi;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(jt=T.toneMapping);const Wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Et=Wt!==void 0?Wt.length:0,Ze=Ue.get(ee),on=p.state.lights;if(ve===!0&&(Le===!0||A!==M)){const gn=A===M&&ee.id===y;$.setState(ee,A,gn)}let Dt=!1;ee.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==on.state.version||Ze.outputColorSpace!==Pe||Z.isBatchedMesh&&Ze.batching===!1||!Z.isBatchedMesh&&Ze.batching===!0||Z.isBatchedMesh&&Ze.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ze.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ze.instancing===!1||!Z.isInstancedMesh&&Ze.instancing===!0||Z.isSkinnedMesh&&Ze.skinning===!1||!Z.isSkinnedMesh&&Ze.skinning===!0||Z.isInstancedMesh&&Ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ze.instancingMorph===!1&&Z.morphTexture!==null||Ze.envMap!==ke||ee.fog===!0&&Ze.fog!==_e||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==$.numPlanes||Ze.numIntersection!==$.numIntersection)||Ze.vertexAlphas!==et||Ze.vertexTangents!==je||Ze.morphTargets!==We||Ze.morphNormals!==bt||Ze.morphColors!==Lt||Ze.toneMapping!==jt||Ze.morphTargetsCount!==Et)&&(Dt=!0):(Dt=!0,Ze.__version=ee.version);let Hn=Ze.currentProgram;Dt===!0&&(Hn=ct(ee,W,Z));let Er=!1,wn=!1,ms=!1;const Vt=Hn.getUniforms(),In=Ze.uniforms;if(De.useProgram(Hn.program)&&(Er=!0,wn=!0,ms=!0),ee.id!==y&&(y=ee.id,wn=!0),Er||M!==A){De.buffers.depth.getReversed()?(Se.copy(A.projectionMatrix),ep(Se),tp(Se),Vt.setValue(B,"projectionMatrix",Se)):Vt.setValue(B,"projectionMatrix",A.projectionMatrix),Vt.setValue(B,"viewMatrix",A.matrixWorldInverse);const yn=Vt.map.cameraPosition;yn!==void 0&&yn.setValue(B,ut.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,wn=!0,ms=!0)}if(Z.isSkinnedMesh){Vt.setOptional(B,Z,"bindMatrix"),Vt.setOptional(B,Z,"bindMatrixInverse");const gn=Z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Vt.setValue(B,"boneTexture",gn.boneTexture,I))}Z.isBatchedMesh&&(Vt.setOptional(B,Z,"batchingTexture"),Vt.setValue(B,"batchingTexture",Z._matricesTexture,I),Vt.setOptional(B,Z,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",Z._indirectTexture,I),Vt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",Z._colorsTexture,I));const kn=Q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&ze.update(Z,Q,Hn),(wn||Ze.receiveShadow!==Z.receiveShadow)&&(Ze.receiveShadow=Z.receiveShadow,Vt.setValue(B,"receiveShadow",Z.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(In.envMap.value=ke,In.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(In.envMapIntensity.value=W.environmentIntensity),wn&&(Vt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Ze.needsLights&&Gt(In,ms),_e&&ee.fog===!0&&X.refreshFogUniforms(In,_e),X.refreshMaterialUniforms(In,ee,ne,ce,p.state.transmissionRenderTarget[A.id]),Va.upload(B,qt(Ze),In,I)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Va.upload(B,qt(Ze),In,I),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Vt.setValue(B,"center",Z.center),Vt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Vt.setValue(B,"normalMatrix",Z.normalMatrix),Vt.setValue(B,"modelMatrix",Z.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const gn=ee.uniformsGroups;for(let yn=0,mo=gn.length;yn<mo;yn++){const Ki=gn[yn];V.update(Ki,Hn),V.bind(Ki,Hn)}}return Hn}function Gt(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function ni(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,W,Q){const ee=Ue.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=W,Ue.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const Q=Ue.get(A);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};const wr=B.createFramebuffer();this.setRenderTarget=function(A,W=0,Q=0){C=A,U=W,z=Q;let ee=!0,Z=null,_e=!1,Ee=!1;if(A){const ke=Ue.get(A);if(ke.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(B.FRAMEBUFFER,null),ee=!1;else if(ke.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(ke.__hasExternalTextures)I.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(ke.__boundDepthTexture!==We){if(We!==null&&Ue.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ee=!0);const je=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[W])?Z=je[W][Q]:Z=je[W],_e=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?Z=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[Q]:Z=je,N.copy(A.viewport),q.copy(A.scissor),K=A.scissorTest}else N.copy(Te).multiplyScalar(ne).floor(),q.copy(rt).multiplyScalar(ne).floor(),K=_t;if(Q!==0&&(Z=wr),De.bindFramebuffer(B.FRAMEBUFFER,Z)&&ee&&De.drawBuffers(A,Z),De.viewport(N),De.scissor(q),De.setScissorTest(K),_e){const ke=Ue.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,Q)}else if(Ee){const ke=Ue.get(A.texture),et=W;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.__webglTexture,Q,et)}else if(A!==null&&Q!==0){const ke=Ue.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ke.__webglTexture,Q)}y=-1},this.readRenderTargetPixels=function(A,W,Q,ee,Z,_e,Ee){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){De.bindFramebuffer(B.FRAMEBUFFER,Pe);try{const ke=A.texture,et=ke.format,je=ke.type;if(!pt.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&Q>=0&&Q<=A.height-Z&&B.readPixels(W,Q,ee,Z,Ge.convert(et),Ge.convert(je),_e)}finally{const ke=C!==null?Ue.get(C).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,W,Q,ee,Z,_e,Ee){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(W>=0&&W<=A.width-ee&&Q>=0&&Q<=A.height-Z){De.bindFramebuffer(B.FRAMEBUFFER,Pe);const ke=A.texture,et=ke.format,je=ke.type;if(!pt.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(W,Q,ee,Z,Ge.convert(et),Ge.convert(je),0);const bt=C!==null?Ue.get(C).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,bt);const Lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qf(B,Lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.deleteBuffer(We),B.deleteSync(Lt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,Q=0){const ee=Math.pow(2,-Q),Z=Math.floor(A.image.width*ee),_e=Math.floor(A.image.height*ee),Ee=W!==null?W.x:0,Pe=W!==null?W.y:0;I.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Ee,Pe,Z,_e),De.unbindTexture()};const $i=B.createFramebuffer(),po=B.createFramebuffer();this.copyTextureToTexture=function(A,W,Q=null,ee=null,Z=0,_e=null){_e===null&&(Z!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Z,Z=0):_e=0);let Ee,Pe,ke,et,je,We,bt,Lt,jt;const Wt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Q!==null)Ee=Q.max.x-Q.min.x,Pe=Q.max.y-Q.min.y,ke=Q.isBox3?Q.max.z-Q.min.z:1,et=Q.min.x,je=Q.min.y,We=Q.isBox3?Q.min.z:0;else{const kn=Math.pow(2,-Z);Ee=Math.floor(Wt.width*kn),Pe=Math.floor(Wt.height*kn),A.isDataArrayTexture?ke=Wt.depth:A.isData3DTexture?ke=Math.floor(Wt.depth*kn):ke=1,et=0,je=0,We=0}ee!==null?(bt=ee.x,Lt=ee.y,jt=ee.z):(bt=0,Lt=0,jt=0);const Et=Ge.convert(W.format),Ze=Ge.convert(W.type);let on;W.isData3DTexture?(I.setTexture3D(W,0),on=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),on=B.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),on=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);const Dt=B.getParameter(B.UNPACK_ROW_LENGTH),Hn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Er=B.getParameter(B.UNPACK_SKIP_PIXELS),wn=B.getParameter(B.UNPACK_SKIP_ROWS),ms=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Wt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,et),B.pixelStorei(B.UNPACK_SKIP_ROWS,je),B.pixelStorei(B.UNPACK_SKIP_IMAGES,We);const Vt=A.isDataArrayTexture||A.isData3DTexture,In=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const kn=Ue.get(A),gn=Ue.get(W),yn=Ue.get(kn.__renderTarget),mo=Ue.get(gn.__renderTarget);De.bindFramebuffer(B.READ_FRAMEBUFFER,yn.__webglFramebuffer),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let Ki=0;Ki<ke;Ki++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,Z,We+Ki),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(W).__webglTexture,_e,jt+Ki)),B.blitFramebuffer(et,je,Ee,Pe,bt,Lt,Ee,Pe,B.DEPTH_BUFFER_BIT,B.NEAREST);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ue.has(A)){const kn=Ue.get(A),gn=Ue.get(W);De.bindFramebuffer(B.READ_FRAMEBUFFER,$i),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,po);for(let yn=0;yn<ke;yn++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kn.__webglTexture,Z,We+yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kn.__webglTexture,Z),In?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gn.__webglTexture,_e,jt+yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gn.__webglTexture,_e),Z!==0?B.blitFramebuffer(et,je,Ee,Pe,bt,Lt,Ee,Pe,B.COLOR_BUFFER_BIT,B.NEAREST):In?B.copyTexSubImage3D(on,_e,bt,Lt,jt+yn,et,je,Ee,Pe):B.copyTexSubImage2D(on,_e,bt,Lt,et,je,Ee,Pe);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(on,_e,bt,Lt,jt,Ee,Pe,ke,Et,Ze,Wt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(on,_e,bt,Lt,jt,Ee,Pe,ke,Et,Wt.data):B.texSubImage3D(on,_e,bt,Lt,jt,Ee,Pe,ke,Et,Ze,Wt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,bt,Lt,Ee,Pe,Et,Ze,Wt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,bt,Lt,Wt.width,Wt.height,Et,Wt.data):B.texSubImage2D(B.TEXTURE_2D,_e,bt,Lt,Ee,Pe,Et,Ze,Wt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Dt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Hn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Er),B.pixelStorei(B.UNPACK_SKIP_ROWS,wn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ms),_e===0&&W.generateMipmaps&&B.generateMipmap(on),De.unbindTexture()},this.copyTextureToTexture3D=function(A,W,Q=null,ee=null,Z=0){return Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,Q,ee,Z)},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),De.unbindTexture()},this.resetState=function(){U=0,z=0,C=null,De.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}function lu(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ve(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function $e(n,e,t,i,r=.08){for(let s=0;s<16;s++){const o=i()*e,l=i()*t,c=24+i()*(Math.min(e,t)*.28),d=n.createRadialGradient(o,l,2,o,l,c),u=i()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const o=i()*e,l=i()*t,c=1+i()*1.8;n.fillStyle=i()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,n.fillRect(o,l,c,c)}}function Ke(n,e=1,t=1,i=!1){const r=new Ni(n);return r.colorSpace=Zt,r.wrapS=i?jn:Is,r.wrapT=i?jn:Is,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function Xr(n,e,t,i,r,s){const o=Math.floor(t*.68);n.fillStyle=i,n.fillRect(0,o,e,t-o);const l=16;for(let c=0;c<e;c+=l)n.fillStyle=r,n.fillRect(c,o,2,t-o),n.fillStyle="rgba(255, 250, 240, 0.25)",n.fillRect(c+2,o,2,t-o);n.fillStyle=s,n.fillRect(0,o-8,e,10),n.fillStyle="rgba(54, 34, 18, 0.42)",n.fillRect(0,o+2,e,3),n.fillRect(0,o-9,e,2),n.fillStyle="#6B4C30",n.fillRect(0,t-22,e,22),n.fillStyle="rgba(42, 26, 14, 0.48)",n.fillRect(0,t-23,e,2)}function Rx(){const n=lu(4219),e=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#8E3B2E",a.fillRect(0,0,256,256);const b=8,v=256/b;for(let P=0;P<b;P++){const H=(n()-.5)*18;a.fillStyle=`rgb(${142+H}, ${59+H*.45}, ${46+H*.35})`,a.fillRect(P*v,0,v-1,256),a.strokeStyle="rgba(54, 18, 12, 0.24)",a.lineWidth=1.1;for(let X=0;X<6;X++){const j=P*v+3+n()*(v-6);a.beginPath(),a.moveTo(j,0),a.bezierCurveTo(j+(n()-.5)*4,85,j+(n()-.5)*4,170,j,256),a.stroke()}a.fillStyle="rgba(42, 16, 12, 0.55)",a.fillRect(P*v+v-2,0,2,256)}return $e(a,256,256,n,.08),Ke(_,2,1)})(),t=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#C9BCA6",a.fillRect(0,0,256,256);for(let b=0;b<28;b++){const v=n()*256,P=n()*256,H=16+n()*48,X=a.createRadialGradient(v,P,2,v,P,H);X.addColorStop(0,n()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),X.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=X,a.fillRect(0,0,256,256)}a.strokeStyle="rgba(84, 68, 52, 0.36)",a.lineWidth=1.1;for(let b=0;b<6;b++){let v=n()*256,P=n()*200;a.beginPath(),a.moveTo(v,P);for(let H=0;H<5;H++)v+=(n()-.5)*22,P+=8+n()*16,a.lineTo(v,P);a.stroke()}return a.fillStyle="#735C44",a.fillRect(0,236,256,20),$e(a,256,256,n,.11),Ke(_,2,1)})(),i=(()=>{const[_,a]=Ve(256,256),b=a.createLinearGradient(0,0,0,256);return b.addColorStop(0,"#F0E4CE"),b.addColorStop(1,"#E2D2B4"),a.fillStyle=b,a.fillRect(0,0,256,256),a.fillStyle="#7D5C3C",a.fillRect(0,230,256,26),a.fillStyle="rgba(46, 30, 16, 0.4)",a.fillRect(0,229,256,2),$e(a,256,256,n,.08),Ke(_,2,1)})(),r=(()=>{const[_,a]=Ve(512,512);a.fillStyle="#8F7B64",a.fillRect(0,0,512,512);const b=10,v=512/b;for(let P=0;P<b;P++){const H=P*v,X=(n()-.5)*18;a.fillStyle=`rgb(${142+X}, ${122+X*.8}, ${98+X*.6})`,a.fillRect(0,H,512,v-1),a.fillStyle="rgba(54, 42, 30, 0.5)",a.fillRect(0,H+v-2,512,2)}for(let P=0;P<36;P++){const H=n()*512,X=n()*512,j=18+n()*52,de=a.createRadialGradient(H,X,2,H,X,j);de.addColorStop(0,"rgba(196, 186, 168, 0.24)"),de.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=de,a.fillRect(0,0,512,512)}return $e(a,512,512,n,.1),Ke(_,2,2)})(),s=(()=>{const[_,a]=Ve(256,128);a.fillStyle="#7C8E6E",a.fillRect(0,0,256,128);for(let b=0;b<3;b++){const v=10+b*82;a.fillStyle="#6B7D5E",a.fillRect(v,14,72,98),a.strokeStyle="#DFC89E",a.lineWidth=3,a.strokeRect(v+4,18,64,90),a.fillStyle="#D4A14E",a.beginPath(),a.moveTo(v+36,52),a.lineTo(v+44,63),a.lineTo(v+36,74),a.lineTo(v+28,63),a.closePath(),a.fill(),a.fillStyle="#523620",a.beginPath(),a.arc(v+60,62,4,0,Math.PI*2),a.fill()}return $e(a,256,128,n,.08),Ke(_,1,1,!0)})(),o=(()=>{const[_,a]=Ve(256,128);a.fillStyle="#5B3E26",a.fillRect(0,0,256,128);const b=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let v=0;v<2;v++){const P=v===0?58:118;a.fillStyle="#7A5434",a.fillRect(6,P,244,8);let H=12;for(;H<236;){const X=10+Math.floor(n()*11),j=32+Math.floor(n()*16);a.fillStyle=b[Math.floor(n()*b.length)],a.fillRect(H,P-j,X-1,j),a.strokeStyle="rgba(34, 22, 12, 0.5)",a.strokeRect(H,P-j,X-1,j),H+=X+1}}return $e(a,256,128,n,.07),Ke(_,1,1,!0)})(),l=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#F0E5CE",a.fillRect(0,0,256,256);const b=32;for(let v=0;v<256;v+=b){a.fillStyle="rgba(132, 149, 108, 0.26)",a.fillRect(v+4,0,12,176),a.fillStyle="rgba(196, 152, 86, 0.24)",a.fillRect(v+19,0,4,176);for(let P=18;P<168;P+=36)a.strokeStyle="rgba(92, 110, 68, 0.58)",a.lineWidth=1.4,a.beginPath(),a.moveTo(v+26,P+12),a.quadraticCurveTo(v+29,P,v+26,P-10),a.stroke(),a.fillStyle="rgba(104, 124, 74, 0.62)",a.beginPath(),a.ellipse(v+23,P+2,3.2,1.8,-.5,0,Math.PI*2),a.ellipse(v+29,P-3,3.2,1.8,.5,0,Math.PI*2),a.fill(),a.fillStyle="rgba(162, 68, 52, 0.72)",a.beginPath(),a.arc(v+26,P-10,2.2,0,Math.PI*2),a.fill()}return Xr(a,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),$e(a,256,256,n,.07),Ke(_,2,1)})(),c=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#EFE4CF",a.fillRect(0,0,256,256),a.strokeStyle="rgba(108, 132, 148, 0.22)",a.lineWidth=1.4;for(let P=-256;P<512;P+=42)a.beginPath(),a.moveTo(P,0),a.lineTo(P+176,176),a.moveTo(P+176,0),a.lineTo(P,176),a.stroke();const b=6,v=4;for(let P=0;P<v;P++)for(let H=0;H<b;H++){const X=(H+P%2*.5)*(256/b),j=20+P*40;a.fillStyle="rgba(112, 130, 84, 0.65)",a.beginPath(),a.ellipse(X-6,j+4,5,2.5,-.5,0,Math.PI*2),a.ellipse(X+6,j+4,5,2.5,.5,0,Math.PI*2),a.fill();const de=(P+H)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";a.fillStyle=de;for(let $=0;$<5;$++){const oe=$/5*Math.PI*2;a.beginPath(),a.arc(X+Math.cos(oe)*4.2,j+Math.sin(oe)*4.2,2.8,0,Math.PI*2),a.fill()}a.fillStyle="#D8A852",a.beginPath(),a.arc(X,j,2.4,0,Math.PI*2),a.fill()}return Xr(a,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),$e(a,256,256,n,.07),Ke(_,2,1)})(),d=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#B89266",a.fillRect(0,0,256,256);const b=8,v=256/b;for(let P=0;P<b;P++){const H=(n()-.5)*22;a.fillStyle=`rgb(${182+H}, ${144+H*.8}, ${100+H*.6})`,a.fillRect(P*v,0,v-1,256),a.strokeStyle="rgba(72, 46, 22, 0.25)",a.lineWidth=1.1;for(let X=0;X<6;X++){const j=P*v+4+n()*(v-8);a.beginPath(),a.moveTo(j,0),a.quadraticCurveTo(j+(n()-.5)*5,128,j,256),a.stroke()}n()>.5&&(a.fillStyle="rgba(74, 46, 22, 0.38)",a.beginPath(),a.ellipse(P*v+v*.5,40+n()*170,3.5,6,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(54, 34, 16, 0.52)",a.fillRect(P*v+v-2,0,2,256)}return a.fillStyle="#624328",a.fillRect(0,232,256,24),$e(a,256,256,n,.08),Ke(_,2,1)})(),u=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#ECDDC2",a.fillRect(0,0,256,256);for(let b=16;b<170;b+=32)for(let v=16;v<256;v+=32)a.strokeStyle="rgba(154, 114, 62, 0.38)",a.lineWidth=1.4,a.beginPath(),a.moveTo(v,b-10),a.lineTo(v+10,b),a.lineTo(v,b+10),a.lineTo(v-10,b),a.closePath(),a.stroke(),a.fillStyle="rgba(148, 72, 54, 0.45)",a.beginPath(),a.arc(v,b,2.5,0,Math.PI*2),a.fill();return Xr(a,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),$e(a,256,256,n,.07),Ke(_,2,1)})(),h=(()=>{const[_,a]=Ve(512,512);a.fillStyle="#B48A5E",a.fillRect(0,0,512,512);const b=10,v=512/b;for(let P=0;P<b;P++){const H=P*v,X=(n()-.5)*20;a.fillStyle=`rgb(${178+X}, ${136+X*.8}, ${92+X*.6})`,a.fillRect(0,H,512,v-1);const j=60+n()*390;a.fillStyle="rgba(62, 38, 18, 0.48)",a.fillRect(j,H,2,v),a.strokeStyle="rgba(84, 54, 28, 0.2)",a.lineWidth=1.2;for(let de=0;de<5;de++){const $=H+6+n()*(v-12);a.beginPath(),a.moveTo(0,$),a.quadraticCurveTo(256,$+(n()-.5)*6,512,$),a.stroke()}n()>.55&&(a.fillStyle="rgba(82, 50, 24, 0.36)",a.beginPath(),a.ellipse(40+n()*430,H+v*.5,6,3,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(58, 36, 18, 0.5)",a.fillRect(0,H+v-2,512,2)}return $e(a,512,512,n,.08),Ke(_,3,2)})();function f(_){return(_+34)/68*1024}function m(_){return(_+29)/58*1024}function x(_){const[a,b]=Ve(1024,1024),v=lu(_?9921:7713);b.fillStyle=_?"#E4ECF0":"#6E804B",b.fillRect(0,0,1024,1024);for(let H=0;H<120;H++){const X=v()*1024,j=v()*1024,de=45+v()*135,$=b.createRadialGradient(X,j,4,X,j,de);if(_){const oe=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];$.addColorStop(0,oe[Math.floor(v()*oe.length)])}else{const oe=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];$.addColorStop(0,oe[Math.floor(v()*oe.length)])}$.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=$,b.fillRect(0,0,1024,1024)}function P(H,X,j,de,$=.92){b.save(),b.translate(f(H),m(X)),b.scale(1,de/j*(68/58));const oe=j/68*1024,Ae=b.createRadialGradient(0,0,oe*.38,0,0,oe);_?(Ae.addColorStop(0,`rgba(206, 212, 214, ${$})`),Ae.addColorStop(.72,`rgba(216, 222, 226, ${$*.72})`),Ae.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ae.addColorStop(0,`rgba(192, 170, 138, ${$})`),Ae.addColorStop(.7,`rgba(182, 160, 128, ${$*.74})`),Ae.addColorStop(1,"rgba(182, 160, 128, 0)")),b.fillStyle=Ae,b.beginPath(),b.arc(0,0,oe,0,Math.PI*2),b.fill(),b.restore()}P(.4,5.1,8.8,3.6,.95),P(.3,9.8,3.2,4.4,.85),P(-8.6,1,3.2,6.2,.92),P(-6.2,4.8,3.8,2.8,.85);for(let H=0;H<650;H++){const X=-10.5+v()*20.5,j=-2.5+v()*12;if(!(j>2.4&&j<8.4&&X>-8.5&&X<8.2||X>-10.8&&X<-6.4&&j>-3.5&&j<6.5))continue;const $=f(X),oe=m(j),Ae=1+v()*2.2;b.fillStyle=_?v()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":v()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",b.beginPath(),b.ellipse($,oe,Ae,Ae*.72,v()*Math.PI,0,Math.PI*2),b.fill()}for(let H=0;H<720;H++){const X=v()*1024,j=v()*1024;if(_)b.strokeStyle="rgba(148, 146, 138, 0.28)",b.lineWidth=1,b.beginPath(),b.moveTo(X,j),b.lineTo(X+(v()-.5)*4,j-3-v()*4),b.stroke();else if(b.strokeStyle=v()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",b.lineWidth=1.3,b.beginPath(),b.moveTo(X,j),b.lineTo(X+(v()-.5)*5,j-4-v()*6),b.stroke(),v()>.9){const de=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(v()*4)];b.fillStyle=de,b.beginPath(),b.arc(X,j-5,1.8,0,Math.PI*2),b.fill()}}return $e(b,1024,1024,v,_?.05:.07),Ke(a,1,1,!0)}const S=x(!1),g=x(!0),p=(()=>{const[_,a]=Ve(256,128);a.fillStyle="#534F47",a.fillRect(0,0,256,128);for(let b=0;b<3;b++){let v=b%2*-18;for(;v<256;){const P=28+n()*26,H=36+(n()-.5)*6,X=b*42+3,j=110+Math.floor((n()-.5)*34);a.fillStyle=`rgb(${j}, ${j-4}, ${j-10})`,a.beginPath(),a.roundRect(v+2,X,P-4,H,6),a.fill(),a.strokeStyle="rgba(38, 34, 28, 0.55)",a.lineWidth=2,a.stroke(),v+=P}}return $e(a,256,128,n,.07),Ke(_,4,1)})(),L=(()=>{const[_,a]=Ve(256,128),b=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],v=256/16;for(let P=0;P<16;P++)a.fillStyle=b[P%b.length],a.fillRect(P*v,0,v+1,128);for(let P=0;P<128;P+=4)a.fillStyle=P%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",a.fillRect(0,P,256,2);return $e(a,256,128,n,.07),Ke(_,1,1)})(),D=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#966A42",a.fillRect(0,0,256,256);for(let b=0;b<42;b++){a.strokeStyle=n()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",a.lineWidth=1.5;const v=n()*256;a.beginPath(),a.moveTo(0,v),a.quadraticCurveTo(128,v+(n()-.5)*10,256,v),a.stroke()}return $e(a,256,256,n,.08),Ke(_,1,1)})(),T=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#5F422A",a.fillRect(0,0,256,256);for(let b=0;b<36;b++){a.strokeStyle="rgba(28, 16, 8, 0.32)",a.lineWidth=1.6;const v=n()*256;a.beginPath(),a.moveTo(0,v),a.lineTo(256,v+(n()-.5)*6),a.stroke()}return $e(a,256,256,n,.08),Ke(_,1,1)})(),G=(()=>{const[_,a]=Ve(256,256),b=8,v=256/b,P=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let H=0;H<b;H++)for(let X=0;X<b;X++)a.fillStyle=(X+H)%2===0?P[0]:P[(X+H*2)%2===0?1:3],(X*3+H)%5===0&&(a.fillStyle=P[2]),a.fillRect(X*v,H*v,v,v),a.strokeStyle="rgba(65, 36, 24, 0.28)",a.strokeRect(X*v,H*v,v,v);return $e(a,256,256,n,.07),Ke(_,1,1)})(),U=(()=>{const[_,a]=Ve(128,128);a.fillStyle="#F5EBDA",a.fillRect(0,0,128,128),a.fillStyle="rgba(168, 66, 52, 0.65)";for(let b=0;b<128;b+=16)a.fillRect(b,0,8,128),a.fillRect(0,b,128,8);return $e(a,128,128,n,.06),Ke(_,1,1)})(),z=(()=>{const[_,a]=Ve(128,256);a.fillStyle="#EAE4D8",a.fillRect(0,0,128,256);for(let b=0;b<48;b++){const v=n()*256,P=n()*110,H=10+n()*28;a.fillStyle=n()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",a.fillRect(P,v,H,2+n()*3)}return $e(a,128,256,n,.06),Ke(_,1,2)})(),C=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#6A7D43",a.fillRect(0,0,256,256);const b=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let v=0;v<240;v++)a.fillStyle=b[Math.floor(n()*b.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return $e(a,256,256,n,.08),Ke(_,1,1)})(),y=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#CFD9DD",a.fillRect(0,0,256,256);const b=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let v=0;v<200;v++)a.fillStyle=b[Math.floor(n()*b.length)],a.beginPath(),a.ellipse(n()*256,n()*256,7+n()*10,5+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return $e(a,256,256,n,.06),Ke(_,1,1)})(),M=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#364A34",a.fillRect(0,0,256,256);const b=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let v=0;v<240;v++)a.fillStyle=b[Math.floor(n()*b.length)],a.beginPath(),a.ellipse(n()*256,n()*256,5+n()*9,3+n()*5,n()*Math.PI,0,Math.PI*2),a.fill();return $e(a,256,256,n,.07),Ke(_,1,1)})(),N=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#4B5E52",a.fillRect(0,0,256,256);const b=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let v=0;v<240;v++)a.fillStyle=b[Math.floor(n()*b.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*6,n()*Math.PI,0,Math.PI*2),a.fill();return $e(a,256,256,n,.06),Ke(_,1,1)})(),q=(()=>{const[_,a]=Ve(128,128);return a.fillStyle="#333438",a.fillRect(0,0,128,128),$e(a,128,128,n,.12),Ke(_,1,1)})(),K=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#4B3E35",a.fillRect(0,0,256,256);for(let b=0;b<8;b++){const v=b*32;for(let P=0;P<8;P++){const H=P*32+b%2*16-16,X=(n()-.5)*18;a.fillStyle=`rgb(${78+X}, ${64+X*.8}, ${55+X*.7})`,a.fillRect(H,v,30,30),a.strokeStyle="rgba(26, 20, 16, 0.52)",a.strokeRect(H,v,30,30)}}return $e(a,256,256,n,.08),Ke(_,2,2)})(),J=(()=>{const[_,a]=Ve(256,256);return a.fillStyle="#E6EEF2",a.fillRect(0,0,256,256),$e(a,256,256,n,.06),Ke(_,1,1)})(),ie=(()=>{const[_,a]=Ve(128,128);return a.fillStyle="#B89468",a.fillRect(0,0,128,128),a.fillStyle="#9C7A52",a.fillRect(0,58,128,12),a.strokeStyle="rgba(66, 46, 24, 0.48)",a.lineWidth=3,a.strokeRect(2,2,124,124),$e(a,128,128,n,.1),Ke(_,1,1)})(),re=(()=>{const[_,a]=Ve(128,96);return a.fillStyle="#D9E4E8",a.fillRect(0,0,128,54),a.fillStyle="#849A5C",a.fillRect(0,54,128,42),a.fillStyle="#963C2E",a.fillRect(46,42,34,24),a.fillStyle="#4A3C32",a.beginPath(),a.moveTo(40,44),a.lineTo(63,26),a.lineTo(86,44),a.fill(),a.fillStyle="#F2E8D5",a.fillRect(58,50,8,8),$e(a,128,96,n,.08),Ke(_,1,1,!0)})(),ce=(()=>{const[_,a]=Ve(128,128),b=a.createRadialGradient(64,64,6,64,64,58);b.addColorStop(0,"rgba(28, 18, 10, 0.52)"),b.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),b.addColorStop(1,"rgba(28, 18, 10, 0)"),a.fillStyle=b,a.fillRect(0,0,128,128);const v=new Ni(_);return v.colorSpace=Zt,v})(),ne=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#8FA07F",a.fillRect(0,0,256,256),a.strokeStyle="#53432E",a.lineWidth=6,a.strokeRect(18,18,220,220),a.fillStyle="#D5B57B",a.fillRect(28,28,200,200),a.strokeStyle="#6E7F5E",a.lineWidth=4,a.strokeRect(36,36,184,184),a.strokeStyle="#4B3624",a.lineWidth=2.5,a.beginPath(),a.moveTo(128,198),a.quadraticCurveTo(116,140,128,72),a.stroke(),a.fillStyle="#5E784B";for(const[b,v,P]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])a.save(),a.translate(b,v),a.rotate(P),a.beginPath(),a.ellipse(0,0,20,9,0,0,Math.PI*2),a.fill(),a.stroke(),a.restore();a.fillStyle="#B8543A";for(let b=0;b<6;b++){const v=b/6*Math.PI*2;a.beginPath(),a.arc(128+Math.cos(v)*16,86+Math.sin(v)*16,12,0,Math.PI*2),a.fill(),a.stroke()}return a.fillStyle="#E5B85B",a.beginPath(),a.arc(128,86,11,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#38312B",a.fillRect(4,52,30,10),a.fillRect(4,192,30,10),$e(a,256,256,n,.1),Ke(_,1,1,!0)})(),le=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#B6844E",a.fillRect(0,0,256,256);for(let b=0;b<5;b++){const v=b*51;a.fillStyle=b%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",a.fillRect(0,v,256,51),a.strokeStyle="rgba(54, 34, 18, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(0,v),a.lineTo(256,v),a.stroke();for(let P=0;P<6;P++){a.strokeStyle="rgba(66, 42, 20, 0.22)",a.lineWidth=1.2,a.beginPath();const H=v+8+P*7;a.moveTo(0,H),a.bezierCurveTo(85,H+(n()-.5)*8,170,H+(n()-.5)*8,256,H),a.stroke()}}for(const[b,v,P]of[[68,84,24],[185,166,18],[142,58,14]])a.strokeStyle="rgba(58, 36, 18, 0.34)",a.lineWidth=3,a.beginPath(),a.arc(b,v,P,0,Math.PI*2),a.stroke();for(let b=0;b<18;b++){a.strokeStyle="rgba(48, 28, 14, 0.38)",a.lineWidth=1.2;const v=20+n()*210,P=15+n()*220;a.beginPath(),a.moveTo(v,P),a.lineTo(v+(n()-.5)*28,P+(n()-.5)*14),a.stroke()}return $e(a,256,256,n,.11),Ke(_,1,1)})(),he=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#332E2A",a.fillRect(0,0,256,256),a.strokeStyle="#534B44",a.lineWidth=5,a.strokeRect(14,14,228,228),a.strokeStyle="#201C19",a.lineWidth=3,a.strokeRect(22,22,212,212);for(let b=0;b<420;b++)a.fillStyle=n()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",a.fillRect(n()*256,n()*256,2+n()*4,2+n()*4);return a.strokeStyle="rgba(118, 106, 94, 0.42)",a.lineWidth=2.5,a.beginPath(),a.ellipse(128,128,56,36,0,0,Math.PI*2),a.stroke(),$e(a,256,256,n,.08),Ke(_,1,1,!0)})(),Te=(()=>{const[_,a]=Ve(256,160);a.fillStyle="#5B3A24",a.fillRect(0,0,256,160),a.strokeStyle="#2D1A0E",a.lineWidth=6,a.strokeRect(4,4,248,152),a.fillStyle="#D8C59E",a.fillRect(18,20,118,92),a.strokeStyle="rgba(92, 68, 42, 0.45)",a.lineWidth=2;for(let v=22;v<136;v+=6)a.beginPath(),a.moveTo(v,20),a.lineTo(v,112),a.stroke();for(let v=24;v<112;v+=6)a.beginPath(),a.moveTo(18,v),a.lineTo(136,v),a.stroke();const b=a.createLinearGradient(148,22,238,96);b.addColorStop(0,"#FFE394"),b.addColorStop(1,"#F2A83B"),a.fillStyle=b,a.fillRect(148,24,90,56),a.strokeStyle="#382212",a.lineWidth=3,a.strokeRect(148,24,90,56),a.strokeStyle="#4E2E14",a.lineWidth=1.5;for(let v=156;v<=230;v+=8)a.beginPath(),a.moveTo(v,48),a.lineTo(v,58),a.stroke();a.strokeStyle="#B83024",a.lineWidth=2.5,a.beginPath(),a.moveTo(192,26),a.lineTo(192,78),a.stroke();for(const v of[46,108,170,218])a.fillStyle="#C99A49",a.beginPath(),a.arc(v,134,11,0,Math.PI*2),a.fill(),a.strokeStyle="#3A2412",a.lineWidth=2,a.stroke();return $e(a,256,160,n,.06),Ke(_,1,1,!0)})(),rt=(()=>{const[_,a]=Ve(256,160);a.fillStyle="#5C7485",a.fillRect(0,0,256,160),a.strokeStyle="rgba(32, 42, 50, 0.45)",a.lineWidth=2;for(const b of[40,80,120])a.beginPath(),a.moveTo(0,b),a.lineTo(256,b),a.stroke();return a.strokeStyle="#D5BC88",a.lineWidth=3,a.strokeRect(16,16,224,128),a.fillStyle="#2B2622",a.fillRect(42,0,16,135),a.fillRect(198,0,16,135),a.beginPath(),a.arc(128,48,12,0,Math.PI*2),a.fill(),$e(a,256,160,n,.1),Ke(_,1,1,!0)})(),_t=(()=>{const[_,a]=Ve(256,160);a.clearRect(0,0,256,160);const b=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let P=0;P<b.length;P++){const H=120-P*13,X=72-P*7.8;if(H<=6||X<=4)break;a.fillStyle=b[P],a.beginPath(),a.ellipse(128,80,H,X,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(54, 34, 18, 0.42)",a.lineWidth=2,a.setLineDash([5,3]),a.stroke(),a.setLineDash([])}const v=new Ni(_);return v.colorSpace=Zt,v.needsUpdate=!0,v})(),se=(()=>{const[_,a]=Ve(128,128);a.fillStyle="#9C4B3B",a.fillRect(0,0,128,128),a.strokeStyle="rgba(242, 224, 198, 0.45)",a.lineWidth=2;for(let b=8;b<128;b+=16)for(let v=0;v<128;v+=16)a.beginPath(),a.moveTo(v,b),a.lineTo(v+8,b+6),a.lineTo(v+16,b),a.stroke();return $e(a,128,128,n,.08),Ke(_,2,2)})(),ve=(()=>{const[_,a]=Ve(128,160);a.fillStyle="#5C3D24",a.fillRect(0,0,128,160),a.fillStyle="#F2E8D2",a.fillRect(14,14,100,132),a.strokeStyle="#9B8768",a.lineWidth=2,a.strokeRect(20,20,88,120),a.strokeStyle="#4B633C",a.lineWidth=2.5,a.beginPath(),a.moveTo(64,132),a.quadraticCurveTo(56,86,66,38),a.stroke(),a.fillStyle="#658050";for(const[b,v,P]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])a.save(),a.translate(b,v),a.rotate(P),a.beginPath(),a.ellipse(0,0,12,5,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#C4503B";for(const[b,v]of[[66,38],[54,48],[76,50],[62,58]])a.beginPath(),a.arc(b,v,6,0,Math.PI*2),a.fill();return $e(a,128,160,n,.08),Ke(_,1,1,!0)})(),Le=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#6E695E",a.fillRect(0,0,256,256);for(let b=0;b<8;b++){const v=b*32,P=b%2*20;for(let H=-1;H<7;H++){const X=H*42+P,j=110+Math.floor(n()*44);a.fillStyle=`rgb(${j}, ${j-4}, ${j-10})`,a.beginPath(),a.roundRect(X+2,v+2,38,28,6),a.fill(),a.strokeStyle="rgba(42, 36, 28, 0.55)",a.lineWidth=2,a.stroke(),n()>.65&&(a.fillStyle="rgba(92, 118, 62, 0.45)",a.beginPath(),a.arc(X+12+n()*18,v+24,6+n()*6,0,Math.PI*2),a.fill())}}return $e(a,256,256,n,.1),Ke(_,2,1)})(),Se=(()=>{const[_,a]=Ve(64,64),b=a.createLinearGradient(0,0,0,64);b.addColorStop(0,"rgba(30, 18, 8, 0.42)"),b.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),b.addColorStop(1,"rgba(30, 18, 8, 0)"),a.fillStyle=b,a.fillRect(0,0,64,64);const v=new Ni(_);return v.colorSpace=Zt,v})(),Y=(()=>{const[_,a]=Ve(128,128),b=a.createRadialGradient(64,64,2,64,64,60);b.addColorStop(0,"rgba(255, 240, 195, 0.95)"),b.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),b.addColorStop(1,"rgba(255, 160, 60, 0)"),a.fillStyle=b,a.fillRect(0,0,128,128);const v=new Ni(_);return v.colorSpace=Zt,v})(),ut=(()=>{const[_,a]=Ve(512,512),b=a.createLinearGradient(0,0,512,512);b.addColorStop(0,"#BC8954"),b.addColorStop(.5,"#A97442"),b.addColorStop(1,"#986536"),a.fillStyle=b,a.fillRect(0,0,512,512);const v=4,P=512/v;for(let H=0;H<v;H++){const X=H*P;a.fillStyle=H%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",a.fillRect(0,X,512,P),a.strokeStyle="rgba(48, 28, 14, 0.48)",a.lineWidth=2.2,a.beginPath(),a.moveTo(0,X+1);for(let j=32;j<=512;j+=32)a.lineTo(j,X+1+(n()-.5)*2.2);a.stroke(),a.strokeStyle="rgba(248, 218, 168, 0.34)",a.lineWidth=1.4,a.beginPath(),a.moveTo(0,X+4),a.lineTo(512,X+4),a.stroke()}for(let H=0;H<68;H++){const X=n()*512,j=n()>.38;a.strokeStyle=j?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",a.lineWidth=j?1.2+n()*1.4:1+n()*1.2,a.beginPath(),a.moveTo(0,X),a.bezierCurveTo(170,X+(n()-.5)*18,340,X+(n()-.5)*18,512,X+(n()-.5)*8),a.stroke()}for(let H=0;H<5;H++){const X=54+n()*404,j=44+n()*424,de=14+n()*16,$=6+n()*6;for(let oe=3;oe>=1;oe--)a.strokeStyle=oe===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",a.lineWidth=1.5,a.beginPath(),a.ellipse(X,j,de*(oe/3),$*(oe/3),(n()-.5)*.2,0,Math.PI*2),a.stroke()}return a.strokeStyle="rgba(48, 28, 14, 0.36)",a.lineWidth=6,a.strokeRect(3,3,506,506),$e(a,512,512,n,.09),Ke(_,1,1)})(),Be=(()=>{const[_,a]=Ve(512,512),b=a.createLinearGradient(0,0,512,512);b.addColorStop(0,"#E8DAC1"),b.addColorStop(.55,"#DECBA9"),b.addColorStop(1,"#CEB58E"),a.fillStyle=b,a.fillRect(0,0,512,512);for(let v=0;v<60;v++){const P=n()*512;a.strokeStyle=n()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",a.lineWidth=1.5+n()*2.5,a.beginPath(),a.moveTo(0,P),a.quadraticCurveTo(256,P+(n()-.5)*10,512,P),a.stroke()}return a.strokeStyle="rgba(56, 36, 20, 0.38)",a.lineWidth=5,a.strokeRect(4,4,504,504),$e(a,512,512,n,.08),Ke(_,1,1)})(),Ht=(()=>{const[_,a]=Ve(256,128);a.fillStyle="#C9954E",a.fillRect(0,0,256,128),a.fillStyle="#D7A862",a.fillRect(14,14,228,100),a.strokeStyle="#3C2414",a.lineWidth=3.5,a.strokeRect(6,6,244,116),a.strokeStyle="rgba(60, 36, 20, 0.65)",a.lineWidth=2,a.strokeRect(16,16,224,96);for(const[b,v]of[[30,30],[226,30],[30,98],[226,98]])a.fillStyle="#7A4B2E",a.beginPath(),a.arc(b,v,4.5,0,Math.PI*2),a.fill(),a.fillStyle="#F2E5C9",a.beginPath(),a.arc(b,v,2,0,Math.PI*2),a.fill();return $e(a,256,128,n,.08),Ke(_,1,1,!0)})(),Ft=(()=>{const[_,a]=Ve(256,128);a.fillStyle="#788E6D",a.fillRect(0,0,256,128),a.fillStyle="#E8DAC0",a.fillRect(16,16,224,96),a.strokeStyle="#332012",a.lineWidth=3.8,a.strokeRect(5,5,246,118),a.strokeStyle="#4B321E",a.lineWidth=2.2,a.strokeRect(16,16,224,96);for(const b of[-1,1]){const v=128+b*66;a.strokeStyle="#536D48",a.lineWidth=2.4,a.beginPath(),a.moveTo(v-b*26,68),a.quadraticCurveTo(v,48,v+b*24,66),a.stroke(),a.fillStyle="#6B885A";for(const[P,H,X]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])a.save(),a.translate(v+P*b,64+H),a.rotate(X*b),a.beginPath(),a.ellipse(0,0,8,4,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#B84D38";for(let P=0;P<5;P++){const H=P/5*Math.PI*2;a.beginPath(),a.arc(v+Math.cos(H)*7,62+Math.sin(H)*7,4.5,0,Math.PI*2),a.fill()}a.fillStyle="#E6B655",a.beginPath(),a.arc(v,62,4.2,0,Math.PI*2),a.fill(),a.strokeStyle="#3B2414",a.lineWidth=1.2,a.stroke()}return $e(a,256,128,n,.08),Ke(_,1,1,!0)})(),ht=(()=>{const[_,a]=Ve(512,512),b=6,v=5,P=512/b,H=512/v,X=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let j=0;j<v;j++)for(let de=0;de<b;de++){const $=de*P,oe=j*H,Ae=X[(j*3+de*2+j%2)%X.length];a.fillStyle=Ae,a.fillRect($,oe,P+1,H+1);const ze=a.createRadialGradient($+P*.45,oe+H*.4,4,$+P*.5,oe+H*.5,P*.72);ze.addColorStop(0,"rgba(255, 248, 232, 0.18)"),ze.addColorStop(1,"rgba(48, 30, 16, 0.14)"),a.fillStyle=ze,a.fillRect($,oe,P,H);const be=(j+de*2)%4;if(be===0){a.strokeStyle="rgba(248, 238, 218, 0.28)",a.lineWidth=2;for(let Oe=$+10;Oe<$+P-6;Oe+=12)a.beginPath(),a.moveTo(Oe,oe+6),a.lineTo(Oe,oe+H-6),a.stroke()}else if(be===1){a.fillStyle="rgba(252, 244, 224, 0.34)";for(let Oe=oe+18;Oe<oe+H-10;Oe+=22)for(let Ge=$+16;Ge<$+P-10;Ge+=22)a.beginPath(),a.arc(Ge,Oe,2.6,0,Math.PI*2),a.fill()}else be===2&&(a.strokeStyle="rgba(54, 34, 18, 0.28)",a.lineWidth=1.6,a.beginPath(),a.moveTo($+P/2,oe+18),a.lineTo($+P-18,oe+H/2),a.lineTo($+P/2,oe+H-18),a.lineTo($+18,oe+H/2),a.closePath(),a.stroke());a.strokeStyle="rgba(52, 32, 18, 0.56)",a.lineWidth=2,a.strokeRect($,oe,P,H),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(246, 236, 212, 0.58)",a.lineWidth=1.6,a.strokeRect($+5,oe+5,P-10,H-10),a.restore()}return a.strokeStyle="#566948",a.lineWidth=14,a.strokeRect(7,7,498,498),a.strokeStyle="#332012",a.lineWidth=4,a.strokeRect(2,2,508,508),$e(a,512,512,n,.09),Ke(_,1,1,!0)})(),B=(()=>{const[_,a]=Ve(512,512),b=6,v=5,P=512/b,H=512/v,X=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let j=0;j<v;j++)for(let de=0;de<b;de++){const $=de*P,oe=j*H,Ae=(j*2+de+(j%2===0?0:2))%X.length;a.fillStyle=X[Ae],a.fillRect($,oe,P+1,H+1);const ze=a.createRadialGradient($+P*.44,oe+H*.38,4,$+P*.5,oe+H*.5,P*.7);if(ze.addColorStop(0,"rgba(255, 250, 236, 0.24)"),ze.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),ze.addColorStop(1,"rgba(54, 28, 16, 0.22)"),a.fillStyle=ze,a.fillRect($,oe,P,H),Ae===1||Ae===5){const be=$+P/2,Oe=oe+H/2;a.fillStyle="#B34E39";for(let Ge=0;Ge<6;Ge++){const yt=Ge/6*Math.PI*2;a.beginPath(),a.ellipse(be+Math.cos(yt)*11,Oe+Math.sin(yt)*11,6,3.6,yt,0,Math.PI*2),a.fill()}a.fillStyle="#E0A84B",a.beginPath(),a.arc(be,Oe,5.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(58, 30, 16, 0.55)",a.lineWidth=1.2,a.stroke()}else if(Ae===0||Ae===2){const be=$+P/2,Oe=oe+H/2;a.strokeStyle="rgba(248, 236, 212, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(be,Oe-16),a.lineTo(be+16,Oe),a.lineTo(be,Oe+16),a.lineTo(be-16,Oe),a.closePath(),a.stroke(),a.fillStyle="rgba(248, 236, 212, 0.65)",a.beginPath(),a.arc(be,Oe,3.2,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(54, 28, 16, 0.62)",a.lineWidth=2.2,a.strokeRect($,oe,P,H),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(250, 240, 218, 0.65)",a.lineWidth=1.6,a.strokeRect($+6,oe+6,P-12,H-12),a.restore()}return a.strokeStyle="#993E2D",a.lineWidth=16,a.strokeRect(8,8,496,496),a.strokeStyle="#331D11",a.lineWidth=4.5,a.strokeRect(2,2,508,508),$e(a,512,512,n,.09),Ke(_,1,1,!0)})(),Xt=(()=>{const[_,a]=Ve(256,256),b=a.createRadialGradient(128,122,16,128,128,148);b.addColorStop(0,"#F7EFE0"),b.addColorStop(.72,"#EAE0CB"),b.addColorStop(1,"#D2C2A6"),a.fillStyle=b,a.fillRect(0,0,256,256),a.strokeStyle="rgba(130, 108, 82, 0.12)",a.lineWidth=1;for(let v=0;v<256;v+=6)a.beginPath(),a.moveTo(0,v),a.lineTo(256,v),a.stroke(),a.beginPath(),a.moveTo(v,0),a.lineTo(v,256),a.stroke();return a.strokeStyle="rgba(155, 76, 56, 0.42)",a.lineWidth=2.5,a.setLineDash([6,4]),a.strokeRect(18,18,220,220),a.setLineDash([]),a.strokeStyle="rgba(72, 50, 32, 0.22)",a.lineWidth=3,a.beginPath(),a.moveTo(64,124),a.quadraticCurveTo(128,138,192,122),a.stroke(),$e(a,256,256,n,.08),Ke(_,1,1,!0)})(),ft=(()=>{const[_,a]=Ve(512,512),b=a.createLinearGradient(0,0,0,360);b.addColorStop(0,"#E3D4B4"),b.addColorStop(.5,"#EADEC2"),b.addColorStop(1,"#DCCAA6"),a.fillStyle=b,a.fillRect(0,0,512,512);for(let v=0;v<512;v+=32)a.fillStyle=v/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",a.fillRect(v,0,14,350);for(let v=0;v<4;v++)for(let P=0;P<6;P++){const H=P*86+(v%2===0?28:70),X=v*82+44;if(!(X>325)){a.strokeStyle="rgba(104, 120, 86, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(H,X+14),a.quadraticCurveTo(H-4,X,H+2,X-14),a.stroke(),a.fillStyle="rgba(116, 134, 96, 0.48)";for(const[j,de,$]of[[-6,2,-.5],[6,-2,.5]])a.save(),a.translate(H+j,X+de),a.rotate($),a.beginPath(),a.ellipse(0,0,6,3,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="rgba(184, 118, 62, 0.55)",a.beginPath(),a.arc(H+2,X-15,3.6,0,Math.PI*2),a.fill()}}return Xr(a,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),a.fillStyle="#7A5837",a.fillRect(0,0,512,12),a.fillStyle="rgba(42, 24, 12, 0.48)",a.fillRect(0,12,512,3),$e(a,512,512,n,.11),Ke(_,1.4,1)})(),pt=(()=>{const[_,a]=Ve(512,256);a.clearRect(0,0,512,256);const b=44,v=26,P=424,H=204;a.strokeStyle="#DFD1B4",a.lineWidth=3;for(let de=v+12;de<=v+H-12;de+=11){const $=(n()-.5)*6;a.beginPath(),a.moveTo(b+2,de),a.lineTo(b-28+$,de+(n()-.5)*5),a.stroke(),a.beginPath(),a.moveTo(b+P-2,de),a.lineTo(b+P+28+$,de+(n()-.5)*5),a.stroke()}a.strokeStyle="rgba(54, 34, 18, 0.45)",a.lineWidth=1.2;for(let de=v+12;de<=v+H-12;de+=11)a.beginPath(),a.moveTo(b-2,de+1.5),a.lineTo(b-24,de+1.5),a.stroke(),a.beginPath(),a.moveTo(b+P+2,de+1.5),a.lineTo(b+P+24,de+1.5),a.stroke();a.save(),a.beginPath(),a.roundRect(b,v,P,H,28),a.clip();const X=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let j=b;for(const de of X){a.fillStyle=de.col,a.fillRect(j,v,de.w+1,H),a.strokeStyle="rgba(48, 30, 16, 0.22)",a.lineWidth=1.5;for(let $=v+6;$<v+H;$+=9)a.beginPath(),a.moveTo(j,$),a.lineTo(j+de.w,$+(n()-.5)*2.5),a.stroke();j+=de.w}return $e(a,512,256,n,.08),a.restore(),a.strokeStyle="#3B2414",a.lineWidth=4,a.beginPath(),a.roundRect(b,v,P,H,28),a.stroke(),Ke(_,1,1,!0)})(),De=(()=>{const[_,a]=Ve(512,512),b=a.createLinearGradient(0,0,0,340);b.addColorStop(0,"#DFCDA8"),b.addColorStop(.55,"#E7D8B7"),b.addColorStop(1,"#D5BF96"),a.fillStyle=b,a.fillRect(0,0,512,512);for(let v=0;v<28;v++){const P=n()*512,H=n()*320,X=26+n()*44;a.fillStyle=v%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",a.beginPath(),a.arc(P,H,X,0,Math.PI*2),a.fill()}for(const v of[6,254,502])a.fillStyle="rgba(138, 98, 58, 0.28)",a.fillRect(v,14,10,326),a.strokeStyle="rgba(54, 34, 18, 0.26)",a.lineWidth=1.4,a.beginPath(),a.moveTo(v,14),a.lineTo(v,340),a.moveTo(v+10,14),a.lineTo(v+10,340),a.stroke();return Xr(a,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),a.fillStyle="#734E2E",a.fillRect(0,0,512,14),a.fillStyle="rgba(42, 24, 12, 0.52)",a.fillRect(0,14,512,3),$e(a,512,512,n,.11),Ke(_,1.4,1)})(),St=(()=>{const[_,a]=Ve(512,512),b=a.createLinearGradient(0,0,0,345);b.addColorStop(0,"#DFE0CE"),b.addColorStop(.5,"#E7E4D1"),b.addColorStop(1,"#D7D2BA"),a.fillStyle=b,a.fillRect(0,0,512,512);for(let v=0;v<512;v+=28)a.fillStyle=v/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",a.fillRect(v,12,12,336);for(let v=0;v<4;v++)for(let P=0;P<7;P++){const H=P*74+(v%2===0?22:58),X=v*76+48;X>320||(a.fillStyle="rgba(116, 134, 98, 0.42)",a.beginPath(),a.moveTo(H,X-6),a.lineTo(H+5,X),a.lineTo(H,X+6),a.lineTo(H-5,X),a.closePath(),a.fill(),a.fillStyle="rgba(176, 102, 62, 0.36)",a.beginPath(),a.arc(H,X,1.8,0,Math.PI*2),a.fill())}return Xr(a,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),a.fillStyle="#755233",a.fillRect(0,0,512,13),a.fillStyle="rgba(42, 24, 12, 0.50)",a.fillRect(0,13,512,3),$e(a,512,512,n,.1),Ke(_,1.3,1)})(),Ue=(()=>{const[_,a]=Ve(512,256);a.clearRect(0,0,512,256);const b=38,v=22,P=436,H=212;a.strokeStyle="#D8C7A6",a.lineWidth=3;for(let de=v+12;de<=v+H-12;de+=12){const $=(n()-.5)*5;a.beginPath(),a.moveTo(b+2,de),a.lineTo(b-22+$,de+(n()-.5)*4),a.stroke(),a.beginPath(),a.moveTo(b+P-2,de),a.lineTo(b+P+22+$,de+(n()-.5)*4),a.stroke()}a.save(),a.beginPath(),a.roundRect(b,v,P,H,24),a.clip();const X=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let j=b;for(const de of X){a.fillStyle=de.col,a.fillRect(j,v,de.w+1,H),a.strokeStyle="rgba(46, 28, 14, 0.22)",a.lineWidth=1.5;for(let $=v+6;$<v+H;$+=9)a.beginPath(),a.moveTo(j,$),a.lineTo(j+de.w,$+(n()-.5)*2.5),a.stroke();j+=de.w}for(let de=0;de<40;de++)a.fillStyle="rgba(228, 196, 140, 0.34)",a.beginPath(),a.arc(b+60+n()*(P-120),v+30+n()*(H-60),1.5+n()*2.2,0,Math.PI*2),a.fill();return $e(a,512,256,n,.08),a.restore(),a.strokeStyle="#382212",a.lineWidth=4,a.beginPath(),a.roundRect(b,v,P,H,24),a.stroke(),Ke(_,1,1,!0)})(),I=(()=>{const[_,a]=Ve(256,256);a.fillStyle="#EFE3C6",a.fillRect(0,0,256,256),a.strokeStyle="rgba(90, 118, 132, 0.18)",a.lineWidth=1;for(let b=24;b<256;b+=24)a.beginPath(),a.moveTo(b,12),a.lineTo(b,244),a.stroke(),a.beginPath(),a.moveTo(12,b),a.lineTo(244,b),a.stroke();return a.strokeStyle="#4B321C",a.lineWidth=4,a.strokeRect(10,10,236,236),a.strokeStyle="#3B2718",a.lineWidth=3.5,a.beginPath(),a.moveTo(46,74),a.lineTo(46,200),a.moveTo(46,140),a.lineTo(108,140),a.lineTo(108,200),a.moveTo(46,92),a.lineTo(96,92),a.moveTo(46,114),a.lineTo(96,114),a.stroke(),a.beginPath(),a.moveTo(146,126),a.lineTo(182,86),a.lineTo(218,126),a.strokeRect(156,126,52,66),a.stroke(),a.beginPath(),a.arc(182,152,10,0,Math.PI*2),a.stroke(),a.lineWidth=2,a.beginPath(),a.moveTo(36,42),a.lineTo(132,42),a.moveTo(36,54),a.lineTo(102,54),a.stroke(),a.fillStyle="#B54032",a.beginPath(),a.arc(128,24,9,0,Math.PI*2),a.fill(),a.strokeStyle="#3B1E14",a.lineWidth=2,a.stroke(),$e(a,256,256,n,.09),Ke(_,1,1)})();return{faluRed:e,wornPlaster:t,cleanPlaster:i,dustyFloor:r,allmogeCupboard:s,bookshelfTex:o,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:S,winterTerrain:g,stoneFoundation:p,ragRug:L,woodFurniture:D,darkWood:T,quilt:G,curtainCheck:U,birchBark:z,birchFoliage:C,snowFoliage:y,spruceFoliage:M,snowSpruce:N,castIron:q,roofShingle:K,snowRoof:J,cardboard:ie,cottageArt:re,contactShadow:ce,allmogePanel:ne,workbenchTop:le,castIronRelief:he,radioFront:Te,hallChestBlue:rt,braidedRug:_t,knittedThrow:se,botanicalPrint:ve,mossyStone:Le,aoStrip:Se,glowHalo:Y,storybookPine:ut,storybookBirch:Be,storybookFolkDrawerT1:Ht,storybookFolkDrawerT2:Ft,quiltT1Patchwork:ht,quiltT2Folk:B,pillowLinen:Xt,bedroomWallT1:ft,ragRugT1:pt,workshopWallT1:De,hallWallT1:St,workshopMatT1:Ue,blueprintPinTex:I}}class Bc{constructor(e,t,i,r,s,o=.52){Fe(this,"group",new Ct);Fe(this,"mesh");Fe(this,"material");Fe(this,"shadowMesh");Fe(this,"shadowMat");Fe(this,"textures",new Map);Fe(this,"currentKey","");Fe(this,"frame",0);Fe(this,"accum",0);Fe(this,"flipX",!1);Fe(this,"playbackRate",1);Fe(this,"craftOnTop",!1);Fe(this,"seatSandwich",!1);Fe(this,"currentTint",new He(16777215));for(const[u,h]of Object.entries(t)){const f=e.load(h.url);f.colorSpace=Zt,f.wrapS=jn,f.wrapT=jn,f.minFilter=Mn,f.magFilter=Mn,f.generateMipmaps=!1;const m=.5/(h.frames*256);f.repeat.set(1/h.frames-m*2,1),f.offset.set(m,0),this.textures.set(u,{tex:f,def:h})}const l=new On(r,r);l.translate(0,r*.43,0);const c=this.textures.get(i);this.currentKey=i,this.material=new zt({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:bn}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDepthWorldPos;
varying float vDepthFootZ;
varying mat4 vDepthView;
varying mat4 vDepthProj;`).replace("#include <project_vertex>",`#include <project_vertex>
          vDepthWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vDepthFootZ = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
          vDepthView = viewMatrix;
          vDepthProj = projectionMatrix;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDepthWorldPos;
varying float vDepthFootZ;
varying mat4 vDepthView;
varying mat4 vDepthProj;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          {
            float denom = vDepthWorldPos.z - cameraPosition.z;
            if (abs(denom) > 0.0001) {
              float t = (vDepthFootZ - cameraPosition.z) / denom;
              vec3 q = cameraPosition + t * (vDepthWorldPos - cameraPosition);
              vec4 clip = vDepthProj * vDepthView * vec4(q, 1.0);
              gl_FragDepth = (clip.z / clip.w) * 0.5 + 0.5;
            }
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new mt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new On(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new zt({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new mt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,i){const r=Math.min(1,i*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,i=.5/(t*256);e.tex.repeat.set(1/t-i*2,1),e.tex.offset.set(this.frame/t+i,0)}update(e,t){const i=this.textures.get(this.currentKey);if(i){this.accum+=e*this.playbackRate;const r=1/i.def.fps;this.accum>=r&&(this.accum%=r,!(i.def.loop!==!1)&&this.frame>=i.def.frames-1?this.frame=i.def.frames-1:(this.frame=(this.frame+1)%i.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function cu(n,e){n.setCraftOnTop(e)}const Cx={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Px={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Lx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},ki=256;class ph{constructor(e,t){Fe(this,"group",new Ct);Fe(this,"mesh");Fe(this,"material");Fe(this,"canvas");Fe(this,"ctx");Fe(this,"texture");Fe(this,"portrait",null);Fe(this,"facingLeft",!1);Fe(this,"drawnFacingLeft",null);Fe(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=ki,this.canvas.height=ki,this.ctx=this.canvas.getContext("2d"),this.texture=new Ni(this.canvas),this.texture.colorSpace=Zt,this.texture.minFilter=Mn,this.texture.magFilter=Mn,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,i=>{const r=i.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new zt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:bn}),this.mesh=new mt(new On(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,i){this.group.position.set(e,i+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,i=ki/2,r=92;t.clearRect(0,0,ki,ki),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,i-r,0,i+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(i,i,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const o=r-20;if(t.save(),t.beginPath(),t.arc(i,i,o,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,ki,ki),this.portrait){const{x:d,y:u,w:h,h:f}=e.crop,m=o*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(ki,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,h,f,i-o,i-o+4,m,m)}t.restore(),t.beginPath(),t.arc(i,i,o+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=i+l*(r-12);t.beginPath(),t.moveTo(c+l*9,i),t.lineTo(c-l*6,i-11),t.lineTo(c-l*6,i+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const $n=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"outdoor_stove",label:"Ute-vedspis",icon:"🔥",maxTier:2,tierLabels:["Bas","T1 Eldstad","T2 Vedspis"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Utedass",icon:"🚽",maxTier:2,tierLabels:["Bas","T1 Hink","T2 Utedass"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],Dx=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","outdoor_stove","root_cellar","latrine","generator","fence_gate"],Oc=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","outdoor_stove","root_cellar","latrine","generator","lookout","fence_gate"];function mh(n){const e=n.availableBuildings??Dx,t=new Set(e);return $n.filter(i=>t.has(i.key))}const uc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function Ix(n){return uc.find(e=>e.role===n)??uc[0]}function mi(n=2){const e={};for(const t of $n)e[t.key]=n>t.maxTier?t.maxTier:n;return e}const qr={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:10.6,z:4.8,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:5.4,z:6.4,rotY:0},rootCellar:{x:5.8,z:9.2,rotY:-.45,earthBanked:!0},outdoorStove:{x:-.4,z:6.2,rotY:0},well:{x:-2.9,z:5.6},generator:{x:-5.4,z:6.6},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:9.8,xMin:-11.5,xMax:12,gateX:-.6,gateWidth:3.4,leftReturnZ:2.5},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},gh={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:14},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},outdoorStove:{x:4.2,z:1.8,rotY:-.25},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:11.6,xMin:-10,xMax:12.5,gateX:6,gateWidth:3.4},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},_h={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-12.2,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},outdoorStove:{x:5,z:4.8,rotY:-.2},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:9.8,xMin:-10.2,xMax:12.2,gateX:-1,gateWidth:3.4},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},xh={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.8,maxX:13.4,minZ:-9,maxZ:10.2},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],outdoorStove:{x:4.6,z:-4.6},well:{x:8.8,z:-4.6},gardenGreenhouse:{bounds:{minX:3.6,maxX:10.6,minZ:-2.8,maxZ:-.4}},chickenCoop:{x:7,z:1.2},rootCellar:{x:4.8,z:3.9},latrine:{x:9.2,z:3.9},generator:{x:4.8,z:6.4},lookout:{x:9.4,z:6.4,rotY:-.25},powerCables:[],frontFence:{z:8.4,xMin:-11.2,xMax:11.4,gateX:-2.2,gateWidth:3.2},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},vh={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.6,maxX:12.6,minZ:-9.2,maxZ:9.8},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:9.6,minZ:-2.9,maxZ:7.3},outdoorStove:{x:.9,z:-1.4},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.6,maxX:2.2,minZ:.4,maxZ:2.7}},chickenCoop:{x:7.4,z:1.6},well:{x:-1.4,z:5},rootCellar:{x:3,z:5},latrine:{x:6.9,z:5},lookout:{x:9.4,z:5,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:7.4,xMin:-3.6,xMax:10.6,gateX:3,gateWidth:3},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},yh={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.4,maxX:12.6,minZ:-9.8,maxZ:10.2},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:9},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-8.2,z:-6.8},outdoorStove:{x:-8.2,z:-3.6},gardenGreenhouse:{bounds:{minX:-5.6,maxX:-.6,minZ:-7.6,maxZ:-3.2}},chickenCoop:{x:2.6,z:-5.2},rootCellar:{x:7.8,z:-6.8},latrine:{x:6.6,z:-3.6},lookout:{x:9.6,z:-3.6,rotY:.25},generator:{x:-9.2,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:8.4,xMin:-10.8,xMax:4.6,gateX:-1.4,gateWidth:3.2,leftReturnZ:-1.2},trees:[{x:-11.4,z:-8.6,kind:"spruce",scale:1.15},{x:-3.2,z:-9,kind:"birch",scale:1.1},{x:4.8,z:-8.8,kind:"spruce",scale:1.12},{x:11.4,z:-7.2,kind:"birch",scale:1.08},{x:11.8,z:2.4,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},kx={farm_1_courtyard:qr,farm_2_hillside:gh,farm_3_stream:_h,house_1_villa:xh,house_2_bungalow:vh,house_3_veranda:yh};function Js(n){return kx[n]??qr}const Xi=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:qr.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar varm mat på ute-vedspisen på gårdsplanen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:gh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen vid björkarna",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:_h.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar råvatten och lagar mat på ute-vedspisen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:xh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar varm mat på ute-vedspisen utanför köksdörren",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:vh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen i L-fickan",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:yh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen i bakgården",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans stadshus med entréhall & skyddad uteplats i norr",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","Entréhall","Uteplats i norr","Regntunnor & odlingslådor"]},spawns:qr.spawns,stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans L-format hörnhus i staden med sidogård",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","L-formad planlösning","Sidogård","Vattentank"]},spawns:qr.spawns,stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans stadshus med 3+3 rum längs central hall & bakgård",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","Central hall (3+3 rum)","Bakgård","Vattendunkar"]},spawns:qr.spawns,stationLabels:{wellLabel:"Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}}],du=Object.fromEntries(Xi.map(n=>[n.id,n]));function Os(n){return n&&n in du?du[n]:Xi[0]}function Sh(n,e){const t=Xi.filter(r=>r.ready);if(t.length===0)return Xi[0];const i=Math.max(0,t.findIndex(r=>r.id===n));return t[(i+e+t.length)%t.length]}const Ux=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:Xi.filter(n=>n.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:Xi.filter(n=>n.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:Xi.filter(n=>n.type==="stadshus")}],bh=10,Fx=20,Mh=30,zx=31,Nx=40,wh=10,Bx=15,Eh=18;function Tt(n){return Math.round(n*1e3)/1e3}function eo(n){const e=[];let t=n;for(;t;)e.push(t),t=t.parent;for(let i=e.length-1;i>=0;i--)e[i].updateMatrix(),e[i].updateMatrixWorld(!0);return new us().setFromObject(n)}function Hc(n){return{minX:Tt(n.min.x),maxX:Tt(n.max.x),minY:Tt(n.min.y),maxY:Tt(n.max.y),minZ:Tt(n.min.z),maxZ:Tt(n.max.z)}}function ls(n,e,t=e){for(const i of n)i.traverse(r=>{if(r instanceof mt){const s=Array.isArray(r.material)?r.material[0]:r.material,o=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=o?t:e}else r instanceof ja&&(r.renderOrder=t)})}function $r(n){const e=eo(n.seatMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=Tt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,o=null;n.tableMesh?(o=eo(n.tableMesh),s={x:Tt((o.min.x+o.max.x)*.5),z:Tt((o.min.z+o.max.z)*.5)}):n.tableCenter?s={x:Tt(n.tableCenter.x),z:Tt(n.tableCenter.z)}:s={x:Tt(t.x+1),z:t.z};const l=n.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=n.tuckFraction??.22;let L=r*p;if(o){const D=c?o.max.x:o.min.x,T=Math.abs(D-t.x);L=Math.min(L,Math.max(0,T-.26))}u=Tt(d*L)}const h=n.defaultHipOffset??.44,f=n.zBias??(l==="north"?-.04:.08),m={x:Tt(t.x+u),y:Tt(i-h),z:Tt(t.z+f)},x=n.backMeshes??[],S=n.tableTopMeshes??[];ls(x,l==="north"?Nx:bh),ls(S,Mh,zx);const g=l==="north"?{x:t.x,z:Tt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:n.id,tier:n.tier??0,seatFacing:l,seatCenter:t,seatTopY:i,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:m,standPos:g,faceTarget:{x:s.x,z:s.z},bounds:Hc(e),backMeshes:x,tableTopMeshes:S}}function hr(n){const e=eo(n.worktopMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=Tt(e.max.y),r=n.standClearance??.62,s=n.lateralOffset??0;let o=t.x,l=t.z;switch(n.standSide){case"front":o=t.x+s,l=e.max.z+r;break;case"back":o=t.x+s,l=e.min.z-r;break;case"left":o=e.min.x-r,l=t.z+s;break;case"right":o=e.max.x+r,l=t.z+s;break}n.minStandZ!==void 0&&(l=Math.max(n.minStandZ,l)),n.maxStandZ!==void 0&&(l=Math.min(n.maxStandZ,l));const c={x:Tt(o),z:Tt(l)},d=t.x<c.x,u=n.activeRenderOrder??Bx,h=n.backMeshes??[],f=n.frontMeshes??[];return ls(h,wh),ls(f,Eh),{kind:"worktop",id:n.id,tier:n.tier??0,worktopCenter:t,worktopY:i,standSide:n.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Hc(e),backMeshes:h,frontMeshes:f}}class Ox{constructor(){Fe(this,"seats",new Map);Fe(this,"worktops",new Map);Fe(this,"seatCache",new Map);Fe(this,"worktopCache",new Map);Fe(this,"activeTierBySurface",new Map);Fe(this,"beds",new Map);Fe(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let i=this.seats.get(e.id);i||(i=new Map,this.seats.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=$r(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let i=this.worktops.get(e.id);i||(i=new Map,this.worktops.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=hr(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const i of e){this.activeTierBySurface.set(i,t);const r=this.resolveSeatOpts(i,t);r&&this.seatCache.set(`${i}:${r.tier??0}`,$r(r));const s=this.resolveWorktopOpts(i,t);s&&this.worktopCache.set(`${i}:${s.tier??0}`,hr(s))}}resolveSeatOpts(e,t){const i=this.seats.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return i.get(o)}resolveWorktopOpts(e,t){const i=this.worktops.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return i.get(o)}getSeat(e,t){const i=this.resolveSeatOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.seatCache.get(r);return s||(s=$r(i),this.seatCache.set(r,s)),s}getWorktop(e,t){const i=this.resolveWorktopOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.worktopCache.get(r);return s||(s=hr(i),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const i=this.resolveSeatOpts(t);i&&this.seatCache.set(`${t}:${i.tier??0}`,$r(i))}for(const t of this.worktops.keys()){const i=this.resolveWorktopOpts(t);i&&this.worktopCache.set(`${t}:${i.tier??0}`,hr(i))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let i=this.beds.get(e.id);i||(i=new Map,this.beds.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=fc(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const i=this.beds.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=i.get(r);if(!s){const c=[...i.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=r&&(d=u);s=i.get(d)}const o=`${e}:${s.tier??0}`;let l=this.bedCache.get(o);return l||(l=fc(s),this.bedCache.set(o,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const i=this.getSeat(t);i&&(e[t]={kind:"seat",id:i.id,tier:i.tier,seatTopY:i.seatTopY,anchorPos:{...i.anchorPos},standPos:{...i.standPos},facingFlipX:i.facingFlipX,tuckOffsetX:i.tuckOffsetX,bounds:{...i.bounds},layerOrders:{back:bh,character:Fx,front:Mh}})}for(const t of this.worktops.keys()){const i=this.getWorktop(t);i&&(e[t]={kind:"worktop",id:i.id,tier:i.tier,worktopY:i.worktopY,anchorPos:{x:i.standPos.x,y:i.worktopY,z:i.standPos.z},standPos:{...i.standPos},facingFlipX:i.facingFlipX,standSide:i.standSide,bounds:{...i.bounds},layerOrders:{back:wh,character:i.activeRenderOrder,front:Eh}})}for(const t of this.beds.keys()){const i=this.getBed(t);i&&(e[t]={kind:"bed",id:i.id,tier:i.tier,seatTopY:i.mattressTopY,anchorPos:{x:i.mattressCenter.x,y:i.mattressTopY,z:i.mattressCenter.z},standPos:{...i.standPos},facingFlipX:i.headSide==="right",bounds:{...i.bounds},layerOrders:{back:hc,character:Th,front:Ah}})}return e}}const hc=10,Th=20,Ah=30;function fc(n){const e=eo(n.mattressMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=e.max.x-e.min.x,r=n.headSide??"right",s=r==="right"?-1:1,o=n.standLateral??s*i*.35,l=n.standClearance??.42;return ls(n.backMeshes??[],hc),ls([n.mattressMesh],hc),{kind:"bed",id:n.id,tier:n.tier??0,mattressCenter:t,mattressTopY:Tt(e.max.y),headSide:r,standPos:{x:Tt(t.x+o),z:Tt(e.max.z+l)},faceTarget:{...t},bounds:Hc(e),backMeshes:[n.mattressMesh,...n.backMeshes??[]],frontMeshes:n.frontMeshes??[]}}const Da=new WeakMap,Es=new Map,$o=new Map;function Hx(n,e){for(const t of n)t.traverse(i=>{if(!(i instanceof mt)&&!(i instanceof ja))return;const r=(Array.isArray(i.material)?i.material:[i.material]).filter(o=>!!o&&o.side!==vn);if(r.length===0)return;const s=Da.has(i);if(e&&!s){Da.set(i,i.renderOrder),i.renderOrder=Ah;for(const o of r){const l=Es.get(o)??0;l===0&&$o.set(o,o.depthTest),Es.set(o,l+1),o.depthTest=!1}}else if(!e&&s){i.renderOrder=Da.get(i),Da.delete(i);for(const o of r){const l=(Es.get(o)??1)-1;l<=0?(Es.delete(o),o.depthTest=$o.get(o)??!0,$o.delete(o)):Es.set(o,l)}}})}function Gx(n,e,t,i){var l;if(e.setSeatSandwichMode(t,Th),Hx(n.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,o=(.3125-.5)*r+.43*r;e.group.position.set(Tt(n.mattressCenter.x+.06),Tt(n.mattressTopY-o-.08),Tt(n.mattressCenter.z+.34)),e.setFlipX(n.headSide==="right")}let ai=null,pc=new Map,mc=new Map,lr=[],Xa=[],Gc=[];const Ui=.22;function so(n,e){return n.x>=e.minX&&n.x<=e.maxX&&n.z>=e.minZ&&n.z<=e.maxZ}function gc(n,e){return{x:Math.max(e.minX,Math.min(e.maxX,n.x)),z:Math.max(e.minZ,Math.min(e.maxZ,n.z))}}function Rh(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Vx(n,e,t){let i=0,r=1;const s=e.x-n.x,o=e.z-n.z,l=[[-s,n.x-t.minX],[s,t.maxX-n.x],[-o,n.z-t.minZ],[o,t.maxZ-n.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>i&&(i=u)}else{if(u<i)return!1;u<r&&(r=u)}}return i<=r}function Ia(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5-.08,o=r.pos+r.width*.5+.08,l=[];for(const[c,d]of i)o<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),o<d-.12&&l.push([o,d]));i=l}return i}function Xx(n){if(ai=n,pc=new Map,mc=new Map,lr=[],Xa=[],Gc=[],!n)return;for(const t of n.rooms){pc.set(t.id,t);const i=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);mc.set(t.id,{minX:t.bounds.minX+i,maxX:t.bounds.maxX-i,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const o=t.doorways.filter(u=>u.wall==="N");for(const[u,h]of Ia(t.bounds.minX,t.bounds.maxX,o))lr.push({name:t.id+"-wall-N",rect:{minX:u,maxX:h,minZ:t.bounds.minZ-Ui,maxZ:t.bounds.minZ+Ui}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,h]of Ia(t.bounds.minX,t.bounds.maxX,l))lr.push({name:t.id+"-wall-S",rect:{minX:u,maxX:h,minZ:t.bounds.maxZ-Ui,maxZ:t.bounds.maxZ+Ui}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,h]of Ia(t.bounds.minZ,t.bounds.maxZ,c))lr.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-Ui,maxX:t.bounds.minX+Ui,minZ:u,maxZ:h}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,h]of Ia(t.bounds.minZ,t.bounds.maxZ,d))lr.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-Ui,maxX:t.bounds.maxX+Ui,minZ:u,maxZ:h}})}const e=new Set;for(const t of n.rooms)for(const i of t.doorways){let r,s,o;const c=i.isExterior?1.15:.55;if(i.wall==="N"?(r={x:i.pos,z:t.bounds.minZ},s={x:i.pos,z:t.bounds.minZ+.55},o={x:i.pos,z:t.bounds.minZ-c}):i.wall==="S"?(r={x:i.pos,z:t.bounds.maxZ},s={x:i.pos,z:t.bounds.maxZ-.55},o={x:i.pos,z:t.bounds.maxZ+c}):i.wall==="W"?(r={x:t.bounds.minX,z:i.pos},s={x:t.bounds.minX+.55,z:i.pos},o={x:t.bounds.minX-c,z:i.pos}):(r={x:t.bounds.maxX,z:i.pos},s={x:t.bounds.maxX-.55,z:i.pos},o={x:t.bounds.maxX+c,z:i.pos}),i.isExterior)Xa.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:o});else{const d=Vc(o);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Xa.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:o}))}}}}function Wx(n){Gc=n}function Vc(n){if(!ai)return null;for(const e of ai.rooms)if(so(n,e.bounds))return e.id;return null}function ao(n){const e=Vc(n);if(e){const t=pc.get(e);if(t)return t.zone}return"yard"}function uu(n){for(const e of lr)if(so(n,e.rect))return e.name;return null}function Hs(n,e=!1){let t=n.x,i=n.z;for(const r of lr){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&i>=s.minZ&&i<=s.maxZ){const o=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(i-s.minZ),d=Math.abs(s.maxZ-i),u=Math.min(o,l,c,d);u===d?i=s.maxZ+.05:u===c?i=s.minZ-.05:u===o?t=s.minX-.05:t=s.maxX+.05}}for(const r of Gc)if(t>=r.minX&&t<=r.maxX&&i>=r.minZ&&i<=r.maxZ){const s=Math.abs(t-r.minX),o=Math.abs(r.maxX-t),l=Math.abs(i-r.minZ),c=Math.abs(r.maxZ-i),d=Math.min(s,o,l,c);d===c?i=r.maxZ+.05:d===l?i=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:i}}function hu(n,e,t){for(const i of t)if(Vx(n,e,i))return!0;return!1}function Ko(n,e){if(!ai)return[e];const t=ai.houseFootprints;if(!hu(n,e,t))return[e];const i=[],r=.95;for(const f of t){const m=[{x:f.minX-r,z:f.minZ-r},{x:f.maxX+r,z:f.minZ-r},{x:f.minX-r,z:f.maxZ+r},{x:f.maxX+r,z:f.maxZ+r}];for(const x of m)t.some(S=>so(x,S))||i.push(gc(x,ai.yardBounds))}const s=[n,...i,e],o=s.length,l=new Array(o).fill(1/0),c=new Array(o).fill(-1),d=new Array(o).fill(!1);l[0]=0;for(let f=0;f<o;f++){let m=-1;for(let x=0;x<o;x++)!d[x]&&(m===-1||l[x]<l[m])&&(m=x);if(m===-1||l[m]===1/0)break;d[m]=!0;for(let x=0;x<o;x++){if(d[x]||m===x||hu(s[m],s[x],t))continue;const S=l[m]+Rh(s[m],s[x]);S<l[x]&&(l[x]=S,c[x]=m)}}if(c[o-1]===-1)return[e];const u=[];let h=o-1;for(;h!==0&&h!==-1;)u.push(s[h]),h=c[h];return u.reverse(),u}function fu(n){if(!ai)return{point:n,nodeId:"yard"};const e=Vc(n);if(e){const i=mc.get(e);return{point:Hs(gc(n,i)),nodeId:e}}let t=gc(n,ai.yardBounds);for(const i of ai.houseFootprints)if(so(t,i)){const r=Math.abs(t.x-i.minX),s=Math.abs(i.maxX-t.x),o=Math.abs(t.z-i.minZ),l=Math.abs(i.maxZ-t.z),c=Math.min(r,s,o,l);c===r?t.x=i.minX-.35:c===s?t.x=i.maxX+.35:c===o?t.z=i.minZ-.35:t.z=i.maxZ+.35}return{point:Hs(t),nodeId:"yard"}}function Zx(n,e,t=!1){if(!ai)return[e];const i=fu(n),r=fu(e);if(i.nodeId===r.nodeId)return i.nodeId==="yard"?Ko(i.point,r.point):[r.point];const s=[{node:i.nodeId,steps:[]}],o=new Set([i.nodeId]);let l=null;for(;s.length>0;){const f=s.shift();if(f.node===r.nodeId){l=f.steps;break}for(const m of Xa){let x=null,S=!0;m.roomA===f.node?(x=m.roomB,S=!0):m.roomB===f.node&&(x=m.roomA,S=!1),x&&!o.has(x)&&(o.add(x),s.push({node:x,steps:[...f.steps,{portal:m,forward:S}]}))}}if(!l)return[r.point];const c=[];let d=i.point,u=i.nodeId;for(const f of l){const m=f.forward?f.portal.pointA:f.portal.pointB,x=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...Ko(d,m)):c.push(m),c.push(f.portal.mid),c.push(x),d=x,u=f.forward?f.portal.roomB:f.portal.roomA}r.nodeId==="yard"?c.push(...Ko(d,r.point)):c.push(r.point);const h=[];for(const f of c){const m=h[h.length-1];(!m||Rh(m,f)>.08)&&h.push(f)}return h.length>0?h:[r.point]}const Bi=Zx,Ts=new O;function Fn(n,e,t,i,r,s){const o=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;Ts.copy(e),Ts[i]=0,Ts.normalize();const d=.5*o/(o+l),u=1-Ts.angleTo(n)/c;return Math.sign(Ts[t])===1?u*d:l/(o+l)+d+d*(1-u)}class Yx extends Ti{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new O,c=new O,d=new O(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new O,S=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*S,c.y-=Math.sign(c.y)*S,c.z-=Math.sign(c.z)*S,c.normalize(),u[g+0]=d.x*Math.sign(l.x)+c.x*s,u[g+1]=d.y*Math.sign(l.y)+c.y*s,u[g+2]=d.z*Math.sign(l.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[p+0]=Fn(x,c,"z","y",s,i),f[p+1]=1-Fn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-Fn(x,c,"z","y",s,i),f[p+1]=1-Fn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-Fn(x,c,"x","z",s,e),f[p+1]=Fn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[p+0]=1-Fn(x,c,"x","z",s,e),f[p+1]=1-Fn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[p+0]=1-Fn(x,c,"x","y",s,e),f[p+1]=1-Fn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=Fn(x,c,"x","y",s,e),f[p+1]=1-Fn(x,c,"y","x",s,t);break}}}new kc({color:3876632,transparent:!0,opacity:.22});function Rt(n,e=16777215,t=.88,i=.04){return new xr({map:n??void 0,color:e,roughness:t,metalness:i})}function Re(n,e,t,i,r=0,s=0,o=0,l,c=!0,d=!0){const u=Math.min(n,e,t),h=Math.min(l??u*.14,u*.35),f=h>.008?new Yx(n,e,t,2,h):new Ti(n,e,t),m=new mt(f,i);return m.position.set(r,s,o),m.castShadow=c,m.receiveShadow=d,m}function ln(n,e,t,i,r,s=0,o=0,l=0,c=!0){const d=new mt(new Ys(n,e,t,i),r);return d.position.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Nt(n,e,t=0,i=0,r=0,s=1,o=1,l=1,c=!0){const d=new mt(new js(n,12,10),e);return d.position.set(t,i,r),d.scale.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function qx(n,e=1.25,t=1.05,i=!0){const r=new Ct,s=Rt(n.cleanPlaster,16249574,.82),o=new xr({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),l=Rt(n.curtainCheck,16777215,.92),c=Rt(n.woodFurniture,13082220,.85);r.add(Re(e-.12,t-.12,.04,o,0,0,0,.01,!1,!1));const d=.08;if(r.add(Re(e,d,.12,s,0,t*.5,.02,.015,!1)),r.add(Re(e+.08,d*1.15,.18,c,0,-t*.5,.04,.015,!1)),r.add(Re(d,t,.12,s,-e*.5,0,.02,.015,!1)),r.add(Re(d,t,.12,s,e*.5,0,.02,.015,!1)),r.add(Re(.04,t-.08,.07,s,0,0,.025,.008,!1)),r.add(Re(e-.08,.04,.07,s,0,.05,.025,.008,!1)),i){const u=Rt(n.darkWood,6044708,.85);r.add(ln(.022,.022,e+.32,8,u,0,t*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const x of[-1,1]){const S=Re(e*.24,t*.92,.05,l,x*(e*.41),-.02,.09,.02,!1);r.add(S)}const h=Rt(null,12081722,.86),f=Rt(null,4749884,.9),m=Rt(null,14170930,.82);r.add(ln(.07,.055,.1,8,h,0,-t*.5+.08,.11,!1)),r.add(Nt(.085,f,0,-t*.5+.16,.11,1.3,.8,1,!1)),r.add(Nt(.042,m,-.04,-t*.5+.22,.12,1,1,1,!1)),r.add(Nt(.042,m,.045,-t*.5+.21,.1,1,1,1,!1))}return r}function $x(n,e,t=.72,i=.56){const r=new Ct,s=Rt(n.darkWood,7030312,.82),o=Rt(e==="cottage"?n.cottageArt:n.botanicalPrint,16777215,.9);return r.add(Re(t+.09,i+.09,.04,s,0,0,0,.012,!1)),r.add(Re(t,i,.02,o,0,0,.022,.005,!1,!1)),r}function pu(n,e,t,i,r=!1){const s=new Ct;s.position.set(e,0,t),s.rotation.y=i;const o=Rt(null,16183266,.9),l=Rt(null,r?10242860:3812388,.92),c=Rt(null,14985376,.85),d=Rt(null,15261384,.82),u=Rt(null,2826780,.95),h=new mt(new On(1.6,1),new zt({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.02,s.add(h);for(const[x,S]of[[-.44,-.21],[.42,-.21],[-.44,.21],[.42,.21]])s.add(ln(.065,.055,.56,8,o,x,.3,S)),s.add(ln(.058,.064,.08,8,u,x,.04,S,!1));s.add(Nt(.42,o,0,.8,0,1.65,.92,.88)),s.add(Nt(.34,l,-.18,.88,.03,1.15,.88,.92,!1)),s.add(Nt(.28,l,.34,.84,-.04,.95,.85,.92,!1)),s.add(Nt(.14,c,-.26,.49,0,1.1,.78,.95,!1));const f=ln(.19,.24,.42,10,o,.62,.9,0);f.rotation.z=-.58,s.add(f),s.add(Nt(.22,l,.84,1,0,1.25,.96,.92)),s.add(Nt(.15,c,1.06,.92,0,.85,.82,1.05,!1));for(const x of[-1,1]){const S=Nt(.075,l,.78,1.08,x*.23,.65,.45,1.35,!1);s.add(S);const g=ln(.014,.032,.16,6,d,.78,1.19,x*.13,!1);g.rotation.x=x*.32,s.add(g)}const m=ln(.025,.018,.48,6,o,-.72,.66,0,!1);return m.rotation.z=.28,s.add(m),s.add(Nt(.055,l,-.79,.44,0,.8,1.3,.8,!1)),s}function Kx(n,e,t,i){const r=new Ct;r.position.set(e,0,t),r.rotation.y=i;const s=Rt(null,8867116,.86),o=Rt(null,6895902,.88),l=Rt(null,2890256,.92),c=Rt(null,15919320,.88),d=Rt(null,2235158,.95),u=new mt(new On(1.75,1),new zt({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.02,r.add(u);for(const[x,S]of[[-.48,-.19],[.46,-.19],[-.48,.19],[.46,.19]])r.add(ln(.06,.048,.76,8,o,x,.4,S)),r.add(ln(.052,.06,.09,8,d,x,.045,S,!1));r.add(Nt(.38,s,0,.96,0,1.78,.88,.78)),r.add(Nt(.34,s,-.42,.98,0,1.05,.95,.82,!1));const h=ln(.15,.24,.72,10,s,.62,1.32,0);h.rotation.z=-.45,r.add(h);const f=Nt(.17,s,.94,1.54,0,1.65,.85,.78);f.rotation.z=-.35,r.add(f),r.add(Nt(.08,c,1.12,1.48,0,.8,.7,.75,!1));for(const x of[-1,1]){const S=new mt(new qs(.045,.14,6),s);S.position.set(.84,1.7,x*.09),r.add(S)}for(let x=0;x<4;x++)r.add(Nt(.085,l,.46+x*.1,1.24+x*.13,0,.9,1.25,.65,!1));const m=ln(.06,.03,.68,8,l,-.78,.78,0);return m.rotation.z=.24,r.add(m),r}function Wr(n,e,t,i){const r=new Ct;r.position.set(n,0,e),r.rotation.y=t;const s=Rt(null,i,.9),o=Rt(null,13185318,.85),l=Rt(null,15444278,.85);r.add(Nt(.16,s,0,.2,0,1.25,.92,.88)),r.add(Nt(.09,s,.16,.34,0,1,1.05,.92)),r.add(Nt(.042,o,.16,.44,0,1.2,.9,.55,!1));const c=new mt(new qs(.032,.09,6),l);return c.rotation.z=-Math.PI/2,c.position.set(.26,.33,0),r.add(c),r.add(Nt(.08,s,-.17,.27,0,.7,1.15,.6,!1)),r}function jx(n,e,t,i,r,s){const o=new Ct;o.position.set(e,t,i);const l=Rt(n.castIronRelief,3882304,.62,.38),c=Rt(null,13935690,.35,.65),d=Rt(null,12084794,.4,.55),u=Re(1.12,.88,.74,l,0,.44,0,.05);o.add(u),o.add(Re(1.18,.07,.78,l,0,.89,0,.025));const h=ln(.018,.018,1.06,8,c,0,.82,.42,!1);h.rotation.z=Math.PI/2,o.add(h),o.add(Re(.42,.36,.05,l,.22,.46,.37,.02,!1)),o.add(Re(.32,.22,.05,l,-.26,.54,.37,.015,!1)),o.add(ln(.095,.11,2.05,10,l,-.28,1.92,-.2));for(const[f,m,x]of[[-.24,.02,.17],[.24,-.04,.15]])o.add(ln(x,x,.025,12,Rt(null,r?s?16750648:15229984:2500651,.5),f,.935,m,!1));return r&&(o.add(Re(.24,.1,.04,new zt({color:s?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),o.add(Nt(.14,d,.24,1.04,-.04,1,.82,1)),o.add(ln(.17,.15,.2,12,Rt(n.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:o,bodyMesh:u}}function jo(n,e,t,i,r=1){const s=new Ct;s.position.set(e,t,i),s.scale.setScalar(r);const o=Rt(null,10251836,.5,.35),l=new xr({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});s.add(ln(.055,.075,.18,10,o,0,.09,0,!1)),s.add(ln(.085,.15,.18,12,l,0,.25,0,!1));const c=new mt(new On(.65,.65),new zt({map:n.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:Sl}));return c.position.set(0,.24,.04),s.add(c),s}function mu(n,e,t,i,r,s){const o=new Ct;o.position.set(e,0,t);const l=Rt(n.faluRed,10177336,.9),c=Rt(n.darkWood,6373929,.9),d=Rt(n.roofShingle,13149314,.88),u=Rt(null,14728290,.94);o.add(Re(i,s,.16,l,0,s*.5,-r*.5,.02)),o.add(Re(.16,s,r,l,-i*.5,s*.5,0,.02)),o.add(Re(.16,s,r,l,i*.5,s*.5,0,.02));for(const f of[-i*.48,i*.48])o.add(Re(.17,s*1.06,.17,c,f,s*.53,r*.46,.02));o.add(Re(i+.15,.14,.14,c,0,s+.02,r*.46,.02));const h=Re(i+.55,.15,r+.65,d,0,s+.16,.04,.03);return h.rotation.x=-.17,o.add(h),o.add(Nt(.55,u,-.3,.32,-r*.16,1.5,.72,.95)),o.add(Nt(.42,u,.55,.26,-r*.14,1.25,.65,.85)),o}const _c=new kc({color:3876632,transparent:!0,opacity:.24});function me(n,e=16777215,t=.9,i=.04){return new xr({map:n??void 0,color:e,roughness:t,metalness:i})}function ae(n,e,t,i,r=0,s=0,o=0,l=!0,c=!0,d=!0){const u=new Ti(n,e,t),h=new mt(u,i);return h.position.set(r,s,o),h.castShadow=c,h.receiveShadow=d,l&&h.add(new rh(new Dp(u),_c)),h}function tt(n,e,t,i,r,s=0,o=0,l=0,c=!0){const d=new mt(new Ys(n,e,t,i),r);return d.position.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Jo(n){const e=new Set;for(n.traverse(t=>{if(t instanceof mt||t instanceof rh){t.geometry&&t.geometry.dispose();const i=t.material;Array.isArray(i)?i.forEach(r=>{r!==_c&&e.add(r)}):i&&i!==_c&&e.add(i)}}),e.forEach(t=>t.dispose());n.children.length>0;)n.remove(n.children[0])}function gu(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5,o=r.pos+r.width*.5,l=[];for(const[c,d]of i)o<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),o<d-.06&&l.push([o,d]));i=l}return i}function Jx(n,e,t,i,r=1,s){const o=new Ct;if(o.position.set(e,0,t),o.scale.setScalar(r),i==="spruce"){o.add(tt(.14,.22,1.8,7,me(n.darkWood,6045224),0,.9,0));const l=me(n.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new mt(new qs(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,o.add(d),s.push({mesh:d,kind:"spruce"})}}else{o.add(tt(.11,.16,2.5,7,me(n.birchBark,15920610),0,1.25,0));const l=me(n.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new mt(new $s(h,1),l);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,o.add(f),s.push({mesh:f,kind:"birch"})}}return o}function Qo(n,e,t=1.6){const i=new Ct,r=1.05,s=1.8,o=(l,c,d,u,h=!1)=>{const f=Math.hypot(d-l,u-c),m=Math.max(2,Math.round(f/s));for(let g=0;g<=m;g++){const p=g/m,L=l+(d-l)*p,D=c+(u-c)*p;h&&Math.abs(p-.5)*f<t*.5||i.add(ae(.11,r,.11,e,L,r*.5,D,!1))}const x=Math.atan2(u-c,d-l),S=(g,p)=>{const L=l+(d-l)*((g+p)*.5),D=c+(u-c)*((g+p)*.5),T=f*(p-g);if(!(T<.2))for(const G of[.42,.82]){const U=ae(T,.08,.06,e,L,G,D,!1);U.rotation.y=-x,i.add(U)}};if(h&&f>t+.5){const g=t*.5/f;S(0,.5-g),S(.5+g,1)}else S(0,1)};return o(n.minX,n.minZ,n.maxX,n.minZ,!1),o(n.minX,n.maxZ,n.maxX,n.maxZ,!0),o(n.minX,n.minZ,n.minX,n.maxZ,!1),o(n.maxX,n.minZ,n.maxX,n.maxZ,!1),i}function Qx(n,e,t="farm_1_courtyard",i,r){const s=Js(t),o=Os(t),l=new Ct;l.name="BlueprintWorld_"+s.id,Xx(s);const c=[],d=[],u=[],h=new Map,f=new Map,m=new Ox,x=new Map,S=new Map,g=new Map,p={},L=new Set,D=[],T=[],G=[];let U=null,z=null,C=null,y=[],M=0;const N={...mi(2),...i??{}},q=new Map;for(const R of s.rooms)if(R.kind==="flex"){const w=r==null?void 0:r[R.id];q.set(R.id,{role:(w==null?void 0:w.role)??R.defaultRole,tier:(w==null?void 0:w.tier)??2})}const K=me(n.summerTerrain,s.groundStyle==="suburban_lawn"?14213828:16777215,.96),J=s.groundStyle==="suburban_lawn"?me(n.cleanPlaster,s.wallColor,.88):me(n.faluRed,s.wallColor,.9),ie=me(n.cleanPlaster,s.trimColor,.84);me(n.kitchenWallpaper,15391942,.9);const re=s.groundStyle==="suburban_lawn"?13939346:13215882,ce=me(n.roofShingle,re,.88),ne=me(n.stoneFoundation,11051156,.94),le=me(n.woodFurniture,13212776,.86),he=me(n.darkWood,10121288,.88),Te=me(n.castIron,3750976,.65,.35),rt=me(null,12098676,.96),_t=me(null,9334602,.96),se=me(null,6045222,.98),ve=me(null,6196282,.92),Le=new xr({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Se=new mt(new On(52,44),K);if(Se.rotation.x=-Math.PI/2,Se.position.y=0,Se.receiveShadow=!0,Se.name="ground-plane",l.add(Se),c.push(Se),s.outdoor.courtyardRect){const R=s.outdoor.courtyardRect,w=R.maxX-R.minX,k=R.maxZ-R.minZ,F=s.groundStyle==="hillside"?.14:.02,E=ae(w,.04,k,rt,(R.minX+R.maxX)*.5,F,(R.minZ+R.maxZ)*.5,!1,!1,!0);l.add(E),c.push(E)}if(s.outdoor.porch){const R=s.outdoor.porch,w=R.maxX-R.minX,k=R.maxZ-R.minZ,F=(R.minX+R.maxX)*.5,E=(R.minZ+R.maxZ)*.5,te=ae(w,s.floorY*.85,k,le,F,s.floorY*.425,E,!0);l.add(te),c.push(te);for(const fe of[R.minX+.14,R.maxX-.14])l.add(ae(.14,2.25,.14,ie,fe,s.floorY*.85+1.12,R.maxZ-.14,!1));l.add(ae(w+.25,.12,k+.2,ce,F,s.floorY*.85+2.26,E,!0)),l.add(ae(1.5,.1,.36,ne,F,.05,R.maxZ+.18,!1))}if(s.groundStyle==="suburban_lawn"){const R=s.outdoor.frontFence.z+1.8;l.add(ae(48,.03,2.6,me(null,7105124,.94),0,.015,R,!1,!1,!0))}for(const R of s.outdoor.dirtLanes??[]){const w=R.maxX-R.minX,k=R.maxZ-R.minZ,F=ae(w,.03,k,_t,(R.minX+R.maxX)*.5,.015,(R.minZ+R.maxZ)*.5,!1,!1,!0);l.add(F),c.push(F)}if(s.groundStyle==="hillside"){const R=ae(24,.18,15.5,me(n.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(R),c.push(R)}if(s.outdoor.stoneTerraces){const R=me(n.mossyStone,9407101,.95);for(const w of s.outdoor.stoneTerraces){const k=Math.hypot(w.x2-w.x1,w.z2-w.z1),F=Math.atan2(w.z2-w.z1,w.x2-w.x1),E=ae(k,w.height,.55,R,(w.x1+w.x2)*.5,w.height*.5,(w.z1+w.z2)*.5,!0);E.rotation.y=-F,l.add(E)}}if(s.outdoor.streamCreek){const R=s.outdoor.streamCreek,w=R.xMax-R.xMin,k=R.zMax-R.zMin,F=(R.xMin+R.xMax)*.5,E=(R.zMin+R.zMax)*.5;l.add(ae(w+1,.06,k,me(n.mossyStone,6056024,.95),F,.01,E,!1,!1,!0));const te=new xr({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});U=new mt(new On(w,k),te),U.rotation.x=-Math.PI/2,U.position.set(F,.06,E),l.add(U);for(let fe=0;fe<14;fe++){const pe=R.zMin+1.5+fe*2,xe=R.xMax-.15+(fe%3-1)*.22,ge=new mt(new $s(.28+fe%3*.08,0),me(n.mossyStone,8882562));ge.position.set(xe,.12,pe),ge.scale.set(1.2,.55,1),l.add(ge)}}for(const R of s.outdoor.trees)l.add(Jx(n,R.x,R.z,R.kind,R.scale??1,D));const Y=s.floorY,ut=s.wallHeight,Be=.22;for(const R of s.houseFootprints){const w=R.maxX-R.minX+.35,k=R.maxZ-R.minZ+.35;l.add(ae(w,Y,k,ne,(R.minX+R.maxX)*.5,Y*.5,(R.minZ+R.maxZ)*.5,!0))}const Ht=(R,w)=>{const k=R.bounds,F=(k.minX+k.maxX)*.5,E=(k.minZ+k.maxZ)*.5,te=w==="N"?{x:F,z:k.minZ-.35}:w==="S"?{x:F,z:k.maxZ+.35}:w==="W"?{x:k.minX-.35,z:E}:{x:k.maxX+.35,z:E};return s.rooms.some(fe=>fe.id!==R.id&&te.x>=fe.bounds.minX&&te.x<=fe.bounds.maxX&&te.z>=fe.bounds.minZ&&te.z<=fe.bounds.maxZ)},Ft={wood:me(n.pineFloor,15258804,.88),checkered:me(n.pineFloor,14206630,.85),tile:me(n.stoneFoundation,13225928,.82),barn_plank:me(n.dustyFloor,12097128,.94)},ht=R=>R.kind==="barn"||R.defaultRole==="workshop"?me(n.workshopWall,15919318,.9):R.defaultRole==="kitchen"?me(n.kitchenWallpaper,16775404,.88):R.defaultRole==="hallway"||R.defaultRole==="washroom"?me(n.entryWallpaper,16774888,.88):me(n.bedroomWallpaper,16775406,.88),B=new Set;for(const R of s.rooms){const w=R.bounds,k=w.maxX-w.minX,F=w.maxZ-w.minZ,E=(w.minX+w.maxX)*.5,te=(w.minZ+w.maxZ)*.5,fe=ae(k,.06,F,Ft[R.floorStyle],E,Y,te,!1,!1,!0);if(fe.name="floor-"+R.id,l.add(fe),c.push(fe),R.floorStyle==="checkered"){const ge=Re(Math.min(2.6,k*.58),.016,Math.min(1.6,F*.44),me(n.ragRug,16777215,.95),E,Y+.038,te+.28,.008,!1,!0);l.add(ge)}const pe=ht(R),xe=ge=>{const ye=Ht(R,ge);if(ye&&(ge==="S"||ge==="E"))return;const gt=ge==="N"?w.minZ:ge==="S"?w.maxZ:ge==="W"?w.minX:w.maxX,xt=ge+"_"+Math.round(gt*10)+"_"+R.id;if(B.has(xt))return;B.add(xt);const Me=R.doorways.filter(it=>it.wall===ge),Ie=!ye&&ge==="S",qe=Ie?.62:ye?2.05:ut;if(ge==="N"||ge==="S"){const it=ge==="N"?w.minZ:w.maxZ,nn=gu(w.minX,w.maxX,Me),cn=ye?[ie,ie,ie,ie,pe,pe]:ge==="N"?[J,J,ie,J,pe,J]:[J,J,ie,J,J,pe];for(const[ct,qt]of nn){const Kt=qt-ct;if(Kt<.08)continue;const Pt=(ct+qt)*.5;if(l.add(ae(Kt,qe,Be,cn,Pt,Y+qe*.5,it,!0)),Ie)l.add(Re(Kt,.08,Be+.06,ie,Pt,Y+qe+.03,it,.02,!1));else if(!ye&&ge==="N"&&Kt>=2){const Gt=qx(n,Math.min(1.25,Kt*.44),1.02,R.kind!=="barn");Gt.position.set(Pt,Y+qe*.58,it+Be*.42),l.add(Gt)}else if(ye&&ge==="N"&&Kt>=1.8&&R.kind!=="barn"){const Gt=$x(n,R.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Gt.position.set(Pt,Y+1.48,it+Be*.52),l.add(Gt)}}for(const ct of Me)ct.isExterior&&ge==="S"&&(l.add(Re(ct.width+.45,Y*.55,.55,he,ct.pos,Y*.28,it+.32,.03)),l.add(Re(ct.width+.55,Y*.28,.38,he,ct.pos,Y*.14,it+.72,.025)))}else{const it=ge==="W"?w.minX:w.maxX,nn=gu(w.minZ,w.maxZ,Me),cn=ye?[pe,pe,ie,ie,ie,ie]:ge==="W"?[pe,J,ie,J,J,J]:[J,pe,ie,J,J,J];for(const[ct,qt]of nn){const Kt=qt-ct;Kt<.08||l.add(ae(Be,qe,Kt,cn,it,Y+qe*.5,(ct+qt)*.5,!0))}}};xe("N"),xe("S"),xe("W"),xe("E")}for(const R of s.houseFootprints){const w=R.maxX-R.minX;for(const[F,E,te]of[[R.minX,R.minZ,ut],[R.maxX,R.minZ,ut],[R.minX,R.maxZ,.75],[R.maxX,R.maxZ,.75]])l.add(ae(.18,te,.18,ie,F,Y+te*.5,E,!1));if(!s.houseFootprints.some(F=>F!==R&&Math.abs(F.maxZ-R.minZ)<.25&&F.maxX>R.minX+.2&&F.minX<R.maxX-.2)){const F=ae(w+.7,.16,1.45,ce,(R.minX+R.maxX)*.5,Y+ut+.32,R.minZ-.15,!0);F.rotation.x=-.35,l.add(F),T.push(F)}}const Xt=new Map;for(const R of $n){const w=new Ct;w.name="bldg-"+R.key,l.add(w),Xt.set(R.key,w)}const ft=s.rooms.find(R=>R.id==="kitchen"),pt=s.rooms.find(R=>R.id==="washroom"),De=s.rooms.find(R=>R.id==="hallway"),St=s.rooms.find(R=>R.id==="barn_wing"),Ue=new Set(mh(s).map(R=>R.key));function I(R){const w=Xt.get(R);if(!w||(Jo(w),!Ue.has(R)))return;const k=N[R];if(R==="kitchen"){const F=ft.bounds,E=(F.minX+F.maxX)*.5,te=(F.minZ+F.maxZ)*.5,fe=N.generator>=1,pe=F.minX+1.05,xe=F.minZ+.58,ge=k>=1&&(k===1||fe),{group:ye,bodyMesh:gt}=jx(n,pe,Y,xe,ge,k===2);w.add(ye);const xt=F.minX+2.55,Me=F.minZ+.55,Ie=Re(1.48,.84,.68,me(n.storybookPine,13212776,.84),xt,Y+.42,Me,.04);w.add(Ie),w.add(Re(1.54,.07,.72,me(n.woodFurniture,14201214,.8),xt,Y+.85,Me,.02)),k>=1&&(w.add(Re(.52,.045,.36,me(null,14860170),xt-.18,Y+.9,Me+.04,.015,!1)),w.add(tt(.08,.1,.22,10,me(null,14214378,.4),xt+.42,Y+.98,Me-.08)),w.add(tt(.06,.06,.14,8,me(null,13125686,.5),xt+.22,Y+.95,Me-.14))),k>=2&&w.add(Re(1.44,.92,.38,me(n.allmogeCupboard,16777215,.82),xt,Y+1.92,F.minZ+.28,.04));const qe=E+.25,it=te+.55,nn=Re(1.58,.1,.94,me(n.storybookPine,13146724,.82),qe,Y+.72,it,.03);w.add(nn),w.add(Re(1.56,.018,.34,me(n.curtainCheck,16777215,.92),qe,Y+.775,it,.008,!1));for(const[Pt,Gt]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])w.add(tt(.045,.038,.72,8,he,qe+Pt,Y+.36,it+Gt,!1));C=new Ct,C.add(tt(.22,.18,.18,12,me(null,12081202,.65),qe,Y+.87,it)),C.add(tt(.14,.12,.05,12,me(null,16116952,.45),qe-.42,Y+.8,it+.1)),C.add(tt(.14,.12,.05,12,me(null,16116952,.45),qe+.42,Y+.8,it-.08)),C.visible=!1,w.add(C);const cn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const Pt of cn){const Gt=Re(.44,.07,.44,le,qe+Pt.ox,Y+.44,it,.025),ni=qe+Pt.ox+(Pt.side==="L"?-.18:.18),wr=Re(.06,.14,.44,he,ni,Y+.9,it,.02);w.add(Gt,wr);for(const $i of[-.15,-.05,.05,.15])w.add(tt(.016,.018,.44,6,he,ni,Y+.66,it+$i,!1));for(const[$i,po]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])w.add(tt(.024,.02,.44,6,he,qe+Pt.ox+$i,Y+.22,it+po,!1));w.updateMatrixWorld(!0),x.set(Pt.id,$r({id:Pt.id,tier:k,seatMesh:Gt,backMeshes:[wr],tableTopMeshes:[nn,C],tableMesh:nn,seatFacing:"side"}))}y=[];for(let Pt=0;Pt<2;Pt++){const Gt=new Ct,ni=Pt===0?-.35:.35,wr=ae(.42,.07,.42,le,qe+ni,Y+.44,it+.72,!0),$i=ae(.42,.5,.07,he,qe+ni,Y+.7,it+.9,!0);Gt.add(wr,$i),Gt.visible=Pt<M,w.add(Gt),y.push(Gt)}w.updateMatrixWorld(!0),S.set("stove",hr({id:"stove",tier:k,worktopMesh:gt,standSide:"front",standClearance:.58})),S.set("counter",hr({id:"counter",tier:k,worktopMesh:Ie,standSide:"front",standClearance:.58}));const ct=De.bounds,qt=(ct.minX+ct.maxX)*.5,Kt=(ct.minZ+ct.maxZ)*.5;w.add(Re(1.08,.56,.54,me(n.hallChestBlue,16777215,.84),ct.minX+.82,Y+.28,ct.minZ+.46,.04)),w.add(Re(.95,.08,.24,he,ct.minX+.82,Y+1.68,ct.minZ+.24,.02,!1)),w.add(tt(Math.min(.85,(ct.maxZ-ct.minZ)*.36),Math.min(.85,(ct.maxZ-ct.minZ)*.36),.016,18,me(n.braidedRug,16777215,.95),qt,Y+.038,Kt,!1))}if(R==="wash_sauna"){const F=pt.bounds,E=(F.minX+F.maxX)*.5,te=(F.minZ+F.maxZ)*.5;if(k===0)w.add(tt(.22,.18,.32,10,le,E,Y+.16,te));else if(k===1)w.add(ae(.85,.52,.52,le,E,Y+.26,F.minZ+.45,!0)),w.add(tt(.24,.2,.18,12,me(null,14213348),E,Y+.58,F.minZ+.45));else{const pe=Math.min(1.48,(F.maxX-F.minX)*.72),xe=me(null,15920868,.38,.08),ge=me(null,13935690,.35,.65);w.add(Re(pe,.54,.74,xe,E,Y+.31,F.minZ+.58,.16)),w.add(Re(pe-.18,.08,.54,me(null,7057612,.22),E,Y+.54,F.minZ+.58,.06,!1)),w.add(tt(.03,.035,.22,8,ge,E-pe*.42,Y+.66,F.minZ+.58,!1))}const fe=s.outdoor.sauna;if(fe){const pe=new Ct;if(pe.position.set(fe.x,0,fe.z),pe.rotation.y=fe.rotY??0,k===0)pe.add(ae(2,.06,1.8,_t,0,.03,0,!1));else if(k===1)pe.add(ae(1.6,.08,1.4,le,0,.04,0,!0)),pe.add(ae(1.2,.45,.42,le,0,.26,-.25,!0)),pe.add(tt(.24,.2,.35,10,me(null,4945046),-.35,.65,-.25));else{pe.add(ae(2.6,1.95,2.2,he,0,.98,0,!0));const xe=ae(3,.16,2.6,ce,0,2.15,0,!0);xe.rotation.x=.18,pe.add(xe),T.push(xe),pe.add(ae(.68,1.35,.08,le,0,.68,1.12,!0)),pe.add(ae(.45,1.2,.45,ne,.78,2.45,-.45,!0)),pe.add(ae(.48,.42,.06,new zt({color:16761963}),-.78,1.15,1.12,!1))}w.add(pe)}else if(k===2){const pe=me(null,13076812,.85);w.add(ae(Math.min(1.4,(F.maxX-F.minX)*.55),.42,.48,pe,E,Y+.21,F.maxZ-.45,!0)),w.add(tt(.24,.26,.58,10,ne,F.minX+.42,Y+.29,F.maxZ-.45)),w.add(tt(.18,.18,.08,10,new zt({color:16747576}),F.minX+.42,Y+.6,F.maxZ-.45))}}if(R==="barn_workshop"&&St){const F=St.bounds,E=(F.minX+F.maxX)*.5,te=(F.minZ+F.maxZ)*.5,fe=me(null,14201430,.95);if(w.add(ae(.95,.55,.62,fe,F.maxX-.72,Y+.28,F.minZ+.65,!0)),k>=1){const pe=ae(.75,.85,1.85,me(n.workbenchTop,16777215),F.maxX-.65,Y+.42,te+.2,!0);w.add(pe),w.add(ae(.12,.85,1.65,he,F.maxX-.22,Y+1.45,te+.2,!0)),w.updateMatrixWorld(!0),S.set("workbench",hr({id:"workbench",tier:k,worktopMesh:pe,standSide:"left",standClearance:.62}))}if(k>=2){w.add(ae(.55,.52,.42,Te,E-.55,Y+.26,F.minZ+.72,!0));const pe=F.minX+.72,xe=F.maxZ-.85;w.add(ae(1.18,.82,.72,me(null,15659765,.35),pe,Y+.41,xe,!0));const ge=N.generator>=1?3729663:5592405;w.add(ae(.12,.06,.04,new zt({color:ge}),pe+.35,Y+.72,xe+.38,!1))}}if(R==="crop_field"&&s.outdoor.cropField){const F=s.outdoor.cropField,E=F.bounds,te=E.maxX-E.minX,fe=E.maxZ-E.minZ,pe=(E.minX+E.maxX)*.5,xe=(E.minZ+E.maxZ)*.5;for(const[ge,ye]of[[E.minX,E.minZ],[E.maxX,E.minZ],[E.minX,E.maxZ],[E.maxX,E.maxZ]])w.add(ae(.1,.65,.1,he,ge,.32,ye,!1));if(k>=1){const ge=k===1?.55:1;w.add(ae(te*ge,.06,fe*ge,se,pe,.03,xe,!1,!1,!0));const ye=k===1?Math.max(3,Math.floor(F.rows*.5)):F.rows,gt=F.rowAxis==="x";for(let xt=0;xt<ye;xt++){const Me=(xt+.5)/ye-.5;if(gt){const Ie=xe+Me*fe*ge*.88;w.add(ae(te*ge*.9,.14,.36,se,pe,.09,Ie,!1)),w.add(ae(te*ge*.86,k===2?.24:.12,.22,ve,pe,.2,Ie,!1))}else{const Ie=pe+Me*te*ge*.88;w.add(ae(.36,.14,fe*ge*.9,se,Ie,.09,xe,!1)),w.add(ae(.22,k===2?.24:.12,fe*ge*.86,ve,Ie,.2,xe,!1))}}if(k===2&&F.irrigated){const xt=me(null,3900584,.3);w.add(ae(.24,.05,fe*.95,xt,E.minX+.15,.04,xe,!1)),w.add(ae(te*.92,.05,.22,xt,pe,.04,xe,!1))}}}if(R==="cow_pasture"&&s.outdoor.cowPasture){const E=s.outdoor.cowPasture.bounds,te=(E.minX+E.maxX)*.5,fe=(E.minZ+E.maxZ)*.5;if(k===0)for(const[pe,xe]of[[E.minX,E.minZ],[E.maxX,E.minZ],[E.minX,E.maxZ],[E.maxX,E.maxZ]])w.add(ae(.12,.75,.12,he,pe,.38,xe,!1));else w.add(Qo(E,he)),w.add(pu(n,te-1.1,fe+.6,.4)),k===2&&(w.add(mu(n,te+.6,E.minZ+1.55,3.6,2.2,1.9)),w.add(pu(n,te+1.4,fe+1.1,-.8)))}if(R==="horse_paddock"&&s.outdoor.horsePaddock){const E=s.outdoor.horsePaddock.bounds,te=(E.minX+E.maxX)*.5,fe=(E.minZ+E.maxZ)*.5;if(k===0)for(const[pe,xe]of[[E.minX,E.minZ],[E.maxX,E.minZ],[E.minX,E.maxZ],[E.maxX,E.maxZ]])w.add(ae(.12,.75,.12,he,pe,.38,xe,!1));else w.add(Qo(E,le)),w.add(mu(n,te-1.2,E.minZ+1.35,3,2,1.95)),w.add(Kx(n,te+.9,fe+.45,-.55)),w.add(ae(1.1,.42,.52,he,te+2.4,.21,fe-.5,!0)),w.add(ae(.95,.08,.38,me(null,4951208,.25),te+2.4,.4,fe-.5,!1))}if(R==="garden_greenhouse"&&s.outdoor.gardenGreenhouse){const E=s.outdoor.gardenGreenhouse.bounds,te=E.maxX-E.minX,fe=E.maxZ-E.minZ,pe=(E.minX+E.maxX)*.5,xe=(E.minZ+E.maxZ)*.5;if(k===0){w.add(ae(te*.92,.05,fe*.9,se,pe,.025,xe,!1));for(const[ge,ye]of[[E.minX+.1,E.minZ+.1],[E.maxX-.1,E.minZ+.1],[E.minX+.1,E.maxZ-.1],[E.maxX-.1,E.maxZ-.1]])w.add(ae(.09,.55,.09,le,ge,.28,ye,!1))}else if(k===1){const ge=te>=4.2?3:2,ye=(te-.5)/ge-.28;for(let gt=0;gt<ge;gt++){const xt=E.minX+.35+ye*.5+gt*(ye+.28);w.add(ae(ye,.34,fe*.82,le,xt,.17,xe,!0)),w.add(ae(ye-.14,.08,fe*.72,se,xt,.33,xe,!1)),w.add(ae(ye-.24,.2,fe*.62,ve,xt,.44,xe,!1))}}else{const ge=Math.min(te*.94,5.4),ye=Math.min(fe*.92,2.5),gt=new xr({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});w.add(ae(ge,.32,ye,he,pe,.16,xe,!0)),w.add(ae(ge*.84,.22,ye*.32,se,pe,.28,xe-ye*.22,!1)),w.add(ae(ge*.8,.26,ye*.26,ve,pe,.46,xe-ye*.22,!1)),w.add(ae(ge*.84,.22,ye*.32,se,pe,.28,xe+ye*.22,!1)),w.add(ae(ge*.8,.26,ye*.26,ve,pe,.46,xe+ye*.22,!1)),w.add(ae(ge-.12,1.35,ye-.12,gt,pe,.98,xe,!1));const xt=ae(ge+.14,.08,ye*.58,gt,pe,1.88,xe-ye*.24,!1);xt.rotation.x=-.34;const Me=ae(ge+.14,.08,ye*.58,gt,pe,1.88,xe+ye*.24,!1);Me.rotation.x=.34,w.add(xt,Me);for(const Ie of[pe-ge*.48,pe,pe+ge*.48])for(const qe of[xe-ye*.48,xe+ye*.48])w.add(ae(.09,1.65,.09,ie,Ie,.85,qe,!1));w.add(ae(ge+.1,.09,.09,ie,pe,2.08,xe,!1))}}if(R==="chicken_coop"&&s.outdoor.chickenCoop){const F=s.outdoor.chickenCoop,E=new Ct;if(E.position.set(F.x,0,F.z),E.rotation.y=F.rotY??0,k===0)E.add(ae(1.8,.05,1.6,_t,0,.025,0,!1));else if(k===1)E.add(ae(1.2,.95,1,le,0,.48,0,!0)),E.add(Wr(-.8,.65,.5,15259832)),E.add(Wr(.7,.55,-.7,12085298));else{E.add(ae(1.75,1.35,1.35,J,-.5,.68,-.35,!0));const te=ae(2,.14,1.65,ce,-.5,1.48,-.35,!0);te.rotation.x=.2,E.add(te),T.push(te),E.add(Qo({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},le,.8)),E.add(Wr(.6,.4,.3,15918280)),E.add(Wr(1.1,-.2,-1.2,12084272)),E.add(Wr(.2,.85,1.6,3877924)),E.add(Wr(-.6,.95,-.4,15258792))}w.add(E)}if(R==="well_water"){const F=s.outdoor.well;if(k===0)w.add(tt(.22,.18,.35,10,le,F.x,.18,F.z));else if(k===1){const E=me(null,3040394,.65);w.add(tt(.38,.36,.88,12,E,F.x-.42,.44,F.z)),w.add(tt(.38,.36,.88,12,E,F.x+.42,.44,F.z))}else w.add(tt(.82,.88,.72,14,me(n.mossyStone,9604741),F.x,.36,F.z)),w.add(tt(.62,.62,.08,14,me(null,3040384,.25),F.x,.68,F.z)),w.add(tt(.1,.13,.95,8,Te,F.x+.18,1.12,F.z)),w.add(ae(.55,.08,.08,Te,F.x+.42,1.38,F.z,!1)),w.add(tt(.2,.16,.32,10,le,F.x-.55,.16,F.z+.65));if(s.outdoor.streamCreek){const E=s.outdoor.streamCreek.deckPos,te=k>=2?2.6:1.8,fe=k>=2?2.2:1.6;w.add(ae(te,.14,fe,le,E.x-.8,.24,E.z,!0));for(const[pe,xe]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])w.add(tt(.08,.09,.6,6,he,E.x+pe,.15,E.z+xe));k>=2&&(w.add(ae(.14,1.65,.14,he,E.x-1.5,1.05,E.z-.75,!1)),w.add(ae(.14,1.65,.14,he,E.x-1.5,1.05,E.z+.75,!1)),w.add(ae(.16,.16,1.75,he,E.x-1.5,1.82,E.z,!1)),w.add(tt(.22,.18,.34,10,le,E.x-1.4,.48,E.z)))}}if(R==="outdoor_stove"){const F=s.outdoor.outdoorStove,E=new Ct;E.position.set(F.x,0,F.z),E.rotation.y=F.rotY??0,k===0?E.add(tt(.65,.72,.14,10,ne,0,.07,0)):k===1?(E.add(tt(.75,.82,.22,12,ne,0,.11,0)),E.add(tt(.45,.45,.08,10,new zt({color:16739876}),0,.22,0)),E.add(tt(.24,.2,.26,10,Te,0,.52,0))):(E.add(ae(1.55,.16,1.35,ne,0,.08,0,!0)),E.add(ae(1.05,.88,.88,Te,-.1,.6,0,!0)),E.add(tt(.11,.13,1.95,10,Te,-.2,1.95,-.15)),E.add(ae(.32,.24,.06,new zt({color:16742440}),-.1,.52,.46,!1)),E.add(tt(.22,.19,.24,10,me(null,9386534),.05,1.16,.05)),E.add(ae(.45,.45,.65,he,.65,.36,0,!0))),w.add(E)}if(R==="root_cellar"){const F=s.outdoor.rootCellar,E=new Ct;if(E.position.set(F.x,0,F.z),E.rotation.y=F.rotY??0,k===0)E.add(ae(1.6,.05,1.4,_t,0,.025,0,!1));else if(k===1){E.add(ae(.12,1.4,.12,le,-.8,.7,0,!1)),E.add(ae(.12,1.4,.12,le,.8,.7,0,!1)),E.add(ae(1.8,.1,.1,le,0,1.32,0,!1));for(const te of[-.45,0,.45])E.add(ae(.18,.36,.1,me(null,9190440),te,1.05,0,!1))}else{const te=new mt(new js(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),me(n.summerTerrain,7308360,.96));te.scale.set(1.25,.82,1.05),te.castShadow=!0,te.receiveShadow=!0,E.add(te),E.add(ae(1.15,1.15,.32,he,0,.58,1.25,!0)),E.add(ae(.82,.95,.12,le,0,.5,1.4,!0))}w.add(E)}if(R==="latrine"){const F=s.outdoor.latrine,E=new Ct;if(E.position.set(F.x,0,F.z),E.rotation.y=F.rotY??0,k===0)E.add(ae(1,.04,1,_t,0,.02,0,!1));else if(k===1)E.add(ae(.95,1.2,.08,le,0,.6,-.45,!0)),E.add(tt(.22,.19,.38,10,me(null,6844536),0,.19,0));else{E.add(ae(1.15,1.95,1.15,he,0,.98,0,!0));const te=ae(1.38,.12,1.42,ce,0,2.04,0,!0);te.rotation.x=.22,E.add(te),T.push(te),E.add(ae(.75,1.62,.06,le,0,.84,.58,!0)),E.add(ae(.18,.18,.04,new zt({color:3875350}),0,1.38,.62,!1))}w.add(E)}if(R==="generator"){const F=s.outdoor.generator;if(z=null,w.add(ae(1.45,.12,1.15,ne,F.x,.06,F.z,!0)),k>=1){const E=new Ct;E.position.set(F.x,.12,F.z),E.add(ae(.95,.62,.68,me(null,12072484,.6,.3),0,.34,0,!0)),E.add(ae(.32,.48,.56,Te,-.32,.3,0,!1)),E.add(tt(.06,.06,.55,8,Te,-.36,.72,-.22)),E.add(ae(.14,.1,.04,new zt({color:5046120}),.32,.48,.36,!1)),w.add(E),z=E}if(k>=2)for(const E of s.outdoor.powerCables){for(let te=0;te<E.points.length-1;te++){const fe=E.points[te],pe=E.points[te+1],xe=Math.hypot(pe.x-fe.x,pe.z-fe.z);if(xe<.05)continue;const ge=Math.atan2(pe.z-fe.z,pe.x-fe.x),ye=s.groundStyle==="hillside"?.22:.06,gt=ae(xe,.08,.08,Le,(fe.x+pe.x)*.5,ye,(fe.z+pe.z)*.5,!1,!1,!0);gt.rotation.y=-ge,w.add(gt),te>0&&w.add(tt(.08,.08,.09,8,Te,fe.x,ye+.005,fe.z,!1))}E.wallPassThrough&&w.add(tt(.11,.11,.22,8,Te,E.wallPassThrough.x,.16,E.wallPassThrough.z))}}if(R==="lookout"&&s.outdoor.lookout){const F=s.outdoor.lookout,E=new Ct;if(E.position.set(F.x,0,F.z),E.rotation.y=F.rotY??0,k===0)E.add(ae(1.3,.05,1.3,_t,0,.025,0,!1));else if(k===1){E.add(ae(1.45,.25,1.45,le,0,.13,0,!0));for(const[te,fe]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])E.add(ae(.1,1.1,.1,he,te,.65,fe,!1));E.add(ae(1.35,.08,.08,le,0,1.05,.64,!1)),E.add(ae(.08,.08,1.35,le,.64,1.05,0,!1))}else{for(const[fe,pe]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])E.add(ae(.13,3.05,.13,he,fe,1.52,pe,!0));E.add(ae(1.65,.16,1.65,le,0,1.55,0,!0)),E.add(ae(1.55,.58,.08,le,0,1.92,.72,!0)),E.add(ae(1.55,.58,.08,le,0,1.92,-.72,!0)),E.add(ae(.08,.58,1.55,le,.72,1.92,0,!0)),E.add(ae(.08,.58,1.55,le,-.72,1.92,0,!0));const te=ae(1.95,.12,1.95,ce,0,3.12,0,!0);te.rotation.x=.16,E.add(te),T.push(te),E.add(ae(.07,1.65,.07,he,-.22,.82,.84,!1)),E.add(ae(.07,1.65,.07,he,.22,.82,.84,!1));for(let fe=0;fe<5;fe++)E.add(ae(.46,.05,.05,le,0,.26+fe*.3,.84,!1))}w.add(E)}if(R==="fence_gate"){const F=s.outdoor.frontFence;if(k>=1){const E=k===1?le:he,te=F.gateX-F.gateWidth*.5,fe=F.gateX+F.gateWidth*.5,pe=(ge,ye)=>{const gt=ye-ge;if(gt<.4)return;const xt=Math.max(2,Math.round(gt/1.8));for(let Me=0;Me<=xt;Me++){const Ie=ge+gt*Me/xt;w.add(ae(.12,k===2?1.15:.92,.12,E,Ie,.55,F.z,!1))}for(const Me of[.38,.78])w.add(ae(gt,.09,.06,E,(ge+ye)*.5,Me,F.z,!1))},xe=(ge,ye,gt)=>{const xt=Math.abs(gt-ye);if(xt<.4)return;const Me=Math.min(ye,gt),Ie=Math.max(2,Math.round(xt/1.8));for(let qe=0;qe<=Ie;qe++){const it=Me+xt*qe/Ie;w.add(ae(.12,k===2?1.15:.92,.12,E,ge,.55,it,!1))}for(const qe of[.38,.78])w.add(ae(.06,.09,xt,E,ge,qe,(ye+gt)*.5,!1))};if(pe(F.xMin,te),pe(fe,F.xMax),F.leftReturnZ!==void 0&&xe(F.xMin,F.leftReturnZ,F.z),F.rightReturnZ!==void 0&&xe(F.xMax,F.rightReturnZ,F.z),w.add(ae(.22,1.48,.22,he,te,.74,F.z,!0)),w.add(ae(.22,1.48,.22,he,fe,.74,F.z,!0)),k===2){const ge=F.gateWidth*.46,ye=ae(ge,.95,.08,le,te+ge*.42,.58,F.z-.35,!0);ye.rotation.y=.55;const gt=ae(ge,.95,.08,le,fe-ge*.42,.58,F.z-.35,!0);gt.rotation.y=-.55,w.add(ye,gt)}}}}const _=new Map;for(const R of s.rooms)if(R.kind==="flex"){const w=new Ct;w.name="flex-"+R.id,l.add(w),_.set(R.id,w)}function a(){const R=[];for(const w of f.values())R.push(...w);Wx(R)}function b(R){const w=s.rooms.find(Me=>Me.id===R),k=_.get(R),F=q.get(R);if(!w||!k||!F)return;Jo(k);const E=w.bounds,te=(E.minX+E.maxX)*.5,fe=(E.minZ+E.maxZ)*.5,pe=E.maxX-E.minX,xe=E.maxZ-E.minZ,{role:ge,tier:ye}=F,gt=[],xt=[];if(ge==="empty")k.add(Re(.55,.44,.52,me(n.cardboard,13149298),E.minX+.55,Y+.22,E.minZ+.55,.03)),k.add(Re(.42,.32,.42,me(n.cardboard,12096096),E.minX+.58,Y+.6,E.minZ+.52,.03));else if(ge==="quarters"){const Me=te+Math.min(.42,pe*.11),Ie=E.minZ+Math.min(1.02,xe*.36),qe=Math.min(1.58,pe*.46),it=Math.min(1.26,xe*.42),nn=ye===2?n.quiltT2Folk:ye===1?n.quiltT1Patchwork:n.quilt,cn=Re(qe,ye===0?.22:.4,it,me(n.storybookPine,12158804,.84),Me,Y+(ye===0?.11:.2),Ie,.04),ct=Re(qe-.1,.2,it-.1,me(nn,16777215,.92),Me,Y+(ye===0?.25:.46),Ie,.08),qt=Nt(.22,me(n.pillowLinen,16446955,.9),Me,Y+(ye===0?.37:.58),Ie-it*.3,qe*.28/.22,.45,.72);if(k.add(cn,ct,qt),ye>=1){k.add(Re(qe+.06,.78,.09,he,Me,Y+.56,Ie-it*.5,.03));for(const Gt of[Me-qe*.5,Me+qe*.5])k.add(Nt(.065,he,Gt,Y+.98,Ie-it*.5));const Pt=Math.max(E.minX+.42,Me-qe*.5-.36);k.add(Re(.48,.54,.44,me(n.storybookFolkDrawerT2,16777215,.85),Pt,Y+.27,Ie-.22,.03)),k.add(jo(n,Pt,Y+.54,Ie-.22,.95)),k.add(Re(Math.min(1.9,pe*.56),.016,Math.min(1.25,xe*.36),me(n.ragRug,16777215,.95),te,Y+.036,fe+.36,.008,!1,!0))}ye>=2&&k.add(Re(.92,1.48,.36,me(n.bookshelfTex,16777215,.86),E.minX+.62,Y+.74,E.minZ+.3,.03)),k.updateMatrixWorld(!0);const Kt=fc({id:"bed",tier:ye,mattressMesh:ct,backMeshes:[cn],frontMeshes:[qt],headSide:"left"});g.set("bed",Kt),gt.push({id:"bed",baseId:s.id,buildingId:R,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+w.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+w.label+"...",coldMessage:"Sängen är redo",standPos:{x:Me,z:Math.min(E.maxZ-.45,Ie+it*.5+.45)},faceTarget:{x:Me,z:Ie},iconPos:{x:Me,y:Y+1.4,z:Ie},hitMeshes:[cn,ct],occupantId:null})}else if(ge==="infirmary"){const Me=te-.3,Ie=E.minZ+Math.min(.96,xe*.35),qe=Re(1.38,.34,.82,le,Me,Y+.17,Ie,.03),it=Re(1.3,.18,.74,me(null,15922418,.88),Me,Y+.41,Ie,.07),nn=Nt(.18,me(n.pillowLinen,16777215,.9),Me-.42,Y+.52,Ie,.9,.45,1.35),cn=Re(.28,.025,.08,new zt({color:13118246}),Me+.12,Y+.51,Ie,.008,!1),ct=Re(.08,.025,.28,new zt({color:13118246}),Me+.12,Y+.51,Ie,.008,!1);if(k.add(qe,it,nn,cn,ct),ye>=1){const qt=E.maxX-.65;k.add(Re(.86,1.25,.34,me(null,15265e3,.75),qt,Y+.63,E.minZ+.3,.03)),k.add(tt(.045,.045,.14,8,me(null,12085284,.35),qt-.16,Y+1.32,E.minZ+.3,!1)),k.add(tt(.045,.045,.16,8,me(null,3897938,.35),qt+.02,Y+1.33,E.minZ+.3,!1)),k.add(jo(n,qt+.22,Y+1.26,E.minZ+.3,.85)),k.add(Re(Math.min(1.6,pe*.5),.015,Math.min(1.1,xe*.34),me(n.ragRugT1,16777215,.95),te,Y+.036,fe+.38,.008,!1,!0))}ye>=2&&k.add(Re(.08,1.38,1.15,me(n.pillowLinen,16183524,.9),Math.min(E.maxX-.35,Me+.95),Y+.69,Ie+.15,.02)),gt.push({id:"bed",baseId:s.id,buildingId:R,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+w.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:Me,z:Math.min(E.maxZ-.45,Ie+.78)},faceTarget:{x:Me,z:Ie},iconPos:{x:Me,y:Y+1.4,z:Ie},hitMeshes:[it,qe],occupantId:null})}else if(ge==="radio"){const Me=te,Ie=E.minZ+.56,qe=Re(1.32,.08,.6,me(n.storybookPine,12751454,.84),Me,Y+.72,Ie,.025);for(const[Pt,Gt]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])k.add(tt(.032,.026,.72,8,he,Me+Pt,Y+.36,Ie+Gt,!1));const it=Re(.58,.36,.3,me(n.radioFront,16777215,.78),Me,Y+.94,Ie-.08,.04),nn=tt(.012,.018,.78,6,Te,Me+.23,Y+1.42,Ie-.12,!1),cn=Re(.24,.075,.02,new zt({color:ye>=1?16763490:6049602}),Me,Y+.94,Ie+.065,.008,!1,!1);k.add(Re(.32,.24,.22,Te,Me-.42,Y+.12,Ie,.02)),ye>=1&&(k.add(Re(.58,.36,.04,me(null,2374492,.25,.45),Me-.48,Y+1.38,E.minZ+.16,.01,!1)),k.add(tt(.85,.85,.016,18,me(n.braidedRug,16777215,.95),Me,Y+.036,Ie+.78,!1))),k.add(qe,it,nn,cn);const ct=new mt(new Ks(.12,.16,20),new zt({color:16767083,transparent:!0,opacity:ye>=1?.52:0,side:bn}));ct.position.set(Me+.23,Y+1.8,Ie-.12),k.add(ct),G.push(ct);const qt=Re(.42,.07,.42,le,Me,Y+.44,Ie+.62,.025);for(const[Pt,Gt]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])k.add(tt(.022,.018,.44,6,he,Me+Pt,Y+.22,Ie+.62+Gt,!1));k.add(qt);const Kt=[];if(ye>=2){const Pt=Re(.44,.14,.06,he,Me,Y+.88,Ie+.8,.02);k.add(Pt),Kt.push(Pt);for(const Gt of[-.14,-.05,.05,.14]){const ni=tt(.015,.017,.42,6,he,Me+Gt,Y+.66,Ie+.8,!1);k.add(ni),Kt.push(ni)}}k.updateMatrixWorld(!0),x.set("radio_seat",$r({id:"radio_seat",tier:ye,seatMesh:qt,backMeshes:Kt,tableTopMeshes:[qe],tableMesh:qe,seatFacing:"north"})),gt.push({id:"radio",baseId:s.id,buildingId:R,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+w.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:Me,z:Math.min(E.maxZ-.42,Ie+.88)},faceTarget:{x:Me,z:Ie},iconPos:{x:Me,y:Y+1.6,z:Ie},hitMeshes:[qe,it],occupantId:null})}else if(ge==="storage_freezer"){const Me=Re(1.32,1.56,.44,me(n.bookshelfTex,16777215,.86),E.minX+.86,Y+.78,E.minZ+.4,.03),Ie=Re(1.18,.82,.68,me(null,15922936,.32,.12),E.maxX-.84,Y+.41,E.minZ+.56,.06),qe=Re(.36,.04,.06,me(null,12107972,.3,.7),E.maxX-.84,Y+.78,E.minZ+.91,.01,!1),it=Re(.12,.05,.03,new zt({color:N.generator>=1?3729663:5592405}),E.maxX-.48,Y+.72,E.minZ+.91,.008,!1);k.add(Me,Ie,qe,it),ye>=1&&(k.add(Nt(.28,me(null,13215861,.94),te-.25,Y+.26,fe+.38,1,1.15,.9)),k.add(tt(.26,.22,.34,12,me(n.woodFurniture,11830354,.9),te+.32,Y+.17,fe+.42)))}else if(ge==="workshop"){const Me=Re(1.52,.84,.66,me(n.workbenchTop,16777215,.84),te,Y+.42,E.minZ+.54,.04),Ie=Re(.22,.18,.24,Te,te-.58,Y+.88,E.minZ+.84,.02),qe=Re(1.42,.74,.08,me(n.darkWood,7557170,.88),te,Y+1.42,E.minZ+.22,.02);k.add(Me,Ie,qe),k.add(Re(.45,.1,.03,me(null,10134184,.4,.6),te-.32,Y+1.48,E.minZ+.28,.008,!1)),k.add(Re(.08,.38,.03,me(null,12751448,.8),te+.24,Y+1.42,E.minZ+.28,.008,!1)),k.add(jo(n,te+.55,Y+.84,E.minZ+.42,.9)),ye>=1&&(k.add(Re(Math.min(1.65,pe*.52),.015,Math.min(1,xe*.32),me(n.workshopMatT1,16777215,.95),te,Y+.036,E.minZ+1.25,.008,!1,!0)),k.add(tt(.28,.26,.62,12,me(n.woodFurniture,9396794,.88),E.minX+.48,Y+.31,E.minZ+.62))),gt.push({id:"workbench",baseId:s.id,buildingId:R,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+w.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+w.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:te,z:Math.min(E.maxZ-.42,E.minZ+1.25)},faceTarget:{x:te,z:E.minZ+.52},iconPos:{x:te,y:Y+1.5,z:E.minZ+.52},hitMeshes:[Me],occupantId:null})}h.set(R,gt),f.set(R,xt),a()}for(const R of $n)I(R.key);for(const R of _.keys())b(R);const v=ft.bounds;if(u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:v.minX+1.05,z:v.minZ+1.35},faceTarget:{x:v.minX+1.05,z:v.minZ+.55},iconPos:{x:v.minX+1.05,y:Y+1.6,z:v.minZ+.55},hitMeshes:[Xt.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:v.minX+2.55,z:v.minZ+1.35},faceTarget:{x:v.minX+2.55,z:v.minZ+.55},iconPos:{x:v.minX+2.55,y:Y+1.6,z:v.minZ+.55},hitMeshes:[Xt.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(v.minX+v.maxX)*.5-.8,z:(v.minZ+v.maxZ)*.5+.55},faceTarget:{x:(v.minX+v.maxX)*.5+.25,z:(v.minZ+v.maxZ)*.5+.55},iconPos:{x:(v.minX+v.maxX)*.5+.25,y:Y+1.5,z:(v.minZ+v.maxZ)*.5+.55},hitMeshes:[Xt.get("kitchen")],occupantId:null}),St){const R=St.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:R.maxX-1.35,z:(R.minZ+R.maxZ)*.5+.2},faceTarget:{x:R.maxX-.55,z:(R.minZ+R.maxZ)*.5+.2},iconPos:{x:R.maxX-.65,y:Y+1.6,z:(R.minZ+R.maxZ)*.5+.2},hitMeshes:[Xt.get("barn_workshop")],occupantId:null})}const P=s.outdoor.outdoorStove;u.push({id:"utekok",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"cook",icon:"pot",label:o.stationLabels.utekokLabel,actionLabel:()=>o.stationLabels.utekokAction,activeToast:()=>o.stationLabels.utekokToast,coldMessage:o.stationLabels.utekokCold,standPos:{x:P.x,z:P.z+1.25},faceTarget:{x:P.x,z:P.z},iconPos:{x:P.x,y:1.7,z:P.z},hitMeshes:[Xt.get("outdoor_stove")],occupantId:null});const H=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:o.stationLabels.wellLabel,actionLabel:()=>o.stationLabels.wellAction,activeToast:()=>o.stationLabels.wellToast,coldMessage:o.stationLabels.wellCold,standPos:{x:H.x,z:H.z+1.35},faceTarget:{x:H.x,z:H.z},iconPos:{x:H.x,y:1.6,z:H.z},hitMeshes:[Xt.get("well_water")],occupantId:null});const X=new Ra(16761976,1.9,11);X.position.set((v.minX+v.maxX)*.5,Y+2.2,(v.minZ+v.maxZ)*.5),l.add(X),d.push({light:X,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const j=new Ra(16764808,1.6,12);j.position.set((De.bounds.minX+De.bounds.maxX)*.5,Y+2.2,(De.bounds.minZ+De.bounds.maxZ)*.5),l.add(j),d.push({light:j,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const de=s.rooms.find(R=>R.kind==="flex");if(de){const R=new Ra(16763522,1.5,11);R.position.set((de.bounds.minX+de.bounds.maxX)*.5,Y+2.1,(de.bounds.minZ+de.bounds.maxZ)*.5),l.add(R),d.push({light:R,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const $=new Ra(16753746,1.2,10);$.position.set(P.x,1.6,P.z),l.add($),d.push({light:$,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const oe=new Ct;oe.visible=!1,l.add(oe);const Ae=new Ct;oe.add(Ae);function ze(){const R=[...u];for(const w of h.values())R.push(...w);return R}const be=St??s.rooms.find(R=>R.defaultRole==="workshop")??De,Oe=s.rooms.find(R=>R.defaultRole==="quarters")??De,Ge=be.bounds,yt=Oe.bounds,V={kitchen:new O((v.minX+v.maxX)*.5,Y+.5,(v.minZ+v.maxZ)*.5),workshop:new O((Ge.minX+Ge.maxX)*.5,Y+.5,(Ge.minZ+Ge.maxZ)*.5),bedroom:new O((yt.minX+yt.maxX)*.5,Y+.5,(yt.minZ+yt.maxZ)*.5),yard:new O(H.x,.5,H.z)};return{baseId:o.id,root:l,dispose(){Jo(l)},walkableMeshes:c,get anchors(){return ze()},warmLights:d,tacticalGroup:oe,sightConePivot:Ae,setZoneTier(R,w){for(const k of $n)if(k.zone===R){const F=w>k.maxTier?k.maxTier:w;N[k.key]!==F&&(N[k.key]=F,I(k.key))}if(R==="bedroom")for(const[k,F]of q.entries())F.tier!==w&&(q.set(k,{...F,tier:w}),b(k))},setBuildingTier(R,w){const k=$n.find(te=>te.key===R),F=k?k.maxTier:2,E=Math.max(0,Math.min(F,w));if(N[R]=E,I(R),R==="generator"){I("kitchen"),I("barn_workshop");for(const[te,fe]of q.entries())fe.role==="storage_freezer"&&b(te)}},setAllBuildingTiers(R){for(const w of $n)N[w.key]=R>w.maxTier?w.maxTier:R,I(w.key);for(const[w,k]of q.entries())q.set(w,{...k,tier:R}),b(w)},setFlexRoom(R,w,k){q.has(R)&&(q.set(R,{role:w,tier:k}),b(R))},setSnow(R){K.map=R?n.winterTerrain:n.summerTerrain,K.needsUpdate=!0;for(const w of T){const k=w.material;k.map=R?n.snowRoof:n.roofShingle,k.color.setHex(R?15660024:s.roofColor),k.needsUpdate=!0}for(const w of D){const k=w.mesh.material;w.kind==="spruce"?(k.map=R?n.snowSpruce:n.spruceFoliage,k.color.setHex(R?13293266:4943433)):(k.map=R?n.snowFoliage:n.birchFoliage,k.color.setHex(R?14410988:8299094)),k.needsUpdate=!0}},setNight(R){},setActiveStations(R){L.clear();for(const w of R)L.add(w)},setMealServed(R){C&&(C.visible=R)},setCraftedChairs(R){M=Math.max(0,Math.min(2,R)),y.forEach((w,k)=>{w.visible=k<M})},getCraftedChairs(){return M},setCraftStored(R){},setCraftCategoryProps(R,w){},setWorkbenchCrafting(R){},setStationOccupied(R,w){p[R]=w},getStationStates(){return{...p}},setSeatedBodiesHidden(R){},getSeatedPositions(){return{}},updateStationStates(R,w,k){},updateProps(R,w){if(U){const k=U.material;k.emissiveIntensity=.25+Math.sin(R*2.2)*.08}z&&(z.position.y=.12+Math.sin(R*32)*.008);for(const k of G){k.quaternion.copy(w.quaternion);const F=1+Math.sin(R*3.2)*.22;k.scale.setScalar(F)}},getSeatSurface(R){return x.get(R)??null},getWorktopSurface(R){return S.get(R)??null},getBedSurface(R="bed"){return g.get(R)??null},applyBedRest(R,w,k="bed"){const F=g.get(k);return!F||!R.setSeatSandwichMode?!1:(Gx(F,R,w),!0)},getSurfacesSummary(){return m.getDebugSummary()},zoneCenters:V}}function Ch(n,e,t="farm_1_courtyard",i,r){return Qx(n,e,t,i,r)}const Ph=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function hn(n){return n==="table_seat"||n==="table_seat_left"||n==="table_seat_right"||n==="table_seat_front_left"||n==="table_seat_front_right"}const Kr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},e1=["wood","electronics","textile","items"];function Lh(n){return n==="wood"||n==="electronics"||n==="textile"||n==="items"}function ka(n,e,t){var d;const i=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",o=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(i!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[i])){const u=r.animOverrides[i];if(e.has(u))return u}if(i!==void 0){const u=`${s}_${o}_${n}_t${i}`;if(e.has(u))return u}const l=`${o}_${n}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(n==="tinker"&&c){if(i!==void 0){const f=`${s}_${o}_craft_${c}_t${i}`;if(e.has(f))return f}const u=`${o}_craft_${c}`;if(e.has(u))return u;const h=`craft_${c}`;if(e.has(h))return h}return n==="chop"&&e.has("chop")?"chop":n==="tinker"&&e.has("craft_wood")?"craft_wood":n==="cook"&&e.has("cook")?"cook":n==="tinker"&&e.has("craft")?"craft":n==="radio"&&e.has("radio")?"radio":n==="eat"&&e.has("eat")?"eat":n==="rest"&&e.has("sleep")?"sleep":"idle"}function _u(n){return n.faceTarget.x<n.standPos.x-.05}function t1(n){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,34,64,64,60);if(i.addColorStop(0,"rgba(255, 224, 158, 0.42)"),i.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",n==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(n==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(n==="pot"||n==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(n==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(n==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else n==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):n==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new Ni(e);return r.colorSpace=Zt,r.needsUpdate=!0,r}class n1{constructor(){Fe(this,"fxGroup",new Ct);Fe(this,"anchors",new Map);Fe(this,"iconSprites",new Map);Fe(this,"iconTextures",new Map);Fe(this,"particles",[]);Fe(this,"radioRings",[]);Fe(this,"sawdustGeo",new Ti(.055,.025,.035));Fe(this,"dropletGeo",new js(.042,6,5));Fe(this,"ringGeo",new Ks(.1,.145,22));Fe(this,"radioNoteTex",null);Fe(this,"radioNoteFlip",0);Fe(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Fe(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),i=t.createRadialGradient(48,48,6,48,48,44);i.addColorStop(0,"rgba(255, 236, 170, 0.92)"),i.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),i.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=i,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new Ni(e);return r.colorSpace=Zt,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=t1(e.icon),this.iconTextures.set(e.icon,t));const i=new oc({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new ja(i);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const i=this.anchors.get(e);return i?t[i.zone]>=i.minTier:!1}reserve(e,t){const i=this.anchors.get(e);return!i||i.occupantId&&i.occupantId!==t?!1:(this.releaseByOccupant(t),i.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,i){const r=[];for(const s of i){const o=this.anchors.get(s);o&&(t[o.zone]<o.minTier||o.occupantId&&o.occupantId!==e||r.push(o))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,i){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&i[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,e*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&i[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new zt({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new mt(this.sawdustGeo,u);h.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&i[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new zt({color:u[d][c%2],transparent:!0,opacity:.92}),f=new mt(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new O((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new O((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&i[o.zone]>=o.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new zt({color:16766586,transparent:!0,opacity:.88,side:bn,depthWrite:!1,depthTest:!1}),d=new mt(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new O(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new oc({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new ja(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&i[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new zt({color:10147051,transparent:!0,opacity:.88}),u=new mt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const fr=2,to={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},xu="solstorm_hd2d_state_v9_blueprint";function sn(n){return Math.max(0,Math.min(100,Math.round(n)))}function i1(n){return typeof n=="string"&&Xi.some(e=>e.id===n)}function Wa(n,e=2){const t=Js(n),i={};for(const r of t.rooms)r.kind==="flex"&&(i[r.id]={role:r.defaultRole,tier:e});return i}function Ua(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:mi(2),farm_2_hillside:mi(2),farm_3_stream:mi(2),house_1_villa:mi(2),house_2_bungalow:mi(2),house_3_veranda:mi(2)},flexRooms:{farm_1_courtyard:Wa("farm_1_courtyard",2),farm_2_hillside:Wa("farm_2_hillside",2),farm_3_stream:Wa("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Dh{constructor(){Fe(this,"state");Fe(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const i=window.localStorage.getItem(xu);if(!i)return Ua();const r=JSON.parse(i),s=Ua();return{currentBaseId:i1(r.currentBaseId)&&Os(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(fr,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return Ua()}}save(){try{window.localStorage.setItem(xu,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Ua(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Os(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=mi(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,i=this.state.currentBaseId){const r=$n.find(c=>c.key===e),s=r?r.maxTier:2,o=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(i);return l[e]=o,this.save(),o}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=mi(e);const i=this.getFlexRooms(t);for(const r of Object.keys(i))i[r]={...i[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=Wa(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const i=this.getFlexRooms(t);if(!i[e]){const s=Js(t).rooms.find(o=>o.id===e);i[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return i[e]}setFlexRoom(e,t,i=this.state.currentBaseId){const r=this.getFlexRoom(e,i),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(i)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const i=this.getBuildingTiers(this.state.currentBaseId);for(const r of $n)r.zone===e&&(i[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const i=to[e][t],r=this.state.resources;return r.virke>=i.virke&&r.ved>=i.ved&&r.vatten>=(i.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const i=to[e][t];return this.state.resources.virke-=i.virke,this.state.resources.ved-=i.ved,i.vatten&&(this.state.resources.vatten-=i.vatten),this.save(),!0}addXp(e,t,i){const r=this.state.characters[e].skills[t];r.xp+=i;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const i=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+i;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=sn(s.varme+8),s.humor=sn(s.humor+6),s.energi=sn(s.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:o}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const i=this.state.characters[e].needs,r=i.hunger,s=i.humor;return i.hunger=sn(i.hunger+34),i.humor=sn(i.humor+18),i.energi=sn(i.energi+10),i.varme=sn(i.varme+8),this.save(),{hungerGain:i.hunger-r,humorGain:i.humor-s}}completeWellDraw(e,t){const i=t===2?4:t===1?3:2;this.state.resources.vatten+=i,this.state.characters[e].needs.energi=sn(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:i,leveledUp:r}}completeWorkbenchCraft(e,t){const i=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(i?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=sn(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let o=null;const l=this.state.characters.player.equipment;return t>=1&&!i&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:o}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=sn(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const i=this.state.characters[e].needs;i.energi=sn(i.energi+(t===2?32:t===1?24:18)),i.varme=sn(i.varme+(t===2?14:8)),i.humor=sn(i.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,i=this.state.zoneTiers,r=Math.max(1,3-i.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=i.yard===2?4:i.yard===1?2:0,o=i.yard===2?2:1;t.ravaror+=s,t.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=sn(d.hunger-14),d.energi=sn(d.energi+10);const u=(i.kitchen+i.bedroom)*3-(e?12:4);d.varme=sn(d.varme+u),d.humor=sn(d.humor+(i.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(fr,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(fr,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=sn(this.state.characters[e].needs.energi-4);const i=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:fr,xp:26,leveledUp:i}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],i=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(i/t.length*100)}}}new Dh;const r1={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},s1={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Fa(n,e,t,i){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+n+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+i+'" style="width:'+t+'%"></div></div></div>'}function a1(n){const e=["matlagning","snickeri","overlevnad"].map(i=>{const r=n.skills[i],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),o=r1[i];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=n.equipment.map(i=>'<div class="gear-card"><span class="gear-ico">'+i.icon+'</span><div class="gear-meta"><strong>'+i.name+"</strong><span>"+i.slot+" · "+i.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+n.portraitUrl+')"></div><div class="char-intro"><h3>'+n.name+"</h3><p>"+n.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Fa("Hunger","🍲",n.needs.hunger,"fill-hunger")+Fa("Energi","⚡",n.needs.energi,"fill-energy")+Fa("Värme","🔥",n.needs.varme,"fill-warmth")+Fa("Humör","☀",n.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class o1{constructor(e,t){Fe(this,"activeTab","player");Fe(this,"isOpen",!1);Fe(this,"resBarEl");Fe(this,"dayBadgeEl");Fe(this,"modalEl");Fe(this,"bodyEl");Fe(this,"tabBtns");var i,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(i=document.getElementById("btn-sheet"))==null||i.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const i=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+i+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=a1(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),o=r.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(h=>{const f=e.zoneTiers[h],m=f===0?"Bas":"T"+f,x=to[h][1],S=to[h][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?x:S,L=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+L})();return'<div class="cost-row"><div><strong>'+s1[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class l1{constructor(e,t){Fe(this,"root");Fe(this,"selected","wood");Fe(this,"visible",!1);Fe(this,"chairBtn");const i=document.createElement("div");i.id="craft-picker",i.className="craft-picker hidden",i.setAttribute("role","toolbar"),i.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",i.appendChild(r);for(const o of e1){const l=Kr[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(o)}),i.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",o=>{o.stopPropagation(),t&&t()}),i.appendChild(s),this.chairBtn=s;for(const o of["pointerdown","pointerup","click"])i.addEventListener(o,l=>l.stopPropagation());document.getElementById("app").appendChild(i),this.root=i}setChairProgress(e,t,i=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",i&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const i=t.dataset.craft===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const Yi="../assets/animations/",Ei=document.getElementById("scene"),Ai=new Ax({canvas:Ei,antialias:!0,powerPreference:"high-performance"});Ai.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ai.setSize(window.innerWidth,window.innerHeight);Ai.outputColorSpace=Zt;Ai.toneMapping=Uu;Ai.toneMappingExposure=1.06;Ai.shadowMap.enabled=!0;Ai.shadowMap.type=Iu;const $t=new Tp,Ih=new He("#d8cdb8"),c1=new He("#cfdbe3"),d1=new He("#121b2a");$t.background=Ih.clone();$t.fog=new Dc("#d8cdb8",.014);const Sn=new Cn(34,window.innerWidth/window.innerHeight,.5,95),kh=new Bp(16774366,7037e3,.92);$t.add(kh);const Dn=new Gp(16770749,1.55);Dn.position.set(14,21,12);Dn.castShadow=!0;Dn.shadow.mapSize.set(1024,1024);Dn.shadow.camera.left=-18;Dn.shadow.camera.right=18;Dn.shadow.camera.top=16;Dn.shadow.camera.bottom=-16;Dn.shadow.camera.near=2;Dn.shadow.camera.far=52;Dn.shadow.bias=-8e-4;$t.add(Dn);const Qe=new Dh,pr=Qe.get();let Je=Os(pr.currentBaseId);Je.mirrorX;const Mr=new Np,Qs=Rx();let Ne=Ch(Qs,Mr,Je.id,Qe.getBuildingTiers(Je.id),Qe.getFlexRooms(Je.id));$t.add(Ne.root);const ot=new n1;for(const n of Ne.anchors)ot.register(n);$t.add(ot.fxGroup);const vu=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),yu=new Set(["idle","walk","eat","craft"]),Ce=new Bc(Mr,{idle:{url:Yi+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Yi+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Cx,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Qs.contactShadow,.54);Ce.group.position.set(Je.spawns.player.x,.28,Je.spawns.player.z);$t.add(Ce.group);const Xe=new Bc(Mr,{idle:{url:Yi+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Yi+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Qs.contactShadow,.54);Xe.group.position.set(Je.spawns.erik.x,0,Je.spawns.erik.z);$t.add(Xe.group);const ii=new Bc(Mr,{idle:{url:Yi+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Yi+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Qs.contactShadow,.28);ii.group.position.set(Je.spawns.cat.x,.28,Je.spawns.cat.z);$t.add(ii.group);const Oi=new ph(Mr,{...Px,portraitUrl:Yi+"life/player-idle-strip.webp"}),Hi=new ph(Mr,{...Lx,portraitUrl:Yi+"life/erik-idle-strip.webp"});$t.add(Oi.group);$t.add(Hi.group);function u1(){var r,s,o,l;const n=Yn;if(Oi.group.visible=n,Hi.group.visible=n,(r=Ce.setBodyVisible)==null||r.call(Ce,!n),(s=Xe.setBodyVisible)==null||s.call(Xe,!n),Ne.setSeatedBodiesHidden(n),!n)return;const e=Ne.getSeatedPositions(),t=e.player??{x:Ce.group.position.x,z:Ce.group.position.z},i=e.erik??{x:Xe.group.position.x,z:Xe.group.position.z};Oi.placeAt(t.x,t.z,.28),Hi.placeAt(i.x,i.z,.28),Oi.setFacingLeft(((o=Ce.getFlipX)==null?void 0:o.call(Ce))??!1),Hi.setFacingLeft(((l=Xe.getFlipX)==null?void 0:l.call(Xe))??!1),Oi.update(Sn),Hi.update(Sn)}const bi=new mt(new Ks(.18,.34,24),new zt({color:16770227,transparent:!0,opacity:0,side:bn,depthWrite:!1}));bi.rotation.x=-Math.PI/2;bi.visible=!1;$t.add(bi);let Cs=99;function h1(n,e,t){bi.position.set(n,e+.04,t),bi.scale.setScalar(.5),bi.visible=!0,Cs=0}const Za=[],f1=new $s(.12,0);function Uh(n){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const i=new mt(f1,new zt({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;i.position.copy(n).add(new O((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),$t.add(i),Za.push({mesh:i,vel:new O(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const oo=260,Ya=new Float32Array(oo*3),Fh=new Float32Array(oo);for(let n=0;n<oo;n++)Ya[n*3]=(Math.random()-.5)*32,Ya[n*3+1]=Math.random()*14,Ya[n*3+2]=(Math.random()-.5)*28,Fh[n]=1.1+Math.random()*1.3;const Xc=new mn;Xc.setAttribute("position",new Bn(Ya,3));const Wc=new Lp(Xc,new sh({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Wc.visible=!1;$t.add(Wc);let cr=!1,Rn=!1,Yn=!1,Ds=!1,fn=0,el=0;const dt={kitchen:pr.zoneTiers.kitchen,workshop:pr.zoneTiers.workshop,bedroom:pr.zoneTiers.bedroom,yard:pr.zoneTiers.yard},xc=["Base","T1","T2"],p1={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},tl=document.getElementById("toast"),zh=document.getElementById("hint"),Ps=document.getElementById("btn-action");let Su=0;function lt(n){tl.textContent=n,tl.classList.add("show"),zh.classList.add("faded"),window.clearTimeout(Su),Su=window.setTimeout(()=>tl.classList.remove("show"),2e3)}function Nh(){document.querySelectorAll(".upg-btn").forEach(n=>{const e=n.dataset.zone,t=dt[e];Ne.setZoneTier(e,t),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=xc[t])})}const lo=new o1(Qe,{onAdvanceDay:()=>{const{summary:n}=Qe.advanceDay(Rn);lt(n)},onResetState:()=>{Qe.reset();const n=Qe.get();for(const e of["kitchen","workshop","bedroom","yard"])dt[e]=n.zoneTiers[e];gi=!1,Kn=!1,Ne.setMealServed(!1),fs(),Nh(),lt("Testdata nollställd (Dag 1)")}}),es=new l1(n=>{Kc(n)},()=>{Oh()});function fs(n){const e=Qe.getCraftedChairs();Ne.setCraftedChairs(e);const t=n!==void 0?n:Ot==="craft_chair";es.setChairProgress(e,fr,t)}Nh();Ne.setMealServed(pr.tableMealServed);fs(!1);document.querySelectorAll(".upg-btn").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.zone,t=(dt[e]+1)%3;if(!Qe.payUpgradeIfEnabled(e,t)){lt("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}dt[e]=t,Qe.setZoneTier(e,t),Ne.setZoneTier(e,t),ue&&ue.zone===e&&t<ue.minTier&&(ot.releaseByOccupant("player"),ue=null,Ce.setAnim("idle")),Mt&&Mt.zone===e&&t<Mt.minTier&&(Mt=null),Ye&&Ye.zone===e&&t<Ye.minTier&&(ot.releaseByOccupant("erik"),Ye=null,Xe.setAnim("idle")),wt&&wt.zone===e&&t<wt.minTier&&(wt=null),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=xc[t]),Uh(Ne.zoneCenters[e]),lt(`${p1[e]} → ${xc[t]}`)})});const nl=document.getElementById("btn-night"),il=document.getElementById("btn-snow"),rl=document.getElementById("btn-cam");nl.addEventListener("click",()=>{cr=!cr,nl.setAttribute("aria-pressed",String(cr)),nl.innerHTML=cr?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',lt(cr?"Night · Warm lanterns lit":"Swedish afternoon sun")});il.addEventListener("click",()=>{Rn=!Rn,il.setAttribute("aria-pressed",String(Rn)),il.innerHTML=Rn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ne.setSnow(Rn),Wc.visible=Rn,lt(Rn?"Winter snow settled":"Summer meadow restored")});rl.addEventListener("click",()=>{Yn=!Yn,rl.setAttribute("aria-pressed",String(Yn)),rl.innerHTML=Yn?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ne.tacticalGroup.visible=Yn,lt(Yn?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let zn=[],Mt=null,ue=null;const bu=3.6;let an="none",dr=0,gi=pr.tableMealServed,Kn=!1,mr=0;const m1=2.8,vc=4.5;let vi=0;const Mu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],ps=document.createElement("div");ps.id="radio-progress";ps.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";ps.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(ps);const g1=ps.querySelector("#radio-progress-fill");function ts(){const n=(ue==null?void 0:ue.id)==="radio"&&zn.length===0&&vi>0;if(ps.style.display=n?"flex":"none",n){const e=Math.max(0,Math.min(100,(vc-vi)/vc*100));g1.style.width=e.toFixed(1)+"%"}}function _1(){vi=0,ts();const n=Qe.completeRadioScan("player"),e=Mu[(n.signals-1)%Mu.length],t=n.leveledUp?" · Överlevnad NIVÅ UPP!":"";lt(`📻 ${e} (+10 Humör · +25 XP)${t}`),ot.releaseByOccupant("player"),ue=null,Ne.setStationOccupied("radio",null),Ce.group.visible=!0,Ce.setAnim("idle")}let Ot="none",gr=0,Wn="wood",sl="wood",As=0,Gs=[...Je.spawns.erikSpots];const x1=["workbench","well","utekok"],v1=.72,y1=2.5;let An=[],wt=null,Ye=null,pi=1.6,vr=0;function Zc(n){((Ye==null?void 0:Ye.id)===n||(wt==null?void 0:wt.id)===n)&&(ot.releaseByOccupant("erik"),Ye=null,wt=null,vr=(vr+1)%Gs.length,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},Gs[vr]),pi=2.6)}function Yc(n){return n==="table_seat_front_left"?Qe.getCraftedChairs()>=1:n==="table_seat_front_right"?Qe.getCraftedChairs()>=2:!0}function qc(n,e){let t=null,i=1/0;for(const r of Ph){if(!Yc(r))continue;const s=ot.get(r);if(!s)continue;const o=e!=="player"&&((ue==null?void 0:ue.id)===r||(Mt==null?void 0:Mt.id)===r),l=e!=="erik"&&((Ye==null?void 0:Ye.id)===r||(wt==null?void 0:wt.id)===r);if(o||l)continue;const c=Math.hypot(n.x-s.standPos.x,n.z-s.standPos.z);c<i&&(i=c,t=s)}return t}function S1(){return hn(Ye==null?void 0:Ye.id)||hn(wt==null?void 0:wt.id)}function b1(){const n=qc({x:Xe.group.position.x,z:Xe.group.position.z},"erik");n&&(ot.releaseByOccupant("erik"),Ye=null,wt=n,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},n.standPos))}function Bh(){if(Qe.get().tableMealServed||gi)return lt("Mat står redan på bordet — ät upp den först!"),!1;const n=ot.get("counter");return n?(an="chop",dr=0,Ln(n.standPos,n,!0),lt("Går till bänken för att laga mat..."),!0):!1}function $c(n){Wn=n,es.setSelected(n)}function Kc(n){n&&Lh(n)&&$c(n);const e=ot.get("workbench");return e?dt[e.zone]<e.minTier?(Ln(e.standPos,null),lt(e.coldMessage),!1):(Ot="craft",gr=0,Ln(e.standPos,e,!1,!0),fs(),lt(Kr[Wn].startToast),!0):!1}function Oh(){if(Qe.getCraftedChairs()>=fr)return lt("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const n=ot.get("workbench");return n?dt[n.zone]<n.minTier?(Ln(n.standPos,null),lt("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):($c("wood"),Ot="craft_chair",gr=0,Ln(n.standPos,n,!1,!0),fs(),lt("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function jc(){return gi||Qe.get().tableMealServed}function M1(n){if(!jc())return!1;if(Kn&&(!n||(ue==null?void 0:ue.id)===n||(Mt==null?void 0:Mt.id)===n))return!0;let e=null;if(n&&hn(n)&&Yc(n)&&(e=ot.get(n)??null),e||(e=qc({x:Ce.group.position.x,z:Ce.group.position.z},"player")),!e){if(e=ot.get("table_seat_left")??null,!e)return!1;Zc(e.id)}return Ln(e.standPos,e),Kn=!0,mr=0,lt("Sätter sig och äter varm gryta"),!0}function w1(){if(Kn=!1,mr=0,vi=0,ts(),jc()){const n=S1();Qe.eatTableMeal("player",!n),n||(gi=!1,Ne.setMealServed(!1)),lt("Mätt & varm (+Hunger, +Energi)")}ot.releaseByOccupant("player"),ue=null,Ce.setAnim("idle")}function Ln(n,e=null,t=!1,i=!1){Kn=!1,mr=0,t||(an="none",dr=0),i||(Ot="none",gr=0),ot.releaseByOccupant("player"),ue=null,Mt=e,e&&Zc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";zn=Bi({x:Ce.group.position.x,z:Ce.group.position.z},n,r);const s=ao(n)==="yard"?0:.28;h1(n.x,s,n.z),zh.classList.add("faded")}function Jc(n){if(n==="counter"||n==="stove")return Bh();if(n==="workbench")return Kc();if(hn(n)&&!Yc(n))return lt("Snickra en stol vid arbetsbänken först"),!1;if((n==="table_serve"||hn(n))&&jc())return M1(hn(n)?n:void 0);const e=ot.get(n);return e?dt[e.zone]<e.minTier?(Ln(e.standPos,null),lt(e.coldMessage),!1):(Ln(e.standPos,e),lt(`Walking to ${e.label}`),!0):!1}let Zn=null;Ps.addEventListener("click",()=>{Zn&&Jc(Zn.id)});const wu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let al=[],ol=1.6,ll=0;function Eu(){const n=(ue==null?void 0:ue.id)??(Mt==null?void 0:Mt.id);return n==="counter"||n==="stove"}function cl(n,e,t,i,r=!1){if(e.length===0)return!1;const s=e[0],o=s.x-n.group.position.x,l=s.z-n.group.position.z,c=Math.hypot(o,l);Math.abs(o)>.04&&n.setFlipX(o<0),c<=t*i+.04?(n.group.position.x=s.x,n.group.position.z=s.z,e.shift()):(n.group.position.x+=o/c*t*i,n.group.position.z+=l/c*t*i);const d=Hs({x:n.group.position.x,z:n.group.position.z},r);n.group.position.x=d.x,n.group.position.z=d.z;const u=ao(d)==="yard"?0:.28;return n.group.position.y+=(u-n.group.position.y)*Math.min(1,i*12),e.length>0}const si=new O(0,.4,.3);let cs=window.innerWidth<520?1.62:1.32;function yc(){si.x=Math.max(-14,Math.min(14,si.x)),si.z=Math.max(-10,Math.min(11,si.z)),cs=Math.max(.62,Math.min(2.35,cs))}function Hh(n){el+=((Yn?1:0)-el)*Math.min(1,n*5.5);const t=new O(0,14.5,16.5),i=new O(0,22,6.2),r=t.lerp(i,el).multiplyScalar(cs);Sn.position.copy(si).add(r),Sn.lookAt(si.x,.2,si.z)}const dl=new Xp,ul=new nt,Qn=new Map;let yr=null,_r=null,Vs=!1,ns=0;function E1(n,e){const t=Ei.getBoundingClientRect();ul.x=(n-t.left)/t.width*2-1,ul.y=-((e-t.top)/t.height)*2+1,dl.setFromCamera(ul,Sn);const i=[];for(const o of ot.all())for(const l of o.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&i.push(l)}const r=dl.intersectObjects(i,!1);if(r.length>0){const o=r[0].object.userData.station;if(ot.get(o)){Jc(o);return}}const s=dl.intersectObjects(Ne.walkableMeshes,!1);if(s.length>0){const o=s[0].point;Ln({x:o.x,z:o.z},null)}}Ei.addEventListener("pointerdown",n=>{if(!lo.isDrawerOpen()){if(Ei.setPointerCapture(n.pointerId),Qn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Qn.size===1)yr={x:n.clientX,y:n.clientY},_r={x:n.clientX,y:n.clientY},Vs=!1;else if(Qn.size===2){const e=[...Qn.values()];ns=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Vs=!0}}});Ei.addEventListener("pointermove",n=>{if(Qn.has(n.pointerId)){if(Qn.set(n.pointerId,{x:n.clientX,y:n.clientY}),Qn.size===2){const e=[...Qn.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);ns>0&&(cs*=ns/Math.max(10,t),yc()),ns=t;return}if(yr&&_r){if(Math.hypot(n.clientX-yr.x,n.clientY-yr.y)>9&&(Vs=!0),Vs){const t=n.clientX-_r.x,i=n.clientY-_r.y,r=.024*cs;si.x-=t*r,si.z-=i*r,yc()}_r={x:n.clientX,y:n.clientY}}}});Ei.addEventListener("pointerup",n=>{Qn.delete(n.pointerId),Qn.size===0&&(!Vs&&yr&&E1(n.clientX,n.clientY),yr=null,_r=null,ns=0)});Ei.addEventListener("pointercancel",n=>{Qn.delete(n.pointerId),yr=null,_r=null,ns=0});Ei.addEventListener("wheel",n=>{n.preventDefault(),cs*=n.deltaY>0?1.07:.93,yc()},{passive:!1});window.addEventListener("resize",()=>{Sn.aspect=window.innerWidth/window.innerHeight,Sn.updateProjectionMatrix(),Ai.setSize(window.innerWidth,window.innerHeight)});const T1={0:new He(11708828),1:new He(14143166),2:new He(15590095)},A1={0:new He(4871531),1:new He(6581373),2:new He(8156786)},R1=new He(16578282),C1=new He(14542576),P1=new He(6190745),L1=new He(16754773),D1=new He(16743994),hl=new He,Tu=new He;function Gh(n,e,t){const i=ao({x:n,z:e});if(i==="yard")hl.copy(Rn?C1:R1).lerp(P1,fn);else{const o=dt[i];hl.copy(T1[o]).lerp(A1[o],fn)}let r=0,s=!1;for(const o of Ne.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(i==="yard"))continue;const c=n-o.light.position.x,d=e-o.light.position.z,u=c*c+d*d,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),x=Math.pow(1-f/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&dt.kitchen===0&&x>r&&(s=!0),r=Math.min(.78,r+x*(.42+fn*.36))}}if(t.copy(hl),r>.01){const o=s?D1:L1;t.lerp(o,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return i==="yard"?Fi.lerp(.78,.42,fn):Fi.lerp(.72,.48,fn)}function I1(n,e){return Gh(n.x,n.z,e)}function fl(n,e){const t=Gh(n.group.position.x,n.group.position.z,Tu);n.setLighting(Tu,t,e)}let Au=performance.now(),ir=0;const pl=new He;function Vh(n){var U,z;requestAnimationFrame(Vh);const e=Math.min(.05,(n-Au)/1e3);Au=n,ir+=e,Hh(e),fn+=((cr?1:0)-fn)*Math.min(1,e*3.8);const i=Rn?c1:Ih;pl.copy(i).lerp(d1,fn),$t.background.copy(pl),$t.fog.color.copy(pl),Dn.intensity=Fi.lerp(Rn?1.45:1.55,.14,fn),Dn.color.setRGB(Fi.lerp(1,.48,fn),Fi.lerp(.9,.58,fn),Fi.lerp(.75,.85,fn)),kh.intensity=Fi.lerp(.92,.21,fn),Ne.setNight(fn);const r=ot.getActiveStationIds();Ne.setActiveStations(r);const s=r.has("stove"),o=r.has("workbench"),l=r.has("utekok");for(const C of Ne.warmLights){const M=(!C.light.parent||C.light.parent.visible)&&dt[C.zone]>=C.minTier,N=1+Math.sin(ir*7.5+C.light.position.x*2)*C.flicker*.25+Math.sin(ir*13.2)*C.flicker*.12,q=C.zone==="kitchen"?dt.kitchen===0?.48:dt.kitchen===1?.54:.6:C.zone==="workshop"&&o?.55:.18,K=Fi.lerp(q,1.35,fn);let J=1;C.zone==="kitchen"&&s&&(J=dt.kitchen===0?1.48:1.25),C.zone==="workshop"&&o&&(J=1.38),C.zone==="yard"&&l&&C.light.position.x<-5&&(J=1.32),C.light.intensity=M?C.baseIntensity*K*N*J:0}const c=Ot==="carry_store";if(cl(Ce,zn,c?bu*v1:bu,e,Eu()))Ce.setAnim(c?"carry_box":an==="carry_serve"?"carry":"walk");else if(Mt)if(dt[Mt.zone]>=Mt.minTier)if(Zc(Mt.id),ot.reserve(Mt.id,"player"),ue=Mt,Mt=null,Ce.setFlipX(_u(ue)),Ce.setAnim(ka(ue.verb,vu,{tier:dt[ue.zone],anchor:ue,craftCategory:Wn})),lt(ue.id==="workbench"?Ot==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Kr[Wn].workToast:ue.activeToast(dt[ue.zone])),an==="chop"&&ue.id==="counter")dr=3.4;else if(an==="cook"&&ue.id==="stove")dr=3.8;else if(Kn&&hn(ue.id))mr=m1,Ce.setAnim("eat");else if(an==="carry_serve"&&ue.id==="table_serve"){const C=Qe.completeMealCook(dt.kitchen);gi=!0,Ne.setMealServed(!0);const y=C.leveledUp?" · Matlagning NIVA UPP!":"";lt(`Mat serverad! +${C.yieldMeals} Måltid (+28 XP)${y}`),b1(),an="served_pause",dr=1.1}else if((Ot==="craft"||Ot==="craft_chair")&&ue.id==="workbench")gr=Ot==="craft_chair"?3.2:3.6;else if(Ot==="carry_store"&&ue.id==="hall_storage"){const C=Qe.completeWorkbenchCraft("player",dt.workshop);Ne.setCraftStored(!1),Ce.setAnim("place_box");const y=C.unlockedGear?` · Ny: ${C.unlockedGear}!`:"";lt(`${Kr[Wn].doneToast} +${C.virkeGain} Virke (+${Kr[Wn].xp} XP)${y}`),Ot="stored_pause",gr=y1}else ue.id==="radio"?(vi=vc,ts()):(ue.id==="well"||ue.id==="bed"||ue.id==="utekok")&&(As=2.8);else lt(Mt.coldMessage),Mt=null,ue=null,an="none",Ce.setAnim("idle");else if(ue)if(dt[ue.zone]>=ue.minTier){if(Ot==="stored_pause"&&ue.id==="hall_storage"?Ce.setAnim("place_box"):Ce.setAnim(Kn&&hn(ue.id)?"eat":ka(ue.verb,vu,{tier:dt[ue.zone],anchor:ue,craftCategory:Wn})),Kn&&hn(ue.id)&&(mr-=e,mr<=0&&w1()),ue.id==="radio"&&vi>0&&(vi-=e,ts(),vi<=0&&_1()),As>0&&(As-=e,As<=0&&ue)){const C=ue.id;if(C==="workbench"){const y=Qe.completeWorkbenchCraft("player",dt.workshop),M=y.unlockedGear?` · Ny: ${y.unlockedGear}!`:"";lt(`+${y.virkeGain} Virke (+24 Snickeri XP)${M}`)}else if(C==="well"){const y=Qe.completeWellDraw("player",dt.yard);lt(`+${y.waterGain} Vatten (+18 Överlevnad XP)`)}else if(C==="radio"){const y=Qe.completeRadioScan("player");lt(`Radiosignal #${y.signals} mottagen! (+25 Överlevnad XP)`)}else if(C==="bed")Qe.completeBedRest("player",dt.bedroom),lt("Utvilad! +Energi & +Värme");else if(C==="utekok"){const y=Qe.completeMealCook(dt.yard);lt(`Utekök klart! +${y.yieldMeals} Måltider (+28 XP)`)}As=4.2}if(an!=="none"&&(dr-=e,dr<=0))if(an==="chop"){const C=ot.get("stove");C&&(an="cook",Ln(C.standPos,C,!0))}else if(an==="cook"){const C=ot.get("table_serve");C&&(an="carry_serve",Ln(C.standPos,C,!0),lt("Carrying hot stew to the kitchen table..."))}else an==="served_pause"&&(ot.releaseByOccupant("player"),ue=null,an="none",Ce.setAnim("idle"));if(Ot!=="none"&&(gr-=e,gr<=0))if(Ot==="craft"){const C=ot.get("hall_storage");C&&(Ot="carry_store",Ln(C.standPos,C,!1,!0),lt(Kr[Wn].carryToast))}else if(Ot==="craft_chair"){const C=Qe.completeChairCraft("player");Ot="none",ot.releaseByOccupant("player"),ue=null,Ce.setAnim("idle"),fs();const y=C.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",M=Ne.getSeatSurface(y);M&&Uh(new O(M.seatCenter.x,M.seatTopY+.35,M.seatCenter.z));const N=C.leveledUp?" · Snickeri NIVÅ UPP!":"";lt("Ny köksstol placerad framför bordet! ("+C.craftedChairs+"/"+C.maxChairs+" · +"+C.xp+" XP)"+N)}else Ot==="stored_pause"&&(Ne.setCraftStored(!0),ot.releaseByOccupant("player"),ue=null,Ot="none",Ce.setAnim("idle"))}else ot.releaseByOccupant("player"),ue=null,an="none",Ce.setAnim("idle");else Ce.setAnim("idle");{const C=ot.get("workbench"),y=!!C&&dt[C.zone]>=C.minTier,M=(ue==null?void 0:ue.id)==="workbench"||(Mt==null?void 0:Mt.id)==="workbench",N=(Ye==null?void 0:Ye.id)==="workbench",q=(Zn==null?void 0:Zn.id)==="workbench",K=Ot==="craft"||Ot==="craft_chair",J=y&&!lo.isDrawerOpen()&&(q||M||K);es.setVisible(J),es.setChairProgress(Qe.getCraftedChairs(),fr,Ot==="craft_chair");const ie=M||K?Wn:N?sl:Wn,re=(ue==null?void 0:ue.id)==="workbench"||(Ye==null?void 0:Ye.id)==="workbench";Ne.setCraftCategoryProps(ie,y&&re),Ne.setWorkbenchCrafting(y&&re),ot.setCraftCategory(ie)}let u=null,h=2.45;for(const C of ot.all()){if(hn(C.id)||C.id==="table_serve"||dt[C.zone]<C.minTier)continue;const y=Math.hypot(Ce.group.position.x-C.standPos.x,Ce.group.position.z-C.standPos.z);y<h&&(h=y,u=C)}if(Zn=u,Zn&&!ue?((Zn.id==="counter"||Zn.id==="stove")&&(Qe.get().tableMealServed||gi)?Ps.textContent="Mat står på bordet":Ps.textContent=Zn.actionLabel(dt[Zn.zone]),Ps.classList.remove("hidden")):Ps.classList.add("hidden"),An.length>0){const C=hn(wt==null?void 0:wt.id)?2.85:1.85;cl(Xe,An,C,e),Xe.setAnim("walk")}else if(wt)if(hn(wt.id)&&((ue==null?void 0:ue.id)===wt.id||(Mt==null?void 0:Mt.id)===wt.id)){const C=qc({x:Xe.group.position.x,z:Xe.group.position.z},"erik");C?(wt=C,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},C.standPos)):(wt=null,pi=1.5)}else dt[wt.zone]>=wt.minTier&&ot.reserve(wt.id,"erik")?(Ye=wt,wt=null,Xe.setFlipX(_u(Ye)),Xe.setAnim(ka(Ye.verb,yu,{tier:dt[Ye.zone],anchor:Ye,craftCategory:sl})),hn(Ye.id)?(pi=9.5,lt("Erik sat down to enjoy the warm stew!")):pi=5.5+Math.random()*2.5):(wt=null,pi=1.2);else if(Xe.setAnim(Ye?ka(Ye.verb,yu,{tier:dt[Ye.zone],anchor:Ye,craftCategory:sl}):"idle"),pi-=e,pi<=0){if(Ye){if(hn(Ye.id)&&(gi||Qe.get().tableMealServed)){const y=Kn||hn(ue==null?void 0:ue.id)||hn(Mt==null?void 0:Mt.id),M=Qe.eatTableMeal("erik",!y);y||(gi=!1,Ne.setMealServed(!1)),lt(`Erik åt upp grytan! +${M.hungerGain} Hunger, +${M.humorGain} Humör`)}else if(Ye.id==="workbench"){const y=Qe.completeWorkbenchCraft("erik",dt.workshop);lt(`Erik snickrade: +${y.virkeGain} Virke`)}else if(Ye.id==="well"){const y=Qe.completeWellDraw("erik",dt.yard);lt(`Erik hämtade vatten: +${y.waterGain} Vatten`)}ot.releaseByOccupant("erik"),Ye=null}const C=Math.random()<.72?ot.pickNpcAnchor("erik",dt,x1):null;C?(wt=C,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},C.standPos)):(vr=(vr+1)%Gs.length,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},Gs[vr]),pi=3+Math.random()*2.2)}Ot==="stored_pause"&&(ue==null?void 0:ue.id)==="hall_storage"?(Ce.setAnim("place_box"),Ce.setPlaybackRate(1),Ce.getFrame()>=3&&Ne.setCraftStored(!0)):Ce.setPlaybackRate(1),Ne.setStationOccupied("workbench",null);let f=!1,m=!1;for(const C of Ph){const y=(ue==null?void 0:ue.id)===C&&zn.length===0?{occupant:"player",variant:"eat"}:(Ye==null?void 0:Ye.id)===C&&An.length===0?{occupant:"erik",variant:"eat"}:null;Ne.setStationOccupied(C,y),(y==null?void 0:y.occupant)==="player"&&(f=!0),(y==null?void 0:y.occupant)==="erik"&&(m=!0)}const x=(ue==null?void 0:ue.id)==="radio"&&zn.length===0&&dt.bedroom>=1?{occupant:"player",variant:"radio"}:null;Ne.setStationOccupied("radio",x),x&&(f=!0),ts(),Ce.group.visible=!f,Xe.group.visible=!m;const S=zn.length===0&&ue?Ne.getWorktopSurface(ue.id):null,g=An.length===0&&Ye?Ne.getWorktopSurface(Ye.id):null,p=(ue==null?void 0:ue.id)==="workbench"&&zn.length===0,L=(Ye==null?void 0:Ye.id)==="workbench"&&An.length===0,D=Ot==="stored_pause"&&(ue==null?void 0:ue.id)==="hall_storage"&&zn.length===0,T=((ue==null?void 0:ue.id)==="counter"||(ue==null?void 0:ue.id)==="stove")&&zn.length===0;cu(Ce,p||D||T),cu(Xe,L),S&&(p||D||(ue==null?void 0:ue.id)==="counter"||(ue==null?void 0:ue.id)==="stove")&&(Ce.group.position.x=S.standPos.x,Ce.group.position.z=S.standPos.z,Ce.setFlipX(S.facingFlipX)),g&&L&&(Xe.group.position.x=g.standPos.x,Xe.group.position.z=g.standPos.z,Xe.setFlipX(g.facingFlipX));{const C=Ce.group.position,y=Xe.group.position,M=y.x-C.x,N=y.z-C.z,q=Math.hypot(M,N);if(q>.001&&q<.72&&zn.length===0&&An.length===0){const ie=(.72-q)*.5,re=M/q,ce=N/q;Ye?ue||(C.x-=re*ie,C.z-=ce*ie):(y.x+=re*ie,y.z+=ce*ie)}const K=Hs({x:C.x,z:C.z},Eu());C.x=K.x,C.z=K.z;const J=Hs({x:y.x,z:y.z});y.x=J.x,y.z=J.z}if(!f&&zn.length===0&&(ue==null?void 0:ue.id)==="bed"?(Ce.setAnim("sleep"),Ne.applyBedRest(Ce,!0),Ds=!0):Ds&&(Ne.applyBedRest(Ce,!1),Ds=!1,Ce.group.position.y=ao({x:Ce.group.position.x,z:Ce.group.position.z})==="yard"?0:.28,Ce.getAnim()==="sleep"&&Ce.setAnim("idle")),al.length>0?(cl(ii,al,1.45,e),ii.setAnim("walk")):(ii.setAnim("idle"),ol-=e,ol<=0&&(ll=(ll+1)%wu.length,al=Bi({x:ii.group.position.x,z:ii.group.position.z},wu[ll]),ol=2.8+Math.random()*3)),fl(Ce,e),fl(Xe,e),fl(ii,e),Ce.update(e,Sn),Xe.update(e,Sn),ii.update(e,Sn),Ne.updateStationStates(e,Sn,I1),Ne.updateProps(ir,Sn),ot.update(e,ir,dt),window.__hd2dState={currentBaseId:Je.id,currentBaseName:Je.name,playerAnim:Ce.getAnim(),playerFrame:Ce.getFrame(),playerPos:{x:+Ce.group.position.x.toFixed(2),z:+Ce.group.position.z.toFixed(2)},playerWallViolation:uu({x:Ce.group.position.x,z:Ce.group.position.z}),erikPos:{x:+Xe.group.position.x.toFixed(2),z:+Xe.group.position.z.toFixed(2)},erikWallViolation:uu({x:Xe.group.position.x,z:Xe.group.position.z}),zoneTiers:{...dt},isNight:cr,workingStation:(ue==null?void 0:ue.id)??null,erikStation:(Ye==null?void 0:Ye.id)??null,erikAnim:Xe.getAnim(),mealStep:an,mealServed:gi,playerEatingMeal:Kn,playerEatTimer:+mr.toFixed(2),workshopStep:Ot,craftCategory:Wn,craftedChairs:Qe.getCraftedChairs(),craftPickerVisible:es.isVisible(),activeStations:[...r],stationStates:Ne.getStationStates(),playerVisible:Ce.group.visible,erikVisible:Xe.group.visible,isTactical:Yn,playerIconVisible:Oi.group.visible,erikIconVisible:Hi.group.visible,playerBodyVisible:Ce.group.visible&&(((U=Ce.isBodyVisible)==null?void 0:U.call(Ce))??!0),erikBodyVisible:Xe.group.visible&&(((z=Xe.isBodyVisible)==null?void 0:z.call(Xe))??!0),playerIconPos:{x:+Oi.group.position.x.toFixed(2),z:+Oi.group.position.z.toFixed(2)},erikIconPos:{x:+Hi.group.position.x.toFixed(2),z:+Hi.group.position.z.toFixed(2)},surfaces:Ne.getSurfacesSummary()},Yn&&(Ne.sightConePivot.rotation.y=Math.PI*.85+Math.sin(ir*.75)*.52),Cs<.55){Cs+=e;const C=Cs/.55;bi.scale.setScalar(.6+C*1.45),bi.material.opacity=(1-C)*.85,Cs>=.55&&(bi.visible=!1)}for(let C=Za.length-1;C>=0;C--){const y=Za[C];if(y.life+=e,y.life>=y.maxLife){$t.remove(y.mesh),y.mesh.material.dispose(),Za.splice(C,1);continue}y.vel.y-=4.2*e,y.mesh.position.addScaledVector(y.vel,e);const M=y.life/y.maxLife;y.mesh.scale.setScalar(1-M*.7),y.mesh.material.opacity=(1-M)*.9}if(Rn){const C=Xc.attributes.position;for(let y=0;y<oo;y++){let M=C.getY(y)-Fh[y]*e,N=C.getX(y)+Math.sin(ir*1.2+y)*.35*e;M<.1&&(M=13.5,N=(Math.random()-.5)*32),C.setXY(y,N,M)}C.needsUpdate=!0}u1(),Ai.render($t,Sn)}window.__hd2dScene=$t;window.__hd2dGoToStation=n=>Jc(n);window.__hd2dStartMealFlow=()=>Bh();window.__hd2dProject=(n,e,t)=>{const i=new O(n,e,t).project(Sn),r=Ei.getBoundingClientRect();return{x:r.left+(i.x+1)/2*r.width,y:r.top+(1-i.y)/2*r.height}};window.__hd2dStartWorkshopFlow=n=>Kc(n);window.__hd2dStartChairCraftFlow=()=>Oh();window.__hd2dSetCraftedChairs=n=>{const e=Qe.setCraftedChairs(n);return fs(),e};window.__hd2dSetCraftCategory=n=>Lh(n)?($c(n),!0):!1;window.__hd2dWalkPlayerTo=(n,e)=>Ln({x:n,z:e},null);window.__hd2dGameState=()=>Qe.get();window.__hd2dOpenSheet=n=>lo.open(n);window.__hd2dCloseSheet=()=>lo.close();window.__hd2dAssignErik=n=>{const e=ot.get(n);return!e||dt[e.zone]<e.minTier?!1:(ot.releaseByOccupant("erik"),Ye=null,wt=e,An=Bi({x:Xe.group.position.x,z:Xe.group.position.z},e.standPos),!0)};const ml=document.getElementById("btn-base-prev"),gl=document.getElementById("btn-base-next"),Mi=document.getElementById("btn-base-picker"),Ru=document.getElementById("base-ico"),Cu=document.getElementById("base-idx"),Pu=document.getElementById("base-name"),ei=document.getElementById("base-modal"),_l=document.getElementById("base-modal-body"),xl=document.getElementById("base-modal-close");function Xh(){Ru&&(Ru.textContent=Je.icon),Cu&&(Cu.textContent=`${Je.index}/9`),Pu&&(Pu.textContent=Je.name);const n=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');n&&(n.textContent=Je.yardButtonLabel??"Yard")}function k1(){_l&&(_l.innerHTML=Ux.map(n=>{const e=n.bases.map(t=>{const i=t.id===Je.id,r=i?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${i?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
          <span class="base-item-ico">${t.icon}</span>
          <span class="base-item-main">
            <span class="base-item-row">
              <span class="base-item-name">${t.index}. ${t.name}</span>
              ${r}
            </span>
            <span class="base-item-tag">${t.tagline}</span>
          </span>
        </button>`}).join("");return`<section class="base-group">
      <div class="base-group-head">
        <span class="base-group-title">${n.label}</span>
        <span class="base-group-region">${n.region}</span>
      </div>
      <div class="base-list">${e}</div>
    </section>`}).join(""),_l.querySelectorAll(".base-item[data-base-id]").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.baseId;e&&(uo(e),co())})}))}function U1(){ei&&(k1(),ei.classList.remove("hidden"),Mi==null||Mi.setAttribute("aria-expanded","true"))}function co(){ei&&(ei.classList.add("hidden"),Mi==null||Mi.setAttribute("aria-expanded","false"))}function uo(n){const e=Os(n);if(!e.ready)return!1;if(e.id===Je.id)return!0;Ds&&(Ne.applyBedRest(Ce,!1,"bed"),Ds=!1),zn=[],Mt=null,ue=null,an="none",Kn=!1,vi=0,ts(),Ot="none",es.setVisible(!1),An=[],wt=null,Ye=null,pi=1.8,ot.clear(),$t.remove(Ne.root),Ne.dispose(),Je=e,Qe.setBaseId(Je.id),Je.mirrorX,Gs=[...Je.spawns.erikSpots],vr=0,Ne=Ch(Qs,Mr,Je.id,Qe.getBuildingTiers(Je.id),Qe.getFlexRooms(Je.id)),$t.add(Ne.root);for(const t of Ne.anchors)ot.register(t);for(const t of["kitchen","workshop","bedroom","yard"])Ne.setZoneTier(t,dt[t]);return Ne.setSnow(Rn),Ne.setNight(fn),Ne.tacticalGroup.visible=Yn,Ne.setCraftedChairs(Qe.getCraftedChairs()),Ne.setMealServed(Qe.get().tableMealServed),Ce.group.visible=!0,Ce.setAnim("idle"),Ce.group.position.set(Je.spawns.player.x,.28,Je.spawns.player.z),Xe.group.visible=!0,Xe.setAnim("idle"),Xe.group.position.set(Je.spawns.erik.x,0,Je.spawns.erik.z),ii.group.position.set(Je.spawns.cat.x,.28,Je.spawns.cat.z),si.set(0,0,0),Xh(),lt(`${Je.icon} Bytte bas till ${Je.name}`),!0}ml==null||ml.addEventListener("click",n=>{n.stopPropagation(),uo(Sh(Je.id,-1).id)});gl==null||gl.addEventListener("click",n=>{n.stopPropagation(),uo(Sh(Je.id,1).id)});Mi==null||Mi.addEventListener("click",n=>{n.stopPropagation(),ei!=null&&ei.classList.contains("hidden")?U1():co()});xl==null||xl.addEventListener("click",()=>co());ei==null||ei.addEventListener("click",n=>{n.target===ei&&co()});Xh();window.__hd2dSwitchBase=n=>uo(n);const vl=document.getElementById("btn-buildings"),Nn=document.getElementById("buildings-modal"),Lu=document.getElementById("buildings-modal-title"),Zr=document.getElementById("buildings-modal-body"),yl=document.getElementById("buildings-modal-close");function Qc(){ot.clear();for(const n of Ne.anchors)ot.register(n)}function Sc(n,e,t){const i=Qe.setFlexRoom(n,{role:e,tier:t},Je.id);Ne.setFlexRoom(n,i.role,i.tier),Qc();const r=Ix(i.role),o=Js(Je.id).rooms.find(l=>l.id===n);lt(`🧩 ${(o==null?void 0:o.label)??n}: ${r.icon} ${r.label} (T${i.tier})`),ho()}function Wh(n,e){const t=Qe.setBuildingTier(n,e,Je.id);Ne.setBuildingTier(n,t),Qc();const i=$n.find(s=>s.key===n),r=(i==null?void 0:i.tierLabels[t])??"T"+t;lt(`${(i==null?void 0:i.icon)??"🧱"} ${(i==null?void 0:i.label)??n}: ${r}`),ho()}function Zh(n){Qe.setAllBuildingTiers(n,Je.id);for(const e of["kitchen","workshop","bedroom","yard"])dt[e]=n;Ne.setAllBuildingTiers(n),Qc(),lt(n===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${n}`),ho()}function ho(){if(!Zr)return;const n=Js(Je.id);Lu&&(Lu.textContent=`Byggnader & Flexrum · ${Je.name}`);const e=n.rooms.filter(o=>o.kind==="flex"),t=Qe.getFlexRooms(Je.id),i=Qe.getBuildingTiers(Je.id),r=e.map(o=>{const l=t[o.id]??{role:o.defaultRole,tier:2},c=uc.map(h=>`<button class="flex-role-pill${h.role===l.role?" active":""}" type="button" data-flex-room="${o.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${o.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${o.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=mh(n).map(o=>{const l=i[o.key]??0,c=l===2?"t2":l===1?"t1":"",d=o.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${o.key}">
      <span class="bldg-row-left"><span>${o.icon}</span><span>${o.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");Zr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,Zr.querySelectorAll("[data-all-tier]").forEach(o=>{o.addEventListener("click",()=>{const l=Number(o.dataset.allTier);Zh(l)})}),Zr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(o=>{o.addEventListener("click",()=>{Sc(o.dataset.flexRoom,o.dataset.flexRole)})}),Zr.querySelectorAll("[data-flex-tier-room]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.flexTierRoom,c=Qe.getFlexRoom(l,Je.id),d=(c.tier+1)%3;Sc(l,c.role,d)})}),Zr.querySelectorAll("[data-bldg-key]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.bldgKey,c=$n.find(f=>f.key===l),d=Qe.getBuildingTier(l,Je.id),u=c?c.maxTier:2,h=(d+1)%(u+1);Wh(l,h)})})}function Yh(){Nn&&(ho(),Nn.classList.remove("hidden"))}function fo(){Nn==null||Nn.classList.add("hidden")}vl==null||vl.addEventListener("click",n=>{n.stopPropagation(),Nn!=null&&Nn.classList.contains("hidden")?Yh():fo()});yl==null||yl.addEventListener("click",()=>fo());Nn==null||Nn.addEventListener("click",n=>{n.target===Nn&&fo()});window.__hd2dSetFlexRoom=(n,e,t)=>Sc(n,e,t);window.__hd2dSetBuildingTier=(n,e)=>Wh(n,e);window.__hd2dSetAllBuildingTiers=n=>Zh(n);window.__hd2dOpenBuildings=()=>Yh();window.__hd2dCloseBuildings=()=>fo();Hh(1);requestAnimationFrame(Vh);
