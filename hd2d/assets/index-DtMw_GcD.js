var of=Object.defineProperty;var lf=(i,e,t)=>e in i?of(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ye=(i,e,t)=>lf(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="175",cf=0,od=1,df=2,Xu=1,Gu=2,vi=3,Ki=0,Mn=1,Tn=2,Yi=0,Qr=1,Ml=2,ld=3,cd=4,uf=5,ur=100,hf=101,ff=102,pf=103,mf=104,gf=200,xf=201,_f=202,vf=203,wl=204,El=205,bf=206,yf=207,Sf=208,Mf=209,wf=210,Ef=211,Tf=212,Af=213,Rf=214,Tl=0,Al=1,Rl=2,ss=3,Cl=4,Pl=5,Ll=6,Dl=7,Vu=0,Cf=1,Pf=2,qi=0,Lf=1,Df=2,If=3,Wu=4,kf=5,Uf=6,zf=7,Zu=300,as=301,os=302,Il=303,kl=304,ro=306,ks=1e3,ti=1001,Us=1002,si=1003,Ff=1004,na=1005,_n=1006,_o=1007,gr=1008,Ci=1009,Yu=1010,qu=1011,zs=1012,Mc=1013,Tr=1014,Si=1015,qs=1016,wc=1017,Ec=1018,Fs=1020,$u=35902,Ku=1021,ju=1022,ni=1023,Ju=1024,Qu=1025,Ns=1026,Bs=1027,eh=1028,Tc=1029,th=1030,Ac=1031,Rc=1033,Ba=33776,Oa=33777,Ha=33778,Xa=33779,Ul=35840,zl=35841,Fl=35842,Nl=35843,Bl=36196,Ol=37492,Hl=37496,Xl=37808,Gl=37809,Vl=37810,Wl=37811,Zl=37812,Yl=37813,ql=37814,$l=37815,Kl=37816,jl=37817,Jl=37818,Ql=37819,ec=37820,tc=37821,Ga=36492,nc=36494,ic=36495,nh=36283,rc=36284,sc=36285,ac=36286,Nf=3200,Bf=3201,ih=0,Of=1,Gi="",Kt="srgb",ls="srgb-linear",Ka="linear",Ot="srgb",Pr=7680,dd=519,Hf=512,Xf=513,Gf=514,rh=515,Vf=516,Wf=517,Zf=518,Yf=519,oc=35044,ud="300 es",Mi=2e3,ja=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hd=1234567;const es=Math.PI/180,Os=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function Cc(i,e){return(i%e+e)%e}function qf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function $f(i,e,t){return i!==e?(t-i)/(e-i):0}function Ds(i,e,t){return(1-t)*i+t*e}function Kf(i,e,t,n){return Ds(i,e,1-Math.exp(-t*n))}function jf(i,e=1){return e-Math.abs(Cc(i,e*2)-e)}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function tp(i,e){return i+Math.random()*(e-i)}function np(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&(hd=i);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(i){return i*es}function sp(i){return i*Os}function ap(i){return(i&i-1)===0&&i!==0}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cp(i,e,t,n,r){const s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),d=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),g=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(l*u,c*h,c*f,l*d);break;case"YZY":i.set(c*f,l*u,c*h,l*d);break;case"ZXZ":i.set(c*h,c*f,l*u,l*d);break;case"XZX":i.set(l*u,c*x,c*g,l*d);break;case"YXY":i.set(c*g,l*u,c*x,l*d);break;case"ZYZ":i.set(c*x,c*g,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xi={DEG2RAD:es,RAD2DEG:Os,generateUUID:Ei,clamp:Ct,euclideanModulo:Cc,mapLinear:qf,inverseLerp:$f,lerp:Ds,damp:Kf,pingpong:jf,smoothstep:Jf,smootherstep:Qf,randInt:ep,randFloat:tp,randFloatSpread:np,seededRandom:ip,degToRad:rp,radToDeg:sp,isPowerOfTwo:ap,ceilPowerOfTwo:op,floorPowerOfTwo:lp,setQuaternionFromProperEuler:cp,normalize:Bt,denormalize:Qn};class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,n,r,s,a,l,c,d){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,c,d)}set(e,t,n,r,s,a,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],d=n[1],u=n[4],h=n[7],f=n[2],g=n[5],x=n[8],_=r[0],m=r[3],p=r[6],R=r[1],P=r[4],w=r[7],N=r[2],U=r[5],T=r[8];return s[0]=a*_+l*R+c*N,s[3]=a*m+l*P+c*U,s[6]=a*p+l*w+c*T,s[1]=d*_+u*R+h*N,s[4]=d*m+u*P+h*U,s[7]=d*p+u*w+h*T,s[2]=f*_+g*R+x*N,s[5]=f*m+g*P+x*U,s[8]=f*p+g*w+x*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*l*d-n*s*u+n*l*c+r*s*d-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*a-l*d,f=l*c-u*s,g=d*s-a*c,x=t*h+n*f+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=h*_,e[1]=(r*d-u*n)*_,e[2]=(l*n-r*a)*_,e[3]=f*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-l*t)*_,e[6]=g*_,e[7]=(n*c-d*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){const c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*l)+a+e,-r*d,r*c,-r*(-d*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(vo.makeScale(e,t)),this}rotate(e){return this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vo=new gt;function sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){const i=Hs("canvas");return i.style.display="block",i}const fd={};function Va(i){i in fd||(fd[i]=!0,console.warn(i))}function up(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function hp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pd=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){const i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ot&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?Ka:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const Ut=pp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lr;class mp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Hs("canvas")),Lr.width=e.width,Lr.height=e.height;const r=Lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ti(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gp=0;class Pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(bo(r[a].image)):s.push(bo(r[a]))}else s=bo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let xp=0;class vn extends us{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=ti,r=ti,s=_n,a=gr,l=ni,c=Ci,d=vn.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ei(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Zu;vn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,n=0,r=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],g=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(d+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(d+1)/2,w=(g+1)/2,N=(p+1)/2,U=(u+f)/4,T=(h+_)/4,L=(x+m)/4;return P>w&&P>N?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=U/n,s=T/n):w>N?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=U/r,s=L/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=T/s,r=L/s),this.set(n,r,s,t),this}let R=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(m-x)/R,this.y=(h-_)/R,this.z=(f-u)/R,this.w=Math.acos((d+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _p extends us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new vn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ar extends _p{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ah extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let c=n[r+0],d=n[r+1],u=n[r+2],h=n[r+3];const f=s[a+0],g=s[a+1],x=s[a+2],_=s[a+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(h!==_||c!==f||d!==g||u!==x){let m=1-l;const p=c*f+d*g+u*x+h*_,R=p>=0?1:-1,P=1-p*p;if(P>Number.EPSILON){const N=Math.sqrt(P),U=Math.atan2(N,p*R);m=Math.sin(m*U)/N,l=Math.sin(l*U)/N}const w=l*R;if(c=c*m+f*w,d=d*m+g*w,u=u*m+x*w,h=h*m+_*w,m===1-l){const N=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=N,d*=N,u*=N,h*=N}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const l=n[r],c=n[r+1],d=n[r+2],u=n[r+3],h=s[a],f=s[a+1],g=s[a+2],x=s[a+3];return e[t]=l*x+u*h+c*g-d*f,e[t+1]=c*x+u*f+d*h-l*g,e[t+2]=d*x+u*g+l*f-c*h,e[t+3]=u*x-l*h-c*f-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,d=l(n/2),u=l(r/2),h=l(s/2),f=c(n/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=f*u*h+d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h-f*g*x;break;case"YXZ":this._x=f*u*h+d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h+f*g*x;break;case"ZXY":this._x=f*u*h-d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h-f*g*x;break;case"ZYX":this._x=f*u*h-d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h+f*g*x;break;case"YZX":this._x=f*u*h+d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h-f*g*x;break;case"XZY":this._x=f*u*h-d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-d)*g,this._z=(a-r)*g}else if(n>l&&n>h){const g=2*Math.sqrt(1+n-l-h);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+d)/g}else if(l>h){const g=2*Math.sqrt(1+l-n-h);this._w=(s-d)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+h-n-l);this._w=(a-r)/g,this._x=(s+d)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*l+r*d-s*c,this._y=r*u+a*c+s*l-n*d,this._z=s*u+a*d+n*c-r*l,this._w=a*u-n*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let l=a*e._w+n*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,n=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,d=2*(a*r-l*n),u=2*(l*t-s*r),h=2*(s*n-a*t);return this.x=t+c*d+a*h-l*u,this.y=n+c*u+l*d-s*h,this.z=r+c*h+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-n*c,this.z=n*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yo=new B,gd=new $s;class hs{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),ra.subVectors(this.max,xs),Dr.subVectors(e.a,xs),Ir.subVectors(e.b,xs),kr.subVectors(e.c,xs),Ii.subVectors(Ir,Dr),ki.subVectors(kr,Ir),nr.subVectors(Dr,kr);let t=[0,-Ii.z,Ii.y,0,-ki.z,ki.y,0,-nr.z,nr.y,Ii.z,0,-Ii.x,ki.z,0,-ki.x,nr.z,0,-nr.x,-Ii.y,Ii.x,0,-ki.y,ki.x,0,-nr.y,nr.x,0];return!So(t,Dr,Ir,kr,ra)||(t=[1,0,0,0,1,0,0,0,1],!So(t,Dr,Ir,kr,ra))?!1:(sa.crossVectors(Ii,ki),t=[sa.x,sa.y,sa.z],So(t,Dr,Ir,kr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new B,new B,new B,new B,new B,new B,new B,new B],Yn=new B,ia=new hs,Dr=new B,Ir=new B,kr=new B,Ii=new B,ki=new B,nr=new B,xs=new B,ra=new B,sa=new B,ir=new B;function So(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ir.fromArray(i,s);const l=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),c=e.dot(ir),d=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const bp=new hs,_s=new B,Mo=new B;class Ks{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Mo)),this.expandByPoint(_s.copy(e.center).sub(Mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mi=new B,wo=new B,aa=new B,Ui=new B,Eo=new B,oa=new B,To=new B;class so{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(wo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(aa),l=Ui.dot(this.direction),c=-Ui.dot(aa),d=Ui.lengthSq(),u=Math.abs(1-a*a);let h,f,g,x;if(u>0)if(h=a*c-l,f=a*l-c,x=s*u,h>=0)if(f>=-x)if(f<=x){const _=1/u;h*=_,f*=_,g=h*(h+a*f+2*l)+f*(a*h+f+2*c)+d}else f=s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;else f<=-x?(h=Math.max(0,-(-a*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),g=-h*h+f*(f+2*c)+d):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+d):(h=Math.max(0,-(a*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),g=-h*h+f*(f+2*c)+d);else f=a>0?-s:s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(wo).addScaledVector(aa,f),g}intersectSphere(e,t){mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),r=mi.dot(mi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(n=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(n=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,s){Eo.subVectors(t,e),oa.subVectors(n,e),To.crossVectors(Eo,oa);let a=this.direction.dot(To),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ui.subVectors(this.origin,e);const c=l*this.direction.dot(oa.crossVectors(Ui,oa));if(c<0)return null;const d=l*this.direction.dot(Eo.cross(Ui));if(d<0||c+d>a)return null;const u=-l*Ui.dot(To);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m)}set(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=g,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),s=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,g=a*h,x=l*u,_=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=g+x*d,t[5]=f-_*d,t[9]=-l*c,t[2]=_-f*d,t[6]=x+g*d,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,g=c*h,x=d*u,_=d*h;t[0]=f+_*l,t[4]=x*l-g,t[8]=a*d,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=g*l-x,t[6]=_+f*l,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,g=c*h,x=d*u,_=d*h;t[0]=f-_*l,t[4]=-a*h,t[8]=x+g*l,t[1]=g+x*l,t[5]=a*u,t[9]=_-f*l,t[2]=-a*d,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,g=a*h,x=l*u,_=l*h;t[0]=c*u,t[4]=x*d-g,t[8]=f*d+_,t[1]=c*h,t[5]=_*d+f,t[9]=g*d-x,t[2]=-d,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=_-f*h,t[8]=x*h+g,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-d*u,t[6]=g*h+x,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+_,t[5]=a*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=l*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,Sp)}lookAt(e,t,n){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),zi.crossVectors(n,Rn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),zi.crossVectors(n,Rn)),zi.normalize(),la.crossVectors(Rn,zi),r[0]=zi.x,r[4]=la.x,r[8]=Rn.x,r[1]=zi.y,r[5]=la.y,r[9]=Rn.y,r[2]=zi.z,r[6]=la.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],d=n[12],u=n[1],h=n[5],f=n[9],g=n[13],x=n[2],_=n[6],m=n[10],p=n[14],R=n[3],P=n[7],w=n[11],N=n[15],U=r[0],T=r[4],L=r[8],S=r[12],y=r[1],z=r[5],Z=r[9],O=r[13],K=r[2],te=r[6],ie=r[10],ce=r[14],oe=r[3],Me=r[7],Ue=r[11],ve=r[15];return s[0]=a*U+l*y+c*K+d*oe,s[4]=a*T+l*z+c*te+d*Me,s[8]=a*L+l*Z+c*ie+d*Ue,s[12]=a*S+l*O+c*ce+d*ve,s[1]=u*U+h*y+f*K+g*oe,s[5]=u*T+h*z+f*te+g*Me,s[9]=u*L+h*Z+f*ie+g*Ue,s[13]=u*S+h*O+f*ce+g*ve,s[2]=x*U+_*y+m*K+p*oe,s[6]=x*T+_*z+m*te+p*Me,s[10]=x*L+_*Z+m*ie+p*Ue,s[14]=x*S+_*O+m*ce+p*ve,s[3]=R*U+P*y+w*K+N*oe,s[7]=R*T+P*z+w*te+N*Me,s[11]=R*L+P*Z+w*ie+N*Ue,s[15]=R*S+P*O+w*ce+N*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],g=e[14],x=e[3],_=e[7],m=e[11],p=e[15];return x*(+s*c*h-r*d*h-s*l*f+n*d*f+r*l*g-n*c*g)+_*(+t*c*g-t*d*f+s*a*f-r*a*g+r*d*u-s*c*u)+m*(+t*d*h-t*l*g-s*a*h+n*a*g+s*l*u-n*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*a*h-n*a*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],g=e[11],x=e[12],_=e[13],m=e[14],p=e[15],R=h*m*d-_*f*d+_*c*g-l*m*g-h*c*p+l*f*p,P=x*f*d-u*m*d-x*c*g+a*m*g+u*c*p-a*f*p,w=u*_*d-x*h*d+x*l*g-a*_*g-u*l*p+a*h*p,N=x*h*c-u*_*c-x*l*f+a*_*f+u*l*m-a*h*m,U=t*R+n*P+r*w+s*N;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/U;return e[0]=R*T,e[1]=(_*f*s-h*m*s-_*r*g+n*m*g+h*r*p-n*f*p)*T,e[2]=(l*m*s-_*c*s+_*r*d-n*m*d-l*r*p+n*c*p)*T,e[3]=(h*c*s-l*f*s-h*r*d+n*f*d+l*r*g-n*c*g)*T,e[4]=P*T,e[5]=(u*m*s-x*f*s+x*r*g-t*m*g-u*r*p+t*f*p)*T,e[6]=(x*c*s-a*m*s-x*r*d+t*m*d+a*r*p-t*c*p)*T,e[7]=(a*f*s-u*c*s+u*r*d-t*f*d-a*r*g+t*c*g)*T,e[8]=w*T,e[9]=(x*h*s-u*_*s-x*n*g+t*_*g+u*n*p-t*h*p)*T,e[10]=(a*_*s-x*l*s+x*n*d-t*_*d-a*n*p+t*l*p)*T,e[11]=(u*l*s-a*h*s-u*n*d+t*h*d+a*n*g-t*l*g)*T,e[12]=N*T,e[13]=(u*_*r-x*h*r+x*n*f-t*_*f-u*n*m+t*h*m)*T,e[14]=(x*l*r-a*_*r-x*n*c+t*_*c+a*n*m-t*l*m)*T,e[15]=(a*h*r-u*l*r+u*n*c-t*h*c-a*n*f+t*l*f)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,d=s*a,u=s*l;return this.set(d*a+n,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+n,u*c-r*a,0,d*c-r*l,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,d=s+s,u=a+a,h=l+l,f=s*d,g=s*u,x=s*h,_=a*u,m=a*h,p=l*h,R=c*d,P=c*u,w=c*h,N=n.x,U=n.y,T=n.z;return r[0]=(1-(_+p))*N,r[1]=(g+w)*N,r[2]=(x-P)*N,r[3]=0,r[4]=(g-w)*U,r[5]=(1-(f+p))*U,r[6]=(m+R)*U,r[7]=0,r[8]=(x+P)*T,r[9]=(m-R)*T,r[10]=(1-(f+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ur.set(r[0],r[1],r[2]).length();const a=Ur.set(r[4],r[5],r[6]).length(),l=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);const d=1/s,u=1/a,h=1/l;return qn.elements[0]*=d,qn.elements[1]*=d,qn.elements[2]*=d,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,a,l=Mi){const c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let g,x;if(l===Mi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===ja)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=Mi){const c=this.elements,d=1/(t-e),u=1/(n-r),h=1/(a-s),f=(t+e)*d,g=(n+r)*u;let x,_;if(l===Mi)x=(a+s)*h,_=-2*h;else if(l===ja)x=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ur=new B,qn=new Gt,yp=new B(0,0,0),Sp=new B(1,1,1),zi=new B,la=new B,Rn=new B,xd=new Gt,_d=new $s;class hi{constructor(e=0,t=0,n=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mp=0;const vd=new B,zr=new $s,gi=new Gt,ca=new B,vs=new B,wp=new B,Ep=new $s,bd=new B(1,0,0),yd=new B(0,1,0),Sd=new B(0,0,1),Md={type:"added"},Tp={type:"removed"},Fr={type:"childadded",child:null},Ao={type:"childremoved",child:null};class tn extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new B,t=new hi,n=new $s,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new gt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(vs,ca,this.up):gi.lookAt(ca,vs,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(gi),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp),Ao.child=e,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}tn.DEFAULT_UP=new B(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new B,xi=new B,Ro=new B,_i=new B,Nr=new B,Br=new B,wd=new B,Co=new B,Po=new B,Lo=new B,Do=new Ht,Io=new Ht,ko=new Ht;class In{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$n.subVectors(r,t),xi.subVectors(n,t),Ro.subVectors(e,t);const a=$n.dot($n),l=$n.dot(xi),c=$n.dot(Ro),d=xi.dot(xi),u=xi.dot(Ro),h=a*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,g=(d*c-l*u)*f,x=(a*u-l*c)*f;return s.set(1-g-x,x,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,s,a,l,c){return this.getBarycoord(e,t,n,r,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(l,_i.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Do.setScalar(0),Io.setScalar(0),ko.setScalar(0),Do.fromBufferAttribute(e,t),Io.fromBufferAttribute(e,n),ko.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Do,s.x),a.addScaledVector(Io,s.y),a.addScaledVector(ko,s.z),a}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),xi.subVectors(e,t),$n.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return In.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,l;Nr.subVectors(r,n),Br.subVectors(s,n),Co.subVectors(e,n);const c=Nr.dot(Co),d=Br.dot(Co);if(c<=0&&d<=0)return t.copy(n);Po.subVectors(e,r);const u=Nr.dot(Po),h=Br.dot(Po);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Nr,a);Lo.subVectors(e,s);const g=Nr.dot(Lo),x=Br.dot(Lo);if(x>=0&&g<=x)return t.copy(s);const _=g*d-c*x;if(_<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(n).addScaledVector(Br,l);const m=u*x-g*h;if(m<=0&&h-u>=0&&g-x>=0)return wd.subVectors(s,r),l=(h-u)/(h-u+(g-x)),t.copy(r).addScaledVector(wd,l);const p=1/(m+_+f);return a=_*p,l=f*p,t.copy(n).addScaledVector(Nr,a).addScaledVector(Br,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ut.workingColorSpace){if(e=Cc(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Uo(a,s,e+1/3),this.g=Uo(a,s,e),this.b=Uo(a,s,e-1/3)}return Ut.toWorkingColorSpace(this,r),this}setStyle(e,t=Kt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const n=oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Ut.fromWorkingColorSpace(mn.copy(this),e),Math.round(Ct(mn.r*255,0,255))*65536+Math.round(Ct(mn.g*255,0,255))*256+Math.round(Ct(mn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(mn.copy(this),t);const n=mn.r,r=mn.g,s=mn.b,a=Math.max(n,r,s),l=Math.min(n,r,s);let c,d;const u=(l+a)/2;if(l===a)c=0,d=0;else{const h=a-l;switch(d=u<=.5?h/(a+l):h/(2-a-l),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Kt){Ut.fromWorkingColorSpace(mn.copy(this),e);const t=mn.r,n=mn.g,r=mn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(da);const n=Ds(Fi.h,da.h,t),r=Ds(Fi.s,da.s,t),s=Ds(Fi.l,da.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Ke;Ke.NAMES=oh;let Ap=0;class Qi extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Qr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=El,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==El&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qt extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new B,ua=new pt;let Rp=0;class Wn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}}class lh extends Wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ch extends Wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends Wn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Cp=0;const Bn=new Gt,zo=new tn,Or=new B,Cn=new hs,bs=new hs,ln=new B;class un extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sh(e)?ch:lh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];bs.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Cn.min,bs.min),Cn.expandByPoint(ln),ln.addVectors(Cn.max,bs.max),Cn.expandByPoint(ln)):(Cn.expandByPoint(bs.min),Cn.expandByPoint(bs.max))}Cn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)ln.fromBufferAttribute(l,d),c&&(Or.fromBufferAttribute(e,d),ln.add(Or)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let L=0;L<n.count;L++)l[L]=new B,c[L]=new B;const d=new B,u=new B,h=new B,f=new pt,g=new pt,x=new pt,_=new B,m=new B;function p(L,S,y){d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,L),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,y),u.sub(d),h.sub(d),g.sub(f),x.sub(f);const z=1/(g.x*x.y-x.x*g.y);isFinite(z)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(z),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(z),l[L].add(_),l[S].add(_),l[y].add(_),c[L].add(m),c[S].add(m),c[y].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let L=0,S=R.length;L<S;++L){const y=R[L],z=y.start,Z=y.count;for(let O=z,K=z+Z;O<K;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const P=new B,w=new B,N=new B,U=new B;function T(L){N.fromBufferAttribute(r,L),U.copy(N);const S=l[L];P.copy(S),P.sub(N.multiplyScalar(N.dot(S))).normalize(),w.crossVectors(U,S);const z=w.dot(c[L])<0?-1:1;a.setXYZW(L,P.x,P.y,P.z,z)}for(let L=0,S=R.length;L<S;++L){const y=R[L],z=y.start,Z=y.count;for(let O=z,K=z+Z;O<K;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const r=new B,s=new B,a=new B,l=new B,c=new B,d=new B,u=new B,h=new B;if(e)for(let f=0,g=e.count;f<g;f+=3){const x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,m),l.add(u),c.add(u),d.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let g=0,x=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?g=c[_]*l.data.stride+l.offset:g=c[_]*u;for(let p=0;p<u;p++)f[x++]=d[g++]}return new Wn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,n=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,n);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],g=e(f,n);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const d=n[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const g=d[h];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ed=new Gt,rr=new so,ha=new Ks,Td=new B,fa=new B,pa=new B,ma=new B,Fo=new B,ga=new B,Ad=new B,xa=new B;class yt extends tn{constructor(e=new un,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){ga.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(Fo.fromBufferAttribute(h,e),a?ga.addScaledVector(Fo,u):ga.addScaledVector(Fo.sub(t),u))}t.add(ga)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(ha.containsPoint(rr.origin)===!1&&(rr.intersectSphere(ha,Td)===null||rr.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(Ed.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){const m=f[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),P=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,N=P;w<N;w+=3){const U=l.getX(w),T=l.getX(w+1),L=l.getX(w+2);r=_a(this,p,e,n,d,u,h,U,T,L),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=l.getX(m),P=l.getX(m+1),w=l.getX(m+2);r=_a(this,a,e,n,d,u,h,R,P,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){const m=f[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),P=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,N=P;w<N;w+=3){const U=w,T=w+1,L=w+2;r=_a(this,p,e,n,d,u,h,U,T,L),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=m,P=m+1,w=m+2;r=_a(this,a,e,n,d,u,h,R,P,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Pp(i,e,t,n,r,s,a,l){let c;if(e.side===Mn?c=n.intersectTriangle(a,s,r,!0,l):c=n.intersectTriangle(r,s,a,e.side===Ki,l),c===null)return null;xa.copy(l),xa.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(xa);return d<t.near||d>t.far?null:{distance:d,point:xa.clone(),object:i}}function _a(i,e,t,n,r,s,a,l,c,d){i.getVertexPosition(l,fa),i.getVertexPosition(c,pa),i.getVertexPosition(d,ma);const u=Pp(i,e,t,n,fa,pa,ma,Ad);if(u){const h=new B;In.getBarycoord(Ad,fa,pa,ma,h),r&&(u.uv=In.getInterpolatedAttribute(r,l,c,d,h,new pt)),s&&(u.uv1=In.getInterpolatedAttribute(s,l,c,d,h,new pt)),a&&(u.normal=In.getInterpolatedAttribute(a,l,c,d,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new B,materialIndex:0};In.getNormal(fa,pa,ma,f.normal),u.face=f,u.barycoord=h}return u}class Li extends un{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],d=[],u=[],h=[];let f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function x(_,m,p,R,P,w,N,U,T,L,S){const y=w/T,z=N/L,Z=w/2,O=N/2,K=U/2,te=T+1,ie=L+1;let ce=0,oe=0;const Me=new B;for(let Ue=0;Ue<ie;Ue++){const ve=Ue*z-O;for(let Le=0;Le<te;Le++){const ct=Le*y-Z;Me[_]=ct*R,Me[m]=ve*P,Me[p]=K,d.push(Me.x,Me.y,Me.z),Me[_]=0,Me[m]=0,Me[p]=U>0?1:-1,u.push(Me.x,Me.y,Me.z),h.push(Le/T),h.push(1-Ue/L),ce+=1}}for(let Ue=0;Ue<L;Ue++)for(let ve=0;ve<T;ve++){const Le=f+ve+te*Ue,ct=f+ve+te*(Ue+1),ue=f+(ve+1)+te*(Ue+1),Ee=f+(ve+1)+te*Ue;c.push(Le,ct,Ee),c.push(ct,ue,Ee),oe+=6}l.addGroup(g,oe,S),g+=oe,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Sn(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const r in n)e[r]=n[r]}return e}function Lp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Dp={clone:cs,merge:Sn};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class uh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new B,Rd=new pt,Cd=new pt;class Dn extends uh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Cd),t.subVectors(Cd,Rd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hr=-90,Xr=1;class Up extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Hr,Xr,e,t);r.layers=this.layers,this.add(r);const s=new Dn(Hr,Xr,e,t);s.layers=this.layers,this.add(s);const a=new Dn(Hr,Xr,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Hr,Xr,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Hr,Xr,e,t);c.layers=this.layers,this.add(c);const d=new Dn(Hr,Xr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,c]=t;for(const d of t)this.remove(d);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class hh extends vn{constructor(e=[],t=as,n,r,s,a,l,c,d,u){super(e,t,n,r,s,a,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zp extends Ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Li(5,5,5),s=new ji({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Yi});s.uniforms.tEquirect.value=t;const a=new yt(r,s),l=t.minFilter;return t.minFilter===gr&&(t.minFilter=_n),new Up(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Rt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(d,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,x=.005;d.inputState.pinching&&f>g+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=g-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new Dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Np extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const yn=new B;class Ja{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ja(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qa extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gr;const ys=new B,Vr=new B,Wr=new B,Zr=new pt,Ss=new pt,fh=new Gt,va=new B,Ms=new B,ba=new B,Pd=new pt,Bo=new pt,Ld=new pt;class Xs extends tn{constructor(e=new Qa){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new un;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bp(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new Ja(n,3,0,!1)),Gr.setAttribute("uv",new Ja(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new pt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),fh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Wr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;ya(va.set(-.5,-.5,0),Wr,a,Vr,r,s),ya(Ms.set(.5,-.5,0),Wr,a,Vr,r,s),ya(ba.set(.5,.5,0),Wr,a,Vr,r,s),Pd.set(0,0),Bo.set(1,0),Ld.set(1,1);let l=e.ray.intersectTriangle(va,Ms,ba,!1,ys);if(l===null&&(ya(Ms.set(-.5,.5,0),Wr,a,Vr,r,s),Bo.set(0,1),l=e.ray.intersectTriangle(va,ba,Ms,!1,ys),l===null))return;const c=e.ray.origin.distanceTo(ys);c<e.near||c>e.far||t.push({distance:c,point:ys.clone(),uv:In.getInterpolation(ys,va,Ms,ba,Pd,Bo,Ld,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ya(i,e,t,n,r,s){Zr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ss.x=s*Zr.x-r*Zr.y,Ss.y=r*Zr.x+s*Zr.y):Ss.copy(Zr),i.copy(e),i.x+=Ss.x,i.y+=Ss.y,i.applyMatrix4(fh)}const Oo=new B,Op=new B,Hp=new gt;class cr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Oo.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hp.getNormalMatrix(e),r=this.coplanarPoint(Oo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new Ks,Sa=new B;class Ic{constructor(e=new cr,t=new cr,n=new cr,r=new cr,s=new cr,a=new cr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi){const n=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],g=r[8],x=r[9],_=r[10],m=r[11],p=r[12],R=r[13],P=r[14],w=r[15];if(n[0].setComponents(c-s,f-d,m-g,w-p).normalize(),n[1].setComponents(c+s,f+d,m+g,w+p).normalize(),n[2].setComponents(c+a,f+u,m+x,w+R).normalize(),n[3].setComponents(c-a,f-u,m-x,w-R).normalize(),n[4].setComponents(c-l,f-h,m-_,w-P).normalize(),t===Mi)n[5].setComponents(c+l,f+h,m+_,w+P).normalize();else if(t===ja)n[5].setComponents(l,h,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Sa.x=r.normal.x>0?e.max.x:e.min.x,Sa.y=r.normal.y>0?e.max.y:e.min.y,Sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const eo=new B,to=new B,Dd=new Gt,ws=new so,Ma=new Ks,Ho=new B,Id=new B;class Xp extends tn{constructor(e=new un,t=new kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)eo.fromBufferAttribute(t,r-1),to.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=eo.distanceTo(to);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;Dd.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Dd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const g=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=u.getX(_),R=u.getX(_+1),P=wa(this,e,ws,c,p,R,_);P&&t.push(P)}if(this.isLineLoop){const _=u.getX(x-1),m=u.getX(g),p=wa(this,e,ws,c,_,m,x-1);p&&t.push(p)}}else{const g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=wa(this,e,ws,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=wa(this,e,ws,c,x-1,g,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function wa(i,e,t,n,r,s,a){const l=i.geometry.attributes.position;if(eo.fromBufferAttribute(l,r),to.fromBufferAttribute(l,s),t.distanceSqToSegment(eo,to,Ho,Id)>n)return;Ho.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Ho);if(!(d<e.near||d>e.far))return{distance:d,point:Id.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const kd=new B,Ud=new B;class ph extends Xp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)kd.fromBufferAttribute(t,r),Ud.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+kd.distanceTo(Ud);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mh extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zd=new Gt,lc=new so,Ea=new Ks,Ta=new B;class Gp extends tn{constructor(e=new un,t=new mh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;zd.copy(r).invert(),lc.copy(e.ray).applyMatrix4(zd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,_=g;x<_;x++){const m=d.getX(x);Ta.fromBufferAttribute(h,m),Fd(Ta,m,c,r,e,t,this)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,_=g;x<_;x++)Ta.fromBufferAttribute(h,x),Fd(Ta,x,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Fd(i,e,t,n,r,s,a){const l=lc.distanceSqToPoint(i);if(l<t){const c=new B;lc.closestPointToPoint(i,c),c.applyMatrix4(n);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Mr extends vn{constructor(e,t,n,r,s,a,l,c,d){super(e,t,n,r,s,a,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends vn{constructor(e,t,n=Tr,r,s,a,l=si,c=si,d,u=Ns){if(u!==Ns&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,l,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Uc extends un{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],l=[],c=[],d=new B,u=new pt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=n+h/t*r;d.x=e*Math.cos(g),d.y=e*Math.sin(g),a.push(d.x,d.y,d.z),l.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class js extends un{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],g=[];let x=0;const _=[],m=n/2;let p=0;R(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(g,2));function R(){const w=new B,N=new B;let U=0;const T=(t-e)/n;for(let L=0;L<=s;L++){const S=[],y=L/s,z=y*(t-e)+e;for(let Z=0;Z<=r;Z++){const O=Z/r,K=O*c+l,te=Math.sin(K),ie=Math.cos(K);N.x=z*te,N.y=-y*n+m,N.z=z*ie,h.push(N.x,N.y,N.z),w.set(te,T,ie).normalize(),f.push(w.x,w.y,w.z),g.push(O,1-y),S.push(x++)}_.push(S)}for(let L=0;L<r;L++)for(let S=0;S<s;S++){const y=_[S][L],z=_[S+1][L],Z=_[S+1][L+1],O=_[S][L+1];(e>0||S!==0)&&(u.push(y,z,O),U+=3),(t>0||S!==s-1)&&(u.push(z,Z,O),U+=3)}d.addGroup(p,U,0),p+=U}function P(w){const N=x,U=new pt,T=new B;let L=0;const S=w===!0?e:t,y=w===!0?1:-1;for(let Z=1;Z<=r;Z++)h.push(0,m*y,0),f.push(0,y,0),g.push(.5,.5),x++;const z=x;for(let Z=0;Z<=r;Z++){const K=Z/r*c+l,te=Math.cos(K),ie=Math.sin(K);T.x=S*ie,T.y=m*y,T.z=S*te,h.push(T.x,T.y,T.z),f.push(0,y,0),U.x=te*.5+.5,U.y=ie*.5*y+.5,g.push(U.x,U.y),x++}for(let Z=0;Z<r;Z++){const O=N+Z,K=z+Z;w===!0?u.push(K,K+1,O):u.push(K+1,K,O),L+=3}d.addGroup(p,L,w===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zc extends js{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,n,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new zc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fc extends un{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];l(r),d(n),u(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(R){const P=new B,w=new B,N=new B;for(let U=0;U<t.length;U+=3)g(t[U+0],P),g(t[U+1],w),g(t[U+2],N),c(P,w,N,R)}function c(R,P,w,N){const U=N+1,T=[];for(let L=0;L<=U;L++){T[L]=[];const S=R.clone().lerp(w,L/U),y=P.clone().lerp(w,L/U),z=U-L;for(let Z=0;Z<=z;Z++)Z===0&&L===U?T[L][Z]=S:T[L][Z]=S.clone().lerp(y,Z/z)}for(let L=0;L<U;L++)for(let S=0;S<2*(U-L)-1;S++){const y=Math.floor(S/2);S%2===0?(f(T[L][y+1]),f(T[L+1][y]),f(T[L][y])):(f(T[L][y+1]),f(T[L+1][y+1]),f(T[L+1][y]))}}function d(R){const P=new B;for(let w=0;w<s.length;w+=3)P.x=s[w+0],P.y=s[w+1],P.z=s[w+2],P.normalize().multiplyScalar(R),s[w+0]=P.x,s[w+1]=P.y,s[w+2]=P.z}function u(){const R=new B;for(let P=0;P<s.length;P+=3){R.x=s[P+0],R.y=s[P+1],R.z=s[P+2];const w=m(R)/2/Math.PI+.5,N=p(R)/Math.PI+.5;a.push(w,1-N)}x(),h()}function h(){for(let R=0;R<a.length;R+=6){const P=a[R+0],w=a[R+2],N=a[R+4],U=Math.max(P,w,N),T=Math.min(P,w,N);U>.9&&T<.1&&(P<.2&&(a[R+0]+=1),w<.2&&(a[R+2]+=1),N<.2&&(a[R+4]+=1))}}function f(R){s.push(R.x,R.y,R.z)}function g(R,P){const w=R*3;P.x=e[w+0],P.y=e[w+1],P.z=e[w+2]}function x(){const R=new B,P=new B,w=new B,N=new B,U=new pt,T=new pt,L=new pt;for(let S=0,y=0;S<s.length;S+=9,y+=6){R.set(s[S+0],s[S+1],s[S+2]),P.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),U.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),L.set(a[y+4],a[y+5]),N.copy(R).add(P).add(w).divideScalar(3);const z=m(N);_(U,y+0,R,z),_(T,y+2,P,z),_(L,y+4,w,z)}}function _(R,P,w,N){N<0&&R.x===1&&(a[P]=R.x-1),w.x===0&&w.z===0&&(a[P]=N/2/Math.PI+.5)}function m(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.vertices,e.indices,e.radius,e.details)}}class Js extends Fc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Js(e.radius,e.detail)}}const Aa=new B,Ra=new B,Xo=new B,Ca=new In;class Vp extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(es*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},g=[];for(let x=0;x<c;x+=3){a?(d[0]=a.getX(x),d[1]=a.getX(x+1),d[2]=a.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:_,b:m,c:p}=Ca;if(_.fromBufferAttribute(l,d[0]),m.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),Ca.getNormal(Xo),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let R=0;R<3;R++){const P=(R+1)%3,w=h[R],N=h[P],U=Ca[u[R]],T=Ca[u[P]],L=`${w}_${N}`,S=`${N}_${w}`;S in f&&f[S]?(Xo.dot(f[S].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(T.x,T.y,T.z)),f[S]=null):L in f||(f[L]={index0:d[R],index1:d[P],normal:Xo.clone()})}}for(const x in f)if(f[x]){const{index0:_,index1:m}=f[x];Aa.fromBufferAttribute(l,_),Ra.fromBufferAttribute(l,m),g.push(Aa.x,Aa.y,Aa.z),g.push(Ra.x,Ra.y,Ra.z)}this.setAttribute("position",new Xt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class fi extends un{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,g=[],x=[],_=[],m=[];for(let p=0;p<u;p++){const R=p*f-a;for(let P=0;P<d;P++){const w=P*h-s;x.push(w,-R,0),_.push(0,0,1),m.push(P/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<l;R++){const P=R+d*p,w=R+d*(p+1),N=R+1+d*(p+1),U=R+1+d*p;g.push(P,w,U),g.push(w,N,U)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qs extends un{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let h=e;const f=(t-e)/r,g=new B,x=new pt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;g.x=h*Math.cos(p),g.y=h*Math.sin(p),c.push(g.x,g.y,g.z),d.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const R=p+m,P=R,w=R+n+1,N=R+n+2,U=R+1;l.push(P,w,U),l.push(w,N,U)}}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ea extends un{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+l,Math.PI);let d=0;const u=[],h=new B,f=new B,g=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){const R=[],P=p/n;let w=0;p===0&&a===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let N=0;N<=t;N++){const U=N/t;h.x=-e*Math.cos(r+U*s)*Math.sin(a+P*l),h.y=e*Math.cos(a+P*l),h.z=e*Math.sin(r+U*s)*Math.sin(a+P*l),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(U+w,1-P),R.push(d++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<t;R++){const P=u[p][R+1],w=u[p][R],N=u[p+1][R],U=u[p+1][R+1];(p!==0||a>0)&&g.push(P,w,U),(p!==n-1||c<Math.PI)&&g.push(w,N,U)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $r extends un{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],l=[],c=[],d=[],u=new B,h=new B,f=new B;for(let g=0;g<=n;g++)for(let x=0;x<=r;x++){const _=x/r*s,m=g/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),d.push(x/r),d.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=r;x++){const _=(r+1)*g+x-1,m=(r+1)*(g-1)+x-1,p=(r+1)*(g-1)+x,R=(r+1)*g+x;a.push(_,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class di extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wp extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zp extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yp{constructor(e,t,n){const r=this;let s=!1,a=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,l),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const g=d[h],x=d[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}}const qp=new Yp;class Nc{constructor(e){this.manager=e!==void 0?e:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";class $p extends Nc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Nd.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const l=Hs("img");function c(){u(),Nd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class xh extends Nc{constructor(e){super(e)}load(e,t,n,r){const s=new vn,a=new $p(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Bc extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Kp extends Bc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Go=new Gt,Bd=new B,Od=new B;class _h{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hd=new Gt,Es=new B,Vo=new B;class jp extends _h{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),n.position.copy(Es),Vo.copy(n.position),Vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vo),n.updateMatrixWorld(),r.makeTranslation(-Es.x,-Es.y,-Es.z),Hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd)}}class Pa extends Bc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vh extends uh{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jp extends _h{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qp extends Bc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Jp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class e0 extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Xd=new Gt;class t0{constructor(e,t,n=0,r=1/0){this.ray=new so(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(Gd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)cc(e[r],this,n,t);return n.sort(Gd),n}}function Gd(i,e){return i.distance-e.distance}function cc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,l=s.length;a<l;a++)cc(s[a],e,t,!0)}}function Vd(i,e,t,n){const r=n0(n);switch(t){case Ku:return i*e;case Ju:return i*e;case Qu:return i*e*2;case eh:return i*e/r.components*r.byteLength;case Tc:return i*e/r.components*r.byteLength;case th:return i*e*2/r.components*r.byteLength;case Ac:return i*e*2/r.components*r.byteLength;case ju:return i*e*3/r.components*r.byteLength;case ni:return i*e*4/r.components*r.byteLength;case Rc:return i*e*4/r.components*r.byteLength;case Ba:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Nl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ga:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nh:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n0(i){switch(i){case Ci:case Yu:return{byteLength:1,components:1};case zs:case qu:case qs:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case Tr:case Mc:case Si:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function i0(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort((g,x)=>g.start-x.start);let f=0;for(let g=1;g<h.length;g++){const x=h[f],_=h[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){const _=h[g];i.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:a}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:r0,alphahash_pars_fragment:s0,alphamap_fragment:a0,alphamap_pars_fragment:o0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:d0,aomap_pars_fragment:u0,batching_pars_vertex:h0,batching_vertex:f0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:_0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:S0,color_fragment:M0,color_pars_fragment:w0,color_pars_vertex:E0,color_vertex:T0,common:A0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:I0,colorspace_fragment:k0,colorspace_pars_fragment:U0,envmap_fragment:z0,envmap_common_pars_fragment:F0,envmap_pars_fragment:N0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:K0,envmap_vertex:O0,fog_vertex:H0,fog_pars_vertex:X0,fog_fragment:G0,fog_pars_fragment:V0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:Z0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:q0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:J0,lights_phong_fragment:Q0,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:dm,map_pars_fragment:um,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:bm,normal_fragment_begin:ym,normal_fragment_maps:Sm,normal_pars_fragment:Mm,normal_pars_vertex:wm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Im,project_vertex:km,dithering_fragment:Um,dithering_pars_fragment:zm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Om,shadowmap_vertex:Hm,shadowmask_pars_fragment:Xm,skinbase_vertex:Gm,skinning_pars_vertex:Vm,skinning_vertex:Wm,skinnormal_vertex:Zm,specularmap_fragment:Ym,specularmap_pars_fragment:qm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:ag,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:dg,distanceRGBA_vert:ug,distanceRGBA_frag:hg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:bg,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:Mg,meshnormal_frag:wg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ig,shadow_frag:kg,sprite_vert:Ug,sprite_frag:zg},ke={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ci={basic:{uniforms:Sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Sn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Sn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Sn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ke(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Sn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Sn([ke.points,ke.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Sn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Sn([ke.common,ke.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Sn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Sn([ke.sprite,ke.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Sn([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Sn([ke.lights,ke.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ci.physical={uniforms:Sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const La={r:0,b:0,g:0},ar=new hi,Fg=new Gt;function Ng(i,e,t,n,r,s,a){const l=new Ke(0);let c=s===!0?0:1,d,u,h=null,f=0,g=null;function x(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?t:e).get(w)),w}function _(P){let w=!1;const N=x(P);N===null?p(l,c):N&&N.isColor&&(p(N,1),w=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(P,w){const N=x(w);N&&(N.isCubeTexture||N.mapping===ro)?(u===void 0&&(u=new yt(new Li(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:cs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ar.copy(w.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),u.material.uniforms.envMap.value=N,u.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(ar)),u.material.toneMapped=Ut.getTransfer(N.colorSpace)!==Ot,(h!==N||f!==N.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=N,f=N.version,g=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):N&&N.isTexture&&(d===void 0&&(d=new yt(new fi(2,2),new ji({name:"BackgroundMaterial",uniforms:cs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=N,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ut.getTransfer(N.colorSpace)!==Ot,N.matrixAutoUpdate===!0&&N.updateMatrix(),d.material.uniforms.uvTransform.value.copy(N.matrix),(h!==N||f!==N.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,h=N,f=N.version,g=i.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null))}function p(P,w){P.getRGB(La,dh(i)),n.buffers.color.setClear(La.r,La.g,La.b,w,a)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(P,w=1){l.set(P),c=w,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,p(l,c)},render:_,addToRenderList:m,dispose:R}}function Bg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function l(y,z,Z,O,K){let te=!1;const ie=h(O,Z,z);s!==ie&&(s=ie,d(s.object)),te=g(y,O,Z,K),te&&x(y,O,Z,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,w(y,z,Z,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return i.createVertexArray()}function d(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,z,Z){const O=Z.wireframe===!0;let K=n[y.id];K===void 0&&(K={},n[y.id]=K);let te=K[z.id];te===void 0&&(te={},K[z.id]=te);let ie=te[O];return ie===void 0&&(ie=f(c()),te[O]=ie),ie}function f(y){const z=[],Z=[],O=[];for(let K=0;K<t;K++)z[K]=0,Z[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:O,object:y,attributes:{},index:null}}function g(y,z,Z,O){const K=s.attributes,te=z.attributes;let ie=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){const Ue=K[oe];let ve=te[oe];if(ve===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(ve=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(ve=y.instanceColor)),Ue===void 0||Ue.attribute!==ve||ve&&Ue.data!==ve.data)return!0;ie++}return s.attributesNum!==ie||s.index!==O}function x(y,z,Z,O){const K={},te=z.attributes;let ie=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){let Ue=te[oe];Ue===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(Ue=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(Ue=y.instanceColor));const ve={};ve.attribute=Ue,Ue&&Ue.data&&(ve.data=Ue.data),K[oe]=ve,ie++}s.attributes=K,s.attributesNum=ie,s.index=O}function _(){const y=s.newAttributes;for(let z=0,Z=y.length;z<Z;z++)y[z]=0}function m(y){p(y,0)}function p(y,z){const Z=s.newAttributes,O=s.enabledAttributes,K=s.attributeDivisors;Z[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),K[y]!==z&&(i.vertexAttribDivisor(y,z),K[y]=z)}function R(){const y=s.newAttributes,z=s.enabledAttributes;for(let Z=0,O=z.length;Z<O;Z++)z[Z]!==y[Z]&&(i.disableVertexAttribArray(Z),z[Z]=0)}function P(y,z,Z,O,K,te,ie){ie===!0?i.vertexAttribIPointer(y,z,Z,K,te):i.vertexAttribPointer(y,z,Z,O,K,te)}function w(y,z,Z,O){_();const K=O.attributes,te=Z.getAttributes(),ie=z.defaultAttributeValues;for(const ce in te){const oe=te[ce];if(oe.location>=0){let Me=K[ce];if(Me===void 0&&(ce==="instanceMatrix"&&y.instanceMatrix&&(Me=y.instanceMatrix),ce==="instanceColor"&&y.instanceColor&&(Me=y.instanceColor)),Me!==void 0){const Ue=Me.normalized,ve=Me.itemSize,Le=e.get(Me);if(Le===void 0)continue;const ct=Le.buffer,ue=Le.type,Ee=Le.bytesPerElement,Ie=ue===i.INT||ue===i.UNSIGNED_INT||Me.gpuType===Mc;if(Me.isInterleavedBufferAttribute){const Pe=Me.data,Ce=Pe.stride,Oe=Me.offset;if(Pe.isInstancedInterleavedBuffer){for(let ze=0;ze<oe.locationSize;ze++)p(oe.location+ze,Pe.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let ze=0;ze<oe.locationSize;ze++)m(oe.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let ze=0;ze<oe.locationSize;ze++)P(oe.location+ze,ve/oe.locationSize,ue,Ue,Ce*Ee,(Oe+ve/oe.locationSize*ze)*Ee,Ie)}else{if(Me.isInstancedBufferAttribute){for(let Pe=0;Pe<oe.locationSize;Pe++)p(oe.location+Pe,Me.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Pe=0;Pe<oe.locationSize;Pe++)m(oe.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Pe=0;Pe<oe.locationSize;Pe++)P(oe.location+Pe,ve/oe.locationSize,ue,Ue,ve*Ee,ve/oe.locationSize*Pe*Ee,Ie)}}else if(ie!==void 0){const Ue=ie[ce];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(oe.location,Ue);break;case 3:i.vertexAttrib3fv(oe.location,Ue);break;case 4:i.vertexAttrib4fv(oe.location,Ue);break;default:i.vertexAttrib1fv(oe.location,Ue)}}}}R()}function N(){L();for(const y in n){const z=n[y];for(const Z in z){const O=z[Z];for(const K in O)u(O[K].object),delete O[K];delete z[Z]}delete n[y]}}function U(y){if(n[y.id]===void 0)return;const z=n[y.id];for(const Z in z){const O=z[Z];for(const K in O)u(O[K].object),delete O[K];delete z[Z]}delete n[y.id]}function T(y){for(const z in n){const Z=n[z];if(Z[y.id]===void 0)continue;const O=Z[y.id];for(const K in O)u(O[K].object),delete O[K];delete Z[y.id]}}function L(){S(),a=!0,s!==r&&(s=r,d(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:L,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:U,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:R}}function Og(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,h){h!==0&&(i.drawArraysInstanced(n,d,u,h),t.update(u,n,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];t.update(g,n,1)}function c(d,u,h,f){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d.length;x++)a(d[x],u[x],f[x]);else{g.multiDrawArraysInstancedWEBGL(n,d,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Hg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(T){const L=T===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Si&&!L)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:N,maxSamples:U}}function Xg(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new cr,l=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||n!==0||r;return r=f,n=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){const x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):d();else{const R=s?0:n,P=R*4;let w=p.clippingState||null;c.value=w,w=u(x,f,P,g);for(let N=0;N!==P;++N)w[N]=t[N];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,g,x){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,x!==!0||m===null){const p=g+_*4,R=f.matrixWorldInverse;l.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,w=g;P!==_;++P,w+=4)a.copy(h[P]).applyMatrix4(R,l),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Gg(i){let e=new WeakMap;function t(a,l){return l===Il?a.mapping=as:l===kl&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===Il||l===kl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const d=new zp(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Kr=4,Wd=[.125,.215,.35,.446,.526,.582],hr=20,Wo=new vh,Zd=new Ke;let Zo=null,Yo=0,qo=0,$o=!1;const dr=(1+Math.sqrt(5))/2,Yr=1/dr,Yd=[new B(-dr,Yr,0),new B(dr,Yr,0),new B(-Yr,0,dr),new B(Yr,0,dr),new B(0,dr,-Yr),new B(0,dr,Yr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Vg=new B;class qd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:l=Vg}=s;Zo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Yo,qo),this._renderer.xr.enabled=$o,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:qs,format:ni,colorSpace:ls,depthBuffer:!1},r=$d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(s)),this._blurMaterial=Zg(s,e,t)}return r}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Wo)}_sceneToCubeUV(e,t,n,r,s){const c=new Dn(90,1,t,n),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,g=h.toneMapping;h.getClearColor(Zd),h.toneMapping=qi,h.autoClear=!1;const x=new qt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),_=new yt(new Li,x);let m=!1;const p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,m=!0):(x.color.copy(Zd),m=!0);for(let R=0;R<6;R++){const P=R%3;P===0?(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[R],s.y,s.z)):P===1?(c.up.set(0,0,d[R]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[R],s.z)):(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[R]));const w=this._cubeSize;Da(r,P*w,R>2?w:0,w,w),h.setRenderTarget(r),m&&h.render(_,c),h.render(e,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=g,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===as||e.mapping===os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Da(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Wo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Yd[(r-s-1)%Yd.length];this._blur(e,s-1,s,a,l)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,l){const c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new yt(this._lodPlanes[r],d),f=d.uniforms,g=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*hr-1),_=s/x,m=isFinite(s)?1+Math.floor(u*_):hr;m>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);const p=[];let R=0;for(let T=0;T<hr;++T){const L=T/_,S=Math.exp(-L*L/2);p.push(S),T===0?R+=S:T<m&&(R+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/R;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:P}=this;f.dTheta.value=x,f.mipInt.value=P-n;const w=this._sizeLods[r],N=3*w*(r>P-Kr?r-P+Kr:0),U=4*(this._cubeSize-w);Da(t,N,U,3*w,2*w),c.setRenderTarget(t),c.render(h,Wo)}}function Wg(i){const e=[],t=[],n=[];let r=i;const s=i-Kr+1+Wd.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);t.push(l);let c=1/l;a>i-Kr?c=Wd[a-i+Kr-1]:a===0&&(c=0),n.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,x=6,_=3,m=2,p=1,R=new Float32Array(_*x*g),P=new Float32Array(m*x*g),w=new Float32Array(p*x*g);for(let U=0;U<g;U++){const T=U%3*2/3-1,L=U>2?0:-1,S=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];R.set(S,_*x*U),P.set(f,m*x*U);const y=[U,U,U,U,U,U];w.set(y,p*x*U)}const N=new un;N.setAttribute("position",new Wn(R,_)),N.setAttribute("uv",new Wn(P,m)),N.setAttribute("faceIndex",new Wn(w,p)),e.push(N),r>Kr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $d(i,e,t){const n=new Ar(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Zg(i,e,t){const n=new Float32Array(hr),r=new B(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Kd(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function jd(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function Yg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const c=l.mapping,d=c===Il||c===kl,u=c===as||c===os;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new qd(i)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const g=l.image;return d&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new qd(i)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function qg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Va("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $g(i,e,t,n){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete r[f.id];const g=s.get(f);g&&(e.remove(g),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER)}function d(h){const f=[],g=h.index,x=h.attributes.position;let _=0;if(g!==null){const R=g.array;_=g.version;for(let P=0,w=R.length;P<w;P+=3){const N=R[P+0],U=R[P+1],T=R[P+2];f.push(N,U,U,T,T,N)}}else if(x!==void 0){const R=x.array;_=x.version;for(let P=0,w=R.length/3-1;P<w;P+=3){const N=P+0,U=P+1,T=P+2;f.push(N,U,U,T,T,N)}}else return;const m=new(sh(f)?ch:lh)(f,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const g=h.index;g!==null&&f.version<g.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Kg(i,e,t){let n;function r(f){n=f}let s,a;function l(f){s=f.type,a=f.bytesPerElement}function c(f,g){i.drawElements(n,g,s,f*a),t.update(g,n,1)}function d(f,g,x){x!==0&&(i.drawElementsInstanced(n,g,s,f*a,x),t.update(g,n,x))}function u(f,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,f,0,x);let m=0;for(let p=0;p<x;p++)m+=g[p];t.update(m,n,1)}function h(f,g,x,_){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)d(f[p]/a,g[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,g,0,s,f,0,_,0,x);let p=0;for(let R=0;R<x;R++)p+=g[R]*_[R];t.update(p,n,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Jg(i,e,t){const n=new WeakMap,r=new Ht;function s(a,l,c){const d=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==h){let y=function(){L.dispose(),n.delete(l),l.removeEventListener("dispose",y)};var g=y;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],P=l.morphAttributes.color||[];let w=0;x===!0&&(w=1),_===!0&&(w=2),m===!0&&(w=3);let N=l.attributes.position.count*w,U=1;N>e.maxTextureSize&&(U=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const T=new Float32Array(N*U*4*h),L=new ah(T,N,U,h);L.type=Si,L.needsUpdate=!0;const S=w*4;for(let z=0;z<h;z++){const Z=p[z],O=R[z],K=P[z],te=N*U*4*z;for(let ie=0;ie<Z.count;ie++){const ce=ie*S;x===!0&&(r.fromBufferAttribute(Z,ie),T[te+ce+0]=r.x,T[te+ce+1]=r.y,T[te+ce+2]=r.z,T[te+ce+3]=0),_===!0&&(r.fromBufferAttribute(O,ie),T[te+ce+4]=r.x,T[te+ce+5]=r.y,T[te+ce+6]=r.z,T[te+ce+7]=0),m===!0&&(r.fromBufferAttribute(K,ie),T[te+ce+8]=r.x,T[te+ce+9]=r.y,T[te+ce+10]=r.z,T[te+ce+11]=K.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new pt(N,U)},n.set(l,f),l.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<d.length;m++)x+=d[m];const _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Qg(i,e,t,n){let r=new WeakMap;function s(c){const d=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}const yh=new vn,Jd=new gh(1,1),Sh=new ah,Mh=new vp,wh=new hh,Qd=[],eu=[],tu=new Float32Array(16),nu=new Float32Array(9),iu=new Float32Array(4);function fs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Qd[r];if(s===void 0&&(s=new Float32Array(r),Qd[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=eu[e];t===void 0&&(t=new Int32Array(e),eu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ex(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;iu.set(n),i.uniformMatrix2fv(this.addr,!1,iu),on(t,n)}}function sx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;nu.set(n),i.uniformMatrix3fv(this.addr,!1,nu),on(t,n)}}function ax(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),on(t,n)}}function ox(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function cx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function ux(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function mx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jd.compareFunction=rh,s=Jd):s=yh,t.setTexture2D(e||s,r)}function gx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mh,r)}function xx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||wh,r)}function _x(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sh,r)}function vx(i){switch(i){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return rx;case 35675:return sx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return dx;case 5125:return ux;case 36294:return hx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function bx(i,e){i.uniform1fv(this.addr,e)}function yx(i,e){const t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){const t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){const t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function wx(i,e){const t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ex(i,e){const t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tx(i,e){const t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ax(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Cx(i,e){i.uniform3iv(this.addr,e)}function Px(i,e){i.uniform4iv(this.addr,e)}function Lx(i,e){i.uniform1uiv(this.addr,e)}function Dx(i,e){i.uniform2uiv(this.addr,e)}function Ix(i,e){i.uniform3uiv(this.addr,e)}function kx(i,e){i.uniform4uiv(this.addr,e)}function Ux(i,e,t){const n=this.cache,r=e.length,s=ao(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yh,s[a])}function zx(i,e,t){const n=this.cache,r=e.length,s=ao(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mh,s[a])}function Fx(i,e,t){const n=this.cache,r=e.length,s=ao(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||wh,s[a])}function Nx(i,e,t){const n=this.cache,r=e.length,s=ao(t,r);an(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Sh,s[a])}function Bx(i){switch(i){case 5126:return bx;case 35664:return yx;case 35665:return Sx;case 35666:return Mx;case 35674:return wx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ix;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Nx}}class Ox{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}}class Hx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}}class Xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function ru(i,e){i.seq.push(e),i.map[e.id]=e}function Gx(i,e,t){const n=i.name,r=n.length;for(Ko.lastIndex=0;;){const s=Ko.exec(n),a=Ko.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&a+2===r){ru(t,d===void 0?new Ox(l,i,e):new Hx(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new Xx(l),ru(t,h)),t=h}}}class Wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Gx(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function su(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Vx=37297;let Wx=0;function Zx(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const au=new gt;function Yx(i){Ut._getMatrix(au,Ut.workingColorSpace,i);const e=`mat3( ${au.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ou(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),a)}else return r}function qx(i,e){const t=Yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $x(i,e){let t;switch(e){case Lf:t="Linear";break;case Df:t="Reinhard";break;case If:t="Cineon";break;case Wu:t="ACESFilmic";break;case Uf:t="AgX";break;case zf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ia=new B;function Kx(){Ut.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),e=Ia.y.toFixed(4),t=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Jx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Qx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Cs(i){return i!==""}function lu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(e1,n1)}const t1=new Map;function n1(i,e){let t=_t[e];if(t===void 0){const n=t1.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(i1,r1)}function r1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function uu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function s1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function a1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function l1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Pf:e="ENVMAP_BLENDING_ADD";break}return e}function c1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d1(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=s1(t),d=a1(t),u=o1(t),h=l1(t),f=c1(t),g=jx(t),x=Jx(s),_=r.createProgram();let m,p,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(m=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?_t.tonemapping_pars_fragment:"",t.toneMapping!==qi?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=dc(a),a=lu(a,t),a=cu(a,t),l=dc(l),l=lu(l,t),l=cu(l,t),a=du(a),l=du(l),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const P=R+m+a,w=R+p+l,N=su(r,r.VERTEX_SHADER,P),U=su(r,r.FRAGMENT_SHADER,w);r.attachShader(_,N),r.attachShader(_,U),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(z){if(i.debug.checkShaderErrors){const Z=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(N).trim(),K=r.getShaderInfoLog(U).trim();let te=!0,ie=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,N,U);else{const ce=ou(r,N,"vertex"),oe=ou(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Z+`
`+ce+`
`+oe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(O===""||K==="")&&(ie=!1);ie&&(z.diagnostics={runnable:te,programLog:Z,vertexShader:{log:O,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(N),r.deleteShader(U),L=new Wa(r,_),S=Qx(r,_)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,Vx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=U,this}let u1=0;class h1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f1(e),t.set(e,n)),n}}class f1{constructor(e){this.id=u1++,this.code=e,this.usedTimes=0}}function p1(i,e,t,n,r,s,a){const l=new Lc,c=new h1,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let g=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return d.add(S),S===0?"uv":`uv${S}`}function m(S,y,z,Z,O){const K=Z.fog,te=O.geometry,ie=S.isMeshStandardMaterial?Z.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||ie),oe=ce&&ce.mapping===ro?ce.image.height:null,Me=x[S.type];S.precision!==null&&(g=r.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const Ue=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ve=Ue!==void 0?Ue.length:0;let Le=0;te.morphAttributes.position!==void 0&&(Le=1),te.morphAttributes.normal!==void 0&&(Le=2),te.morphAttributes.color!==void 0&&(Le=3);let ct,ue,Ee,Ie;if(Me){const de=ci[Me];ct=de.vertexShader,ue=de.fragmentShader}else ct=S.vertexShader,ue=S.fragmentShader,c.update(S),Ee=c.getVertexShaderID(S),Ie=c.getFragmentShaderID(S);const Pe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,ze=O.isBatchedMesh===!0,ee=!!S.map,wt=!!S.matcap,mt=!!ce,H=!!S.aoMap,nn=!!S.lightMap,xt=!!S.bumpMap,dt=!!S.normalMap,Ve=!!S.displacementMap,St=!!S.emissiveMap,Ze=!!S.metalnessMap,D=!!S.roughnessMap,b=S.anisotropy>0,Q=S.clearcoat>0,ge=S.dispersion>0,me=S.iridescence>0,he=S.sheen>0,Y=S.transmission>0,o=b&&!!S.anisotropyMap,v=Q&&!!S.clearcoatMap,M=Q&&!!S.clearcoatNormalMap,I=Q&&!!S.clearcoatRoughnessMap,F=me&&!!S.iridescenceMap,j=me&&!!S.iridescenceThicknessMap,W=he&&!!S.sheenColorMap,J=he&&!!S.sheenRoughnessMap,le=!!S.specularMap,fe=!!S.specularColorMap,tt=!!S.specularIntensityMap,G=Y&&!!S.transmissionMap,Re=Y&&!!S.thicknessMap,ne=!!S.gradientMap,pe=!!S.alphaMap,E=S.alphaTest>0,C=!!S.alphaHash,X=!!S.extensions;let V=qi;S.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(V=i.toneMapping);const k={shaderID:Me,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:ue,defines:S.defines,customVertexShaderID:Ee,customFragmentShaderID:Ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:ze,batchingColor:ze&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:wt,envMap:mt,envMapMode:mt&&ce.mapping,envMapCubeUVHeight:oe,aoMap:H,lightMap:nn,bumpMap:xt,normalMap:dt,displacementMap:f&&Ve,emissiveMap:St,normalMapObjectSpace:dt&&S.normalMapType===Of,normalMapTangentSpace:dt&&S.normalMapType===ih,metalnessMap:Ze,roughnessMap:D,anisotropy:b,anisotropyMap:o,clearcoat:Q,clearcoatMap:v,clearcoatNormalMap:M,clearcoatRoughnessMap:I,dispersion:ge,iridescence:me,iridescenceMap:F,iridescenceThicknessMap:j,sheen:he,sheenColorMap:W,sheenRoughnessMap:J,specularMap:le,specularColorMap:fe,specularIntensityMap:tt,transmission:Y,transmissionMap:G,thicknessMap:Re,gradientMap:ne,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:E,alphaHash:C,combine:S.combine,mapUv:ee&&_(S.map.channel),aoMapUv:H&&_(S.aoMap.channel),lightMapUv:nn&&_(S.lightMap.channel),bumpMapUv:xt&&_(S.bumpMap.channel),normalMapUv:dt&&_(S.normalMap.channel),displacementMapUv:Ve&&_(S.displacementMap.channel),emissiveMapUv:St&&_(S.emissiveMap.channel),metalnessMapUv:Ze&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:o&&_(S.anisotropyMap.channel),clearcoatMapUv:v&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:M&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:j&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:W&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(S.sheenRoughnessMap.channel),specularMapUv:le&&_(S.specularMap.channel),specularColorMapUv:fe&&_(S.specularColorMap.channel),specularIntensityMapUv:tt&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:Re&&_(S.thicknessMap.channel),alphaMapUv:pe&&_(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(dt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!te.attributes.uv&&(ee||pe),fog:!!K,useFog:S.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:O.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&Ut.getTransfer(S.map.colorSpace)===Ot,decodeVideoTextureEmissive:St&&S.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(S.emissiveMap.colorSpace)===Ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===Mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:X&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&S.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return k.vertexUv1s=d.has(1),k.vertexUv2s=d.has(2),k.vertexUv3s=d.has(3),d.clear(),k}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const z in S.defines)y.push(z),y.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(R(y,S),P(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function R(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function P(S,y){l.disableAll(),y.supportsVertexTextures&&l.enable(0),y.instancing&&l.enable(1),y.instancingColor&&l.enable(2),y.instancingMorph&&l.enable(3),y.matcap&&l.enable(4),y.envMap&&l.enable(5),y.normalMapObjectSpace&&l.enable(6),y.normalMapTangentSpace&&l.enable(7),y.clearcoat&&l.enable(8),y.iridescence&&l.enable(9),y.alphaTest&&l.enable(10),y.vertexColors&&l.enable(11),y.vertexAlphas&&l.enable(12),y.vertexUv1s&&l.enable(13),y.vertexUv2s&&l.enable(14),y.vertexUv3s&&l.enable(15),y.vertexTangents&&l.enable(16),y.anisotropy&&l.enable(17),y.alphaHash&&l.enable(18),y.batching&&l.enable(19),y.dispersion&&l.enable(20),y.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),y.fog&&l.enable(0),y.useFog&&l.enable(1),y.flatShading&&l.enable(2),y.logarithmicDepthBuffer&&l.enable(3),y.reverseDepthBuffer&&l.enable(4),y.skinning&&l.enable(5),y.morphTargets&&l.enable(6),y.morphNormals&&l.enable(7),y.morphColors&&l.enable(8),y.premultipliedAlpha&&l.enable(9),y.shadowMapEnabled&&l.enable(10),y.doubleSided&&l.enable(11),y.flipSided&&l.enable(12),y.useDepthPacking&&l.enable(13),y.dithering&&l.enable(14),y.transmission&&l.enable(15),y.sheen&&l.enable(16),y.opaque&&l.enable(17),y.pointsUvs&&l.enable(18),y.decodeVideoTexture&&l.enable(19),y.decodeVideoTextureEmissive&&l.enable(20),y.alphaToCoverage&&l.enable(21),S.push(l.mask)}function w(S){const y=x[S.type];let z;if(y){const Z=ci[y];z=Dp.clone(Z.uniforms)}else z=S.uniforms;return z}function N(S,y){let z;for(let Z=0,O=u.length;Z<O;Z++){const K=u[Z];if(K.cacheKey===y){z=K,++z.usedTimes;break}}return z===void 0&&(z=new d1(i,y,S,s),u.push(z)),z}function U(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:N,releaseProgram:U,releaseShaderCache:T,programs:u,dispose:L}}function m1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function g1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,g,x,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:g,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=g,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function l(h,f,g,x,_,m){const p=a(h,f,g,x,_,m);g.transmission>0?n.push(p):g.transparent===!0?r.push(p):t.push(p)}function c(h,f,g,x,_,m){const p=a(h,f,g,x,_,m);g.transmission>0?n.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||g1),n.length>1&&n.sort(f||hu),r.length>1&&r.sort(f||hu)}function u(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function x1(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new fu,i.set(n,[a])):r>=s.length?(a=new fu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ke};break;case"SpotLight":t={position:new B,direction:new B,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function v1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let b1=0;function y1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S1(i){const e=new _1,t=v1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new B);const r=new B,s=new Gt,a=new Gt;function l(d){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,x=0,_=0,m=0,p=0,R=0,P=0,w=0,N=0,U=0,T=0;d.sort(y1);for(let S=0,y=d.length;S<y;S++){const z=d[S],Z=z.color,O=z.intensity,K=z.distance,te=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=Z.r*O,h+=Z.g*O,f+=Z.b*O;else if(z.isLightProbe){for(let ie=0;ie<9;ie++)n.probe[ie].addScaledVector(z.sh.coefficients[ie],O);T++}else if(z.isDirectionalLight){const ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ce=z.shadow,oe=t.get(z);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,n.directionalShadow[g]=oe,n.directionalShadowMap[g]=te,n.directionalShadowMatrix[g]=z.shadow.matrix,R++}n.directional[g]=ie,g++}else if(z.isSpotLight){const ie=e.get(z);ie.position.setFromMatrixPosition(z.matrixWorld),ie.color.copy(Z).multiplyScalar(O),ie.distance=K,ie.coneCos=Math.cos(z.angle),ie.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ie.decay=z.decay,n.spot[_]=ie;const ce=z.shadow;if(z.map&&(n.spotLightMap[N]=z.map,N++,ce.updateMatrices(z),z.castShadow&&U++),n.spotLightMatrix[_]=ce.matrix,z.castShadow){const oe=t.get(z);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,n.spotShadow[_]=oe,n.spotShadowMap[_]=te,w++}_++}else if(z.isRectAreaLight){const ie=e.get(z);ie.color.copy(Z).multiplyScalar(O),ie.halfWidth.set(z.width*.5,0,0),ie.halfHeight.set(0,z.height*.5,0),n.rectArea[m]=ie,m++}else if(z.isPointLight){const ie=e.get(z);if(ie.color.copy(z.color).multiplyScalar(z.intensity),ie.distance=z.distance,ie.decay=z.decay,z.castShadow){const ce=z.shadow,oe=t.get(z);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,oe.shadowCameraNear=ce.camera.near,oe.shadowCameraFar=ce.camera.far,n.pointShadow[x]=oe,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=z.shadow.matrix,P++}n.point[x]=ie,x++}else if(z.isHemisphereLight){const ie=e.get(z);ie.skyColor.copy(z.color).multiplyScalar(O),ie.groundColor.copy(z.groundColor).multiplyScalar(O),n.hemi[p]=ie,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==g||L.pointLength!==x||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==R||L.numPointShadows!==P||L.numSpotShadows!==w||L.numSpotMaps!==N||L.numLightProbes!==T)&&(n.directional.length=g,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=w+N-U,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=T,L.directionalLength=g,L.pointLength=x,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=R,L.numPointShadows=P,L.numSpotShadows=w,L.numSpotMaps=N,L.numLightProbes=T,n.version=b1++)}function c(d,u){let h=0,f=0,g=0,x=0,_=0;const m=u.matrixWorldInverse;for(let p=0,R=d.length;p<R;p++){const P=d[p];if(P.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),h++}else if(P.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(P.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(P.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(P.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),f++}else if(P.isHemisphereLight){const w=n.hemi[_];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:n}}function pu(i){const e=new S1(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function M1(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new pu(i),e.set(r,[l])):s>=a.length?(l=new pu(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`;function T1(i,e,t){let n=new Ic;const r=new pt,s=new pt,a=new Ht,l=new Wp({depthPacking:Bf}),c=new Zp,d={},u=t.maxTextureSize,h={[Ki]:Mn,[Mn]:Ki,[Tn]:Tn},f=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:w1,fragmentShader:E1}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const x=new un;x.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new yt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(U,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Yi),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const O=p!==vi&&this.type===vi,K=p===vi&&this.type!==vi;for(let te=0,ie=U.length;te<ie;te++){const ce=U[te],oe=ce.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);const Me=oe.getFrameExtents();if(r.multiply(Me),s.copy(oe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Me.x),r.x=s.x*Me.x,oe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Me.y),r.y=s.y*Me.y,oe.mapSize.y=s.y)),oe.map===null||O===!0||K===!0){const ve=this.type!==vi?{minFilter:si,magFilter:si}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Ar(r.x,r.y,ve),oe.map.texture.name=ce.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();const Ue=oe.getViewportCount();for(let ve=0;ve<Ue;ve++){const Le=oe.getViewport(ve);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),Z.viewport(a),oe.updateMatrices(ce,ve),n=oe.getFrustum(),w(T,L,oe.camera,ce,this.type)}oe.isPointLightShadow!==!0&&this.type===vi&&R(oe,L),oe.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,z)};function R(U,T){const L=e.update(_);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Ar(r.x,r.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,_,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(T,null,L,g,_,null)}function P(U,T,L,S){let y=null;const z=L.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(z!==void 0)y=z;else if(y=L.isPointLight===!0?c:l,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const Z=y.uuid,O=T.uuid;let K=d[Z];K===void 0&&(K={},d[Z]=K);let te=K[O];te===void 0&&(te=y.clone(),K[O]=te,T.addEventListener("dispose",N)),y=te}if(y.visible=T.visible,y.wireframe=T.wireframe,S===vi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const Z=i.properties.get(y);Z.light=L}return y}function w(U,T,L,S,y){if(U.visible===!1)return;if(U.layers.test(T.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&y===vi)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,U.matrixWorld);const O=e.update(U),K=U.material;if(Array.isArray(K)){const te=O.groups;for(let ie=0,ce=te.length;ie<ce;ie++){const oe=te[ie],Me=K[oe.materialIndex];if(Me&&Me.visible){const Ue=P(U,Me,S,y);U.onBeforeShadow(i,U,T,L,O,Ue,oe),i.renderBufferDirect(L,null,O,Ue,U,oe),U.onAfterShadow(i,U,T,L,O,Ue,oe)}}}else if(K.visible){const te=P(U,K,S,y);U.onBeforeShadow(i,U,T,L,O,te,null),i.renderBufferDirect(L,null,O,te,U,null),U.onAfterShadow(i,U,T,L,O,te,null)}}const Z=U.children;for(let O=0,K=Z.length;O<K;O++)w(Z[O],T,L,S,y)}function N(U){U.target.removeEventListener("dispose",N);for(const L in d){const S=d[L],y=U.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const A1={[Tl]:Al,[Rl]:Ll,[Cl]:Dl,[ss]:Pl,[Al]:Tl,[Ll]:Rl,[Dl]:Cl,[Pl]:ss};function R1(i,e){function t(){let G=!1;const Re=new Ht;let ne=null;const pe=new Ht(0,0,0,0);return{setMask:function(E){ne!==E&&!G&&(i.colorMask(E,E,E,E),ne=E)},setLocked:function(E){G=E},setClear:function(E,C,X,V,k){k===!0&&(E*=V,C*=V,X*=V),Re.set(E,C,X,V),pe.equals(Re)===!1&&(i.clearColor(E,C,X,V),pe.copy(Re))},reset:function(){G=!1,ne=null,pe.set(-1,0,0,0)}}}function n(){let G=!1,Re=!1,ne=null,pe=null,E=null;return{setReversed:function(C){if(Re!==C){const X=e.get("EXT_clip_control");C?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),Re=C;const V=E;E=null,this.setClear(V)}},getReversed:function(){return Re},setTest:function(C){C?Pe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(C){ne!==C&&!G&&(i.depthMask(C),ne=C)},setFunc:function(C){if(Re&&(C=A1[C]),pe!==C){switch(C){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=C}},setLocked:function(C){G=C},setClear:function(C){E!==C&&(Re&&(C=1-C),i.clearDepth(C),E=C)},reset:function(){G=!1,ne=null,pe=null,E=null,Re=!1}}}function r(){let G=!1,Re=null,ne=null,pe=null,E=null,C=null,X=null,V=null,k=null;return{setTest:function(de){G||(de?Pe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(de){Re!==de&&!G&&(i.stencilMask(de),Re=de)},setFunc:function(de,we,be){(ne!==de||pe!==we||E!==be)&&(i.stencilFunc(de,we,be),ne=de,pe=we,E=be)},setOp:function(de,we,be){(C!==de||X!==we||V!==be)&&(i.stencilOp(de,we,be),C=de,X=we,V=be)},setLocked:function(de){G=de},setClear:function(de){k!==de&&(i.clearStencil(de),k=de)},reset:function(){G=!1,Re=null,ne=null,pe=null,E=null,C=null,X=null,V=null,k=null}}}const s=new t,a=new n,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,P=null,w=null,N=null,U=null,T=new Ke(0,0,0),L=0,S=!1,y=null,z=null,Z=null,O=null,K=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,ce=0;const oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ie=ce>=1):oe.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ie=ce>=2);let Me=null,Ue={};const ve=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),ct=new Ht().fromArray(ve),ue=new Ht().fromArray(Le);function Ee(G,Re,ne,pe){const E=new Uint8Array(4),C=i.createTexture();i.bindTexture(G,C),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<ne;X++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,E):i.texImage2D(Re+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,E);return C}const Ie={};Ie[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(ss),xt(!1),dt(od),Pe(i.CULL_FACE),H(Yi);function Pe(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ce(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Oe(G,Re){return h[G]!==Re?(i.bindFramebuffer(G,Re),h[G]=Re,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function ze(G,Re){let ne=g,pe=!1;if(G){ne=f.get(Re),ne===void 0&&(ne=[],f.set(Re,ne));const E=G.textures;if(ne.length!==E.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let C=0,X=E.length;C<X;C++)ne[C]=i.COLOR_ATTACHMENT0+C;ne.length=E.length,pe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ne)}function ee(G){return x!==G?(i.useProgram(G),x=G,!0):!1}const wt={[ur]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};wt[pf]=i.MIN,wt[mf]=i.MAX;const mt={[gf]:i.ZERO,[xf]:i.ONE,[_f]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[El]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function H(G,Re,ne,pe,E,C,X,V,k,de){if(G===Yi){_===!0&&(Ce(i.BLEND),_=!1);return}if(_===!1&&(Pe(i.BLEND),_=!0),G!==uf){if(G!==m||de!==S){if((p!==ur||w!==ur)&&(i.blendEquation(i.FUNC_ADD),p=ur,w=ur),de)switch(G){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFunc(i.ONE,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ml:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}R=null,P=null,N=null,U=null,T.set(0,0,0),L=0,m=G,S=de}return}E=E||Re,C=C||ne,X=X||pe,(Re!==p||E!==w)&&(i.blendEquationSeparate(wt[Re],wt[E]),p=Re,w=E),(ne!==R||pe!==P||C!==N||X!==U)&&(i.blendFuncSeparate(mt[ne],mt[pe],mt[C],mt[X]),R=ne,P=pe,N=C,U=X),(V.equals(T)===!1||k!==L)&&(i.blendColor(V.r,V.g,V.b,k),T.copy(V),L=k),m=G,S=!1}function nn(G,Re){G.side===Tn?Ce(i.CULL_FACE):Pe(i.CULL_FACE);let ne=G.side===Mn;Re&&(ne=!ne),xt(ne),G.blending===Qr&&G.transparent===!1?H(Yi):H(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const pe=G.stencilWrite;l.setTest(pe),pe&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),St(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){y!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),y=G)}function dt(G){G!==cf?(Pe(i.CULL_FACE),G!==z&&(G===od?i.cullFace(i.BACK):G===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),z=G}function Ve(G){G!==Z&&(ie&&i.lineWidth(G),Z=G)}function St(G,Re,ne){G?(Pe(i.POLYGON_OFFSET_FILL),(O!==Re||K!==ne)&&(i.polygonOffset(Re,ne),O=Re,K=ne)):Ce(i.POLYGON_OFFSET_FILL)}function Ze(G){G?Pe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function D(G){G===void 0&&(G=i.TEXTURE0+te-1),Me!==G&&(i.activeTexture(G),Me=G)}function b(G,Re,ne){ne===void 0&&(Me===null?ne=i.TEXTURE0+te-1:ne=Me);let pe=Ue[ne];pe===void 0&&(pe={type:void 0,texture:void 0},Ue[ne]=pe),(pe.type!==G||pe.texture!==Re)&&(Me!==ne&&(i.activeTexture(ne),Me=ne),i.bindTexture(G,Re||Ie[G]),pe.type=G,pe.texture=Re)}function Q(){const G=Ue[Me];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function o(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function v(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function M(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function I(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function W(G){ct.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ct.copy(G))}function J(G){ue.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ue.copy(G))}function le(G,Re){let ne=d.get(Re);ne===void 0&&(ne=new WeakMap,d.set(Re,ne));let pe=ne.get(G);pe===void 0&&(pe=i.getUniformBlockIndex(Re,G.name),ne.set(G,pe))}function fe(G,Re){const pe=d.get(Re).get(G);c.get(Re)!==pe&&(i.uniformBlockBinding(Re,pe,G.__bindingPointIndex),c.set(Re,pe))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Me=null,Ue={},h={},f=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,P=null,w=null,N=null,U=null,T=new Ke(0,0,0),L=0,S=!1,y=null,z=null,Z=null,O=null,K=null,ct.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Pe,disable:Ce,bindFramebuffer:Oe,drawBuffers:ze,useProgram:ee,setBlending:H,setMaterial:nn,setFlipSided:xt,setCullFace:dt,setLineWidth:Ve,setPolygonOffset:St,setScissorTest:Ze,activeTexture:D,bindTexture:b,unbindTexture:Q,compressedTexImage2D:ge,compressedTexImage3D:me,texImage2D:F,texImage3D:j,updateUBOMapping:le,uniformBlockBinding:fe,texStorage2D:M,texStorage3D:I,texSubImage2D:he,texSubImage3D:Y,compressedTexSubImage2D:o,compressedTexSubImage3D:v,scissor:W,viewport:J,reset:tt}}function C1(i,e,t,n,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,u=new WeakMap;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,b){return g?new OffscreenCanvas(D,b):Hs("canvas")}function _(D,b,Q){let ge=1;const me=Ze(D);if((me.width>Q||me.height>Q)&&(ge=Q/Math.max(me.width,me.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const he=Math.floor(ge*me.width),Y=Math.floor(ge*me.height);h===void 0&&(h=x(he,Y));const o=b?x(he,Y):h;return o.width=he,o.height=Y,o.getContext("2d").drawImage(D,0,0,he,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+he+"x"+Y+")."),o}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(D,b,Q,ge,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he=b;if(b===i.RED&&(Q===i.FLOAT&&(he=i.R32F),Q===i.HALF_FLOAT&&(he=i.R16F),Q===i.UNSIGNED_BYTE&&(he=i.R8)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.R8UI),Q===i.UNSIGNED_SHORT&&(he=i.R16UI),Q===i.UNSIGNED_INT&&(he=i.R32UI),Q===i.BYTE&&(he=i.R8I),Q===i.SHORT&&(he=i.R16I),Q===i.INT&&(he=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(he=i.RG32F),Q===i.HALF_FLOAT&&(he=i.RG16F),Q===i.UNSIGNED_BYTE&&(he=i.RG8)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.RG8UI),Q===i.UNSIGNED_SHORT&&(he=i.RG16UI),Q===i.UNSIGNED_INT&&(he=i.RG32UI),Q===i.BYTE&&(he=i.RG8I),Q===i.SHORT&&(he=i.RG16I),Q===i.INT&&(he=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Q===i.UNSIGNED_INT&&(he=i.RGB32UI),Q===i.BYTE&&(he=i.RGB8I),Q===i.SHORT&&(he=i.RGB16I),Q===i.INT&&(he=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Q===i.UNSIGNED_INT&&(he=i.RGBA32UI),Q===i.BYTE&&(he=i.RGBA8I),Q===i.SHORT&&(he=i.RGBA16I),Q===i.INT&&(he=i.RGBA32I)),b===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),b===i.RGBA){const Y=me?Ka:Ut.getTransfer(ge);Q===i.FLOAT&&(he=i.RGBA32F),Q===i.HALF_FLOAT&&(he=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(he=Y===Ot?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function w(D,b){let Q;return D?b===null||b===Tr||b===Fs?Q=i.DEPTH24_STENCIL8:b===Si?Q=i.DEPTH32F_STENCIL8:b===zs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Tr||b===Fs?Q=i.DEPTH_COMPONENT24:b===Si?Q=i.DEPTH_COMPONENT32F:b===zs&&(Q=i.DEPTH_COMPONENT16),Q}function N(D,b){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function U(D){const b=D.target;b.removeEventListener("dispose",U),L(b),b.isVideoTexture&&u.delete(b)}function T(D){const b=D.target;b.removeEventListener("dispose",T),y(b)}function L(D){const b=n.get(D);if(b.__webglInit===void 0)return;const Q=D.source,ge=f.get(Q);if(ge){const me=ge[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(D),Object.keys(ge).length===0&&f.delete(Q)}n.remove(D)}function S(D){const b=n.get(D);i.deleteTexture(b.__webglTexture);const Q=D.source,ge=f.get(Q);delete ge[b.__cacheKey],a.memory.textures--}function y(D){const b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let me=0;me<b.__webglFramebuffer[ge].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[ge][me]);else i.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)i.deleteFramebuffer(b.__webglFramebuffer[ge]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Q=D.textures;for(let ge=0,me=Q.length;ge<me;ge++){const he=n.get(Q[ge]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Q[ge])}n.remove(D)}let z=0;function Z(){z=0}function O(){const D=z;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),z+=1,D}function K(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function te(D,b){const Q=n.get(D);if(D.isVideoTexture&&Ve(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){const ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Q,D,b);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function ie(D,b){const Q=n.get(D);if(D.version>0&&Q.__version!==D.version){ue(Q,D,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function ce(D,b){const Q=n.get(D);if(D.version>0&&Q.__version!==D.version){ue(Q,D,b);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function oe(D,b){const Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Ee(Q,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}const Me={[ks]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Us]:i.MIRRORED_REPEAT},Ue={[si]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[_o]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},ve={[Hf]:i.NEVER,[Yf]:i.ALWAYS,[Xf]:i.LESS,[rh]:i.LEQUAL,[Gf]:i.EQUAL,[Zf]:i.GEQUAL,[Vf]:i.GREATER,[Wf]:i.NOTEQUAL};function Le(D,b){if(b.type===Si&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===_o||b.magFilter===na||b.magFilter===gr||b.minFilter===_n||b.minFilter===_o||b.minFilter===na||b.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Me[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Me[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Me[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ue[b.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ue[b.minFilter]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===si||b.minFilter!==na&&b.minFilter!==gr||b.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ct(D,b){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",U));const ge=b.source;let me=f.get(ge);me===void 0&&(me={},f.set(ge,me));const he=K(b);if(he!==D.__cacheKey){me[he]===void 0&&(me[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),me[he].usedTimes++;const Y=me[D.__cacheKey];Y!==void 0&&(me[D.__cacheKey].usedTimes--,Y.usedTimes===0&&S(b)),D.__cacheKey=he,D.__webglTexture=me[he].texture}return Q}function ue(D,b,Q){let ge=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=i.TEXTURE_3D);const me=ct(D,b),he=b.source;t.bindTexture(ge,D.__webglTexture,i.TEXTURE0+Q);const Y=n.get(he);if(he.version!==Y.__version||me===!0){t.activeTexture(i.TEXTURE0+Q);const o=Ut.getPrimaries(Ut.workingColorSpace),v=b.colorSpace===Gi?null:Ut.getPrimaries(b.colorSpace),M=b.colorSpace===Gi||o===v?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);let I=_(b.image,!1,r.maxTextureSize);I=St(b,I);const F=s.convert(b.format,b.colorSpace),j=s.convert(b.type);let W=P(b.internalFormat,F,j,b.colorSpace,b.isVideoTexture);Le(ge,b);let J;const le=b.mipmaps,fe=b.isVideoTexture!==!0,tt=Y.__version===void 0||me===!0,G=he.dataReady,Re=N(b,I);if(b.isDepthTexture)W=w(b.format===Bs,b.type),tt&&(fe?t.texStorage2D(i.TEXTURE_2D,1,W,I.width,I.height):t.texImage2D(i.TEXTURE_2D,0,W,I.width,I.height,0,F,j,null));else if(b.isDataTexture)if(le.length>0){fe&&tt&&t.texStorage2D(i.TEXTURE_2D,Re,W,le[0].width,le[0].height);for(let ne=0,pe=le.length;ne<pe;ne++)J=le[ne],fe?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,F,j,J.data):t.texImage2D(i.TEXTURE_2D,ne,W,J.width,J.height,0,F,j,J.data);b.generateMipmaps=!1}else fe?(tt&&t.texStorage2D(i.TEXTURE_2D,Re,W,I.width,I.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,F,j,I.data)):t.texImage2D(i.TEXTURE_2D,0,W,I.width,I.height,0,F,j,I.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,W,le[0].width,le[0].height,I.depth);for(let ne=0,pe=le.length;ne<pe;ne++)if(J=le[ne],b.format!==ni)if(F!==null)if(fe){if(G)if(b.layerUpdates.size>0){const E=Vd(J.width,J.height,b.format,b.type);for(const C of b.layerUpdates){const X=J.data.subarray(C*E/J.data.BYTES_PER_ELEMENT,(C+1)*E/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,C,J.width,J.height,1,F,X)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,J.width,J.height,I.depth,F,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,W,J.width,J.height,I.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,J.width,J.height,I.depth,F,j,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,W,J.width,J.height,I.depth,0,F,j,J.data)}else{fe&&tt&&t.texStorage2D(i.TEXTURE_2D,Re,W,le[0].width,le[0].height);for(let ne=0,pe=le.length;ne<pe;ne++)J=le[ne],b.format!==ni?F!==null?fe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,F,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,W,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,F,j,J.data):t.texImage2D(i.TEXTURE_2D,ne,W,J.width,J.height,0,F,j,J.data)}else if(b.isDataArrayTexture)if(fe){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,W,I.width,I.height,I.depth),G)if(b.layerUpdates.size>0){const ne=Vd(I.width,I.height,b.format,b.type);for(const pe of b.layerUpdates){const E=I.data.subarray(pe*ne/I.data.BYTES_PER_ELEMENT,(pe+1)*ne/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,I.width,I.height,1,F,j,E)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,F,j,I.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,I.width,I.height,I.depth,0,F,j,I.data);else if(b.isData3DTexture)fe?(tt&&t.texStorage3D(i.TEXTURE_3D,Re,W,I.width,I.height,I.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,F,j,I.data)):t.texImage3D(i.TEXTURE_3D,0,W,I.width,I.height,I.depth,0,F,j,I.data);else if(b.isFramebufferTexture){if(tt)if(fe)t.texStorage2D(i.TEXTURE_2D,Re,W,I.width,I.height);else{let ne=I.width,pe=I.height;for(let E=0;E<Re;E++)t.texImage2D(i.TEXTURE_2D,E,W,ne,pe,0,F,j,null),ne>>=1,pe>>=1}}else if(le.length>0){if(fe&&tt){const ne=Ze(le[0]);t.texStorage2D(i.TEXTURE_2D,Re,W,ne.width,ne.height)}for(let ne=0,pe=le.length;ne<pe;ne++)J=le[ne],fe?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,F,j,J):t.texImage2D(i.TEXTURE_2D,ne,W,F,j,J);b.generateMipmaps=!1}else if(fe){if(tt){const ne=Ze(I);t.texStorage2D(i.TEXTURE_2D,Re,W,ne.width,ne.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,F,j,I)}else t.texImage2D(i.TEXTURE_2D,0,W,F,j,I);m(b)&&p(ge),Y.__version=he.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ee(D,b,Q){if(b.image.length!==6)return;const ge=ct(D,b),me=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);const he=n.get(me);if(me.version!==he.__version||ge===!0){t.activeTexture(i.TEXTURE0+Q);const Y=Ut.getPrimaries(Ut.workingColorSpace),o=b.colorSpace===Gi?null:Ut.getPrimaries(b.colorSpace),v=b.colorSpace===Gi||Y===o?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,v);const M=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,F=[];for(let pe=0;pe<6;pe++)!M&&!I?F[pe]=_(b.image[pe],!0,r.maxCubemapSize):F[pe]=I?b.image[pe].image:b.image[pe],F[pe]=St(b,F[pe]);const j=F[0],W=s.convert(b.format,b.colorSpace),J=s.convert(b.type),le=P(b.internalFormat,W,J,b.colorSpace),fe=b.isVideoTexture!==!0,tt=he.__version===void 0||ge===!0,G=me.dataReady;let Re=N(b,j);Le(i.TEXTURE_CUBE_MAP,b);let ne;if(M){fe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,le,j.width,j.height);for(let pe=0;pe<6;pe++){ne=F[pe].mipmaps;for(let E=0;E<ne.length;E++){const C=ne[E];b.format!==ni?W!==null?fe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E,0,0,C.width,C.height,W,C.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E,le,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E,0,0,C.width,C.height,W,J,C.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E,le,C.width,C.height,0,W,J,C.data)}}}else{if(ne=b.mipmaps,fe&&tt){ne.length>0&&Re++;const pe=Ze(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,le,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(I){fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,F[pe].width,F[pe].height,W,J,F[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,le,F[pe].width,F[pe].height,0,W,J,F[pe].data);for(let E=0;E<ne.length;E++){const X=ne[E].image[pe].image;fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E+1,0,0,X.width,X.height,W,J,X.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E+1,le,X.width,X.height,0,W,J,X.data)}}else{fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,W,J,F[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,le,W,J,F[pe]);for(let E=0;E<ne.length;E++){const C=ne[E];fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E+1,0,0,W,J,C.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,E+1,le,W,J,C.image[pe])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),he.__version=me.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ie(D,b,Q,ge,me,he){const Y=s.convert(Q.format,Q.colorSpace),o=s.convert(Q.type),v=P(Q.internalFormat,Y,o,Q.colorSpace),M=n.get(b),I=n.get(Q);if(I.__renderTarget=b,!M.__hasExternalTextures){const F=Math.max(1,b.width>>he),j=Math.max(1,b.height>>he);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,he,v,F,j,b.depth,0,Y,o,null):t.texImage2D(me,he,v,F,j,0,Y,o,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),dt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,me,I.__webglTexture,0,xt(b)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,me,I.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(D,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){const ge=b.depthTexture,me=ge&&ge.isDepthTexture?ge.type:null,he=w(b.stencilBuffer,me),Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,o=xt(b);dt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,o,he,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,o,he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,D)}else{const ge=b.textures;for(let me=0;me<ge.length;me++){const he=ge[me],Y=s.convert(he.format,he.colorSpace),o=s.convert(he.type),v=P(he.internalFormat,Y,o,he.colorSpace),M=xt(b);Q&&dt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,M,v,b.width,b.height):dt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,M,v,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,v,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=n.get(b.depthTexture);ge.__renderTarget=b,(!ge.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const me=ge.__webglTexture,he=xt(b);if(b.depthTexture.format===Ns)dt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(b.depthTexture.format===Bs)dt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Oe(D){const b=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const ge=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){const me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",me)};ge.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ge}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ce(b.__webglFramebuffer,D)}else if(Q){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=i.createRenderbuffer(),Pe(b.__webglDepthbuffer[ge],D,!1);else{const me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Pe(b.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(D,b,Q){const ge=n.get(D);b!==void 0&&Ie(ge.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Oe(D)}function ee(D){const b=D.texture,Q=n.get(D),ge=n.get(b);D.addEventListener("dispose",T);const me=D.textures,he=D.isWebGLCubeRenderTarget===!0,Y=me.length>1;if(Y||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=b.version,a.memory.textures++),he){Q.__webglFramebuffer=[];for(let o=0;o<6;o++)if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer[o]=[];for(let v=0;v<b.mipmaps.length;v++)Q.__webglFramebuffer[o][v]=i.createFramebuffer()}else Q.__webglFramebuffer[o]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let o=0;o<b.mipmaps.length;o++)Q.__webglFramebuffer[o]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Y)for(let o=0,v=me.length;o<v;o++){const M=n.get(me[o]);M.__webglTexture===void 0&&(M.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&dt(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let o=0;o<me.length;o++){const v=me[o];Q.__webglColorRenderbuffer[o]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[o]);const M=s.convert(v.format,v.colorSpace),I=s.convert(v.type),F=P(v.internalFormat,M,I,v.colorSpace,D.isXRRenderTarget===!0),j=xt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+o,i.RENDERBUFFER,Q.__webglColorRenderbuffer[o])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Le(i.TEXTURE_CUBE_MAP,b);for(let o=0;o<6;o++)if(b.mipmaps&&b.mipmaps.length>0)for(let v=0;v<b.mipmaps.length;v++)Ie(Q.__webglFramebuffer[o][v],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+o,v);else Ie(Q.__webglFramebuffer[o],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let o=0,v=me.length;o<v;o++){const M=me[o],I=n.get(M);t.bindTexture(i.TEXTURE_2D,I.__webglTexture),Le(i.TEXTURE_2D,M),Ie(Q.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0+o,i.TEXTURE_2D,0),m(M)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let o=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(o,ge.__webglTexture),Le(o,b),b.mipmaps&&b.mipmaps.length>0)for(let v=0;v<b.mipmaps.length;v++)Ie(Q.__webglFramebuffer[v],D,b,i.COLOR_ATTACHMENT0,o,v);else Ie(Q.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,o,0);m(b)&&p(o),t.unbindTexture()}D.depthBuffer&&Oe(D)}function wt(D){const b=D.textures;for(let Q=0,ge=b.length;Q<ge;Q++){const me=b[Q];if(m(me)){const he=R(D),Y=n.get(me).__webglTexture;t.bindTexture(he,Y),p(he),t.unbindTexture()}}}const mt=[],H=[];function nn(D){if(D.samples>0){if(dt(D)===!1){const b=D.textures,Q=D.width,ge=D.height;let me=i.COLOR_BUFFER_BIT;const he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(D),o=b.length>1;if(o)for(let v=0;v<b.length;v++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+v,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+v,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let v=0;v<b.length;v++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),o){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[v]);const M=n.get(b[v]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,M,0)}i.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,me,i.NEAREST),c===!0&&(mt.length=0,H.length=0,mt.push(i.COLOR_ATTACHMENT0+v),D.depthBuffer&&D.resolveDepthBuffer===!1&&(mt.push(he),H.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),o)for(let v=0;v<b.length;v++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+v,i.RENDERBUFFER,Y.__webglColorRenderbuffer[v]);const M=n.get(b[v]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+v,i.TEXTURE_2D,M,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xt(D){return Math.min(r.maxSamples,D.samples)}function dt(D){const b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(D){const b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function St(D,b){const Q=D.colorSpace,ge=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==ls&&Q!==Gi&&(Ut.getTransfer(Q)===Ot?(ge!==ni||me!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),b}function Ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=O,this.resetTextureUnits=Z,this.setTexture2D=te,this.setTexture2DArray=ie,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=ze,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=dt}function P1(i,e){function t(n,r=Gi){let s;const a=Ut.getTransfer(r);if(n===Ci)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.BYTE;if(n===qu)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===Tr)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===ju)return i.RGB;if(n===ni)return i.RGBA;if(n===Ju)return i.LUMINANCE;if(n===Qu)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===th)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Ba||n===Oa||n===Ha||n===Xa)if(a===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===zl||n===Fl||n===Nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ul)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Ol||n===Hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bl||n===Ol)return a===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===Gl||n===Vl||n===Wl||n===Zl||n===Yl||n===ql||n===$l||n===Kl||n===jl||n===Jl||n===Ql||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===nc||n===ic)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ga)return a===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===rc||n===sc||n===ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ga)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`;class I1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new vn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ji({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k1 extends us{constructor(e,t){super();const n=this;let r=null,s=1,a=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,g=null,x=null;const _=new I1,m=t.getContextAttributes();let p=null,R=null;const P=[],w=[],N=new pt;let U=null;const T=new Dn;T.viewport=new Ht;const L=new Dn;L.viewport=new Ht;const S=[T,L],y=new e0;let z=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Ee=P[ue];return Ee===void 0&&(Ee=new No,P[ue]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ue){let Ee=P[ue];return Ee===void 0&&(Ee=new No,P[ue]=Ee),Ee.getGripSpace()},this.getHand=function(ue){let Ee=P[ue];return Ee===void 0&&(Ee=new No,P[ue]=Ee),Ee.getHandSpace()};function O(ue){const Ee=w.indexOf(ue.inputSource);if(Ee===-1)return;const Ie=P[Ee];Ie!==void 0&&(Ie.update(ue.inputSource,ue.frame,d||a),Ie.dispatchEvent({type:ue.type,data:ue.inputSource}))}function K(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",te);for(let ue=0;ue<P.length;ue++){const Ee=w[ue];Ee!==null&&(w[ue]=null,P[ue].disconnect(Ee))}z=null,Z=null,_.reset(),e.setRenderTarget(p),g=null,f=null,h=null,r=null,R=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){s=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){l=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(ue){d=ue},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ue){if(r=ue,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",K),r.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(N),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Pe=null,Ce=null;m.depth&&(Ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=m.stencil?Bs:Ns,Pe=m.stencil?Fs:Tr);const Oe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new Ar(f.textureWidth,f.textureHeight,{format:ni,type:Ci,depthTexture:new gh(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Ie),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Ar(g.framebufferWidth,g.framebufferHeight,{format:ni,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(l),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(ue){for(let Ee=0;Ee<ue.removed.length;Ee++){const Ie=ue.removed[Ee],Pe=w.indexOf(Ie);Pe>=0&&(w[Pe]=null,P[Pe].disconnect(Ie))}for(let Ee=0;Ee<ue.added.length;Ee++){const Ie=ue.added[Ee];let Pe=w.indexOf(Ie);if(Pe===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=w.length){w.push(Ie),Pe=Oe;break}else if(w[Oe]===null){w[Oe]=Ie,Pe=Oe;break}if(Pe===-1)break}const Ce=P[Pe];Ce&&Ce.connect(Ie)}}const ie=new B,ce=new B;function oe(ue,Ee,Ie){ie.setFromMatrixPosition(Ee.matrixWorld),ce.setFromMatrixPosition(Ie.matrixWorld);const Pe=ie.distanceTo(ce),Ce=Ee.projectionMatrix.elements,Oe=Ie.projectionMatrix.elements,ze=Ce[14]/(Ce[10]-1),ee=Ce[14]/(Ce[10]+1),wt=(Ce[9]+1)/Ce[5],mt=(Ce[9]-1)/Ce[5],H=(Ce[8]-1)/Ce[0],nn=(Oe[8]+1)/Oe[0],xt=ze*H,dt=ze*nn,Ve=Pe/(-H+nn),St=Ve*-H;if(Ee.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(St),ue.translateZ(Ve),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Ce[10]===-1)ue.projectionMatrix.copy(Ee.projectionMatrix),ue.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const Ze=ze+Ve,D=ee+Ve,b=xt-St,Q=dt+(Pe-St),ge=wt*ee/D*Ze,me=mt*ee/D*Ze;ue.projectionMatrix.makePerspective(b,Q,ge,me,Ze,D),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function Me(ue,Ee){Ee===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Ee.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(r===null)return;let Ee=ue.near,Ie=ue.far;_.texture!==null&&(_.depthNear>0&&(Ee=_.depthNear),_.depthFar>0&&(Ie=_.depthFar)),y.near=L.near=T.near=Ee,y.far=L.far=T.far=Ie,(z!==y.near||Z!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),z=y.near,Z=y.far),T.layers.mask=ue.layers.mask|2,L.layers.mask=ue.layers.mask|4,y.layers.mask=T.layers.mask|L.layers.mask;const Pe=ue.parent,Ce=y.cameras;Me(y,Pe);for(let Oe=0;Oe<Ce.length;Oe++)Me(Ce[Oe],Pe);Ce.length===2?oe(y,T,L):y.projectionMatrix.copy(T.projectionMatrix),Ue(ue,y,Pe)};function Ue(ue,Ee,Ie){Ie===null?ue.matrix.copy(Ee.matrixWorld):(ue.matrix.copy(Ie.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Ee.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Ee.projectionMatrix),ue.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Os*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(ue){c=ue,f!==null&&(f.fixedFoveation=ue),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ue)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ve=null;function Le(ue,Ee){if(u=Ee.getViewerPose(d||a),x=Ee,u!==null){const Ie=u.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Pe=!1;Ie.length!==y.cameras.length&&(y.cameras.length=0,Pe=!0);for(let ze=0;ze<Ie.length;ze++){const ee=Ie[ze];let wt=null;if(g!==null)wt=g.getViewport(ee);else{const H=h.getViewSubImage(f,ee);wt=H.viewport,ze===0&&(e.setRenderTargetTextures(R,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(R))}let mt=S[ze];mt===void 0&&(mt=new Dn,mt.layers.enable(ze),mt.viewport=new Ht,S[ze]=mt),mt.matrix.fromArray(ee.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ee.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(wt.x,wt.y,wt.width,wt.height),ze===0&&(y.matrix.copy(mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Pe===!0&&y.cameras.push(mt)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const ze=h.getDepthInformation(Ie[0]);ze&&ze.isValid&&ze.texture&&_.init(e,ze,r.renderState)}}for(let Ie=0;Ie<P.length;Ie++){const Pe=w[Ie],Ce=P[Ie];Pe!==null&&Ce!==void 0&&Ce.update(Pe,Ee,d||a)}ve&&ve(ue,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),x=null}const ct=new bh;ct.setAnimationLoop(Le),this.setAnimationLoop=function(ue){ve=ue},this.dispose=function(){}}}const or=new hi,U1=new Gt;function z1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,R,P,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&g(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,R,P):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=e.get(p),P=R.envMap,w=R.envMapRotation;P&&(m.envMap.value=P,or.copy(w),or.x*=-1,or.y*=-1,or.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(or)),m.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=P*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const R=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function F1(i,e,t,n){let r={},s={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,P){const w=P.program;n.uniformBlockBinding(R,w)}function d(R,P){let w=r[R.id];w===void 0&&(x(R),w=u(R),r[R.id]=w,R.addEventListener("dispose",m));const N=P.program;n.updateUBOMapping(R,N);const U=e.render.frame;s[R.id]!==U&&(f(R),s[R.id]=U)}function u(R){const P=h();R.__bindingPointIndex=P;const w=i.createBuffer(),N=R.__size,U=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,N,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,w),w}function h(){for(let R=0;R<l;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const P=r[R.id],w=R.uniforms,N=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let U=0,T=w.length;U<T;U++){const L=Array.isArray(w[U])?w[U]:[w[U]];for(let S=0,y=L.length;S<y;S++){const z=L[S];if(g(z,U,S,N)===!0){const Z=z.__offset,O=Array.isArray(z.value)?z.value:[z.value];let K=0;for(let te=0;te<O.length;te++){const ie=O[te],ce=_(ie);typeof ie=="number"||typeof ie=="boolean"?(z.__data[0]=ie,i.bufferSubData(i.UNIFORM_BUFFER,Z+K,z.__data)):ie.isMatrix3?(z.__data[0]=ie.elements[0],z.__data[1]=ie.elements[1],z.__data[2]=ie.elements[2],z.__data[3]=0,z.__data[4]=ie.elements[3],z.__data[5]=ie.elements[4],z.__data[6]=ie.elements[5],z.__data[7]=0,z.__data[8]=ie.elements[6],z.__data[9]=ie.elements[7],z.__data[10]=ie.elements[8],z.__data[11]=0):(ie.toArray(z.__data,K),K+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(R,P,w,N){const U=R.value,T=P+"_"+w;if(N[T]===void 0)return typeof U=="number"||typeof U=="boolean"?N[T]=U:N[T]=U.clone(),!0;{const L=N[T];if(typeof U=="number"||typeof U=="boolean"){if(L!==U)return N[T]=U,!0}else if(L.equals(U)===!1)return L.copy(U),!0}return!1}function x(R){const P=R.uniforms;let w=0;const N=16;for(let T=0,L=P.length;T<L;T++){const S=Array.isArray(P[T])?P[T]:[P[T]];for(let y=0,z=S.length;y<z;y++){const Z=S[y],O=Array.isArray(Z.value)?Z.value:[Z.value];for(let K=0,te=O.length;K<te;K++){const ie=O[K],ce=_(ie),oe=w%N,Me=oe%ce.boundary,Ue=oe+Me;w+=Me,Ue!==0&&N-Ue<ce.storage&&(w+=N-Ue),Z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=ce.storage}}}const U=w%N;return U>0&&(w+=N-U),R.__size=w,R.__cache={},this}function _(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function m(R){const P=R.target;P.removeEventListener("dispose",m);const w=a.indexOf(P.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function p(){for(const R in r)i.deleteBuffer(r[R]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}class N1{constructor(e={}){const{canvas:t=dp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const R=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let N=!1;this._outputColorSpace=Kt;let U=0,T=0,L=null,S=-1,y=null;const z=new Ht,Z=new Ht;let O=null;const K=new Ke(0);let te=0,ie=t.width,ce=t.height,oe=1,Me=null,Ue=null;const ve=new Ht(0,0,ie,ce),Le=new Ht(0,0,ie,ce);let ct=!1;const ue=new Ic;let Ee=!1,Ie=!1;const Pe=new Gt,Ce=new Gt,Oe=new B,ze=new Ht,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function mt(){return L===null?oe:1}let H=n;function nn(A,q){return t.getContext(A,q)}try{const A={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sc}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",E,!1),t.addEventListener("webglcontextcreationerror",C,!1),H===null){const q="webgl2";if(H=nn(q,A),H===null)throw nn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xt,dt,Ve,St,Ze,D,b,Q,ge,me,he,Y,o,v,M,I,F,j,W,J,le,fe,tt,G;function Re(){xt=new qg(H),xt.init(),fe=new P1(H,xt),dt=new Hg(H,xt,e,fe),Ve=new R1(H,xt),dt.reverseDepthBuffer&&f&&Ve.buffers.depth.setReversed(!0),St=new jg(H),Ze=new m1,D=new C1(H,xt,Ve,Ze,dt,fe,St),b=new Gg(w),Q=new Yg(w),ge=new i0(H),tt=new Bg(H,ge),me=new $g(H,ge,St,tt),he=new Qg(H,me,ge,St),W=new Jg(H,dt,D),I=new Xg(Ze),Y=new p1(w,b,Q,xt,dt,tt,I),o=new z1(w,Ze),v=new x1,M=new M1(xt),j=new Ng(w,b,Q,Ve,he,g,c),F=new T1(w,he,dt),G=new F1(H,St,dt,Ve),J=new Og(H,xt,St),le=new Kg(H,xt,St),St.programs=Y.programs,w.capabilities=dt,w.extensions=xt,w.properties=Ze,w.renderLists=v,w.shadowMap=F,w.state=Ve,w.info=St}Re();const ne=new k1(w,H);this.xr=ne,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(A){A!==void 0&&(oe=A,this.setSize(ie,ce,!1))},this.getSize=function(A){return A.set(ie,ce)},this.setSize=function(A,q,re=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,ce=q,t.width=Math.floor(A*oe),t.height=Math.floor(q*oe),re===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ie*oe,ce*oe).floor()},this.setDrawingBufferSize=function(A,q,re){ie=A,ce=q,oe=re,t.width=Math.floor(A*re),t.height=Math.floor(q*re),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(ve)},this.setViewport=function(A,q,re,se){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,q,re,se),Ve.viewport(z.copy(ve).multiplyScalar(oe).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,q,re,se){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,q,re,se),Ve.scissor(Z.copy(Le).multiplyScalar(oe).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){Ve.setScissorTest(ct=A)},this.setOpaqueSort=function(A){Me=A},this.setTransparentSort=function(A){Ue=A},this.getClearColor=function(A){return A.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,re=!0){let se=0;if(A){let $=!1;if(L!==null){const Ae=L.texture.format;$=Ae===Rc||Ae===Ac||Ae===Tc}if($){const Ae=L.texture.type,Ne=Ae===Ci||Ae===Tr||Ae===zs||Ae===Fs||Ae===wc||Ae===Ec,Ge=j.getClearColor(),We=j.getClearAlpha(),ft=Ge.r,ut=Ge.g,nt=Ge.b;Ne?(x[0]=ft,x[1]=ut,x[2]=nt,x[3]=We,H.clearBufferuiv(H.COLOR,0,x)):(_[0]=ft,_[1]=ut,_[2]=nt,_[3]=We,H.clearBufferiv(H.COLOR,0,_))}else se|=H.COLOR_BUFFER_BIT}q&&(se|=H.DEPTH_BUFFER_BIT),re&&(se|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",E,!1),t.removeEventListener("webglcontextcreationerror",C,!1),j.dispose(),v.dispose(),M.dispose(),Ze.dispose(),b.dispose(),Q.dispose(),he.dispose(),tt.dispose(),G.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Fe),ne.removeEventListener("sessionend",ye),Se.stop()};function pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function E(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const A=St.autoReset,q=F.enabled,re=F.autoUpdate,se=F.needsUpdate,$=F.type;Re(),St.autoReset=A,F.enabled=q,F.autoUpdate=re,F.needsUpdate=se,F.type=$}function C(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function X(A){const q=A.target;q.removeEventListener("dispose",X),V(q)}function V(A){k(A),Ze.remove(A)}function k(A){const q=Ze.get(A).programs;q!==void 0&&(q.forEach(function(re){Y.releaseProgram(re)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,re,se,$,Ae){q===null&&(q=ee);const Ne=$.isMesh&&$.matrixWorld.determinant()<0,Ge=Et(A,q,re,se,$);Ve.setMaterial(se,Ne);let We=re.index,ft=1;if(se.wireframe===!0){if(We=me.getWireframeAttribute(re),We===void 0)return;ft=2}const ut=re.drawRange,nt=re.attributes.position;let Pt=ut.start*ft,Ft=(ut.start+ut.count)*ft;Ae!==null&&(Pt=Math.max(Pt,Ae.start*ft),Ft=Math.min(Ft,(Ae.start+Ae.count)*ft)),We!==null?(Pt=Math.max(Pt,0),Ft=Math.min(Ft,We.count)):nt!=null&&(Pt=Math.max(Pt,0),Ft=Math.min(Ft,nt.count));const Qt=Ft-Pt;if(Qt<0||Qt===1/0)return;tt.setup($,se,Ge,re,We);let $t,It=J;if(We!==null&&($t=ge.get(We),It=le,It.setIndex($t)),$.isMesh)se.wireframe===!0?(Ve.setLineWidth(se.wireframeLinewidth*mt()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if($.isLine){let rt=se.linewidth;rt===void 0&&(rt=1),Ve.setLineWidth(rt*mt()),$.isLineSegments?It.setMode(H.LINES):$.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else $.isPoints?It.setMode(H.POINTS):$.isSprite&&It.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Va("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))It.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const rt=$._multiDrawStarts,hn=$._multiDrawCounts,Nt=$._multiDrawCount,Zn=We?ge.get(We).bytesPerElement:1,Cr=Ze.get(se).currentProgram.getUniforms();for(let An=0;An<Nt;An++)Cr.setValue(H,"_gl_DrawID",An),It.render(rt[An]/Zn,hn[An])}else if($.isInstancedMesh)It.renderInstances(Pt,Qt,$.count);else if(re.isInstancedBufferGeometry){const rt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,hn=Math.min(re.instanceCount,rt);It.renderInstances(Pt,Qt,hn)}else It.render(Pt,Qt)};function de(A,q,re){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=Mn,A.needsUpdate=!0,ot(A,q,re),A.side=Ki,A.needsUpdate=!0,ot(A,q,re),A.side=Tn):ot(A,q,re)}this.compile=function(A,q,re=null){re===null&&(re=A),p=M.get(re),p.init(q),P.push(p),re.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),A!==re&&A.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();const se=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ae=$.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){const Ge=Ae[Ne];de(Ge,re,$),se.add(Ge)}else de(Ae,re,$),se.add(Ae)}),p=P.pop(),se},this.compileAsync=function(A,q,re=null){const se=this.compile(A,q,re);return new Promise($=>{function Ae(){if(se.forEach(function(Ne){Ze.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){$(A);return}setTimeout(Ae,10)}xt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let we=null;function be(A){we&&we(A)}function Fe(){Se.stop()}function ye(){Se.start()}const Se=new bh;Se.setAnimationLoop(be),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(A){we=A,ne.setAnimationLoop(A),A===null?Se.stop():Se.start()},ne.addEventListener("sessionstart",Fe),ne.addEventListener("sessionend",ye),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(q),q=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,q,L),p=M.get(A,P.length),p.init(q),P.push(p),Ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ue.setFromProjectionMatrix(Ce),Ie=this.localClippingEnabled,Ee=I.init(this.clippingPlanes,Ie),m=v.get(A,R.length),m.init(),R.push(m),ne.enabled===!0&&ne.isPresenting===!0){const Ae=w.xr.getDepthSensingMesh();Ae!==null&&it(Ae,q,-1/0,w.sortObjects)}it(A,q,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(Me,Ue),wt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,wt&&j.addToRenderList(m,A),this.info.render.frame++,Ee===!0&&I.beginShadows();const re=p.state.shadowsArray;F.render(re,A,q),Ee===!0&&I.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=m.opaque,$=m.transmissive;if(p.setupLights(),q.isArrayCamera){const Ae=q.cameras;if($.length>0)for(let Ne=0,Ge=Ae.length;Ne<Ge;Ne++){const We=Ae[Ne];De(se,$,A,We)}wt&&j.render(A);for(let Ne=0,Ge=Ae.length;Ne<Ge;Ne++){const We=Ae[Ne];ht(m,A,We,We.viewport)}}else $.length>0&&De(se,$,A,q),wt&&j.render(A),ht(m,A,q);L!==null&&T===0&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(w,A,q),tt.resetDefaultState(),S=-1,y=null,P.pop(),P.length>0?(p=P[P.length-1],Ee===!0&&I.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function it(A,q,re,se){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ue.intersectsSprite(A)){se&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);const Ne=he.update(A),Ge=A.material;Ge.visible&&m.push(A,Ne,Ge,re,ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ue.intersectsObject(A))){const Ne=he.update(A),Ge=A.material;if(se&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ze.copy(Ne.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ge)){const We=Ne.groups;for(let ft=0,ut=We.length;ft<ut;ft++){const nt=We[ft],Pt=Ge[nt.materialIndex];Pt&&Pt.visible&&m.push(A,Ne,Pt,re,ze.z,nt)}}else Ge.visible&&m.push(A,Ne,Ge,re,ze.z,null)}}const Ae=A.children;for(let Ne=0,Ge=Ae.length;Ne<Ge;Ne++)it(Ae[Ne],q,re,se)}function ht(A,q,re,se){const $=A.opaque,Ae=A.transmissive,Ne=A.transparent;p.setupLightsView(re),Ee===!0&&I.setGlobalState(w.clippingPlanes,re),se&&Ve.viewport(z.copy(se)),$.length>0&&Be($,q,re),Ae.length>0&&Be(Ae,q,re),Ne.length>0&&Be(Ne,q,re),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function De(A,q,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Ar(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?qs:Ci,minFilter:gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Ae=p.state.transmissionRenderTarget[se.id],Ne=se.viewport||z;Ae.setSize(Ne.z*w.transmissionResolutionScale,Ne.w*w.transmissionResolutionScale);const Ge=w.getRenderTarget();w.setRenderTarget(Ae),w.getClearColor(K),te=w.getClearAlpha(),te<1&&w.setClearColor(16777215,.5),w.clear(),wt&&j.render(re);const We=w.toneMapping;w.toneMapping=qi;const ft=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),Ee===!0&&I.setGlobalState(w.clippingPlanes,se),Be(A,re,se),D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let nt=0,Pt=q.length;nt<Pt;nt++){const Ft=q[nt],Qt=Ft.object,$t=Ft.geometry,It=Ft.material,rt=Ft.group;if(It.side===Tn&&Qt.layers.test(se.layers)){const hn=It.side;It.side=Mn,It.needsUpdate=!0,st(Qt,re,se,$t,It,rt),It.side=hn,It.needsUpdate=!0,ut=!0}}ut===!0&&(D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae))}w.setRenderTarget(Ge),w.setClearColor(K,te),ft!==void 0&&(se.viewport=ft),w.toneMapping=We}function Be(A,q,re){const se=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ae=A.length;$<Ae;$++){const Ne=A[$],Ge=Ne.object,We=Ne.geometry,ft=Ne.group;let ut=Ne.material;ut.allowOverride===!0&&se!==null&&(ut=se),Ge.layers.test(re.layers)&&st(Ge,q,re,We,ut,ft)}}function st(A,q,re,se,$,Ae){A.onBeforeRender(w,q,re,se,$,Ae),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(w,q,re,se,A,Ae),$.transparent===!0&&$.side===Tn&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,w.renderBufferDirect(re,q,se,$,A,Ae),$.side=Ki,$.needsUpdate=!0,w.renderBufferDirect(re,q,se,$,A,Ae),$.side=Tn):w.renderBufferDirect(re,q,se,$,A,Ae),A.onAfterRender(w,q,re,se,$,Ae)}function ot(A,q,re){q.isScene!==!0&&(q=ee);const se=Ze.get(A),$=p.state.lights,Ae=p.state.shadowsArray,Ne=$.state.version,Ge=Y.getParameters(A,$.state,Ae,q,re),We=Y.getProgramCacheKey(Ge);let ft=se.programs;se.environment=A.isMeshStandardMaterial?q.environment:null,se.fog=q.fog,se.envMap=(A.isMeshStandardMaterial?Q:b).get(A.envMap||se.environment),se.envMapRotation=se.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,ft===void 0&&(A.addEventListener("dispose",X),ft=new Map,se.programs=ft);let ut=ft.get(We);if(ut!==void 0){if(se.currentProgram===ut&&se.lightsStateVersion===Ne)return fn(A,Ge),ut}else Ge.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ge,w),ut=Y.acquireProgram(Ge,We),ft.set(We,ut),se.uniforms=Ge.uniforms;const nt=se.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(nt.clippingPlanes=I.uniform),fn(A,Ge),se.needsLights=sn(A),se.lightsStateVersion=Ne,se.needsLights&&(nt.ambientLightColor.value=$.state.ambient,nt.lightProbe.value=$.state.probe,nt.directionalLights.value=$.state.directional,nt.directionalLightShadows.value=$.state.directionalShadow,nt.spotLights.value=$.state.spot,nt.spotLightShadows.value=$.state.spotShadow,nt.rectAreaLights.value=$.state.rectArea,nt.ltc_1.value=$.state.rectAreaLTC1,nt.ltc_2.value=$.state.rectAreaLTC2,nt.pointLights.value=$.state.point,nt.pointLightShadows.value=$.state.pointShadow,nt.hemisphereLights.value=$.state.hemi,nt.directionalShadowMap.value=$.state.directionalShadowMap,nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,nt.spotShadowMap.value=$.state.spotShadowMap,nt.spotLightMatrix.value=$.state.spotLightMatrix,nt.spotLightMap.value=$.state.spotLightMap,nt.pointShadowMap.value=$.state.pointShadowMap,nt.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=ut,se.uniformsList=null,ut}function rn(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Wa.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function fn(A,q){const re=Ze.get(A);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function Et(A,q,re,se,$){q.isScene!==!0&&(q=ee),D.resetTextureUnits();const Ae=q.fog,Ne=se.isMeshStandardMaterial?q.environment:null,Ge=L===null?w.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ls,We=(se.isMeshStandardMaterial?Q:b).get(se.envMap||Ne),ft=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ut=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),nt=!!re.morphAttributes.position,Pt=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color;let Qt=qi;se.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Qt=w.toneMapping);const $t=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,It=$t!==void 0?$t.length:0,rt=Ze.get(se),hn=p.state.lights;if(Ee===!0&&(Ie===!0||A!==y)){const bn=A===y&&se.id===S;I.setState(se,A,bn)}let Nt=!1;se.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==hn.state.version||rt.outputColorSpace!==Ge||$.isBatchedMesh&&rt.batching===!1||!$.isBatchedMesh&&rt.batching===!0||$.isBatchedMesh&&rt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&rt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&rt.instancing===!1||!$.isInstancedMesh&&rt.instancing===!0||$.isSkinnedMesh&&rt.skinning===!1||!$.isSkinnedMesh&&rt.skinning===!0||$.isInstancedMesh&&rt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&rt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&rt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&rt.instancingMorph===!1&&$.morphTexture!==null||rt.envMap!==We||se.fog===!0&&rt.fog!==Ae||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==I.numPlanes||rt.numIntersection!==I.numIntersection)||rt.vertexAlphas!==ft||rt.vertexTangents!==ut||rt.morphTargets!==nt||rt.morphNormals!==Pt||rt.morphColors!==Ft||rt.toneMapping!==Qt||rt.morphTargetsCount!==It)&&(Nt=!0):(Nt=!0,rt.__version=se.version);let Zn=rt.currentProgram;Nt===!0&&(Zn=ot(se,q,$));let Cr=!1,An=!1,gs=!1;const Zt=Zn.getUniforms(),Fn=rt.uniforms;if(Ve.useProgram(Zn.program)&&(Cr=!0,An=!0,gs=!0),se.id!==S&&(S=se.id,An=!0),Cr||y!==A){Ve.buffers.depth.getReversed()?(Pe.copy(A.projectionMatrix),hp(Pe),fp(Pe),Zt.setValue(H,"projectionMatrix",Pe)):Zt.setValue(H,"projectionMatrix",A.projectionMatrix),Zt.setValue(H,"viewMatrix",A.matrixWorldInverse);const wn=Zt.map.cameraPosition;wn!==void 0&&wn.setValue(H,Oe.setFromMatrixPosition(A.matrixWorld)),dt.logarithmicDepthBuffer&&Zt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Zt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,An=!0,gs=!0)}if($.isSkinnedMesh){Zt.setOptional(H,$,"bindMatrix"),Zt.setOptional(H,$,"bindMatrixInverse");const bn=$.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Zt.setValue(H,"boneTexture",bn.boneTexture,D))}$.isBatchedMesh&&(Zt.setOptional(H,$,"batchingTexture"),Zt.setValue(H,"batchingTexture",$._matricesTexture,D),Zt.setOptional(H,$,"batchingIdTexture"),Zt.setValue(H,"batchingIdTexture",$._indirectTexture,D),Zt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Zt.setValue(H,"batchingColorTexture",$._colorsTexture,D));const Nn=re.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&W.update($,re,Zn),(An||rt.receiveShadow!==$.receiveShadow)&&(rt.receiveShadow=$.receiveShadow,Zt.setValue(H,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Fn.envMap.value=We,Fn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&q.environment!==null&&(Fn.envMapIntensity.value=q.environmentIntensity),An&&(Zt.setValue(H,"toneMappingExposure",w.toneMappingExposure),rt.needsLights&&Jt(Fn,gs),Ae&&se.fog===!0&&o.refreshFogUniforms(Fn,Ae),o.refreshMaterialUniforms(Fn,se,oe,ce,p.state.transmissionRenderTarget[A.id]),Wa.upload(H,rn(rt),Fn,D)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Wa.upload(H,rn(rt),Fn,D),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Zt.setValue(H,"center",$.center),Zt.setValue(H,"modelViewMatrix",$.modelViewMatrix),Zt.setValue(H,"normalMatrix",$.normalMatrix),Zt.setValue(H,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const bn=se.uniformsGroups;for(let wn=0,xo=bn.length;wn<xo;wn++){const tr=bn[wn];G.update(tr,Zn),G.bind(tr,Zn)}}return Zn}function Jt(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function sn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,q,re){const se=Ze.get(A);se.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ze.get(A.texture).__webglTexture=q,Ze.get(A.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:re,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const re=Ze.get(A);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0};const zt=H.createFramebuffer();this.setRenderTarget=function(A,q=0,re=0){L=A,U=q,T=re;let se=!0,$=null,Ae=!1,Ne=!1;if(A){const We=Ze.get(A);if(We.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(H.FRAMEBUFFER,null),se=!1;else if(We.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(We.__hasExternalTextures)D.rebindTextures(A,Ze.get(A.texture).__webglTexture,Ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const nt=A.depthTexture;if(We.__boundDepthTexture!==nt){if(nt!==null&&Ze.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const ft=A.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(Ne=!0);const ut=Ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ut[q])?$=ut[q][re]:$=ut[q],Ae=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?$=Ze.get(A).__webglMultisampledFramebuffer:Array.isArray(ut)?$=ut[re]:$=ut,z.copy(A.viewport),Z.copy(A.scissor),O=A.scissorTest}else z.copy(ve).multiplyScalar(oe).floor(),Z.copy(Le).multiplyScalar(oe).floor(),O=ct;if(re!==0&&($=zt),Ve.bindFramebuffer(H.FRAMEBUFFER,$)&&se&&Ve.drawBuffers(A,$),Ve.viewport(z),Ve.scissor(Z),Ve.setScissorTest(O),Ae){const We=Ze.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,We.__webglTexture,re)}else if(Ne){const We=Ze.get(A.texture),ft=q;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.__webglTexture,re,ft)}else if(A!==null&&re!==0){const We=Ze.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,We.__webglTexture,re)}S=-1},this.readRenderTargetPixels=function(A,q,re,se,$,Ae,Ne){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ge=Ge[Ne]),Ge){Ve.bindFramebuffer(H.FRAMEBUFFER,Ge);try{const We=A.texture,ft=We.format,ut=We.type;if(!dt.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-se&&re>=0&&re<=A.height-$&&H.readPixels(q,re,se,$,fe.convert(ft),fe.convert(ut),Ae)}finally{const We=L!==null?Ze.get(L).__webglFramebuffer:null;Ve.bindFramebuffer(H.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,q,re,se,$,Ae,Ne){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ge=Ge[Ne]),Ge)if(q>=0&&q<=A.width-se&&re>=0&&re<=A.height-$){Ve.bindFramebuffer(H.FRAMEBUFFER,Ge);const We=A.texture,ft=We.format,ut=We.type;if(!dt.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.bufferData(H.PIXEL_PACK_BUFFER,Ae.byteLength,H.STREAM_READ),H.readPixels(q,re,se,$,fe.convert(ft),fe.convert(ut),0);const Pt=L!==null?Ze.get(L).__webglFramebuffer:null;Ve.bindFramebuffer(H.FRAMEBUFFER,Pt);const Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await up(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ae),H.deleteBuffer(nt),H.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,re=0){const se=Math.pow(2,-re),$=Math.floor(A.image.width*se),Ae=Math.floor(A.image.height*se),Ne=q!==null?q.x:0,Ge=q!==null?q.y:0;D.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Ne,Ge,$,Ae),Ve.unbindTexture()};const Wt=H.createFramebuffer(),oi=H.createFramebuffer();this.copyTextureToTexture=function(A,q,re=null,se=null,$=0,Ae=null){Ae===null&&($!==0?(Va("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=$,$=0):Ae=0);let Ne,Ge,We,ft,ut,nt,Pt,Ft,Qt;const $t=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(re!==null)Ne=re.max.x-re.min.x,Ge=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,ft=re.min.x,ut=re.min.y,nt=re.isBox3?re.min.z:0;else{const Nn=Math.pow(2,-$);Ne=Math.floor($t.width*Nn),Ge=Math.floor($t.height*Nn),A.isDataArrayTexture?We=$t.depth:A.isData3DTexture?We=Math.floor($t.depth*Nn):We=1,ft=0,ut=0,nt=0}se!==null?(Pt=se.x,Ft=se.y,Qt=se.z):(Pt=0,Ft=0,Qt=0);const It=fe.convert(q.format),rt=fe.convert(q.type);let hn;q.isData3DTexture?(D.setTexture3D(q,0),hn=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),hn=H.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),hn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);const Nt=H.getParameter(H.UNPACK_ROW_LENGTH),Zn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Cr=H.getParameter(H.UNPACK_SKIP_PIXELS),An=H.getParameter(H.UNPACK_SKIP_ROWS),gs=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,$t.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,$t.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ft),H.pixelStorei(H.UNPACK_SKIP_ROWS,ut),H.pixelStorei(H.UNPACK_SKIP_IMAGES,nt);const Zt=A.isDataArrayTexture||A.isData3DTexture,Fn=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Nn=Ze.get(A),bn=Ze.get(q),wn=Ze.get(Nn.__renderTarget),xo=Ze.get(bn.__renderTarget);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let tr=0;tr<We;tr++)Zt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.get(A).__webglTexture,$,nt+tr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.get(q).__webglTexture,Ae,Qt+tr)),H.blitFramebuffer(ft,ut,Ne,Ge,Pt,Ft,Ne,Ge,H.DEPTH_BUFFER_BIT,H.NEAREST);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ze.has(A)){const Nn=Ze.get(A),bn=Ze.get(q);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,Wt),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,oi);for(let wn=0;wn<We;wn++)Zt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nn.__webglTexture,$,nt+wn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nn.__webglTexture,$),Fn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,Ae,Qt+wn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,Ae),$!==0?H.blitFramebuffer(ft,ut,Ne,Ge,Pt,Ft,Ne,Ge,H.COLOR_BUFFER_BIT,H.NEAREST):Fn?H.copyTexSubImage3D(hn,Ae,Pt,Ft,Qt+wn,ft,ut,Ne,Ge):H.copyTexSubImage2D(hn,Ae,Pt,Ft,ft,ut,Ne,Ge);Ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fn?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(hn,Ae,Pt,Ft,Qt,Ne,Ge,We,It,rt,$t.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(hn,Ae,Pt,Ft,Qt,Ne,Ge,We,It,$t.data):H.texSubImage3D(hn,Ae,Pt,Ft,Qt,Ne,Ge,We,It,rt,$t):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ae,Pt,Ft,Ne,Ge,It,rt,$t.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ae,Pt,Ft,$t.width,$t.height,It,$t.data):H.texSubImage2D(H.TEXTURE_2D,Ae,Pt,Ft,Ne,Ge,It,rt,$t);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Cr),H.pixelStorei(H.UNPACK_SKIP_ROWS,An),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gs),Ae===0&&q.generateMipmaps&&H.generateMipmap(hn),Ve.unbindTexture()},this.copyTextureToTexture3D=function(A,q,re=null,se=null,$=0){return Va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,re,se,$)},this.initRenderTarget=function(A){Ze.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Ve.unbindTexture()},this.resetState=function(){U=0,T=0,L=null,Ve.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}function mu(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function $e(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function je(i,e,t,n,r=.08){for(let s=0;s<16;s++){const a=n()*e,l=n()*t,c=24+n()*(Math.min(e,t)*.28),d=i.createRadialGradient(a,l,2,a,l,c),u=n()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const a=n()*e,l=n()*t,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,i.fillRect(a,l,c,c)}}function Je(i,e=1,t=1,n=!1){const r=new Mr(i);return r.colorSpace=Kt,r.wrapS=n?ti:ks,r.wrapT=n?ti:ks,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function lr(i,e,t,n,r,s){const a=Math.floor(t*.68);i.fillStyle=n,i.fillRect(0,a,e,t-a);const l=16;for(let c=0;c<e;c+=l)i.fillStyle=r,i.fillRect(c,a,2,t-a),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,a,2,t-a);i.fillStyle=s,i.fillRect(0,a-8,e,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,a+2,e,3),i.fillRect(0,a-9,e,2),i.fillStyle="#6B4C30",i.fillRect(0,t-22,e,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,t-23,e,2)}function B1(){const i=mu(4219),e=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#8E3B2E",o.fillRect(0,0,256,256);const v=8,M=256/v;for(let I=0;I<v;I++){const F=(i()-.5)*18;o.fillStyle=`rgb(${142+F}, ${59+F*.45}, ${46+F*.35})`,o.fillRect(I*M,0,M-1,256),o.strokeStyle="rgba(54, 18, 12, 0.24)",o.lineWidth=1.1;for(let j=0;j<6;j++){const W=I*M+3+i()*(M-6);o.beginPath(),o.moveTo(W,0),o.bezierCurveTo(W+(i()-.5)*4,85,W+(i()-.5)*4,170,W,256),o.stroke()}o.fillStyle="rgba(42, 16, 12, 0.55)",o.fillRect(I*M+M-2,0,2,256)}return je(o,256,256,i,.08),Je(Y,2,1)})(),t=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#C9BCA6",o.fillRect(0,0,256,256);for(let v=0;v<28;v++){const M=i()*256,I=i()*256,F=16+i()*48,j=o.createRadialGradient(M,I,2,M,I,F);j.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),j.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=j,o.fillRect(0,0,256,256)}o.strokeStyle="rgba(84, 68, 52, 0.36)",o.lineWidth=1.1;for(let v=0;v<6;v++){let M=i()*256,I=i()*200;o.beginPath(),o.moveTo(M,I);for(let F=0;F<5;F++)M+=(i()-.5)*22,I+=8+i()*16,o.lineTo(M,I);o.stroke()}return o.fillStyle="#735C44",o.fillRect(0,236,256,20),je(o,256,256,i,.11),Je(Y,2,1)})(),n=(()=>{const[Y,o]=$e(256,256),v=o.createLinearGradient(0,0,0,256);return v.addColorStop(0,"#F0E4CE"),v.addColorStop(1,"#E2D2B4"),o.fillStyle=v,o.fillRect(0,0,256,256),o.fillStyle="#7D5C3C",o.fillRect(0,230,256,26),o.fillStyle="rgba(46, 30, 16, 0.4)",o.fillRect(0,229,256,2),je(o,256,256,i,.08),Je(Y,2,1)})(),r=(()=>{const[Y,o]=$e(512,512);o.fillStyle="#8F7B64",o.fillRect(0,0,512,512);const v=10,M=512/v;for(let I=0;I<v;I++){const F=I*M,j=(i()-.5)*18;o.fillStyle=`rgb(${142+j}, ${122+j*.8}, ${98+j*.6})`,o.fillRect(0,F,512,M-1),o.fillStyle="rgba(54, 42, 30, 0.5)",o.fillRect(0,F+M-2,512,2)}for(let I=0;I<36;I++){const F=i()*512,j=i()*512,W=18+i()*52,J=o.createRadialGradient(F,j,2,F,j,W);J.addColorStop(0,"rgba(196, 186, 168, 0.24)"),J.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=J,o.fillRect(0,0,512,512)}return je(o,512,512,i,.1),Je(Y,2,2)})(),s=(()=>{const[Y,o]=$e(256,128);o.fillStyle="#7C8E6E",o.fillRect(0,0,256,128);for(let v=0;v<3;v++){const M=10+v*82;o.fillStyle="#6B7D5E",o.fillRect(M,14,72,98),o.strokeStyle="#DFC89E",o.lineWidth=3,o.strokeRect(M+4,18,64,90),o.fillStyle="#D4A14E",o.beginPath(),o.moveTo(M+36,52),o.lineTo(M+44,63),o.lineTo(M+36,74),o.lineTo(M+28,63),o.closePath(),o.fill(),o.fillStyle="#523620",o.beginPath(),o.arc(M+60,62,4,0,Math.PI*2),o.fill()}return je(o,256,128,i,.08),Je(Y,1,1,!0)})(),a=(()=>{const[Y,o]=$e(256,128);o.fillStyle="#5B3E26",o.fillRect(0,0,256,128);const v=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let M=0;M<2;M++){const I=M===0?58:118;o.fillStyle="#7A5434",o.fillRect(6,I,244,8);let F=12;for(;F<236;){const j=10+Math.floor(i()*11),W=32+Math.floor(i()*16);o.fillStyle=v[Math.floor(i()*v.length)],o.fillRect(F,I-W,j-1,W),o.strokeStyle="rgba(34, 22, 12, 0.5)",o.strokeRect(F,I-W,j-1,W),F+=j+1}}return je(o,256,128,i,.07),Je(Y,1,1,!0)})(),l=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#F0E5CE",o.fillRect(0,0,256,256);const v=32;for(let M=0;M<256;M+=v){o.fillStyle="rgba(132, 149, 108, 0.26)",o.fillRect(M+4,0,12,176),o.fillStyle="rgba(196, 152, 86, 0.24)",o.fillRect(M+19,0,4,176);for(let I=18;I<168;I+=36)o.strokeStyle="rgba(92, 110, 68, 0.58)",o.lineWidth=1.4,o.beginPath(),o.moveTo(M+26,I+12),o.quadraticCurveTo(M+29,I,M+26,I-10),o.stroke(),o.fillStyle="rgba(104, 124, 74, 0.62)",o.beginPath(),o.ellipse(M+23,I+2,3.2,1.8,-.5,0,Math.PI*2),o.ellipse(M+29,I-3,3.2,1.8,.5,0,Math.PI*2),o.fill(),o.fillStyle="rgba(162, 68, 52, 0.72)",o.beginPath(),o.arc(M+26,I-10,2.2,0,Math.PI*2),o.fill()}return lr(o,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),je(o,256,256,i,.07),Je(Y,2,1)})(),c=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#EFE4CF",o.fillRect(0,0,256,256),o.strokeStyle="rgba(108, 132, 148, 0.22)",o.lineWidth=1.4;for(let I=-256;I<512;I+=42)o.beginPath(),o.moveTo(I,0),o.lineTo(I+176,176),o.moveTo(I+176,0),o.lineTo(I,176),o.stroke();const v=6,M=4;for(let I=0;I<M;I++)for(let F=0;F<v;F++){const j=(F+I%2*.5)*(256/v),W=20+I*40;o.fillStyle="rgba(112, 130, 84, 0.65)",o.beginPath(),o.ellipse(j-6,W+4,5,2.5,-.5,0,Math.PI*2),o.ellipse(j+6,W+4,5,2.5,.5,0,Math.PI*2),o.fill();const J=(I+F)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";o.fillStyle=J;for(let le=0;le<5;le++){const fe=le/5*Math.PI*2;o.beginPath(),o.arc(j+Math.cos(fe)*4.2,W+Math.sin(fe)*4.2,2.8,0,Math.PI*2),o.fill()}o.fillStyle="#D8A852",o.beginPath(),o.arc(j,W,2.4,0,Math.PI*2),o.fill()}return lr(o,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),je(o,256,256,i,.07),Je(Y,2,1)})(),d=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#B89266",o.fillRect(0,0,256,256);const v=8,M=256/v;for(let I=0;I<v;I++){const F=(i()-.5)*22;o.fillStyle=`rgb(${182+F}, ${144+F*.8}, ${100+F*.6})`,o.fillRect(I*M,0,M-1,256),o.strokeStyle="rgba(72, 46, 22, 0.25)",o.lineWidth=1.1;for(let j=0;j<6;j++){const W=I*M+4+i()*(M-8);o.beginPath(),o.moveTo(W,0),o.quadraticCurveTo(W+(i()-.5)*5,128,W,256),o.stroke()}i()>.5&&(o.fillStyle="rgba(74, 46, 22, 0.38)",o.beginPath(),o.ellipse(I*M+M*.5,40+i()*170,3.5,6,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(54, 34, 16, 0.52)",o.fillRect(I*M+M-2,0,2,256)}return o.fillStyle="#624328",o.fillRect(0,232,256,24),je(o,256,256,i,.08),Je(Y,2,1)})(),u=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#ECDDC2",o.fillRect(0,0,256,256);for(let v=16;v<170;v+=32)for(let M=16;M<256;M+=32)o.strokeStyle="rgba(154, 114, 62, 0.38)",o.lineWidth=1.4,o.beginPath(),o.moveTo(M,v-10),o.lineTo(M+10,v),o.lineTo(M,v+10),o.lineTo(M-10,v),o.closePath(),o.stroke(),o.fillStyle="rgba(148, 72, 54, 0.45)",o.beginPath(),o.arc(M,v,2.5,0,Math.PI*2),o.fill();return lr(o,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),je(o,256,256,i,.07),Je(Y,2,1)})(),h=(()=>{const[Y,o]=$e(512,512);o.fillStyle="#B48A5E",o.fillRect(0,0,512,512);const v=10,M=512/v;for(let I=0;I<v;I++){const F=I*M,j=(i()-.5)*20;o.fillStyle=`rgb(${178+j}, ${136+j*.8}, ${92+j*.6})`,o.fillRect(0,F,512,M-1);const W=60+i()*390;o.fillStyle="rgba(62, 38, 18, 0.48)",o.fillRect(W,F,2,M),o.strokeStyle="rgba(84, 54, 28, 0.2)",o.lineWidth=1.2;for(let J=0;J<5;J++){const le=F+6+i()*(M-12);o.beginPath(),o.moveTo(0,le),o.quadraticCurveTo(256,le+(i()-.5)*6,512,le),o.stroke()}i()>.55&&(o.fillStyle="rgba(82, 50, 24, 0.36)",o.beginPath(),o.ellipse(40+i()*430,F+M*.5,6,3,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(58, 36, 18, 0.5)",o.fillRect(0,F+M-2,512,2)}return je(o,512,512,i,.08),Je(Y,3,2)})();function f(Y){return(Y+34)/68*1024}function g(Y){return(Y+29)/58*1024}function x(Y){const[o,v]=$e(1024,1024),M=mu(Y?9921:7713);v.fillStyle=Y?"#E4ECF0":"#6E804B",v.fillRect(0,0,1024,1024);for(let F=0;F<120;F++){const j=M()*1024,W=M()*1024,J=45+M()*135,le=v.createRadialGradient(j,W,4,j,W,J);if(Y){const fe=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];le.addColorStop(0,fe[Math.floor(M()*fe.length)])}else{const fe=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];le.addColorStop(0,fe[Math.floor(M()*fe.length)])}le.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=le,v.fillRect(0,0,1024,1024)}function I(F,j,W,J,le=.92){v.save(),v.translate(f(F),g(j)),v.scale(1,J/W*(68/58));const fe=W/68*1024,tt=v.createRadialGradient(0,0,fe*.38,0,0,fe);Y?(tt.addColorStop(0,`rgba(206, 212, 214, ${le})`),tt.addColorStop(.72,`rgba(216, 222, 226, ${le*.72})`),tt.addColorStop(1,"rgba(216, 222, 226, 0)")):(tt.addColorStop(0,`rgba(192, 170, 138, ${le})`),tt.addColorStop(.7,`rgba(182, 160, 128, ${le*.74})`),tt.addColorStop(1,"rgba(182, 160, 128, 0)")),v.fillStyle=tt,v.beginPath(),v.arc(0,0,fe,0,Math.PI*2),v.fill(),v.restore()}I(.4,5.1,8.8,3.6,.95),I(.3,9.8,3.2,4.4,.85),I(-8.6,1,3.2,6.2,.92),I(-6.2,4.8,3.8,2.8,.85);for(let F=0;F<650;F++){const j=-10.5+M()*20.5,W=-2.5+M()*12;if(!(W>2.4&&W<8.4&&j>-8.5&&j<8.2||j>-10.8&&j<-6.4&&W>-3.5&&W<6.5))continue;const le=f(j),fe=g(W),tt=1+M()*2.2;v.fillStyle=Y?M()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":M()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",v.beginPath(),v.ellipse(le,fe,tt,tt*.72,M()*Math.PI,0,Math.PI*2),v.fill()}for(let F=0;F<720;F++){const j=M()*1024,W=M()*1024;if(Y)v.strokeStyle="rgba(148, 146, 138, 0.28)",v.lineWidth=1,v.beginPath(),v.moveTo(j,W),v.lineTo(j+(M()-.5)*4,W-3-M()*4),v.stroke();else if(v.strokeStyle=M()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",v.lineWidth=1.3,v.beginPath(),v.moveTo(j,W),v.lineTo(j+(M()-.5)*5,W-4-M()*6),v.stroke(),M()>.9){const J=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(M()*4)];v.fillStyle=J,v.beginPath(),v.arc(j,W-5,1.8,0,Math.PI*2),v.fill()}}return je(v,1024,1024,M,Y?.05:.07),Je(o,1,1,!0)}const _=x(!1),m=x(!0),p=(()=>{const[Y,o]=$e(256,128);o.fillStyle="#534F47",o.fillRect(0,0,256,128);for(let v=0;v<3;v++){let M=v%2*-18;for(;M<256;){const I=28+i()*26,F=36+(i()-.5)*6,j=v*42+3,W=110+Math.floor((i()-.5)*34);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(M+2,j,I-4,F,6),o.fill(),o.strokeStyle="rgba(38, 34, 28, 0.55)",o.lineWidth=2,o.stroke(),M+=I}}return je(o,256,128,i,.07),Je(Y,4,1)})(),R=(()=>{const[Y,o]=$e(256,128),v=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],M=256/16;for(let I=0;I<16;I++)o.fillStyle=v[I%v.length],o.fillRect(I*M,0,M+1,128);for(let I=0;I<128;I+=4)o.fillStyle=I%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",o.fillRect(0,I,256,2);return je(o,256,128,i,.07),Je(Y,1,1)})(),P=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#966A42",o.fillRect(0,0,256,256);for(let v=0;v<42;v++){o.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",o.lineWidth=1.5;const M=i()*256;o.beginPath(),o.moveTo(0,M),o.quadraticCurveTo(128,M+(i()-.5)*10,256,M),o.stroke()}return je(o,256,256,i,.08),Je(Y,1,1)})(),w=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#5F422A",o.fillRect(0,0,256,256);for(let v=0;v<36;v++){o.strokeStyle="rgba(28, 16, 8, 0.32)",o.lineWidth=1.6;const M=i()*256;o.beginPath(),o.moveTo(0,M),o.lineTo(256,M+(i()-.5)*6),o.stroke()}return je(o,256,256,i,.08),Je(Y,1,1)})(),N=(()=>{const[Y,o]=$e(256,256),v=8,M=256/v,I=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let F=0;F<v;F++)for(let j=0;j<v;j++)o.fillStyle=(j+F)%2===0?I[0]:I[(j+F*2)%2===0?1:3],(j*3+F)%5===0&&(o.fillStyle=I[2]),o.fillRect(j*M,F*M,M,M),o.strokeStyle="rgba(65, 36, 24, 0.28)",o.strokeRect(j*M,F*M,M,M);return je(o,256,256,i,.07),Je(Y,1,1)})(),U=(()=>{const[Y,o]=$e(128,128);o.fillStyle="#F5EBDA",o.fillRect(0,0,128,128),o.fillStyle="rgba(168, 66, 52, 0.65)";for(let v=0;v<128;v+=16)o.fillRect(v,0,8,128),o.fillRect(0,v,128,8);return je(o,128,128,i,.06),Je(Y,1,1)})(),T=(()=>{const[Y,o]=$e(128,256);o.fillStyle="#EAE4D8",o.fillRect(0,0,128,256);for(let v=0;v<48;v++){const M=i()*256,I=i()*110,F=10+i()*28;o.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",o.fillRect(I,M,F,2+i()*3)}return je(o,128,256,i,.06),Je(Y,1,2)})(),L=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#6A7D43",o.fillRect(0,0,256,256);const v=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let M=0;M<240;M++)o.fillStyle=v[Math.floor(i()*v.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return je(o,256,256,i,.08),Je(Y,1,1)})(),S=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#CFD9DD",o.fillRect(0,0,256,256);const v=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let M=0;M<200;M++)o.fillStyle=v[Math.floor(i()*v.length)],o.beginPath(),o.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return je(o,256,256,i,.06),Je(Y,1,1)})(),y=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#364A34",o.fillRect(0,0,256,256);const v=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let M=0;M<240;M++)o.fillStyle=v[Math.floor(i()*v.length)],o.beginPath(),o.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),o.fill();return je(o,256,256,i,.07),Je(Y,1,1)})(),z=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#4B5E52",o.fillRect(0,0,256,256);const v=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let M=0;M<240;M++)o.fillStyle=v[Math.floor(i()*v.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),o.fill();return je(o,256,256,i,.06),Je(Y,1,1)})(),Z=(()=>{const[Y,o]=$e(128,128);return o.fillStyle="#333438",o.fillRect(0,0,128,128),je(o,128,128,i,.12),Je(Y,1,1)})(),O=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#4B3E35",o.fillRect(0,0,256,256);for(let v=0;v<8;v++){const M=v*32;for(let I=0;I<8;I++){const F=I*32+v%2*16-16,j=(i()-.5)*18;o.fillStyle=`rgb(${78+j}, ${64+j*.8}, ${55+j*.7})`,o.fillRect(F,M,30,30),o.strokeStyle="rgba(26, 20, 16, 0.52)",o.strokeRect(F,M,30,30)}}return je(o,256,256,i,.08),Je(Y,2,2)})(),K=(()=>{const[Y,o]=$e(256,256);return o.fillStyle="#E6EEF2",o.fillRect(0,0,256,256),je(o,256,256,i,.06),Je(Y,1,1)})(),te=(()=>{const[Y,o]=$e(128,128);return o.fillStyle="#B89468",o.fillRect(0,0,128,128),o.fillStyle="#9C7A52",o.fillRect(0,58,128,12),o.strokeStyle="rgba(66, 46, 24, 0.48)",o.lineWidth=3,o.strokeRect(2,2,124,124),je(o,128,128,i,.1),Je(Y,1,1)})(),ie=(()=>{const[Y,o]=$e(128,96);return o.fillStyle="#D9E4E8",o.fillRect(0,0,128,54),o.fillStyle="#849A5C",o.fillRect(0,54,128,42),o.fillStyle="#963C2E",o.fillRect(46,42,34,24),o.fillStyle="#4A3C32",o.beginPath(),o.moveTo(40,44),o.lineTo(63,26),o.lineTo(86,44),o.fill(),o.fillStyle="#F2E8D5",o.fillRect(58,50,8,8),je(o,128,96,i,.08),Je(Y,1,1,!0)})(),ce=(()=>{const[Y,o]=$e(128,128),v=o.createRadialGradient(64,64,6,64,64,58);v.addColorStop(0,"rgba(28, 18, 10, 0.52)"),v.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),v.addColorStop(1,"rgba(28, 18, 10, 0)"),o.fillStyle=v,o.fillRect(0,0,128,128);const M=new Mr(Y);return M.colorSpace=Kt,M})(),oe=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#8FA07F",o.fillRect(0,0,256,256),o.strokeStyle="#53432E",o.lineWidth=6,o.strokeRect(18,18,220,220),o.fillStyle="#D5B57B",o.fillRect(28,28,200,200),o.strokeStyle="#6E7F5E",o.lineWidth=4,o.strokeRect(36,36,184,184),o.strokeStyle="#4B3624",o.lineWidth=2.5,o.beginPath(),o.moveTo(128,198),o.quadraticCurveTo(116,140,128,72),o.stroke(),o.fillStyle="#5E784B";for(const[v,M,I]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])o.save(),o.translate(v,M),o.rotate(I),o.beginPath(),o.ellipse(0,0,20,9,0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();o.fillStyle="#B8543A";for(let v=0;v<6;v++){const M=v/6*Math.PI*2;o.beginPath(),o.arc(128+Math.cos(M)*16,86+Math.sin(M)*16,12,0,Math.PI*2),o.fill(),o.stroke()}return o.fillStyle="#E5B85B",o.beginPath(),o.arc(128,86,11,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#38312B",o.fillRect(4,52,30,10),o.fillRect(4,192,30,10),je(o,256,256,i,.1),Je(Y,1,1,!0)})(),Me=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#B6844E",o.fillRect(0,0,256,256);for(let v=0;v<5;v++){const M=v*51;o.fillStyle=v%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",o.fillRect(0,M,256,51),o.strokeStyle="rgba(54, 34, 18, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(0,M),o.lineTo(256,M),o.stroke();for(let I=0;I<6;I++){o.strokeStyle="rgba(66, 42, 20, 0.22)",o.lineWidth=1.2,o.beginPath();const F=M+8+I*7;o.moveTo(0,F),o.bezierCurveTo(85,F+(i()-.5)*8,170,F+(i()-.5)*8,256,F),o.stroke()}}for(const[v,M,I]of[[68,84,24],[185,166,18],[142,58,14]])o.strokeStyle="rgba(58, 36, 18, 0.34)",o.lineWidth=3,o.beginPath(),o.arc(v,M,I,0,Math.PI*2),o.stroke();for(let v=0;v<18;v++){o.strokeStyle="rgba(48, 28, 14, 0.38)",o.lineWidth=1.2;const M=20+i()*210,I=15+i()*220;o.beginPath(),o.moveTo(M,I),o.lineTo(M+(i()-.5)*28,I+(i()-.5)*14),o.stroke()}return je(o,256,256,i,.11),Je(Y,1,1)})(),Ue=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#332E2A",o.fillRect(0,0,256,256),o.strokeStyle="#534B44",o.lineWidth=5,o.strokeRect(14,14,228,228),o.strokeStyle="#201C19",o.lineWidth=3,o.strokeRect(22,22,212,212);for(let v=0;v<420;v++)o.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",o.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return o.strokeStyle="rgba(118, 106, 94, 0.42)",o.lineWidth=2.5,o.beginPath(),o.ellipse(128,128,56,36,0,0,Math.PI*2),o.stroke(),je(o,256,256,i,.08),Je(Y,1,1,!0)})(),ve=(()=>{const[Y,o]=$e(256,160);o.fillStyle="#5B3A24",o.fillRect(0,0,256,160),o.strokeStyle="#2D1A0E",o.lineWidth=6,o.strokeRect(4,4,248,152),o.fillStyle="#D8C59E",o.fillRect(18,20,118,92),o.strokeStyle="rgba(92, 68, 42, 0.45)",o.lineWidth=2;for(let M=22;M<136;M+=6)o.beginPath(),o.moveTo(M,20),o.lineTo(M,112),o.stroke();for(let M=24;M<112;M+=6)o.beginPath(),o.moveTo(18,M),o.lineTo(136,M),o.stroke();const v=o.createLinearGradient(148,22,238,96);v.addColorStop(0,"#FFE394"),v.addColorStop(1,"#F2A83B"),o.fillStyle=v,o.fillRect(148,24,90,56),o.strokeStyle="#382212",o.lineWidth=3,o.strokeRect(148,24,90,56),o.strokeStyle="#4E2E14",o.lineWidth=1.5;for(let M=156;M<=230;M+=8)o.beginPath(),o.moveTo(M,48),o.lineTo(M,58),o.stroke();o.strokeStyle="#B83024",o.lineWidth=2.5,o.beginPath(),o.moveTo(192,26),o.lineTo(192,78),o.stroke();for(const M of[46,108,170,218])o.fillStyle="#C99A49",o.beginPath(),o.arc(M,134,11,0,Math.PI*2),o.fill(),o.strokeStyle="#3A2412",o.lineWidth=2,o.stroke();return je(o,256,160,i,.06),Je(Y,1,1,!0)})(),Le=(()=>{const[Y,o]=$e(256,160);o.fillStyle="#5C7485",o.fillRect(0,0,256,160),o.strokeStyle="rgba(32, 42, 50, 0.45)",o.lineWidth=2;for(const v of[40,80,120])o.beginPath(),o.moveTo(0,v),o.lineTo(256,v),o.stroke();return o.strokeStyle="#D5BC88",o.lineWidth=3,o.strokeRect(16,16,224,128),o.fillStyle="#2B2622",o.fillRect(42,0,16,135),o.fillRect(198,0,16,135),o.beginPath(),o.arc(128,48,12,0,Math.PI*2),o.fill(),je(o,256,160,i,.1),Je(Y,1,1,!0)})(),ct=(()=>{const[Y,o]=$e(256,160);o.fillStyle="#E6DAC4",o.fillRect(0,0,256,160);const v=[[14,10,"#C8B89E"],[28,6,"#8FA18B"],[38,12,"#DFD2BC"],[54,8,"#B8836E"],[66,28,"#E4D8C2"],[98,6,"#7E93A1"],[108,28,"#E4D8C2"],[140,8,"#B8836E"],[152,12,"#DFD2BC"],[168,6,"#8FA18B"],[178,10,"#C8B89E"],[194,48,"#E6DAC4"]];for(const[M,I,F]of v)o.fillStyle=F,o.fillRect(M,8,I,144);for(let M=10;M<150;M+=4)o.fillStyle=M%8===0?"rgba(84, 62, 42, 0.08)":"rgba(255, 250, 240, 0.14)",o.fillRect(10,M,236,1.5);o.fillStyle="#EFE6D5";for(let M=12;M<148;M+=6)o.fillRect(0,M,10,3),o.fillRect(246,M,10,3);return je(o,256,160,i,.06),Je(Y,1,1,!0)})(),ue=(()=>{const[Y,o]=$e(128,128);o.fillStyle="#9C4B3B",o.fillRect(0,0,128,128),o.strokeStyle="rgba(242, 224, 198, 0.45)",o.lineWidth=2;for(let v=8;v<128;v+=16)for(let M=0;M<128;M+=16)o.beginPath(),o.moveTo(M,v),o.lineTo(M+8,v+6),o.lineTo(M+16,v),o.stroke();return je(o,128,128,i,.08),Je(Y,2,2)})(),Ee=(()=>{const[Y,o]=$e(128,160);o.fillStyle="#5C3D24",o.fillRect(0,0,128,160),o.fillStyle="#F2E8D2",o.fillRect(14,14,100,132),o.strokeStyle="#9B8768",o.lineWidth=2,o.strokeRect(20,20,88,120),o.strokeStyle="#4B633C",o.lineWidth=2.5,o.beginPath(),o.moveTo(64,132),o.quadraticCurveTo(56,86,66,38),o.stroke(),o.fillStyle="#658050";for(const[v,M,I]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])o.save(),o.translate(v,M),o.rotate(I),o.beginPath(),o.ellipse(0,0,12,5,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#C4503B";for(const[v,M]of[[66,38],[54,48],[76,50],[62,58]])o.beginPath(),o.arc(v,M,6,0,Math.PI*2),o.fill();return je(o,128,160,i,.08),Je(Y,1,1,!0)})(),Ie=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#6E695E",o.fillRect(0,0,256,256);for(let v=0;v<8;v++){const M=v*32,I=v%2*20;for(let F=-1;F<7;F++){const j=F*42+I,W=110+Math.floor(i()*44);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(j+2,M+2,38,28,6),o.fill(),o.strokeStyle="rgba(42, 36, 28, 0.55)",o.lineWidth=2,o.stroke(),i()>.65&&(o.fillStyle="rgba(92, 118, 62, 0.45)",o.beginPath(),o.arc(j+12+i()*18,M+24,6+i()*6,0,Math.PI*2),o.fill())}}return je(o,256,256,i,.1),Je(Y,2,1)})(),Pe=(()=>{const[Y,o]=$e(64,64),v=o.createLinearGradient(0,0,0,64);v.addColorStop(0,"rgba(30, 18, 8, 0.42)"),v.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),v.addColorStop(1,"rgba(30, 18, 8, 0)"),o.fillStyle=v,o.fillRect(0,0,64,64);const M=new Mr(Y);return M.colorSpace=Kt,M})(),Ce=(()=>{const[Y,o]=$e(128,128),v=o.createRadialGradient(64,64,2,64,64,60);v.addColorStop(0,"rgba(255, 240, 195, 0.95)"),v.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),v.addColorStop(1,"rgba(255, 160, 60, 0)"),o.fillStyle=v,o.fillRect(0,0,128,128);const M=new Mr(Y);return M.colorSpace=Kt,M})(),Oe=(()=>{const[Y,o]=$e(512,512),v=o.createLinearGradient(0,0,512,512);v.addColorStop(0,"#BC8954"),v.addColorStop(.5,"#A97442"),v.addColorStop(1,"#986536"),o.fillStyle=v,o.fillRect(0,0,512,512);const M=4,I=512/M;for(let F=0;F<M;F++){const j=F*I;o.fillStyle=F%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",o.fillRect(0,j,512,I),o.strokeStyle="rgba(48, 28, 14, 0.48)",o.lineWidth=2.2,o.beginPath(),o.moveTo(0,j+1);for(let W=32;W<=512;W+=32)o.lineTo(W,j+1+(i()-.5)*2.2);o.stroke(),o.strokeStyle="rgba(248, 218, 168, 0.34)",o.lineWidth=1.4,o.beginPath(),o.moveTo(0,j+4),o.lineTo(512,j+4),o.stroke()}for(let F=0;F<68;F++){const j=i()*512,W=i()>.38;o.strokeStyle=W?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",o.lineWidth=W?1.2+i()*1.4:1+i()*1.2,o.beginPath(),o.moveTo(0,j),o.bezierCurveTo(170,j+(i()-.5)*18,340,j+(i()-.5)*18,512,j+(i()-.5)*8),o.stroke()}for(let F=0;F<5;F++){const j=54+i()*404,W=44+i()*424,J=14+i()*16,le=6+i()*6;for(let fe=3;fe>=1;fe--)o.strokeStyle=fe===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",o.lineWidth=1.5,o.beginPath(),o.ellipse(j,W,J*(fe/3),le*(fe/3),(i()-.5)*.2,0,Math.PI*2),o.stroke()}return o.strokeStyle="rgba(48, 28, 14, 0.36)",o.lineWidth=6,o.strokeRect(3,3,506,506),je(o,512,512,i,.09),Je(Y,1,1)})(),ze=(()=>{const[Y,o]=$e(512,512),v=o.createLinearGradient(0,0,512,512);v.addColorStop(0,"#E8DAC1"),v.addColorStop(.55,"#DECBA9"),v.addColorStop(1,"#CEB58E"),o.fillStyle=v,o.fillRect(0,0,512,512);for(let M=0;M<60;M++){const I=i()*512;o.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",o.lineWidth=1.5+i()*2.5,o.beginPath(),o.moveTo(0,I),o.quadraticCurveTo(256,I+(i()-.5)*10,512,I),o.stroke()}return o.strokeStyle="rgba(56, 36, 20, 0.38)",o.lineWidth=5,o.strokeRect(4,4,504,504),je(o,512,512,i,.08),Je(Y,1,1)})(),ee=(()=>{const[Y,o]=$e(256,128);o.fillStyle="#C9954E",o.fillRect(0,0,256,128),o.fillStyle="#D7A862",o.fillRect(14,14,228,100),o.strokeStyle="#3C2414",o.lineWidth=3.5,o.strokeRect(6,6,244,116),o.strokeStyle="rgba(60, 36, 20, 0.65)",o.lineWidth=2,o.strokeRect(16,16,224,96);for(const[v,M]of[[30,30],[226,30],[30,98],[226,98]])o.fillStyle="#7A4B2E",o.beginPath(),o.arc(v,M,4.5,0,Math.PI*2),o.fill(),o.fillStyle="#F2E5C9",o.beginPath(),o.arc(v,M,2,0,Math.PI*2),o.fill();return je(o,256,128,i,.08),Je(Y,1,1,!0)})(),wt=(()=>{const[Y,o]=$e(256,128);o.fillStyle="#788E6D",o.fillRect(0,0,256,128),o.fillStyle="#E8DAC0",o.fillRect(16,16,224,96),o.strokeStyle="#332012",o.lineWidth=3.8,o.strokeRect(5,5,246,118),o.strokeStyle="#4B321E",o.lineWidth=2.2,o.strokeRect(16,16,224,96);for(const v of[-1,1]){const M=128+v*66;o.strokeStyle="#536D48",o.lineWidth=2.4,o.beginPath(),o.moveTo(M-v*26,68),o.quadraticCurveTo(M,48,M+v*24,66),o.stroke(),o.fillStyle="#6B885A";for(const[I,F,j]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])o.save(),o.translate(M+I*v,64+F),o.rotate(j*v),o.beginPath(),o.ellipse(0,0,8,4,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#B84D38";for(let I=0;I<5;I++){const F=I/5*Math.PI*2;o.beginPath(),o.arc(M+Math.cos(F)*7,62+Math.sin(F)*7,4.5,0,Math.PI*2),o.fill()}o.fillStyle="#E6B655",o.beginPath(),o.arc(M,62,4.2,0,Math.PI*2),o.fill(),o.strokeStyle="#3B2414",o.lineWidth=1.2,o.stroke()}return je(o,256,128,i,.08),Je(Y,1,1,!0)})(),mt=(()=>{const[Y,o]=$e(512,512),v=6,M=5,I=512/v,F=512/M,j=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let W=0;W<M;W++)for(let J=0;J<v;J++){const le=J*I,fe=W*F,tt=j[(W*3+J*2+W%2)%j.length];o.fillStyle=tt,o.fillRect(le,fe,I+1,F+1);const G=o.createRadialGradient(le+I*.45,fe+F*.4,4,le+I*.5,fe+F*.5,I*.72);G.addColorStop(0,"rgba(255, 248, 232, 0.18)"),G.addColorStop(1,"rgba(48, 30, 16, 0.14)"),o.fillStyle=G,o.fillRect(le,fe,I,F);const Re=(W+J*2)%4;if(Re===0){o.strokeStyle="rgba(248, 238, 218, 0.28)",o.lineWidth=2;for(let ne=le+10;ne<le+I-6;ne+=12)o.beginPath(),o.moveTo(ne,fe+6),o.lineTo(ne,fe+F-6),o.stroke()}else if(Re===1){o.fillStyle="rgba(252, 244, 224, 0.34)";for(let ne=fe+18;ne<fe+F-10;ne+=22)for(let pe=le+16;pe<le+I-10;pe+=22)o.beginPath(),o.arc(pe,ne,2.6,0,Math.PI*2),o.fill()}else Re===2&&(o.strokeStyle="rgba(54, 34, 18, 0.28)",o.lineWidth=1.6,o.beginPath(),o.moveTo(le+I/2,fe+18),o.lineTo(le+I-18,fe+F/2),o.lineTo(le+I/2,fe+F-18),o.lineTo(le+18,fe+F/2),o.closePath(),o.stroke());o.strokeStyle="rgba(52, 32, 18, 0.56)",o.lineWidth=2,o.strokeRect(le,fe,I,F),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(246, 236, 212, 0.58)",o.lineWidth=1.6,o.strokeRect(le+5,fe+5,I-10,F-10),o.restore()}return o.strokeStyle="#566948",o.lineWidth=14,o.strokeRect(7,7,498,498),o.strokeStyle="#332012",o.lineWidth=4,o.strokeRect(2,2,508,508),je(o,512,512,i,.09),Je(Y,1,1,!0)})(),H=(()=>{const[Y,o]=$e(512,512),v=6,M=5,I=512/v,F=512/M,j=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let W=0;W<M;W++)for(let J=0;J<v;J++){const le=J*I,fe=W*F,tt=(W*2+J+(W%2===0?0:2))%j.length;o.fillStyle=j[tt],o.fillRect(le,fe,I+1,F+1);const G=o.createRadialGradient(le+I*.44,fe+F*.38,4,le+I*.5,fe+F*.5,I*.7);if(G.addColorStop(0,"rgba(255, 250, 236, 0.24)"),G.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),G.addColorStop(1,"rgba(54, 28, 16, 0.22)"),o.fillStyle=G,o.fillRect(le,fe,I,F),tt===1||tt===5){const Re=le+I/2,ne=fe+F/2;o.fillStyle="#B34E39";for(let pe=0;pe<6;pe++){const E=pe/6*Math.PI*2;o.beginPath(),o.ellipse(Re+Math.cos(E)*11,ne+Math.sin(E)*11,6,3.6,E,0,Math.PI*2),o.fill()}o.fillStyle="#E0A84B",o.beginPath(),o.arc(Re,ne,5.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(58, 30, 16, 0.55)",o.lineWidth=1.2,o.stroke()}else if(tt===0||tt===2){const Re=le+I/2,ne=fe+F/2;o.strokeStyle="rgba(248, 236, 212, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(Re,ne-16),o.lineTo(Re+16,ne),o.lineTo(Re,ne+16),o.lineTo(Re-16,ne),o.closePath(),o.stroke(),o.fillStyle="rgba(248, 236, 212, 0.65)",o.beginPath(),o.arc(Re,ne,3.2,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(54, 28, 16, 0.62)",o.lineWidth=2.2,o.strokeRect(le,fe,I,F),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(250, 240, 218, 0.65)",o.lineWidth=1.6,o.strokeRect(le+6,fe+6,I-12,F-12),o.restore()}return o.strokeStyle="#993E2D",o.lineWidth=16,o.strokeRect(8,8,496,496),o.strokeStyle="#331D11",o.lineWidth=4.5,o.strokeRect(2,2,508,508),je(o,512,512,i,.09),Je(Y,1,1,!0)})(),nn=(()=>{const[Y,o]=$e(256,256),v=o.createRadialGradient(128,122,16,128,128,148);v.addColorStop(0,"#F7EFE0"),v.addColorStop(.72,"#EAE0CB"),v.addColorStop(1,"#D2C2A6"),o.fillStyle=v,o.fillRect(0,0,256,256),o.strokeStyle="rgba(130, 108, 82, 0.12)",o.lineWidth=1;for(let M=0;M<256;M+=6)o.beginPath(),o.moveTo(0,M),o.lineTo(256,M),o.stroke(),o.beginPath(),o.moveTo(M,0),o.lineTo(M,256),o.stroke();return o.strokeStyle="rgba(155, 76, 56, 0.42)",o.lineWidth=2.5,o.setLineDash([6,4]),o.strokeRect(18,18,220,220),o.setLineDash([]),o.strokeStyle="rgba(72, 50, 32, 0.22)",o.lineWidth=3,o.beginPath(),o.moveTo(64,124),o.quadraticCurveTo(128,138,192,122),o.stroke(),je(o,256,256,i,.08),Je(Y,1,1,!0)})(),xt=(()=>{const[Y,o]=$e(512,512),v=o.createLinearGradient(0,0,0,360);v.addColorStop(0,"#E3D4B4"),v.addColorStop(.5,"#EADEC2"),v.addColorStop(1,"#DCCAA6"),o.fillStyle=v,o.fillRect(0,0,512,512);for(let M=0;M<512;M+=32)o.fillStyle=M/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",o.fillRect(M,0,14,350);for(let M=0;M<4;M++)for(let I=0;I<6;I++){const F=I*86+(M%2===0?28:70),j=M*82+44;if(!(j>325)){o.strokeStyle="rgba(104, 120, 86, 0.52)",o.lineWidth=1.8,o.beginPath(),o.moveTo(F,j+14),o.quadraticCurveTo(F-4,j,F+2,j-14),o.stroke(),o.fillStyle="rgba(116, 134, 96, 0.48)";for(const[W,J,le]of[[-6,2,-.5],[6,-2,.5]])o.save(),o.translate(F+W,j+J),o.rotate(le),o.beginPath(),o.ellipse(0,0,6,3,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="rgba(184, 118, 62, 0.55)",o.beginPath(),o.arc(F+2,j-15,3.6,0,Math.PI*2),o.fill()}}return lr(o,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),o.fillStyle="#7A5837",o.fillRect(0,0,512,12),o.fillStyle="rgba(42, 24, 12, 0.48)",o.fillRect(0,12,512,3),je(o,512,512,i,.11),Je(Y,1.4,1)})(),dt=(()=>{const[Y,o]=$e(512,256);o.clearRect(0,0,512,256);const v=44,M=26,I=424,F=204;o.strokeStyle="#DFD1B4",o.lineWidth=3;for(let J=M+12;J<=M+F-12;J+=11){const le=(i()-.5)*6;o.beginPath(),o.moveTo(v+2,J),o.lineTo(v-28+le,J+(i()-.5)*5),o.stroke(),o.beginPath(),o.moveTo(v+I-2,J),o.lineTo(v+I+28+le,J+(i()-.5)*5),o.stroke()}o.strokeStyle="rgba(54, 34, 18, 0.45)",o.lineWidth=1.2;for(let J=M+12;J<=M+F-12;J+=11)o.beginPath(),o.moveTo(v-2,J+1.5),o.lineTo(v-24,J+1.5),o.stroke(),o.beginPath(),o.moveTo(v+I+2,J+1.5),o.lineTo(v+I+24,J+1.5),o.stroke();o.save(),o.beginPath(),o.roundRect(v,M,I,F,28),o.clip();const j=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let W=v;for(const J of j){o.fillStyle=J.col,o.fillRect(W,M,J.w+1,F),o.strokeStyle="rgba(48, 30, 16, 0.22)",o.lineWidth=1.5;for(let le=M+6;le<M+F;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+J.w,le+(i()-.5)*2.5),o.stroke();W+=J.w}return je(o,512,256,i,.08),o.restore(),o.strokeStyle="#3B2414",o.lineWidth=4,o.beginPath(),o.roundRect(v,M,I,F,28),o.stroke(),Je(Y,1,1,!0)})(),Ve=(()=>{const[Y,o]=$e(512,512),v=o.createLinearGradient(0,0,0,340);v.addColorStop(0,"#DFCDA8"),v.addColorStop(.55,"#E7D8B7"),v.addColorStop(1,"#D5BF96"),o.fillStyle=v,o.fillRect(0,0,512,512);for(let M=0;M<28;M++){const I=i()*512,F=i()*320,j=26+i()*44;o.fillStyle=M%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",o.beginPath(),o.arc(I,F,j,0,Math.PI*2),o.fill()}for(const M of[6,254,502])o.fillStyle="rgba(138, 98, 58, 0.28)",o.fillRect(M,14,10,326),o.strokeStyle="rgba(54, 34, 18, 0.26)",o.lineWidth=1.4,o.beginPath(),o.moveTo(M,14),o.lineTo(M,340),o.moveTo(M+10,14),o.lineTo(M+10,340),o.stroke();return lr(o,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),o.fillStyle="#734E2E",o.fillRect(0,0,512,14),o.fillStyle="rgba(42, 24, 12, 0.52)",o.fillRect(0,14,512,3),je(o,512,512,i,.11),Je(Y,1.4,1)})(),St=(()=>{const[Y,o]=$e(512,512),v=o.createLinearGradient(0,0,0,345);v.addColorStop(0,"#DFE0CE"),v.addColorStop(.5,"#E7E4D1"),v.addColorStop(1,"#D7D2BA"),o.fillStyle=v,o.fillRect(0,0,512,512);for(let M=0;M<512;M+=28)o.fillStyle=M/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",o.fillRect(M,12,12,336);for(let M=0;M<4;M++)for(let I=0;I<7;I++){const F=I*74+(M%2===0?22:58),j=M*76+48;j>320||(o.fillStyle="rgba(116, 134, 98, 0.42)",o.beginPath(),o.moveTo(F,j-6),o.lineTo(F+5,j),o.lineTo(F,j+6),o.lineTo(F-5,j),o.closePath(),o.fill(),o.fillStyle="rgba(176, 102, 62, 0.36)",o.beginPath(),o.arc(F,j,1.8,0,Math.PI*2),o.fill())}return lr(o,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),o.fillStyle="#755233",o.fillRect(0,0,512,13),o.fillStyle="rgba(42, 24, 12, 0.50)",o.fillRect(0,13,512,3),je(o,512,512,i,.1),Je(Y,1.3,1)})(),Ze=(()=>{const[Y,o]=$e(512,256);o.clearRect(0,0,512,256);const v=38,M=22,I=436,F=212;o.strokeStyle="#D8C7A6",o.lineWidth=3;for(let J=M+12;J<=M+F-12;J+=12){const le=(i()-.5)*5;o.beginPath(),o.moveTo(v+2,J),o.lineTo(v-22+le,J+(i()-.5)*4),o.stroke(),o.beginPath(),o.moveTo(v+I-2,J),o.lineTo(v+I+22+le,J+(i()-.5)*4),o.stroke()}o.save(),o.beginPath(),o.roundRect(v,M,I,F,24),o.clip();const j=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let W=v;for(const J of j){o.fillStyle=J.col,o.fillRect(W,M,J.w+1,F),o.strokeStyle="rgba(46, 28, 14, 0.22)",o.lineWidth=1.5;for(let le=M+6;le<M+F;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+J.w,le+(i()-.5)*2.5),o.stroke();W+=J.w}for(let J=0;J<40;J++)o.fillStyle="rgba(228, 196, 140, 0.34)",o.beginPath(),o.arc(v+60+i()*(I-120),M+30+i()*(F-60),1.5+i()*2.2,0,Math.PI*2),o.fill();return je(o,512,256,i,.08),o.restore(),o.strokeStyle="#382212",o.lineWidth=4,o.beginPath(),o.roundRect(v,M,I,F,24),o.stroke(),Je(Y,1,1,!0)})(),D=(()=>{const[Y,o]=$e(256,256);o.fillStyle="#EFE3C6",o.fillRect(0,0,256,256),o.strokeStyle="rgba(90, 118, 132, 0.18)",o.lineWidth=1;for(let v=24;v<256;v+=24)o.beginPath(),o.moveTo(v,12),o.lineTo(v,244),o.stroke(),o.beginPath(),o.moveTo(12,v),o.lineTo(244,v),o.stroke();return o.strokeStyle="#4B321C",o.lineWidth=4,o.strokeRect(10,10,236,236),o.strokeStyle="#3B2718",o.lineWidth=3.5,o.beginPath(),o.moveTo(46,74),o.lineTo(46,200),o.moveTo(46,140),o.lineTo(108,140),o.lineTo(108,200),o.moveTo(46,92),o.lineTo(96,92),o.moveTo(46,114),o.lineTo(96,114),o.stroke(),o.beginPath(),o.moveTo(146,126),o.lineTo(182,86),o.lineTo(218,126),o.strokeRect(156,126,52,66),o.stroke(),o.beginPath(),o.arc(182,152,10,0,Math.PI*2),o.stroke(),o.lineWidth=2,o.beginPath(),o.moveTo(36,42),o.lineTo(132,42),o.moveTo(36,54),o.lineTo(102,54),o.stroke(),o.fillStyle="#B54032",o.beginPath(),o.arc(128,24,9,0,Math.PI*2),o.fill(),o.strokeStyle="#3B1E14",o.lineWidth=2,o.stroke(),je(o,256,256,i,.09),Je(Y,1,1)})(),b=(Y,o,v=!1,M=!1)=>{const[I,F]=$e(256,256);if(F.fillStyle=Y,F.fillRect(0,0,256,256),M){for(let J=0;J<10;J++){const le=J*22,fe=J%2*(46*.5);for(let tt=-46;tt<302;tt+=46)F.fillStyle=i()>.5?"rgba(255,245,235,0.07)":"rgba(60,32,22,0.08)",F.fillRect(tt+fe+1,le+1,44,20),F.strokeStyle=o,F.lineWidth=1,F.strokeRect(tt+fe,le,46,22)}F.fillStyle="#8F8A80",F.fillRect(0,224,256,32)}else if(v){const W=28.444444444444443;for(let J=0;J<9;J++)F.fillStyle=J%2===0?"rgba(255,248,236,0.06)":"rgba(48,30,18,0.07)",F.fillRect(0,J*W,256,W-2),F.fillStyle=o,F.fillRect(0,J*W+W-2,256,2)}else for(let J=0;J<8;J++)F.fillStyle=J%2===0?"rgba(255,248,236,0.06)":"rgba(42,24,14,0.07)",F.fillRect(J*32,0,30,256),F.fillStyle=o,F.fillRect(J*32+32-2,0,2,256);return je(F,256,256,i,.08),Je(I,2,1)},Q=(Y,o)=>{const[v,M]=$e(256,256);return M.fillStyle=Y,M.fillRect(0,0,256,256),M.fillStyle="rgba(255, 250, 240, 0.45)",M.fillRect(0,0,256,12),M.fillStyle="rgba(54, 42, 32, 0.22)",M.fillRect(0,12,256,3),M.fillStyle=o,M.fillRect(0,224,256,32),M.fillStyle="rgba(42, 36, 30, 0.28)",M.fillRect(0,222,256,3),je(M,256,256,i,.1),Je(v,2,1)},ge={farm_1_courtyard:e,farm_2_hillside:b("#8A6343","rgba(44, 26, 14, 0.46)",!0),farm_3_stream:b("#6E2824","rgba(34, 10, 10, 0.50)",!1),house_1_villa:b("#E5D5B5","rgba(112, 92, 64, 0.34)",!0),house_2_bungalow:b("#8F9E84","rgba(48, 60, 42, 0.38)",!1),house_3_veranda:b("#E2BC64","rgba(110, 82, 32, 0.36)",!1),urban_1_hall:Q("#DFBA84","#8E887E"),urban_2_lshape:b("#C67F68","rgba(72, 38, 28, 0.28)",!1,!0),urban_3_corridor:Q("#8DA2B2","#7C7E80")},me=(Y,o,v,M,I,F)=>{const[j,W]=$e(256,256);W.fillStyle=Y,W.fillRect(0,0,256,256);const J=Math.floor(256*.68);if(o==="stripe"||o==="nordic_stripe"){const le=o==="stripe"?24:20;for(let fe=0;fe<256;fe+=le)W.fillStyle=v,W.fillRect(fe,0,le*.42,J),W.fillStyle=M,W.fillRect(fe+le*.56,0,2,J)}else if(o==="trellis"){W.strokeStyle=v,W.lineWidth=1.4;for(let le=-256;le<512;le+=32)W.beginPath(),W.moveTo(le,0),W.lineTo(le+J,J),W.stroke(),W.beginPath(),W.moveTo(le,0),W.lineTo(le-J,J),W.stroke();W.fillStyle=M;for(let le=16;le<J;le+=32)for(let fe=16;fe<256;fe+=32)W.beginPath(),W.arc(fe,le,3.2,0,Math.PI*2),W.fill()}else if(o==="vine")for(let le=24;le<256;le+=48){W.strokeStyle=v,W.lineWidth=1.8,W.beginPath(),W.moveTo(le,0);for(let fe=0;fe<J;fe+=16)W.lineTo(le+Math.sin(fe*.12)*7,fe);W.stroke(),W.fillStyle=M;for(let fe=14;fe<J;fe+=26)W.beginPath(),W.ellipse(le+7,fe,5,2.5,.5,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(le-7,fe+12,5,2.5,-.5,0,Math.PI*2),W.fill()}else for(let le=18;le<J-8;le+=34)for(let fe=Math.floor(le/34)%2*18+16;fe<250;fe+=36)W.fillStyle=M,W.beginPath(),W.ellipse(fe-5,le+4,4.5,2.2,-.4,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(fe+5,le+4,4.5,2.2,.4,0,Math.PI*2),W.fill(),W.fillStyle=v,W.beginPath(),W.arc(fe,le,o==="rose"?4.8:3.6,0,Math.PI*2),W.fill(),W.fillStyle="#F6E8C8",W.beginPath(),W.arc(fe,le,1.4,0,Math.PI*2),W.fill();return lr(W,256,256,I,"rgba(62, 46, 30, 0.24)",F),je(W,256,256,i,.06),Je(j,2,1)},he={farm_1_courtyard:me("#F3E8D2","floral","#B85442","#6C8458","#E5D3B3","#B48858"),farm_2_hillside:me("#ECEAE0","stripe","rgba(130, 158, 178, 0.36)","rgba(194, 170, 128, 0.42)","#DCE2E4","#988062"),farm_3_stream:me("#E8ECD9","vine","#68825A","#88A274","#E6E2D2","#8B7454"),house_1_villa:me("#F6E6D4","meadow","#D6865A","#789264","#F4EFE4","#C8A67C"),house_2_bungalow:me("#E4ECF0","sprig","#5F7F96","#7F9872","#E2D0B4","#A8865C"),house_3_veranda:me("#F7EFC8","berry","#C45848","#6B8854","#F3ECD8","#B8925E"),urban_1_hall:me("#F4EBDC","trellis","rgba(176, 146, 102, 0.34)","#B88454","#EDE4D4","#A27C52"),urban_2_lshape:me("#F2E0DC","rose","#B86464","#728A62","#DCC8AC","#8C6240"),urban_3_corridor:me("#E5EAE6","nordic_stripe","rgba(128, 148, 138, 0.30)","rgba(162, 174, 166, 0.45)","#F5F2EA","#9E9484")};return{faluRed:e,wornPlaster:t,cleanPlaster:n,dustyFloor:r,allmogeCupboard:s,bookshelfTex:a,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:_,winterTerrain:m,stoneFoundation:p,ragRug:R,woodFurniture:P,darkWood:w,quilt:N,curtainCheck:U,birchBark:T,birchFoliage:L,snowFoliage:S,spruceFoliage:y,snowSpruce:z,castIron:Z,roofShingle:O,snowRoof:K,cardboard:te,cottageArt:ie,contactShadow:ce,allmogePanel:oe,workbenchTop:Me,castIronRelief:Ue,radioFront:ve,hallChestBlue:Le,braidedRug:ct,knittedThrow:ue,botanicalPrint:Ee,mossyStone:Ie,aoStrip:Pe,glowHalo:Ce,storybookPine:Oe,storybookBirch:ze,storybookFolkDrawerT1:ee,storybookFolkDrawerT2:wt,quiltT1Patchwork:mt,quiltT2Folk:H,pillowLinen:nn,bedroomWallT1:xt,ragRugT1:dt,workshopWallT1:Ve,hallWallT1:St,workshopMatT1:Ze,blueprintPinTex:D,baseFacades:ge,baseWallpapers:he}}class Hc{constructor(e,t,n,r,s,a=.52){Ye(this,"group",new Rt);Ye(this,"mesh");Ye(this,"material");Ye(this,"shadowMesh");Ye(this,"shadowMat");Ye(this,"textures",new Map);Ye(this,"currentKey","");Ye(this,"frame",0);Ye(this,"accum",0);Ye(this,"flipX",!1);Ye(this,"playbackRate",1);Ye(this,"craftOnTop",!1);Ye(this,"seatSandwich",!1);Ye(this,"currentTint",new Ke(16777215));for(const[u,h]of Object.entries(t)){const f=e.load(h.url);f.colorSpace=Kt,f.wrapS=ti,f.wrapT=ti,f.minFilter=_n,f.magFilter=_n,f.generateMipmaps=!1;const g=.5/(h.frames*256);f.repeat.set(1/h.frames-g*2,1),f.offset.set(g,0),this.textures.set(u,{tex:f,def:h})}const l=new fi(r,r);l.translate(0,r*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new qt({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Tn}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new yt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new fi(a*2,a*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new qt({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new yt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,n){const r=Math.min(1,n*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,n=.5/(t*256);e.tex.repeat.set(1/t-n*2,1),e.tex.offset.set(this.frame/t+n,0)}update(e,t){const n=this.textures.get(this.currentKey);if(n){this.accum+=e*this.playbackRate;const r=1/n.def.fps;this.accum>=r&&(this.accum%=r,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function gu(i,e){i.setCraftOnTop(e)}const O1={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},H1={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},X1={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Bi=256;class Eh{constructor(e,t){Ye(this,"group",new Rt);Ye(this,"mesh");Ye(this,"material");Ye(this,"canvas");Ye(this,"ctx");Ye(this,"texture");Ye(this,"portrait",null);Ye(this,"facingLeft",!1);Ye(this,"drawnFacingLeft",null);Ye(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Bi,this.canvas.height=Bi,this.ctx=this.canvas.getContext("2d"),this.texture=new Mr(this.canvas),this.texture.colorSpace=Kt,this.texture.minFilter=_n,this.texture.magFilter=_n,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,n=>{const r=n.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new qt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Tn}),this.mesh=new yt(new fi(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,n){this.group.position.set(e,n+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,n=Bi/2,r=92;t.clearRect(0,0,Bi,Bi),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,n-r,0,n+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(n,n,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const a=r-20;if(t.save(),t.beginPath(),t.arc(n,n,a,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,Bi,Bi),this.portrait){const{x:d,y:u,w:h,h:f}=e.crop,g=a*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(Bi,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,h,f,n-a,n-a+4,g,g)}t.restore(),t.beginPath(),t.arc(n,n,a+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=n+l*(r-12);t.beginPath(),t.moveTo(c+l*9,n),t.lineTo(c-l*6,n-11),t.lineTo(c-l*6,n+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Gn=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Kompost",icon:"🌿",maxTier:2,tierLabels:["Bas","T1 Öppen binge","T2 Kompostbinge"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],G1=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","root_cellar","latrine","generator","fence_gate"],Xc=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","root_cellar","latrine","generator","lookout","fence_gate"],Gc=["kitchen","wash_sauna","garden_greenhouse","well_water","generator","fence_gate"];function Vc(i){const e=i.availableBuildings??G1,t=new Set(e);return Gn.filter(n=>t.has(n.key))}const uc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function V1(i){return uc.find(e=>e.role===i)??uc[0]}function Hn(i=2){const e={};for(const t of Gn)e[t.key]=i>t.maxTier?t.maxTier:i;return e}const Wc={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-24,maxX:26,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:12.2,z:5.4,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:4.4,z:8.6,rotY:0},rootCellar:{x:6.6,z:9.6,rotY:-.45,earthBanked:!0},well:{x:-1.8,z:6.2},generator:{x:-6.2,z:7.4},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:17.6,xMin:-20,xMax:22,gateX:-.6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},Th={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-23.5,maxX:25.5,minZ:-18,maxZ:22},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:18.4,xMin:-19,xMax:21.5,gateX:6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},Ah={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-22.5,maxX:25.5,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:17.6,xMin:-20.2,xMax:21.5,gateX:-1,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},Rh={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:17.2,minZ:-10.6,maxZ:12.6},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Xc,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],well:{x:9.8,z:-5.2},gardenGreenhouse:{bounds:{minX:4.6,maxX:12.6,minZ:-3.2,maxZ:-.4}},chickenCoop:{x:9.4,z:2.2},rootCellar:{x:5.4,z:5.2},latrine:{x:11.8,z:5.2},generator:{x:5.4,z:8.2},lookout:{x:12,z:8.2,rotY:-.25},powerCables:[],frontFence:{z:10.4,xMin:-12.4,xMax:14.8,gateX:-2.2,gateWidth:3.4},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},Ch={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:16.4,minZ:-10.6,maxZ:12.4},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Xc,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:13,minZ:-2.9,maxZ:9.6},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.4,maxX:2.6,minZ:.6,maxZ:3.2}},chickenCoop:{x:9.6,z:1.8},well:{x:-1.2,z:6.8},rootCellar:{x:4,z:6.8},latrine:{x:8.8,z:6.8},lookout:{x:12,z:6.8,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:9.8,xMin:-3.6,xMax:13.8,gateX:3.4,gateWidth:3.4},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},Ph={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.8,maxX:18.8,minZ:-12.6,maxZ:16.4},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Xc,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:14.6},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-7.6,z:10.4},gardenGreenhouse:{bounds:{minX:3,maxX:8.8,minZ:8.8,maxZ:12.2}},chickenCoop:{x:14.2,z:4.4},rootCellar:{x:14.6,z:-3.6},latrine:{x:14,z:.4},lookout:{x:14.4,z:8.6,rotY:.25},generator:{x:-9.6,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:14.6,xMin:-12,xMax:10.4,gateX:-1.4,gateWidth:3.4,leftReturnZ:-2.2},trees:[{x:-13.2,z:-12.8,kind:"spruce",scale:1.15},{x:-4.2,z:-13.6,kind:"birch",scale:1.1},{x:5.2,z:-13.4,kind:"spruce",scale:1.12},{x:13.8,z:-11.2,kind:"birch",scale:1.08},{x:17.4,z:-8.6,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},Lh={id:"urban_1_hall",name:"Stadshus (Entréhall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.2,maxX:13.8,minZ:-12.2,maxZ:10.8},wallColor:14333568,trimColor:16249317,roofColor:8012846,groundStyle:"urban_cobble",availableBuildings:Gc,houseFootprints:[{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:5.4},{minX:-3.2,maxX:9.2,minZ:-4.2,maxZ:5.4}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"E",pos:-1.6,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-9.6,maxX:-3.2,minZ:-.6,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"E",pos:2.4,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-3.2,maxX:3,minZ:-4.2,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1.6,width:1.2},{wall:"N",pos:-.6,width:1.25,isExterior:!0},{wall:"E",pos:-1.2,width:1.2},{wall:"S",pos:-.1,width:1.25}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:3,minZ:.4,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"N",pos:-.1,width:1.25},{wall:"W",pos:2.4,width:1.2},{wall:"E",pos:1.7,width:1.15},{wall:"E",pos:4.1,width:1.15},{wall:"S",pos:-.1,width:1.4,isExterior:!0}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:-4.2,maxZ:.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-1.2,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:.4,maxZ:2.9},floorStyle:"tile",doorways:[{wall:"W",pos:1.7,width:1.15}]},{id:"flex_4",label:"Flexrum 4 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:3,maxX:9.2,minZ:2.9,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"W",pos:4.1,width:1.15}]}],outdoor:{urbanPatio:{minX:-3,maxX:11.6,minZ:-10.6,maxZ:-4.3},gardenGreenhouse:{bounds:{minX:-2,maxX:2.4,minZ:-9.8,maxZ:-7.6}},well:{x:4.8,z:-8.2},generator:{x:9.6,z:-8.2},powerCables:[{id:"cable_kitchen_u1",targetLabel:"Elverk → Kök",points:[{x:9.6,z:-8.2},{x:6.6,z:-8.2},{x:6.6,z:-2.5}],wallPassThrough:{x:6.6,z:-4.2}},{id:"cable_radio_u1",targetLabel:"Elverk → Radiohörna",points:[{x:9.6,z:-8.2},{x:1.6,z:-8.2},{x:1.6,z:-2.5}],wallPassThrough:{x:1.6,z:-4.2}}],frontFence:{z:8.8,xMin:-11.4,xMax:11.6,gateX:-.1,gateWidth:3.2},trees:[]},spawns:{player:{x:-.1,z:2.8},erik:{x:1.2,z:-5.5},cat:{x:5.4,z:-1.8},erikSpots:[{x:1.2,z:-5.5},{x:-.1,z:2.8},{x:.2,z:-1.8},{x:5.4,z:-1.8},{x:-6.2,z:2.4},{x:-.1,z:6.3}]}},Dh={id:"urban_2_lshape",name:"Stadshus (L-form)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.6,maxX:15.4,minZ:-9.6,maxZ:10.8},wallColor:13208436,trimColor:16183268,roofColor:4933186,groundStyle:"urban_cobble",availableBuildings:Gc,houseFootprints:[{minX:-10.4,maxX:5.2,minZ:-6.4,maxZ:-1.4},{minX:-5.4,maxX:5.2,minZ:-1.4,maxZ:6.2}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.4,maxX:-5.4,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"E",pos:-3.8,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-3.8,width:1.2},{wall:"S",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-6.4,maxZ:-1.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-4.2,width:1.25,isExterior:!0}]},{id:"hallway",label:"L-Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.4,maxX:0,minZ:-1.4,maxZ:1.8},floorStyle:"wood",doorways:[{wall:"W",pos:.2,width:1.35,isExterior:!0},{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:.2,width:1.15},{wall:"S",pos:-2.7,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-1.4,maxZ:1.8},floorStyle:"tile",doorways:[{wall:"W",pos:.2,width:1.15}]},{id:"flex_3",label:"Flexrum 3 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:4,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:0,maxX:5.2,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.6,maxZ:3.2},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-6,maxZ:-3.8}},well:{x:10.8,z:-1.4},generator:{x:9.4,z:1.6},powerCables:[{id:"cable_kitchen_radio_u2",targetLabel:"Elverk → Kök & Radio",points:[{x:9.4,z:1.6},{x:7.4,z:1.6},{x:7.4,z:-3},{x:2.6,z:-3},{x:-2.7,z:-3}],wallPassThrough:{x:5.2,z:-3}}],frontFence:{z:9,xMin:-12,xMax:13.6,gateX:-7.8,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:.2},erik:{x:6.6,z:-3.6},cat:{x:2.4,z:-3.8},erikSpots:[{x:6.6,z:-3.6},{x:-2.7,z:.2},{x:2.4,z:-3.8},{x:-2.7,z:-3.6},{x:2.4,z:4},{x:-7.6,z:1.8}]}},Ih={id:"urban_3_corridor",name:"Stadshus (Central hall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.8,maxX:15.4,minZ:-9.4,maxZ:10.8},wallColor:10136246,trimColor:16184042,roofColor:5391932,groundStyle:"urban_cobble",availableBuildings:Gc,houseFootprints:[{minX:-10.6,maxX:5.2,minZ:-6.2,maxZ:5.6}],rooms:[{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.6,maxX:-5.4,minZ:-6.2,maxZ:-1.4},floorStyle:"tile",doorways:[{wall:"S",pos:-8,width:1.2}]},{id:"flex_1",label:"Flexrum 1 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:-2.7,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:0,maxX:5.2,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:2.6,width:1.2},{wall:"E",pos:-3.8,width:1.25,isExterior:!0}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-10.6,maxX:5.2,minZ:-1.4,maxZ:.8},floorStyle:"wood",doorways:[{wall:"W",pos:-.3,width:1.4,isExterior:!0},{wall:"N",pos:-8,width:1.2},{wall:"N",pos:-2.7,width:1.2},{wall:"N",pos:2.6,width:1.2},{wall:"S",pos:-8,width:1.2},{wall:"S",pos:-2.7,width:1.2},{wall:"S",pos:2.6,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.6,maxX:-5.4,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-8,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-5.4,maxX:0,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:.8,maxZ:5.6},floorStyle:"checkered",doorways:[{wall:"N",pos:2.6,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.4,maxZ:5.8},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-5.8,maxZ:-3.6}},well:{x:10.8,z:-.6},generator:{x:9.4,z:3.6},powerCables:[{id:"cable_kitchen_u3",targetLabel:"Elverk → Kök",points:[{x:9.4,z:3.6},{x:2.6,z:3.6}],wallPassThrough:{x:5.2,z:3.6}},{id:"cable_radio_u3",targetLabel:"Elverk → Radiohörna",points:[{x:9.4,z:3.6},{x:7.6,z:3.6},{x:7.6,z:-2.6},{x:2.6,z:-2.6}],wallPassThrough:{x:5.2,z:-2.6}}],frontFence:{z:9,xMin:-12.4,xMax:13.6,gateX:-8.6,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:-.3},erik:{x:6.6,z:-2.8},cat:{x:2.6,z:3},erikSpots:[{x:6.6,z:-2.8},{x:-2.7,z:-.3},{x:2.6,z:3},{x:2.6,z:-3.6},{x:-2.7,z:3},{x:-8,z:-.3}]}},W1={farm_1_courtyard:Wc,farm_2_hillside:Th,farm_3_stream:Ah,house_1_villa:Rh,house_2_bungalow:Ch,house_3_veranda:Ph,urban_1_hall:Lh,urban_2_lshape:Dh,urban_3_corridor:Ih};function er(i){return W1[i]??Wc}const $i=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Wc.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:Th.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:Ah.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:Rh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:Ch.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:Ph.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!0,tagline:"Enplans stadshus i ockraputs · Entréhall till alla rum · Norr-uteplats med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Entréhall","Uteplats i norr","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Lh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Tappar upp vatten på uteplatsen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!0,tagline:"Enplans L-format hörnhus i terrakottaputs · Gatuentré i väster · Öster-sidoterrass med elverk & kablar",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","L-formad planlösning","Sidoterrass","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Dh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från regntunnorna på sidoterrassen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!0,tagline:"Enplans stadshus i duvblå puts · Lång central hall (3+3 rum) · Stadsbakgård med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Central hall (3+3 rum)","Stadsbakgård","Odlingslådor","Vattendunkar","Elverk + kablar"]},spawns:Ih.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från vattendunkarna på bakgården",wellCold:"Uppgradera Vatten i Byggnader"}}],xu=Object.fromEntries($i.map(i=>[i.id,i]));function Gs(i){return i&&i in xu?xu[i]:$i[0]}function kh(i,e){const t=$i.filter(r=>r.ready);if(t.length===0)return $i[0];const n=Math.max(0,t.findIndex(r=>r.id===i));return t[(n+e+t.length)%t.length]}const Z1=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:$i.filter(i=>i.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:$i.filter(i=>i.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:$i.filter(i=>i.type==="stadshus")}],Uh=10,Y1=20,zh=30,q1=31,$1=40,Fh=10,K1=15,Nh=18;function kt(i){return Math.round(i*1e3)/1e3}function no(i){const e=[];let t=i;for(;t;)e.push(t),t=t.parent;for(let n=e.length-1;n>=0;n--)e[n].updateMatrix(),e[n].updateMatrixWorld(!0);return new hs().setFromObject(i)}function Zc(i){return{minX:kt(i.min.x),maxX:kt(i.max.x),minY:kt(i.min.y),maxY:kt(i.max.y),minZ:kt(i.min.z),maxZ:kt(i.max.z)}}function ds(i,e,t=e){for(const n of i)n.traverse(r=>{if(r instanceof yt){const s=Array.isArray(r.material)?r.material[0]:r.material,a=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=a?t:e}else r instanceof Xs&&(r.renderOrder=t)})}function jr(i){const e=no(i.seatMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=kt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,a=null;i.tableMesh?(a=no(i.tableMesh),s={x:kt((a.min.x+a.max.x)*.5),z:kt((a.min.z+a.max.z)*.5)}):i.tableCenter?s={x:kt(i.tableCenter.x),z:kt(i.tableCenter.z)}:s={x:kt(t.x+1),z:t.z};const l=i.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=i.tuckFraction??.22;let R=r*p;if(a){const P=c?a.max.x:a.min.x,w=Math.abs(P-t.x);R=Math.min(R,Math.max(0,w-.26))}u=kt(d*R)}const h=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),g={x:kt(t.x+u),y:kt(n-h),z:kt(t.z+f)},x=i.backMeshes??[],_=i.tableTopMeshes??[];ds(x,l==="north"?$1:Uh),ds(_,zh,q1);const m=l==="north"?{x:t.x,z:kt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:t,seatTopY:n,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:g,standPos:m,faceTarget:{x:s.x,z:s.z},bounds:Zc(e),backMeshes:x,tableTopMeshes:_}}function xr(i){const e=no(i.worktopMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=kt(e.max.y),r=i.standClearance??.62,s=i.lateralOffset??0;let a=t.x,l=t.z;switch(i.standSide){case"front":a=t.x+s,l=e.max.z+r;break;case"back":a=t.x+s,l=e.min.z-r;break;case"left":a=e.min.x-r,l=t.z+s;break;case"right":a=e.max.x+r,l=t.z+s;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:kt(a),z:kt(l)},d=t.x<c.x,u=i.activeRenderOrder??K1,h=i.backMeshes??[],f=i.frontMeshes??[];return ds(h,Fh),ds(f,Nh),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:t,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Zc(e),backMeshes:h,frontMeshes:f}}class j1{constructor(){Ye(this,"seats",new Map);Ye(this,"worktops",new Map);Ye(this,"seatCache",new Map);Ye(this,"worktopCache",new Map);Ye(this,"activeTierBySurface",new Map);Ye(this,"beds",new Map);Ye(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let n=this.seats.get(e.id);n||(n=new Map,this.seats.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=jr(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let n=this.worktops.get(e.id);n||(n=new Map,this.worktops.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=xr(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const n of e){this.activeTierBySurface.set(n,t);const r=this.resolveSeatOpts(n,t);r&&this.seatCache.set(`${n}:${r.tier??0}`,jr(r));const s=this.resolveWorktopOpts(n,t);s&&this.worktopCache.set(`${n}:${s.tier??0}`,xr(s))}}resolveSeatOpts(e,t){const n=this.seats.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return n.get(a)}resolveWorktopOpts(e,t){const n=this.worktops.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return n.get(a)}getSeat(e,t){const n=this.resolveSeatOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.seatCache.get(r);return s||(s=jr(n),this.seatCache.set(r,s)),s}getWorktop(e,t){const n=this.resolveWorktopOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.worktopCache.get(r);return s||(s=xr(n),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const n=this.resolveSeatOpts(t);n&&this.seatCache.set(`${t}:${n.tier??0}`,jr(n))}for(const t of this.worktops.keys()){const n=this.resolveWorktopOpts(t);n&&this.worktopCache.set(`${t}:${n.tier??0}`,xr(n))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let n=this.beds.get(e.id);n||(n=new Map,this.beds.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=fc(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const n=this.beds.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=n.get(r);if(!s){const c=[...n.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=r&&(d=u);s=n.get(d)}const a=`${e}:${s.tier??0}`;let l=this.bedCache.get(a);return l||(l=fc(s),this.bedCache.set(a,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const n=this.getSeat(t);n&&(e[t]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Uh,character:Y1,front:zh}})}for(const t of this.worktops.keys()){const n=this.getWorktop(t);n&&(e[t]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:Fh,character:n.activeRenderOrder,front:Nh}})}for(const t of this.beds.keys()){const n=this.getBed(t);n&&(e[t]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:hc,character:Bh,front:Oh}})}return e}}const hc=10,Bh=20,Oh=30;function fc(i){const e=no(i.mattressMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=e.max.x-e.min.x,r=i.headSide??"right",s=r==="right"?-1:1,a=i.standLateral??s*n*.35,l=i.standClearance??.42;return ds(i.backMeshes??[],hc),ds([i.mattressMesh],hc),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:t,mattressTopY:kt(e.max.y),headSide:r,standPos:{x:kt(t.x+a),z:kt(e.max.z+l)},faceTarget:{...t},bounds:Zc(e),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const ka=new WeakMap,Ts=new Map,jo=new Map;function J1(i,e){for(const t of i)t.traverse(n=>{if(!(n instanceof yt)&&!(n instanceof Xs))return;const r=(Array.isArray(n.material)?n.material:[n.material]).filter(a=>!!a&&a.side!==Mn);if(r.length===0)return;const s=ka.has(n);if(e&&!s){ka.set(n,n.renderOrder),n.renderOrder=Oh;for(const a of r){const l=Ts.get(a)??0;l===0&&jo.set(a,a.depthTest),Ts.set(a,l+1),a.depthTest=!1}}else if(!e&&s){n.renderOrder=ka.get(n),ka.delete(n);for(const a of r){const l=(Ts.get(a)??1)-1;l<=0?(Ts.delete(a),a.depthTest=jo.get(a)??!0,jo.delete(a)):Ts.set(a,l)}}})}function Q1(i,e,t,n){var l;if(e.setSeatSandwichMode(t,Bh),J1(i.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,a=(.3125-.5)*r+.43*r;e.group.position.set(kt(i.mattressCenter.x+.06),kt(i.mattressTopY-a-.08),kt(i.mattressCenter.z+.34)),e.setFlipX(i.headSide==="right")}let ui=null,pc=new Map,mc=new Map,fr=[],Za=[],Yc=[];const Oi=.22;function oo(i,e){return i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function gc(i,e){return{x:Math.max(e.minX,Math.min(e.maxX,i.x)),z:Math.max(e.minZ,Math.min(e.maxZ,i.z))}}function Hh(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function e_(i,e,t){let n=0,r=1;const s=e.x-i.x,a=e.z-i.z,l=[[-s,i.x-t.minX],[s,t.maxX-i.x],[-a,i.z-t.minZ],[a,t.maxZ-i.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>n&&(n=u)}else{if(u<n)return!1;u<r&&(r=u)}}return n<=r}function Ua(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5-.08,a=r.pos+r.width*.5+.08,l=[];for(const[c,d]of n)a<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),a<d-.12&&l.push([a,d]));n=l}return n}function t_(i){if(ui=i,pc=new Map,mc=new Map,fr=[],Za=[],Yc=[],!i)return;for(const t of i.rooms){pc.set(t.id,t);const n=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);mc.set(t.id,{minX:t.bounds.minX+n,maxX:t.bounds.maxX-n,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const a=t.doorways.filter(u=>u.wall==="N");for(const[u,h]of Ua(t.bounds.minX,t.bounds.maxX,a))fr.push({name:t.id+"-wall-N",rect:{minX:u,maxX:h,minZ:t.bounds.minZ-Oi,maxZ:t.bounds.minZ+Oi}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,h]of Ua(t.bounds.minX,t.bounds.maxX,l))fr.push({name:t.id+"-wall-S",rect:{minX:u,maxX:h,minZ:t.bounds.maxZ-Oi,maxZ:t.bounds.maxZ+Oi}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,h]of Ua(t.bounds.minZ,t.bounds.maxZ,c))fr.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-Oi,maxX:t.bounds.minX+Oi,minZ:u,maxZ:h}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,h]of Ua(t.bounds.minZ,t.bounds.maxZ,d))fr.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-Oi,maxX:t.bounds.maxX+Oi,minZ:u,maxZ:h}})}const e=new Set;for(const t of i.rooms)for(const n of t.doorways){let r,s,a;const c=n.isExterior?1.15:.55;if(n.wall==="N"?(r={x:n.pos,z:t.bounds.minZ},s={x:n.pos,z:t.bounds.minZ+.55},a={x:n.pos,z:t.bounds.minZ-c}):n.wall==="S"?(r={x:n.pos,z:t.bounds.maxZ},s={x:n.pos,z:t.bounds.maxZ-.55},a={x:n.pos,z:t.bounds.maxZ+c}):n.wall==="W"?(r={x:t.bounds.minX,z:n.pos},s={x:t.bounds.minX+.55,z:n.pos},a={x:t.bounds.minX-c,z:n.pos}):(r={x:t.bounds.maxX,z:n.pos},s={x:t.bounds.maxX-.55,z:n.pos},a={x:t.bounds.maxX+c,z:n.pos}),n.isExterior)Za.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:a});else{const d=qc(a);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Za.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:a}))}}}}function n_(i){Yc=i}function qc(i){if(!ui)return null;for(const e of ui.rooms)if(oo(i,e.bounds))return e.id;return null}function lo(i){const e=qc(i);if(e){const t=pc.get(e);if(t)return t.zone}return"yard"}function _u(i){for(const e of fr)if(oo(i,e.rect))return e.name;return null}function Vs(i,e=!1){let t=i.x,n=i.z;for(const r of fr){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&n>=s.minZ&&n<=s.maxZ){const a=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(n-s.minZ),d=Math.abs(s.maxZ-n),u=Math.min(a,l,c,d);u===d?n=s.maxZ+.05:u===c?n=s.minZ-.05:u===a?t=s.minX-.05:t=s.maxX+.05}}for(const r of Yc)if(t>=r.minX&&t<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const s=Math.abs(t-r.minX),a=Math.abs(r.maxX-t),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),d=Math.min(s,a,l,c);d===c?n=r.maxZ+.05:d===l?n=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:n}}function vu(i,e,t){for(const n of t)if(e_(i,e,n))return!0;return!1}function Jo(i,e){if(!ui)return[e];const t=ui.houseFootprints;if(!vu(i,e,t))return[e];const n=[],r=.95;for(const f of t){const g=[{x:f.minX-r,z:f.minZ-r},{x:f.maxX+r,z:f.minZ-r},{x:f.minX-r,z:f.maxZ+r},{x:f.maxX+r,z:f.maxZ+r}];for(const x of g)t.some(_=>oo(x,_))||n.push(gc(x,ui.yardBounds))}const s=[i,...n,e],a=s.length,l=new Array(a).fill(1/0),c=new Array(a).fill(-1),d=new Array(a).fill(!1);l[0]=0;for(let f=0;f<a;f++){let g=-1;for(let x=0;x<a;x++)!d[x]&&(g===-1||l[x]<l[g])&&(g=x);if(g===-1||l[g]===1/0)break;d[g]=!0;for(let x=0;x<a;x++){if(d[x]||g===x||vu(s[g],s[x],t))continue;const _=l[g]+Hh(s[g],s[x]);_<l[x]&&(l[x]=_,c[x]=g)}}if(c[a-1]===-1)return[e];const u=[];let h=a-1;for(;h!==0&&h!==-1;)u.push(s[h]),h=c[h];return u.reverse(),u}function bu(i){if(!ui)return{point:i,nodeId:"yard"};const e=qc(i);if(e){const n=mc.get(e);return{point:Vs(gc(i,n)),nodeId:e}}let t=gc(i,ui.yardBounds);for(const n of ui.houseFootprints)if(oo(t,n)){const r=Math.abs(t.x-n.minX),s=Math.abs(n.maxX-t.x),a=Math.abs(t.z-n.minZ),l=Math.abs(n.maxZ-t.z),c=Math.min(r,s,a,l);c===r?t.x=n.minX-.35:c===s?t.x=n.maxX+.35:c===a?t.z=n.minZ-.35:t.z=n.maxZ+.35}return{point:Vs(t),nodeId:"yard"}}function i_(i,e,t=!1){if(!ui)return[e];const n=bu(i),r=bu(e);if(n.nodeId===r.nodeId)return n.nodeId==="yard"?Jo(n.point,r.point):[r.point];const s=[{node:n.nodeId,steps:[]}],a=new Set([n.nodeId]);let l=null;for(;s.length>0;){const f=s.shift();if(f.node===r.nodeId){l=f.steps;break}for(const g of Za){let x=null,_=!0;g.roomA===f.node?(x=g.roomB,_=!0):g.roomB===f.node&&(x=g.roomA,_=!1),x&&!a.has(x)&&(a.add(x),s.push({node:x,steps:[...f.steps,{portal:g,forward:_}]}))}}if(!l)return[r.point];const c=[];let d=n.point,u=n.nodeId;for(const f of l){const g=f.forward?f.portal.pointA:f.portal.pointB,x=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...Jo(d,g)):c.push(g),c.push(f.portal.mid),c.push(x),d=x,u=f.forward?f.portal.roomB:f.portal.roomA}r.nodeId==="yard"?c.push(...Jo(d,r.point)):c.push(r.point);const h=[];for(const f of c){const g=h[h.length-1];(!g||Hh(g,f)>.08)&&h.push(f)}return h.length>0?h:[r.point]}const Vi=i_,As=new B;function On(i,e,t,n,r,s){const a=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;As.copy(e),As[n]=0,As.normalize();const d=.5*a/(a+l),u=1-As.angleTo(i)/c;return Math.sign(As[t])===1?u*d:l/(a+l)+d+d*(1-u)}class r_ extends Li{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new B,c=new B,d=new B(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new B,_=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=d.x*Math.sign(l.x)+c.x*s,u[m+1]=d.y*Math.sign(l.y)+c.y*s,u[m+2]=d.z*Math.sign(l.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[p+0]=On(x,c,"z","y",s,n),f[p+1]=1-On(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-On(x,c,"z","y",s,n),f[p+1]=1-On(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-On(x,c,"x","z",s,e),f[p+1]=On(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[p+0]=1-On(x,c,"x","z",s,e),f[p+1]=1-On(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[p+0]=1-On(x,c,"x","y",s,e),f[p+1]=1-On(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=On(x,c,"x","y",s,e),f[p+1]=1-On(x,c,"y","x",s,t);break}}}new kc({color:3876632,transparent:!0,opacity:.22});function Xe(i,e=16777215,t=.88,n=.04){return new di({map:i??void 0,color:e,roughness:t,metalness:n})}function ae(i,e,t,n,r=0,s=0,a=0,l,c=!0,d=!0){const u=Math.min(i,e,t),h=Math.min(l??u*.14,u*.35),f=h>.008?new r_(i,e,t,2,h):new Li(i,e,t),g=new yt(f,n);return g.position.set(r,s,a),g.castShadow=c,g.receiveShadow=d,g}function At(i,e,t,n,r,s=0,a=0,l=0,c=!0){const d=new yt(new js(i,e,t,n),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function Yt(i,e,t=0,n=0,r=0,s=1,a=1,l=1,c=!0){const d=new yt(new ea(i,12,10),e);return d.position.set(t,n,r),d.scale.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function s_(i,e=1.25,t=1.05,n=!0){const r=new Rt,s=Xe(i.cleanPlaster,16249574,.82),a=new di({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),l=Xe(i.curtainCheck,16777215,.92),c=Xe(i.woodFurniture,13082220,.85);r.add(ae(e-.12,t-.12,.04,a,0,0,0,.01,!1,!1));const d=.08;if(r.add(ae(e,d,.12,s,0,t*.5,.02,.015,!1)),r.add(ae(e+.08,d*1.15,.18,c,0,-t*.5,.04,.015,!1)),r.add(ae(d,t,.12,s,-e*.5,0,.02,.015,!1)),r.add(ae(d,t,.12,s,e*.5,0,.02,.015,!1)),r.add(ae(.04,t-.08,.07,s,0,0,.025,.008,!1)),r.add(ae(e-.08,.04,.07,s,0,.05,.025,.008,!1)),n){const u=Xe(i.darkWood,6044708,.85);r.add(At(.022,.022,e+.32,8,u,0,t*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const x of[-1,1]){const _=ae(e*.24,t*.92,.05,l,x*(e*.41),-.02,.09,.02,!1);r.add(_)}const h=Xe(null,12081722,.86),f=Xe(null,4749884,.9),g=Xe(null,14170930,.82);r.add(At(.07,.055,.1,8,h,0,-t*.5+.08,.11,!1)),r.add(Yt(.085,f,0,-t*.5+.16,.11,1.3,.8,1,!1)),r.add(Yt(.042,g,-.04,-t*.5+.22,.12,1,1,1,!1)),r.add(Yt(.042,g,.045,-t*.5+.21,.1,1,1,1,!1))}return r}function a_(i,e,t=.72,n=.56){const r=new Rt,s=Xe(i.darkWood,7030312,.82),a=Xe(e==="cottage"?i.cottageArt:i.botanicalPrint,16777215,.9);return r.add(ae(t+.09,n+.09,.04,s,0,0,0,.012,!1)),r.add(ae(t,n,.02,a,0,0,.022,.005,!1,!1)),r}function o_(i,e,t,n,r,s){const a=new Rt;a.position.set(e,t,n);const l=Xe(i.castIronRelief,3882304,.62,.38),c=Xe(null,13935690,.35,.65),d=Xe(null,12084794,.4,.55),u=ae(1.12,.88,.74,l,0,.44,0,.05);a.add(u),a.add(ae(1.18,.07,.78,l,0,.89,0,.025));const h=At(.018,.018,1.06,8,c,0,.82,.42,!1);h.rotation.z=Math.PI/2,a.add(h),a.add(ae(.42,.36,.05,l,.22,.46,.37,.02,!1)),a.add(ae(.32,.22,.05,l,-.26,.54,.37,.015,!1)),a.add(At(.095,.11,2.05,10,l,-.28,1.92,-.2));for(const[f,g,x]of[[-.24,.02,.17],[.24,-.04,.15]])a.add(At(x,x,.025,12,Xe(null,r?s?16750648:15229984:2500651,.5),f,.935,g,!1));return r&&(a.add(ae(.24,.1,.04,new qt({color:s?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),a.add(Yt(.14,d,.24,1.04,-.04,1,.82,1)),a.add(At(.17,.15,.2,12,Xe(i.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:a,bodyMesh:u}}function Qo(i,e,t,n,r=1){const s=new Rt;s.position.set(e,t,n),s.scale.setScalar(r);const a=Xe(null,10251836,.5,.35),l=new di({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});s.add(At(.055,.075,.18,10,a,0,.09,0,!1)),s.add(At(.085,.15,.18,12,l,0,.25,0,!1));const c=new yt(new fi(.65,.65),new qt({map:i.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:Ml}));return c.position.set(0,.24,.04),s.add(c),s}function yu(i,e,t,n,r,s){const a=new Rt;a.position.set(e,0,t);const l=Xe(i.faluRed,10177336,.9),c=Xe(i.darkWood,6373929,.9),d=Xe(i.roofShingle,13149314,.88),u=Xe(null,14728290,.94);a.add(ae(n,s,.16,l,0,s*.5,-r*.5,.02)),a.add(ae(.16,s,r,l,-n*.5,s*.5,0,.02)),a.add(ae(.16,s,r,l,n*.5,s*.5,0,.02));for(const f of[-n*.48,n*.48])a.add(ae(.17,s*1.06,.17,c,f,s*.53,r*.46,.02));a.add(ae(n+.15,.14,.14,c,0,s+.02,r*.46,.02));const h=ae(n+.55,.15,r+.65,d,0,s+.16,.04,.03);return h.rotation.x=-.17,a.add(h),a.add(Yt(.55,u,-.3,.32,-r*.16,1.5,.72,.95)),a.add(Yt(.42,u,.55,.26,-r*.14,1.25,.65,.85)),a}function l_(i,e,t){const n=new Rt;n.position.set(e,.12,t);const r=Xe(i.castIron,2895668,.55,.45),s=Xe(null,12859943,.38,.22),a=Xe(i.castIron,5659746,.5,.5),l=Xe(null,13935690,.32,.68),c=Xe(null,10377784,.42,.55),d=Xe(null,1974050,.92,.05),u=.94,h=.66,f=.62;for(const[m,p]of[[-u*.5,-f*.5],[u*.5,-f*.5],[-u*.5,f*.5],[u*.5,f*.5]])n.add(At(.024,.024,h,8,r,m,h*.5+.08,p));for(const m of[.1,h+.06]){for(const p of[-f*.5,f*.5]){const R=At(.022,.022,u,8,r,0,m,p,!1);R.rotation.z=Math.PI/2,n.add(R)}for(const p of[-u*.5,u*.5]){const R=At(.022,.022,f,8,r,p,m,0,!1);R.rotation.x=Math.PI/2,n.add(R)}}n.add(ae(.84,.22,.52,s,0,.58,0,.08)),n.add(At(.055,.06,.06,10,l,-.18,.72,.04,!1));const g=At(.18,.19,.42,12,a,-.14,.3,-.02);g.rotation.z=Math.PI/2,n.add(g);const x=At(.14,.14,.09,12,s,-.37,.3,.02);x.rotation.z=Math.PI/2,n.add(x),n.add(ae(.04,.09,.04,d,-.43,.36,.08,.01,!1)),n.add(At(.055,.06,.24,10,c,-.26,.46,-.24)),n.add(At(.032,.036,.36,8,r,-.26,.7,-.26)),n.add(ae(.32,.34,.08,r,.28,.3,.26,.02)),n.add(At(.055,.055,.025,12,Xe(null,15920088,.4),.22,.36,.31,!1).rotateX(Math.PI/2)),n.add(ae(.06,.04,.03,new qt({color:5046120}),.36,.38,.31,.008,!1,!1)),n.add(At(.035,.035,.04,8,l,.32,.22,.31,!1).rotateX(Math.PI/2));for(const m of[-.33,.33]){const p=At(.14,.14,.07,14,d,.34,.14,m);p.rotation.x=Math.PI/2,n.add(p);const R=At(.055,.055,.08,10,l,.34,.14,m,!1);R.rotation.x=Math.PI/2,n.add(R)}for(const m of[-.26,.26])n.add(At(.045,.05,.09,8,d,-.38,.045,m,!1));const _=At(.02,.02,.44,8,d,-.62,.56,0,!1);return _.rotation.x=Math.PI/2,n.add(_),n}function c_(i,e,t,n=0,r=2){const s=new Rt;s.position.set(e,0,t),s.rotation.y=n;const a=Xe(i.woodFurniture,13804394,.86),l=Xe(i.woodFurniture,12488022,.88),c=Xe(i.darkWood,9068088,.88),d=Xe(null,4074012,.98),u=Xe(null,5913894,.97),h=[Xe(null,7311166,.92),Xe(null,10135114,.92),Xe(null,11897404,.92)],f=Xe(null,14204010,.94),g=Xe(i.castIron,12107974,.35,.7),x=Xe(i.cardboard,12755050,.96),_=r>=2,m=_?1.9:1.05,p=1,R=.86,P=.09,w=_?[-m/2,0,m/2]:[-m/2,m/2];for(const Z of w)for(const O of[-p/2,p/2])s.add(ae(P,R+.1,P,c,Z,(R+.1)/2,O,.02));const N=.12,U=4;for(let Z=0;Z<U;Z++){const O=.09+Z*.2,K=Z%2===0?a:l;for(const te of[-p/2-.012,p/2+.012])s.add(ae(m+P,N,.045,K,0,O,te,.018));for(const te of[-m/2-.012,m/2+.012])s.add(ae(.045,N,p+P,K,te,O,0,.018));_&&s.add(ae(.04,N,p,l,0,O,0,.014,!1))}const T=_?[-m/4,m/4]:[0],L=_?m/2:m;if(T.forEach((Z,O)=>{const K=O===0?.78:.66;s.add(Yt(.42,d,Z,K-.08,0,L*.95/.84,.55,p*.8/.84)),s.add(Yt(.2,u,Z+.1,K+.08,.08,1.3,.5,1,!1));for(let te=0;te<7;te++){const ie=Z+Math.sin(te*2.3+O)*L*.34,ce=Math.cos(te*1.7+O*.8)*p*.28,oe=ae(.13,.018,.08,te%3===0?f:h[te%3],ie,K+.12+te%2*.02,ce,.006,!1,!1);oe.rotation.set(te%3*.25,te*.9,te%2*.3-.15),s.add(oe)}}),_){const Z=new Rt;Z.position.set(-m/4,R+.08,-p/2-.02),Z.rotation.x=-1.05;for(let O=0;O<4;O++)Z.add(ae(m/2-.06,.035,.22,O%2?l:a,0,.02,.14+O*.24,.012));Z.add(ae(.06,.04,p-.02,c,-m/4+.1,.045,p/2,.01,!1)),Z.add(ae(.06,.04,p-.02,c,m/4-.1,.045,p/2,.01,!1)),s.add(Z);for(const O of[-m/4-.25,-m/4+.25])s.add(At(.025,.025,.1,8,Xe(null,12884552,.35,.6),O,R+.08,-p/2-.03,!1).rotateZ(Math.PI/2))}const S=new Rt;S.position.set(m/2+.16,0,.22),S.rotation.z=-.26,S.rotation.x=.08,S.add(At(.02,.024,1.35,8,a,0,.72,0)),S.add(ae(.16,.05,.04,g,0,.1,0,.012,!1));for(const Z of[-.06,-.02,.02,.06])S.add(At(.008,.012,.26,6,g,Z,.02,0,!1));S.add(ae(.12,.035,.035,c,0,1.42,0,.012,!1)),s.add(S);const y=Yt(.26,x,-m/2-.28,.24,p/2-.05,1,.95,.9);s.add(y),s.add(At(.07,.11,.12,8,x,-m/2-.28,.5,p/2-.05,!1));const z=At(.075,.075,.025,8,c,-m/2-.28,.47,p/2-.05,!1);return s.add(z),s.add(Yt(.07,d,-m/2-.2,.03,p/2+.2,1.4,.35,1.1,!1)),s}function Su(i,e,t,n,r=0,s=2){const a=new Rt;a.position.set(e,t,n),a.rotation.y=r;const l=Xe(i.storybookPine,14859654,.84),c=Xe(i.storybookPine,13146722,.86),d=Xe(i.workbenchTop,15981746,.78),u=Xe(i.woodFurniture,13212258,.86),h=Xe(i.castIron,5210022,.42,.45),f=Xe(null,14081506,.28,.8),g=Xe(i.darkWood,11038782,.8),x=Xe(null,14270602,.95),_=Xe(i.storybookPine,15255702,.84),m=1.5,p=.07;a.add(ae(m+.08,.1,.05,c,0,1.78,.04,.02,!1));for(const O of[1.62,1.28]){a.add(ae(m,.075,.06,l,0,O,p,.02,!1));for(const K of[-.6,-.3,0,.3,.6]){const te=At(.014,.014,.07,6,c,K,O,p+.05,!1);te.rotation.x=Math.PI/2,a.add(te)}}for(const O of[-m/2,m/2])a.add(ae(.06,.62,.045,c,O,1.46,.04,.015,!1));const R=new Rt;R.position.set(-.46,1.6,p+.07),R.rotation.z=-.08;const P=ae(.56,.13,.014,f,.06,-.2,0,.004,!1);R.add(P);for(let O=0;O<9;O++)R.add(ae(.025,.025,.012,f,-.18+O*.058,-.275,0,.003,!1,!1));R.add(ae(.1,.2,.035,g,-.27,-.17,.004,.02,!1)),R.add(ae(.05,.08,.04,Xe(null,3811868,.8),-.27,-.17,.006,.01,!1,!1)),a.add(R);const w=new Rt;w.position.set(-.02,1.6,p+.07),w.add(ae(.035,.36,.03,g,0,-.2,0,.01,!1)),w.add(ae(.2,.065,.06,Xe(i.castIron,6975608,.4,.6),.01,-.02,0,.015,!1)),a.add(w);const N=new Rt;N.position.set(.28,1.6,p+.07),N.rotation.z=.12,N.add(ae(.04,.32,.02,f,0,-.19,0,.006,!1)),N.add(ae(.1,.08,.025,f,0,-.02,0,.012,!1)),N.add(ae(.08,.06,.025,f,0,-.36,0,.012,!1)),a.add(N);const U=new yt(new $r(.11,.032,8,18),x);U.position.set(.58,1.42,p+.08),U.castShadow=!0,a.add(U);const T=new yt(new $r(.075,.026,8,16),x);T.position.set(.58,1.42,p+.1),a.add(T),a.add(At(.012,.012,.16,6,x,.6,1.2,p+.09,!1));for(const[O,K]of[[-.5,13208138],[-.36,11892284]])a.add(ae(.035,.12,.03,Xe(null,K,.8),O,1.2,p+.07,.008,!1)),a.add(ae(.022,.14,.012,f,O,1.07,p+.07,.004,!1));a.add(ae(.24,.07,.08,c,.02,1.12,p+.08,.02,!1));const L=.84,S=ae(1.62,.13,.7,d,0,L,.5,.03);S.castShadow=!1,a.add(S);for(const O of[.32,.5,.68])a.add(ae(1.58,.006,.012,c,0,L+.066,O,.002,!1,!1));const y=Xe(i.darkWood,9067060,.86);for(const O of[-.62,.62]){for(const K of[.24,.76]){const te=ae(.11,L-.05,.11,y,O+(O<0?-.04:.04)*(K>.5?1:.4),(L-.05)/2,K,.025);te.rotation.x=K>.5?-.1:.1,te.rotation.z=O<0?.08:-.08,a.add(te)}for(const K of[-1,1]){const te=ae(.05,.62,.045,y,O,.4,.5,.012);te.rotation.x=K*.72,a.add(te)}a.add(ae(.12,.06,.66,y,O,.05,.5,.015))}a.add(ae(1.24,.07,.08,y,0,.16,.5,.018)),a.add(ae(.26,.2,.07,h,-.52,L-.1,.88,.02)),a.add(ae(.26,.16,.06,h,-.52,L+0,.93,.02));const z=At(.018,.018,.2,8,f,-.52,L-.08,.98,!1);z.rotation.x=Math.PI/2,a.add(z);const Z=At(.012,.012,.26,8,f,-.52,L-.08,1.07,!1);Z.rotation.z=Math.PI/2,a.add(Z);for(const O of[-.65,-.39])a.add(Yt(.025,g,O,L-.08,1.07,1,1,1,!1));if(a.add(ae(.5,.06,.16,_,.18,L+.095,.46,.012)),a.add(ae(.16,.05,.07,c,.52,L+.09,.66,.015,!1)),s>=1){for(let K=0;K<3;K++){const te=ae(.16,1.25-K*.08,.035,K%2?_:l,1.02+K*.05,(1.25-K*.08)/2,.2+K*.06,.008);te.rotation.x=-.2,te.rotation.z=-.06,a.add(te)}a.add(ae(.42,.2,.24,c,-1.02,.1,.62,.02)),a.add(ae(.44,.04,.26,l,-1.02,.22,.62,.012));const O=new yt(new $r(.07,.012,6,12,Math.PI),u);O.position.set(-1.02,.24,.62),a.add(O);for(let K=0;K<7;K++){const te=new yt(new $r(.035+K%3*.012,.009,5,10,Math.PI*1.4),Xe(null,K%2?15850672:15124624,.9));te.position.set(-.3+K*.13,.012,1+Math.sin(K*1.9)*.16),te.rotation.set(Math.PI/2,0,K*.8),a.add(te)}}return{group:a,bench:S}}function d_(i,e,t,n){const r=new Rt,s=e.maxX-e.minX,a=e.maxZ-e.minZ,l=(e.minX+e.maxX)*.5,c=(e.minZ+e.maxZ)*.5,d=Math.max(.16,t*.85),u=s<3.4,h=Xe(i.storybookPine,14725232,.82),f=Xe(i.storybookPine,13671516,.84),g=Xe(i.storybookPine,12157516,.86),x=Xe(null,16315626,.62),_=Xe(null,7312296,.7),m=Xe(null,15853260,.72),p=Xe(null,12608826,.86),R=Xe(null,4862498,.98),P=Xe(null,5209402,.9),w=Xe(null,14168618,.78),N=Xe(null,13935690,.32,.68),U=new di({color:16770736,emissive:16757844,emissiveIntensity:.9,roughness:.35}),T=Xe(null,13218958,.95),L=ae(s,d,a,h,l,d/2,c,.03);r.add(L);const S=Math.max(3,Math.round(a/.22));for(let Ce=1;Ce<S;Ce++){const Oe=e.minZ+a*Ce/S;r.add(ae(s-.06,.008,.018,f,l,d+.003,Oe,.002,!1,!1))}r.add(ae(s+.04,.06,.07,g,l,d-.03,e.maxZ+.01,.015,!1));const y=u?1.25:1.9,z=3;for(let Ce=0;Ce<z;Ce++){const Oe=d*((z-Ce)/z),ze=e.maxZ+.16+Ce*.3;r.add(ae(y-Ce*0,Oe,.3,Ce%2?f:h,n,Oe/2,ze,.025))}const Z=.92,O=(Ce,Oe,ze=!1)=>{const ee=ze?Z+.12:Z;r.add(ae(.11,ee,.11,x,Ce,d+ee/2,Oe,.025)),r.add(Yt(.075,x,Ce,d+ee+.06,Oe)),r.add(ae(.15,.04,.15,x,Ce,d+.02,Oe,.01,!1))},K=(Ce,Oe,ze,ee)=>{const wt=Math.hypot(ze-Ce,ee-Oe);if(wt<.25)return;const mt=Math.abs(ze-Ce)>Math.abs(ee-Oe),H=(Ce+ze)/2,nn=(Oe+ee)/2;for(const[dt,Ve]of[[Z-.02,.07],[.16,.05]])r.add(mt?ae(wt,Ve,.06,x,H,d+dt,nn,.015,!1):ae(.06,Ve,wt,x,H,d+dt,nn,.015,!1));const xt=Math.max(1,Math.floor(wt/.2));for(let dt=1;dt<xt;dt++){const Ve=dt/xt,St=Ce+(ze-Ce)*Ve,Ze=Oe+(ee-Oe)*Ve;r.add(ae(.045,Z-.2,.045,x,St,d+.16+(Z-.2)/2,Ze,.012,!1)),dt%2===0&&r.add(Yt(.035,x,St,d+Z*.55,Ze,1,1.3,1,!1))}},te=.1,ie=e.minX+te,ce=e.maxX-te,oe=e.minZ+te,Me=e.maxZ-te;O(ie,oe),O(ie,Me,!0),O(ce,oe),O(ce,Me,!0),K(ie,oe,ie,Me),K(ce,oe,ce,Me);const Ue=y/2+.12,ve=n-Ue,Le=n+Ue;ve-ie>.3&&(O(ve,Me,!0),K(ie,Me,ve,Me)),ce-Le>.3&&(O(Le,Me,!0),K(Le,Me,ce,Me));const ct=u?l:Math.max(e.minX+.95,ve-1.05);if(!u){const Oe=e.minZ+.42;r.add(ae(1.35,.08,.42,_,ct,d+.42,Oe,.025));for(const ee of[-1.35/2+.08,1.35/2-.08])r.add(ae(.06,.4,.38,m,ct+ee,d+.2,Oe,.015));r.add(ae(1.35,.07,.05,m,ct,d+.86,Oe-.18,.015,!1)),r.add(ae(1.35,.06,.05,_,ct,d+.62,Oe-.18,.015,!1));const ze=Math.max(3,Math.round(1.35/.16));for(let ee=0;ee<=ze;ee++){const wt=ct-.675+.06+1.23*ee/ze;r.add(At(.018,.022,.4,6,m,wt,d+.64,Oe-.18,!1))}for(const ee of[-1.35/2+.04,1.35/2-.04])r.add(ae(.05,.5,.05,_,ct+ee,d+.66,Oe-.18,.012,!1))}if(u){const Ce=e.minX+.42,Oe=c;r.add(ae(.34,.07,.78,_,Ce,d+.4,Oe,.02));for(const ze of[-.3,.3])r.add(ae(.3,.38,.05,m,Ce,d+.19,Oe+ze,.012));r.add(ae(.05,.42,.78,m,Ce-.15,d+.64,Oe,.012,!1)),r.add(ae(.05,.06,.8,_,Ce-.15,d+.86,Oe,.012,!1))}const ue=(Ce,Oe)=>{r.add(At(.16,.12,.24,10,p,Ce,d+.12,Oe)),r.add(At(.175,.175,.05,10,p,Ce,d+.25,Oe,!1)),r.add(At(.14,.14,.02,10,R,Ce,d+.27,Oe,!1)),r.add(Yt(.17,P,Ce,d+.36,Oe,1.1,.7,1.1));for(let ze=0;ze<5;ze++){const ee=ze*1.3;r.add(Yt(.055,w,Ce+Math.cos(ee)*.11,d+.44+ze%2*.03,Oe+Math.sin(ee)*.11,1,.8,1,!1))}};ue(ve-.28,Me-.3),ue(Le+.28,Me-.3);const Ee=u?.8:1.05;r.add(ae(Ee,.018,.46,T,n,d+.012,e.minZ+.42,.006,!1,!0));for(const Ce of[-.14,0,.14])r.add(ae(Ee-.12,.006,.05,Xe(null,Ce===0?9194042:7307148,.95),n,d+.024,e.minZ+.34+Ce,.002,!1,!1));const Ie=ce-.32,Pe=Me-.22;return r.add(At(.035,.045,1.55,8,Xe(i.darkWood,4863012,.8),Ie,d+.78,Pe)),r.add(ae(.2,.04,.2,N,Ie,d+1.56,Pe,.01,!1)),r.add(ae(.17,.24,.17,U,Ie,d+1.7,Pe,.03,!1)),r.add(ae(.22,.05,.22,N,Ie,d+1.84,Pe,.012,!1)),r.add(Yt(.035,N,Ie,d+1.9,Pe,1,1,1,!1)),{group:r,deck:L}}const xc=new kc({color:3876632,transparent:!0,opacity:.24});function Te(i,e=16777215,t=.9,n=.04){return new di({map:i??void 0,color:e,roughness:t,metalness:n})}function xe(i,e,t,n,r=0,s=0,a=0,l=!0,c=!0,d=!0){const u=new Li(i,e,t),h=new yt(u,n);return h.position.set(r,s,a),h.castShadow=c,h.receiveShadow=d,l&&h.add(new ph(new Vp(u),xc)),h}function Tt(i,e,t,n,r,s=0,a=0,l=0,c=!0){const d=new yt(new js(i,e,t,n),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function el(i){const e=new Set;for(i.traverse(t=>{if(t instanceof yt||t instanceof ph){t.geometry&&t.geometry.dispose();const n=t.material;Array.isArray(n)?n.forEach(r=>{r!==xc&&e.add(r)}):n&&n!==xc&&e.add(n)}}),e.forEach(t=>t.dispose());i.children.length>0;)i.remove(i.children[0])}function Mu(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5,a=r.pos+r.width*.5,l=[];for(const[c,d]of n)a<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),a<d-.06&&l.push([a,d]));n=l}return n}function u_(i,e,t,n,r=1,s){const a=new Rt;if(a.position.set(e,0,t),a.scale.setScalar(r),n==="spruce"){a.add(Tt(.14,.22,1.8,7,Te(i.darkWood,6045224),0,.9,0));const l=Te(i.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new yt(new zc(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,a.add(d),s.push({mesh:d,kind:"spruce"})}}else{a.add(Tt(.11,.16,2.5,7,Te(i.birchBark,15920610),0,1.25,0));const l=Te(i.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new yt(new Js(h,1),l);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,a.add(f),s.push({mesh:f,kind:"birch"})}}return a}function tl(i,e,t=1.6){const n=new Rt,r=1.05,s=1.8,a=(l,c,d,u,h=!1)=>{const f=Math.hypot(d-l,u-c),g=Math.max(2,Math.round(f/s));for(let m=0;m<=g;m++){const p=m/g,R=l+(d-l)*p,P=c+(u-c)*p;h&&Math.abs(p-.5)*f<t*.5||n.add(xe(.11,r,.11,e,R,r*.5,P,!1))}const x=Math.atan2(u-c,d-l),_=(m,p)=>{const R=l+(d-l)*((m+p)*.5),P=c+(u-c)*((m+p)*.5),w=f*(p-m);if(!(w<.2))for(const N of[.42,.82]){const U=xe(w,.08,.06,e,R,N,P,!1);U.rotation.y=-x,n.add(U)}};if(h&&f>t+.5){const m=t*.5/f;_(0,.5-m),_(.5+m,1)}else _(0,1)};return a(i.minX,i.minZ,i.maxX,i.minZ,!1),a(i.minX,i.maxZ,i.maxX,i.maxZ,!0),a(i.minX,i.minZ,i.minX,i.maxZ,!1),a(i.maxX,i.minZ,i.maxX,i.maxZ,!1),n}function h_(i,e,t="farm_1_courtyard",n,r){const s=er(t),a=Gs(t),l=new Rt;l.name="BlueprintWorld_"+s.id,t_(s);const c=[],d=[],u=[],h=new Map,f=new Map,g=new j1,x=new Map,_=new Map,m=new Map,p={},R=new Set,P=[],w=[],N=[];let U=null,T=null,L=null,S=[],y=0;const z={...Hn(2),...n??{}},Z=new Map;for(const E of s.rooms)if(E.kind==="flex"){const C=r==null?void 0:r[E.id];Z.set(E.id,{role:(C==null?void 0:C.role)??E.defaultRole,tier:(C==null?void 0:C.tier)??2})}const O=s.groundStyle==="urban_cobble",K=O?Te(i.stoneFoundation,10196363,.95):Te(i.summerTerrain,s.groundStyle==="suburban_lawn"?14213828:16777215,.96),te=i.baseFacades[s.id]??i.faluRed,ie=Te(te,16777215,.88),ce=Te(i.cleanPlaster,s.trimColor,.84);Te(i.kitchenWallpaper,15391942,.9);const oe=s.groundStyle==="suburban_lawn"||O?13939346:13215882,Me=Te(i.roofShingle,oe,.88),Ue=Te(i.stoneFoundation,11051156,.94),ve=Te(i.woodFurniture,13212776,.86),Le=Te(i.darkWood,10121288,.88),ct=Te(i.castIron,3750976,.65,.35),ue=Te(null,12098676,.96),Ee=Te(null,9334602,.96),Ie=Te(null,6045222,.98),Pe=Te(null,6196282,.92),Ce=new di({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Oe=new fi(O?78:390,O?68:340);if(!O){const E=Oe.attributes.uv;for(let C=0;C<E.count;C++)E.setXY(C,.5+(E.getX(C)-.5)*5,.5+(E.getY(C)-.5)*5);for(const C of[i.summerTerrain,i.winterTerrain])C.wrapS=Us,C.wrapT=Us,C.needsUpdate=!0}const ze=new yt(Oe,K);if(ze.rotation.x=-Math.PI/2,ze.position.y=0,ze.receiveShadow=!0,ze.name="ground-plane",l.add(ze),c.push(ze),s.outdoor.courtyardRect){const E=s.outdoor.courtyardRect,C=E.maxX-E.minX,X=E.maxZ-E.minZ,V=s.groundStyle==="hillside"?.14:.02,k=xe(C,.04,X,ue,(E.minX+E.maxX)*.5,V,(E.minZ+E.maxZ)*.5,!1,!1,!0);l.add(k),c.push(k)}if(s.outdoor.porch){const E=s.outdoor.porch,C=E.maxX-E.minX,X=E.maxZ-E.minZ,V=(E.minX+E.maxX)*.5,k=(E.minZ+E.maxZ)*.5,de=xe(C,s.floorY*.85,X,ve,V,s.floorY*.425,k,!0);l.add(de),c.push(de);const we=s.id==="house_3_veranda"?-1.4:V,be=d_(i,E,s.floorY,we);l.add(be.group)}if(s.groundStyle==="suburban_lawn"){const E=s.outdoor.frontFence.z+1.8;l.add(xe(48,.03,2.6,Te(null,7105124,.94),0,.015,E,!1,!1,!0))}if(O){const E=s.outdoor.frontFence.z+2.2;l.add(xe(52,.03,3.4,Te(null,6052696,.94),0,.015,E,!1,!1,!0)),l.add(xe(52,.05,1.3,Te(i.stoneFoundation,12104100,.92),0,.025,s.outdoor.frontFence.z+.65,!1,!1,!0));for(const k of[-10.6,10.6])l.add(Tt(.06,.09,3.3,8,ct,k,1.65,s.outdoor.frontFence.z+.75)),l.add(Yt(.2,new di({color:16771252,emissive:16758861,emissiveIntensity:.85,roughness:.4}),k,3.42,s.outdoor.frontFence.z+.75,1,1.15,1,!1));const C=Te(i.cleanPlaster,12089954,.9),X=Te(i.cleanPlaster,13087882,.9);l.add(ae(4.2,4.4,16,C,-19.2,2.2,-1.2,.06)),l.add(ae(4.6,.25,16.5,Me,-19.2,4.5,-1.2,.04)),l.add(ae(4.2,4.2,16,X,19.2,2.1,-1.2,.06)),l.add(ae(4.6,.25,16.5,Me,19.2,4.3,-1.2,.04));const V=Math.min(-11.4,s.yardBounds.minZ-.6);for(let k=-12;k<=12;k+=3)l.add(Yt(.75,Te(null,4943426,.94),k,.55,V,1.4,.9,.85))}if(s.outdoor.urbanPatio){const E=s.outdoor.urbanPatio,C=E.maxX-E.minX,X=E.maxZ-E.minZ,V=(E.minX+E.maxX)*.5,k=(E.minZ+E.maxZ)*.5,de=ae(C,.14,X,Te(i.storybookPine,12754548,.88),V,.07,k,.03,!1,!0);l.add(de),c.push(de);const we=.72,be=(Fe,ye,Se,it)=>{const ht=Math.hypot(Se-Fe,it-ye),De=Math.atan2(it-ye,Se-Fe),Be=xe(ht,.06,.06,ct,(Fe+Se)*.5,we,(ye+it)*.5,!1);Be.rotation.y=-De,l.add(Be);const st=Math.max(2,Math.round(ht/1.4));for(let ot=0;ot<=st;ot++){const rn=ot/st;l.add(xe(.05,we,.05,ct,Fe+(Se-Fe)*rn,we*.5,ye+(it-ye)*rn,!1))}};be(E.minX,E.minZ,E.maxX,E.minZ),be(E.maxX,E.minZ,E.maxX,E.maxZ)}for(const E of s.outdoor.dirtLanes??[]){const C=E.maxX-E.minX,X=E.maxZ-E.minZ,V=xe(C,.03,X,Ee,(E.minX+E.maxX)*.5,.015,(E.minZ+E.maxZ)*.5,!1,!1,!0);l.add(V),c.push(V)}if(s.groundStyle==="hillside"){const E=xe(24,.18,15.5,Te(i.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(E),c.push(E)}if(s.outdoor.stoneTerraces){const E=Te(i.mossyStone,9407101,.95);for(const C of s.outdoor.stoneTerraces){const X=Math.hypot(C.x2-C.x1,C.z2-C.z1),V=Math.atan2(C.z2-C.z1,C.x2-C.x1),k=xe(X,C.height,.55,E,(C.x1+C.x2)*.5,C.height*.5,(C.z1+C.z2)*.5,!0);k.rotation.y=-V,l.add(k)}}if(s.outdoor.streamCreek){const E=s.outdoor.streamCreek,C=E.xMax-E.xMin,X=E.zMax-E.zMin,V=(E.xMin+E.xMax)*.5,k=(E.zMin+E.zMax)*.5;l.add(xe(C+1,.06,X,Te(i.mossyStone,6056024,.95),V,.01,k,!1,!1,!0));const de=new di({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});U=new yt(new fi(C,X),de),U.rotation.x=-Math.PI/2,U.position.set(V,.06,k),l.add(U);for(let we=0;we<14;we++){const be=E.zMin+1.5+we*2,Fe=E.xMax-.15+(we%3-1)*.22,ye=new yt(new Js(.28+we%3*.08,0),Te(i.mossyStone,8882562));ye.position.set(Fe,.12,be),ye.scale.set(1.2,.55,1),l.add(ye)}}for(const E of s.outdoor.trees)l.add(u_(i,E.x,E.z,E.kind,E.scale??1,P));const ee=s.floorY,wt=s.wallHeight,mt=.22;for(const E of s.houseFootprints){const C=E.maxX-E.minX+.35,X=E.maxZ-E.minZ+.35;l.add(xe(C,ee,X,Ue,(E.minX+E.maxX)*.5,ee*.5,(E.minZ+E.maxZ)*.5,!0))}const H=(E,C)=>{const X=E.bounds,V=(X.minX+X.maxX)*.5,k=(X.minZ+X.maxZ)*.5,de=C==="N"?{x:V,z:X.minZ-.35}:C==="S"?{x:V,z:X.maxZ+.35}:C==="W"?{x:X.minX-.35,z:k}:{x:X.maxX+.35,z:k};return s.rooms.some(we=>we.id!==E.id&&de.x>=we.bounds.minX&&de.x<=we.bounds.maxX&&de.z>=we.bounds.minZ&&de.z<=we.bounds.maxZ)},nn={wood:Te(i.pineFloor,15258804,.88),checkered:Te(i.pineFloor,14206630,.85),tile:Te(i.stoneFoundation,13225928,.82),barn_plank:Te(i.dustyFloor,12097128,.94)},xt=i.baseWallpapers[s.id]??i.bedroomWallpaper,dt=E=>E.kind==="barn"||E.defaultRole==="workshop"?Te(i.workshopWall,15919318,.9):Te(xt,16777215,.88),Ve=new Set;for(const E of s.rooms){const C=E.bounds,X=C.maxX-C.minX,V=C.maxZ-C.minZ,k=(C.minX+C.maxX)*.5,de=(C.minZ+C.maxZ)*.5,we=xe(X,.06,V,nn[E.floorStyle],k,ee,de,!1,!1,!0);if(we.name="floor-"+E.id,l.add(we),c.push(we),E.floorStyle==="checkered"){const ye=ae(Math.min(2.6,X*.58),.016,Math.min(1.6,V*.44),Te(i.ragRug,16777215,.95),k,ee+.038,de+.28,.008,!1,!0);l.add(ye)}const be=dt(E),Fe=ye=>{const Se=H(E,ye);if(Se&&(ye==="S"||ye==="E"))return;const it=ye==="N"?C.minZ:ye==="S"?C.maxZ:ye==="W"?C.minX:C.maxX,ht=ye+"_"+Math.round(it*10)+"_"+E.id;if(Ve.has(ht))return;Ve.add(ht);const De=E.doorways.filter(ot=>ot.wall===ye),Be=!Se&&ye==="S",st=Be?.62:Se?2.05:wt;if(ye==="N"||ye==="S"){const ot=ye==="N"?C.minZ:C.maxZ,rn=Mu(C.minX,C.maxX,De),fn=Se?[ce,ce,ce,ce,be,be]:ye==="N"?[ie,ie,ce,ie,be,ie]:[ie,ie,ce,ie,ie,be];for(const[Et,Jt]of rn){const sn=Jt-Et;if(sn<.08)continue;const zt=(Et+Jt)*.5;if(l.add(xe(sn,st,mt,fn,zt,ee+st*.5,ot,!0)),Be)l.add(ae(sn,.08,mt+.06,ce,zt,ee+st+.03,ot,.02,!1));else if(!Se&&ye==="N"&&sn>=2){const Wt=s_(i,Math.min(1.25,sn*.44),1.02,E.kind!=="barn");Wt.position.set(zt,ee+st*.58,ot+mt*.42),l.add(Wt)}else if(Se&&ye==="N"&&sn>=1.8&&E.kind!=="barn"){const Wt=a_(i,E.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Wt.position.set(zt,ee+1.48,ot+mt*.52),l.add(Wt)}}for(const Et of De)Et.isExterior&&ye==="S"&&(l.add(ae(Et.width+.45,ee*.55,.55,Le,Et.pos,ee*.28,ot+.32,.03)),l.add(ae(Et.width+.55,ee*.28,.38,Le,Et.pos,ee*.14,ot+.72,.025)))}else{const ot=ye==="W"?C.minX:C.maxX,rn=Mu(C.minZ,C.maxZ,De),fn=Se?[be,be,ce,ce,ce,ce]:ye==="W"?[be,ie,ce,ie,ie,ie]:[ie,be,ce,ie,ie,ie];for(const[Et,Jt]of rn){const sn=Jt-Et;sn<.08||l.add(xe(mt,st,sn,fn,ot,ee+st*.5,(Et+Jt)*.5,!0))}}};Fe("N"),Fe("S"),Fe("W"),Fe("E")}for(const E of s.houseFootprints){const C=E.maxX-E.minX;for(const[V,k,de]of[[E.minX,E.minZ,wt],[E.maxX,E.minZ,wt],[E.minX,E.maxZ,.75],[E.maxX,E.maxZ,.75]])l.add(xe(.18,de,.18,ce,V,ee+de*.5,k,!1));if(!s.houseFootprints.some(V=>V!==E&&Math.abs(V.maxZ-E.minZ)<.25&&V.maxX>E.minX+.2&&V.minX<E.maxX-.2)){const V=xe(C+.7,.16,1.45,Me,(E.minX+E.maxX)*.5,ee+wt+.32,E.minZ-.15,!0);V.rotation.x=-.35,l.add(V),w.push(V)}}const St=new Map;for(const E of Gn){const C=new Rt;C.name="bldg-"+E.key,l.add(C),St.set(E.key,C)}const Ze=s.rooms.find(E=>E.id==="kitchen"),D=s.rooms.find(E=>E.id==="washroom"),b=s.rooms.find(E=>E.id==="hallway"),Q=s.rooms.find(E=>E.id==="barn_wing"),ge=new Set(Vc(s).map(E=>E.key));function me(E){const C=St.get(E);if(!C||(el(C),!ge.has(E)))return;const X=z[E];if(E==="kitchen"){const V=Ze.bounds,k=(V.minX+V.maxX)*.5,de=(V.minZ+V.maxZ)*.5,we=z.generator>=1,be=V.minX+1.05,Fe=V.minZ+.58,ye=X>=1&&(X===1||we),{group:Se,bodyMesh:it}=o_(i,be,ee,Fe,ye,X===2);C.add(Se);const ht=V.minX+2.55,De=V.minZ+.55,Be=ae(1.48,.84,.68,Te(i.storybookPine,13212776,.84),ht,ee+.42,De,.04);C.add(Be),C.add(ae(1.54,.07,.72,Te(i.woodFurniture,14201214,.8),ht,ee+.85,De,.02)),X>=1&&(C.add(ae(.52,.045,.36,Te(null,14860170),ht-.18,ee+.9,De+.04,.015,!1)),C.add(Tt(.08,.1,.22,10,Te(null,14214378,.4),ht+.42,ee+.98,De-.08)),C.add(Tt(.06,.06,.14,8,Te(null,13125686,.5),ht+.22,ee+.95,De-.14))),X>=2&&C.add(ae(1.44,.92,.38,Te(i.allmogeCupboard,16777215,.82),ht,ee+1.92,V.minZ+.28,.04));const st=k+.25,ot=de+.55,rn=ae(1.58,.1,.94,Te(i.storybookPine,13146724,.82),st,ee+.72,ot,.03);C.add(rn),C.add(ae(1.56,.018,.34,Te(i.curtainCheck,16777215,.92),st,ee+.775,ot,.008,!1));for(const[zt,Wt]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])C.add(Tt(.045,.038,.72,8,Le,st+zt,ee+.36,ot+Wt,!1));L=new Rt,L.add(Tt(.22,.18,.18,12,Te(null,12081202,.65),st,ee+.87,ot)),L.add(Tt(.14,.12,.05,12,Te(null,16116952,.45),st-.42,ee+.8,ot+.1)),L.add(Tt(.14,.12,.05,12,Te(null,16116952,.45),st+.42,ee+.8,ot-.08)),L.visible=!1,C.add(L);const fn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const zt of fn){const Wt=ae(.44,.07,.44,ve,st+zt.ox,ee+.44,ot,.025),oi=st+zt.ox+(zt.side==="L"?-.18:.18),A=ae(.06,.14,.44,Le,oi,ee+.9,ot,.02);C.add(Wt,A);for(const q of[-.15,-.05,.05,.15])C.add(Tt(.016,.018,.44,6,Le,oi,ee+.66,ot+q,!1));for(const[q,re]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])C.add(Tt(.024,.02,.44,6,Le,st+zt.ox+q,ee+.22,ot+re,!1));C.updateMatrixWorld(!0),x.set(zt.id,jr({id:zt.id,tier:X,seatMesh:Wt,backMeshes:[A],tableTopMeshes:[rn,L],tableMesh:rn,seatFacing:"side"}))}S=[];for(let zt=0;zt<2;zt++){const Wt=new Rt,oi=zt===0?-.35:.35,A=xe(.42,.07,.42,ve,st+oi,ee+.44,ot+.72,!0),q=xe(.42,.5,.07,Le,st+oi,ee+.7,ot+.9,!0);Wt.add(A,q),Wt.visible=zt<y,C.add(Wt),S.push(Wt)}C.updateMatrixWorld(!0),_.set("stove",xr({id:"stove",tier:X,worktopMesh:it,standSide:"front",standClearance:.58})),_.set("counter",xr({id:"counter",tier:X,worktopMesh:Be,standSide:"front",standClearance:.58}));const Et=b.bounds,Jt=(Et.minX+Et.maxX)*.5,sn=(Et.minZ+Et.maxZ)*.5;C.add(ae(1.08,.56,.54,Te(i.hallChestBlue,16777215,.84),Et.minX+.82,ee+.28,Et.minZ+.46,.04)),C.add(ae(.95,.08,.24,Le,Et.minX+.82,ee+1.68,Et.minZ+.24,.02,!1)),C.add(ae(Math.min(2.1,(Et.maxX-Et.minX)*.56),.016,Math.min(1.15,(Et.maxZ-Et.minZ)*.48),Te(i.braidedRug,16777215,.95),Jt,ee+.038,sn,.008,!1,!0))}if(E==="wash_sauna"){const V=D.bounds,k=(V.minX+V.maxX)*.5,de=(V.minZ+V.maxZ)*.5;if(X===0)C.add(Tt(.22,.18,.32,10,ve,k,ee+.16,de));else if(X===1)C.add(xe(.85,.52,.52,ve,k,ee+.26,V.minZ+.45,!0)),C.add(Tt(.24,.2,.18,12,Te(null,14213348),k,ee+.58,V.minZ+.45));else{const be=Math.min(1.48,(V.maxX-V.minX)*.72),Fe=Te(null,15920868,.38,.08),ye=Te(null,13935690,.35,.65);C.add(ae(be,.54,.74,Fe,k,ee+.31,V.minZ+.58,.16)),C.add(ae(be-.18,.08,.54,Te(null,7057612,.22),k,ee+.54,V.minZ+.58,.06,!1)),C.add(Tt(.03,.035,.22,8,ye,k-be*.42,ee+.66,V.minZ+.58,!1))}const we=s.outdoor.sauna;if(we){const be=new Rt;if(be.position.set(we.x,0,we.z),be.rotation.y=we.rotY??0,X===0)be.add(xe(2,.06,1.8,Ee,0,.03,0,!1));else if(X===1)be.add(xe(1.6,.08,1.4,ve,0,.04,0,!0)),be.add(xe(1.2,.45,.42,ve,0,.26,-.25,!0)),be.add(Tt(.24,.2,.35,10,Te(null,4945046),-.35,.65,-.25));else{be.add(xe(2.6,1.95,2.2,Le,0,.98,0,!0));const Fe=xe(3,.16,2.6,Me,0,2.15,0,!0);Fe.rotation.x=.18,be.add(Fe),w.push(Fe),be.add(xe(.68,1.35,.08,ve,0,.68,1.12,!0)),be.add(xe(.45,1.2,.45,Ue,.78,2.45,-.45,!0)),be.add(xe(.48,.42,.06,new qt({color:16761963}),-.78,1.15,1.12,!1))}C.add(be)}else if(X===2&&!O){const be=Te(null,13076812,.85);C.add(xe(Math.min(1.4,(V.maxX-V.minX)*.55),.42,.48,be,k,ee+.21,V.maxZ-.45,!0)),C.add(Tt(.24,.26,.58,10,Ue,V.minX+.42,ee+.29,V.maxZ-.45)),C.add(Tt(.18,.18,.08,10,new qt({color:16747576}),V.minX+.42,ee+.6,V.maxZ-.45))}}if(E==="barn_workshop"&&Q){const V=Q.bounds,k=(V.minX+V.maxX)*.5,de=(V.minZ+V.maxZ)*.5,we=Te(null,14201430,.95);if(C.add(xe(.95,.55,.62,we,V.maxX-.72,ee+.28,V.minZ+.65,!0)),X>=1){const be=Su(i,V.maxX-.1,ee,de+.2,-Math.PI/2,X);C.add(be.group);const Fe=be.bench;C.updateMatrixWorld(!0),_.set("workbench",xr({id:"workbench",tier:X,worktopMesh:Fe,standSide:"left",standClearance:.62}))}if(X>=2){C.add(xe(.55,.52,.42,ct,k-.55,ee+.26,V.minZ+.72,!0));const be=V.minX+.72,Fe=V.maxZ-.85;C.add(xe(1.18,.82,.72,Te(null,15659765,.35),be,ee+.41,Fe,!0));const ye=z.generator>=1?3729663:5592405;C.add(xe(.12,.06,.04,new qt({color:ye}),be+.35,ee+.72,Fe+.38,!1))}}if(E==="crop_field"&&s.outdoor.cropField){const V=s.outdoor.cropField,k=V.bounds,de=k.maxX-k.minX,we=k.maxZ-k.minZ,be=(k.minX+k.maxX)*.5,Fe=(k.minZ+k.maxZ)*.5;for(const[ye,Se]of[[k.minX,k.minZ],[k.maxX,k.minZ],[k.minX,k.maxZ],[k.maxX,k.maxZ]])C.add(xe(.1,.65,.1,Le,ye,.32,Se,!1));if(X>=1){const ye=X===1?.55:1;C.add(xe(de*ye,.06,we*ye,Ie,be,.03,Fe,!1,!1,!0));const Se=X===1?Math.max(3,Math.floor(V.rows*.5)):V.rows,it=V.rowAxis==="x";for(let ht=0;ht<Se;ht++){const De=(ht+.5)/Se-.5;if(it){const Be=Fe+De*we*ye*.88;C.add(xe(de*ye*.9,.14,.36,Ie,be,.09,Be,!1)),C.add(xe(de*ye*.86,X===2?.24:.12,.22,Pe,be,.2,Be,!1))}else{const Be=be+De*de*ye*.88;C.add(xe(.36,.14,we*ye*.9,Ie,Be,.09,Fe,!1)),C.add(xe(.22,X===2?.24:.12,we*ye*.86,Pe,Be,.2,Fe,!1))}}if(X===2&&V.irrigated){const ht=Te(null,3900584,.3);C.add(xe(.24,.05,we*.95,ht,k.minX+.15,.04,Fe,!1)),C.add(xe(de*.92,.05,.22,ht,be,.04,Fe,!1))}}}if(E==="cow_pasture"&&s.outdoor.cowPasture){const k=s.outdoor.cowPasture.bounds,de=(k.minX+k.maxX)*.5;if((k.minZ+k.maxZ)*.5,X===0)for(const[we,be]of[[k.minX,k.minZ],[k.maxX,k.minZ],[k.minX,k.maxZ],[k.maxX,k.maxZ]])C.add(xe(.12,.75,.12,Le,we,.38,be,!1));else C.add(tl(k,Le)),X===2&&C.add(yu(i,de+.6,k.minZ+1.55,3.6,2.2,1.9))}if(E==="horse_paddock"&&s.outdoor.horsePaddock){const k=s.outdoor.horsePaddock.bounds,de=(k.minX+k.maxX)*.5,we=(k.minZ+k.maxZ)*.5;if(X===0)for(const[be,Fe]of[[k.minX,k.minZ],[k.maxX,k.minZ],[k.minX,k.maxZ],[k.maxX,k.maxZ]])C.add(xe(.12,.75,.12,Le,be,.38,Fe,!1));else C.add(tl(k,ve)),C.add(yu(i,de-1.2,k.minZ+1.35,3,2,1.95)),C.add(xe(1.1,.42,.52,Le,de+2.4,.21,we-.5,!0)),C.add(xe(.95,.08,.38,Te(null,4951208,.25),de+2.4,.4,we-.5,!1))}if(E==="garden_greenhouse"&&s.outdoor.gardenGreenhouse){const k=s.outdoor.gardenGreenhouse.bounds,de=k.maxX-k.minX,we=k.maxZ-k.minZ,be=(k.minX+k.maxX)*.5,Fe=(k.minZ+k.maxZ)*.5;if(X===0){C.add(xe(de*.92,.05,we*.9,Ie,be,.025,Fe,!1));for(const[ye,Se]of[[k.minX+.1,k.minZ+.1],[k.maxX-.1,k.minZ+.1],[k.minX+.1,k.maxZ-.1],[k.maxX-.1,k.maxZ-.1]])C.add(xe(.09,.55,.09,ve,ye,.28,Se,!1))}else if(X===1){const ye=de>=4.2?3:2,Se=(de-.5)/ye-.28;for(let it=0;it<ye;it++){const ht=k.minX+.35+Se*.5+it*(Se+.28);C.add(xe(Se,.34,we*.82,ve,ht,.17,Fe,!0)),C.add(xe(Se-.14,.08,we*.72,Ie,ht,.33,Fe,!1)),C.add(xe(Se-.24,.2,we*.62,Pe,ht,.44,Fe,!1))}}else if(O){const ye=de>=3.2?2:1,Se=(de-.3)/ye-.22,it=new di({color:13954792,roughness:.2,transparent:!0,opacity:.48});for(let ht=0;ht<ye;ht++){const De=k.minX+.25+Se*.5+ht*(Se+.22);C.add(ae(Se,.42,we*.86,ve,De,.21,Fe,.03)),C.add(ae(Se-.14,.1,we*.72,Ie,De,.4,Fe,.02,!1)),C.add(ae(Se-.22,.26,we*.62,Pe,De,.54,Fe,.05,!1));const Be=ae(Se-.06,.05,we*.8,it,De,.72,Fe,.015,!1);Be.rotation.x=.18,C.add(Be)}}else{const ye=Math.min(de*.94,5.4),Se=Math.min(we*.92,2.5),it=new di({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});C.add(xe(ye,.32,Se,Le,be,.16,Fe,!0)),C.add(xe(ye*.84,.22,Se*.32,Ie,be,.28,Fe-Se*.22,!1)),C.add(xe(ye*.8,.26,Se*.26,Pe,be,.46,Fe-Se*.22,!1)),C.add(xe(ye*.84,.22,Se*.32,Ie,be,.28,Fe+Se*.22,!1)),C.add(xe(ye*.8,.26,Se*.26,Pe,be,.46,Fe+Se*.22,!1)),C.add(xe(ye-.12,1.35,Se-.12,it,be,.98,Fe,!1));const ht=xe(ye+.14,.08,Se*.58,it,be,1.88,Fe-Se*.24,!1);ht.rotation.x=-.34;const De=xe(ye+.14,.08,Se*.58,it,be,1.88,Fe+Se*.24,!1);De.rotation.x=.34,C.add(ht,De);for(const Be of[be-ye*.48,be,be+ye*.48])for(const st of[Fe-Se*.48,Fe+Se*.48])C.add(xe(.09,1.65,.09,ce,Be,.85,st,!1));C.add(xe(ye+.1,.09,.09,ce,be,2.08,Fe,!1))}}if(E==="chicken_coop"&&s.outdoor.chickenCoop){const V=s.outdoor.chickenCoop,k=new Rt;if(k.position.set(V.x,0,V.z),k.rotation.y=V.rotY??0,X===0)k.add(xe(1.8,.05,1.6,Ee,0,.025,0,!1));else if(X===1)k.add(xe(1.2,.95,1,ve,0,.48,0,!0));else{k.add(xe(1.75,1.35,1.35,ie,-.5,.68,-.35,!0));const de=xe(2,.14,1.65,Me,-.5,1.48,-.35,!0);de.rotation.x=.2,k.add(de),w.push(de),k.add(tl({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},ve,.8))}C.add(k)}if(E==="well_water"){const V=s.outdoor.well;if(X===0)C.add(Tt(.22,.18,.35,10,ve,V.x,.18,V.z));else if(X===1){const k=Te(null,3040394,.65);C.add(Tt(.38,.36,.88,12,k,V.x-.42,.44,V.z)),C.add(Tt(.38,.36,.88,12,k,V.x+.42,.44,V.z))}else C.add(Tt(.82,.88,.72,14,Te(i.mossyStone,9604741),V.x,.36,V.z)),C.add(Tt(.62,.62,.08,14,Te(null,3040384,.25),V.x,.68,V.z)),C.add(Tt(.1,.13,.95,8,ct,V.x+.18,1.12,V.z)),C.add(xe(.55,.08,.08,ct,V.x+.42,1.38,V.z,!1)),C.add(Tt(.2,.16,.32,10,ve,V.x-.55,.16,V.z+.65));if(s.outdoor.streamCreek){const k=s.outdoor.streamCreek.deckPos,de=X>=2?2.6:1.8,we=X>=2?2.2:1.6;C.add(xe(de,.14,we,ve,k.x-.8,.24,k.z,!0));for(const[be,Fe]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])C.add(Tt(.08,.09,.6,6,Le,k.x+be,.15,k.z+Fe));X>=2&&(C.add(xe(.14,1.65,.14,Le,k.x-1.5,1.05,k.z-.75,!1)),C.add(xe(.14,1.65,.14,Le,k.x-1.5,1.05,k.z+.75,!1)),C.add(xe(.16,.16,1.75,Le,k.x-1.5,1.82,k.z,!1)),C.add(Tt(.22,.18,.34,10,ve,k.x-1.4,.48,k.z)))}}if(E==="root_cellar"&&s.outdoor.rootCellar){const V=s.outdoor.rootCellar,k=new Rt;if(k.position.set(V.x,0,V.z),k.rotation.y=V.rotY??0,X===0)k.add(xe(1.6,.05,1.4,Ee,0,.025,0,!1));else if(X===1){k.add(xe(.12,1.4,.12,ve,-.8,.7,0,!1)),k.add(xe(.12,1.4,.12,ve,.8,.7,0,!1)),k.add(xe(1.8,.1,.1,ve,0,1.32,0,!1));for(const de of[-.45,0,.45])k.add(xe(.18,.36,.1,Te(null,9190440),de,1.05,0,!1))}else{const de=new yt(new ea(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),Te(i.summerTerrain,7308360,.96));de.scale.set(1.25,.82,1.05),de.castShadow=!0,de.receiveShadow=!0,k.add(de),k.add(xe(1.15,1.15,.32,Le,0,.58,1.25,!0)),k.add(xe(.82,.95,.12,ve,0,.5,1.4,!0))}C.add(k)}if(E==="latrine"&&s.outdoor.latrine){const V=s.outdoor.latrine;if(X===0){const k=new Rt;k.position.set(V.x,0,V.z),k.rotation.y=V.rotY??0,k.add(Yt(.42,Ee,0,.08,0,1.3,.35,1,!1)),k.add(Yt(.16,Te(null,7311166,.92),.12,.2,.05,1.2,.4,1,!1)),C.add(k)}else C.add(c_(i,V.x,V.z,V.rotY??0,X))}if(E==="generator"){const V=s.outdoor.generator;if(T=null,C.add(xe(1.45,.12,1.15,Ue,V.x,.06,V.z,!0)),X>=1){const k=l_(i,V.x,V.z);C.add(k),T=k}if(X>=2)for(const k of s.outdoor.powerCables){for(let de=0;de<k.points.length-1;de++){const we=k.points[de],be=k.points[de+1],Fe=Math.hypot(be.x-we.x,be.z-we.z);if(Fe<.05)continue;const ye=Math.atan2(be.z-we.z,be.x-we.x),Se=O?.18:s.groundStyle==="hillside"?.22:.06,it=xe(Fe,.08,.08,Ce,(we.x+be.x)*.5,Se,(we.z+be.z)*.5,!1,!1,!0);it.rotation.y=-ye,C.add(it),de>0&&C.add(Tt(.08,.08,.09,8,ct,we.x,Se+.005,we.z,!1))}k.wallPassThrough&&C.add(Tt(.11,.11,.22,8,ct,k.wallPassThrough.x,.16,k.wallPassThrough.z))}}if(E==="lookout"&&s.outdoor.lookout){const V=s.outdoor.lookout,k=new Rt;if(k.position.set(V.x,0,V.z),k.rotation.y=V.rotY??0,X===0)k.add(xe(1.3,.05,1.3,Ee,0,.025,0,!1));else if(X===1){k.add(xe(1.45,.25,1.45,ve,0,.13,0,!0));for(const[de,we]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])k.add(xe(.1,1.1,.1,Le,de,.65,we,!1));k.add(xe(1.35,.08,.08,ve,0,1.05,.64,!1)),k.add(xe(.08,.08,1.35,ve,.64,1.05,0,!1))}else{for(const[we,be]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])k.add(xe(.13,3.05,.13,Le,we,1.52,be,!0));k.add(xe(1.65,.16,1.65,ve,0,1.55,0,!0)),k.add(xe(1.55,.58,.08,ve,0,1.92,.72,!0)),k.add(xe(1.55,.58,.08,ve,0,1.92,-.72,!0)),k.add(xe(.08,.58,1.55,ve,.72,1.92,0,!0)),k.add(xe(.08,.58,1.55,ve,-.72,1.92,0,!0));const de=xe(1.95,.12,1.95,Me,0,3.12,0,!0);de.rotation.x=.16,k.add(de),w.push(de),k.add(xe(.07,1.65,.07,Le,-.22,.82,.84,!1)),k.add(xe(.07,1.65,.07,Le,.22,.82,.84,!1));for(let we=0;we<5;we++)k.add(xe(.46,.05,.05,ve,0,.26+we*.3,.84,!1))}C.add(k)}if(E==="fence_gate"){const V=s.outdoor.frontFence;if(X>=1){const k=X===1?ve:Le,de=V.gateX-V.gateWidth*.5,we=V.gateX+V.gateWidth*.5,be=(ye,Se)=>{const it=Se-ye;if(it<.4)return;const ht=Math.max(2,Math.round(it/1.8));for(let De=0;De<=ht;De++){const Be=ye+it*De/ht;C.add(xe(.12,X===2?1.15:.92,.12,k,Be,.55,V.z,!1))}for(const De of[.38,.78])C.add(xe(it,.09,.06,k,(ye+Se)*.5,De,V.z,!1))},Fe=(ye,Se,it)=>{const ht=Math.abs(it-Se);if(ht<.4)return;const De=Math.min(Se,it),Be=Math.max(2,Math.round(ht/1.8));for(let st=0;st<=Be;st++){const ot=De+ht*st/Be;C.add(xe(.12,X===2?1.15:.92,.12,k,ye,.55,ot,!1))}for(const st of[.38,.78])C.add(xe(.06,.09,ht,k,ye,st,(Se+it)*.5,!1))};if(be(V.xMin,de),be(we,V.xMax),V.leftReturnZ!==void 0&&Fe(V.xMin,V.leftReturnZ,V.z),V.rightReturnZ!==void 0&&Fe(V.xMax,V.rightReturnZ,V.z),V.backZ!==void 0){const ye=V.xMax-V.xMin,Se=Math.max(2,Math.round(ye/1.8));for(let it=0;it<=Se;it++){const ht=V.xMin+ye*it/Se;C.add(xe(.12,X===2?1.15:.92,.12,k,ht,.55,V.backZ,!1))}for(const it of[.38,.78])C.add(xe(ye,.09,.06,k,(V.xMin+V.xMax)*.5,it,V.backZ,!1))}if(C.add(xe(.22,1.48,.22,Le,de,.74,V.z,!0)),C.add(xe(.22,1.48,.22,Le,we,.74,V.z,!0)),X===2){const ye=V.gateWidth*.46,Se=xe(ye,.95,.08,ve,de+ye*.42,.58,V.z-.35,!0);Se.rotation.y=.55;const it=xe(ye,.95,.08,ve,we-ye*.42,.58,V.z-.35,!0);it.rotation.y=-.55,C.add(Se,it)}}}}const he=new Map;for(const E of s.rooms)if(E.kind==="flex"){const C=new Rt;C.name="flex-"+E.id,l.add(C),he.set(E.id,C)}function Y(){const E=[];for(const C of f.values())E.push(...C);n_(E)}function o(E){const C=s.rooms.find(De=>De.id===E),X=he.get(E),V=Z.get(E);if(!C||!X||!V)return;el(X);const k=C.bounds,de=(k.minX+k.maxX)*.5,we=(k.minZ+k.maxZ)*.5,be=k.maxX-k.minX,Fe=k.maxZ-k.minZ,{role:ye,tier:Se}=V,it=[],ht=[];if(ye==="empty")X.add(ae(.55,.44,.52,Te(i.cardboard,13149298),k.minX+.55,ee+.22,k.minZ+.55,.03)),X.add(ae(.42,.32,.42,Te(i.cardboard,12096096),k.minX+.58,ee+.6,k.minZ+.52,.03));else if(ye==="quarters"){const De=de+Math.min(.42,be*.11),Be=k.minZ+Math.min(1.02,Fe*.36),st=Math.min(1.58,be*.46),ot=Math.min(1.26,Fe*.42),rn=Se===2?i.quiltT2Folk:Se===1?i.quiltT1Patchwork:i.quilt,fn=ae(st,Se===0?.22:.4,ot,Te(i.storybookPine,12158804,.84),De,ee+(Se===0?.11:.2),Be,.04),Et=ae(st-.1,.2,ot-.1,Te(rn,16777215,.92),De,ee+(Se===0?.25:.46),Be,.08),Jt=Yt(.22,Te(i.pillowLinen,16446955,.9),De,ee+(Se===0?.37:.58),Be-ot*.3,st*.28/.22,.45,.72);if(X.add(fn,Et,Jt),Se>=1){X.add(ae(st+.06,.78,.09,Le,De,ee+.56,Be-ot*.5,.03));for(const Wt of[De-st*.5,De+st*.5])X.add(Yt(.065,Le,Wt,ee+.98,Be-ot*.5));const zt=Math.max(k.minX+.42,De-st*.5-.36);X.add(ae(.48,.54,.44,Te(i.storybookFolkDrawerT2,16777215,.85),zt,ee+.27,Be-.22,.03)),X.add(Qo(i,zt,ee+.54,Be-.22,.95)),X.add(ae(Math.min(1.9,be*.56),.016,Math.min(1.25,Fe*.36),Te(i.ragRug,16777215,.95),de,ee+.036,we+.36,.008,!1,!0))}Se>=2&&X.add(ae(.92,1.48,.36,Te(i.bookshelfTex,16777215,.86),k.minX+.62,ee+.74,k.minZ+.3,.03)),X.updateMatrixWorld(!0);const sn=fc({id:"bed",tier:Se,mattressMesh:Et,backMeshes:[fn],frontMeshes:[Jt],headSide:"left"});m.set("bed",sn),it.push({id:"bed",baseId:s.id,buildingId:E,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+C.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+C.label+"...",coldMessage:"Sängen är redo",standPos:{x:De,z:Math.min(k.maxZ-.45,Be+ot*.5+.45)},faceTarget:{x:De,z:Be},iconPos:{x:De,y:ee+1.4,z:Be},hitMeshes:[fn,Et],occupantId:null})}else if(ye==="infirmary"){const De=de-.3,Be=k.minZ+Math.min(.96,Fe*.35),st=ae(1.38,.34,.82,ve,De,ee+.17,Be,.03),ot=ae(1.3,.18,.74,Te(null,15922418,.88),De,ee+.41,Be,.07),rn=Yt(.18,Te(i.pillowLinen,16777215,.9),De-.42,ee+.52,Be,.9,.45,1.35),fn=ae(.28,.025,.08,new qt({color:13118246}),De+.12,ee+.51,Be,.008,!1),Et=ae(.08,.025,.28,new qt({color:13118246}),De+.12,ee+.51,Be,.008,!1);if(X.add(st,ot,rn,fn,Et),Se>=1){const Jt=k.maxX-.65;X.add(ae(.86,1.25,.34,Te(null,15265e3,.75),Jt,ee+.63,k.minZ+.3,.03)),X.add(Tt(.045,.045,.14,8,Te(null,12085284,.35),Jt-.16,ee+1.32,k.minZ+.3,!1)),X.add(Tt(.045,.045,.16,8,Te(null,3897938,.35),Jt+.02,ee+1.33,k.minZ+.3,!1)),X.add(Qo(i,Jt+.22,ee+1.26,k.minZ+.3,.85)),X.add(ae(Math.min(1.6,be*.5),.015,Math.min(1.1,Fe*.34),Te(i.ragRugT1,16777215,.95),de,ee+.036,we+.38,.008,!1,!0))}Se>=2&&X.add(ae(.08,1.38,1.15,Te(i.pillowLinen,16183524,.9),Math.min(k.maxX-.35,De+.95),ee+.69,Be+.15,.02)),it.push({id:"bed",baseId:s.id,buildingId:E,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+C.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:De,z:Math.min(k.maxZ-.45,Be+.78)},faceTarget:{x:De,z:Be},iconPos:{x:De,y:ee+1.4,z:Be},hitMeshes:[ot,st],occupantId:null})}else if(ye==="radio"){const De=de,Be=k.minZ+.56,st=ae(1.32,.08,.6,Te(i.storybookPine,12751454,.84),De,ee+.72,Be,.025);for(const[zt,Wt]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])X.add(Tt(.032,.026,.72,8,Le,De+zt,ee+.36,Be+Wt,!1));const ot=ae(.58,.36,.3,Te(i.radioFront,16777215,.78),De,ee+.94,Be-.08,.04),rn=Tt(.012,.018,.78,6,ct,De+.23,ee+1.42,Be-.12,!1),fn=ae(.24,.075,.02,new qt({color:Se>=1?16763490:6049602}),De,ee+.94,Be+.065,.008,!1,!1);X.add(ae(.32,.24,.22,ct,De-.42,ee+.12,Be,.02)),Se>=1&&(X.add(ae(.58,.36,.04,Te(null,2374492,.25,.45),De-.48,ee+1.38,k.minZ+.16,.01,!1)),X.add(ae(Math.min(1.85,be*.52),.016,Math.min(1.15,Fe*.36),Te(i.braidedRug,16777215,.95),De,ee+.036,Be+.78,.008,!1,!0))),X.add(st,ot,rn,fn);const Et=new yt(new Qs(.12,.16,20),new qt({color:16767083,transparent:!0,opacity:Se>=1?.52:0,side:Tn}));Et.position.set(De+.23,ee+1.8,Be-.12),X.add(Et),N.push(Et);const Jt=ae(.42,.07,.42,ve,De,ee+.44,Be+.62,.025);for(const[zt,Wt]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])X.add(Tt(.022,.018,.44,6,Le,De+zt,ee+.22,Be+.62+Wt,!1));X.add(Jt);const sn=[];if(Se>=2){const zt=ae(.44,.14,.06,Le,De,ee+.88,Be+.8,.02);X.add(zt),sn.push(zt);for(const Wt of[-.14,-.05,.05,.14]){const oi=Tt(.015,.017,.42,6,Le,De+Wt,ee+.66,Be+.8,!1);X.add(oi),sn.push(oi)}}X.updateMatrixWorld(!0),x.set("radio_seat",jr({id:"radio_seat",tier:Se,seatMesh:Jt,backMeshes:sn,tableTopMeshes:[st],tableMesh:st,seatFacing:"north"})),it.push({id:"radio",baseId:s.id,buildingId:E,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+C.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:De,z:Math.min(k.maxZ-.42,Be+.88)},faceTarget:{x:De,z:Be},iconPos:{x:De,y:ee+1.6,z:Be},hitMeshes:[st,ot],occupantId:null})}else if(ye==="storage_freezer"){const De=ae(1.32,1.56,.44,Te(i.bookshelfTex,16777215,.86),k.minX+.86,ee+.78,k.minZ+.4,.03),Be=ae(1.18,.82,.68,Te(null,15922936,.32,.12),k.maxX-.84,ee+.41,k.minZ+.56,.06),st=ae(.36,.04,.06,Te(null,12107972,.3,.7),k.maxX-.84,ee+.78,k.minZ+.91,.01,!1),ot=ae(.12,.05,.03,new qt({color:z.generator>=1?3729663:5592405}),k.maxX-.48,ee+.72,k.minZ+.91,.008,!1);X.add(De,Be,st,ot),Se>=1&&(X.add(Yt(.28,Te(null,13215861,.94),de-.25,ee+.26,we+.38,1,1.15,.9)),X.add(Tt(.26,.22,.34,12,Te(i.woodFurniture,11830354,.9),de+.32,ee+.17,we+.42)))}else if(ye==="workshop"){const De=Su(i,de-.1,ee,k.minZ+.1,0,Se);X.add(De.group);const Be=De.bench;X.add(Qo(i,Math.min(k.maxX-.3,de+.72),ee+.9,k.minZ+.5,.9)),Se>=1&&(X.add(ae(Math.min(1.65,be*.52),.015,Math.min(1,Fe*.32),Te(i.workshopMatT1,16777215,.95),de,ee+.036,k.minZ+1.25,.008,!1,!0)),X.add(Tt(.28,.26,.62,12,Te(i.woodFurniture,9396794,.88),k.minX+.48,ee+.31,k.minZ+.62))),it.push({id:"workbench",baseId:s.id,buildingId:E,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+C.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+C.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:de,z:Math.min(k.maxZ-.42,k.minZ+1.25)},faceTarget:{x:de,z:k.minZ+.52},iconPos:{x:de,y:ee+1.5,z:k.minZ+.52},hitMeshes:[Be],occupantId:null})}h.set(E,it),f.set(E,ht),Y()}for(const E of Gn)me(E.key);for(const E of he.keys())o(E);const v=Ze.bounds;if(u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:v.minX+1.05,z:v.minZ+1.35},faceTarget:{x:v.minX+1.05,z:v.minZ+.55},iconPos:{x:v.minX+1.05,y:ee+1.6,z:v.minZ+.55},hitMeshes:[St.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:v.minX+2.55,z:v.minZ+1.35},faceTarget:{x:v.minX+2.55,z:v.minZ+.55},iconPos:{x:v.minX+2.55,y:ee+1.6,z:v.minZ+.55},hitMeshes:[St.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(v.minX+v.maxX)*.5-.8,z:(v.minZ+v.maxZ)*.5+.55},faceTarget:{x:(v.minX+v.maxX)*.5+.25,z:(v.minZ+v.maxZ)*.5+.55},iconPos:{x:(v.minX+v.maxX)*.5+.25,y:ee+1.5,z:(v.minZ+v.maxZ)*.5+.55},hitMeshes:[St.get("kitchen")],occupantId:null}),Q){const E=Q.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:E.maxX-1.35,z:(E.minZ+E.maxZ)*.5+.2},faceTarget:{x:E.maxX-.55,z:(E.minZ+E.maxZ)*.5+.2},iconPos:{x:E.maxX-.65,y:ee+1.6,z:(E.minZ+E.maxZ)*.5+.2},hitMeshes:[St.get("barn_workshop")],occupantId:null})}const M=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:a.stationLabels.wellLabel,actionLabel:()=>a.stationLabels.wellAction,activeToast:()=>a.stationLabels.wellToast,coldMessage:a.stationLabels.wellCold,standPos:{x:M.x,z:M.z+1.35},faceTarget:{x:M.x,z:M.z},iconPos:{x:M.x,y:1.6,z:M.z},hitMeshes:[St.get("well_water")],occupantId:null});const I=new Pa(16761976,1.9,11);I.position.set((v.minX+v.maxX)*.5,ee+2.2,(v.minZ+v.maxZ)*.5),l.add(I),d.push({light:I,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const F=new Pa(16764808,1.6,12);F.position.set((b.bounds.minX+b.bounds.maxX)*.5,ee+2.2,(b.bounds.minZ+b.bounds.maxZ)*.5),l.add(F),d.push({light:F,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const j=s.rooms.find(E=>E.kind==="flex");if(j){const E=new Pa(16763522,1.5,11);E.position.set((j.bounds.minX+j.bounds.maxX)*.5,ee+2.1,(j.bounds.minZ+j.bounds.maxZ)*.5),l.add(E),d.push({light:E,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const W=new Pa(16753746,1.2,10);W.position.set(M.x,1.8,M.z),l.add(W),d.push({light:W,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const J=new Rt;J.visible=!1,l.add(J);const le=new Rt;J.add(le);function fe(){const E=[...u];for(const C of h.values())E.push(...C);return E}const tt=Q??s.rooms.find(E=>E.defaultRole==="workshop")??b,G=s.rooms.find(E=>E.defaultRole==="quarters")??b,Re=tt.bounds,ne=G.bounds,pe={kitchen:new B((v.minX+v.maxX)*.5,ee+.5,(v.minZ+v.maxZ)*.5),workshop:new B((Re.minX+Re.maxX)*.5,ee+.5,(Re.minZ+Re.maxZ)*.5),bedroom:new B((ne.minX+ne.maxX)*.5,ee+.5,(ne.minZ+ne.maxZ)*.5),yard:new B(M.x,.5,M.z)};return{baseId:a.id,root:l,dispose(){el(l)},walkableMeshes:c,get anchors(){return fe()},warmLights:d,tacticalGroup:J,sightConePivot:le,setZoneTier(E,C){for(const X of Gn)if(X.zone===E){const V=C>X.maxTier?X.maxTier:C;z[X.key]!==V&&(z[X.key]=V,me(X.key))}if(E==="bedroom")for(const[X,V]of Z.entries())V.tier!==C&&(Z.set(X,{...V,tier:C}),o(X))},setBuildingTier(E,C){const X=Gn.find(de=>de.key===E),V=X?X.maxTier:2,k=Math.max(0,Math.min(V,C));if(z[E]=k,me(E),E==="generator"){me("kitchen"),me("barn_workshop");for(const[de,we]of Z.entries())we.role==="storage_freezer"&&o(de)}},setAllBuildingTiers(E){for(const C of Gn)z[C.key]=E>C.maxTier?C.maxTier:E,me(C.key);for(const[C,X]of Z.entries())Z.set(C,{...X,tier:E}),o(C)},setFlexRoom(E,C,X){Z.has(E)&&(Z.set(E,{role:C,tier:X}),o(E))},setSnow(E){K.map=O?i.stoneFoundation:E?i.winterTerrain:i.summerTerrain,K.color.setHex(O?E?14473940:10196363:s.groundStyle==="suburban_lawn"&&!E?14213828:16777215),K.needsUpdate=!0;for(const C of w){const X=C.material;X.map=E?i.snowRoof:i.roofShingle,X.color.setHex(E?15660024:s.roofColor),X.needsUpdate=!0}for(const C of P){const X=C.mesh.material;C.kind==="spruce"?(X.map=E?i.snowSpruce:i.spruceFoliage,X.color.setHex(E?13293266:4943433)):(X.map=E?i.snowFoliage:i.birchFoliage,X.color.setHex(E?14410988:8299094)),X.needsUpdate=!0}},setNight(E){},setActiveStations(E){R.clear();for(const C of E)R.add(C)},setMealServed(E){L&&(L.visible=E)},setCraftedChairs(E){y=Math.max(0,Math.min(2,E)),S.forEach((C,X)=>{C.visible=X<y})},getCraftedChairs(){return y},setCraftStored(E){},setCraftCategoryProps(E,C){},setWorkbenchCrafting(E){},setStationOccupied(E,C){p[E]=C},getStationStates(){return{...p}},setSeatedBodiesHidden(E){},getSeatedPositions(){return{}},updateStationStates(E,C,X){},updateProps(E,C){if(U){const X=U.material;X.emissiveIntensity=.25+Math.sin(E*2.2)*.08}T&&(T.position.y=.12+Math.sin(E*32)*.008);for(const X of N){X.quaternion.copy(C.quaternion);const V=1+Math.sin(E*3.2)*.22;X.scale.setScalar(V)}},getSeatSurface(E){return x.get(E)??null},getWorktopSurface(E){return _.get(E)??null},getBedSurface(E="bed"){return m.get(E)??null},applyBedRest(E,C,X="bed"){const V=m.get(X);return!V||!E.setSeatSandwichMode?!1:(Q1(V,E,C),!0)},getSurfacesSummary(){return g.getDebugSummary()},zoneCenters:pe}}function Xh(i,e,t="farm_1_courtyard",n,r){return h_(i,e,t,n,r)}const Gh=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function gn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const Jr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},f_=["wood","electronics","textile","items"];function Vh(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function za(i,e,t){var d;const n=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",a=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(n!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[n])){const u=r.animOverrides[n];if(e.has(u))return u}if(n!==void 0){const u=`${s}_${a}_${i}_t${n}`;if(e.has(u))return u}const l=`${a}_${i}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${s}_${a}_craft_${c}_t${n}`;if(e.has(f))return f}const u=`${a}_craft_${c}`;if(e.has(u))return u;const h=`craft_${c}`;if(e.has(h))return h}return i==="chop"&&e.has("chop")?"chop":i==="tinker"&&e.has("craft_wood")?"craft_wood":i==="cook"&&e.has("cook")?"cook":i==="tinker"&&e.has("craft")?"craft":i==="radio"&&e.has("radio")?"radio":i==="eat"&&e.has("eat")?"eat":i==="rest"&&e.has("sleep")?"sleep":"idle"}function wu(i){return i.faceTarget.x<i.standPos.x-.05}function p_(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=n,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",i==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(i==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(i==="pot"||i==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(i==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(i==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else i==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):i==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new Mr(e);return r.colorSpace=Kt,r.needsUpdate=!0,r}class m_{constructor(){Ye(this,"fxGroup",new Rt);Ye(this,"anchors",new Map);Ye(this,"iconSprites",new Map);Ye(this,"iconTextures",new Map);Ye(this,"particles",[]);Ye(this,"radioRings",[]);Ye(this,"sawdustGeo",new Li(.055,.025,.035));Ye(this,"dropletGeo",new ea(.042,6,5));Ye(this,"ringGeo",new Qs(.1,.145,22));Ye(this,"radioNoteTex",null);Ye(this,"radioNoteFlip",0);Ye(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Ye(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=n,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new Mr(e);return r.colorSpace=Kt,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=p_(e.icon),this.iconTextures.set(e.icon,t));const n=new Qa({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new Xs(n);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const n=this.anchors.get(e);return n?t[n.zone]>=n.minTier:!1}reserve(e,t){const n=this.anchors.get(e);return!n||n.occupantId&&n.occupantId!==t?!1:(this.releaseByOccupant(t),n.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,n){const r=[];for(const s of n){const a=this.anchors.get(s);a&&(t[a.zone]<a.minTier||a.occupantId&&a.occupantId!==e||r.push(a))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,n){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&n[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,e*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new qt({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new yt(this.sawdustGeo,u);h.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new B((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new qt({color:u[d][c%2],transparent:!0,opacity:.92}),f=new yt(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new B((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new B((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new qt({color:16766586,transparent:!0,opacity:.88,side:Tn,depthWrite:!1,depthTest:!1}),d=new yt(this.ringGeo,c);if(d.position.set(a.faceTarget.x-.14,1.66,a.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new B(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new Qa({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new Xs(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(a.faceTarget.x-.14+f*.5,1.72,a.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new B(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new qt({color:10147051,transparent:!0,opacity:.88}),u=new yt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new B((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const _r=2,io={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},Eu="solstorm_hd2d_state_v9_blueprint";function cn(i){return Math.max(0,Math.min(100,Math.round(i)))}function g_(i){return typeof i=="string"&&$i.some(e=>e.id===i)}function Ya(i,e=2){const t=er(i),n={};for(const r of t.rooms)r.kind==="flex"&&(n[r.id]={role:r.defaultRole,tier:e});return n}function Fa(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:Hn(2),farm_2_hillside:Hn(2),farm_3_stream:Hn(2),house_1_villa:Hn(2),house_2_bungalow:Hn(2),house_3_veranda:Hn(2),urban_1_hall:Hn(2),urban_2_lshape:Hn(2),urban_3_corridor:Hn(2)},flexRooms:{farm_1_courtyard:Ya("farm_1_courtyard",2),farm_2_hillside:Ya("farm_2_hillside",2),farm_3_stream:Ya("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Wh{constructor(){Ye(this,"state");Ye(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const n=window.localStorage.getItem(Eu);if(!n)return Fa();const r=JSON.parse(n),s=Fa();return{currentBaseId:g_(r.currentBaseId)&&Gs(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(_r,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return Fa()}}save(){try{window.localStorage.setItem(Eu,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Fa(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Gs(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=Hn(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,n=this.state.currentBaseId){const r=Gn.find(c=>c.key===e),s=r?r.maxTier:2,a=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(n);return l[e]=a,this.save(),a}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=Hn(e);const n=this.getFlexRooms(t);for(const r of Object.keys(n))n[r]={...n[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=Ya(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const n=this.getFlexRooms(t);if(!n[e]){const s=er(t).rooms.find(a=>a.id===e);n[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return n[e]}setFlexRoom(e,t,n=this.state.currentBaseId){const r=this.getFlexRoom(e,n),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(n)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const n=this.getBuildingTiers(this.state.currentBaseId);for(const r of Gn)r.zone===e&&(n[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const n=io[e][t],r=this.state.resources;return r.virke>=n.virke&&r.ved>=n.ved&&r.vatten>=(n.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const n=io[e][t];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(e,t,n){const r=this.state.characters[e].skills[t];r.xp+=n;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+n;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=cn(s.varme+8),s.humor=cn(s.humor+6),s.energi=cn(s.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:a}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const n=this.state.characters[e].needs,r=n.hunger,s=n.humor;return n.hunger=cn(n.hunger+34),n.humor=cn(n.humor+18),n.energi=cn(n.energi+10),n.varme=cn(n.varme+8),this.save(),{hungerGain:n.hunger-r,humorGain:n.humor-s}}completeWellDraw(e,t){const n=t===2?4:t===1?3:2;this.state.resources.vatten+=n,this.state.characters[e].needs.energi=cn(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:r}}completeWorkbenchCraft(e,t){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(n?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=cn(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let a=null;const l=this.state.characters.player.equipment;return t>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:a}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=cn(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const n=this.state.characters[e].needs;n.energi=cn(n.energi+(t===2?32:t===1?24:18)),n.varme=cn(n.varme+(t===2?14:8)),n.humor=cn(n.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,n=this.state.zoneTiers,r=Math.max(1,3-n.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=n.yard===2?4:n.yard===1?2:0,a=n.yard===2?2:1;t.ravaror+=s,t.ved+=a;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=cn(d.hunger-14),d.energi=cn(d.energi+10);const u=(n.kitchen+n.bedroom)*3-(e?12:4);d.varme=cn(d.varme+u),d.humor=cn(d.humor+(n.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(_r,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(_r,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=cn(this.state.characters[e].needs.energi-4);const n=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:_r,xp:26,leveledUp:n}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],n=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(n/t.length*100)}}}new Wh;const x_=new xh,Tu=new Map;function __(i){let e=Tu.get(i);return e||(e=x_.load(i),e.colorSpace=Kt,e.minFilter=_n,e.magFilter=_n,e.generateMipmaps=!1,Tu.set(i,e)),e}const v_=new Uc(.5,18),b_=new qt({color:1906191,transparent:!0,opacity:.26,depthWrite:!1});class y_{constructor(){Ye(this,"group",new Rt);Ye(this,"animals",[]);Ye(this,"signature","");this.group.name="AnimalSprites"}sync(e,t){const n=e.id+"|"+JSON.stringify(t);if(n===this.signature)return;this.signature=n;for(const l of this.animals)this.group.remove(l.sprite,l.shadow),l.sprite.material.dispose();this.animals=[];const r=t.cow_pasture??0;if(e.outdoor.cowPasture&&r>=1){const l=e.outdoor.cowPasture.bounds,c={minX:l.minX+1.3,maxX:l.maxX-1.3,minZ:l.minZ+1.4,maxZ:l.maxZ-1.2},d=r>=2?3:1;for(let u=0;u<d;u++)this.spawn("cow",c,u,d)}const s=t.horse_paddock??0;if(e.outdoor.horsePaddock&&s>=1){const l=e.outdoor.horsePaddock.bounds,c={minX:l.minX+1.4,maxX:l.maxX-1.4,minZ:l.minZ+1.5,maxZ:l.maxZ-1.2};this.spawn("horse",c,0,1)}const a=t.chicken_coop??0;if(e.outdoor.chickenCoop&&a>=1){const l=e.outdoor.chickenCoop,c=a>=2?{minX:l.x-1.25,maxX:l.x+1.5,minZ:l.z-.95,maxZ:l.z+1.15}:{minX:l.x-1.7,maxX:l.x+1.7,minZ:l.z-1.3,maxZ:l.z+1.5},d=a>=2?4:2;for(let u=0;u<d;u++)this.spawn("hen",c,u,d)}}spawn(e,t,n,r){const a=__(e==="cow"?"./sprites/animal-cow.webp":e==="horse"?"./sprites/animal-horse.webp":"./sprites/animal-hens.webp").clone();a.needsUpdate=!0;let l=2,c=1,d=0,u=0;e==="hen"&&(c=3,u=n%3),a.repeat.set(1/l,1/c),a.offset.set(d/l,1-(u+1)/c);const h=new Qa({map:a,transparent:!0,alphaTest:.08,depthWrite:!1}),f=new Xs(h),g=e==="cow"?1.55:e==="horse"?1.95:.62,x=e==="hen"?1:320/240;f.scale.set(g*x,g,1),f.center.set(.5,.02),f.renderOrder=2;const _=new yt(v_,b_);_.rotation.x=-Math.PI/2;const m=e==="cow"?1.7:e==="horse"?1.8:.5;_.scale.set(m,m*.55,1),_.position.y=.015,_.renderOrder=1;const p=(n+.5)/r,R=t.minX+(t.maxX-t.minX)*p,P=t.minZ+(t.maxZ-t.minZ)*(.35+.3*(n*7%3)/2),w={kind:e,sprite:f,shadow:_,pen:t,x:R,z:P,tx:R,tz:P,speed:e==="hen"?.42:e==="horse"?.55:.38,wait:.6+Math.random()*2.2,grazing:Math.random()<.4,face:Math.random()<.5?1:-1,phase:Math.random()*6,baseScale:g,aspect:x};f.position.set(R,0,P),_.position.set(R,.015,P),this.group.add(_,f),this.animals.push(w)}update(e,t){for(const n of this.animals){let r=0;if(n.wait>0)if(n.wait-=e,n.wait<=0){n.grazing=!1;const c=n.pen.maxX-n.pen.minX,d=n.pen.maxZ-n.pen.minZ;n.tx=Math.max(n.pen.minX,Math.min(n.pen.maxX,n.x+(Math.random()-.5)*Math.min(c,4))),n.tz=Math.max(n.pen.minZ,Math.min(n.pen.maxZ,n.z+(Math.random()-.5)*Math.min(d,3)))}else n.grazing&&(r=1);else{const c=n.tx-n.x,d=n.tz-n.z,u=Math.hypot(c,d);if(u<.06)n.wait=1.4+Math.random()*2.6,n.grazing=Math.random()<.7;else{const h=Math.min(u,n.speed*e);n.x+=c/u*h,n.z+=d/u*h,Math.abs(c)>.05&&(n.face=c>0?1:-1),r=n.kind==="horse"?Math.sin(t*6+n.phase)>0?1:0:Math.sin(t*5+n.phase)>.2?1:0,n.kind!=="horse"&&(r=0)}}n.x=Math.max(n.pen.minX,Math.min(n.pen.maxX,n.x)),n.z=Math.max(n.pen.minZ,Math.min(n.pen.maxZ,n.z));const s=n.sprite.material.map;if(n.kind==="hen"){const c=Math.round((1-s.repeat.y-s.offset.y)/s.repeat.y);s.offset.set(r/2,1-(c+1)/3)}else s.offset.set(r/2,0);const l=n.wait<=0?Math.abs(Math.sin(t*7+n.phase))*.035:n.grazing?Math.sin(t*3+n.phase)*.012:0;n.sprite.position.set(n.x,l,n.z),n.sprite.scale.set(n.baseScale*n.aspect*n.face,n.baseScale,1),n.shadow.position.set(n.x,.015,n.z+.05)}}get count(){return this.animals.length}}const S_={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},M_={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Na(i,e,t,n){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+i+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+t+'%"></div></div></div>'}function w_(i){const e=["matlagning","snickeri","overlevnad"].map(n=>{const r=i.skills[n],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),a=S_[n];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Na("Hunger","🍲",i.needs.hunger,"fill-hunger")+Na("Energi","⚡",i.needs.energi,"fill-energy")+Na("Värme","🔥",i.needs.varme,"fill-warmth")+Na("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class E_{constructor(e,t){Ye(this,"activeTab","player");Ye(this,"isOpen",!1);Ye(this,"resBarEl");Ye(this,"dayBadgeEl");Ye(this,"modalEl");Ye(this,"bodyEl");Ye(this,"tabBtns");var n,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const n=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=w_(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),a=r.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(h=>{const f=e.zoneTiers[h],g=f===0?"Bas":"T"+f,x=io[h][1],_=io[h][2],m=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?x:_,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+M_[h]+'</strong> <span class="tier-tag">'+g+'</span><div class="cost-sub">'+m+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class T_{constructor(e,t){Ye(this,"root");Ye(this,"selected","wood");Ye(this,"visible",!1);Ye(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",n.appendChild(r);for(const a of f_){const l=Jr[a],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(a===this.selected?" active":""),c.dataset.craft=a,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(a)}),n.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",a=>{a.stopPropagation(),t&&t()}),n.appendChild(s),this.chairBtn=s;for(const a of["pointerdown","pointerup","click"])n.addEventListener(a,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(e,t,n=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",n&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const n=t.dataset.craft===e;t.classList.toggle("active",n),t.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const Ji="../assets/animations/",Pi=document.getElementById("scene"),Di=new N1({canvas:Pi,antialias:!0,powerPreference:"high-performance"});Di.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Di.setSize(window.innerWidth,window.innerHeight);Di.outputColorSpace=Kt;Di.toneMapping=Wu;Di.toneMappingExposure=1.06;Di.shadowMap.enabled=!0;Di.shadowMap.type=Gu;const jt=new Np,Zh=new Ke("#d8cdb8"),A_=new Ke("#cfdbe3"),R_=new Ke("#121b2a");jt.background=Zh.clone();jt.fog=new Dc("#d8cdb8",.0018);const En=new Dn(34,window.innerWidth/window.innerHeight,.5,400),Yh=new Kp(16774366,7037e3,.92);jt.add(Yh);const zn=new Qp(16770749,1.55);zn.position.set(14,21,12);zn.castShadow=!0;zn.shadow.mapSize.set(1024,1024);zn.shadow.camera.left=-18;zn.shadow.camera.right=18;zn.shadow.camera.top=16;zn.shadow.camera.bottom=-16;zn.shadow.camera.near=2;zn.shadow.camera.far=52;zn.shadow.bias=-8e-4;jt.add(zn);const lt=new Wh,vr=lt.get();let et=Gs(vr.currentBaseId);et.mirrorX;const Rr=new xh,ta=B1();let qe=Xh(ta,Rr,et.id,lt.getBuildingTiers(et.id),lt.getFlexRooms(et.id));jt.add(qe.root);const _c=new y_;jt.add(_c.group);const vt=new m_;for(const i of qe.anchors)vt.register(i);jt.add(vt.fxGroup);const Au=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Ru=new Set(["idle","walk","eat","craft"]),He=new Hc(Rr,{idle:{url:Ji+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Ji+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...O1,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,ta.contactShadow,.54);He.group.position.set(et.spawns.player.x,.28,et.spawns.player.z);jt.add(He.group);const Qe=new Hc(Rr,{idle:{url:Ji+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Ji+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,ta.contactShadow,.54);Qe.group.position.set(et.spawns.erik.x,0,et.spawns.erik.z);jt.add(Qe.group);const li=new Hc(Rr,{idle:{url:Ji+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Ji+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,ta.contactShadow,.28);li.group.position.set(et.spawns.cat.x,.28,et.spawns.cat.z);jt.add(li.group);const Wi=new Eh(Rr,{...H1,portraitUrl:Ji+"life/player-idle-strip.webp"}),Zi=new Eh(Rr,{...X1,portraitUrl:Ji+"life/erik-idle-strip.webp"});jt.add(Wi.group);jt.add(Zi.group);function C_(){var r,s,a,l;const i=Jn;if(Wi.group.visible=i,Zi.group.visible=i,(r=He.setBodyVisible)==null||r.call(He,!i),(s=Qe.setBodyVisible)==null||s.call(Qe,!i),qe.setSeatedBodiesHidden(i),!i)return;const e=qe.getSeatedPositions(),t=e.player??{x:He.group.position.x,z:He.group.position.z},n=e.erik??{x:Qe.group.position.x,z:Qe.group.position.z};Wi.placeAt(t.x,t.z,.28),Zi.placeAt(n.x,n.z,.28),Wi.setFacingLeft(((a=He.getFlipX)==null?void 0:a.call(He))??!1),Zi.setFacingLeft(((l=Qe.getFlipX)==null?void 0:l.call(Qe))??!1),Wi.update(En),Zi.update(En)}const Ai=new yt(new Qs(.18,.34,24),new qt({color:16770227,transparent:!0,opacity:0,side:Tn,depthWrite:!1}));Ai.rotation.x=-Math.PI/2;Ai.visible=!1;jt.add(Ai);let Ps=99;function P_(i,e,t){Ai.position.set(i,e+.04,t),Ai.scale.setScalar(.5),Ai.visible=!0,Ps=0}const qa=[],L_=new Js(.12,0);function qh(i){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const n=new yt(L_,new qt({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;n.position.copy(i).add(new B((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),jt.add(n),qa.push({mesh:n,vel:new B(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const co=260,$a=new Float32Array(co*3),$h=new Float32Array(co);for(let i=0;i<co;i++)$a[i*3]=(Math.random()-.5)*32,$a[i*3+1]=Math.random()*14,$a[i*3+2]=(Math.random()-.5)*28,$h[i]=1.1+Math.random()*1.3;const $c=new un;$c.setAttribute("position",new Wn($a,3));const Kc=new Gp($c,new mh({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Kc.visible=!1;jt.add(Kc);let pr=!1,Ln=!1,Jn=!1,Is=!1,xn=0,nl=0;const Mt={kitchen:vr.zoneTiers.kitchen,workshop:vr.zoneTiers.workshop,bedroom:vr.zoneTiers.bedroom,yard:vr.zoneTiers.yard},vc=["Base","T1","T2"],D_={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},il=document.getElementById("toast"),Kh=document.getElementById("hint"),Ls=document.getElementById("btn-action");let Cu=0;function bt(i){il.textContent=i,il.classList.add("show"),Kh.classList.add("faded"),window.clearTimeout(Cu),Cu=window.setTimeout(()=>il.classList.remove("show"),2e3)}function jh(){document.querySelectorAll(".upg-btn").forEach(i=>{const e=i.dataset.zone,t=Mt[e];qe.setZoneTier(e,t),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=vc[t])})}const uo=new E_(lt,{onAdvanceDay:()=>{const{summary:i}=lt.advanceDay(Ln);bt(i)},onResetState:()=>{lt.reset();const i=lt.get();for(const e of["kitchen","workshop","bedroom","yard"])Mt[e]=i.zoneTiers[e];yi=!1,ei=!1,qe.setMealServed(!1),ps(),jh(),bt("Testdata nollställd (Dag 1)")}}),ns=new T_(i=>{td(i)},()=>{Qh()});function ps(i){const e=lt.getCraftedChairs();qe.setCraftedChairs(e);const t=i!==void 0?i:Vt==="craft_chair";ns.setChairProgress(e,_r,t)}jh();qe.setMealServed(vr.tableMealServed);ps(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.zone,t=(Mt[e]+1)%3;if(!lt.payUpgradeIfEnabled(e,t)){bt("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Mt[e]=t,lt.setZoneTier(e,t),qe.setZoneTier(e,t),_e&&_e.zone===e&&t<_e.minTier&&(vt.releaseByOccupant("player"),_e=null,He.setAnim("idle")),Lt&&Lt.zone===e&&t<Lt.minTier&&(Lt=null),at&&at.zone===e&&t<at.minTier&&(vt.releaseByOccupant("erik"),at=null,Qe.setAnim("idle")),Dt&&Dt.zone===e&&t<Dt.minTier&&(Dt=null),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=vc[t]),qh(qe.zoneCenters[e]),bt(`${D_[e]} → ${vc[t]}`)})});const rl=document.getElementById("btn-night"),sl=document.getElementById("btn-snow"),al=document.getElementById("btn-cam");rl.addEventListener("click",()=>{pr=!pr,rl.setAttribute("aria-pressed",String(pr)),rl.innerHTML=pr?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',bt(pr?"Night · Warm lanterns lit":"Swedish afternoon sun")});sl.addEventListener("click",()=>{Ln=!Ln,sl.setAttribute("aria-pressed",String(Ln)),sl.innerHTML=Ln?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',qe.setSnow(Ln),Kc.visible=Ln,bt(Ln?"Winter snow settled":"Summer meadow restored")});al.addEventListener("click",()=>{Jn=!Jn,al.setAttribute("aria-pressed",String(Jn)),al.innerHTML=Jn?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',qe.tacticalGroup.visible=Jn,bt(Jn?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Xn=[],Lt=null,_e=null;const Pu=3.6;let dn="none",mr=0,yi=vr.tableMealServed,ei=!1,br=0;const I_=2.8,bc=4.5;let wi=0;const Lu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],ms=document.createElement("div");ms.id="radio-progress";ms.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";ms.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(ms);const k_=ms.querySelector("#radio-progress-fill");function is(){const i=(_e==null?void 0:_e.id)==="radio"&&Xn.length===0&&wi>0;if(ms.style.display=i?"flex":"none",i){const e=Math.max(0,Math.min(100,(bc-wi)/bc*100));k_.style.width=e.toFixed(1)+"%"}}function U_(){wi=0,is();const i=lt.completeRadioScan("player"),e=Lu[(i.signals-1)%Lu.length],t=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";bt(`📻 ${e} (+10 Humör · +25 XP)${t}`),vt.releaseByOccupant("player"),_e=null,qe.setStationOccupied("radio",null),He.group.visible=!0,He.setAnim("idle")}let Vt="none",yr=0,Kn="wood",ol="wood",Rs=0,Ws=[...et.spawns.erikSpots];const z_=["workbench","well"],F_=.72,N_=2.5;let Pn=[],Dt=null,at=null,bi=1.6,wr=0;function jc(i){((at==null?void 0:at.id)===i||(Dt==null?void 0:Dt.id)===i)&&(vt.releaseByOccupant("erik"),at=null,Dt=null,wr=(wr+1)%Ws.length,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},Ws[wr]),bi=2.6)}function Jc(i){return i==="table_seat_front_left"?lt.getCraftedChairs()>=1:i==="table_seat_front_right"?lt.getCraftedChairs()>=2:!0}function Qc(i,e){let t=null,n=1/0;for(const r of Gh){if(!Jc(r))continue;const s=vt.get(r);if(!s)continue;const a=e!=="player"&&((_e==null?void 0:_e.id)===r||(Lt==null?void 0:Lt.id)===r),l=e!=="erik"&&((at==null?void 0:at.id)===r||(Dt==null?void 0:Dt.id)===r);if(a||l)continue;const c=Math.hypot(i.x-s.standPos.x,i.z-s.standPos.z);c<n&&(n=c,t=s)}return t}function B_(){return gn(at==null?void 0:at.id)||gn(Dt==null?void 0:Dt.id)}function O_(){const i=Qc({x:Qe.group.position.x,z:Qe.group.position.z},"erik");i&&(vt.releaseByOccupant("erik"),at=null,Dt=i,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},i.standPos))}function Jh(){if(lt.get().tableMealServed||yi)return bt("Mat står redan på bordet — ät upp den först!"),!1;const i=vt.get("counter");return i?(dn="chop",mr=0,Un(i.standPos,i,!0),bt("Går till bänken för att laga mat..."),!0):!1}function ed(i){Kn=i,ns.setSelected(i)}function td(i){i&&Vh(i)&&ed(i);const e=vt.get("workbench");return e?Mt[e.zone]<e.minTier?(Un(e.standPos,null),bt(e.coldMessage),!1):(Vt="craft",yr=0,Un(e.standPos,e,!1,!0),ps(),bt(Jr[Kn].startToast),!0):!1}function Qh(){if(lt.getCraftedChairs()>=_r)return bt("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=vt.get("workbench");return i?Mt[i.zone]<i.minTier?(Un(i.standPos,null),bt("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(ed("wood"),Vt="craft_chair",yr=0,Un(i.standPos,i,!1,!0),ps(),bt("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function nd(){return yi||lt.get().tableMealServed}function H_(i){if(!nd())return!1;if(ei&&(!i||(_e==null?void 0:_e.id)===i||(Lt==null?void 0:Lt.id)===i))return!0;let e=null;if(i&&gn(i)&&Jc(i)&&(e=vt.get(i)??null),e||(e=Qc({x:He.group.position.x,z:He.group.position.z},"player")),!e){if(e=vt.get("table_seat_left")??null,!e)return!1;jc(e.id)}return Un(e.standPos,e),ei=!0,br=0,bt("Sätter sig och äter varm gryta"),!0}function X_(){if(ei=!1,br=0,wi=0,is(),nd()){const i=B_();lt.eatTableMeal("player",!i),i||(yi=!1,qe.setMealServed(!1)),bt("Mätt & varm (+Hunger, +Energi)")}vt.releaseByOccupant("player"),_e=null,He.setAnim("idle")}function Un(i,e=null,t=!1,n=!1){ei=!1,br=0,t||(dn="none",mr=0),n||(Vt="none",yr=0),vt.releaseByOccupant("player"),_e=null,Lt=e,e&&jc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";Xn=Vi({x:He.group.position.x,z:He.group.position.z},i,r);const s=lo(i)==="yard"?0:.28;P_(i.x,s,i.z),Kh.classList.add("faded")}function id(i){if(i==="counter"||i==="stove")return Jh();if(i==="workbench")return td();if(gn(i)&&!Jc(i))return bt("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||gn(i))&&nd())return H_(gn(i)?i:void 0);const e=vt.get(i);return e?Mt[e.zone]<e.minTier?(Un(e.standPos,null),bt(e.coldMessage),!1):(Un(e.standPos,e),bt(`Walking to ${e.label}`),!0):!1}let jn=null;Ls.addEventListener("click",()=>{jn&&id(jn.id)});const Du=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let ll=[],cl=1.6,dl=0;function Iu(){const i=(_e==null?void 0:_e.id)??(Lt==null?void 0:Lt.id);return i==="counter"||i==="stove"}function ul(i,e,t,n,r=!1){if(e.length===0)return!1;const s=e[0],a=s.x-i.group.position.x,l=s.z-i.group.position.z,c=Math.hypot(a,l);Math.abs(a)>.04&&i.setFlipX(a<0),c<=t*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,e.shift()):(i.group.position.x+=a/c*t*n,i.group.position.z+=l/c*t*n);const d=Vs({x:i.group.position.x,z:i.group.position.z},r);i.group.position.x=d.x,i.group.position.z=d.z;const u=lo(d)==="yard"?0:.28;return i.group.position.y+=(u-i.group.position.y)*Math.min(1,n*12),e.length>0}const kn=new B(0,.4,-.4);let ai=window.innerWidth<520?1.78:1.48;function Zs(){kn.x=Math.max(-26,Math.min(26,kn.x)),kn.z=Math.max(-20,Math.min(22,kn.z)),ai=Math.max(.62,Math.min(3.2,ai))}function ef(i){nl+=((Jn?1:0)-nl)*Math.min(1,i*5.5);const t=new B(0,14.5,16.5),n=new B(0,22,6.2),r=t.lerp(n,nl).multiplyScalar(ai);En.position.copy(kn).add(r),En.lookAt(kn.x,.2,kn.z)}const hl=new t0,fl=new pt,ii=new Map;let Er=null,Sr=null,Ys=!1,rs=0;function G_(i,e){const t=Pi.getBoundingClientRect();fl.x=(i-t.left)/t.width*2-1,fl.y=-((e-t.top)/t.height)*2+1,hl.setFromCamera(fl,En);const n=[];for(const a of vt.all())for(const l of a.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&n.push(l)}const r=hl.intersectObjects(n,!1);if(r.length>0){const a=r[0].object.userData.station;if(vt.get(a)){id(a);return}}const s=hl.intersectObjects(qe.walkableMeshes,!1);if(s.length>0){const a=s[0].point;Un({x:a.x,z:a.z},null)}}Pi.addEventListener("pointerdown",i=>{if(!uo.isDrawerOpen()){if(Pi.setPointerCapture(i.pointerId),ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===1)Er={x:i.clientX,y:i.clientY},Sr={x:i.clientX,y:i.clientY},Ys=!1;else if(ii.size===2){const e=[...ii.values()];rs=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Ys=!0}}});Pi.addEventListener("pointermove",i=>{if(ii.has(i.pointerId)){if(ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===2){const e=[...ii.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);rs>0&&(ai*=rs/Math.max(10,t),Zs()),rs=t;return}if(Er&&Sr){if(Math.hypot(i.clientX-Er.x,i.clientY-Er.y)>9&&(Ys=!0),Ys){const t=i.clientX-Sr.x,n=i.clientY-Sr.y,r=.024*ai;kn.x-=t*r,kn.z-=n*r,Zs()}Sr={x:i.clientX,y:i.clientY}}}});Pi.addEventListener("pointerup",i=>{ii.delete(i.pointerId),ii.size===0&&(!Ys&&Er&&G_(i.clientX,i.clientY),Er=null,Sr=null,rs=0)});Pi.addEventListener("pointercancel",i=>{ii.delete(i.pointerId),Er=null,Sr=null,rs=0});Pi.addEventListener("wheel",i=>{i.preventDefault(),ai*=i.deltaY>0?1.07:.93,Zs()},{passive:!1});window.addEventListener("resize",()=>{En.aspect=window.innerWidth/window.innerHeight,En.updateProjectionMatrix(),Di.setSize(window.innerWidth,window.innerHeight)});const V_={0:new Ke(11708828),1:new Ke(14143166),2:new Ke(15590095)},W_={0:new Ke(4871531),1:new Ke(6581373),2:new Ke(8156786)},Z_=new Ke(16578282),Y_=new Ke(14542576),q_=new Ke(6190745),$_=new Ke(16754773),K_=new Ke(16743994),pl=new Ke,ku=new Ke;function tf(i,e,t){const n=lo({x:i,z:e});if(n==="yard")pl.copy(Ln?Y_:Z_).lerp(q_,xn);else{const a=Mt[n];pl.copy(V_[a]).lerp(W_[a],xn)}let r=0,s=!1;for(const a of qe.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(n==="yard"))continue;const c=i-a.light.position.x,d=e-a.light.position.z,u=c*c+d*d,h=Math.max(3.2,a.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),x=Math.pow(1-f/h,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&Mt.kitchen===0&&x>r&&(s=!0),r=Math.min(.78,r+x*(.42+xn*.36))}}if(t.copy(pl),r>.01){const a=s?K_:$_;t.lerp(a,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return n==="yard"?Xi.lerp(.78,.42,xn):Xi.lerp(.72,.48,xn)}function j_(i,e){return tf(i.x,i.z,e)}function ml(i,e){const t=tf(i.group.position.x,i.group.position.z,ku);i.setLighting(ku,t,e)}let Uu=performance.now(),Hi=0;const gl=new Ke;function nf(i){var N,U;requestAnimationFrame(nf);const e=Math.min(.05,(i-Uu)/1e3);Uu=i,Hi+=e,ef(e),_c.sync(er(et.id),lt.getBuildingTiers(et.id)),_c.update(e,Hi),xn+=((pr?1:0)-xn)*Math.min(1,e*3.8);const n=Ln?A_:Zh;gl.copy(n).lerp(R_,xn),jt.background.copy(gl),jt.fog.color.copy(gl),zn.intensity=Xi.lerp(Ln?1.45:1.55,.14,xn),zn.color.setRGB(Xi.lerp(1,.48,xn),Xi.lerp(.9,.58,xn),Xi.lerp(.75,.85,xn)),Yh.intensity=Xi.lerp(.92,.21,xn),qe.setNight(xn);const r=vt.getActiveStationIds();qe.setActiveStations(r);const s=r.has("stove"),a=r.has("workbench");for(const T of qe.warmLights){const S=(!T.light.parent||T.light.parent.visible)&&Mt[T.zone]>=T.minTier,y=1+Math.sin(Hi*7.5+T.light.position.x*2)*T.flicker*.25+Math.sin(Hi*13.2)*T.flicker*.12,z=T.zone==="kitchen"?Mt.kitchen===0?.48:Mt.kitchen===1?.54:.6:T.zone==="workshop"&&a?.55:.18,Z=Xi.lerp(z,1.35,xn);let O=1;T.zone==="kitchen"&&s&&(O=Mt.kitchen===0?1.48:1.25),T.zone==="workshop"&&a&&(O=1.38),T.light.intensity=S?T.baseIntensity*Z*y*O:0}const l=Vt==="carry_store";if(ul(He,Xn,l?Pu*F_:Pu,e,Iu()))He.setAnim(l?"carry_box":dn==="carry_serve"?"carry":"walk");else if(Lt)if(Mt[Lt.zone]>=Lt.minTier)if(jc(Lt.id),vt.reserve(Lt.id,"player"),_e=Lt,Lt=null,He.setFlipX(wu(_e)),He.setAnim(za(_e.verb,Au,{tier:Mt[_e.zone],anchor:_e,craftCategory:Kn})),bt(_e.id==="workbench"?Vt==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Jr[Kn].workToast:_e.activeToast(Mt[_e.zone])),dn==="chop"&&_e.id==="counter")mr=3.4;else if(dn==="cook"&&_e.id==="stove")mr=3.8;else if(ei&&gn(_e.id))br=I_,He.setAnim("eat");else if(dn==="carry_serve"&&_e.id==="table_serve"){const T=lt.completeMealCook(Mt.kitchen);yi=!0,qe.setMealServed(!0);const L=T.leveledUp?" · Matlagning NIVA UPP!":"";bt(`Mat serverad! +${T.yieldMeals} Måltid (+28 XP)${L}`),O_(),dn="served_pause",mr=1.1}else if((Vt==="craft"||Vt==="craft_chair")&&_e.id==="workbench")yr=Vt==="craft_chair"?3.2:3.6;else if(Vt==="carry_store"&&_e.id==="hall_storage"){const T=lt.completeWorkbenchCraft("player",Mt.workshop);qe.setCraftStored(!1),He.setAnim("place_box");const L=T.unlockedGear?` · Ny: ${T.unlockedGear}!`:"";bt(`${Jr[Kn].doneToast} +${T.virkeGain} Virke (+${Jr[Kn].xp} XP)${L}`),Vt="stored_pause",yr=N_}else _e.id==="radio"?(wi=bc,is()):(_e.id==="well"||_e.id==="bed")&&(Rs=2.8);else bt(Lt.coldMessage),Lt=null,_e=null,dn="none",He.setAnim("idle");else if(_e)if(Mt[_e.zone]>=_e.minTier){if(Vt==="stored_pause"&&_e.id==="hall_storage"?He.setAnim("place_box"):He.setAnim(ei&&gn(_e.id)?"eat":za(_e.verb,Au,{tier:Mt[_e.zone],anchor:_e,craftCategory:Kn})),ei&&gn(_e.id)&&(br-=e,br<=0&&X_()),_e.id==="radio"&&wi>0&&(wi-=e,is(),wi<=0&&U_()),Rs>0&&(Rs-=e,Rs<=0&&_e)){const T=_e.id;if(T==="workbench"){const L=lt.completeWorkbenchCraft("player",Mt.workshop),S=L.unlockedGear?` · Ny: ${L.unlockedGear}!`:"";bt(`+${L.virkeGain} Virke (+24 Snickeri XP)${S}`)}else if(T==="well"){const L=lt.completeWellDraw("player",Mt.yard);bt(`+${L.waterGain} Vatten (+18 Överlevnad XP)`)}else if(T==="radio"){const L=lt.completeRadioScan("player");bt(`Radiosignal #${L.signals} mottagen! (+25 Överlevnad XP)`)}else T==="bed"&&(lt.completeBedRest("player",Mt.bedroom),bt("Utvilad! +Energi & +Värme"));Rs=4.2}if(dn!=="none"&&(mr-=e,mr<=0))if(dn==="chop"){const T=vt.get("stove");T&&(dn="cook",Un(T.standPos,T,!0))}else if(dn==="cook"){const T=vt.get("table_serve");T&&(dn="carry_serve",Un(T.standPos,T,!0),bt("Carrying hot stew to the kitchen table..."))}else dn==="served_pause"&&(vt.releaseByOccupant("player"),_e=null,dn="none",He.setAnim("idle"));if(Vt!=="none"&&(yr-=e,yr<=0))if(Vt==="craft"){const T=vt.get("hall_storage");T&&(Vt="carry_store",Un(T.standPos,T,!1,!0),bt(Jr[Kn].carryToast))}else if(Vt==="craft_chair"){const T=lt.completeChairCraft("player");Vt="none",vt.releaseByOccupant("player"),_e=null,He.setAnim("idle"),ps();const L=T.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",S=qe.getSeatSurface(L);S&&qh(new B(S.seatCenter.x,S.seatTopY+.35,S.seatCenter.z));const y=T.leveledUp?" · Snickeri NIVÅ UPP!":"";bt("Ny köksstol placerad framför bordet! ("+T.craftedChairs+"/"+T.maxChairs+" · +"+T.xp+" XP)"+y)}else Vt==="stored_pause"&&(qe.setCraftStored(!0),vt.releaseByOccupant("player"),_e=null,Vt="none",He.setAnim("idle"))}else vt.releaseByOccupant("player"),_e=null,dn="none",He.setAnim("idle");else He.setAnim("idle");{const T=vt.get("workbench"),L=!!T&&Mt[T.zone]>=T.minTier,S=(_e==null?void 0:_e.id)==="workbench"||(Lt==null?void 0:Lt.id)==="workbench",y=(at==null?void 0:at.id)==="workbench",z=(jn==null?void 0:jn.id)==="workbench",Z=Vt==="craft"||Vt==="craft_chair",O=L&&!uo.isDrawerOpen()&&(z||S||Z);ns.setVisible(O),ns.setChairProgress(lt.getCraftedChairs(),_r,Vt==="craft_chair");const K=S||Z?Kn:y?ol:Kn,te=(_e==null?void 0:_e.id)==="workbench"||(at==null?void 0:at.id)==="workbench";qe.setCraftCategoryProps(K,L&&te),qe.setWorkbenchCrafting(L&&te),vt.setCraftCategory(K)}let d=null,u=2.45;for(const T of vt.all()){if(gn(T.id)||T.id==="table_serve"||Mt[T.zone]<T.minTier)continue;const L=Math.hypot(He.group.position.x-T.standPos.x,He.group.position.z-T.standPos.z);L<u&&(u=L,d=T)}if(jn=d,jn&&!_e?((jn.id==="counter"||jn.id==="stove")&&(lt.get().tableMealServed||yi)?Ls.textContent="Mat står på bordet":Ls.textContent=jn.actionLabel(Mt[jn.zone]),Ls.classList.remove("hidden")):Ls.classList.add("hidden"),Pn.length>0){const T=gn(Dt==null?void 0:Dt.id)?2.85:1.85;ul(Qe,Pn,T,e),Qe.setAnim("walk")}else if(Dt)if(gn(Dt.id)&&((_e==null?void 0:_e.id)===Dt.id||(Lt==null?void 0:Lt.id)===Dt.id)){const T=Qc({x:Qe.group.position.x,z:Qe.group.position.z},"erik");T?(Dt=T,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},T.standPos)):(Dt=null,bi=1.5)}else Mt[Dt.zone]>=Dt.minTier&&vt.reserve(Dt.id,"erik")?(at=Dt,Dt=null,Qe.setFlipX(wu(at)),Qe.setAnim(za(at.verb,Ru,{tier:Mt[at.zone],anchor:at,craftCategory:ol})),gn(at.id)?(bi=9.5,bt("Erik sat down to enjoy the warm stew!")):bi=5.5+Math.random()*2.5):(Dt=null,bi=1.2);else if(Qe.setAnim(at?za(at.verb,Ru,{tier:Mt[at.zone],anchor:at,craftCategory:ol}):"idle"),bi-=e,bi<=0){if(at){if(gn(at.id)&&(yi||lt.get().tableMealServed)){const L=ei||gn(_e==null?void 0:_e.id)||gn(Lt==null?void 0:Lt.id),S=lt.eatTableMeal("erik",!L);L||(yi=!1,qe.setMealServed(!1)),bt(`Erik åt upp grytan! +${S.hungerGain} Hunger, +${S.humorGain} Humör`)}else if(at.id==="workbench"){const L=lt.completeWorkbenchCraft("erik",Mt.workshop);bt(`Erik snickrade: +${L.virkeGain} Virke`)}else if(at.id==="well"){const L=lt.completeWellDraw("erik",Mt.yard);bt(`Erik hämtade vatten: +${L.waterGain} Vatten`)}vt.releaseByOccupant("erik"),at=null}const T=Math.random()<.72?vt.pickNpcAnchor("erik",Mt,z_):null;T?(Dt=T,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},T.standPos)):(wr=(wr+1)%Ws.length,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},Ws[wr]),bi=3+Math.random()*2.2)}Vt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"?(He.setAnim("place_box"),He.setPlaybackRate(1),He.getFrame()>=3&&qe.setCraftStored(!0)):He.setPlaybackRate(1),qe.setStationOccupied("workbench",null);let h=!1,f=!1;for(const T of Gh){const L=(_e==null?void 0:_e.id)===T&&Xn.length===0?{occupant:"player",variant:"eat"}:(at==null?void 0:at.id)===T&&Pn.length===0?{occupant:"erik",variant:"eat"}:null;qe.setStationOccupied(T,L),(L==null?void 0:L.occupant)==="player"&&(h=!0),(L==null?void 0:L.occupant)==="erik"&&(f=!0)}const g=(_e==null?void 0:_e.id)==="radio"&&Xn.length===0&&Mt.bedroom>=1?{occupant:"player",variant:"radio"}:null;qe.setStationOccupied("radio",g),g&&(h=!0),is(),He.group.visible=!h,Qe.group.visible=!f;const x=Xn.length===0&&_e?qe.getWorktopSurface(_e.id):null,_=Pn.length===0&&at?qe.getWorktopSurface(at.id):null,m=(_e==null?void 0:_e.id)==="workbench"&&Xn.length===0,p=(at==null?void 0:at.id)==="workbench"&&Pn.length===0,R=Vt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"&&Xn.length===0,P=((_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&Xn.length===0;gu(He,m||R||P),gu(Qe,p),x&&(m||R||(_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&(He.group.position.x=x.standPos.x,He.group.position.z=x.standPos.z,He.setFlipX(x.facingFlipX)),_&&p&&(Qe.group.position.x=_.standPos.x,Qe.group.position.z=_.standPos.z,Qe.setFlipX(_.facingFlipX));{const T=He.group.position,L=Qe.group.position,S=L.x-T.x,y=L.z-T.z,z=Math.hypot(S,y);if(z>.001&&z<.72&&Xn.length===0&&Pn.length===0){const K=(.72-z)*.5,te=S/z,ie=y/z;at?_e||(T.x-=te*K,T.z-=ie*K):(L.x+=te*K,L.z+=ie*K)}const Z=Vs({x:T.x,z:T.z},Iu());T.x=Z.x,T.z=Z.z;const O=Vs({x:L.x,z:L.z});L.x=O.x,L.z=O.z}if(!h&&Xn.length===0&&(_e==null?void 0:_e.id)==="bed"?(He.setAnim("sleep"),qe.applyBedRest(He,!0),Is=!0):Is&&(qe.applyBedRest(He,!1),Is=!1,He.group.position.y=lo({x:He.group.position.x,z:He.group.position.z})==="yard"?0:.28,He.getAnim()==="sleep"&&He.setAnim("idle")),ll.length>0?(ul(li,ll,1.45,e),li.setAnim("walk")):(li.setAnim("idle"),cl-=e,cl<=0&&(dl=(dl+1)%Du.length,ll=Vi({x:li.group.position.x,z:li.group.position.z},Du[dl]),cl=2.8+Math.random()*3)),ml(He,e),ml(Qe,e),ml(li,e),He.update(e,En),Qe.update(e,En),li.update(e,En),qe.updateStationStates(e,En,j_),qe.updateProps(Hi,En),vt.update(e,Hi,Mt),window.__hd2dState={currentBaseId:et.id,currentBaseName:et.name,playerAnim:He.getAnim(),playerFrame:He.getFrame(),playerPos:{x:+He.group.position.x.toFixed(2),z:+He.group.position.z.toFixed(2)},playerWallViolation:_u({x:He.group.position.x,z:He.group.position.z}),erikPos:{x:+Qe.group.position.x.toFixed(2),z:+Qe.group.position.z.toFixed(2)},erikWallViolation:_u({x:Qe.group.position.x,z:Qe.group.position.z}),zoneTiers:{...Mt},isNight:pr,workingStation:(_e==null?void 0:_e.id)??null,erikStation:(at==null?void 0:at.id)??null,erikAnim:Qe.getAnim(),mealStep:dn,mealServed:yi,playerEatingMeal:ei,playerEatTimer:+br.toFixed(2),workshopStep:Vt,craftCategory:Kn,craftedChairs:lt.getCraftedChairs(),craftPickerVisible:ns.isVisible(),activeStations:[...r],stationStates:qe.getStationStates(),playerVisible:He.group.visible,erikVisible:Qe.group.visible,isTactical:Jn,playerIconVisible:Wi.group.visible,erikIconVisible:Zi.group.visible,playerBodyVisible:He.group.visible&&(((N=He.isBodyVisible)==null?void 0:N.call(He))??!0),erikBodyVisible:Qe.group.visible&&(((U=Qe.isBodyVisible)==null?void 0:U.call(Qe))??!0),playerIconPos:{x:+Wi.group.position.x.toFixed(2),z:+Wi.group.position.z.toFixed(2)},erikIconPos:{x:+Zi.group.position.x.toFixed(2),z:+Zi.group.position.z.toFixed(2)},surfaces:qe.getSurfacesSummary()},Jn&&(qe.sightConePivot.rotation.y=Math.PI*.85+Math.sin(Hi*.75)*.52),Ps<.55){Ps+=e;const T=Ps/.55;Ai.scale.setScalar(.6+T*1.45),Ai.material.opacity=(1-T)*.85,Ps>=.55&&(Ai.visible=!1)}for(let T=qa.length-1;T>=0;T--){const L=qa[T];if(L.life+=e,L.life>=L.maxLife){jt.remove(L.mesh),L.mesh.material.dispose(),qa.splice(T,1);continue}L.vel.y-=4.2*e,L.mesh.position.addScaledVector(L.vel,e);const S=L.life/L.maxLife;L.mesh.scale.setScalar(1-S*.7),L.mesh.material.opacity=(1-S)*.9}if(Ln){const T=$c.attributes.position;for(let L=0;L<co;L++){let S=T.getY(L)-$h[L]*e,y=T.getX(L)+Math.sin(Hi*1.2+L)*.35*e;S<.1&&(S=13.5,y=(Math.random()-.5)*32),T.setXY(L,y,S)}T.needsUpdate=!0}C_(),Di.render(jt,En)}window.__hd2dScene=jt;window.__hd2dGoToStation=i=>id(i);window.__hd2dStartMealFlow=()=>Jh();window.__hd2dProject=(i,e,t)=>{const n=new B(i,e,t).project(En),r=Pi.getBoundingClientRect();return{x:r.left+(n.x+1)/2*r.width,y:r.top+(1-n.y)/2*r.height}};window.__hd2dStartWorkshopFlow=i=>td(i);window.__hd2dStartChairCraftFlow=()=>Qh();window.__hd2dSetCraftedChairs=i=>{const e=lt.setCraftedChairs(i);return ps(),e};window.__hd2dSetCraftCategory=i=>Vh(i)?(ed(i),!0):!1;window.__hd2dWalkPlayerTo=(i,e)=>Un({x:i,z:e},null);window.__hd2dGameState=()=>lt.get();window.__hd2dOpenSheet=i=>uo.open(i);window.__hd2dCloseSheet=()=>uo.close();window.__hd2dAssignErik=i=>{const e=vt.get(i);return!e||Mt[e.zone]<e.minTier?!1:(vt.releaseByOccupant("erik"),at=null,Dt=e,Pn=Vi({x:Qe.group.position.x,z:Qe.group.position.z},e.standPos),!0)};const xl=document.getElementById("btn-base-prev"),_l=document.getElementById("btn-base-next"),Ri=document.getElementById("btn-base-picker"),zu=document.getElementById("base-ico"),Fu=document.getElementById("base-idx"),Nu=document.getElementById("base-name"),ri=document.getElementById("base-modal"),vl=document.getElementById("base-modal-body"),bl=document.getElementById("base-modal-close"),J_={kitchen:"Kök",wash_sauna:"Bastu",barn_workshop:"Verkstad",crop_field:"Åker",cow_pasture:"Kohage",horse_paddock:"Hästhage",garden_greenhouse:"Växthus",chicken_coop:"Hönsgård",well_water:"Brunn",root_cellar:"Jordkällare",latrine:"Kompost",generator:"Elverk",lookout:"Utkik",fence_gate:"Staket"};function Q_(i){const t=er(et.id).outdoor,n=r=>({x:(r.minX+r.maxX)*.5,z:(r.minZ+r.maxZ)*.5});return i==="crop_field"&&t.cropField?n(t.cropField.bounds):i==="cow_pasture"&&t.cowPasture?n(t.cowPasture.bounds):i==="horse_paddock"&&t.horsePaddock?n(t.horsePaddock.bounds):i==="garden_greenhouse"&&t.gardenGreenhouse?n(t.gardenGreenhouse.bounds):i==="chicken_coop"&&t.chickenCoop?{x:t.chickenCoop.x,z:t.chickenCoop.z}:i==="wash_sauna"&&t.sauna?{x:t.sauna.x,z:t.sauna.z}:i==="latrine"&&t.latrine?{x:t.latrine.x,z:t.latrine.z}:i==="root_cellar"&&t.rootCellar?{x:t.rootCellar.x,z:t.rootCellar.z}:i==="well_water"?{x:t.well.x,z:t.well.z}:i==="generator"?{x:t.generator.x,z:t.generator.z}:i==="lookout"&&t.lookout?{x:t.lookout.x,z:t.lookout.z}:i==="fence_gate"?{x:t.frontFence.gateX,z:t.frontFence.z}:i==="kitchen"?{x:qe.zoneCenters.kitchen.x,z:qe.zoneCenters.kitchen.z}:i==="barn_workshop"?{x:qe.zoneCenters.workshop.x,z:qe.zoneCenters.workshop.z}:i==="wash_sauna"?{x:qe.zoneCenters.kitchen.x,z:qe.zoneCenters.kitchen.z}:{x:0,z:0}}function rd(){const i=et.id,e=window.innerWidth<520;i==="house_3_veranda"?(kn.set(2.4,.4,3),ai=e?2.15:1.92):i==="farm_1_courtyard"||i==="farm_2_hillside"||i==="farm_3_stream"?(kn.set(.6,.4,1.2),ai=e?3.15:2.72):(kn.set(0,0,0),ai=e?1.78:1.48),Zs()}function ho(){const i=document.getElementById("bldg-scroll");if(!i)return;const e=er(et.id),t=lt.getBuildingTiers(et.id);i.innerHTML=Vc(e).map(n=>{const r=t[n.key]??0,s=r===0?"Av":"T"+r,a=J_[n.key]??n.label;return`<div class="bldg-pill" data-tier="${r}" data-bldg-pill="${n.key}">
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="-1" aria-label="Sänk ${a}" ${r<=0?"disabled":""}>−</button>
      <button class="bldg-focus" type="button" data-bldg-focus="${n.key}" title="${n.label}">
        <span class="bldg-ico">${n.icon}</span>
        <span class="bldg-name">${a}</span>
        <span class="bldg-badge">${s}</span>
      </button>
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="1" aria-label="Höj ${a}" ${r>=n.maxTier?"disabled":""}>+</button>
    </div>`}).join("")}function rf(){zu&&(zu.textContent=et.icon),Fu&&(Fu.textContent=`${et.index}/9`),Nu&&(Nu.textContent=et.name);const i=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');i&&(i.textContent=et.yardButtonLabel??"Yard"),ho()}function e2(){vl&&(vl.innerHTML=Z1.map(i=>{const e=i.bases.map(t=>{const n=t.id===et.id,r=n?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${n?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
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
        <span class="base-group-title">${i.label}</span>
        <span class="base-group-region">${i.region}</span>
      </div>
      <div class="base-list">${e}</div>
    </section>`}).join(""),vl.querySelectorAll(".base-item[data-base-id]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.baseId;e&&(po(e),fo())})}))}function t2(){ri&&(e2(),ri.classList.remove("hidden"),Ri==null||Ri.setAttribute("aria-expanded","true"))}function fo(){ri&&(ri.classList.add("hidden"),Ri==null||Ri.setAttribute("aria-expanded","false"))}function po(i){const e=Gs(i);if(!e.ready)return!1;if(e.id===et.id)return!0;Is&&(qe.applyBedRest(He,!1,"bed"),Is=!1),Xn=[],Lt=null,_e=null,dn="none",ei=!1,wi=0,is(),Vt="none",ns.setVisible(!1),Pn=[],Dt=null,at=null,bi=1.8,vt.clear(),jt.remove(qe.root),qe.dispose(),et=e,lt.setBaseId(et.id),et.mirrorX,Ws=[...et.spawns.erikSpots],wr=0,qe=Xh(ta,Rr,et.id,lt.getBuildingTiers(et.id),lt.getFlexRooms(et.id)),jt.add(qe.root);for(const t of qe.anchors)vt.register(t);for(const t of["kitchen","workshop","bedroom","yard"])qe.setZoneTier(t,Mt[t]);return qe.setSnow(Ln),qe.setNight(xn),qe.tacticalGroup.visible=Jn,qe.setCraftedChairs(lt.getCraftedChairs()),qe.setMealServed(lt.get().tableMealServed),He.group.visible=!0,He.setAnim("idle"),He.group.position.set(et.spawns.player.x,.28,et.spawns.player.z),Qe.group.visible=!0,Qe.setAnim("idle"),Qe.group.position.set(et.spawns.erik.x,0,et.spawns.erik.z),li.group.position.set(et.spawns.cat.x,.28,et.spawns.cat.z),rd(),rf(),bt(`${et.icon} Bytte bas till ${et.name}`),!0}xl==null||xl.addEventListener("click",i=>{i.stopPropagation(),po(kh(et.id,-1).id)});_l==null||_l.addEventListener("click",i=>{i.stopPropagation(),po(kh(et.id,1).id)});Ri==null||Ri.addEventListener("click",i=>{i.stopPropagation(),ri!=null&&ri.classList.contains("hidden")?t2():fo()});bl==null||bl.addEventListener("click",()=>fo());ri==null||ri.addEventListener("click",i=>{i.target===ri&&fo()});rf();window.__hd2dSwitchBase=i=>po(i);const yl=document.getElementById("btn-buildings"),Vn=document.getElementById("buildings-modal"),Bu=document.getElementById("buildings-modal-title"),qr=document.getElementById("buildings-modal-body"),Sl=document.getElementById("buildings-modal-close");function sd(){vt.clear();for(const i of qe.anchors)vt.register(i)}function yc(i,e,t){const n=lt.setFlexRoom(i,{role:e,tier:t},et.id);qe.setFlexRoom(i,n.role,n.tier),sd();const r=V1(n.role),a=er(et.id).rooms.find(l=>l.id===i);bt(`🧩 ${(a==null?void 0:a.label)??i}: ${r.icon} ${r.label} (T${n.tier})`),mo()}function ad(i,e){const t=lt.setBuildingTier(i,e,et.id);qe.setBuildingTier(i,t),sd();const n=Gn.find(s=>s.key===i),r=(n==null?void 0:n.tierLabels[t])??"T"+t;bt(`${(n==null?void 0:n.icon)??"🧱"} ${(n==null?void 0:n.label)??i}: ${r}`),mo(),ho()}function sf(i){lt.setAllBuildingTiers(i,et.id);for(const e of["kitchen","workshop","bedroom","yard"])Mt[e]=i;qe.setAllBuildingTiers(i),sd(),bt(i===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${i}`),mo(),ho()}function mo(){if(!qr)return;const i=er(et.id);Bu&&(Bu.textContent=`Byggnader & Flexrum · ${et.name}`);const e=i.rooms.filter(a=>a.kind==="flex"),t=lt.getFlexRooms(et.id),n=lt.getBuildingTiers(et.id),r=e.map(a=>{const l=t[a.id]??{role:a.defaultRole,tier:2},c=uc.map(h=>`<button class="flex-role-pill${h.role===l.role?" active":""}" type="button" data-flex-room="${a.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${a.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${a.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=Vc(i).map(a=>{const l=n[a.key]??0,c=l===2?"t2":l===1?"t1":"",d=a.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${a.key}">
      <span class="bldg-row-left"><span>${a.icon}</span><span>${a.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");qr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,qr.querySelectorAll("[data-all-tier]").forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.allTier);sf(l)})}),qr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(a=>{a.addEventListener("click",()=>{yc(a.dataset.flexRoom,a.dataset.flexRole)})}),qr.querySelectorAll("[data-flex-tier-room]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.flexTierRoom,c=lt.getFlexRoom(l,et.id),d=(c.tier+1)%3;yc(l,c.role,d)})}),qr.querySelectorAll("[data-bldg-key]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.bldgKey,c=Gn.find(f=>f.key===l),d=lt.getBuildingTier(l,et.id),u=c?c.maxTier:2,h=(d+1)%(u+1);ad(l,h)})})}function af(){Vn&&(mo(),Vn.classList.remove("hidden"))}function go(){Vn==null||Vn.classList.add("hidden")}yl==null||yl.addEventListener("click",i=>{i.stopPropagation(),Vn!=null&&Vn.classList.contains("hidden")?af():go()});Sl==null||Sl.addEventListener("click",()=>go());Vn==null||Vn.addEventListener("click",i=>{i.target===Vn&&go()});var Ou;(Ou=document.getElementById("bldg-scroll"))==null||Ou.addEventListener("click",i=>{const e=i.target.closest("button");if(!e)return;const t=e.getAttribute("data-bldg-focus");if(t){const r=Q_(t);kn.set(r.x,.4,r.z),ai=Math.min(ai,window.innerWidth<520?1.35:1.15),Zs();return}const n=e.getAttribute("data-bldg-step");if(n){const r=Number(e.getAttribute("data-dir")||"0"),s=Gn.find(c=>c.key===n),a=lt.getBuildingTier(n,et.id),l=Math.max(0,Math.min((s==null?void 0:s.maxTier)??2,a+r));l!==a&&ad(n,l)}});var Hu;(Hu=document.getElementById("btn-overview"))==null||Hu.addEventListener("click",()=>rd());ho();rd();window.__hd2dSetFlexRoom=(i,e,t)=>yc(i,e,t);window.__hd2dSetBuildingTier=(i,e)=>ad(i,e);window.__hd2dSetAllBuildingTiers=i=>sf(i);window.__hd2dOpenBuildings=()=>af();window.__hd2dCloseBuildings=()=>go();ef(1);requestAnimationFrame(nf);{const i=document.querySelector(".top-bar"),e=document.getElementById("res-bar"),t=document.getElementById("hint"),n=document.getElementById("toast"),r=()=>{if(!(!i||!e||!t||!n))if(window.matchMedia("(max-width: 640px)").matches){const a=i.getBoundingClientRect().bottom+6;e.style.top=a+"px";const l=e.getBoundingClientRect().bottom+6;t.style.top=l+"px",n.style.top=l+"px"}else e.style.removeProperty("top"),t.style.removeProperty("top"),n.style.removeProperty("top")},s=new ResizeObserver(r);i&&s.observe(i),e&&s.observe(e),window.addEventListener("resize",r),r()}
