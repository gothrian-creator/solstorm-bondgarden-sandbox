var Ap=Object.defineProperty;var Cp=(i,t,e)=>t in i?Ap(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var re=(i,t,e)=>Cp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zh="175",Rp=0,Kd=1,Pp=2,Tf=1,Af=2,Zi=3,Ps=0,qn=1,Xn=2,As=0,Wr=1,Uo=2,Jd=3,jd=4,Dp=5,$s=100,Lp=101,Ip=102,Up=103,Np=104,Fp=200,kp=201,Op=202,zp=203,Hc=204,Gc=205,Bp=206,Hp=207,Gp=208,Vp=209,Wp=210,Xp=211,qp=212,Yp=213,Zp=214,Vc=0,Wc=1,Xc=2,Kr=3,qc=4,Yc=5,Zc=6,$c=7,Cf=0,$p=1,Kp=2,Cs=0,Jp=1,jp=2,Qp=3,Rf=4,tm=5,em=6,nm=7,Pf=300,Jr=301,jr=302,Kc=303,Jc=304,xl=306,ar=1e3,Ti=1001,jc=1002,Ri=1003,im=1004,fa=1005,Un=1006,Bl=1007,er=1008,is=1009,Df=1010,Lf=1011,Bo=1012,Bh=1013,lr=1014,ji=1015,Jo=1016,Hh=1017,Gh=1018,Ho=1020,If=35902,Uf=1021,Nf=1022,Ai=1023,Ff=1024,kf=1025,Go=1026,Vo=1027,Of=1028,Vh=1029,zf=1030,Wh=1031,Xh=1033,Qa=33776,tl=33777,el=33778,nl=33779,Qc=35840,th=35841,eh=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,dh=37813,uh=37814,fh=37815,ph=37816,mh=37817,gh=37818,_h=37819,vh=37820,xh=37821,il=36492,Mh=36494,yh=36495,Bf=36283,Sh=36284,bh=36285,wh=36286,sm=3200,rm=3201,Hf=0,om=1,ys="",Qe="srgb",Qr="srgb-linear",ll="linear",je="srgb",Mr=7680,Qd=519,am=512,lm=513,cm=514,Gf=515,hm=516,dm=517,um=518,fm=519,Eh=35044,tu="300 es",Qi=2e3,cl=2001;class so{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eu=1234567;const Xr=Math.PI/180,Wo=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function qh(i,t){return(i%t+t)%t}function pm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mm(i,t,e){return i!==t?(e-i)/(t-i):0}function No(i,t,e){return(1-e)*i+e*t}function gm(i,t,e,n){return No(i,t,1-Math.exp(-e*n))}function _m(i,t=1){return t-Math.abs(qh(i,t*2)-t)}function vm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ym(i,t){return i+Math.random()*(t-i)}function Sm(i){return i*(.5-Math.random())}function bm(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wm(i){return i*Xr}function Em(i){return i*Wo}function Tm(i){return(i&i-1)===0&&i!==0}function Am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rm(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),c=a(e/2),h=r((t+n)/2),d=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(l*d,c*u,c*f,l*h);break;case"YZY":i.set(c*f,l*d,c*u,l*h);break;case"ZXZ":i.set(c*u,c*f,l*d,l*h);break;case"XZX":i.set(l*d,c*x,c*p,l*h);break;case"YXY":i.set(c*p,l*d,c*x,l*h);break;case"ZYZ":i.set(c*x,c*p,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ms={DEG2RAD:Xr,RAD2DEG:Wo,generateUUID:ki,clamp:Ce,euclideanModulo:qh,mapLinear:pm,inverseLerp:mm,lerp:No,damp:gm,pingpong:_m,smoothstep:vm,smootherstep:xm,randInt:Mm,randFloat:ym,randFloatSpread:Sm,seededRandom:bm,degToRad:wm,radToDeg:Em,isPowerOfTwo:Tm,ceilPowerOfTwo:Am,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Rm,normalize:$e,denormalize:Ei};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class be{constructor(t,e,n,s,r,a,l,c,h){be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h)}set(t,e,n,s,r,a,l,c,h){const d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],d=n[4],u=n[7],f=n[2],p=n[5],x=n[8],w=s[0],g=s[3],m=s[6],A=s[1],C=s[4],T=s[7],B=s[2],N=s[5],F=s[8];return r[0]=a*w+l*A+c*B,r[3]=a*g+l*C+c*N,r[6]=a*m+l*T+c*F,r[1]=h*w+d*A+u*B,r[4]=h*g+d*C+u*N,r[7]=h*m+d*T+u*F,r[2]=f*w+p*A+x*B,r[5]=f*g+p*C+x*N,r[8]=f*m+p*T+x*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*l*h-n*r*d+n*l*c+s*r*h-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8],u=d*a-l*h,f=l*c-d*r,p=h*r-a*c,x=e*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=u*w,t[1]=(s*h-d*n)*w,t[2]=(l*n-s*a)*w,t[3]=f*w,t[4]=(d*e-s*c)*w,t[5]=(s*r-l*e)*w,t[6]=p*w,t[7]=(n*c-h*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-s*h,s*c,-s*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hl=new be;function Vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pm(){const i=Xo("canvas");return i.style.display="block",i}const nu={};function sl(i){i in nu||(nu[i]=!0,console.warn(i))}function Dm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Lm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Im(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const iu=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?ll:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:ll,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:je,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}const Ye=Um();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let yr;class Nm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Xo("canvas")),yr.width=t.width,yr.height=t.height;const s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fm=0;class Yh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let km=0;class Yn extends so{constructor(t=Yn.DEFAULT_IMAGE,e=Yn.DEFAULT_MAPPING,n=Ti,s=Ti,r=Un,a=er,l=Ai,c=is,h=Yn.DEFAULT_ANISOTROPY,d=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ki(),this.name="",this.source=new Yh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Pf;Yn.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,n=0,s=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,h=c[0],d=c[4],u=c[8],f=c[1],p=c[5],x=c[9],w=c[2],g=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-w)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+w)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(h+1)/2,T=(p+1)/2,B=(m+1)/2,N=(d+f)/4,F=(u+w)/4,P=(x+g)/4;return C>T&&C>B?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=N/n,r=F/n):T>B?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=N/s,r=P/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=F/r,s=P/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-x)*(g-x)+(u-w)*(u-w)+(f-d)*(f-d));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(u-w)/A,this.z=(f-d)/A,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Om extends so{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends Om{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wf extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zm extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],x=r[a+2],w=r[a+3];if(l===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=w;return}if(u!==w||c!==f||h!==p||d!==x){let g=1-l;const m=c*f+h*p+d*x+u*w,A=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const B=Math.sqrt(C),N=Math.atan2(B,m*A);g=Math.sin(g*N)/B,l=Math.sin(l*N)/B}const T=l*A;if(c=c*g+f*T,h=h*g+p*T,d=d*g+x*T,u=u*g+w*T,g===1-l){const B=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=B,h*=B,d*=B,u*=B}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return t[e]=l*x+d*u+c*p-h*f,t[e+1]=c*x+d*f+h*u-l*p,t[e+2]=h*x+d*p+l*f-c*u,t[e+3]=d*x-l*u-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),d=l(s/2),u=l(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*d*u+h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u-f*p*x;break;case"YXZ":this._x=f*d*u+h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u+f*p*x;break;case"ZXY":this._x=f*d*u-h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u-f*p*x;break;case"ZYX":this._x=f*d*u-h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u+f*p*x;break;case"YZX":this._x=f*d*u+h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u-f*p*x;break;case"XZY":this._x=f*d*u-h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],h=e[2],d=e[6],u=e[10],f=n+l+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>l&&n>u){const p=2*Math.sqrt(1+n-l-u);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(l>u){const p=2*Math.sqrt(1+l-n-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-n-l);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*l+s*h-r*c,this._y=s*d+a*c+r*l-n*h,this._z=r*d+a*h+n*c-s*l,this._w=a*d-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let l=a*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-l*l;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,l),u=Math.sin((1-e)*d)/h,f=Math.sin(e*d)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*s-l*n),d=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+c*h+a*u-l*d,this.y=n+c*d+l*h-r*u,this.z=s+c*u+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vl=new k,ru=new jo;class ro{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),ma.subVectors(this.max,vo),Sr.subVectors(t.a,vo),br.subVectors(t.b,vo),wr.subVectors(t.c,vo),us.subVectors(br,Sr),fs.subVectors(wr,br),Bs.subVectors(Sr,wr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,us.z,0,-us.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return!Wl(e,Sr,br,wr,ma)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,Sr,br,wr,ma))?!1:(ga.crossVectors(us,fs),e=[ga.x,ga.y,ga.z],Wl(e,Sr,br,wr,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vi=[new k,new k,new k,new k,new k,new k,new k,new k],vi=new k,pa=new ro,Sr=new k,br=new k,wr=new k,us=new k,fs=new k,Bs=new k,vo=new k,ma=new k,ga=new k,Hs=new k;function Wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hs.fromArray(i,r);const l=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),h=e.dot(Hs),d=n.dot(Hs);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}const Bm=new ro,xo=new k,Xl=new k;class Qo{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);const e=xo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Xl)),this.expandByPoint(xo.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new k,ql=new k,_a=new k,ps=new k,Yl=new k,va=new k,Zl=new k;class Ml{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ql.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(ql);const r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),l=ps.dot(this.direction),c=-ps.dot(_a),h=ps.lengthSq(),d=Math.abs(1-a*a);let u,f,p,x;if(d>0)if(u=a*c-l,f=a*l-c,x=r*d,u>=0)if(f>=-x)if(f<=x){const w=1/d;u*=w,f*=w,p=u*(u+a*f+2*l)+f*(a*u+f+2*c)+h}else f=r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;else f<=-x?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+h):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ql).addScaledVector(_a,f),p}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);const n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){Yl.subVectors(e,t),va.subVectors(n,t),Zl.crossVectors(Yl,va);let a=this.direction.dot(Zl),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;ps.subVectors(this.origin,t);const c=l*this.direction.dot(va.crossVectors(ps,va));if(c<0)return null;const h=l*this.direction.dot(Yl.cross(ps));if(h<0||c+h>a)return null;const d=-l*ps.dot(Zl);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(t,e,n,s,r,a,l,c,h,d,u,f,p,x,w,g){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h,d,u,f,p,x,w,g)}set(t,e,n,s,r,a,l,c,h,d,u,f,p,x,w,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=h,m[6]=d,m[10]=u,m[14]=f,m[3]=p,m[7]=x,m[11]=w,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*d,p=a*u,x=l*d,w=l*u;e[0]=c*d,e[4]=-c*u,e[8]=h,e[1]=p+x*h,e[5]=f-w*h,e[9]=-l*c,e[2]=w-f*h,e[6]=x+p*h,e[10]=a*c}else if(t.order==="YXZ"){const f=c*d,p=c*u,x=h*d,w=h*u;e[0]=f+w*l,e[4]=x*l-p,e[8]=a*h,e[1]=a*u,e[5]=a*d,e[9]=-l,e[2]=p*l-x,e[6]=w+f*l,e[10]=a*c}else if(t.order==="ZXY"){const f=c*d,p=c*u,x=h*d,w=h*u;e[0]=f-w*l,e[4]=-a*u,e[8]=x+p*l,e[1]=p+x*l,e[5]=a*d,e[9]=w-f*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){const f=a*d,p=a*u,x=l*d,w=l*u;e[0]=c*d,e[4]=x*h-p,e[8]=f*h+w,e[1]=c*u,e[5]=w*h+f,e[9]=p*h-x,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*h,x=l*c,w=l*h;e[0]=c*d,e[4]=w-f*u,e[8]=x*u+p,e[1]=u,e[5]=a*d,e[9]=-l*d,e[2]=-h*d,e[6]=p*u+x,e[10]=f-w*u}else if(t.order==="XZY"){const f=a*c,p=a*h,x=l*c,w=l*h;e[0]=c*d,e[4]=-u,e[8]=h*d,e[1]=f*u+w,e[5]=a*d,e[9]=p*u-x,e[2]=x*u-p,e[6]=l*d,e[10]=w*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Gm)}lookAt(t,e,n){const s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ms.crossVectors(n,ii),ms.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ms.crossVectors(n,ii)),ms.normalize(),xa.crossVectors(ii,ms),s[0]=ms.x,s[4]=xa.x,s[8]=ii.x,s[1]=ms.y,s[5]=xa.y,s[9]=ii.y,s[2]=ms.z,s[6]=xa.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],d=n[1],u=n[5],f=n[9],p=n[13],x=n[2],w=n[6],g=n[10],m=n[14],A=n[3],C=n[7],T=n[11],B=n[15],N=s[0],F=s[4],P=s[8],y=s[12],E=s[1],z=s[5],et=s[9],tt=s[13],ut=s[2],pt=s[6],lt=s[10],Et=s[14],at=s[3],kt=s[7],zt=s[11],$t=s[15];return r[0]=a*N+l*E+c*ut+h*at,r[4]=a*F+l*z+c*pt+h*kt,r[8]=a*P+l*et+c*lt+h*zt,r[12]=a*y+l*tt+c*Et+h*$t,r[1]=d*N+u*E+f*ut+p*at,r[5]=d*F+u*z+f*pt+p*kt,r[9]=d*P+u*et+f*lt+p*zt,r[13]=d*y+u*tt+f*Et+p*$t,r[2]=x*N+w*E+g*ut+m*at,r[6]=x*F+w*z+g*pt+m*kt,r[10]=x*P+w*et+g*lt+m*zt,r[14]=x*y+w*tt+g*Et+m*$t,r[3]=A*N+C*E+T*ut+B*at,r[7]=A*F+C*z+T*pt+B*kt,r[11]=A*P+C*et+T*lt+B*zt,r[15]=A*y+C*tt+T*Et+B*$t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],h=t[13],d=t[2],u=t[6],f=t[10],p=t[14],x=t[3],w=t[7],g=t[11],m=t[15];return x*(+r*c*u-s*h*u-r*l*f+n*h*f+s*l*p-n*c*p)+w*(+e*c*p-e*h*f+r*a*f-s*a*p+s*h*d-r*c*d)+g*(+e*h*u-e*l*p-r*a*u+n*a*p+r*l*d-n*h*d)+m*(-s*l*d-e*c*u+e*l*f+s*a*u-n*a*f+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8],u=t[9],f=t[10],p=t[11],x=t[12],w=t[13],g=t[14],m=t[15],A=u*g*h-w*f*h+w*c*p-l*g*p-u*c*m+l*f*m,C=x*f*h-d*g*h-x*c*p+a*g*p+d*c*m-a*f*m,T=d*w*h-x*u*h+x*l*p-a*w*p-d*l*m+a*u*m,B=x*u*c-d*w*c-x*l*f+a*w*f+d*l*g-a*u*g,N=e*A+n*C+s*T+r*B;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/N;return t[0]=A*F,t[1]=(w*f*r-u*g*r-w*s*p+n*g*p+u*s*m-n*f*m)*F,t[2]=(l*g*r-w*c*r+w*s*h-n*g*h-l*s*m+n*c*m)*F,t[3]=(u*c*r-l*f*r-u*s*h+n*f*h+l*s*p-n*c*p)*F,t[4]=C*F,t[5]=(d*g*r-x*f*r+x*s*p-e*g*p-d*s*m+e*f*m)*F,t[6]=(x*c*r-a*g*r-x*s*h+e*g*h+a*s*m-e*c*m)*F,t[7]=(a*f*r-d*c*r+d*s*h-e*f*h-a*s*p+e*c*p)*F,t[8]=T*F,t[9]=(x*u*r-d*w*r-x*n*p+e*w*p+d*n*m-e*u*m)*F,t[10]=(a*w*r-x*l*r+x*n*h-e*w*h-a*n*m+e*l*m)*F,t[11]=(d*l*r-a*u*r-d*n*h+e*u*h+a*n*p-e*l*p)*F,t[12]=B*F,t[13]=(d*w*s-x*u*s+x*n*f-e*w*f-d*n*g+e*u*g)*F,t[14]=(x*l*s-a*w*s-x*n*c+e*w*c+a*n*g-e*l*g)*F,t[15]=(a*u*s-d*l*s+d*n*c-e*u*c-a*n*f+e*l*f)*F,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,h=r*a,d=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,d*l+n,d*c-s*a,0,h*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,h=r+r,d=a+a,u=l+l,f=r*h,p=r*d,x=r*u,w=a*d,g=a*u,m=l*u,A=c*h,C=c*d,T=c*u,B=n.x,N=n.y,F=n.z;return s[0]=(1-(w+m))*B,s[1]=(p+T)*B,s[2]=(x-C)*B,s[3]=0,s[4]=(p-T)*N,s[5]=(1-(f+m))*N,s[6]=(g+A)*N,s[7]=0,s[8]=(x+C)*F,s[9]=(g-A)*F,s[10]=(1-(f+w))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Er.set(s[0],s[1],s[2]).length();const a=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);const h=1/r,d=1/a,u=1/l;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=d,xi.elements[5]*=d,xi.elements[6]*=d,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,a,l=Qi){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(l===Qi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===cl)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Qi){const c=this.elements,h=1/(e-t),d=1/(n-s),u=1/(a-r),f=(e+t)*h,p=(n+s)*d;let x,w;if(l===Qi)x=(a+r)*u,w=-2*u;else if(l===cl)x=r*u,w=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=w,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Er=new k,xi=new en,Hm=new k(0,0,0),Gm=new k(1,1,1),ms=new k,xa=new k,ii=new k,ou=new en,au=new jo;class zi{constructor(t=0,e=0,n=0,s=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vm=0;const lu=new k,Tr=new jo,Xi=new en,Ma=new k,Mo=new k,Wm=new k,Xm=new jo,cu=new k(1,0,0),hu=new k(0,1,0),du=new k(0,0,1),uu={type:"added"},qm={type:"removed"},Ar={type:"childadded",child:null},$l={type:"childremoved",child:null};class bn extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const t=new k,e=new zi,n=new jo,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new be}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Mo,Ma,this.up):Xi.lookAt(Ma,Mo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qm),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Xm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){const l=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){const c=[];for(const h in l){const d=l[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}bn.DEFAULT_UP=new k(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new k,qi=new k,Kl=new k,Yi=new k,Cr=new k,Rr=new k,fu=new k,Jl=new k,jl=new k,Ql=new k,tc=new tn,ec=new tn,nc=new tn;class li{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),qi.subVectors(n,e),Kl.subVectors(t,e);const a=Mi.dot(Mi),l=Mi.dot(qi),c=Mi.dot(Kl),h=qi.dot(qi),d=qi.dot(Kl),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(h*c-l*d)*f,x=(a*d-l*c)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(l,Yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),qi.subVectors(t,e),Mi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return li.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;Cr.subVectors(s,n),Rr.subVectors(r,n),Jl.subVectors(t,n);const c=Cr.dot(Jl),h=Rr.dot(Jl);if(c<=0&&h<=0)return e.copy(n);jl.subVectors(t,s);const d=Cr.dot(jl),u=Rr.dot(jl);if(d>=0&&u<=d)return e.copy(s);const f=c*u-d*h;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Cr,a);Ql.subVectors(t,r);const p=Cr.dot(Ql),x=Rr.dot(Ql);if(x>=0&&p<=x)return e.copy(r);const w=p*h-c*x;if(w<=0&&h>=0&&x<=0)return l=h/(h-x),e.copy(n).addScaledVector(Rr,l);const g=d*x-p*u;if(g<=0&&u-d>=0&&p-x>=0)return fu.subVectors(r,s),l=(u-d)/(u-d+(p-x)),e.copy(s).addScaledVector(fu,l);const m=1/(g+w+f);return a=w*m,l=f*m,e.copy(n).addScaledVector(Cr,a).addScaledVector(Rr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=qh(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ic(a,r,t+1/3),this.g=ic(a,r,t),this.b=ic(a,r,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Ye.fromWorkingColorSpace(Vn.copy(this),t),Math.round(Ce(Vn.r*255,0,255))*65536+Math.round(Ce(Vn.g*255,0,255))*256+Math.round(Ce(Vn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Vn.copy(this),e);const n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let c,h;const d=(l+a)/2;if(l===a)c=0,h=0;else{const u=a-l;switch(h=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Qe){Ye.fromWorkingColorSpace(Vn.copy(this),t);const e=Vn.r,n=Vn.g,s=Vn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(ya);const n=No(gs.h,ya.h,e),s=No(gs.s,ya.s,e),r=No(gs.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new ee;ee.NAMES=Xf;let Ym=0;class Us extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Wr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Gc,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(n.blending=this.blending),this.side!==Ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hc&&(n.blendSrc=this.blendSrc),this.blendDst!==Gc&&(n.blendDst=this.blendDst),this.blendEquation!==$s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ve extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Sn=new k,Sa=new dt;let Zm=0;class ei{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}}class qf extends ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yf extends ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ke extends ei{constructor(t,e,n){super(new Float32Array(t),e,n)}}let $m=0;const ui=new en,sc=new bn,Pr=new k,si=new ro,yo=new ro,In=new k;class gn extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?Yf:qf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];yo.setFromBufferAttribute(l),this.morphTargetsRelative?(In.addVectors(si.min,yo.min),si.expandByPoint(In),In.addVectors(si.max,yo.max),si.expandByPoint(In)):(si.expandByPoint(yo.min),si.expandByPoint(yo.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)In.fromBufferAttribute(l,h),c&&(Pr.fromBufferAttribute(t,h),In.add(Pr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let P=0;P<n.count;P++)l[P]=new k,c[P]=new k;const h=new k,d=new k,u=new k,f=new dt,p=new dt,x=new dt,w=new k,g=new k;function m(P,y,E){h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,y),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,E),d.sub(h),u.sub(h),p.sub(f),x.sub(f);const z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(w.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(z),l[P].add(w),l[y].add(w),l[E].add(w),c[P].add(g),c[y].add(g),c[E].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,y=A.length;P<y;++P){const E=A[P],z=E.start,et=E.count;for(let tt=z,ut=z+et;tt<ut;tt+=3)m(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const C=new k,T=new k,B=new k,N=new k;function F(P){B.fromBufferAttribute(s,P),N.copy(B);const y=l[P];C.copy(y),C.sub(B.multiplyScalar(B.dot(y))).normalize(),T.crossVectors(N,y);const z=T.dot(c[P])<0?-1:1;a.setXYZW(P,C.x,C.y,C.z,z)}for(let P=0,y=A.length;P<y;++P){const E=A[P],z=E.start,et=E.count;for(let tt=z,ut=z+et;tt<ut;tt+=3)F(t.getX(tt+0)),F(t.getX(tt+1)),F(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,l=new k,c=new k,h=new k,d=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){const x=t.getX(f+0),w=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,g),l.add(d),c.add(d),h.add(d),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(l,c){const h=l.array,d=l.itemSize,u=l.normalized,f=new h.constructor(c.length*d);let p=0,x=0;for(let w=0,g=c.length;w<g;w++){l.isInterleavedBufferAttribute?p=c[w]*l.data.stride+l.offset:p=c[w]*d;for(let m=0;m<d;m++)f[x++]=h[p++]}return new ei(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gn,n=this.index.array,s=this.attributes;for(const l in s){const c=s[l],h=t(c,n);e.setAttribute(l,h)}const r=this.morphAttributes;for(const l in r){const c=[],h=r[l];for(let d=0,u=h.length;d<u;d++){const f=h[d],p=t(f,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let u=0,f=h.length;u<f;u++){const p=h[u];d.push(p.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(e))}const r=t.morphAttributes;for(const h in r){const d=[],u=r[h];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,d=a.length;h<d;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pu=new en,Gs=new Ml,ba=new Qo,mu=new k,wa=new k,Ea=new k,Ta=new k,rc=new k,Aa=new k,gu=new k,Ca=new k;class rt extends bn{constructor(t=new gn,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){Aa.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const d=l[c],u=r[c];d!==0&&(rc.fromBufferAttribute(u,t),a?Aa.addScaledVector(rc,d):Aa.addScaledVector(rc.sub(e),d))}e.add(Aa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(ba.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ba,mu)===null||Gs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){const g=f[x],m=a[g.materialIndex],A=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,B=C;T<B;T+=3){const N=l.getX(T),F=l.getX(T+1),P=l.getX(T+2);s=Ra(this,m,t,n,h,d,u,N,F,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){const A=l.getX(g),C=l.getX(g+1),T=l.getX(g+2);s=Ra(this,a,t,n,h,d,u,A,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){const g=f[x],m=a[g.materialIndex],A=Math.max(g.start,p.start),C=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,B=C;T<B;T+=3){const N=T,F=T+1,P=T+2;s=Ra(this,m,t,n,h,d,u,N,F,P),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),w=Math.min(c.count,p.start+p.count);for(let g=x,m=w;g<m;g+=3){const A=g,C=g+1,T=g+2;s=Ra(this,a,t,n,h,d,u,A,C,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Km(i,t,e,n,s,r,a,l){let c;if(t.side===qn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Ps,l),c===null)return null;Ca.copy(l),Ca.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ca);return h<e.near||h>e.far?null:{distance:h,point:Ca.clone(),object:i}}function Ra(i,t,e,n,s,r,a,l,c,h){i.getVertexPosition(l,wa),i.getVertexPosition(c,Ea),i.getVertexPosition(h,Ta);const d=Km(i,t,e,n,wa,Ea,Ta,gu);if(d){const u=new k;li.getBarycoord(gu,wa,Ea,Ta,u),s&&(d.uv=li.getInterpolatedAttribute(s,l,c,h,u,new dt)),r&&(d.uv1=li.getInterpolatedAttribute(r,l,c,h,u,new dt)),a&&(d.normal=li.getInterpolatedAttribute(a,l,c,h,u,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:c,c:h,normal:new k,materialIndex:0};li.getNormal(wa,Ea,Ta,f.normal),d.face=f,d.barycoord=u}return d}class dr extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],d=[],u=[];let f=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(u,2));function x(w,g,m,A,C,T,B,N,F,P,y){const E=T/F,z=B/P,et=T/2,tt=B/2,ut=N/2,pt=F+1,lt=P+1;let Et=0,at=0;const kt=new k;for(let zt=0;zt<lt;zt++){const $t=zt*z-tt;for(let xe=0;xe<pt;xe++){const te=xe*E-et;kt[w]=te*A,kt[g]=$t*C,kt[m]=ut,h.push(kt.x,kt.y,kt.z),kt[w]=0,kt[g]=0,kt[m]=N>0?1:-1,d.push(kt.x,kt.y,kt.z),u.push(xe/F),u.push(1-zt/P),Et+=1}}for(let zt=0;zt<P;zt++)for(let $t=0;$t<F;$t++){const xe=f+$t+pt*zt,te=f+$t+pt*(zt+1),ct=f+($t+1)+pt*(zt+1),ft=f+($t+1)+pt*zt;c.push(xe,te,ft),c.push(te,ct,ft),at+=6}l.addGroup(p,at,y),p+=at,f+=Et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function to(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){const t={};for(let e=0;e<i.length;e++){const n=to(i[e]);for(const s in n)t[s]=n[s]}return t}function Jm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}const jm={clone:to,merge:Kn};var Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=to(t.uniforms),this.uniformsGroups=Jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $f extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new k,_u=new dt,vu=new dt;class ai extends $f{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Dr=-90,Lr=1;class eg extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ai(Dr,Lr,t,e);s.layers=this.layers,this.add(s);const r=new ai(Dr,Lr,t,e);r.layers=this.layers,this.add(r);const a=new ai(Dr,Lr,t,e);a.layers=this.layers,this.add(a);const l=new ai(Dr,Lr,t,e);l.layers=this.layers,this.add(l);const c=new ai(Dr,Lr,t,e);c.layers=this.layers,this.add(c);const h=new ai(Dr,Lr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(const h of e)this.remove(h);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,h,d]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Kf extends Yn{constructor(t=[],e=Jr,n,s,r,a,l,c,h,d){super(t,e,n,s,r,a,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ng extends cr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),r=new Ds({name:"CubemapFromEquirect",uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:As});r.uniforms.tEquirect.value=e;const a=new rt(s,r),l=e.minFilter;return e.minFilter===er&&(e.minFilter=Un),new eg(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ne extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ig={type:"move"};class oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const w of t.hand.values()){const g=e.getJointPose(w,n),m=this._getHandJoint(h,w);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&f>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $h{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new $h(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sg extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $n=new k;class hl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new hl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qo extends Us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ir;const So=new k,Ur=new k,Nr=new k,Fr=new dt,bo=new dt,Jf=new en,Pa=new k,wo=new k,Da=new k,xu=new dt,ac=new dt,Mu=new dt;class eo extends bn{constructor(t=new qo){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new gn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rg(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new hl(n,3,0,!1)),Ir.setAttribute("uv",new hl(n,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;La(Pa.set(-.5,-.5,0),Nr,a,Ur,s,r),La(wo.set(.5,-.5,0),Nr,a,Ur,s,r),La(Da.set(.5,.5,0),Nr,a,Ur,s,r),xu.set(0,0),ac.set(1,0),Mu.set(1,1);let l=t.ray.intersectTriangle(Pa,wo,Da,!1,So);if(l===null&&(La(wo.set(-.5,.5,0),Nr,a,Ur,s,r),ac.set(0,1),l=t.ray.intersectTriangle(Pa,Da,wo,!1,So),l===null))return;const c=t.ray.origin.distanceTo(So);c<t.near||c>t.far||e.push({distance:c,point:So.clone(),uv:li.getInterpolation(So,Pa,wo,Da,xu,ac,Mu,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(i,t,e,n,s,r){Fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*Fr.x-s*Fr.y,bo.y=s*Fr.x+r*Fr.y):bo.copy(Fr),i.copy(t),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Jf)}const lc=new k,og=new k,ag=new be;class Ys{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=lc.subVectors(n,e).cross(og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ag.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Qo,Ia=new k;class Kh{constructor(t=new Ys,e=new Ys,n=new Ys,s=new Ys,r=new Ys,a=new Ys){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi){const n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],w=s[10],g=s[11],m=s[12],A=s[13],C=s[14],T=s[15];if(n[0].setComponents(c-r,f-h,g-p,T-m).normalize(),n[1].setComponents(c+r,f+h,g+p,T+m).normalize(),n[2].setComponents(c+a,f+d,g+x,T+A).normalize(),n[3].setComponents(c-a,f-d,g-x,T-A).normalize(),n[4].setComponents(c-l,f-u,g-w,T-C).normalize(),e===Qi)n[5].setComponents(c+l,f+u,g+w,T+C).normalize();else if(e===cl)n[5].setComponents(l,u,w,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jh extends Us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const dl=new k,ul=new k,yu=new en,Eo=new Ml,Ua=new Qo,cc=new k,Su=new k;class jf extends bn{constructor(t=new gn,e=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)dl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=dl.distanceTo(ul);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;yu.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(yu);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let w=p,g=x-1;w<g;w+=h){const m=d.getX(w),A=d.getX(w+1),C=Na(this,t,Eo,c,m,A,w);C&&e.push(C)}if(this.isLineLoop){const w=d.getX(x-1),g=d.getX(p),m=Na(this,t,Eo,c,w,g,x-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=p,g=x-1;w<g;w+=h){const m=Na(this,t,Eo,c,w,w+1,w);m&&e.push(m)}if(this.isLineLoop){const w=Na(this,t,Eo,c,x-1,p,x-1);w&&e.push(w)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Na(i,t,e,n,s,r,a){const l=i.geometry.attributes.position;if(dl.fromBufferAttribute(l,s),ul.fromBufferAttribute(l,r),e.distanceSqToSegment(dl,ul,cc,Su)>n)return;cc.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(cc);if(!(h<t.near||h>t.far))return{distance:h,point:Su.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bu=new k,wu=new k;class lg extends jf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bu.fromBufferAttribute(e,s),wu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bu.distanceTo(wu);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cg extends jf{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class fl extends Us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eu=new en,Th=new Ml,Fa=new Qo,ka=new k;class Ah extends bn{constructor(t=new gn,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Eu.copy(s).invert(),Th.copy(t.ray).applyMatrix4(Eu);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,w=p;x<w;x++){const g=h.getX(x);ka.fromBufferAttribute(u,g),Tu(ka,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,w=p;x<w;x++)ka.fromBufferAttribute(u,x),Tu(ka,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Tu(i,t,e,n,s,r,a){const l=Th.distanceSqToPoint(i);if(l<e){const c=new k;Th.closestPointToPoint(i,c),c.applyMatrix4(n);const h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ss extends Yn{constructor(t,e,n,s,r,a,l,c,h){super(t,e,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qf extends Yn{constructor(t,e,n=lr,s,r,a,l=Ri,c=Ri,h,d=Go){if(d!==Go&&d!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,l,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new dt:new k);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,s=[],r=[],a=[],l=new k,c=new en;for(let p=0;p<=t;p++){const x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let h=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const x=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jh extends Bi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*d-p*u+this.aX,h=f*u+p*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hg extends jh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qh(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,h){s(a,l,h*(l-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,h,d,u){let f=(a-r)/h-(l-r)/(h+d)+(l-a)/d,p=(l-a)/d-(c-a)/(d+u)+(c-l)/u;f*=d,p*=d,s(a,l,f,p)},calc:function(r){const a=r*r,l=a*r;return i+t*r+e*a+n*l}}}const Oa=new k,hc=new Qh,dc=new Qh,uc=new Qh;class dg extends Bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,d;this.closed||l>0?h=s[(l-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),h=Oa);const u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(h.distanceToSquared(u),p),w=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);w<1e-4&&(w=1),x<1e-4&&(x=w),g<1e-4&&(g=w),hc.initNonuniformCatmullRom(h.x,u.x,f.x,d.x,x,w,g),dc.initNonuniformCatmullRom(h.y,u.y,f.y,d.y,x,w,g),uc.initNonuniformCatmullRom(h.z,u.z,f.z,d.z,x,w,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(h.x,u.x,f.x,d.x,this.tension),dc.initCatmullRom(h.y,u.y,f.y,d.y,this.tension),uc.initCatmullRom(h.z,u.z,f.z,d.z,this.tension));return n.set(hc.calc(c),dc.calc(c),uc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Au(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function ug(i,t){const e=1-i;return e*e*t}function fg(i,t){return 2*(1-i)*i*t}function pg(i,t){return i*i*t}function Fo(i,t,e,n){return ug(i,t)+fg(i,e)+pg(i,n)}function mg(i,t){const e=1-i;return e*e*e*t}function gg(i,t){const e=1-i;return 3*e*e*i*t}function _g(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function ko(i,t,e,n,s){return mg(i,t)+gg(i,e)+_g(i,n)+vg(i,s)}class t0 extends Bi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ko(t,s.x,r.x,a.x,l.x),ko(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xg extends Bi{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ko(t,s.x,r.x,a.x,l.x),ko(t,s.y,r.y,a.y,l.y),ko(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class e0 extends Bi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mg extends Bi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class n0 extends Bi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(t,s.x,r.x,a.x),Fo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yg extends Bi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fo(t,s.x,r.x,a.x),Fo(t,s.y,r.y,a.y),Fo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class i0 extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],h=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Au(l,c.x,h.x,d.x,u.x),Au(l,c.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var Ch=Object.freeze({__proto__:null,ArcCurve:hg,CatmullRomCurve3:dg,CubicBezierCurve:t0,CubicBezierCurve3:xg,EllipseCurve:jh,LineCurve:e0,LineCurve3:Mg,QuadraticBezierCurve:n0,QuadraticBezierCurve3:yg,SplineCurve:i0});class Sg extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ch[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,l=this.curves[r],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){const d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ch[s.type]().fromJSON(s))}return this}}class Rh extends Sg{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new e0(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new n0(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const l=new t0(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new i0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){const h=new jh(t,e,n,s,r,a,l,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ks extends gn{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);const r=[],a=[],l=[],c=[],h=[],d=1/e,u=new k,f=new dt,p=new k,x=new k,w=new k;let g=0,m=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,w.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=w.x,p.y+=w.y,p.z+=w.z,p.normalize(),c.push(p.x,p.y,p.z),w.copy(x)}for(let A=0;A<=e;A++){const C=n+A*d*s,T=Math.sin(C),B=Math.cos(C);for(let N=0;N<=t.length-1;N++){u.x=t[N].x*T,u.y=t[N].y,u.z=t[N].x*B,a.push(u.x,u.y,u.z),f.x=A/e,f.y=N/(t.length-1),l.push(f.x,f.y);const F=c[3*N+0]*T,P=c[3*N+1],y=c[3*N+0]*B;h.push(F,P,y)}}for(let A=0;A<e;A++)for(let C=0;C<t.length-1;C++){const T=C+A*t.length,B=T,N=T+t.length,F=T+t.length+1,P=T+1;r.push(B,N,P),r.push(F,P,N)}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(l,2)),this.setAttribute("normal",new ke(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.points,t.segments,t.phiStart,t.phiLength)}}class pl extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],c=[],h=new k,d=new dt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class On extends gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let x=0;const w=[],g=n/2;let m=0;A(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function A(){const T=new k,B=new k;let N=0;const F=(e-t)/n;for(let P=0;P<=r;P++){const y=[],E=P/r,z=E*(e-t)+t;for(let et=0;et<=s;et++){const tt=et/s,ut=tt*c+l,pt=Math.sin(ut),lt=Math.cos(ut);B.x=z*pt,B.y=-E*n+g,B.z=z*lt,u.push(B.x,B.y,B.z),T.set(pt,F,lt).normalize(),f.push(T.x,T.y,T.z),p.push(tt,1-E),y.push(x++)}w.push(y)}for(let P=0;P<s;P++)for(let y=0;y<r;y++){const E=w[y][P],z=w[y+1][P],et=w[y+1][P+1],tt=w[y][P+1];(t>0||y!==0)&&(d.push(E,z,tt),N+=3),(e>0||y!==r-1)&&(d.push(z,et,tt),N+=3)}h.addGroup(m,N,0),m+=N}function C(T){const B=x,N=new dt,F=new k;let P=0;const y=T===!0?t:e,E=T===!0?1:-1;for(let et=1;et<=s;et++)u.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),x++;const z=x;for(let et=0;et<=s;et++){const ut=et/s*c+l,pt=Math.cos(ut),lt=Math.sin(ut);F.x=y*lt,F.y=g*E,F.z=y*pt,u.push(F.x,F.y,F.z),f.push(0,E,0),N.x=pt*.5+.5,N.y=lt*.5*E+.5,p.push(N.x,N.y),x++}for(let et=0;et<s;et++){const tt=B+et,ut=z+et;T===!0?d.push(ut,ut+1,tt):d.push(ut+1,ut,tt),P+=3}h.addGroup(m,P,T===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ii extends On{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new Ii(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class td extends gn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];l(s),h(n),d(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(A){const C=new k,T=new k,B=new k;for(let N=0;N<e.length;N+=3)p(e[N+0],C),p(e[N+1],T),p(e[N+2],B),c(C,T,B,A)}function c(A,C,T,B){const N=B+1,F=[];for(let P=0;P<=N;P++){F[P]=[];const y=A.clone().lerp(T,P/N),E=C.clone().lerp(T,P/N),z=N-P;for(let et=0;et<=z;et++)et===0&&P===N?F[P][et]=y:F[P][et]=y.clone().lerp(E,et/z)}for(let P=0;P<N;P++)for(let y=0;y<2*(N-P)-1;y++){const E=Math.floor(y/2);y%2===0?(f(F[P][E+1]),f(F[P+1][E]),f(F[P][E])):(f(F[P][E+1]),f(F[P+1][E+1]),f(F[P+1][E]))}}function h(A){const C=new k;for(let T=0;T<r.length;T+=3)C.x=r[T+0],C.y=r[T+1],C.z=r[T+2],C.normalize().multiplyScalar(A),r[T+0]=C.x,r[T+1]=C.y,r[T+2]=C.z}function d(){const A=new k;for(let C=0;C<r.length;C+=3){A.x=r[C+0],A.y=r[C+1],A.z=r[C+2];const T=g(A)/2/Math.PI+.5,B=m(A)/Math.PI+.5;a.push(T,1-B)}x(),u()}function u(){for(let A=0;A<a.length;A+=6){const C=a[A+0],T=a[A+2],B=a[A+4],N=Math.max(C,T,B),F=Math.min(C,T,B);N>.9&&F<.1&&(C<.2&&(a[A+0]+=1),T<.2&&(a[A+2]+=1),B<.2&&(a[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function p(A,C){const T=A*3;C.x=t[T+0],C.y=t[T+1],C.z=t[T+2]}function x(){const A=new k,C=new k,T=new k,B=new k,N=new dt,F=new dt,P=new dt;for(let y=0,E=0;y<r.length;y+=9,E+=6){A.set(r[y+0],r[y+1],r[y+2]),C.set(r[y+3],r[y+4],r[y+5]),T.set(r[y+6],r[y+7],r[y+8]),N.set(a[E+0],a[E+1]),F.set(a[E+2],a[E+3]),P.set(a[E+4],a[E+5]),B.copy(A).add(C).add(T).divideScalar(3);const z=g(B);w(N,E+0,A,z),w(F,E+2,C,z),w(P,E+4,T,z)}}function w(A,C,T,B){B<0&&A.x===1&&(a[C]=A.x-1),T.x===0&&T.z===0&&(a[C]=B/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new td(t.vertices,t.indices,t.radius,t.details)}}class oi extends td{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oi(t.radius,t.detail)}}const za=new k,Ba=new k,fc=new k,Ha=new li;class s0 extends gn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Xr*e),a=t.getIndex(),l=t.getAttribute("position"),c=a?a.count:l.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),f={},p=[];for(let x=0;x<c;x+=3){a?(h[0]=a.getX(x),h[1]=a.getX(x+1),h[2]=a.getX(x+2)):(h[0]=x,h[1]=x+1,h[2]=x+2);const{a:w,b:g,c:m}=Ha;if(w.fromBufferAttribute(l,h[0]),g.fromBufferAttribute(l,h[1]),m.fromBufferAttribute(l,h[2]),Ha.getNormal(fc),u[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let A=0;A<3;A++){const C=(A+1)%3,T=u[A],B=u[C],N=Ha[d[A]],F=Ha[d[C]],P=`${T}_${B}`,y=`${B}_${T}`;y in f&&f[y]?(fc.dot(f[y].normal)<=r&&(p.push(N.x,N.y,N.z),p.push(F.x,F.y,F.z)),f[y]=null):P in f||(f[P]={index0:h[A],index1:h[C],normal:fc.clone()})}}for(const x in f)if(f[x]){const{index0:w,index1:g}=f[x];za.fromBufferAttribute(l,w),Ba.fromBufferAttribute(l,g),p.push(za.x,za.y,za.z),p.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new ke(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Js extends Rh{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Rh().fromJSON(s))}return this}}function bg(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=r0(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let l,c,h;if(n&&(r=Cg(i,t,r,e)),i.length>80*e){l=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const p=i[f],x=i[f+1];p<l&&(l=p),x<c&&(c=x),p>d&&(d=p),x>u&&(u=x)}h=Math.max(d-l,u-c),h=h!==0?32767/h:0}return Yo(r,a,e,l,c,h,0),a}function r0(i,t,e,n,s){let r;if(s===zg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Cu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Cu(a/n|0,i[a],i[a+1],r);return r&&no(r,r.next)&&($o(r),r=r.next),r}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||mn(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ig(i,n,s,r);let l=i;for(;i.prev!==i.next;){const c=i.prev,h=i.next;if(r?Eg(i,n,s,r):wg(i)){t.push(c.i,i.i,h.i),$o(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Tg(hr(i),t),Yo(i,t,e,n,s,r,2)):a===2&&Ag(i,t,e,n,s,r):Yo(hr(i),t,e,n,s,r,1);break}}}function wg(i){const t=i.prev,e=i,n=i.next;if(mn(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,h=n.y,d=Math.min(s,r,a),u=Math.min(l,c,h),f=Math.max(s,r,a),p=Math.max(l,c,h);let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=f&&x.y>=u&&x.y<=p&&Ro(s,l,r,c,a,h,x.x,x.y)&&mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Eg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(mn(s,r,a)>=0)return!1;const l=s.x,c=r.x,h=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(l,c,h),x=Math.min(d,u,f),w=Math.max(l,c,h),g=Math.max(d,u,f),m=Ph(p,x,t,e,n),A=Ph(w,g,t,e,n);let C=i.prevZ,T=i.nextZ;for(;C&&C.z>=m&&T&&T.z<=A;){if(C.x>=p&&C.x<=w&&C.y>=x&&C.y<=g&&C!==s&&C!==a&&Ro(l,d,c,u,h,f,C.x,C.y)&&mn(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=p&&T.x<=w&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Ro(l,d,c,u,h,f,T.x,T.y)&&mn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=m;){if(C.x>=p&&C.x<=w&&C.y>=x&&C.y<=g&&C!==s&&C!==a&&Ro(l,d,c,u,h,f,C.x,C.y)&&mn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=A;){if(T.x>=p&&T.x<=w&&T.y>=x&&T.y<=g&&T!==s&&T!==a&&Ro(l,d,c,u,h,f,T.x,T.y)&&mn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Tg(i,t){let e=i;do{const n=e.prev,s=e.next.next;!no(n,s)&&a0(n,e,e.next,s)&&Zo(n,s)&&Zo(s,n)&&(t.push(n.i,e.i,s.i),$o(e),$o(e.next),e=i=s),e=e.next}while(e!==i);return hr(e)}function Ag(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Fg(a,l)){let c=l0(a,l);a=hr(a,a.next),c=hr(c,c.next),Yo(a,t,e,n,s,r,0),Yo(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Cg(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=r0(i,l,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Ng(h))}s.sort(Rg);for(let r=0;r<s.length;r++)e=Pg(s[r],e);return e}function Rg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Pg(i,t){const e=Dg(i,t);if(!e)return t;const n=l0(e,i);return hr(n,n.next),hr(e,e.next)}function Dg(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(no(i,e))return e;do{if(no(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const l=a,c=a.x,h=a.y;let d=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&o0(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Zo(e,i)&&(u<d||u===d&&(e.x>a.x||e.x===a.x&&Lg(a,e)))&&(a=e,d=u)}e=e.next}while(e!==l);return a}function Lg(i,t){return mn(i.prev,i,t.prev)<0&&mn(t.next,i,i.next)<0}function Ig(i,t,e,n){let s=i;do s.z===0&&(s.z=Ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ug(s)}function Ug(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function o0(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Ro(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&o0(i,t,e,n,s,r,a,l)}function Fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kg(i,t)&&(Zo(i,t)&&Zo(t,i)&&Og(i,t)&&(mn(i.prev,i,t.prev)||mn(i,t.prev,t))||no(i,t)&&mn(i.prev,i,i.next)>0&&mn(t.prev,t,t.next)>0)}function mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function a0(i,t,e,n){const s=Va(mn(i,t,e)),r=Va(mn(i,t,n)),a=Va(mn(e,n,i)),l=Va(mn(e,n,t));return!!(s!==r&&a!==l||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||a===0&&Ga(e,i,n)||l===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Va(i){return i>0?1:i<0?-1:0}function kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&a0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zo(i,t){return mn(i.prev,i,i.next)<0?mn(i,t,i.next)>=0&&mn(i,i.prev,t)>=0:mn(i,t,i.prev)<0||mn(i,i.next,t)<0}function Og(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function l0(i,t){const e=Dh(i.i,i.x,i.y),n=Dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){const s=Dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Bg{static triangulate(t,e,n=2){return bg(t,e,n)}}class Rs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Rs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ru(t),Pu(n,t);let a=t.length;e.forEach(Ru);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Pu(n,e[c]);const l=Bg.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}}function Ru(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Br extends gn{constructor(t=new Js([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];a(h)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function a(l){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Hg;let C,T=!1,B,N,F,P;m&&(C=m.getSpacedPoints(d),T=!0,f=!1,B=m.computeFrenetFrames(d,!1),N=new k,F=new k,P=new k),f||(g=0,p=0,x=0,w=0);const y=l.extractPoints(h);let E=y.shape;const z=y.holes;if(!Rs.isClockWise(E)){E=E.reverse();for(let _t=0,xt=z.length;_t<xt;_t++){const gt=z[_t];Rs.isClockWise(gt)&&(z[_t]=gt.reverse())}}function tt(_t){const gt=10000000000000001e-36;let Lt=_t[0];for(let st=1;st<=_t.length;st++){const I=st%_t.length,_=_t[I],o=_.x-Lt.x,b=_.y-Lt.y,S=o*o+b*b,L=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(Lt.x),Math.abs(Lt.y)),W=gt*L*L;if(S<=W){_t.splice(I,1),st--;continue}Lt=_}}tt(E),z.forEach(tt);const ut=z.length,pt=E;for(let _t=0;_t<ut;_t++){const xt=z[_t];E=E.concat(xt)}function lt(_t,xt,gt){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(xt,gt)}const Et=E.length;function at(_t,xt,gt){let Lt,st,I;const _=_t.x-xt.x,o=_t.y-xt.y,b=gt.x-_t.x,S=gt.y-_t.y,L=_*_+o*o,W=_*S-o*b;if(Math.abs(W)>Number.EPSILON){const X=Math.sqrt(L),K=Math.sqrt(b*b+S*S),Tt=xt.x-o/X,Q=xt.y+_/X,Mt=gt.x-S/K,Zt=gt.y+b/K,Ft=((Mt-Tt)*S-(Zt-Q)*b)/(_*S-o*b);Lt=Tt+_*Ft-_t.x,st=Q+o*Ft-_t.y;const yt=Lt*Lt+st*st;if(yt<=2)return new dt(Lt,st);I=Math.sqrt(yt/2)}else{let X=!1;_>Number.EPSILON?b>Number.EPSILON&&(X=!0):_<-Number.EPSILON?b<-Number.EPSILON&&(X=!0):Math.sign(o)===Math.sign(S)&&(X=!0),X?(Lt=-o,st=_,I=Math.sqrt(L)):(Lt=_,st=o,I=Math.sqrt(L/2))}return new dt(Lt/I,st/I)}const kt=[];for(let _t=0,xt=pt.length,gt=xt-1,Lt=_t+1;_t<xt;_t++,gt++,Lt++)gt===xt&&(gt=0),Lt===xt&&(Lt=0),kt[_t]=at(pt[_t],pt[gt],pt[Lt]);const zt=[];let $t,xe=kt.concat();for(let _t=0,xt=ut;_t<xt;_t++){const gt=z[_t];$t=[];for(let Lt=0,st=gt.length,I=st-1,_=Lt+1;Lt<st;Lt++,I++,_++)I===st&&(I=0),_===st&&(_=0),$t[Lt]=at(gt[Lt],gt[I],gt[_]);zt.push($t),xe=xe.concat($t)}const te=[],ct=[];for(let _t=0;_t<g;_t++){const xt=_t/g,gt=p*Math.cos(xt*Math.PI/2),Lt=x*Math.sin(xt*Math.PI/2)+w;for(let st=0,I=pt.length;st<I;st++){const _=lt(pt[st],kt[st],Lt);Oe(_.x,_.y,-gt),xt==0&&te.push(_)}for(let st=0,I=ut;st<I;st++){const _=z[st];$t=zt[st];const o=[];for(let b=0,S=_.length;b<S;b++){const L=lt(_[b],$t[b],Lt);Oe(L.x,L.y,-gt),xt==0&&o.push(L)}xt==0&&ct.push(o)}}const ft=Rs.triangulateShape(te,ct),Bt=ft.length,Ot=x+w;for(let _t=0;_t<Et;_t++){const xt=f?lt(E[_t],xe[_t],Ot):E[_t];T?(F.copy(B.normals[0]).multiplyScalar(xt.x),N.copy(B.binormals[0]).multiplyScalar(xt.y),P.copy(C[0]).add(F).add(N),Oe(P.x,P.y,P.z)):Oe(xt.x,xt.y,0)}for(let _t=1;_t<=d;_t++)for(let xt=0;xt<Et;xt++){const gt=f?lt(E[xt],xe[xt],Ot):E[xt];T?(F.copy(B.normals[_t]).multiplyScalar(gt.x),N.copy(B.binormals[_t]).multiplyScalar(gt.y),P.copy(C[_t]).add(F).add(N),Oe(P.x,P.y,P.z)):Oe(gt.x,gt.y,u/d*_t)}for(let _t=g-1;_t>=0;_t--){const xt=_t/g,gt=p*Math.cos(xt*Math.PI/2),Lt=x*Math.sin(xt*Math.PI/2)+w;for(let st=0,I=pt.length;st<I;st++){const _=lt(pt[st],kt[st],Lt);Oe(_.x,_.y,u+gt)}for(let st=0,I=z.length;st<I;st++){const _=z[st];$t=zt[st];for(let o=0,b=_.length;o<b;o++){const S=lt(_[o],$t[o],Lt);T?Oe(S.x,S.y+C[d-1].y,C[d-1].x+gt):Oe(S.x,S.y,u+gt)}}}ae(),Le();function ae(){const _t=s.length/3;if(f){let xt=0,gt=Et*xt;for(let Lt=0;Lt<Bt;Lt++){const st=ft[Lt];Ge(st[2]+gt,st[1]+gt,st[0]+gt)}xt=d+g*2,gt=Et*xt;for(let Lt=0;Lt<Bt;Lt++){const st=ft[Lt];Ge(st[0]+gt,st[1]+gt,st[2]+gt)}}else{for(let xt=0;xt<Bt;xt++){const gt=ft[xt];Ge(gt[2],gt[1],gt[0])}for(let xt=0;xt<Bt;xt++){const gt=ft[xt];Ge(gt[0]+Et*d,gt[1]+Et*d,gt[2]+Et*d)}}n.addGroup(_t,s.length/3-_t,0)}function Le(){const _t=s.length/3;let xt=0;ce(pt,xt),xt+=pt.length;for(let gt=0,Lt=z.length;gt<Lt;gt++){const st=z[gt];ce(st,xt),xt+=st.length}n.addGroup(_t,s.length/3-_t,1)}function ce(_t,xt){let gt=_t.length;for(;--gt>=0;){const Lt=gt;let st=gt-1;st<0&&(st=_t.length-1);for(let I=0,_=d+g*2;I<_;I++){const o=Et*I,b=Et*(I+1),S=xt+Lt+o,L=xt+st+o,W=xt+st+b,X=xt+Lt+b;Se(S,L,W,X)}}}function Oe(_t,xt,gt){c.push(_t),c.push(xt),c.push(gt)}function Ge(_t,xt,gt){H(_t),H(xt),H(gt);const Lt=s.length/3,st=A.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);nn(st[0]),nn(st[1]),nn(st[2])}function Se(_t,xt,gt,Lt){H(_t),H(xt),H(Lt),H(xt),H(gt),H(Lt);const st=s.length/3,I=A.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);nn(I[0]),nn(I[1]),nn(I[3]),nn(I[1]),nn(I[2]),nn(I[3])}function H(_t){s.push(c[_t*3+0]),s.push(c[_t*3+1]),s.push(c[_t*3+2])}function nn(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];n.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ch[s.type]().fromJSON(s)),new Br(n,t.options)}}const Hg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new dt(r,a),new dt(l,c),new dt(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],w=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(l-d)<Math.abs(a-h)?[new dt(a,1-c),new dt(h,1-u),new dt(f,1-x),new dt(w,1-m)]:[new dt(l,1-c),new dt(d,1-u),new dt(p,1-x),new dt(g,1-m)]}};function Gg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fn extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,d=c+1,u=t/l,f=e/c,p=[],x=[],w=[],g=[];for(let m=0;m<d;m++){const A=m*f-a;for(let C=0;C<h;C++){const T=C*u-r;x.push(T,-A,0),w.push(0,0,1),g.push(C/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<l;A++){const C=A+h*m,T=A+h*(m+1),B=A+1+h*(m+1),N=A+1+h*m;p.push(C,T,N),p.push(T,B,N)}this.setIndex(p),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(w,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ta extends gn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const l=[],c=[],h=[],d=[];let u=t;const f=(e-t)/s,p=new k,x=new dt;for(let w=0;w<=s;w++){for(let g=0;g<=n;g++){const m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,d.push(x.x,x.y)}u+=f}for(let w=0;w<s;w++){const g=w*(n+1);for(let m=0;m<n;m++){const A=m+g,C=A,T=A+n+1,B=A+n+2,N=A+1;l.push(C,T,N),l.push(T,B,N)}}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ed extends gn{constructor(t=new Js([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(l,c,d),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function h(d){const u=s.length/3,f=d.extractPoints(e);let p=f.shape;const x=f.holes;Rs.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){const A=x[g];Rs.isClockWise(A)===!0&&(x[g]=A.reverse())}const w=Rs.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){const A=x[g];p=p.concat(A)}for(let g=0,m=p.length;g<m;g++){const A=p[g];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let g=0,m=w.length;g<m;g++){const A=w[g],C=A[0]+u,T=A[1]+u,B=A[2]+u;n.push(C,T,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Vg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new ed(n,t.curveSegments)}}function Vg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Je extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+l,Math.PI);let h=0;const d=[],u=new k,f=new k,p=[],x=[],w=[],g=[];for(let m=0;m<=n;m++){const A=[],C=m/n;let T=0;m===0&&a===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let B=0;B<=e;B++){const N=B/e;u.x=-t*Math.cos(s+N*r)*Math.sin(a+C*l),u.y=t*Math.cos(a+C*l),u.z=t*Math.sin(s+N*r)*Math.sin(a+C*l),x.push(u.x,u.y,u.z),f.copy(u).normalize(),w.push(f.x,f.y,f.z),g.push(N+T,1-C),A.push(h++)}d.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const C=d[m][A+1],T=d[m][A],B=d[m+1][A],N=d[m+1][A+1];(m!==0||a>0)&&p.push(C,T,N),(m!==n-1||c<Math.PI)&&p.push(T,B,N)}this.setIndex(p),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(w,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],l=[],c=[],h=[],d=new k,u=new k,f=new k;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){const w=x/s*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(w),u.y=(t+e*Math.cos(g))*Math.sin(w),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(x/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){const w=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,A=(s+1)*p+x;a.push(w,g,A),a.push(g,m,A)}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $i extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hf,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wg extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xg extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Du={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class qg{constructor(t,e,n){const s=this;let r=!1,a=0,l=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=h.length;u<f;u+=2){const p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null}}}const Yg=new qg;class nd{constructor(t){this.manager=t!==void 0?t:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}nd.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zg extends nd{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Du.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const l=Xo("img");function c(){d(),Du.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){d(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){l.removeEventListener("load",c,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(t),l.src=t,l}}class $g extends nd{constructor(t){super(t)}load(t,e,n,s){const r=new Yn,a=new Zg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class id extends bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kg extends id{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pc=new en,Lu=new k,Iu=new k;class c0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kh,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Uu=new en,To=new k,mc=new k;class Jg extends c0{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),To.setFromMatrixPosition(t.matrixWorld),n.position.copy(To),mc.copy(n.position),mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mc),n.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),Uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu)}}class jg extends id{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class h0 extends $f{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qg extends c0{constructor(){super(new h0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class t1 extends id{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Qg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class e1 extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Nu=new en;class n1{constructor(t,e,n=0,s=1/0){this.ray=new Ml(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(t,e=!0,n=[]){return Lh(t,this,n,e),n.sort(Fu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lh(t[s],this,n,e);return n.sort(Fu),n}}function Fu(i,t){return i.distance-t.distance}function Lh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,l=r.length;a<l;a++)Lh(r[a],t,e,!0)}}function ku(i,t,e,n){const s=i1(n);switch(e){case Uf:return i*t;case Ff:return i*t;case kf:return i*t*2;case Of:return i*t/s.components*s.byteLength;case Vh:return i*t/s.components*s.byteLength;case zf:return i*t*2/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case Nf:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Xh:return i*t*4/s.components*s.byteLength;case Qa:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:case nh:return Math.max(i,16)*Math.max(t,8)/4;case Qc:case eh:return Math.max(i,8)*Math.max(t,8)/2;case ih:case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case il:case Mh:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bf:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i1(i){switch(i){case is:case Df:return{byteLength:1,components:1};case Bo:case Lf:case Jo:return{byteLength:2,components:1};case Hh:case Gh:return{byteLength:2,components:4};case lr:case Bh:case ji:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s1(i){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){const x=u[f],w=u[p];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++f,u[f]=w)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){const w=u[p];i.bufferSubData(h,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:a}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,a1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,u1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,p1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,R1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",F1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n2=`PhysicalMaterial material;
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
#endif`,i2=`struct PhysicalMaterial {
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
}`,s2=`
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
#endif`,r2=`#if defined( RE_IndirectDiffuse )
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
#endif`,o2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p2=`#if defined( USE_POINTS_UV )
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
#endif`,m2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M2=`#ifdef USE_MORPHTARGETS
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
#endif`,y2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A2=`#ifdef USE_NORMALMAP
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
#endif`,C2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V2=`float getShadowMask() {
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
}`,W2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X2=`#ifdef USE_SKINNING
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
#endif`,q2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y2=`#ifdef USE_SKINNING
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
#endif`,Z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,x_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,T_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,D_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,k_=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:r1,alphahash_pars_fragment:o1,alphamap_fragment:a1,alphamap_pars_fragment:l1,alphatest_fragment:c1,alphatest_pars_fragment:h1,aomap_fragment:d1,aomap_pars_fragment:u1,batching_pars_vertex:f1,batching_vertex:p1,begin_vertex:m1,beginnormal_vertex:g1,bsdfs:_1,iridescence_fragment:v1,bumpmap_pars_fragment:x1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:b1,color_fragment:w1,color_pars_fragment:E1,color_pars_vertex:T1,color_vertex:A1,common:C1,cube_uv_reflection_fragment:R1,defaultnormal_vertex:P1,displacementmap_pars_vertex:D1,displacementmap_vertex:L1,emissivemap_fragment:I1,emissivemap_pars_fragment:U1,colorspace_fragment:N1,colorspace_pars_fragment:F1,envmap_fragment:k1,envmap_common_pars_fragment:O1,envmap_pars_fragment:z1,envmap_pars_vertex:B1,envmap_physical_pars_fragment:J1,envmap_vertex:H1,fog_vertex:G1,fog_pars_vertex:V1,fog_fragment:W1,fog_pars_fragment:X1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:$1,lights_pars_begin:K1,lights_toon_fragment:j1,lights_toon_pars_fragment:Q1,lights_phong_fragment:t2,lights_phong_pars_fragment:e2,lights_physical_fragment:n2,lights_physical_pars_fragment:i2,lights_fragment_begin:s2,lights_fragment_maps:r2,lights_fragment_end:o2,logdepthbuf_fragment:a2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:h2,map_fragment:d2,map_pars_fragment:u2,map_particle_fragment:f2,map_particle_pars_fragment:p2,metalnessmap_fragment:m2,metalnessmap_pars_fragment:g2,morphinstance_vertex:_2,morphcolor_vertex:v2,morphnormal_vertex:x2,morphtarget_pars_vertex:M2,morphtarget_vertex:y2,normal_fragment_begin:S2,normal_fragment_maps:b2,normal_pars_fragment:w2,normal_pars_vertex:E2,normal_vertex:T2,normalmap_pars_fragment:A2,clearcoat_normal_fragment_begin:C2,clearcoat_normal_fragment_maps:R2,clearcoat_pars_fragment:P2,iridescence_pars_fragment:D2,opaque_fragment:L2,packing:I2,premultiplied_alpha_fragment:U2,project_vertex:N2,dithering_fragment:F2,dithering_pars_fragment:k2,roughnessmap_fragment:O2,roughnessmap_pars_fragment:z2,shadowmap_pars_fragment:B2,shadowmap_pars_vertex:H2,shadowmap_vertex:G2,shadowmask_pars_fragment:V2,skinbase_vertex:W2,skinning_pars_vertex:X2,skinning_vertex:q2,skinnormal_vertex:Y2,specularmap_fragment:Z2,specularmap_pars_fragment:$2,tonemapping_fragment:K2,tonemapping_pars_fragment:J2,transmission_fragment:j2,transmission_pars_fragment:Q2,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:h_,depth_frag:d_,distanceRGBA_vert:u_,distanceRGBA_frag:f_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:__,meshbasic_vert:v_,meshbasic_frag:x_,meshlambert_vert:M_,meshlambert_frag:y_,meshmatcap_vert:S_,meshmatcap_frag:b_,meshnormal_vert:w_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:A_,meshphysical_vert:C_,meshphysical_frag:R_,meshtoon_vert:P_,meshtoon_frag:D_,points_vert:L_,points_frag:I_,shadow_vert:U_,shadow_frag:N_,sprite_vert:F_,sprite_frag:k_},Vt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ui={basic:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Kn([Vt.points,Vt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Kn([Vt.common,Vt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Kn([Vt.sprite,Vt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:Kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:Kn([Vt.lights,Vt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ui.physical={uniforms:Kn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};const Wa={r:0,b:0,g:0},Ws=new zi,O_=new en;function z_(i,t,e,n,s,r,a){const l=new ee(0);let c=r===!0?0:1,h,d,u=null,f=0,p=null;function x(C){let T=C.isScene===!0?C.background:null;return T&&T.isTexture&&(T=(C.backgroundBlurriness>0?e:t).get(T)),T}function w(C){let T=!1;const B=x(C);B===null?m(l,c):B&&B.isColor&&(m(B,1),T=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,T){const B=x(T);B&&(B.isCubeTexture||B.mapping===xl)?(d===void 0&&(d=new rt(new dr(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:to(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ws.copy(T.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),d.material.uniforms.envMap.value=B,d.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Ws)),d.material.toneMapped=Ye.getTransfer(B.colorSpace)!==je,(u!==B||f!==B.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=B,f=B.version,p=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)):B&&B.isTexture&&(h===void 0&&(h=new rt(new fn(2,2),new Ds({name:"BackgroundMaterial",uniforms:to(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=B,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(B.colorSpace)!==je,B.matrixAutoUpdate===!0&&B.updateMatrix(),h.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||f!==B.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=B,f=B.version,p=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function m(C,T){C.getRGB(Wa,Zf(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,T,a)}function A(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,T=1){l.set(C),c=T,m(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,m(l,c)},render:w,addToRenderList:g,dispose:A}}function B_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function l(E,z,et,tt,ut){let pt=!1;const lt=u(tt,et,z);r!==lt&&(r=lt,h(r.object)),pt=p(E,tt,et,ut),pt&&x(E,tt,et,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(pt||a)&&(a=!1,T(E,z,et,tt),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function c(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function d(E){return i.deleteVertexArray(E)}function u(E,z,et){const tt=et.wireframe===!0;let ut=n[E.id];ut===void 0&&(ut={},n[E.id]=ut);let pt=ut[z.id];pt===void 0&&(pt={},ut[z.id]=pt);let lt=pt[tt];return lt===void 0&&(lt=f(c()),pt[tt]=lt),lt}function f(E){const z=[],et=[],tt=[];for(let ut=0;ut<e;ut++)z[ut]=0,et[ut]=0,tt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:et,attributeDivisors:tt,object:E,attributes:{},index:null}}function p(E,z,et,tt){const ut=r.attributes,pt=z.attributes;let lt=0;const Et=et.getAttributes();for(const at in Et)if(Et[at].location>=0){const zt=ut[at];let $t=pt[at];if($t===void 0&&(at==="instanceMatrix"&&E.instanceMatrix&&($t=E.instanceMatrix),at==="instanceColor"&&E.instanceColor&&($t=E.instanceColor)),zt===void 0||zt.attribute!==$t||$t&&zt.data!==$t.data)return!0;lt++}return r.attributesNum!==lt||r.index!==tt}function x(E,z,et,tt){const ut={},pt=z.attributes;let lt=0;const Et=et.getAttributes();for(const at in Et)if(Et[at].location>=0){let zt=pt[at];zt===void 0&&(at==="instanceMatrix"&&E.instanceMatrix&&(zt=E.instanceMatrix),at==="instanceColor"&&E.instanceColor&&(zt=E.instanceColor));const $t={};$t.attribute=zt,zt&&zt.data&&($t.data=zt.data),ut[at]=$t,lt++}r.attributes=ut,r.attributesNum=lt,r.index=tt}function w(){const E=r.newAttributes;for(let z=0,et=E.length;z<et;z++)E[z]=0}function g(E){m(E,0)}function m(E,z){const et=r.newAttributes,tt=r.enabledAttributes,ut=r.attributeDivisors;et[E]=1,tt[E]===0&&(i.enableVertexAttribArray(E),tt[E]=1),ut[E]!==z&&(i.vertexAttribDivisor(E,z),ut[E]=z)}function A(){const E=r.newAttributes,z=r.enabledAttributes;for(let et=0,tt=z.length;et<tt;et++)z[et]!==E[et]&&(i.disableVertexAttribArray(et),z[et]=0)}function C(E,z,et,tt,ut,pt,lt){lt===!0?i.vertexAttribIPointer(E,z,et,ut,pt):i.vertexAttribPointer(E,z,et,tt,ut,pt)}function T(E,z,et,tt){w();const ut=tt.attributes,pt=et.getAttributes(),lt=z.defaultAttributeValues;for(const Et in pt){const at=pt[Et];if(at.location>=0){let kt=ut[Et];if(kt===void 0&&(Et==="instanceMatrix"&&E.instanceMatrix&&(kt=E.instanceMatrix),Et==="instanceColor"&&E.instanceColor&&(kt=E.instanceColor)),kt!==void 0){const zt=kt.normalized,$t=kt.itemSize,xe=t.get(kt);if(xe===void 0)continue;const te=xe.buffer,ct=xe.type,ft=xe.bytesPerElement,Bt=ct===i.INT||ct===i.UNSIGNED_INT||kt.gpuType===Bh;if(kt.isInterleavedBufferAttribute){const Ot=kt.data,ae=Ot.stride,Le=kt.offset;if(Ot.isInstancedInterleavedBuffer){for(let ce=0;ce<at.locationSize;ce++)m(at.location+ce,Ot.meshPerAttribute);E.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let ce=0;ce<at.locationSize;ce++)g(at.location+ce);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ce=0;ce<at.locationSize;ce++)C(at.location+ce,$t/at.locationSize,ct,zt,ae*ft,(Le+$t/at.locationSize*ce)*ft,Bt)}else{if(kt.isInstancedBufferAttribute){for(let Ot=0;Ot<at.locationSize;Ot++)m(at.location+Ot,kt.meshPerAttribute);E.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let Ot=0;Ot<at.locationSize;Ot++)g(at.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ot=0;Ot<at.locationSize;Ot++)C(at.location+Ot,$t/at.locationSize,ct,zt,$t*ft,$t/at.locationSize*Ot*ft,Bt)}}else if(lt!==void 0){const zt=lt[Et];if(zt!==void 0)switch(zt.length){case 2:i.vertexAttrib2fv(at.location,zt);break;case 3:i.vertexAttrib3fv(at.location,zt);break;case 4:i.vertexAttrib4fv(at.location,zt);break;default:i.vertexAttrib1fv(at.location,zt)}}}}A()}function B(){P();for(const E in n){const z=n[E];for(const et in z){const tt=z[et];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete z[et]}delete n[E]}}function N(E){if(n[E.id]===void 0)return;const z=n[E.id];for(const et in z){const tt=z[et];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete z[et]}delete n[E.id]}function F(E){for(const z in n){const et=n[z];if(et[E.id]===void 0)continue;const tt=et[E.id];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete et[E.id]}}function P(){y(),a=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:y,dispose:B,releaseStatesOfGeometry:N,releaseStatesOfProgram:F,initAttributes:w,enableAttribute:g,disableUnusedAttributes:A}}function H_(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function a(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function l(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=d[x];e.update(p,n,1)}function c(h,d,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],d[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,d,0,f,0,u);let x=0;for(let w=0;w<u;w++)x+=d[w]*f[w];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function G_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Ai&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(F){const P=F===Jo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==is&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ji&&!P)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:B,maxSamples:N}}function V_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ys,l=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=d(u,f,0)},this.setState=function(u,f,p){const x=u.clippingPlanes,w=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?d(null):h();else{const A=r?0:n,C=A*4;let T=m.clippingState||null;c.value=T,T=d(x,f,C,p);for(let B=0;B!==C;++B)T[B]=e[B];m.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,f,p,x){const w=u!==null?u.length:0;let g=null;if(w!==0){if(g=c.value,x!==!0||g===null){const m=p+w*4,A=f.matrixWorldInverse;l.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,T=p;C!==w;++C,T+=4)a.copy(u[C]).applyMatrix4(A,l),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}function W_(i){let t=new WeakMap;function e(a,l){return l===Kc?a.mapping=Jr:l===Jc&&(a.mapping=jr),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===Kc||l===Jc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new ng(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Hr=4,Ou=[.125,.215,.35,.446,.526,.582],js=20,gc=new h0,zu=new ee;let _c=null,vc=0,xc=0,Mc=!1;const Zs=(1+Math.sqrt(5))/2,kr=1/Zs,Bu=[new k(-Zs,kr,0),new k(Zs,kr,0),new k(-kr,0,Zs),new k(kr,0,Zs),new k(0,Zs,-kr),new k(0,Zs,kr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],X_=new k;class Hu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:l=X_}=r;_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,l),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_c,vc,xc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Jr||t.mapping===jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Jo,format:Ai,colorSpace:Qr,depthBuffer:!1},s=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q_(r)),this._blurMaterial=Y_(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,n,s,r){const c=new ai(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(zu),u.toneMapping=Cs,u.autoClear=!1;const x=new Ve({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),w=new rt(new dr,x);let g=!1;const m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,g=!0):(x.color.copy(zu),g=!0);for(let A=0;A<6;A++){const C=A%3;C===0?(c.up.set(0,h[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[A],r.y,r.z)):C===1?(c.up.set(0,0,h[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[A],r.z)):(c.up.set(0,h[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[A]));const T=this._cubeSize;Xa(s,C*T,A>2?T:0,T,T),u.setRenderTarget(s),g&&u.render(w,c),u.render(t,c)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Jr||t.mapping===jr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const c=this._cubeSize;Xa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,gc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,a,l)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,l){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new rt(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*js-1),w=r/x,g=isFinite(r)?1+Math.floor(d*w):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);const m=[];let A=0;for(let F=0;F<js;++F){const P=F/w,y=Math.exp(-P*P/2);m.push(y),F===0?A+=y:F<g&&(A+=2*y)}for(let F=0;F<m.length;F++)m[F]=m[F]/A;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:C}=this;f.dTheta.value=x,f.mipInt.value=C-n;const T=this._sizeLods[s],B=3*T*(s>C-Hr?s-C+Hr:0),N=4*(this._cubeSize-T);Xa(e,B,N,3*T,2*T),c.setRenderTarget(e),c.render(u,gc)}}function q_(i){const t=[],e=[],n=[];let s=i;const r=i-Hr+1+Ou.length;for(let a=0;a<r;a++){const l=Math.pow(2,s);e.push(l);let c=1/l;a>i-Hr?c=Ou[a-i+Hr-1]:a===0&&(c=0),n.push(c);const h=1/(l-2),d=-h,u=1+h,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,x=6,w=3,g=2,m=1,A=new Float32Array(w*x*p),C=new Float32Array(g*x*p),T=new Float32Array(m*x*p);for(let N=0;N<p;N++){const F=N%3*2/3-1,P=N>2?0:-1,y=[F,P,0,F+2/3,P,0,F+2/3,P+1,0,F,P,0,F+2/3,P+1,0,F,P+1,0];A.set(y,w*x*N),C.set(f,g*x*N);const E=[N,N,N,N,N,N];T.set(E,m*x*N)}const B=new gn;B.setAttribute("position",new ei(A,w)),B.setAttribute("uv",new ei(C,g)),B.setAttribute("faceIndex",new ei(T,m)),t.push(B),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gu(i,t,e){const n=new cr(i,t,e);return n.texture.mapping=xl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y_(i,t,e){const n=new Float32Array(js),s=new k(0,1,0);return new Ds({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Vu(){return new Ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Wu(){return new Ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function sd(){return`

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
	`}function Z_(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){const c=l.mapping,h=c===Kc||c===Jc,d=c===Jr||c===jr;if(h||d){let u=t.get(l);const f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new Hu(i)),u=h?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{const p=l.image;return h&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new Hu(i)),u=h?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let c=0;const h=6;for(let d=0;d<h;d++)l[d]!==void 0&&c++;return c===h}function r(l){const c=l.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&sl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K_(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function h(u){const f=[],p=u.index,x=u.attributes.position;let w=0;if(p!==null){const A=p.array;w=p.version;for(let C=0,T=A.length;C<T;C+=3){const B=A[C+0],N=A[C+1],F=A[C+2];f.push(B,N,N,F,F,B)}}else if(x!==void 0){const A=x.array;w=x.version;for(let C=0,T=A.length/3-1;C<T;C+=3){const B=C+0,N=C+1,F=C+2;f.push(B,N,N,F,F,B)}}else return;const g=new(Vf(f)?Yf:qf)(f,1);g.version=w;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function d(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:d}}function J_(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*a,x),e.update(p,n,x))}function d(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];e.update(g,n,1)}function u(f,p,x,w){if(x===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/a,p[m],w[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,w,0,x);let m=0;for(let A=0;A<x;A++)m+=p[A]*w[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function j_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q_(i,t,e){const n=new WeakMap,s=new tn;function r(a,l,c){const h=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(l);if(f===void 0||f.count!==u){let E=function(){P.dispose(),n.delete(l),l.removeEventListener("dispose",E)};var p=E;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],A=l.morphAttributes.normal||[],C=l.morphAttributes.color||[];let T=0;x===!0&&(T=1),w===!0&&(T=2),g===!0&&(T=3);let B=l.attributes.position.count*T,N=1;B>t.maxTextureSize&&(N=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const F=new Float32Array(B*N*4*u),P=new Wf(F,B,N,u);P.type=ji,P.needsUpdate=!0;const y=T*4;for(let z=0;z<u;z++){const et=m[z],tt=A[z],ut=C[z],pt=B*N*4*z;for(let lt=0;lt<et.count;lt++){const Et=lt*y;x===!0&&(s.fromBufferAttribute(et,lt),F[pt+Et+0]=s.x,F[pt+Et+1]=s.y,F[pt+Et+2]=s.z,F[pt+Et+3]=0),w===!0&&(s.fromBufferAttribute(tt,lt),F[pt+Et+4]=s.x,F[pt+Et+5]=s.y,F[pt+Et+6]=s.z,F[pt+Et+7]=0),g===!0&&(s.fromBufferAttribute(ut,lt),F[pt+Et+8]=s.x,F[pt+Et+9]=s.y,F[pt+Et+10]=s.z,F[pt+Et+11]=ut.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new dt(B,N)},n.set(l,f),l.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let g=0;g<h.length;g++)x+=h[g];const w=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",w),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tv(i,t,e,n){let s=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const u0=new Yn,Xu=new Qf(1,1),f0=new Wf,p0=new zm,m0=new Kf,qu=[],Yu=[],Zu=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function oo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ev(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function rv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),Rn(e,n)}}function ov(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Rn(e,n)}}function av(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Rn(e,n)}}function lv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function uv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function gv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=Gf,r=Xu):r=u0,e.setTexture2D(t||r,s)}function _v(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function vv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||m0,s)}function xv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||f0,s)}function Mv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return dv;case 5125:return uv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}function yv(i,t){i.uniform1fv(this.addr,t)}function Sv(i,t){const e=oo(t,this.size,2);i.uniform2fv(this.addr,e)}function bv(i,t){const e=oo(t,this.size,3);i.uniform3fv(this.addr,e)}function wv(i,t){const e=oo(t,this.size,4);i.uniform4fv(this.addr,e)}function Ev(i,t){const e=oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tv(i,t){const e=oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Av(i,t){const e=oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cv(i,t){i.uniform1iv(this.addr,t)}function Rv(i,t){i.uniform2iv(this.addr,t)}function Pv(i,t){i.uniform3iv(this.addr,t)}function Dv(i,t){i.uniform4iv(this.addr,t)}function Lv(i,t){i.uniform1uiv(this.addr,t)}function Iv(i,t){i.uniform2uiv(this.addr,t)}function Uv(i,t){i.uniform3uiv(this.addr,t)}function Nv(i,t){i.uniform4uiv(this.addr,t)}function Fv(i,t,e){const n=this.cache,s=t.length,r=yl(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||u0,r[a])}function kv(i,t,e){const n=this.cache,s=t.length,r=yl(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||p0,r[a])}function Ov(i,t,e){const n=this.cache,s=t.length,r=yl(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||m0,r[a])}function zv(i,t,e){const n=this.cache,s=t.length,r=yl(e,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||f0,r[a])}function Bv(i){switch(i){case 5126:return yv;case 35664:return Sv;case 35665:return bv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Pv;case 35669:case 35673:return Dv;case 5125:return Lv;case 36294:return Iv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return zv}}class Hv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}}class Gv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bv(e.type)}}class Vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const yc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,t){i.seq.push(t),i.map[t.id]=t}function Wv(i,t,e){const n=i.name,s=n.length;for(yc.lastIndex=0;;){const r=yc.exec(n),a=yc.lastIndex;let l=r[1];const c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Ju(e,h===void 0?new Hv(l,i,t):new Gv(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Vv(l),Ju(e,u)),e=u}}}class rl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Wv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ju(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xv=37297;let qv=0;function Yv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}const Qu=new be;function Zv(i){Ye._getMatrix(Qu,Ye.workingColorSpace,i);const t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ll:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Yv(i.getShaderSource(t),a)}else return s}function $v(i,t){const e=Zv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kv(i,t){let e;switch(t){case Jp:e="Linear";break;case jp:e="Reinhard";break;case Qp:e="Cineon";break;case Rf:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qa=new k;function Jv(){Ye.getLuminanceCoefficients(qa);const i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Qv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Po(i){return i!==""}function ef(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(ex,ix)}const nx=new Map;function ix(i,t){let e=Ee[t];if(e===void 0){const n=nx.get(t);if(n!==void 0)e=Ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ih(e)}const sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Af?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case jr:t="ENVMAP_TYPE_CUBE";break;case xl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case jr:t="ENVMAP_MODE_REFRACTION";break}return t}function cx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cf:t="ENVMAP_BLENDING_MULTIPLY";break;case $p:t="ENVMAP_BLENDING_MIX";break;case Kp:t="ENVMAP_BLENDING_ADD";break}return t}function hx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const c=ox(e),h=ax(e),d=lx(e),u=cx(e),f=hx(e),p=jv(e),x=Qv(r),w=s.createProgram();let g,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(g=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cs?"#define TONE_MAPPING":"",e.toneMapping!==Cs?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Cs?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),a=Ih(a),a=ef(a,e),a=nf(a,e),l=Ih(l),l=ef(l,e),l=nf(l,e),a=sf(a),l=sf(l),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=A+g+a,T=A+m+l,B=ju(s,s.VERTEX_SHADER,C),N=ju(s,s.FRAGMENT_SHADER,T);s.attachShader(w,B),s.attachShader(w,N),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function F(z){if(i.debug.checkShaderErrors){const et=s.getProgramInfoLog(w).trim(),tt=s.getShaderInfoLog(B).trim(),ut=s.getShaderInfoLog(N).trim();let pt=!0,lt=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(pt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,B,N);else{const Et=tf(s,B,"vertex"),at=tf(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+et+`
`+Et+`
`+at)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(tt===""||ut==="")&&(lt=!1);lt&&(z.diagnostics={runnable:pt,programLog:et,vertexShader:{log:tt,prefix:g},fragmentShader:{log:ut,prefix:m}})}s.deleteShader(B),s.deleteShader(N),P=new rl(s,w),y=tx(s,w)}let P;this.getUniforms=function(){return P===void 0&&F(this),P};let y;this.getAttributes=function(){return y===void 0&&F(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(w,Xv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=B,this.fragmentShader=N,this}let ux=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new px(t),e.set(t,n)),n}}class px{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}}function mx(i,t,e,n,s,r,a){const l=new Zh,c=new fx,h=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,E,z,et,tt){const ut=et.fog,pt=tt.geometry,lt=y.isMeshStandardMaterial?et.environment:null,Et=(y.isMeshStandardMaterial?e:t).get(y.envMap||lt),at=Et&&Et.mapping===xl?Et.image.height:null,kt=x[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const zt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,$t=zt!==void 0?zt.length:0;let xe=0;pt.morphAttributes.position!==void 0&&(xe=1),pt.morphAttributes.normal!==void 0&&(xe=2),pt.morphAttributes.color!==void 0&&(xe=3);let te,ct,ft,Bt;if(kt){const Ze=Ui[kt];te=Ze.vertexShader,ct=Ze.fragmentShader}else te=y.vertexShader,ct=y.fragmentShader,c.update(y),ft=c.getVertexShaderID(y),Bt=c.getFragmentShaderID(y);const Ot=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Le=tt.isInstancedMesh===!0,ce=tt.isBatchedMesh===!0,Oe=!!y.map,Ge=!!y.matcap,Se=!!Et,H=!!y.aoMap,nn=!!y.lightMap,_t=!!y.bumpMap,xt=!!y.normalMap,gt=!!y.displacementMap,Lt=!!y.emissiveMap,st=!!y.metalnessMap,I=!!y.roughnessMap,_=y.anisotropy>0,o=y.clearcoat>0,b=y.dispersion>0,S=y.iridescence>0,L=y.sheen>0,W=y.transmission>0,X=_&&!!y.anisotropyMap,K=o&&!!y.clearcoatMap,Tt=o&&!!y.clearcoatNormalMap,Q=o&&!!y.clearcoatRoughnessMap,Mt=S&&!!y.iridescenceMap,Zt=S&&!!y.iridescenceThicknessMap,Ft=L&&!!y.sheenColorMap,yt=L&&!!y.sheenRoughnessMap,ie=!!y.specularMap,de=!!y.specularColorMap,ze=!!y.specularIntensityMap,Y=W&&!!y.transmissionMap,Wt=W&&!!y.thicknessMap,mt=!!y.gradientMap,At=!!y.alphaMap,Yt=y.alphaTest>0,qt=!!y.alphaHash,ye=!!y.extensions;let hn=Cs;y.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(hn=i.toneMapping);const Pn={shaderID:kt,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:ct,defines:y.defines,customVertexShaderID:ft,customFragmentShaderID:Bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ce,batchingColor:ce&&tt._colorsTexture!==null,instancing:Le,instancingColor:Le&&tt.instanceColor!==null,instancingMorph:Le&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Qr,alphaToCoverage:!!y.alphaToCoverage,map:Oe,matcap:Ge,envMap:Se,envMapMode:Se&&Et.mapping,envMapCubeUVHeight:at,aoMap:H,lightMap:nn,bumpMap:_t,normalMap:xt,displacementMap:f&&gt,emissiveMap:Lt,normalMapObjectSpace:xt&&y.normalMapType===om,normalMapTangentSpace:xt&&y.normalMapType===Hf,metalnessMap:st,roughnessMap:I,anisotropy:_,anisotropyMap:X,clearcoat:o,clearcoatMap:K,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Q,dispersion:b,iridescence:S,iridescenceMap:Mt,iridescenceThicknessMap:Zt,sheen:L,sheenColorMap:Ft,sheenRoughnessMap:yt,specularMap:ie,specularColorMap:de,specularIntensityMap:ze,transmission:W,transmissionMap:Y,thicknessMap:Wt,gradientMap:mt,opaque:y.transparent===!1&&y.blending===Wr&&y.alphaToCoverage===!1,alphaMap:At,alphaTest:Yt,alphaHash:qt,combine:y.combine,mapUv:Oe&&w(y.map.channel),aoMapUv:H&&w(y.aoMap.channel),lightMapUv:nn&&w(y.lightMap.channel),bumpMapUv:_t&&w(y.bumpMap.channel),normalMapUv:xt&&w(y.normalMap.channel),displacementMapUv:gt&&w(y.displacementMap.channel),emissiveMapUv:Lt&&w(y.emissiveMap.channel),metalnessMapUv:st&&w(y.metalnessMap.channel),roughnessMapUv:I&&w(y.roughnessMap.channel),anisotropyMapUv:X&&w(y.anisotropyMap.channel),clearcoatMapUv:K&&w(y.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&w(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&w(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&w(y.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&w(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&w(y.sheenColorMap.channel),sheenRoughnessMapUv:yt&&w(y.sheenRoughnessMap.channel),specularMapUv:ie&&w(y.specularMap.channel),specularColorMapUv:de&&w(y.specularColorMap.channel),specularIntensityMapUv:ze&&w(y.specularIntensityMap.channel),transmissionMapUv:Y&&w(y.transmissionMap.channel),thicknessMapUv:Wt&&w(y.thicknessMap.channel),alphaMapUv:At&&w(y.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(xt||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!pt.attributes.uv&&(Oe||At),fog:!!ut,useFog:y.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ae,skinning:tt.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:xe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:Oe&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===je,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xn,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pn.vertexUv1s=h.has(1),Pn.vertexUv2s=h.has(2),Pn.vertexUv3s=h.has(3),h.clear(),Pn}function m(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const z in y.defines)E.push(z),E.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(A(E,y),C(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function A(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function C(y,E){l.disableAll(),E.supportsVertexTextures&&l.enable(0),E.instancing&&l.enable(1),E.instancingColor&&l.enable(2),E.instancingMorph&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),E.dispersion&&l.enable(20),E.batchingColor&&l.enable(21),y.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reverseDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),y.push(l.mask)}function T(y){const E=x[y.type];let z;if(E){const et=Ui[E];z=jm.clone(et.uniforms)}else z=y.uniforms;return z}function B(y,E){let z;for(let et=0,tt=d.length;et<tt;et++){const ut=d[et];if(ut.cacheKey===E){z=ut,++z.usedTimes;break}}return z===void 0&&(z=new dx(i,E,y,r),d.push(z)),z}function N(y){if(--y.usedTimes===0){const E=d.indexOf(y);d[E]=d[d.length-1],d.pop(),y.destroy()}}function F(y){c.remove(y)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:B,releaseProgram:N,releaseShaderCache:F,programs:d,dispose:P}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,x,w,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:w,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=w,m.group=g),t++,m}function l(u,f,p,x,w,g){const m=a(u,f,p,x,w,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,f,p,x,w,g){const m=a(u,f,p,x,w,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||_x),n.length>1&&n.sort(f||of),s.length>1&&s.sort(f||of)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ee};break;case"SpotLight":e={position:new k,direction:new k,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let yx=0;function Sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){const t=new xx,e=Mx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new k);const s=new k,r=new en,a=new en;function l(h){let d=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,w=0,g=0,m=0,A=0,C=0,T=0,B=0,N=0,F=0;h.sort(Sx);for(let y=0,E=h.length;y<E;y++){const z=h[y],et=z.color,tt=z.intensity,ut=z.distance,pt=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=et.r*tt,u+=et.g*tt,f+=et.b*tt;else if(z.isLightProbe){for(let lt=0;lt<9;lt++)n.probe[lt].addScaledVector(z.sh.coefficients[lt],tt);F++}else if(z.isDirectionalLight){const lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const Et=z.shadow,at=e.get(z);at.shadowIntensity=Et.intensity,at.shadowBias=Et.bias,at.shadowNormalBias=Et.normalBias,at.shadowRadius=Et.radius,at.shadowMapSize=Et.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=pt,n.directionalShadowMatrix[p]=z.shadow.matrix,A++}n.directional[p]=lt,p++}else if(z.isSpotLight){const lt=t.get(z);lt.position.setFromMatrixPosition(z.matrixWorld),lt.color.copy(et).multiplyScalar(tt),lt.distance=ut,lt.coneCos=Math.cos(z.angle),lt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),lt.decay=z.decay,n.spot[w]=lt;const Et=z.shadow;if(z.map&&(n.spotLightMap[B]=z.map,B++,Et.updateMatrices(z),z.castShadow&&N++),n.spotLightMatrix[w]=Et.matrix,z.castShadow){const at=e.get(z);at.shadowIntensity=Et.intensity,at.shadowBias=Et.bias,at.shadowNormalBias=Et.normalBias,at.shadowRadius=Et.radius,at.shadowMapSize=Et.mapSize,n.spotShadow[w]=at,n.spotShadowMap[w]=pt,T++}w++}else if(z.isRectAreaLight){const lt=t.get(z);lt.color.copy(et).multiplyScalar(tt),lt.halfWidth.set(z.width*.5,0,0),lt.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=lt,g++}else if(z.isPointLight){const lt=t.get(z);if(lt.color.copy(z.color).multiplyScalar(z.intensity),lt.distance=z.distance,lt.decay=z.decay,z.castShadow){const Et=z.shadow,at=e.get(z);at.shadowIntensity=Et.intensity,at.shadowBias=Et.bias,at.shadowNormalBias=Et.normalBias,at.shadowRadius=Et.radius,at.shadowMapSize=Et.mapSize,at.shadowCameraNear=Et.camera.near,at.shadowCameraFar=Et.camera.far,n.pointShadow[x]=at,n.pointShadowMap[x]=pt,n.pointShadowMatrix[x]=z.shadow.matrix,C++}n.point[x]=lt,x++}else if(z.isHemisphereLight){const lt=t.get(z);lt.skyColor.copy(z.color).multiplyScalar(tt),lt.groundColor.copy(z.groundColor).multiplyScalar(tt),n.hemi[m]=lt,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==w||P.rectAreaLength!==g||P.hemiLength!==m||P.numDirectionalShadows!==A||P.numPointShadows!==C||P.numSpotShadows!==T||P.numSpotMaps!==B||P.numLightProbes!==F)&&(n.directional.length=p,n.spot.length=w,n.rectArea.length=g,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=T+B-N,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=F,P.directionalLength=p,P.pointLength=x,P.spotLength=w,P.rectAreaLength=g,P.hemiLength=m,P.numDirectionalShadows=A,P.numPointShadows=C,P.numSpotShadows=T,P.numSpotMaps=B,P.numLightProbes=F,n.version=yx++)}function c(h,d){let u=0,f=0,p=0,x=0,w=0;const g=d.matrixWorldInverse;for(let m=0,A=h.length;m<A;m++){const C=h[m];if(C.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(C.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(C.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(C.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(g),w++}}}return{setup:l,setupView:c,state:n}}function lf(i){const t=new bx(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function l(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function wx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new lf(i),t.set(s,[l])):r>=a.length?(l=new lf(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,t,e){let n=new Kh;const s=new dt,r=new dt,a=new tn,l=new Wg({depthPacking:rm}),c=new Xg,h={},d=e.maxTextureSize,u={[Ps]:qn,[qn]:Ps,[Xn]:Xn},f=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Ex,fragmentShader:Tx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new gn;x.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new rt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let m=this.type;this.render=function(N,F,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;const y=i.getRenderTarget(),E=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),et=i.state;et.setBlending(As),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const tt=m!==Zi&&this.type===Zi,ut=m===Zi&&this.type!==Zi;for(let pt=0,lt=N.length;pt<lt;pt++){const Et=N[pt],at=Et.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",Et,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);const kt=at.getFrameExtents();if(s.multiply(kt),r.copy(at.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/kt.x),s.x=r.x*kt.x,at.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/kt.y),s.y=r.y*kt.y,at.mapSize.y=r.y)),at.map===null||tt===!0||ut===!0){const $t=this.type!==Zi?{minFilter:Ri,magFilter:Ri}:{};at.map!==null&&at.map.dispose(),at.map=new cr(s.x,s.y,$t),at.map.texture.name=Et.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();const zt=at.getViewportCount();for(let $t=0;$t<zt;$t++){const xe=at.getViewport($t);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),et.viewport(a),at.updateMatrices(Et,$t),n=at.getFrustum(),T(F,P,at.camera,Et,this.type)}at.isPointLightShadow!==!0&&this.type===Zi&&A(at,P),at.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(y,E,z)};function A(N,F){const P=t.update(w);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new cr(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(F,null,P,f,w,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(F,null,P,p,w,null)}function C(N,F,P,y){let E=null;const z=P.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(z!==void 0)E=z;else if(E=P.isPointLight===!0?c:l,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const et=E.uuid,tt=F.uuid;let ut=h[et];ut===void 0&&(ut={},h[et]=ut);let pt=ut[tt];pt===void 0&&(pt=E.clone(),ut[tt]=pt,F.addEventListener("dispose",B)),E=pt}if(E.visible=F.visible,E.wireframe=F.wireframe,y===Zi?E.side=F.shadowSide!==null?F.shadowSide:F.side:E.side=F.shadowSide!==null?F.shadowSide:u[F.side],E.alphaMap=F.alphaMap,E.alphaTest=F.alphaTest,E.map=F.map,E.clipShadows=F.clipShadows,E.clippingPlanes=F.clippingPlanes,E.clipIntersection=F.clipIntersection,E.displacementMap=F.displacementMap,E.displacementScale=F.displacementScale,E.displacementBias=F.displacementBias,E.wireframeLinewidth=F.wireframeLinewidth,E.linewidth=F.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const et=i.properties.get(E);et.light=P}return E}function T(N,F,P,y,E){if(N.visible===!1)return;if(N.layers.test(F.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&E===Zi)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,N.matrixWorld);const tt=t.update(N),ut=N.material;if(Array.isArray(ut)){const pt=tt.groups;for(let lt=0,Et=pt.length;lt<Et;lt++){const at=pt[lt],kt=ut[at.materialIndex];if(kt&&kt.visible){const zt=C(N,kt,y,E);N.onBeforeShadow(i,N,F,P,tt,zt,at),i.renderBufferDirect(P,null,tt,zt,N,at),N.onAfterShadow(i,N,F,P,tt,zt,at)}}}else if(ut.visible){const pt=C(N,ut,y,E);N.onBeforeShadow(i,N,F,P,tt,pt,null),i.renderBufferDirect(P,null,tt,pt,N,null),N.onAfterShadow(i,N,F,P,tt,pt,null)}}const et=N.children;for(let tt=0,ut=et.length;tt<ut;tt++)T(et[tt],F,P,y,E)}function B(N){N.target.removeEventListener("dispose",B);for(const P in h){const y=h[P],E=N.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}const Cx={[Vc]:Wc,[Xc]:Zc,[qc]:$c,[Kr]:Yc,[Wc]:Vc,[Zc]:Xc,[$c]:qc,[Yc]:Kr};function Rx(i,t){function e(){let Y=!1;const Wt=new tn;let mt=null;const At=new tn(0,0,0,0);return{setMask:function(Yt){mt!==Yt&&!Y&&(i.colorMask(Yt,Yt,Yt,Yt),mt=Yt)},setLocked:function(Yt){Y=Yt},setClear:function(Yt,qt,ye,hn,Pn){Pn===!0&&(Yt*=hn,qt*=hn,ye*=hn),Wt.set(Yt,qt,ye,hn),At.equals(Wt)===!1&&(i.clearColor(Yt,qt,ye,hn),At.copy(Wt))},reset:function(){Y=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let Y=!1,Wt=!1,mt=null,At=null,Yt=null;return{setReversed:function(qt){if(Wt!==qt){const ye=t.get("EXT_clip_control");qt?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),Wt=qt;const hn=Yt;Yt=null,this.setClear(hn)}},getReversed:function(){return Wt},setTest:function(qt){qt?Ot(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(qt){mt!==qt&&!Y&&(i.depthMask(qt),mt=qt)},setFunc:function(qt){if(Wt&&(qt=Cx[qt]),At!==qt){switch(qt){case Vc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case Zc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=qt}},setLocked:function(qt){Y=qt},setClear:function(qt){Yt!==qt&&(Wt&&(qt=1-qt),i.clearDepth(qt),Yt=qt)},reset:function(){Y=!1,mt=null,At=null,Yt=null,Wt=!1}}}function s(){let Y=!1,Wt=null,mt=null,At=null,Yt=null,qt=null,ye=null,hn=null,Pn=null;return{setTest:function(Ze){Y||(Ze?Ot(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Ze){Wt!==Ze&&!Y&&(i.stencilMask(Ze),Wt=Ze)},setFunc:function(Ze,pn,wn){(mt!==Ze||At!==pn||Yt!==wn)&&(i.stencilFunc(Ze,pn,wn),mt=Ze,At=pn,Yt=wn)},setOp:function(Ze,pn,wn){(qt!==Ze||ye!==pn||hn!==wn)&&(i.stencilOp(Ze,pn,wn),qt=Ze,ye=pn,hn=wn)},setLocked:function(Ze){Y=Ze},setClear:function(Ze){Pn!==Ze&&(i.clearStencil(Ze),Pn=Ze)},reset:function(){Y=!1,Wt=null,mt=null,At=null,Yt=null,qt=null,ye=null,hn=null,Pn=null}}}const r=new e,a=new n,l=new s,c=new WeakMap,h=new WeakMap;let d={},u={},f=new WeakMap,p=[],x=null,w=!1,g=null,m=null,A=null,C=null,T=null,B=null,N=null,F=new ee(0,0,0),P=0,y=!1,E=null,z=null,et=null,tt=null,ut=null;const pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let lt=!1,Et=0;const at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(Et=parseFloat(/^WebGL (\d)/.exec(at)[1]),lt=Et>=1):at.indexOf("OpenGL ES")!==-1&&(Et=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),lt=Et>=2);let kt=null,zt={};const $t=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),te=new tn().fromArray($t),ct=new tn().fromArray(xe);function ft(Y,Wt,mt,At){const Yt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(Y,qt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<mt;ye++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Wt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Wt+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return qt}const Bt={};Bt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ot(i.DEPTH_TEST),a.setFunc(Kr),_t(!1),xt(Kd),Ot(i.CULL_FACE),H(As);function Ot(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function ae(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function Le(Y,Wt){return u[Y]!==Wt?(i.bindFramebuffer(Y,Wt),u[Y]=Wt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Wt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Wt),!0):!1}function ce(Y,Wt){let mt=p,At=!1;if(Y){mt=f.get(Wt),mt===void 0&&(mt=[],f.set(Wt,mt));const Yt=Y.textures;if(mt.length!==Yt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,ye=Yt.length;qt<ye;qt++)mt[qt]=i.COLOR_ATTACHMENT0+qt;mt.length=Yt.length,At=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,At=!0);At&&i.drawBuffers(mt)}function Oe(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}const Ge={[$s]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};Ge[Up]=i.MIN,Ge[Np]=i.MAX;const Se={[Fp]:i.ZERO,[kp]:i.ONE,[Op]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Hp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Zp]:i.ONE_MINUS_CONSTANT_ALPHA};function H(Y,Wt,mt,At,Yt,qt,ye,hn,Pn,Ze){if(Y===As){w===!0&&(ae(i.BLEND),w=!1);return}if(w===!1&&(Ot(i.BLEND),w=!0),Y!==Dp){if(Y!==g||Ze!==y){if((m!==$s||T!==$s)&&(i.blendEquation(i.FUNC_ADD),m=$s,T=$s),Ze)switch(Y){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.ONE,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}A=null,C=null,B=null,N=null,F.set(0,0,0),P=0,g=Y,y=Ze}return}Yt=Yt||Wt,qt=qt||mt,ye=ye||At,(Wt!==m||Yt!==T)&&(i.blendEquationSeparate(Ge[Wt],Ge[Yt]),m=Wt,T=Yt),(mt!==A||At!==C||qt!==B||ye!==N)&&(i.blendFuncSeparate(Se[mt],Se[At],Se[qt],Se[ye]),A=mt,C=At,B=qt,N=ye),(hn.equals(F)===!1||Pn!==P)&&(i.blendColor(hn.r,hn.g,hn.b,Pn),F.copy(hn),P=Pn),g=Y,y=!1}function nn(Y,Wt){Y.side===Xn?ae(i.CULL_FACE):Ot(i.CULL_FACE);let mt=Y.side===qn;Wt&&(mt=!mt),_t(mt),Y.blending===Wr&&Y.transparent===!1?H(As):H(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const At=Y.stencilWrite;l.setTest(At),At&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Lt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ot(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(Y){E!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),E=Y)}function xt(Y){Y!==Rp?(Ot(i.CULL_FACE),Y!==z&&(Y===Kd?i.cullFace(i.BACK):Y===Pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),z=Y}function gt(Y){Y!==et&&(lt&&i.lineWidth(Y),et=Y)}function Lt(Y,Wt,mt){Y?(Ot(i.POLYGON_OFFSET_FILL),(tt!==Wt||ut!==mt)&&(i.polygonOffset(Wt,mt),tt=Wt,ut=mt)):ae(i.POLYGON_OFFSET_FILL)}function st(Y){Y?Ot(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=i.TEXTURE0+pt-1),kt!==Y&&(i.activeTexture(Y),kt=Y)}function _(Y,Wt,mt){mt===void 0&&(kt===null?mt=i.TEXTURE0+pt-1:mt=kt);let At=zt[mt];At===void 0&&(At={type:void 0,texture:void 0},zt[mt]=At),(At.type!==Y||At.texture!==Wt)&&(kt!==mt&&(i.activeTexture(mt),kt=mt),i.bindTexture(Y,Wt||Bt[Y]),At.type=Y,At.texture=Wt)}function o(){const Y=zt[kt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function L(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ft(Y){te.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function yt(Y){ct.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ct.copy(Y))}function ie(Y,Wt){let mt=h.get(Wt);mt===void 0&&(mt=new WeakMap,h.set(Wt,mt));let At=mt.get(Y);At===void 0&&(At=i.getUniformBlockIndex(Wt,Y.name),mt.set(Y,At))}function de(Y,Wt){const At=h.get(Wt).get(Y);c.get(Wt)!==At&&(i.uniformBlockBinding(Wt,At,Y.__bindingPointIndex),c.set(Wt,At))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},kt=null,zt={},u={},f=new WeakMap,p=[],x=null,w=!1,g=null,m=null,A=null,C=null,T=null,B=null,N=null,F=new ee(0,0,0),P=0,y=!1,E=null,z=null,et=null,tt=null,ut=null,te.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ot,disable:ae,bindFramebuffer:Le,drawBuffers:ce,useProgram:Oe,setBlending:H,setMaterial:nn,setFlipSided:_t,setCullFace:xt,setLineWidth:gt,setPolygonOffset:Lt,setScissorTest:st,activeTexture:I,bindTexture:_,unbindTexture:o,compressedTexImage2D:b,compressedTexImage3D:S,texImage2D:Mt,texImage3D:Zt,updateUBOMapping:ie,uniformBlockBinding:de,texStorage2D:Tt,texStorage3D:Q,texSubImage2D:L,texSubImage3D:W,compressedTexSubImage2D:X,compressedTexSubImage3D:K,scissor:Ft,viewport:yt,reset:ze}}function Px(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new dt,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,_){return p?new OffscreenCanvas(I,_):Xo("canvas")}function w(I,_,o){let b=1;const S=st(I);if((S.width>o||S.height>o)&&(b=o/Math.max(S.width,S.height)),b<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const L=Math.floor(b*S.width),W=Math.floor(b*S.height);u===void 0&&(u=x(L,W));const X=_?x(L,W):u;return X.width=L,X.height=W,X.getContext("2d").drawImage(I,0,0,L,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+W+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,_,o,b,S=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let L=_;if(_===i.RED&&(o===i.FLOAT&&(L=i.R32F),o===i.HALF_FLOAT&&(L=i.R16F),o===i.UNSIGNED_BYTE&&(L=i.R8)),_===i.RED_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.R8UI),o===i.UNSIGNED_SHORT&&(L=i.R16UI),o===i.UNSIGNED_INT&&(L=i.R32UI),o===i.BYTE&&(L=i.R8I),o===i.SHORT&&(L=i.R16I),o===i.INT&&(L=i.R32I)),_===i.RG&&(o===i.FLOAT&&(L=i.RG32F),o===i.HALF_FLOAT&&(L=i.RG16F),o===i.UNSIGNED_BYTE&&(L=i.RG8)),_===i.RG_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RG8UI),o===i.UNSIGNED_SHORT&&(L=i.RG16UI),o===i.UNSIGNED_INT&&(L=i.RG32UI),o===i.BYTE&&(L=i.RG8I),o===i.SHORT&&(L=i.RG16I),o===i.INT&&(L=i.RG32I)),_===i.RGB_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RGB8UI),o===i.UNSIGNED_SHORT&&(L=i.RGB16UI),o===i.UNSIGNED_INT&&(L=i.RGB32UI),o===i.BYTE&&(L=i.RGB8I),o===i.SHORT&&(L=i.RGB16I),o===i.INT&&(L=i.RGB32I)),_===i.RGBA_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),o===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),o===i.UNSIGNED_INT&&(L=i.RGBA32UI),o===i.BYTE&&(L=i.RGBA8I),o===i.SHORT&&(L=i.RGBA16I),o===i.INT&&(L=i.RGBA32I)),_===i.RGB&&o===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),_===i.RGBA){const W=S?ll:Ye.getTransfer(b);o===i.FLOAT&&(L=i.RGBA32F),o===i.HALF_FLOAT&&(L=i.RGBA16F),o===i.UNSIGNED_BYTE&&(L=W===je?i.SRGB8_ALPHA8:i.RGBA8),o===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),o===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function T(I,_){let o;return I?_===null||_===lr||_===Ho?o=i.DEPTH24_STENCIL8:_===ji?o=i.DEPTH32F_STENCIL8:_===Bo&&(o=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===lr||_===Ho?o=i.DEPTH_COMPONENT24:_===ji?o=i.DEPTH_COMPONENT32F:_===Bo&&(o=i.DEPTH_COMPONENT16),o}function B(I,_){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ri&&I.minFilter!==Un?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function N(I){const _=I.target;_.removeEventListener("dispose",N),P(_),_.isVideoTexture&&d.delete(_)}function F(I){const _=I.target;_.removeEventListener("dispose",F),E(_)}function P(I){const _=n.get(I);if(_.__webglInit===void 0)return;const o=I.source,b=f.get(o);if(b){const S=b[_.__cacheKey];S.usedTimes--,S.usedTimes===0&&y(I),Object.keys(b).length===0&&f.delete(o)}n.remove(I)}function y(I){const _=n.get(I);i.deleteTexture(_.__webglTexture);const o=I.source,b=f.get(o);delete b[_.__cacheKey],a.memory.textures--}function E(I){const _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(_.__webglFramebuffer[b]))for(let S=0;S<_.__webglFramebuffer[b].length;S++)i.deleteFramebuffer(_.__webglFramebuffer[b][S]);else i.deleteFramebuffer(_.__webglFramebuffer[b]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[b])}else{if(Array.isArray(_.__webglFramebuffer))for(let b=0;b<_.__webglFramebuffer.length;b++)i.deleteFramebuffer(_.__webglFramebuffer[b]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let b=0;b<_.__webglColorRenderbuffer.length;b++)_.__webglColorRenderbuffer[b]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[b]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const o=I.textures;for(let b=0,S=o.length;b<S;b++){const L=n.get(o[b]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(o[b])}n.remove(I)}let z=0;function et(){z=0}function tt(){const I=z;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function ut(I){const _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function pt(I,_){const o=n.get(I);if(I.isVideoTexture&&gt(I),I.isRenderTargetTexture===!1&&I.version>0&&o.__version!==I.version){const b=I.image;if(b===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(b.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(o,I,_);return}}e.bindTexture(i.TEXTURE_2D,o.__webglTexture,i.TEXTURE0+_)}function lt(I,_){const o=n.get(I);if(I.version>0&&o.__version!==I.version){ct(o,I,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,o.__webglTexture,i.TEXTURE0+_)}function Et(I,_){const o=n.get(I);if(I.version>0&&o.__version!==I.version){ct(o,I,_);return}e.bindTexture(i.TEXTURE_3D,o.__webglTexture,i.TEXTURE0+_)}function at(I,_){const o=n.get(I);if(I.version>0&&o.__version!==I.version){ft(o,I,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,o.__webglTexture,i.TEXTURE0+_)}const kt={[ar]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},zt={[Ri]:i.NEAREST,[im]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},$t={[am]:i.NEVER,[fm]:i.ALWAYS,[lm]:i.LESS,[Gf]:i.LEQUAL,[cm]:i.EQUAL,[um]:i.GEQUAL,[hm]:i.GREATER,[dm]:i.NOTEQUAL};function xe(I,_){if(_.type===ji&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Un||_.magFilter===Bl||_.magFilter===fa||_.magFilter===er||_.minFilter===Un||_.minFilter===Bl||_.minFilter===fa||_.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,kt[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,kt[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,kt[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,zt[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,zt[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,$t[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ri||_.minFilter!==fa&&_.minFilter!==er||_.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const o=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function te(I,_){let o=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",N));const b=_.source;let S=f.get(b);S===void 0&&(S={},f.set(b,S));const L=ut(_);if(L!==I.__cacheKey){S[L]===void 0&&(S[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,o=!0),S[L].usedTimes++;const W=S[I.__cacheKey];W!==void 0&&(S[I.__cacheKey].usedTimes--,W.usedTimes===0&&y(_)),I.__cacheKey=L,I.__webglTexture=S[L].texture}return o}function ct(I,_,o){let b=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(b=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(b=i.TEXTURE_3D);const S=te(I,_),L=_.source;e.bindTexture(b,I.__webglTexture,i.TEXTURE0+o);const W=n.get(L);if(L.version!==W.__version||S===!0){e.activeTexture(i.TEXTURE0+o);const X=Ye.getPrimaries(Ye.workingColorSpace),K=_.colorSpace===ys?null:Ye.getPrimaries(_.colorSpace),Tt=_.colorSpace===ys||X===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Q=w(_.image,!1,s.maxTextureSize);Q=Lt(_,Q);const Mt=r.convert(_.format,_.colorSpace),Zt=r.convert(_.type);let Ft=C(_.internalFormat,Mt,Zt,_.colorSpace,_.isVideoTexture);xe(b,_);let yt;const ie=_.mipmaps,de=_.isVideoTexture!==!0,ze=W.__version===void 0||S===!0,Y=L.dataReady,Wt=B(_,Q);if(_.isDepthTexture)Ft=T(_.format===Vo,_.type),ze&&(de?e.texStorage2D(i.TEXTURE_2D,1,Ft,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ft,Q.width,Q.height,0,Mt,Zt,null));else if(_.isDataTexture)if(ie.length>0){de&&ze&&e.texStorage2D(i.TEXTURE_2D,Wt,Ft,ie[0].width,ie[0].height);for(let mt=0,At=ie.length;mt<At;mt++)yt=ie[mt],de?Y&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,Mt,Zt,yt.data):e.texImage2D(i.TEXTURE_2D,mt,Ft,yt.width,yt.height,0,Mt,Zt,yt.data);_.generateMipmaps=!1}else de?(ze&&e.texStorage2D(i.TEXTURE_2D,Wt,Ft,Q.width,Q.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,Mt,Zt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,Q.width,Q.height,0,Mt,Zt,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){de&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Ft,ie[0].width,ie[0].height,Q.depth);for(let mt=0,At=ie.length;mt<At;mt++)if(yt=ie[mt],_.format!==Ai)if(Mt!==null)if(de){if(Y)if(_.layerUpdates.size>0){const Yt=ku(yt.width,yt.height,_.format,_.type);for(const qt of _.layerUpdates){const ye=yt.data.subarray(qt*Yt/yt.data.BYTES_PER_ELEMENT,(qt+1)*Yt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,qt,yt.width,yt.height,1,Mt,ye)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,yt.width,yt.height,Q.depth,Mt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Ft,yt.width,yt.height,Q.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,yt.width,yt.height,Q.depth,Mt,Zt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Ft,yt.width,yt.height,Q.depth,0,Mt,Zt,yt.data)}else{de&&ze&&e.texStorage2D(i.TEXTURE_2D,Wt,Ft,ie[0].width,ie[0].height);for(let mt=0,At=ie.length;mt<At;mt++)yt=ie[mt],_.format!==Ai?Mt!==null?de?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Ft,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Y&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,yt.width,yt.height,Mt,Zt,yt.data):e.texImage2D(i.TEXTURE_2D,mt,Ft,yt.width,yt.height,0,Mt,Zt,yt.data)}else if(_.isDataArrayTexture)if(de){if(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Ft,Q.width,Q.height,Q.depth),Y)if(_.layerUpdates.size>0){const mt=ku(Q.width,Q.height,_.format,_.type);for(const At of _.layerUpdates){const Yt=Q.data.subarray(At*mt/Q.data.BYTES_PER_ELEMENT,(At+1)*mt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Q.width,Q.height,1,Mt,Zt,Yt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Mt,Zt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,Q.width,Q.height,Q.depth,0,Mt,Zt,Q.data);else if(_.isData3DTexture)de?(ze&&e.texStorage3D(i.TEXTURE_3D,Wt,Ft,Q.width,Q.height,Q.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Mt,Zt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,Q.width,Q.height,Q.depth,0,Mt,Zt,Q.data);else if(_.isFramebufferTexture){if(ze)if(de)e.texStorage2D(i.TEXTURE_2D,Wt,Ft,Q.width,Q.height);else{let mt=Q.width,At=Q.height;for(let Yt=0;Yt<Wt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Ft,mt,At,0,Mt,Zt,null),mt>>=1,At>>=1}}else if(ie.length>0){if(de&&ze){const mt=st(ie[0]);e.texStorage2D(i.TEXTURE_2D,Wt,Ft,mt.width,mt.height)}for(let mt=0,At=ie.length;mt<At;mt++)yt=ie[mt],de?Y&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Mt,Zt,yt):e.texImage2D(i.TEXTURE_2D,mt,Ft,Mt,Zt,yt);_.generateMipmaps=!1}else if(de){if(ze){const mt=st(Q);e.texStorage2D(i.TEXTURE_2D,Wt,Ft,mt.width,mt.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Zt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Mt,Zt,Q);g(_)&&m(b),W.__version=L.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function ft(I,_,o){if(_.image.length!==6)return;const b=te(I,_),S=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+o);const L=n.get(S);if(S.version!==L.__version||b===!0){e.activeTexture(i.TEXTURE0+o);const W=Ye.getPrimaries(Ye.workingColorSpace),X=_.colorSpace===ys?null:Ye.getPrimaries(_.colorSpace),K=_.colorSpace===ys||W===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const Tt=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let At=0;At<6;At++)!Tt&&!Q?Mt[At]=w(_.image[At],!0,s.maxCubemapSize):Mt[At]=Q?_.image[At].image:_.image[At],Mt[At]=Lt(_,Mt[At]);const Zt=Mt[0],Ft=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),ie=C(_.internalFormat,Ft,yt,_.colorSpace),de=_.isVideoTexture!==!0,ze=L.__version===void 0||b===!0,Y=S.dataReady;let Wt=B(_,Zt);xe(i.TEXTURE_CUBE_MAP,_);let mt;if(Tt){de&&ze&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ie,Zt.width,Zt.height);for(let At=0;At<6;At++){mt=Mt[At].mipmaps;for(let Yt=0;Yt<mt.length;Yt++){const qt=mt[Yt];_.format!==Ai?Ft!==null?de?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,qt.width,qt.height,Ft,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,ie,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,0,0,qt.width,qt.height,Ft,yt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt,ie,qt.width,qt.height,0,Ft,yt,qt.data)}}}else{if(mt=_.mipmaps,de&&ze){mt.length>0&&Wt++;const At=st(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,ie,At.width,At.height)}for(let At=0;At<6;At++)if(Q){de?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Mt[At].width,Mt[At].height,Ft,yt,Mt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ie,Mt[At].width,Mt[At].height,0,Ft,yt,Mt[At].data);for(let Yt=0;Yt<mt.length;Yt++){const ye=mt[Yt].image[At].image;de?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,ye.width,ye.height,Ft,yt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,ie,ye.width,ye.height,0,Ft,yt,ye.data)}}else{de?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Ft,yt,Mt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,ie,Ft,yt,Mt[At]);for(let Yt=0;Yt<mt.length;Yt++){const qt=mt[Yt];de?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,0,0,Ft,yt,qt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Yt+1,ie,Ft,yt,qt.image[At])}}}g(_)&&m(i.TEXTURE_CUBE_MAP),L.__version=S.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Bt(I,_,o,b,S,L){const W=r.convert(o.format,o.colorSpace),X=r.convert(o.type),K=C(o.internalFormat,W,X,o.colorSpace),Tt=n.get(_),Q=n.get(o);if(Q.__renderTarget=_,!Tt.__hasExternalTextures){const Mt=Math.max(1,_.width>>L),Zt=Math.max(1,_.height>>L);S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?e.texImage3D(S,L,K,Mt,Zt,_.depth,0,W,X,null):e.texImage2D(S,L,K,Mt,Zt,0,W,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,b,S,Q.__webglTexture,0,_t(_)):(S===i.TEXTURE_2D||S>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,b,S,Q.__webglTexture,L),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(I,_,o){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){const b=_.depthTexture,S=b&&b.isDepthTexture?b.type:null,L=T(_.stencilBuffer,S),W=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_t(_);xt(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,L,_.width,_.height):o?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,L,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,L,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,I)}else{const b=_.textures;for(let S=0;S<b.length;S++){const L=b[S],W=r.convert(L.format,L.colorSpace),X=r.convert(L.type),K=C(L.internalFormat,W,X,L.colorSpace),Tt=_t(_);o&&xt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,K,_.width,_.height):xt(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const b=n.get(_.depthTexture);b.__renderTarget=_,(!b.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),pt(_.depthTexture,0);const S=b.__webglTexture,L=_t(_);if(_.depthTexture.format===Go)xt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else if(_.depthTexture.format===Vo)xt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0);else throw new Error("Unknown depthTexture format")}function Le(I){const _=n.get(I),o=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){const b=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),b){const S=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,b.removeEventListener("dispose",S)};b.addEventListener("dispose",S),_.__depthDisposeCallback=S}_.__boundDepthTexture=b}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(o)throw new Error("target.depthTexture not supported in Cube render targets");ae(_.__webglFramebuffer,I)}else if(o){_.__webglDepthbuffer=[];for(let b=0;b<6;b++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[b]),_.__webglDepthbuffer[b]===void 0)_.__webglDepthbuffer[b]=i.createRenderbuffer(),Ot(_.__webglDepthbuffer[b],I,!1);else{const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=_.__webglDepthbuffer[b];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,L)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ot(_.__webglDepthbuffer,I,!1);else{const b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,S),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,S)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,_,o){const b=n.get(I);_!==void 0&&Bt(b.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),o!==void 0&&Le(I)}function Oe(I){const _=I.texture,o=n.get(I),b=n.get(_);I.addEventListener("dispose",F);const S=I.textures,L=I.isWebGLCubeRenderTarget===!0,W=S.length>1;if(W||(b.__webglTexture===void 0&&(b.__webglTexture=i.createTexture()),b.__version=_.version,a.memory.textures++),L){o.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0){o.__webglFramebuffer[X]=[];for(let K=0;K<_.mipmaps.length;K++)o.__webglFramebuffer[X][K]=i.createFramebuffer()}else o.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){o.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)o.__webglFramebuffer[X]=i.createFramebuffer()}else o.__webglFramebuffer=i.createFramebuffer();if(W)for(let X=0,K=S.length;X<K;X++){const Tt=n.get(S[X]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&xt(I)===!1){o.__webglMultisampledFramebuffer=i.createFramebuffer(),o.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let X=0;X<S.length;X++){const K=S[X];o.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,o.__webglColorRenderbuffer[X]);const Tt=r.convert(K.format,K.colorSpace),Q=r.convert(K.type),Mt=C(K.internalFormat,Tt,Q,K.colorSpace,I.isXRRenderTarget===!0),Zt=_t(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Mt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,o.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(o.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(o.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture),xe(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Bt(o.__webglFramebuffer[X][K],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else Bt(o.__webglFramebuffer[X],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(_)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let X=0,K=S.length;X<K;X++){const Tt=S[X],Q=n.get(Tt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),xe(i.TEXTURE_2D,Tt),Bt(o.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,0),g(Tt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,b.__webglTexture),xe(X,_),_.mipmaps&&_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Bt(o.__webglFramebuffer[K],I,_,i.COLOR_ATTACHMENT0,X,K);else Bt(o.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,X,0);g(_)&&m(X),e.unbindTexture()}I.depthBuffer&&Le(I)}function Ge(I){const _=I.textures;for(let o=0,b=_.length;o<b;o++){const S=_[o];if(g(S)){const L=A(I),W=n.get(S).__webglTexture;e.bindTexture(L,W),m(L),e.unbindTexture()}}}const Se=[],H=[];function nn(I){if(I.samples>0){if(xt(I)===!1){const _=I.textures,o=I.width,b=I.height;let S=i.COLOR_BUFFER_BIT;const L=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(I),X=_.length>1;if(X)for(let K=0;K<_.length;K++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let K=0;K<_.length;K++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(S|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(S|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);const Tt=n.get(_[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,o,b,0,0,o,b,S,i.NEAREST),c===!0&&(Se.length=0,H.length=0,Se.push(i.COLOR_ATTACHMENT0+K),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(L),H.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let K=0;K<_.length;K++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);const Tt=n.get(_[K]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function xt(I){const _=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function gt(I){const _=a.render.frame;d.get(I)!==_&&(d.set(I,_),I.update())}function Lt(I,_){const o=I.colorSpace,b=I.format,S=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||o!==Qr&&o!==ys&&(Ye.getTransfer(o)===je?(b!==Ai||S!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",o)),_}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=et,this.setTexture2D=pt,this.setTexture2DArray=lt,this.setTexture3D=Et,this.setTextureCube=at,this.rebindTextures=ce,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=xt}function Dx(i,t){function e(n,s=ys){let r;const a=Ye.getTransfer(s);if(n===is)return i.UNSIGNED_BYTE;if(n===Hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===Bh)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===ji)return i.FLOAT;if(n===Jo)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Nf)return i.RGB;if(n===Ai)return i.RGBA;if(n===Ff)return i.LUMINANCE;if(n===kf)return i.LUMINANCE_ALPHA;if(n===Go)return i.DEPTH_COMPONENT;if(n===Vo)return i.DEPTH_STENCIL;if(n===Of)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===zf)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===Qa||n===tl||n===el||n===nl)if(a===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ih||n===sh)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oh||n===ah||n===lh||n===ch||n===hh||n===dh||n===uh||n===fh||n===ph||n===mh||n===gh||n===_h||n===vh||n===xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===Mh||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bf||n===Sh||n===bh||n===wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ds({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nx extends so{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",c=1,h=null,d=null,u=null,f=null,p=null,x=null;const w=new Ux,g=e.getContextAttributes();let m=null,A=null;const C=[],T=[],B=new dt;let N=null;const F=new ai;F.viewport=new tn;const P=new ai;P.viewport=new tn;const y=[F,P],E=new e1;let z=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let ft=C[ct];return ft===void 0&&(ft=new oc,C[ct]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(ct){let ft=C[ct];return ft===void 0&&(ft=new oc,C[ct]=ft),ft.getGripSpace()},this.getHand=function(ct){let ft=C[ct];return ft===void 0&&(ft=new oc,C[ct]=ft),ft.getHandSpace()};function tt(ct){const ft=T.indexOf(ct.inputSource);if(ft===-1)return;const Bt=C[ft];Bt!==void 0&&(Bt.update(ct.inputSource,ct.frame,h||a),Bt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function ut(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",pt);for(let ct=0;ct<C.length;ct++){const ft=T[ct];ft!==null&&(T[ct]=null,C[ct].disconnect(ft))}z=null,et=null,w.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,A=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){l=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",pt),g.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Ot=null,ae=null;g.depth&&(ae=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=g.stencil?Vo:Go,Ot=g.stencil?Ho:lr);const Le={colorFormat:e.RGBA8,depthFormat:ae,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new cr(f.textureWidth,f.textureHeight,{format:Ai,type:is,depthTexture:new Qf(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new cr(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:is,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pt(ct){for(let ft=0;ft<ct.removed.length;ft++){const Bt=ct.removed[ft],Ot=T.indexOf(Bt);Ot>=0&&(T[Ot]=null,C[Ot].disconnect(Bt))}for(let ft=0;ft<ct.added.length;ft++){const Bt=ct.added[ft];let Ot=T.indexOf(Bt);if(Ot===-1){for(let Le=0;Le<C.length;Le++)if(Le>=T.length){T.push(Bt),Ot=Le;break}else if(T[Le]===null){T[Le]=Bt,Ot=Le;break}if(Ot===-1)break}const ae=C[Ot];ae&&ae.connect(Bt)}}const lt=new k,Et=new k;function at(ct,ft,Bt){lt.setFromMatrixPosition(ft.matrixWorld),Et.setFromMatrixPosition(Bt.matrixWorld);const Ot=lt.distanceTo(Et),ae=ft.projectionMatrix.elements,Le=Bt.projectionMatrix.elements,ce=ae[14]/(ae[10]-1),Oe=ae[14]/(ae[10]+1),Ge=(ae[9]+1)/ae[5],Se=(ae[9]-1)/ae[5],H=(ae[8]-1)/ae[0],nn=(Le[8]+1)/Le[0],_t=ce*H,xt=ce*nn,gt=Ot/(-H+nn),Lt=gt*-H;if(ft.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Lt),ct.translateZ(gt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),ae[10]===-1)ct.projectionMatrix.copy(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const st=ce+gt,I=Oe+gt,_=_t-Lt,o=xt+(Ot-Lt),b=Ge*Oe/I*st,S=Se*Oe/I*st;ct.projectionMatrix.makePerspective(_,o,b,S,st,I),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function kt(ct,ft){ft===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(ft.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let ft=ct.near,Bt=ct.far;w.texture!==null&&(w.depthNear>0&&(ft=w.depthNear),w.depthFar>0&&(Bt=w.depthFar)),E.near=P.near=F.near=ft,E.far=P.far=F.far=Bt,(z!==E.near||et!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),z=E.near,et=E.far),F.layers.mask=ct.layers.mask|2,P.layers.mask=ct.layers.mask|4,E.layers.mask=F.layers.mask|P.layers.mask;const Ot=ct.parent,ae=E.cameras;kt(E,Ot);for(let Le=0;Le<ae.length;Le++)kt(ae[Le],Ot);ae.length===2?at(E,F,P):E.projectionMatrix.copy(F.projectionMatrix),zt(ct,E,Ot)};function zt(ct,ft,Bt){Bt===null?ct.matrix.copy(ft.matrixWorld):(ct.matrix.copy(Bt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(ft.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ft.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Wo*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ct){c=ct,f!==null&&(f.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(E)};let $t=null;function xe(ct,ft){if(d=ft.getViewerPose(h||a),x=ft,d!==null){const Bt=d.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Ot=!1;Bt.length!==E.cameras.length&&(E.cameras.length=0,Ot=!0);for(let ce=0;ce<Bt.length;ce++){const Oe=Bt[ce];let Ge=null;if(p!==null)Ge=p.getViewport(Oe);else{const H=u.getViewSubImage(f,Oe);Ge=H.viewport,ce===0&&(t.setRenderTargetTextures(A,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(A))}let Se=y[ce];Se===void 0&&(Se=new ai,Se.layers.enable(ce),Se.viewport=new tn,y[ce]=Se),Se.matrix.fromArray(Oe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Oe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ce===0&&(E.matrix.copy(Se.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ot===!0&&E.cameras.push(Se)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const ce=u.getDepthInformation(Bt[0]);ce&&ce.isValid&&ce.texture&&w.init(t,ce,s.renderState)}}for(let Bt=0;Bt<C.length;Bt++){const Ot=T[Bt],ae=C[Bt];Ot!==null&&ae!==void 0&&ae.update(Ot,ft,h||a)}$t&&$t(ct,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),x=null}const te=new d0;te.setAnimationLoop(xe),this.setAnimationLoop=function(ct){$t=ct},this.dispose=function(){}}}const Xs=new zi,Fx=new en;function kx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,C,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),w(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,A,C):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const A=t.get(m),C=A.envMap,T=A.envMapRotation;C&&(g.envMap.value=C,Xs.copy(T),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Xs)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,A,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=C*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function w(g,m){const A=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,C){const T=C.program;n.uniformBlockBinding(A,T)}function h(A,C){let T=s[A.id];T===void 0&&(x(A),T=d(A),s[A.id]=T,A.addEventListener("dispose",g));const B=C.program;n.updateUBOMapping(A,B);const N=t.render.frame;r[A.id]!==N&&(f(A),r[A.id]=N)}function d(A){const C=u();A.__bindingPointIndex=C;const T=i.createBuffer(),B=A.__size,N=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,B,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,T),T}function u(){for(let A=0;A<l;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const C=s[A.id],T=A.uniforms,B=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let N=0,F=T.length;N<F;N++){const P=Array.isArray(T[N])?T[N]:[T[N]];for(let y=0,E=P.length;y<E;y++){const z=P[y];if(p(z,N,y,B)===!0){const et=z.__offset,tt=Array.isArray(z.value)?z.value:[z.value];let ut=0;for(let pt=0;pt<tt.length;pt++){const lt=tt[pt],Et=w(lt);typeof lt=="number"||typeof lt=="boolean"?(z.__data[0]=lt,i.bufferSubData(i.UNIFORM_BUFFER,et+ut,z.__data)):lt.isMatrix3?(z.__data[0]=lt.elements[0],z.__data[1]=lt.elements[1],z.__data[2]=lt.elements[2],z.__data[3]=0,z.__data[4]=lt.elements[3],z.__data[5]=lt.elements[4],z.__data[6]=lt.elements[5],z.__data[7]=0,z.__data[8]=lt.elements[6],z.__data[9]=lt.elements[7],z.__data[10]=lt.elements[8],z.__data[11]=0):(lt.toArray(z.__data,ut),ut+=Et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,et,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,C,T,B){const N=A.value,F=C+"_"+T;if(B[F]===void 0)return typeof N=="number"||typeof N=="boolean"?B[F]=N:B[F]=N.clone(),!0;{const P=B[F];if(typeof N=="number"||typeof N=="boolean"){if(P!==N)return B[F]=N,!0}else if(P.equals(N)===!1)return P.copy(N),!0}return!1}function x(A){const C=A.uniforms;let T=0;const B=16;for(let F=0,P=C.length;F<P;F++){const y=Array.isArray(C[F])?C[F]:[C[F]];for(let E=0,z=y.length;E<z;E++){const et=y[E],tt=Array.isArray(et.value)?et.value:[et.value];for(let ut=0,pt=tt.length;ut<pt;ut++){const lt=tt[ut],Et=w(lt),at=T%B,kt=at%Et.boundary,zt=at+kt;T+=kt,zt!==0&&B-zt<Et.storage&&(T+=B-zt),et.__data=new Float32Array(Et.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=T,T+=Et.storage}}}const N=T%B;return N>0&&(T+=B-N),A.__size=T,A.__cache={},this}function w(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function g(A){const C=A.target;C.removeEventListener("dispose",g);const T=a.indexOf(C.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(const A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:h,dispose:m}}class zx{constructor(t={}){const{canvas:e=Pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=new Uint32Array(4),w=new Int32Array(4);let g=null,m=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let B=!1;this._outputColorSpace=Qe;let N=0,F=0,P=null,y=-1,E=null;const z=new tn,et=new tn;let tt=null;const ut=new ee(0);let pt=0,lt=e.width,Et=e.height,at=1,kt=null,zt=null;const $t=new tn(0,0,lt,Et),xe=new tn(0,0,lt,Et);let te=!1;const ct=new Kh;let ft=!1,Bt=!1;const Ot=new en,ae=new en,Le=new k,ce=new tn,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function Se(){return P===null?at:1}let H=n;function nn(R,U){return e.getContext(R,U)}try{const R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zh}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",qt,!1),H===null){const U="webgl2";if(H=nn(U,R),H===null)throw nn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let _t,xt,gt,Lt,st,I,_,o,b,S,L,W,X,K,Tt,Q,Mt,Zt,Ft,yt,ie,de,ze,Y;function Wt(){_t=new $_(H),_t.init(),de=new Dx(H,_t),xt=new G_(H,_t,t,de),gt=new Rx(H,_t),xt.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),Lt=new j_(H),st=new gx,I=new Px(H,_t,gt,st,xt,de,Lt),_=new W_(T),o=new Z_(T),b=new s1(H),ze=new B_(H,b),S=new K_(H,b,Lt,ze),L=new tv(H,S,b,Lt),Ft=new Q_(H,xt,I),Q=new V_(st),W=new mx(T,_,o,_t,xt,ze,Q),X=new kx(T,st),K=new vx,Tt=new wx(_t),Zt=new z_(T,_,o,gt,L,p,c),Mt=new Ax(T,L,xt),Y=new Ox(H,Lt,xt,gt),yt=new H_(H,_t,Lt),ie=new J_(H,_t,Lt),Lt.programs=W.programs,T.capabilities=xt,T.extensions=_t,T.properties=st,T.renderLists=K,T.shadowMap=Mt,T.state=gt,T.info=Lt}Wt();const mt=new Nx(T,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=_t.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=_t.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(R){R!==void 0&&(at=R,this.setSize(lt,Et,!1))},this.getSize=function(R){return R.set(lt,Et)},this.setSize=function(R,U,it=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=R,Et=U,e.width=Math.floor(R*at),e.height=Math.floor(U*at),it===!0&&(e.style.width=R+"px",e.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(lt*at,Et*at).floor()},this.setDrawingBufferSize=function(R,U,it){lt=R,Et=U,at=it,e.width=Math.floor(R*it),e.height=Math.floor(U*it),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy($t)},this.setViewport=function(R,U,it,nt){R.isVector4?$t.set(R.x,R.y,R.z,R.w):$t.set(R,U,it,nt),gt.viewport(z.copy($t).multiplyScalar(at).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,U,it,nt){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,U,it,nt),gt.scissor(et.copy(xe).multiplyScalar(at).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){gt.setScissorTest(te=R)},this.setOpaqueSort=function(R){kt=R},this.setTransparentSort=function(R){zt=R},this.getClearColor=function(R){return R.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,it=!0){let nt=0;if(R){let $=!1;if(P!==null){const Pt=P.texture.format;$=Pt===Xh||Pt===Wh||Pt===Vh}if($){const Pt=P.texture.type,Ht=Pt===is||Pt===lr||Pt===Bo||Pt===Ho||Pt===Hh||Pt===Gh,Kt=Zt.getClearColor(),Jt=Zt.getClearAlpha(),fe=Kt.r,ue=Kt.g,oe=Kt.b;Ht?(x[0]=fe,x[1]=ue,x[2]=oe,x[3]=Jt,H.clearBufferuiv(H.COLOR,0,x)):(w[0]=fe,w[1]=ue,w[2]=oe,w[3]=Jt,H.clearBufferiv(H.COLOR,0,w))}else nt|=H.COLOR_BUFFER_BIT}U&&(nt|=H.DEPTH_BUFFER_BIT),it&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Zt.dispose(),K.dispose(),Tt.dispose(),st.dispose(),_.dispose(),o.dispose(),L.dispose(),ze.dispose(),Y.dispose(),W.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",gi),mt.removeEventListener("sessionend",Ns),zn.stop()};function At(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const R=Lt.autoReset,U=Mt.enabled,it=Mt.autoUpdate,nt=Mt.needsUpdate,$=Mt.type;Wt(),Lt.autoReset=R,Mt.enabled=U,Mt.autoUpdate=it,Mt.needsUpdate=nt,Mt.type=$}function qt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){const U=R.target;U.removeEventListener("dispose",ye),hn(U)}function hn(R){Pn(R),st.remove(R)}function Pn(R){const U=st.get(R).programs;U!==void 0&&(U.forEach(function(it){W.releaseProgram(it)}),R.isShaderMaterial&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,it,nt,$,Pt){U===null&&(U=Oe);const Ht=$.isMesh&&$.matrixWorld.determinant()<0,Kt=na(R,U,it,nt,$);gt.setMaterial(nt,Ht);let Jt=it.index,fe=1;if(nt.wireframe===!0){if(Jt=S.getWireframeAttribute(it),Jt===void 0)return;fe=2}const ue=it.drawRange,oe=it.attributes.position;let Te=ue.start*fe,Re=(ue.start+ue.count)*fe;Pt!==null&&(Te=Math.max(Te,Pt.start*fe),Re=Math.min(Re,(Pt.start+Pt.count)*fe)),Jt!==null?(Te=Math.max(Te,0),Re=Math.min(Re,Jt.count)):oe!=null&&(Te=Math.max(Te,0),Re=Math.min(Re,oe.count));const Be=Re-Te;if(Be<0||Be===1/0)return;ze.setup($,nt,Kt,it,Jt);let Ke,Pe=yt;if(Jt!==null&&(Ke=b.get(Jt),Pe=ie,Pe.setIndex(Ke)),$.isMesh)nt.wireframe===!0?(gt.setLineWidth(nt.wireframeLinewidth*Se()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if($.isLine){let le=nt.linewidth;le===void 0&&(le=1),gt.setLineWidth(le*Se()),$.isLineSegments?Pe.setMode(H.LINES):$.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else $.isPoints?Pe.setMode(H.POINTS):$.isSprite&&Pe.setMode(H.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)sl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Pe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const le=$._multiDrawStarts,vn=$._multiDrawCounts,De=$._multiDrawCount,Nn=Jt?b.get(Jt).bytesPerElement:1,Di=st.get(nt).currentProgram.getUniforms();for(let Fn=0;Fn<De;Fn++)Di.setValue(H,"_gl_DrawID",Fn),Pe.render(le[Fn]/Nn,vn[Fn])}else if($.isInstancedMesh)Pe.renderInstances(Te,Be,$.count);else if(it.isInstancedBufferGeometry){const le=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,vn=Math.min(it.instanceCount,le);Pe.renderInstances(Te,Be,vn)}else Pe.render(Te,Be)};function Ze(R,U,it){R.transparent===!0&&R.side===Xn&&R.forceSinglePass===!1?(R.side=qn,R.needsUpdate=!0,as(R,U,it),R.side=Ps,R.needsUpdate=!0,as(R,U,it),R.side=Xn):as(R,U,it)}this.compile=function(R,U,it=null){it===null&&(it=R),m=Tt.get(it),m.init(U),C.push(m),it.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),R!==it&&R.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const nt=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){const Kt=Pt[Ht];Ze(Kt,it,$),nt.add(Kt)}else Ze(Pt,it,$),nt.add(Pt)}),m=C.pop(),nt},this.compileAsync=function(R,U,it=null){const nt=this.compile(R,U,it);return new Promise($=>{function Pt(){if(nt.forEach(function(Ht){st.get(Ht).currentProgram.isReady()&&nt.delete(Ht)}),nt.size===0){$(R);return}setTimeout(Pt,10)}_t.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let pn=null;function wn(R){pn&&pn(R)}function gi(){zn.stop()}function Ns(){zn.start()}const zn=new d0;zn.setAnimationLoop(wn),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(R){pn=R,mt.setAnimationLoop(R),R===null?zn.stop():zn.start()},mt.addEventListener("sessionstart",gi),mt.addEventListener("sessionend",Ns),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(U),U=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,U,P),m=Tt.get(R,C.length),m.init(U),C.push(m),ae.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ct.setFromProjectionMatrix(ae),Bt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Bt),g=K.get(R,A.length),g.init(),A.push(g),mt.enabled===!0&&mt.isPresenting===!0){const Pt=T.xr.getDepthSensingMesh();Pt!==null&&ni(Pt,U,-1/0,T.sortObjects)}ni(R,U,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(kt,zt),Ge=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ge&&Zt.addToRenderList(g,R),this.info.render.frame++,ft===!0&&Q.beginShadows();const it=m.state.shadowsArray;Mt.render(it,R,U),ft===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=g.opaque,$=g.transmissive;if(m.setupLights(),U.isArrayCamera){const Pt=U.cameras;if($.length>0)for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++){const Jt=Pt[Ht];di(nt,$,R,Jt)}Ge&&Zt.render(R);for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++){const Jt=Pt[Ht];Pi(g,R,Jt,Jt.viewport)}}else $.length>0&&di(nt,$,R,U),Ge&&Zt.render(R),Pi(g,R,U);P!==null&&F===0&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(T,R,U),ze.resetDefaultState(),y=-1,E=null,C.pop(),C.length>0?(m=C[C.length-1],ft===!0&&Q.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function ni(R,U,it,nt){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ct.intersectsSprite(R)){nt&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ae);const Ht=L.update(R),Kt=R.material;Kt.visible&&g.push(R,Ht,Kt,it,ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ct.intersectsObject(R))){const Ht=L.update(R),Kt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ce.copy(Ht.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(ae)),Array.isArray(Kt)){const Jt=Ht.groups;for(let fe=0,ue=Jt.length;fe<ue;fe++){const oe=Jt[fe],Te=Kt[oe.materialIndex];Te&&Te.visible&&g.push(R,Ht,Te,it,ce.z,oe)}}else Kt.visible&&g.push(R,Ht,Kt,it,ce.z,null)}}const Pt=R.children;for(let Ht=0,Kt=Pt.length;Ht<Kt;Ht++)ni(Pt[Ht],U,it,nt)}function Pi(R,U,it,nt){const $=R.opaque,Pt=R.transmissive,Ht=R.transparent;m.setupLightsView(it),ft===!0&&Q.setGlobalState(T.clippingPlanes,it),nt&&gt.viewport(z.copy(nt)),$.length>0&&os($,U,it),Pt.length>0&&os(Pt,U,it),Ht.length>0&&os(Ht,U,it),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function di(R,U,it,nt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[nt.id]===void 0&&(m.state.transmissionRenderTarget[nt.id]=new cr(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?Jo:is,minFilter:er,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const Pt=m.state.transmissionRenderTarget[nt.id],Ht=nt.viewport||z;Pt.setSize(Ht.z*T.transmissionResolutionScale,Ht.w*T.transmissionResolutionScale);const Kt=T.getRenderTarget();T.setRenderTarget(Pt),T.getClearColor(ut),pt=T.getClearAlpha(),pt<1&&T.setClearColor(16777215,.5),T.clear(),Ge&&Zt.render(it);const Jt=T.toneMapping;T.toneMapping=Cs;const fe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),m.setupLightsView(nt),ft===!0&&Q.setGlobalState(T.clippingPlanes,nt),os(R,it,nt),I.updateMultisampleRenderTarget(Pt),I.updateRenderTargetMipmap(Pt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let oe=0,Te=U.length;oe<Te;oe++){const Re=U[oe],Be=Re.object,Ke=Re.geometry,Pe=Re.material,le=Re.group;if(Pe.side===Xn&&Be.layers.test(nt.layers)){const vn=Pe.side;Pe.side=qn,Pe.needsUpdate=!0,ur(Be,it,nt,Ke,Pe,le),Pe.side=vn,Pe.needsUpdate=!0,ue=!0}}ue===!0&&(I.updateMultisampleRenderTarget(Pt),I.updateRenderTargetMipmap(Pt))}T.setRenderTarget(Kt),T.setClearColor(ut,pt),fe!==void 0&&(nt.viewport=fe),T.toneMapping=Jt}function os(R,U,it){const nt=U.isScene===!0?U.overrideMaterial:null;for(let $=0,Pt=R.length;$<Pt;$++){const Ht=R[$],Kt=Ht.object,Jt=Ht.geometry,fe=Ht.group;let ue=Ht.material;ue.allowOverride===!0&&nt!==null&&(ue=nt),Kt.layers.test(it.layers)&&ur(Kt,U,it,Jt,ue,fe)}}function ur(R,U,it,nt,$,Pt){R.onBeforeRender(T,U,it,nt,$,Pt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(T,U,it,nt,R,Pt),$.transparent===!0&&$.side===Xn&&$.forceSinglePass===!1?($.side=qn,$.needsUpdate=!0,T.renderBufferDirect(it,U,nt,$,R,Pt),$.side=Ps,$.needsUpdate=!0,T.renderBufferDirect(it,U,nt,$,R,Pt),$.side=Xn):T.renderBufferDirect(it,U,nt,$,R,Pt),R.onAfterRender(T,U,it,nt,$,Pt)}function as(R,U,it){U.isScene!==!0&&(U=Oe);const nt=st.get(R),$=m.state.lights,Pt=m.state.shadowsArray,Ht=$.state.version,Kt=W.getParameters(R,$.state,Pt,U,it),Jt=W.getProgramCacheKey(Kt);let fe=nt.programs;nt.environment=R.isMeshStandardMaterial?U.environment:null,nt.fog=U.fog,nt.envMap=(R.isMeshStandardMaterial?o:_).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,fe===void 0&&(R.addEventListener("dispose",ye),fe=new Map,nt.programs=fe);let ue=fe.get(Jt);if(ue!==void 0){if(nt.currentProgram===ue&&nt.lightsStateVersion===Ht)return fr(R,Kt),ue}else Kt.uniforms=W.getUniforms(R),R.onBeforeCompile(Kt,T),ue=W.acquireProgram(Kt,Jt),fe.set(Jt,ue),nt.uniforms=Kt.uniforms;const oe=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(oe.clippingPlanes=Q.uniform),fr(R,Kt),nt.needsLights=ho(R),nt.lightsStateVersion=Ht,nt.needsLights&&(oe.ambientLightColor.value=$.state.ambient,oe.lightProbe.value=$.state.probe,oe.directionalLights.value=$.state.directional,oe.directionalLightShadows.value=$.state.directionalShadow,oe.spotLights.value=$.state.spot,oe.spotLightShadows.value=$.state.spotShadow,oe.rectAreaLights.value=$.state.rectArea,oe.ltc_1.value=$.state.rectAreaLTC1,oe.ltc_2.value=$.state.rectAreaLTC2,oe.pointLights.value=$.state.point,oe.pointLightShadows.value=$.state.pointShadow,oe.hemisphereLights.value=$.state.hemi,oe.directionalShadowMap.value=$.state.directionalShadowMap,oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,oe.spotShadowMap.value=$.state.spotShadowMap,oe.spotLightMatrix.value=$.state.spotLightMatrix,oe.spotLightMap.value=$.state.spotLightMap,oe.pointShadowMap.value=$.state.pointShadowMap,oe.pointShadowMatrix.value=$.state.pointShadowMatrix),nt.currentProgram=ue,nt.uniformsList=null,ue}function ls(R){if(R.uniformsList===null){const U=R.currentProgram.getUniforms();R.uniformsList=rl.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function fr(R,U){const it=st.get(R);it.outputColorSpace=U.outputColorSpace,it.batching=U.batching,it.batchingColor=U.batchingColor,it.instancing=U.instancing,it.instancingColor=U.instancingColor,it.instancingMorph=U.instancingMorph,it.skinning=U.skinning,it.morphTargets=U.morphTargets,it.morphNormals=U.morphNormals,it.morphColors=U.morphColors,it.morphTargetsCount=U.morphTargetsCount,it.numClippingPlanes=U.numClippingPlanes,it.numIntersection=U.numClipIntersection,it.vertexAlphas=U.vertexAlphas,it.vertexTangents=U.vertexTangents,it.toneMapping=U.toneMapping}function na(R,U,it,nt,$){U.isScene!==!0&&(U=Oe),I.resetTextureUnits();const Pt=U.fog,Ht=nt.isMeshStandardMaterial?U.environment:null,Kt=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qr,Jt=(nt.isMeshStandardMaterial?o:_).get(nt.envMap||Ht),fe=nt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ue=!!it.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),oe=!!it.morphAttributes.position,Te=!!it.morphAttributes.normal,Re=!!it.morphAttributes.color;let Be=Cs;nt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=T.toneMapping);const Ke=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Pe=Ke!==void 0?Ke.length:0,le=st.get(nt),vn=m.state.lights;if(ft===!0&&(Bt===!0||R!==E)){const on=R===E&&nt.id===y;Q.setState(nt,R,on)}let De=!1;nt.version===le.__version?(le.needsLights&&le.lightsStateVersion!==vn.state.version||le.outputColorSpace!==Kt||$.isBatchedMesh&&le.batching===!1||!$.isBatchedMesh&&le.batching===!0||$.isBatchedMesh&&le.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&le.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&le.instancing===!1||!$.isInstancedMesh&&le.instancing===!0||$.isSkinnedMesh&&le.skinning===!1||!$.isSkinnedMesh&&le.skinning===!0||$.isInstancedMesh&&le.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&le.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&le.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&le.instancingMorph===!1&&$.morphTexture!==null||le.envMap!==Jt||nt.fog===!0&&le.fog!==Pt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Q.numPlanes||le.numIntersection!==Q.numIntersection)||le.vertexAlphas!==fe||le.vertexTangents!==ue||le.morphTargets!==oe||le.morphNormals!==Te||le.morphColors!==Re||le.toneMapping!==Be||le.morphTargetsCount!==Pe)&&(De=!0):(De=!0,le.__version=nt.version);let Nn=le.currentProgram;De===!0&&(Nn=as(nt,U,$));let Di=!1,Fn=!1,jn=!1;const pe=Nn.getUniforms(),sn=le.uniforms;if(gt.useProgram(Nn.program)&&(Di=!0,Fn=!0,jn=!0),nt.id!==y&&(y=nt.id,Fn=!0),Di||E!==R){gt.buffers.depth.getReversed()?(Ot.copy(R.projectionMatrix),Lm(Ot),Im(Ot),pe.setValue(H,"projectionMatrix",Ot)):pe.setValue(H,"projectionMatrix",R.projectionMatrix),pe.setValue(H,"viewMatrix",R.matrixWorldInverse);const an=pe.map.cameraPosition;an!==void 0&&an.setValue(H,Le.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&pe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,Fn=!0,jn=!0)}if($.isSkinnedMesh){pe.setOptional(H,$,"bindMatrix"),pe.setOptional(H,$,"bindMatrixInverse");const on=$.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),pe.setValue(H,"boneTexture",on.boneTexture,I))}$.isBatchedMesh&&(pe.setOptional(H,$,"batchingTexture"),pe.setValue(H,"batchingTexture",$._matricesTexture,I),pe.setOptional(H,$,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",$._indirectTexture,I),pe.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",$._colorsTexture,I));const Dn=it.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Ft.update($,it,Nn),(Fn||le.receiveShadow!==$.receiveShadow)&&(le.receiveShadow=$.receiveShadow,pe.setValue(H,"receiveShadow",$.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(sn.envMap.value=Jt,sn.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),Fn&&(pe.setValue(H,"toneMappingExposure",T.toneMappingExposure),le.needsLights&&pr(sn,jn),Pt&&nt.fog===!0&&X.refreshFogUniforms(sn,Pt),X.refreshMaterialUniforms(sn,nt,at,Et,m.state.transmissionRenderTarget[R.id]),rl.upload(H,ls(le),sn,I)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(rl.upload(H,ls(le),sn,I),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&pe.setValue(H,"center",$.center),pe.setValue(H,"modelViewMatrix",$.modelViewMatrix),pe.setValue(H,"normalMatrix",$.normalMatrix),pe.setValue(H,"modelMatrix",$.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const on=nt.uniformsGroups;for(let an=0,Fs=on.length;an<Fs;an++){const _i=on[an];Y.update(_i,Nn),Y.bind(_i,Nn)}}return Nn}function pr(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function ho(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,U,it){const nt=st.get(R);nt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),st.get(R.texture).__webglTexture=U,st.get(R.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:it,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){const it=st.get(R);it.__webglFramebuffer=U,it.__useDefaultFramebuffer=U===void 0};const mr=H.createFramebuffer();this.setRenderTarget=function(R,U=0,it=0){P=R,N=U,F=it;let nt=!0,$=null,Pt=!1,Ht=!1;if(R){const Jt=st.get(R);if(Jt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(H.FRAMEBUFFER,null),nt=!1;else if(Jt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Jt.__hasExternalTextures)I.rebindTextures(R,st.get(R.texture).__webglTexture,st.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const oe=R.depthTexture;if(Jt.__boundDepthTexture!==oe){if(oe!==null&&st.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const fe=R.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Ht=!0);const ue=st.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[U])?$=ue[U][it]:$=ue[U],Pt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=st.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?$=ue[it]:$=ue,z.copy(R.viewport),et.copy(R.scissor),tt=R.scissorTest}else z.copy($t).multiplyScalar(at).floor(),et.copy(xe).multiplyScalar(at).floor(),tt=te;if(it!==0&&($=mr),gt.bindFramebuffer(H.FRAMEBUFFER,$)&&nt&&gt.drawBuffers(R,$),gt.viewport(z),gt.scissor(et),gt.setScissorTest(tt),Pt){const Jt=st.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,Jt.__webglTexture,it)}else if(Ht){const Jt=st.get(R.texture),fe=U;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.__webglTexture,it,fe)}else if(R!==null&&it!==0){const Jt=st.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Jt.__webglTexture,it)}y=-1},this.readRenderTargetPixels=function(R,U,it,nt,$,Pt,Ht){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt){gt.bindFramebuffer(H.FRAMEBUFFER,Kt);try{const Jt=R.texture,fe=Jt.format,ue=Jt.type;if(!xt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-nt&&it>=0&&it<=R.height-$&&H.readPixels(U,it,nt,$,de.convert(fe),de.convert(ue),Pt)}finally{const Jt=P!==null?st.get(P).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,U,it,nt,$,Pt,Ht){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=st.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt)if(U>=0&&U<=R.width-nt&&it>=0&&it<=R.height-$){gt.bindFramebuffer(H.FRAMEBUFFER,Kt);const Jt=R.texture,fe=Jt.format,ue=Jt.type;if(!xt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const oe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.bufferData(H.PIXEL_PACK_BUFFER,Pt.byteLength,H.STREAM_READ),H.readPixels(U,it,nt,$,de.convert(fe),de.convert(ue),0);const Te=P!==null?st.get(P).__webglFramebuffer:null;gt.bindFramebuffer(H.FRAMEBUFFER,Te);const Re=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Dm(H,Re,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pt),H.deleteBuffer(oe),H.deleteSync(Re),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,it=0){const nt=Math.pow(2,-it),$=Math.floor(R.image.width*nt),Pt=Math.floor(R.image.height*nt),Ht=U!==null?U.x:0,Kt=U!==null?U.y:0;I.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,it,0,0,Ht,Kt,$,Pt),gt.unbindTexture()};const uo=H.createFramebuffer(),fo=H.createFramebuffer();this.copyTextureToTexture=function(R,U,it=null,nt=null,$=0,Pt=null){Pt===null&&($!==0?(sl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=$,$=0):Pt=0);let Ht,Kt,Jt,fe,ue,oe,Te,Re,Be;const Ke=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(it!==null)Ht=it.max.x-it.min.x,Kt=it.max.y-it.min.y,Jt=it.isBox3?it.max.z-it.min.z:1,fe=it.min.x,ue=it.min.y,oe=it.isBox3?it.min.z:0;else{const Dn=Math.pow(2,-$);Ht=Math.floor(Ke.width*Dn),Kt=Math.floor(Ke.height*Dn),R.isDataArrayTexture?Jt=Ke.depth:R.isData3DTexture?Jt=Math.floor(Ke.depth*Dn):Jt=1,fe=0,ue=0,oe=0}nt!==null?(Te=nt.x,Re=nt.y,Be=nt.z):(Te=0,Re=0,Be=0);const Pe=de.convert(U.format),le=de.convert(U.type);let vn;U.isData3DTexture?(I.setTexture3D(U,0),vn=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),vn=H.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),vn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);const De=H.getParameter(H.UNPACK_ROW_LENGTH),Nn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Di=H.getParameter(H.UNPACK_SKIP_PIXELS),Fn=H.getParameter(H.UNPACK_SKIP_ROWS),jn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ke.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ke.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,fe),H.pixelStorei(H.UNPACK_SKIP_ROWS,ue),H.pixelStorei(H.UNPACK_SKIP_IMAGES,oe);const pe=R.isDataArrayTexture||R.isData3DTexture,sn=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){const Dn=st.get(R),on=st.get(U),an=st.get(Dn.__renderTarget),Fs=st.get(on.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,an.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fs.__webglFramebuffer);for(let _i=0;_i<Jt;_i++)pe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(R).__webglTexture,$,oe+_i),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(U).__webglTexture,Pt,Be+_i)),H.blitFramebuffer(fe,ue,Ht,Kt,Te,Re,Ht,Kt,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||st.has(R)){const Dn=st.get(R),on=st.get(U);gt.bindFramebuffer(H.READ_FRAMEBUFFER,uo),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,fo);for(let an=0;an<Jt;an++)pe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dn.__webglTexture,$,oe+an):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dn.__webglTexture,$),sn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,Pt,Be+an):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,Pt),$!==0?H.blitFramebuffer(fe,ue,Ht,Kt,Te,Re,Ht,Kt,H.COLOR_BUFFER_BIT,H.NEAREST):sn?H.copyTexSubImage3D(vn,Pt,Te,Re,Be+an,fe,ue,Ht,Kt):H.copyTexSubImage2D(vn,Pt,Te,Re,fe,ue,Ht,Kt);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else sn?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(vn,Pt,Te,Re,Be,Ht,Kt,Jt,Pe,le,Ke.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(vn,Pt,Te,Re,Be,Ht,Kt,Jt,Pe,Ke.data):H.texSubImage3D(vn,Pt,Te,Re,Be,Ht,Kt,Jt,Pe,le,Ke):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pt,Te,Re,Ht,Kt,Pe,le,Ke.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pt,Te,Re,Ke.width,Ke.height,Pe,Ke.data):H.texSubImage2D(H.TEXTURE_2D,Pt,Te,Re,Ht,Kt,Pe,le,Ke);H.pixelStorei(H.UNPACK_ROW_LENGTH,De),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Di),H.pixelStorei(H.UNPACK_SKIP_ROWS,Fn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,jn),Pt===0&&U.generateMipmaps&&H.generateMipmap(vn),gt.unbindTexture()},this.copyTextureToTexture3D=function(R,U,it=null,nt=null,$=0){return sl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,U,it,nt,$)},this.initRenderTarget=function(R){st.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),gt.unbindTexture()},this.resetState=function(){N=0,F=0,P=null,gt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}}function cf(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function he(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function ge(i,t,e,n,s=.08){for(let r=0;r<16;r++){const a=n()*t,l=n()*e,c=24+n()*(Math.min(t,e)*.28),h=i.createRadialGradient(a,l,2,a,l,c),d=n()>.45;h.addColorStop(0,d?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const a=n()*t,l=n()*e,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(a,l,c,c)}}function _e(i,t=1,e=1,n=!1){const s=new Ss(i);return s.colorSpace=Qe,s.wrapS=n?Ti:ar,s.wrapT=n?Ti:ar,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function Or(i,t,e,n,s,r){const a=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,a,t,e-a);const l=16;for(let c=0;c<t;c+=l)i.fillStyle=s,i.fillRect(c,a,2,e-a),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,a,2,e-a);i.fillStyle=r,i.fillRect(0,a-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,a+2,t,3),i.fillRect(0,a-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Bx(){const i=cf(4219),t=(()=>{const[_,o]=he(256,256);o.fillStyle="#8E3B2E",o.fillRect(0,0,256,256);const b=8,S=256/b;for(let L=0;L<b;L++){const W=(i()-.5)*18;o.fillStyle=`rgb(${142+W}, ${59+W*.45}, ${46+W*.35})`,o.fillRect(L*S,0,S-1,256),o.strokeStyle="rgba(54, 18, 12, 0.24)",o.lineWidth=1.1;for(let X=0;X<6;X++){const K=L*S+3+i()*(S-6);o.beginPath(),o.moveTo(K,0),o.bezierCurveTo(K+(i()-.5)*4,85,K+(i()-.5)*4,170,K,256),o.stroke()}o.fillStyle="rgba(42, 16, 12, 0.55)",o.fillRect(L*S+S-2,0,2,256)}return ge(o,256,256,i,.08),_e(_,2,1)})(),e=(()=>{const[_,o]=he(256,256);o.fillStyle="#C9BCA6",o.fillRect(0,0,256,256);for(let b=0;b<28;b++){const S=i()*256,L=i()*256,W=16+i()*48,X=o.createRadialGradient(S,L,2,S,L,W);X.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),X.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=X,o.fillRect(0,0,256,256)}o.strokeStyle="rgba(84, 68, 52, 0.36)",o.lineWidth=1.1;for(let b=0;b<6;b++){let S=i()*256,L=i()*200;o.beginPath(),o.moveTo(S,L);for(let W=0;W<5;W++)S+=(i()-.5)*22,L+=8+i()*16,o.lineTo(S,L);o.stroke()}return o.fillStyle="#735C44",o.fillRect(0,236,256,20),ge(o,256,256,i,.11),_e(_,2,1)})(),n=(()=>{const[_,o]=he(256,256),b=o.createLinearGradient(0,0,0,256);return b.addColorStop(0,"#F0E4CE"),b.addColorStop(1,"#E2D2B4"),o.fillStyle=b,o.fillRect(0,0,256,256),o.fillStyle="#7D5C3C",o.fillRect(0,230,256,26),o.fillStyle="rgba(46, 30, 16, 0.4)",o.fillRect(0,229,256,2),ge(o,256,256,i,.08),_e(_,2,1)})(),s=(()=>{const[_,o]=he(512,512);o.fillStyle="#8F7B64",o.fillRect(0,0,512,512);const b=10,S=512/b;for(let L=0;L<b;L++){const W=L*S,X=(i()-.5)*18;o.fillStyle=`rgb(${142+X}, ${122+X*.8}, ${98+X*.6})`,o.fillRect(0,W,512,S-1),o.fillStyle="rgba(54, 42, 30, 0.5)",o.fillRect(0,W+S-2,512,2)}for(let L=0;L<36;L++){const W=i()*512,X=i()*512,K=18+i()*52,Tt=o.createRadialGradient(W,X,2,W,X,K);Tt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Tt.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Tt,o.fillRect(0,0,512,512)}return ge(o,512,512,i,.1),_e(_,2,2)})(),r=(()=>{const[_,o]=he(256,128);o.fillStyle="#7C8E6E",o.fillRect(0,0,256,128);for(let b=0;b<3;b++){const S=10+b*82;o.fillStyle="#6B7D5E",o.fillRect(S,14,72,98),o.strokeStyle="#DFC89E",o.lineWidth=3,o.strokeRect(S+4,18,64,90),o.fillStyle="#D4A14E",o.beginPath(),o.moveTo(S+36,52),o.lineTo(S+44,63),o.lineTo(S+36,74),o.lineTo(S+28,63),o.closePath(),o.fill(),o.fillStyle="#523620",o.beginPath(),o.arc(S+60,62,4,0,Math.PI*2),o.fill()}return ge(o,256,128,i,.08),_e(_,1,1,!0)})(),a=(()=>{const[_,o]=he(256,128);o.fillStyle="#5B3E26",o.fillRect(0,0,256,128);const b=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let S=0;S<2;S++){const L=S===0?58:118;o.fillStyle="#7A5434",o.fillRect(6,L,244,8);let W=12;for(;W<236;){const X=10+Math.floor(i()*11),K=32+Math.floor(i()*16);o.fillStyle=b[Math.floor(i()*b.length)],o.fillRect(W,L-K,X-1,K),o.strokeStyle="rgba(34, 22, 12, 0.5)",o.strokeRect(W,L-K,X-1,K),W+=X+1}}return ge(o,256,128,i,.07),_e(_,1,1,!0)})(),l=(()=>{const[_,o]=he(256,256);o.fillStyle="#F0E5CE",o.fillRect(0,0,256,256);const b=32;for(let S=0;S<256;S+=b){o.fillStyle="rgba(132, 149, 108, 0.26)",o.fillRect(S+4,0,12,176),o.fillStyle="rgba(196, 152, 86, 0.24)",o.fillRect(S+19,0,4,176);for(let L=18;L<168;L+=36)o.strokeStyle="rgba(92, 110, 68, 0.58)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S+26,L+12),o.quadraticCurveTo(S+29,L,S+26,L-10),o.stroke(),o.fillStyle="rgba(104, 124, 74, 0.62)",o.beginPath(),o.ellipse(S+23,L+2,3.2,1.8,-.5,0,Math.PI*2),o.ellipse(S+29,L-3,3.2,1.8,.5,0,Math.PI*2),o.fill(),o.fillStyle="rgba(162, 68, 52, 0.72)",o.beginPath(),o.arc(S+26,L-10,2.2,0,Math.PI*2),o.fill()}return Or(o,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),ge(o,256,256,i,.07),_e(_,2,1)})(),c=(()=>{const[_,o]=he(256,256);o.fillStyle="#EFE4CF",o.fillRect(0,0,256,256),o.strokeStyle="rgba(108, 132, 148, 0.22)",o.lineWidth=1.4;for(let L=-256;L<512;L+=42)o.beginPath(),o.moveTo(L,0),o.lineTo(L+176,176),o.moveTo(L+176,0),o.lineTo(L,176),o.stroke();const b=6,S=4;for(let L=0;L<S;L++)for(let W=0;W<b;W++){const X=(W+L%2*.5)*(256/b),K=20+L*40;o.fillStyle="rgba(112, 130, 84, 0.65)",o.beginPath(),o.ellipse(X-6,K+4,5,2.5,-.5,0,Math.PI*2),o.ellipse(X+6,K+4,5,2.5,.5,0,Math.PI*2),o.fill();const Tt=(L+W)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";o.fillStyle=Tt;for(let Q=0;Q<5;Q++){const Mt=Q/5*Math.PI*2;o.beginPath(),o.arc(X+Math.cos(Mt)*4.2,K+Math.sin(Mt)*4.2,2.8,0,Math.PI*2),o.fill()}o.fillStyle="#D8A852",o.beginPath(),o.arc(X,K,2.4,0,Math.PI*2),o.fill()}return Or(o,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),ge(o,256,256,i,.07),_e(_,2,1)})(),h=(()=>{const[_,o]=he(256,256);o.fillStyle="#B89266",o.fillRect(0,0,256,256);const b=8,S=256/b;for(let L=0;L<b;L++){const W=(i()-.5)*22;o.fillStyle=`rgb(${182+W}, ${144+W*.8}, ${100+W*.6})`,o.fillRect(L*S,0,S-1,256),o.strokeStyle="rgba(72, 46, 22, 0.25)",o.lineWidth=1.1;for(let X=0;X<6;X++){const K=L*S+4+i()*(S-8);o.beginPath(),o.moveTo(K,0),o.quadraticCurveTo(K+(i()-.5)*5,128,K,256),o.stroke()}i()>.5&&(o.fillStyle="rgba(74, 46, 22, 0.38)",o.beginPath(),o.ellipse(L*S+S*.5,40+i()*170,3.5,6,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(54, 34, 16, 0.52)",o.fillRect(L*S+S-2,0,2,256)}return o.fillStyle="#624328",o.fillRect(0,232,256,24),ge(o,256,256,i,.08),_e(_,2,1)})(),d=(()=>{const[_,o]=he(256,256);o.fillStyle="#ECDDC2",o.fillRect(0,0,256,256);for(let b=16;b<170;b+=32)for(let S=16;S<256;S+=32)o.strokeStyle="rgba(154, 114, 62, 0.38)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S,b-10),o.lineTo(S+10,b),o.lineTo(S,b+10),o.lineTo(S-10,b),o.closePath(),o.stroke(),o.fillStyle="rgba(148, 72, 54, 0.45)",o.beginPath(),o.arc(S,b,2.5,0,Math.PI*2),o.fill();return Or(o,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),ge(o,256,256,i,.07),_e(_,2,1)})(),u=(()=>{const[_,o]=he(512,512);o.fillStyle="#B48A5E",o.fillRect(0,0,512,512);const b=10,S=512/b;for(let L=0;L<b;L++){const W=L*S,X=(i()-.5)*20;o.fillStyle=`rgb(${178+X}, ${136+X*.8}, ${92+X*.6})`,o.fillRect(0,W,512,S-1);const K=60+i()*390;o.fillStyle="rgba(62, 38, 18, 0.48)",o.fillRect(K,W,2,S),o.strokeStyle="rgba(84, 54, 28, 0.2)",o.lineWidth=1.2;for(let Tt=0;Tt<5;Tt++){const Q=W+6+i()*(S-12);o.beginPath(),o.moveTo(0,Q),o.quadraticCurveTo(256,Q+(i()-.5)*6,512,Q),o.stroke()}i()>.55&&(o.fillStyle="rgba(82, 50, 24, 0.36)",o.beginPath(),o.ellipse(40+i()*430,W+S*.5,6,3,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(58, 36, 18, 0.5)",o.fillRect(0,W+S-2,512,2)}return ge(o,512,512,i,.08),_e(_,3,2)})();function f(_){return(_+34)/68*1024}function p(_){return(_+29)/58*1024}function x(_){const[o,b]=he(1024,1024),S=cf(_?9921:7713);b.fillStyle=_?"#E4ECF0":"#6E804B",b.fillRect(0,0,1024,1024);for(let W=0;W<120;W++){const X=S()*1024,K=S()*1024,Tt=45+S()*135,Q=b.createRadialGradient(X,K,4,X,K,Tt);if(_){const Mt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Q.addColorStop(0,Mt[Math.floor(S()*Mt.length)])}else{const Mt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Q.addColorStop(0,Mt[Math.floor(S()*Mt.length)])}Q.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=Q,b.fillRect(0,0,1024,1024)}function L(W,X,K,Tt,Q=.92){b.save(),b.translate(f(W),p(X)),b.scale(1,Tt/K*(68/58));const Mt=K/68*1024,Zt=b.createRadialGradient(0,0,Mt*.38,0,0,Mt);_?(Zt.addColorStop(0,`rgba(206, 212, 214, ${Q})`),Zt.addColorStop(.72,`rgba(216, 222, 226, ${Q*.72})`),Zt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Zt.addColorStop(0,`rgba(192, 170, 138, ${Q})`),Zt.addColorStop(.7,`rgba(182, 160, 128, ${Q*.74})`),Zt.addColorStop(1,"rgba(182, 160, 128, 0)")),b.fillStyle=Zt,b.beginPath(),b.arc(0,0,Mt,0,Math.PI*2),b.fill(),b.restore()}L(.4,5.1,8.8,3.6,.95),L(.3,9.8,3.2,4.4,.85),L(-8.6,1,3.2,6.2,.92),L(-6.2,4.8,3.8,2.8,.85);for(let W=0;W<650;W++){const X=-10.5+S()*20.5,K=-2.5+S()*12;if(!(K>2.4&&K<8.4&&X>-8.5&&X<8.2||X>-10.8&&X<-6.4&&K>-3.5&&K<6.5))continue;const Q=f(X),Mt=p(K),Zt=1+S()*2.2;b.fillStyle=_?S()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":S()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",b.beginPath(),b.ellipse(Q,Mt,Zt,Zt*.72,S()*Math.PI,0,Math.PI*2),b.fill()}for(let W=0;W<720;W++){const X=S()*1024,K=S()*1024;if(_)b.strokeStyle="rgba(148, 146, 138, 0.28)",b.lineWidth=1,b.beginPath(),b.moveTo(X,K),b.lineTo(X+(S()-.5)*4,K-3-S()*4),b.stroke();else if(b.strokeStyle=S()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",b.lineWidth=1.3,b.beginPath(),b.moveTo(X,K),b.lineTo(X+(S()-.5)*5,K-4-S()*6),b.stroke(),S()>.9){const Tt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(S()*4)];b.fillStyle=Tt,b.beginPath(),b.arc(X,K-5,1.8,0,Math.PI*2),b.fill()}}return ge(b,1024,1024,S,_?.05:.07),_e(o,1,1,!0)}const w=x(!1),g=x(!0),m=(()=>{const[_,o]=he(256,128);o.fillStyle="#534F47",o.fillRect(0,0,256,128);for(let b=0;b<3;b++){let S=b%2*-18;for(;S<256;){const L=28+i()*26,W=36+(i()-.5)*6,X=b*42+3,K=110+Math.floor((i()-.5)*34);o.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,o.beginPath(),o.roundRect(S+2,X,L-4,W,6),o.fill(),o.strokeStyle="rgba(38, 34, 28, 0.55)",o.lineWidth=2,o.stroke(),S+=L}}return ge(o,256,128,i,.07),_e(_,4,1)})(),A=(()=>{const[_,o]=he(256,128),b=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],S=256/16;for(let L=0;L<16;L++)o.fillStyle=b[L%b.length],o.fillRect(L*S,0,S+1,128);for(let L=0;L<128;L+=4)o.fillStyle=L%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",o.fillRect(0,L,256,2);return ge(o,256,128,i,.07),_e(_,1,1)})(),C=(()=>{const[_,o]=he(256,256);o.fillStyle="#966A42",o.fillRect(0,0,256,256);for(let b=0;b<42;b++){o.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",o.lineWidth=1.5;const S=i()*256;o.beginPath(),o.moveTo(0,S),o.quadraticCurveTo(128,S+(i()-.5)*10,256,S),o.stroke()}return ge(o,256,256,i,.08),_e(_,1,1)})(),T=(()=>{const[_,o]=he(256,256);o.fillStyle="#5F422A",o.fillRect(0,0,256,256);for(let b=0;b<36;b++){o.strokeStyle="rgba(28, 16, 8, 0.32)",o.lineWidth=1.6;const S=i()*256;o.beginPath(),o.moveTo(0,S),o.lineTo(256,S+(i()-.5)*6),o.stroke()}return ge(o,256,256,i,.08),_e(_,1,1)})(),B=(()=>{const[_,o]=he(256,256),b=8,S=256/b,L=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let W=0;W<b;W++)for(let X=0;X<b;X++)o.fillStyle=(X+W)%2===0?L[0]:L[(X+W*2)%2===0?1:3],(X*3+W)%5===0&&(o.fillStyle=L[2]),o.fillRect(X*S,W*S,S,S),o.strokeStyle="rgba(65, 36, 24, 0.28)",o.strokeRect(X*S,W*S,S,S);return ge(o,256,256,i,.07),_e(_,1,1)})(),N=(()=>{const[_,o]=he(128,128);o.fillStyle="#F5EBDA",o.fillRect(0,0,128,128),o.fillStyle="rgba(168, 66, 52, 0.65)";for(let b=0;b<128;b+=16)o.fillRect(b,0,8,128),o.fillRect(0,b,128,8);return ge(o,128,128,i,.06),_e(_,1,1)})(),F=(()=>{const[_,o]=he(128,256);o.fillStyle="#EAE4D8",o.fillRect(0,0,128,256);for(let b=0;b<48;b++){const S=i()*256,L=i()*110,W=10+i()*28;o.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",o.fillRect(L,S,W,2+i()*3)}return ge(o,128,256,i,.06),_e(_,1,2)})(),P=(()=>{const[_,o]=he(256,256);o.fillStyle="#6A7D43",o.fillRect(0,0,256,256);const b=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let S=0;S<240;S++)o.fillStyle=b[Math.floor(i()*b.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return ge(o,256,256,i,.08),_e(_,1,1)})(),y=(()=>{const[_,o]=he(256,256);o.fillStyle="#CFD9DD",o.fillRect(0,0,256,256);const b=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let S=0;S<200;S++)o.fillStyle=b[Math.floor(i()*b.length)],o.beginPath(),o.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return ge(o,256,256,i,.06),_e(_,1,1)})(),E=(()=>{const[_,o]=he(256,256);o.fillStyle="#364A34",o.fillRect(0,0,256,256);const b=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let S=0;S<240;S++)o.fillStyle=b[Math.floor(i()*b.length)],o.beginPath(),o.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),o.fill();return ge(o,256,256,i,.07),_e(_,1,1)})(),z=(()=>{const[_,o]=he(256,256);o.fillStyle="#4B5E52",o.fillRect(0,0,256,256);const b=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let S=0;S<240;S++)o.fillStyle=b[Math.floor(i()*b.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),o.fill();return ge(o,256,256,i,.06),_e(_,1,1)})(),et=(()=>{const[_,o]=he(128,128);return o.fillStyle="#333438",o.fillRect(0,0,128,128),ge(o,128,128,i,.12),_e(_,1,1)})(),tt=(()=>{const[_,o]=he(256,256);o.fillStyle="#4B3E35",o.fillRect(0,0,256,256);for(let b=0;b<8;b++){const S=b*32;for(let L=0;L<8;L++){const W=L*32+b%2*16-16,X=(i()-.5)*18;o.fillStyle=`rgb(${78+X}, ${64+X*.8}, ${55+X*.7})`,o.fillRect(W,S,30,30),o.strokeStyle="rgba(26, 20, 16, 0.52)",o.strokeRect(W,S,30,30)}}return ge(o,256,256,i,.08),_e(_,2,2)})(),ut=(()=>{const[_,o]=he(256,256);return o.fillStyle="#E6EEF2",o.fillRect(0,0,256,256),ge(o,256,256,i,.06),_e(_,1,1)})(),pt=(()=>{const[_,o]=he(128,128);return o.fillStyle="#B89468",o.fillRect(0,0,128,128),o.fillStyle="#9C7A52",o.fillRect(0,58,128,12),o.strokeStyle="rgba(66, 46, 24, 0.48)",o.lineWidth=3,o.strokeRect(2,2,124,124),ge(o,128,128,i,.1),_e(_,1,1)})(),lt=(()=>{const[_,o]=he(128,96);return o.fillStyle="#D9E4E8",o.fillRect(0,0,128,54),o.fillStyle="#849A5C",o.fillRect(0,54,128,42),o.fillStyle="#963C2E",o.fillRect(46,42,34,24),o.fillStyle="#4A3C32",o.beginPath(),o.moveTo(40,44),o.lineTo(63,26),o.lineTo(86,44),o.fill(),o.fillStyle="#F2E8D5",o.fillRect(58,50,8,8),ge(o,128,96,i,.08),_e(_,1,1,!0)})(),Et=(()=>{const[_,o]=he(128,128),b=o.createRadialGradient(64,64,6,64,64,58);b.addColorStop(0,"rgba(28, 18, 10, 0.52)"),b.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),b.addColorStop(1,"rgba(28, 18, 10, 0)"),o.fillStyle=b,o.fillRect(0,0,128,128);const S=new Ss(_);return S.colorSpace=Qe,S})(),at=(()=>{const[_,o]=he(256,256);o.fillStyle="#8FA07F",o.fillRect(0,0,256,256),o.strokeStyle="#53432E",o.lineWidth=6,o.strokeRect(18,18,220,220),o.fillStyle="#D5B57B",o.fillRect(28,28,200,200),o.strokeStyle="#6E7F5E",o.lineWidth=4,o.strokeRect(36,36,184,184),o.strokeStyle="#4B3624",o.lineWidth=2.5,o.beginPath(),o.moveTo(128,198),o.quadraticCurveTo(116,140,128,72),o.stroke(),o.fillStyle="#5E784B";for(const[b,S,L]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])o.save(),o.translate(b,S),o.rotate(L),o.beginPath(),o.ellipse(0,0,20,9,0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();o.fillStyle="#B8543A";for(let b=0;b<6;b++){const S=b/6*Math.PI*2;o.beginPath(),o.arc(128+Math.cos(S)*16,86+Math.sin(S)*16,12,0,Math.PI*2),o.fill(),o.stroke()}return o.fillStyle="#E5B85B",o.beginPath(),o.arc(128,86,11,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#38312B",o.fillRect(4,52,30,10),o.fillRect(4,192,30,10),ge(o,256,256,i,.1),_e(_,1,1,!0)})(),kt=(()=>{const[_,o]=he(256,256);o.fillStyle="#B6844E",o.fillRect(0,0,256,256);for(let b=0;b<5;b++){const S=b*51;o.fillStyle=b%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",o.fillRect(0,S,256,51),o.strokeStyle="rgba(54, 34, 18, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(0,S),o.lineTo(256,S),o.stroke();for(let L=0;L<6;L++){o.strokeStyle="rgba(66, 42, 20, 0.22)",o.lineWidth=1.2,o.beginPath();const W=S+8+L*7;o.moveTo(0,W),o.bezierCurveTo(85,W+(i()-.5)*8,170,W+(i()-.5)*8,256,W),o.stroke()}}for(const[b,S,L]of[[68,84,24],[185,166,18],[142,58,14]])o.strokeStyle="rgba(58, 36, 18, 0.34)",o.lineWidth=3,o.beginPath(),o.arc(b,S,L,0,Math.PI*2),o.stroke();for(let b=0;b<18;b++){o.strokeStyle="rgba(48, 28, 14, 0.38)",o.lineWidth=1.2;const S=20+i()*210,L=15+i()*220;o.beginPath(),o.moveTo(S,L),o.lineTo(S+(i()-.5)*28,L+(i()-.5)*14),o.stroke()}return ge(o,256,256,i,.11),_e(_,1,1)})(),zt=(()=>{const[_,o]=he(256,256);o.fillStyle="#332E2A",o.fillRect(0,0,256,256),o.strokeStyle="#534B44",o.lineWidth=5,o.strokeRect(14,14,228,228),o.strokeStyle="#201C19",o.lineWidth=3,o.strokeRect(22,22,212,212);for(let b=0;b<420;b++)o.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",o.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return o.strokeStyle="rgba(118, 106, 94, 0.42)",o.lineWidth=2.5,o.beginPath(),o.ellipse(128,128,56,36,0,0,Math.PI*2),o.stroke(),ge(o,256,256,i,.08),_e(_,1,1,!0)})(),$t=(()=>{const[_,o]=he(256,160);o.fillStyle="#5B3A24",o.fillRect(0,0,256,160),o.strokeStyle="#2D1A0E",o.lineWidth=6,o.strokeRect(4,4,248,152),o.fillStyle="#D8C59E",o.fillRect(18,20,118,92),o.strokeStyle="rgba(92, 68, 42, 0.45)",o.lineWidth=2;for(let S=22;S<136;S+=6)o.beginPath(),o.moveTo(S,20),o.lineTo(S,112),o.stroke();for(let S=24;S<112;S+=6)o.beginPath(),o.moveTo(18,S),o.lineTo(136,S),o.stroke();const b=o.createLinearGradient(148,22,238,96);b.addColorStop(0,"#FFE394"),b.addColorStop(1,"#F2A83B"),o.fillStyle=b,o.fillRect(148,24,90,56),o.strokeStyle="#382212",o.lineWidth=3,o.strokeRect(148,24,90,56),o.strokeStyle="#4E2E14",o.lineWidth=1.5;for(let S=156;S<=230;S+=8)o.beginPath(),o.moveTo(S,48),o.lineTo(S,58),o.stroke();o.strokeStyle="#B83024",o.lineWidth=2.5,o.beginPath(),o.moveTo(192,26),o.lineTo(192,78),o.stroke();for(const S of[46,108,170,218])o.fillStyle="#C99A49",o.beginPath(),o.arc(S,134,11,0,Math.PI*2),o.fill(),o.strokeStyle="#3A2412",o.lineWidth=2,o.stroke();return ge(o,256,160,i,.06),_e(_,1,1,!0)})(),xe=(()=>{const[_,o]=he(256,160);o.fillStyle="#5C7485",o.fillRect(0,0,256,160),o.strokeStyle="rgba(32, 42, 50, 0.45)",o.lineWidth=2;for(const b of[40,80,120])o.beginPath(),o.moveTo(0,b),o.lineTo(256,b),o.stroke();return o.strokeStyle="#D5BC88",o.lineWidth=3,o.strokeRect(16,16,224,128),o.fillStyle="#2B2622",o.fillRect(42,0,16,135),o.fillRect(198,0,16,135),o.beginPath(),o.arc(128,48,12,0,Math.PI*2),o.fill(),ge(o,256,160,i,.1),_e(_,1,1,!0)})(),te=(()=>{const[_,o]=he(256,160);o.clearRect(0,0,256,160);const b=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let L=0;L<b.length;L++){const W=120-L*13,X=72-L*7.8;if(W<=6||X<=4)break;o.fillStyle=b[L],o.beginPath(),o.ellipse(128,80,W,X,0,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(54, 34, 18, 0.42)",o.lineWidth=2,o.setLineDash([5,3]),o.stroke(),o.setLineDash([])}const S=new Ss(_);return S.colorSpace=Qe,S.needsUpdate=!0,S})(),ct=(()=>{const[_,o]=he(128,128);o.fillStyle="#9C4B3B",o.fillRect(0,0,128,128),o.strokeStyle="rgba(242, 224, 198, 0.45)",o.lineWidth=2;for(let b=8;b<128;b+=16)for(let S=0;S<128;S+=16)o.beginPath(),o.moveTo(S,b),o.lineTo(S+8,b+6),o.lineTo(S+16,b),o.stroke();return ge(o,128,128,i,.08),_e(_,2,2)})(),ft=(()=>{const[_,o]=he(128,160);o.fillStyle="#5C3D24",o.fillRect(0,0,128,160),o.fillStyle="#F2E8D2",o.fillRect(14,14,100,132),o.strokeStyle="#9B8768",o.lineWidth=2,o.strokeRect(20,20,88,120),o.strokeStyle="#4B633C",o.lineWidth=2.5,o.beginPath(),o.moveTo(64,132),o.quadraticCurveTo(56,86,66,38),o.stroke(),o.fillStyle="#658050";for(const[b,S,L]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])o.save(),o.translate(b,S),o.rotate(L),o.beginPath(),o.ellipse(0,0,12,5,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#C4503B";for(const[b,S]of[[66,38],[54,48],[76,50],[62,58]])o.beginPath(),o.arc(b,S,6,0,Math.PI*2),o.fill();return ge(o,128,160,i,.08),_e(_,1,1,!0)})(),Bt=(()=>{const[_,o]=he(256,256);o.fillStyle="#6E695E",o.fillRect(0,0,256,256);for(let b=0;b<8;b++){const S=b*32,L=b%2*20;for(let W=-1;W<7;W++){const X=W*42+L,K=110+Math.floor(i()*44);o.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,o.beginPath(),o.roundRect(X+2,S+2,38,28,6),o.fill(),o.strokeStyle="rgba(42, 36, 28, 0.55)",o.lineWidth=2,o.stroke(),i()>.65&&(o.fillStyle="rgba(92, 118, 62, 0.45)",o.beginPath(),o.arc(X+12+i()*18,S+24,6+i()*6,0,Math.PI*2),o.fill())}}return ge(o,256,256,i,.1),_e(_,2,1)})(),Ot=(()=>{const[_,o]=he(64,64),b=o.createLinearGradient(0,0,0,64);b.addColorStop(0,"rgba(30, 18, 8, 0.42)"),b.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),b.addColorStop(1,"rgba(30, 18, 8, 0)"),o.fillStyle=b,o.fillRect(0,0,64,64);const S=new Ss(_);return S.colorSpace=Qe,S})(),ae=(()=>{const[_,o]=he(128,128),b=o.createRadialGradient(64,64,2,64,64,60);b.addColorStop(0,"rgba(255, 240, 195, 0.95)"),b.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),b.addColorStop(1,"rgba(255, 160, 60, 0)"),o.fillStyle=b,o.fillRect(0,0,128,128);const S=new Ss(_);return S.colorSpace=Qe,S})(),Le=(()=>{const[_,o]=he(512,512),b=o.createLinearGradient(0,0,512,512);b.addColorStop(0,"#BC8954"),b.addColorStop(.5,"#A97442"),b.addColorStop(1,"#986536"),o.fillStyle=b,o.fillRect(0,0,512,512);const S=4,L=512/S;for(let W=0;W<S;W++){const X=W*L;o.fillStyle=W%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",o.fillRect(0,X,512,L),o.strokeStyle="rgba(48, 28, 14, 0.48)",o.lineWidth=2.2,o.beginPath(),o.moveTo(0,X+1);for(let K=32;K<=512;K+=32)o.lineTo(K,X+1+(i()-.5)*2.2);o.stroke(),o.strokeStyle="rgba(248, 218, 168, 0.34)",o.lineWidth=1.4,o.beginPath(),o.moveTo(0,X+4),o.lineTo(512,X+4),o.stroke()}for(let W=0;W<68;W++){const X=i()*512,K=i()>.38;o.strokeStyle=K?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",o.lineWidth=K?1.2+i()*1.4:1+i()*1.2,o.beginPath(),o.moveTo(0,X),o.bezierCurveTo(170,X+(i()-.5)*18,340,X+(i()-.5)*18,512,X+(i()-.5)*8),o.stroke()}for(let W=0;W<5;W++){const X=54+i()*404,K=44+i()*424,Tt=14+i()*16,Q=6+i()*6;for(let Mt=3;Mt>=1;Mt--)o.strokeStyle=Mt===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",o.lineWidth=1.5,o.beginPath(),o.ellipse(X,K,Tt*(Mt/3),Q*(Mt/3),(i()-.5)*.2,0,Math.PI*2),o.stroke()}return o.strokeStyle="rgba(48, 28, 14, 0.36)",o.lineWidth=6,o.strokeRect(3,3,506,506),ge(o,512,512,i,.09),_e(_,1,1)})(),ce=(()=>{const[_,o]=he(512,512),b=o.createLinearGradient(0,0,512,512);b.addColorStop(0,"#E8DAC1"),b.addColorStop(.55,"#DECBA9"),b.addColorStop(1,"#CEB58E"),o.fillStyle=b,o.fillRect(0,0,512,512);for(let S=0;S<60;S++){const L=i()*512;o.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",o.lineWidth=1.5+i()*2.5,o.beginPath(),o.moveTo(0,L),o.quadraticCurveTo(256,L+(i()-.5)*10,512,L),o.stroke()}return o.strokeStyle="rgba(56, 36, 20, 0.38)",o.lineWidth=5,o.strokeRect(4,4,504,504),ge(o,512,512,i,.08),_e(_,1,1)})(),Oe=(()=>{const[_,o]=he(256,128);o.fillStyle="#C9954E",o.fillRect(0,0,256,128),o.fillStyle="#D7A862",o.fillRect(14,14,228,100),o.strokeStyle="#3C2414",o.lineWidth=3.5,o.strokeRect(6,6,244,116),o.strokeStyle="rgba(60, 36, 20, 0.65)",o.lineWidth=2,o.strokeRect(16,16,224,96);for(const[b,S]of[[30,30],[226,30],[30,98],[226,98]])o.fillStyle="#7A4B2E",o.beginPath(),o.arc(b,S,4.5,0,Math.PI*2),o.fill(),o.fillStyle="#F2E5C9",o.beginPath(),o.arc(b,S,2,0,Math.PI*2),o.fill();return ge(o,256,128,i,.08),_e(_,1,1,!0)})(),Ge=(()=>{const[_,o]=he(256,128);o.fillStyle="#788E6D",o.fillRect(0,0,256,128),o.fillStyle="#E8DAC0",o.fillRect(16,16,224,96),o.strokeStyle="#332012",o.lineWidth=3.8,o.strokeRect(5,5,246,118),o.strokeStyle="#4B321E",o.lineWidth=2.2,o.strokeRect(16,16,224,96);for(const b of[-1,1]){const S=128+b*66;o.strokeStyle="#536D48",o.lineWidth=2.4,o.beginPath(),o.moveTo(S-b*26,68),o.quadraticCurveTo(S,48,S+b*24,66),o.stroke(),o.fillStyle="#6B885A";for(const[L,W,X]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])o.save(),o.translate(S+L*b,64+W),o.rotate(X*b),o.beginPath(),o.ellipse(0,0,8,4,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#B84D38";for(let L=0;L<5;L++){const W=L/5*Math.PI*2;o.beginPath(),o.arc(S+Math.cos(W)*7,62+Math.sin(W)*7,4.5,0,Math.PI*2),o.fill()}o.fillStyle="#E6B655",o.beginPath(),o.arc(S,62,4.2,0,Math.PI*2),o.fill(),o.strokeStyle="#3B2414",o.lineWidth=1.2,o.stroke()}return ge(o,256,128,i,.08),_e(_,1,1,!0)})(),Se=(()=>{const[_,o]=he(512,512),b=6,S=5,L=512/b,W=512/S,X=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let K=0;K<S;K++)for(let Tt=0;Tt<b;Tt++){const Q=Tt*L,Mt=K*W,Zt=X[(K*3+Tt*2+K%2)%X.length];o.fillStyle=Zt,o.fillRect(Q,Mt,L+1,W+1);const Ft=o.createRadialGradient(Q+L*.45,Mt+W*.4,4,Q+L*.5,Mt+W*.5,L*.72);Ft.addColorStop(0,"rgba(255, 248, 232, 0.18)"),Ft.addColorStop(1,"rgba(48, 30, 16, 0.14)"),o.fillStyle=Ft,o.fillRect(Q,Mt,L,W);const yt=(K+Tt*2)%4;if(yt===0){o.strokeStyle="rgba(248, 238, 218, 0.28)",o.lineWidth=2;for(let ie=Q+10;ie<Q+L-6;ie+=12)o.beginPath(),o.moveTo(ie,Mt+6),o.lineTo(ie,Mt+W-6),o.stroke()}else if(yt===1){o.fillStyle="rgba(252, 244, 224, 0.34)";for(let ie=Mt+18;ie<Mt+W-10;ie+=22)for(let de=Q+16;de<Q+L-10;de+=22)o.beginPath(),o.arc(de,ie,2.6,0,Math.PI*2),o.fill()}else yt===2&&(o.strokeStyle="rgba(54, 34, 18, 0.28)",o.lineWidth=1.6,o.beginPath(),o.moveTo(Q+L/2,Mt+18),o.lineTo(Q+L-18,Mt+W/2),o.lineTo(Q+L/2,Mt+W-18),o.lineTo(Q+18,Mt+W/2),o.closePath(),o.stroke());o.strokeStyle="rgba(52, 32, 18, 0.56)",o.lineWidth=2,o.strokeRect(Q,Mt,L,W),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(246, 236, 212, 0.58)",o.lineWidth=1.6,o.strokeRect(Q+5,Mt+5,L-10,W-10),o.restore()}return o.strokeStyle="#566948",o.lineWidth=14,o.strokeRect(7,7,498,498),o.strokeStyle="#332012",o.lineWidth=4,o.strokeRect(2,2,508,508),ge(o,512,512,i,.09),_e(_,1,1,!0)})(),H=(()=>{const[_,o]=he(512,512),b=6,S=5,L=512/b,W=512/S,X=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let K=0;K<S;K++)for(let Tt=0;Tt<b;Tt++){const Q=Tt*L,Mt=K*W,Zt=(K*2+Tt+(K%2===0?0:2))%X.length;o.fillStyle=X[Zt],o.fillRect(Q,Mt,L+1,W+1);const Ft=o.createRadialGradient(Q+L*.44,Mt+W*.38,4,Q+L*.5,Mt+W*.5,L*.7);if(Ft.addColorStop(0,"rgba(255, 250, 236, 0.24)"),Ft.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),Ft.addColorStop(1,"rgba(54, 28, 16, 0.22)"),o.fillStyle=Ft,o.fillRect(Q,Mt,L,W),Zt===1||Zt===5){const yt=Q+L/2,ie=Mt+W/2;o.fillStyle="#B34E39";for(let de=0;de<6;de++){const ze=de/6*Math.PI*2;o.beginPath(),o.ellipse(yt+Math.cos(ze)*11,ie+Math.sin(ze)*11,6,3.6,ze,0,Math.PI*2),o.fill()}o.fillStyle="#E0A84B",o.beginPath(),o.arc(yt,ie,5.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(58, 30, 16, 0.55)",o.lineWidth=1.2,o.stroke()}else if(Zt===0||Zt===2){const yt=Q+L/2,ie=Mt+W/2;o.strokeStyle="rgba(248, 236, 212, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(yt,ie-16),o.lineTo(yt+16,ie),o.lineTo(yt,ie+16),o.lineTo(yt-16,ie),o.closePath(),o.stroke(),o.fillStyle="rgba(248, 236, 212, 0.65)",o.beginPath(),o.arc(yt,ie,3.2,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(54, 28, 16, 0.62)",o.lineWidth=2.2,o.strokeRect(Q,Mt,L,W),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(250, 240, 218, 0.65)",o.lineWidth=1.6,o.strokeRect(Q+6,Mt+6,L-12,W-12),o.restore()}return o.strokeStyle="#993E2D",o.lineWidth=16,o.strokeRect(8,8,496,496),o.strokeStyle="#331D11",o.lineWidth=4.5,o.strokeRect(2,2,508,508),ge(o,512,512,i,.09),_e(_,1,1,!0)})(),nn=(()=>{const[_,o]=he(256,256),b=o.createRadialGradient(128,122,16,128,128,148);b.addColorStop(0,"#F7EFE0"),b.addColorStop(.72,"#EAE0CB"),b.addColorStop(1,"#D2C2A6"),o.fillStyle=b,o.fillRect(0,0,256,256),o.strokeStyle="rgba(130, 108, 82, 0.12)",o.lineWidth=1;for(let S=0;S<256;S+=6)o.beginPath(),o.moveTo(0,S),o.lineTo(256,S),o.stroke(),o.beginPath(),o.moveTo(S,0),o.lineTo(S,256),o.stroke();return o.strokeStyle="rgba(155, 76, 56, 0.42)",o.lineWidth=2.5,o.setLineDash([6,4]),o.strokeRect(18,18,220,220),o.setLineDash([]),o.strokeStyle="rgba(72, 50, 32, 0.22)",o.lineWidth=3,o.beginPath(),o.moveTo(64,124),o.quadraticCurveTo(128,138,192,122),o.stroke(),ge(o,256,256,i,.08),_e(_,1,1,!0)})(),_t=(()=>{const[_,o]=he(512,512),b=o.createLinearGradient(0,0,0,360);b.addColorStop(0,"#E3D4B4"),b.addColorStop(.5,"#EADEC2"),b.addColorStop(1,"#DCCAA6"),o.fillStyle=b,o.fillRect(0,0,512,512);for(let S=0;S<512;S+=32)o.fillStyle=S/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",o.fillRect(S,0,14,350);for(let S=0;S<4;S++)for(let L=0;L<6;L++){const W=L*86+(S%2===0?28:70),X=S*82+44;if(!(X>325)){o.strokeStyle="rgba(104, 120, 86, 0.52)",o.lineWidth=1.8,o.beginPath(),o.moveTo(W,X+14),o.quadraticCurveTo(W-4,X,W+2,X-14),o.stroke(),o.fillStyle="rgba(116, 134, 96, 0.48)";for(const[K,Tt,Q]of[[-6,2,-.5],[6,-2,.5]])o.save(),o.translate(W+K,X+Tt),o.rotate(Q),o.beginPath(),o.ellipse(0,0,6,3,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="rgba(184, 118, 62, 0.55)",o.beginPath(),o.arc(W+2,X-15,3.6,0,Math.PI*2),o.fill()}}return Or(o,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),o.fillStyle="#7A5837",o.fillRect(0,0,512,12),o.fillStyle="rgba(42, 24, 12, 0.48)",o.fillRect(0,12,512,3),ge(o,512,512,i,.11),_e(_,1.4,1)})(),xt=(()=>{const[_,o]=he(512,256);o.clearRect(0,0,512,256);const b=44,S=26,L=424,W=204;o.strokeStyle="#DFD1B4",o.lineWidth=3;for(let Tt=S+12;Tt<=S+W-12;Tt+=11){const Q=(i()-.5)*6;o.beginPath(),o.moveTo(b+2,Tt),o.lineTo(b-28+Q,Tt+(i()-.5)*5),o.stroke(),o.beginPath(),o.moveTo(b+L-2,Tt),o.lineTo(b+L+28+Q,Tt+(i()-.5)*5),o.stroke()}o.strokeStyle="rgba(54, 34, 18, 0.45)",o.lineWidth=1.2;for(let Tt=S+12;Tt<=S+W-12;Tt+=11)o.beginPath(),o.moveTo(b-2,Tt+1.5),o.lineTo(b-24,Tt+1.5),o.stroke(),o.beginPath(),o.moveTo(b+L+2,Tt+1.5),o.lineTo(b+L+24,Tt+1.5),o.stroke();o.save(),o.beginPath(),o.roundRect(b,S,L,W,28),o.clip();const X=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let K=b;for(const Tt of X){o.fillStyle=Tt.col,o.fillRect(K,S,Tt.w+1,W),o.strokeStyle="rgba(48, 30, 16, 0.22)",o.lineWidth=1.5;for(let Q=S+6;Q<S+W;Q+=9)o.beginPath(),o.moveTo(K,Q),o.lineTo(K+Tt.w,Q+(i()-.5)*2.5),o.stroke();K+=Tt.w}return ge(o,512,256,i,.08),o.restore(),o.strokeStyle="#3B2414",o.lineWidth=4,o.beginPath(),o.roundRect(b,S,L,W,28),o.stroke(),_e(_,1,1,!0)})(),gt=(()=>{const[_,o]=he(512,512),b=o.createLinearGradient(0,0,0,340);b.addColorStop(0,"#DFCDA8"),b.addColorStop(.55,"#E7D8B7"),b.addColorStop(1,"#D5BF96"),o.fillStyle=b,o.fillRect(0,0,512,512);for(let S=0;S<28;S++){const L=i()*512,W=i()*320,X=26+i()*44;o.fillStyle=S%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",o.beginPath(),o.arc(L,W,X,0,Math.PI*2),o.fill()}for(const S of[6,254,502])o.fillStyle="rgba(138, 98, 58, 0.28)",o.fillRect(S,14,10,326),o.strokeStyle="rgba(54, 34, 18, 0.26)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S,14),o.lineTo(S,340),o.moveTo(S+10,14),o.lineTo(S+10,340),o.stroke();return Or(o,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),o.fillStyle="#734E2E",o.fillRect(0,0,512,14),o.fillStyle="rgba(42, 24, 12, 0.52)",o.fillRect(0,14,512,3),ge(o,512,512,i,.11),_e(_,1.4,1)})(),Lt=(()=>{const[_,o]=he(512,512),b=o.createLinearGradient(0,0,0,345);b.addColorStop(0,"#DFE0CE"),b.addColorStop(.5,"#E7E4D1"),b.addColorStop(1,"#D7D2BA"),o.fillStyle=b,o.fillRect(0,0,512,512);for(let S=0;S<512;S+=28)o.fillStyle=S/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",o.fillRect(S,12,12,336);for(let S=0;S<4;S++)for(let L=0;L<7;L++){const W=L*74+(S%2===0?22:58),X=S*76+48;X>320||(o.fillStyle="rgba(116, 134, 98, 0.42)",o.beginPath(),o.moveTo(W,X-6),o.lineTo(W+5,X),o.lineTo(W,X+6),o.lineTo(W-5,X),o.closePath(),o.fill(),o.fillStyle="rgba(176, 102, 62, 0.36)",o.beginPath(),o.arc(W,X,1.8,0,Math.PI*2),o.fill())}return Or(o,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),o.fillStyle="#755233",o.fillRect(0,0,512,13),o.fillStyle="rgba(42, 24, 12, 0.50)",o.fillRect(0,13,512,3),ge(o,512,512,i,.1),_e(_,1.3,1)})(),st=(()=>{const[_,o]=he(512,256);o.clearRect(0,0,512,256);const b=38,S=22,L=436,W=212;o.strokeStyle="#D8C7A6",o.lineWidth=3;for(let Tt=S+12;Tt<=S+W-12;Tt+=12){const Q=(i()-.5)*5;o.beginPath(),o.moveTo(b+2,Tt),o.lineTo(b-22+Q,Tt+(i()-.5)*4),o.stroke(),o.beginPath(),o.moveTo(b+L-2,Tt),o.lineTo(b+L+22+Q,Tt+(i()-.5)*4),o.stroke()}o.save(),o.beginPath(),o.roundRect(b,S,L,W,24),o.clip();const X=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let K=b;for(const Tt of X){o.fillStyle=Tt.col,o.fillRect(K,S,Tt.w+1,W),o.strokeStyle="rgba(46, 28, 14, 0.22)",o.lineWidth=1.5;for(let Q=S+6;Q<S+W;Q+=9)o.beginPath(),o.moveTo(K,Q),o.lineTo(K+Tt.w,Q+(i()-.5)*2.5),o.stroke();K+=Tt.w}for(let Tt=0;Tt<40;Tt++)o.fillStyle="rgba(228, 196, 140, 0.34)",o.beginPath(),o.arc(b+60+i()*(L-120),S+30+i()*(W-60),1.5+i()*2.2,0,Math.PI*2),o.fill();return ge(o,512,256,i,.08),o.restore(),o.strokeStyle="#382212",o.lineWidth=4,o.beginPath(),o.roundRect(b,S,L,W,24),o.stroke(),_e(_,1,1,!0)})(),I=(()=>{const[_,o]=he(256,256);o.fillStyle="#EFE3C6",o.fillRect(0,0,256,256),o.strokeStyle="rgba(90, 118, 132, 0.18)",o.lineWidth=1;for(let b=24;b<256;b+=24)o.beginPath(),o.moveTo(b,12),o.lineTo(b,244),o.stroke(),o.beginPath(),o.moveTo(12,b),o.lineTo(244,b),o.stroke();return o.strokeStyle="#4B321C",o.lineWidth=4,o.strokeRect(10,10,236,236),o.strokeStyle="#3B2718",o.lineWidth=3.5,o.beginPath(),o.moveTo(46,74),o.lineTo(46,200),o.moveTo(46,140),o.lineTo(108,140),o.lineTo(108,200),o.moveTo(46,92),o.lineTo(96,92),o.moveTo(46,114),o.lineTo(96,114),o.stroke(),o.beginPath(),o.moveTo(146,126),o.lineTo(182,86),o.lineTo(218,126),o.strokeRect(156,126,52,66),o.stroke(),o.beginPath(),o.arc(182,152,10,0,Math.PI*2),o.stroke(),o.lineWidth=2,o.beginPath(),o.moveTo(36,42),o.lineTo(132,42),o.moveTo(36,54),o.lineTo(102,54),o.stroke(),o.fillStyle="#B54032",o.beginPath(),o.arc(128,24,9,0,Math.PI*2),o.fill(),o.strokeStyle="#3B1E14",o.lineWidth=2,o.stroke(),ge(o,256,256,i,.09),_e(_,1,1)})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:a,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:h,entryWallpaper:d,pineFloor:u,summerTerrain:w,winterTerrain:g,stoneFoundation:m,ragRug:A,woodFurniture:C,darkWood:T,quilt:B,curtainCheck:N,birchBark:F,birchFoliage:P,snowFoliage:y,spruceFoliage:E,snowSpruce:z,castIron:et,roofShingle:tt,snowRoof:ut,cardboard:pt,cottageArt:lt,contactShadow:Et,allmogePanel:at,workbenchTop:kt,castIronRelief:zt,radioFront:$t,hallChestBlue:xe,braidedRug:te,knittedThrow:ct,botanicalPrint:ft,mossyStone:Bt,aoStrip:Ot,glowHalo:ae,storybookPine:Le,storybookBirch:ce,storybookFolkDrawerT1:Oe,storybookFolkDrawerT2:Ge,quiltT1Patchwork:Se,quiltT2Folk:H,pillowLinen:nn,bedroomWallT1:_t,ragRugT1:xt,workshopWallT1:gt,hallWallT1:Lt,workshopMatT1:st,blueprintPinTex:I}}class Yr{constructor(t,e,n,s,r,a=.52){re(this,"group",new ne);re(this,"mesh");re(this,"material");re(this,"shadowMesh");re(this,"shadowMat");re(this,"textures",new Map);re(this,"currentKey","");re(this,"frame",0);re(this,"accum",0);re(this,"flipX",!1);re(this,"playbackRate",1);re(this,"craftOnTop",!1);re(this,"seatSandwich",!1);re(this,"currentTint",new ee(16777215));for(const[d,u]of Object.entries(e)){const f=t.load(u.url);f.colorSpace=Qe,f.wrapS=Ti,f.wrapT=Ti,f.minFilter=Un,f.magFilter=Un,f.generateMipmaps=!1;const p=.5/(u.frames*256);f.repeat.set(1/u.frames-p*2,1),f.offset.set(p,0),this.textures.set(d,{tex:f,def:u})}const l=new fn(s,s);l.translate(0,s*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new Ve({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Xn}),this.material.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDepthWorldPos;
varying float vDepthFootZ;
varying mat4 vDepthView;
varying mat4 vDepthProj;`).replace("#include <project_vertex>",`#include <project_vertex>
          vDepthWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vDepthFootZ = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
          vDepthView = viewMatrix;
          vDepthProj = projectionMatrix;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new rt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const h=new fn(a*2,a*1.38);h.rotateX(-Math.PI/2),this.shadowMat=new Ve({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new rt(h,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function hf(i,t){i.setCraftOnTop(t)}const Hx={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Gx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Vx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},vs=256;class g0{constructor(t,e){re(this,"group",new ne);re(this,"mesh");re(this,"material");re(this,"canvas");re(this,"ctx");re(this,"texture");re(this,"portrait",null);re(this,"facingLeft",!1);re(this,"drawnFacingLeft",null);re(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=vs,this.canvas.height=vs,this.ctx=this.canvas.getContext("2d"),this.texture=new Ss(this.canvas),this.texture.colorSpace=Qe,this.texture.minFilter=Un,this.texture.magFilter=Un,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new Ve({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Xn}),this.mesh=new rt(new fn(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=vs/2,s=92;e.clearRect(0,0,vs,vs),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const a=s-20;if(e.save(),e.beginPath(),e.arc(n,n,a,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,vs,vs),this.portrait){const{x:h,y:d,w:u,h:f}=t.crop,p=a*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(vs,0),e.scale(-1,1)),e.drawImage(this.portrait,h,d,u,f,n-a,n-a+4,p,p)}e.restore(),e.beginPath(),e.arc(n,n,a+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const l=this.facingLeft?-1:1,c=n+l*(s-12);e.beginPath(),e.moveTo(c+l*9,n),e.lineTo(c-l*6,n-11),e.lineTo(c-l*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const rd=10,_0=20,od=30,v0=31,Wx=35,x0=40,M0=10,Xx=15,y0=18;function He(i){return Math.round(i*1e3)/1e3}function ml(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new ro().setFromObject(i)}function ad(i){return{minX:He(i.min.x),maxX:He(i.max.x),minY:He(i.min.y),maxY:He(i.max.y),minZ:He(i.min.z),maxZ:He(i.max.z)}}function Ls(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof rt){const r=Array.isArray(s.material)?s.material[0]:s.material,a=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=a?e:t}else s instanceof eo&&(s.renderOrder=e)})}function Ya(i){const t=ml(i.seatMesh),e={x:He((t.min.x+t.max.x)*.5),z:He((t.min.z+t.max.z)*.5)},n=He(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,a=null;i.tableMesh?(a=ml(i.tableMesh),r={x:He((a.min.x+a.max.x)*.5),z:He((a.min.z+a.max.z)*.5)}):i.tableCenter?r={x:He(i.tableCenter.x),z:He(i.tableCenter.z)}:r={x:He(e.x+1),z:e.z};const l=i.seatFacing??"side",c=r.x<e.x,h=c?-1:1;let d=0;if(l==="side"){const m=i.tuckFraction??.22;let A=s*m;if(a){const C=c?a.max.x:a.min.x,T=Math.abs(C-e.x);A=Math.min(A,Math.max(0,T-.26))}d=He(h*A)}const u=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),p={x:He(e.x+d),y:He(n-u),z:He(e.z+f)},x=i.backMeshes??[],w=i.tableTopMeshes??[];Ls(x,l==="north"?x0:rd),Ls(w,od,v0);const g=l==="north"?{x:e.x,z:He(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:c,tuckOffsetX:d,anchorPos:p,standPos:g,faceTarget:{x:r.x,z:r.z},bounds:ad(t),backMeshes:x,tableTopMeshes:w}}function fi(i,t,e,n){const s=i.seatFacing==="north";Ls(i.backMeshes,s?x0:rd),Ls(i.tableTopMeshes,od,v0);const r=s?Wx:_0;if(t.setSeatSandwichMode(e,r),!e)return;const a=i.facingFlipX?-1:1,l=(n==null?void 0:n.hipOffset)??.44,c=s?0:((n==null?void 0:n.extraTuckX)??0)*a,h=s?0:((n==null?void 0:n.backrestRevealX)??0)*a,d=(n==null?void 0:n.extraZ)??0;t.group.position.set(He(i.seatCenter.x+i.tuckOffsetX+c+h),He(i.seatTopY-l),He(i.anchorPos.z+d)),t.setFlipX(i.facingFlipX)}function Za(i){const t=ml(i.worktopMesh),e={x:He((t.min.x+t.max.x)*.5),z:He((t.min.z+t.max.z)*.5)},n=He(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let a=e.x,l=e.z;switch(i.standSide){case"front":a=e.x+r,l=t.max.z+s;break;case"back":a=e.x+r,l=t.min.z-s;break;case"left":a=t.min.x-s,l=e.z+r;break;case"right":a=t.max.x+s,l=e.z+r;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:He(a),z:He(l)},h=e.x<c.x,d=i.activeRenderOrder??Xx,u=i.backMeshes??[],f=i.frontMeshes??[];return Ls(u,M0),Ls(f,y0),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:h,activeRenderOrder:d,bounds:ad(t),backMeshes:u,frontMeshes:f}}class qx{constructor(){re(this,"seats",new Map);re(this,"worktops",new Map);re(this,"seatCache",new Map);re(this,"worktopCache",new Map);re(this,"activeTierBySurface",new Map);re(this,"beds",new Map);re(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Ya(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Za(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,Ya(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,Za(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let a=r[0];for(const l of r)l<=s&&(a=l);return n.get(a)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let a=r[0];for(const l of r)l<=s&&(a=l);return n.get(a)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=Ya(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=Za(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,Ya(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,Za(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=df(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const c=[...n.keys()].sort((d,u)=>d-u);let h=c[0];for(const d of c)d<=s&&(h=d);r=n.get(h)}const a=`${t}:${r.tier??0}`;let l=this.bedCache.get(a);return l||(l=df(r),this.bedCache.set(a,l)),l}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:rd,character:_0,front:od}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:M0,character:n.activeRenderOrder,front:y0}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:Uh,character:S0,front:b0}})}return t}}const Uh=10,S0=20,b0=30;function df(i){const t=ml(i.mattressMesh),e={x:He((t.min.x+t.max.x)*.5),z:He((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,a=i.standLateral??r*n*.35,l=i.standClearance??.42;return Ls(i.backMeshes??[],Uh),Ls([i.mattressMesh],Uh),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:He(t.max.y),headSide:s,standPos:{x:He(e.x+a),z:He(t.max.z+l)},faceTarget:{...e},bounds:ad(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const $a=new WeakMap,Ao=new Map,Sc=new Map;function Yx(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof rt)&&!(n instanceof eo))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(a=>!!a&&a.side!==qn);if(s.length===0)return;const r=$a.has(n);if(t&&!r){$a.set(n,n.renderOrder),n.renderOrder=b0;for(const a of s){const l=Ao.get(a)??0;l===0&&Sc.set(a,a.depthTest),Ao.set(a,l+1),a.depthTest=!1}}else if(!t&&r){n.renderOrder=$a.get(n),$a.delete(n);for(const a of s){const l=(Ao.get(a)??1)-1;l<=0?(Ao.delete(a),a.depthTest=Sc.get(a)??!0,Sc.delete(a)):Ao.set(a,l)}}})}function Zx(i,t,e,n){var l;if(t.setSeatSandwichMode(e,S0),Yx(i.frontMeshes,e),(l=t.setShadowVisible)==null||l.call(t,!e),!e)return;const s=1.88,a=(.3125-.5)*s+.43*s;t.group.position.set(He(i.mattressCenter.x+.06),He(i.mattressTopY-a-.08),He(i.mattressCenter.z+.34)),t.setFlipX(i.headSide==="right")}const $x=new Jh({color:3876632,transparent:!0,opacity:.34});function Ut(i,t=16777215,e=.92,n=.02){return new $i({map:i??void 0,color:t,roughness:e,metalness:n})}function ot(i,t,e,n,s=0,r=0,a=0,l=!0,c=!0,h=!0){const d=new dr(i,t,e),u=new rt(d,n);return u.position.set(s,r,a),u.castShadow=c,u.receiveShadow=h,l&&u.add(new lg(new s0(d),$x)),u}function St(i,t,e,n,s,r=0,a=0,l=0,c=!0){const h=new rt(new On(i,t,e,n),s);return h.position.set(r,a,l),h.castShadow=c,h.receiveShadow=!0,h}function Kx(i,t){const e=new ne,n=[],s=[],r=[],a=[],l=[],c=[];let h=null,d=null;const u=[],f=[],p=[],x=[],w=[];let g=new Set,m=0,A=0;const C=[];let T=0;function B(v,D=1,M=1){const O=t.load(v);return O.colorSpace=Qe,O.wrapS=ar,O.wrapT=ar,O.repeat.set(D,M),O.anisotropy=4,O}function N(v,D,M,O,V,q,ht,wt=0){const Z=t.load(D);Z.colorSpace=Qe,Z.minFilter=Un,Z.magFilter=Un;const j=new rt(new fn(q,ht),new $i({map:Z,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));j.position.set(M,O,V),j.rotation.y=wt,v.add(j)}const F=B("./sprites/rooms/floor-base.webp",2.4,2.4),P=B("./sprites/rooms/floor-upgraded.webp",2.4,2.4),y=B("./sprites/rooms/wall-base.webp",1.4,1),E=B("./sprites/rooms/wall-t1.webp",1.4,1),z=B("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),et=B("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),tt=B("./sprites/rooms/wall-workshop-t2.webp",1.5,1),ut=B("./sprites/rooms/wall-hall-t2.webp",1.3,1),pt=B("./sprites/rooms/wall-exterior-falu.webp",2.2,1),lt=t.load("./sprites/props/trasmatta.webp");lt.colorSpace=Qe;const Et=new $i({map:lt,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),at=Ut(i.summerTerrain,16777215,.96,0),kt=Ut(i.stoneFoundation,16777215,.95,0),zt=Ut(pt,16777215,.92,0),$t=Ut(null,15722197,.9,0),xe=Ut(i.woodFurniture,14204569,.92,0),te=Ut(i.woodFurniture,16777215,.9,.02),ct=Ut(i.woodFurniture,12100488,.94,0),ft=Ut(i.darkWood,16777215,.92,.02),Bt=Ut(i.woodFurniture,10070411,.9,0),Ot=Ut(i.hallChestBlue,16777215,.9,0),ae=Ut(i.allmogePanel,16777215,.88,.02),Le=Ut(i.workbenchTop,16777215,.9,.02),ce=Ut(i.castIronRelief,16777215,.82,.12);Ut(i.radioFront,16777215,.82,.04);const Oe=Ut(i.knittedThrow,16777215,.96,0),Ge=Ut(i.botanicalPrint,16777215,.88,0),Se=Ut(i.mossyStone,16777215,.95,0),H=new $i({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),nn=new Ve({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function _t(v,D,M,O,V,q,ht=.56){const wt=new rt(new fn(V*2,q*2),new Ve({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:ht}));wt.rotation.x=-Math.PI/2,wt.position.set(D,M+.01,O),v.add(wt)}function xt(v,D,M,O,V,q,ht,wt=!1,Z){const j=wt?.3:.42,G=new Ve({color:wt?13946308:16446955,transparent:!0,opacity:j,depthWrite:!1});for(let J=0;J<V;J++){const bt=new rt(new Je(q*(.75+J*.12),8,6),G.clone());bt.position.set(D,M,O),v.add(bt),c.push({mesh:bt,baseX:D,baseY:M,baseZ:O,phase:J*(1/V),speed:wt?.24:.38,maxRise:ht,baseOpacity:j,tag:Z})}}function gt(v,D,M,O,V=1.6){const q=new eo(new qo({map:i.glowHalo,transparent:!0,blending:Uo,depthWrite:!1,opacity:0}));q.position.set(D,M,O),q.scale.set(V,V,1),v.add(q),C.push(q)}const Lt=Ut(i.woodFurniture,13806702,.9,0),st=Ut(i.castIron,16777215,.84,.1),I=Ut(i.castIron,9341830,.92,.06);Ut(i.quilt,16777215,.94,0);const _=Ut(i.curtainCheck,16777215,.92,0),o=Ut(i.birchBark,16777215,.92,0),b=Ut(i.birchFoliage,16777215,.94,0),S=Ut(i.spruceFoliage,16777215,.94,0),L=Ut(i.roofShingle,16777215,.93,0),W=Ut(null,12086587,.68,.18),X=Ut(null,9344668,.72,.18),K=Ut(null,13212748,.62,.22),Tt=Ut(null,15919576,.94,0),Q=Ut(null,9209724,.96,0),Mt=Ut(null,7570532,.95,0);Ut(null,8360297,.96,0),Ut(null,6715471,.96,0),Ut(null,12174287,.95,0);const Zt=Ut(null,15326402,.96,0),Ft=Ut(i.storybookPine,16777215,.9,.02),yt=Ut(i.storybookPine,10187598,.92,.02),ie=Ut(i.storybookBirch,16777215,.9,.02),de=Ut(i.storybookFolkDrawerT1,16777215,.88,.02),ze=Ut(i.storybookFolkDrawerT2,16777215,.88,.02),Y=Ut(i.pillowLinen,16777215,.95,0),Wt=new $i({map:i.ragRugT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),mt=new $i({map:i.workshopMatT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),At=Ut(i.blueprintPinTex,16777215,.9,0),Yt=Ut(null,7570532,.95,0),qt=Ut(i.quiltT1Patchwork,16777215,.94,0),ye=Ut(i.quiltT2Folk,16777215,.94,0),hn=Ut(i.knittedThrow,15787212,.96,0),Pn=Ut(i.knittedThrow,16777215,.96,0),Ze=new Ve({color:2890512,side:qn}),pn=Ut(null,11952190,.88,.02),wn=Ut(null,4549501,.45,.12),gi=Ut(null,10369582,.84,.08),Ns=new $i({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),zn=Ut(y,16777215,.94,0),ni=Ut(y,16777215,.94,0),Pi=Ut(y,16777215,.94,0),di=Ut(y,16777215,.94,0),os=Ut(F,16777215,.94,0),ur=Ut(F,16777215,.94,0),as=Ut(F,16777215,.94,0),ls=new rt(new fn(68,58),at);ls.rotation.x=-Math.PI/2,ls.receiveShadow=!0,ls.userData.walkable=!0,e.add(ls),n.push(ls);const fr=t.load("./sprites/horizon-summer.webp");fr.colorSpace=Qe;const na=t.load("./sprites/horizon-winter.webp");na.colorSpace=Qe;const pr=new Ve({map:fr,fog:!1,color:16777215}),ho=new rt(new fn(88,34),pr);ho.position.set(0,5.2,-24.5),ho.rotation.x=.16,e.add(ho);const mr=Ut(null,7307854,.96,0),uo=new rt(new Je(18,20,12),mr);uo.scale.set(2,.26,.9),uo.position.set(-19,-1.5,-20),e.add(uo);const fo=new rt(new Je(20,20,12),mr);fo.scale.set(2.1,.25,.95),fo.position.set(0,-1.7,-21.5),e.add(fo);const R=new rt(new Je(19,20,12),mr);R.scale.set(2,.27,.9),R.position.set(19,-1.5,-20.5),e.add(R);const U=.28;e.add(ot(13.3,U,6.7,kt,0,U/2,-1,!0,!0,!0));function it(v,D,M,O,V){const q=new rt(new fn(v,D),V);q.rotation.x=-Math.PI/2,q.position.set(M,U+.005,O),q.receiveShadow=!0,q.userData.walkable=!0,e.add(q),n.push(q)}it(6,6.3,-3.5,-1,os),it(7,3.6,3,-2.4,ur),it(7,2.8,3,.8,as);function nt(v,D,M,O=0){const V=new rt(new fn(v,.48),nn);V.rotation.x=-Math.PI/2,V.rotation.z=O,V.position.set(D,U+.012,M),e.add(V)}nt(12.8,0,-3.86,0),nt(6,-6.16,-1,Math.PI/2),nt(6,6.16,-1,-Math.PI/2),nt(12.6,0,1.88,Math.PI),nt(5.6,-.78,-.9,-Math.PI/2),nt(5.6,-.22,-.9,Math.PI/2),e.add(ot(1.5,.14,.55,ft,2.9,.07,2.65)),e.add(ot(1.4,.24,.35,te,2.9,.12,2.38)),e.add(ot(.55,.14,1.5,ft,-6.95,.07,-.8)),e.add(ot(.35,.24,1.4,te,-6.68,.12,-.8));const $=.22;function Pt(v,D,M,O,V,q,ht){const Z=ot(v,D,M,[q==="east"?zt:ht,q==="west"?zt:ht,xe,ft,q==="south"?zt:ht,q==="north"?zt:ht],O,U+D/2,V,!1,!0,!0);q==="south"&&(Z.renderOrder=25,Z.traverse(j=>{j.renderOrder=25})),e.add(Z)}function Ht(v,D,M,O,V,q,ht,wt,Z){const j=ot(v,D,M,[q,ht,xe,ft,wt,Z],O,U+D/2,V,!1,!0,!0);return e.add(j),j}Pt(6,2.48,$,-3.5,-4.2,"north",zn),Pt(7,2.48,$,3,-4.2,"north",ni),Pt($,2.28,2.6,-6.5,-2.9,"west",zn),Pt($,2.28,2.2,-6.5,1.1,"west",zn),Pt($,2.28,3.6,6.5,-2.4,"east",ni),Pt($,2.28,2.8,6.5,.8,"east",Pi),Pt(6,.94,$,-3.5,2.2,"south",zn),Pt(2.7,.94,$,.85,2.2,"south",di),Pt(2.9,.94,$,5.05,2.2,"south",Pi);for(const[v,D,M]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(ot(.18,M,.18,$t,v,U+M/2,D));for(const[v,D]of[[2.2,2.2],[3.6,2.2]]){const M=ot(.14,1.04,.28,$t,v,U+.52,D);M.renderOrder=25,M.traverse(O=>{O.renderOrder=25}),e.add(M)}Ht($,2.15,1.8,-.5,-3.3,ni,zn,ni,ni),Ht($,1.95,3,-.5,.7,di,zn,di,di),e.add(ot(.26,2.1,.1,ft,-.5,U+1.05,-2.4)),e.add(ot(.26,1.96,.1,ft,-.5,U+.98,-.8)),Ht(2.1,1.85,$,.55,-.6,di,di,di,ni).traverse(v=>{v.renderOrder=42}),Ht(3.3,1.85,$,4.85,-.6,Pi,Pi,Pi,ni);const Jt=ot(.1,1.86,.26,ft,1.6,U+.93,-.6);Jt.traverse(v=>{v.renderOrder=42}),e.add(Jt),e.add(ot(.1,1.86,.26,ft,3.2,U+.93,-.6));function fe(v,D,M=1){const O=new ne;O.position.set(v,0,D),O.add(St(.13*M,.2*M,3.5*M,8,o,0,1.75*M,0));const V=[[0,3.6*M,0,1.4*M],[-.78*M,3.15*M,.42*M,1.05*M],[.75*M,3.2*M,-.35*M,1.1*M],[.15*M,4.35*M,.15*M,.92*M]];for(const[q,ht,wt,Z]of V){const j=new rt(new oi(Z,1),b);j.position.set(q,ht,wt),j.scale.set(1.08,.84,1.02),j.castShadow=!0,O.add(j)}a.push({group:O,phase:v*.7+D*.5}),e.add(O)}function ue(v,D,M=1){const O=new ne;O.position.set(v,0,D),O.add(St(.12*M,.2*M,1.2*M,7,ft,0,.6*M,0));const V=[[1.45*M,1.7*M,1.55*M],[1.15*M,1.55*M,2.55*M],[.82*M,1.35*M,3.45*M],[.48*M,1.05*M,4.18*M]];for(const[q,ht,wt]of V){const Z=new rt(new Ii(q,ht,8),S);Z.position.y=wt,Z.castShadow=!0,O.add(Z)}a.push({group:O,phase:v*.5+D*.8}),e.add(O)}fe(-10.5,-9,1.15),fe(10.2,-8.5,1.08),fe(-12.2,6.2,.98),fe(13.2,3.4,.96),ue(-14.5,-13.5,1.25),ue(-6.2,-13.8,1.15),ue(5.6,-14.2,1.2),ue(14.8,-12.8,1.28);function oe(v,D,M,O){const V=M-v,q=O-D,ht=Math.hypot(V,q),wt=Math.atan2(V,q),Z=new ne;Z.position.set((v+M)/2,0,(D+O)/2),Z.rotation.y=wt;const j=Math.max(2,Math.round(ht/2.2)+1);for(let G=0;G<j;G++){const J=-ht/2+ht*G/(j-1);Z.add(ot(.11,.95,.11,ft,0,.475,J))}Z.add(ot(.06,.08,ht,te,.05,.72,0)),Z.add(ot(.06,.08,ht,te,.05,.38,0)),e.add(Z)}oe(-13,8.8,-2,8.8),oe(3.8,8.8,13.5,8.8),oe(-13,-7.8,-13,8.8),oe(13.5,-7.8,13.5,8.8);const Te=t.load("./sprites/chickens-sheet.webp");Te.colorSpace=Qe,Te.minFilter=Un,Te.magFilter=Un,Te.generateMipmaps=!1;function Re(v,D,M,O,V=!1,q=.88){const ht=Te.clone();ht.needsUpdate=!0,ht.repeat.set(.25,1),ht.offset.set(O%4*.25,0),V&&(ht.repeat.x=-.25,ht.offset.x=(O%4+1)*.25);const wt=new ne;wt.position.set(D,0,M);const Z=new fn(.76*q,.76*q);Z.translate(0,.35*q,0);const j=new rt(Z,new $i({map:ht,alphaTest:.35,transparent:!0,depthWrite:!0,side:Xn,roughness:.92}));wt.add(j);const G=new fn(.56*q,.38*q);G.rotateX(-Math.PI/2);const J=new rt(G,new Ve({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));J.position.y=.015,wt.add(J),v.add(wt),r.push({mesh:j,baseY:0,phase:O*1.7+D})}const Be={kitchen:[new ne,new ne,new ne],workshop:[new ne,new ne,new ne],bedroom:[new ne,new ne,new ne],yard:[new ne,new ne,new ne]};for(const v of Object.keys(Be))for(const D of Be[v])e.add(D);const Ke=[],Pe=[],le=[],vn=[],De=[],Nn=[],Di=[],Fn=[];function jn(v,D,M,O,V,q,ht,wt,Z,j,G){const J=new jg(V,0,ht,1.6);J.position.set(D,M,O),v.add(J),s.push({light:J,baseIntensity:q,flicker:wt,zone:Z,minTier:j,glowMesh:G})}const pe=new qx,sn=new ne,Dn=new ne,on=new ne;function an(v,D,M,O,V=0,q=!1){const ht=new ne;ht.position.set(D,M,O),ht.rotation.y=V;const wt=q?ct:te,Z=[],j=ot(.46,.055,.44,wt,0,.44,0);ht.add(j);for(const[Dt,It]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const Xt=St(.024,.018,.44,7,ft,Dt,.22,It);ht.add(Xt),It<0&&Z.push(Xt)}const G=St(.014,.014,.34,6,ft,0,.16,-.16);ht.add(G),Z.push(G);const J=St(.014,.014,.32,6,ft,-.17,.16,0);J.rotation.x=Math.PI/2,ht.add(J);const bt=St(.014,.014,.32,6,ft,.17,.16,0);bt.rotation.x=Math.PI/2,ht.add(bt);for(const Dt of[-.18,.18]){const It=St(.022,.024,.54,7,ft,Dt,.7,-.19);It.rotation.x=-.1,ht.add(It),Z.push(It)}const vt=ot(.44,.08,.045,wt,0,.94,-.22);vt.rotation.x=-.1,ht.add(vt),Z.push(vt);for(const Dt of[-.09,0,.09]){const It=St(.012,.012,.46,6,wt,Dt,.68,-.19);It.rotation.x=-.1,ht.add(It),Z.push(It)}return v.add(ht),{group:ht,seatMesh:j,backMeshes:Z}}function Fs(v,D){const M=new ne;M.position.set(-4.65,U,-3.45);const O=D===0?I:ce;_t(M,0,0,.05,.95,.68,.58),M.add(ot(1.56,.05,1.08,kt,0,.025,.02));for(const[Ct,Qt]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const se=St(.055,.036,.24,7,O,Ct,.14,Qt);se.rotation.z=Ct<0?.14:-.14,M.add(se)}M.add(ot(1.24,.08,.82,O,0,.25,0));const V=ot(1.18,.56,.78,O,0,.56,0);V.userData.station="stove",Ke.push(V),M.add(V);const q=ot(1.3,.07,.88,O,0,.87,0);q.userData.station="stove",Ke.push(q),M.add(q),M.add(ot(.42,.34,.04,O,.26,.56,.4)),M.add(ot(.04,.12,.05,D===2?K:O,.09,.56,.42,!1)),M.add(ot(.38,.24,.04,O,-.26,.62,.4)),M.add(ot(.36,.12,.04,O,-.26,.4,.4));for(const[Ct,Qt,se]of[[-.28,.04,.18],[.24,-.04,.15]])M.add(St(se,se+.015,.02,14,O,Ct,.915,Qt,!1));const ht=D===0?1.15:1.78,wt=St(.085,.095,ht,12,O,-.36,.9+ht/2,-.22),Z=St(.13,.13,.05,12,D===2?K:O,-.36,.93,-.22,!1);M.add(wt),M.add(Z);const j=[wt,Z],G=D===0?13124630:D===1?15232040:16749629,J=new Ve({color:G});D===0&&(h=J),D===1&&(d=J);const bt=ot(.28,.15,.03,J,-.26,.62,.425,!1,!1,!1);M.add(bt);for(const Ct of[-.33,-.26,-.19])M.add(ot(.018,.16,.035,O,Ct,.62,.435,!1,!1,!1));if(jn(v,-4.65,U+.85,-2.75,D===0?16738342:D===1?16743984:16749115,D===0?1.65:D===1?2.85:4.4,D===0?4.8:D===1?6.5:8.4,D===0?.24:D===1?.34:.44,"kitchen",D,bt),D===0&&(xt(M,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),xt(M,-.26,.96,.12,3,.048,.58,!0,"base-stove")),D>=1){const Ct=D===2?W:X,Qt=new rt(new Je(.16,12,10),Ct);Qt.scale.set(1,.78,1),Qt.position.set(-.26,1.03,.04),Qt.castShadow=!0,Qt.userData.station="stove",Ke.push(Qt),u.push({mesh:Qt,baseY:1.03}),M.add(Qt),M.add(St(.05,.08,.05,10,Ct,-.26,1.15,.04,!1));const se=new rt(new Je(.025,8,6),ft);se.position.set(-.26,1.19,.04),M.add(se);const _n=St(.018,.03,.16,8,Ct,-.1,1.08,.04,!1);_n.rotation.z=-.85,M.add(_n);const Ie=new rt(new ri(.14,.015,6,14,Math.PI),ft);Ie.position.set(-.26,1.1,.04),M.add(Ie),D===1?(xt(M,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),xt(M,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):xt(M,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const dn=D===2?.92:-.92;M.add(ot(.46,.3,.42,D===2?te:ft,dn,.15,.05));for(const[En,Ln]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const xn=St(.045,.048,.36,8,o,dn+En,Ln,.05);xn.rotation.x=Math.PI/2,M.add(xn)}}const vt=.22,Dt=.12,It=St(.165,.145,.17,14,st,vt,1.005,Dt);It.userData.station="stove",Ke.push(It),M.add(It),M.add(St(.176,.17,.024,14,st,vt,1.088,Dt,!1));for(const Ct of[-.175,.175])M.add(ot(.055,.024,.045,st,vt+Ct,1.05,Dt,!1));const Xt=Ut(null,13134374,.42,.05);M.add(St(.145,.145,.016,12,Xt,vt,1.082,Dt,!1));const we=Ut(null,15242298,.65,0),Me=Ut(null,5211194,.75,0);for(const[Ct,Qt]of[[-.04,.03],[.05,-.02],[-.01,-.05]])M.add(St(.022,.022,.014,7,we,vt+Ct,1.092,Dt+Qt,!1));for(const[Ct,Qt]of[[.03,.04],[-.05,-.02]])M.add(ot(.032,.012,.02,Me,vt+Ct,1.093,Dt+Qt,!1));if(xt(M,vt,1.13,Dt,4,.055,.78,!1,"stove-pot"),D===2){const Ct=St(.014,.014,1.24,8,K,0,.85,.48,!1);Ct.rotation.z=Math.PI/2,M.add(Ct),M.add(St(.14,.125,.045,14,st,-.02,.932,-.22));const Qt=ot(.22,.024,.038,st,.17,.95,-.25,!1);Qt.rotation.y=.22,M.add(Qt),M.add(ot(.22,.28,.025,_,.34,.72,.5,!1)),gt(M,-.26,.62,.48,1.35)}v.add(M),pe.registerWorktopSurface({id:"stove",tier:D,worktopMesh:q,backMeshes:j,standSide:"front",standClearance:.14,lateralOffset:.64})}function _i(v,D){const M=new ne;M.position.set(-2.15,U,-3.55);let O;const V=[];if(D===0){for(const[vt,Dt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])M.add(ot(.08,.12,.08,ft,vt,.06,Dt));M.add(ot(1.75,.72,.68,ct,0,.48,0));const G=ot(1.84,.07,.74,ft,0,.86,0);G.userData.station="counter",Pe.push(G),M.add(G),O=G,M.add(ot(.68,.56,.03,ct,-.42,.48,.35));const J=ot(.68,.56,.03,ct,.46,.48,.4);J.rotation.y=.22,M.add(J);const bt=new $i({color:8825018,roughness:.45,metalness:.04});M.add(St(.07,.07,.18,10,bt,.68,.98,-.18,!1))}else if(D===1){for(const[bt,vt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(ot(.09,.12,.09,ft,bt,.06,vt));M.add(ot(1.9,.74,.72,te,0,.49,0));const G=ot(2,.075,.78,ft,0,.88,0);G.userData.station="counter",Pe.push(G),M.add(G),O=G;for(const bt of[-.58,0,.58]){M.add(ot(.52,.56,.03,te,bt,.49,.37));const vt=new rt(new Je(.025,8,6),st);vt.position.set(bt+.16,.52,.4),M.add(vt)}M.add(ot(.46,.035,.3,ct,-.4,.935,.05)),M.add(St(.08,.12,.28,12,Tt,.58,1.05,-.05));const J=new rt(new ri(.07,.014,6,10,Math.PI),Tt);J.position.set(.68,1.06,-.05),J.rotation.z=-Math.PI/2,M.add(J)}else{for(const[vt,Dt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(St(.06,.04,.14,8,ft,vt,.07,Dt));M.add(ot(1.9,.78,.72,Bt,0,.52,0));const G=ot(2.02,.08,.78,te,0,.93,0);G.userData.station="counter",Pe.push(G),M.add(G),O=G,_t(M,0,0,.02,1.12,.5,.52);for(const vt of[-.52,.52]){M.add(ot(.76,.58,.035,ae,vt,.52,.37));const Dt=new rt(new Je(.03,8,6),K);Dt.position.set(vt>0?.22:-.22,.55,.41),M.add(Dt)}const J=ot(1.84,1.12,.06,Bt,0,1.52,-.3);M.add(J),V.push(J),M.add(ot(.08,1.12,.36,Bt,-.88,1.52,-.15)),M.add(ot(.08,1.12,.36,Bt,.88,1.52,-.15)),M.add(ot(1.76,.05,.34,te,0,1.38,-.15)),M.add(ot(1.76,.05,.34,te,0,1.76,-.15)),M.add(ot(2.02,.12,.44,Bt,0,2.1,-.15)),M.add(ot(2.08,.05,.48,Lt,0,2.18,-.15));for(const vt of[-.58,-.2,.18,.56]){const Dt=St(.14,.14,.025,14,Tt,vt,1.92,-.24,!1);Dt.rotation.x=Math.PI/2-.15,M.add(Dt);const It=St(.09,.09,.028,12,wn,vt,1.92,-.235,!1);It.rotation.x=Math.PI/2-.15,M.add(It)}[12143160,14194232,7048022,12143160,13139250].forEach((vt,Dt)=>{const It=-.64+Dt*.31;M.add(St(.065,.068,.16,10,Ut(null,vt,.4,.05),It,1.49,-.12,!1)),M.add(St(.055,.055,.03,10,Tt,It,1.58,-.12,!1))}),M.add(St(.12,.11,.15,12,W,-.58,1.04,.05)),M.add(St(.13,.08,.1,12,pn,.45,1.02,.08))}const q=D===0?.905:.935,ht=ot(.46,.03,.3,te,-.05,q,.12);ht.userData.station="counter",Pe.push(ht),M.add(ht);const wt=Ut(null,14511656,.88,0),Z=Ut(null,5210683,.9,0);for(const[G,J]of[[-.14,.1],[-.08,.15],[-.02,.09]])M.add(St(.028,.028,.022,8,wt,G,q+.026,J,!1));for(const[G,J]of[[.05,.14],[.1,.1]])M.add(ot(.06,.018,.03,Z,G,q+.024,J,!1));const j=ot(.24,.022,.045,X,.02,q+.035,.12,!1);j.rotation.y=.25,f.push({mesh:j,baseY:q+.035}),M.add(j),v.add(M),pe.registerWorktopSurface({id:"counter",tier:D,worktopMesh:O,backMeshes:[...V,ht,j],standSide:"front",standClearance:.16,lateralOffset:-.38})}const Hi=-3.35,ln=.05;let ia=0;const _d=[],vd=[],xd=[],Md=[],yd=[],Sd=[],bd=[],wd=[],El=[],Tl=[],Ed=[],Td=[],Ad=[],Cd=[],Rd=[];function Al(v,D){const M=new ne;M.position.set(Hi,U,ln);const O=D===0?ct:te,V=D===0?1.48:1.66,q=D===0?.84:.98;for(const[Me,Ct]of[[-V/2+.11,-q/2+.1],[V/2-.11,-q/2+.1],[-V/2+.11,q/2-.1],[V/2-.11,q/2-.1]])M.add(St(.044,.03,.7,8,ft,Me,.35,Ct));M.add(ot(V-.2,.09,q-.2,ft,0,.65,0,!1)),_t(M,0,0,0,V*.56,q*.58,.45);const ht=ot(V,.075,q,O,0,.72,0);ht.userData.station="table_serve",le.push(ht),M.add(ht);const wt=an(v,-4.46,U,ln,Math.PI/2,D===0),Z=an(v,-4.53,U,ln+.03,Math.PI/2-.12,D===0);Z.group.visible=!1,wt.seatMesh.userData.station="table_seat_left",Ed.push(wt.seatMesh),_d.push(wt.group),vd.push(Z.group);const j=an(v,-2.24,U,ln,-Math.PI/2,D===0),G=an(v,-2.17,U,ln+.03,-Math.PI/2+.12,D===0);G.group.visible=!1,j.seatMesh.userData.station="table_seat_right",Td.push(j.seatMesh),xd.push(j.group),Md.push(G.group);const J=an(v,-3.72,U,ln+.79,Math.PI+.06,D===0),bt=an(v,-3.72,U,ln+.85,Math.PI+.08,D===0);J.group.visible=!1,bt.group.visible=!1,J.seatMesh.userData.station="table_seat_front_left",Ad.push(J.seatMesh),yd.push(J.group),Sd.push(bt.group);const vt=an(v,-2.98,U,ln+.79,Math.PI-.06,D===0),Dt=an(v,-2.98,U,ln+.85,Math.PI-.08,D===0);if(vt.group.visible=!1,Dt.group.visible=!1,vt.seatMesh.userData.station="table_seat_front_right",Cd.push(vt.seatMesh),bd.push(vt.group),wd.push(Dt.group),D>=1){const Me=new rt(new fn(2.55,1.55),Et);Me.rotation.x=-Math.PI/2,Me.position.set(.05,.018,-.35),M.add(Me)}const It=M.children.length;if(D===2){M.add(ot(.56,.015,q+.04,_,0,.765,0,!1)),M.add(ot(.56,.18,.015,_,0,.67,q/2+.015,!1)),M.add(ot(.56,.18,.015,_,0,.67,-q/2-.015,!1)),M.add(St(.07,.105,.22,12,wn,.16,.87,-.05));const Me=new rt(new Je(.02,8,6),st);Me.position.set(.16,.99,-.05),M.add(Me);const Ct=St(.014,.024,.12,8,wn,.27,.91,-.05,!1);Ct.rotation.z=-.8,M.add(Ct);const Qt=new rt(new ri(.06,.012,6,10,Math.PI),st);Qt.position.set(.07,.88,-.05),Qt.rotation.z=Math.PI/2,M.add(Qt),M.add(ot(.38,.025,.24,ct,-.26,.775,.06));const se=new rt(new Je(.13,10,8),Ut(null,12221506,.92,0));se.scale.set(1.35,.65,.88),se.position.set(-.26,.84,.06),se.castShadow=!0,M.add(se),M.add(St(.085,.055,.06,12,Tt,.44,.79,.16,!1)),M.add(St(.085,.055,.06,12,Tt,-.54,.79,-.14,!1)),M.add(ot(.16,.05,.11,Lt,.1,.79,.24,!1)),M.add(ot(.24,.015,.03,X,-.04,.775,.18,!1)),M.add(St(.042,.038,.08,10,wn,.56,.8,-.08,!1)),M.add(St(.042,.038,.08,10,pn,-.58,.8,.14,!1))}v.add(M);const Xt=D===2?M.children.slice(It):[],we=[ht,...Xt,sn];pe.registerSeatSurface({id:"table_seat_left",tier:D,seatMesh:Z.seatMesh,backMeshes:Z.backMeshes,tableTopMeshes:we,tableMesh:ht,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),pe.registerSeatSurface({id:"table_seat_right",tier:D,seatMesh:G.seatMesh,backMeshes:G.backMeshes,tableTopMeshes:we,tableMesh:ht,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),pe.registerSeatSurface({id:"table_seat_front_left",tier:D,seatFacing:"north",seatMesh:bt.seatMesh,backMeshes:bt.backMeshes,tableTopMeshes:we,tableMesh:ht,defaultHipOffset:.48,zBias:-.02}),pe.registerSeatSurface({id:"table_seat_front_right",tier:D,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:Dt.backMeshes,tableTopMeshes:we,tableMesh:ht,defaultHipOffset:.48,zBias:-.02})}function Cl(v,D){const M=new ne;M.position.set(5.35,U,.8);let O;if(D===0){for(const ht of[-.62,.62]){const wt=ot(.08,.78,.08,ct,-.28,.38,ht);wt.rotation.z=-.16,M.add(wt);const Z=ot(.08,.78,.08,ct,.28,.38,ht);Z.rotation.z=.16,M.add(Z)}const V=ot(.92,.08,1.78,ct,0,.76,0);V.userData.station="workbench",vn.push(V),M.add(V),O=V;const q=ot(.06,1.15,.24,te,-.58,.52,-.35);q.rotation.z=.32,M.add(q),M.add(ot(.48,.24,.26,gi,-.35,.12,.55)),M.add(ot(.22,.04,.03,st,-.35,.26,.55,!1))}else{for(const[J,bt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]]){const vt=Gt(.11,.8,.11,yt,J,.4,bt,.025,.01,.009);M.add(vt)}M.add(Gt(.86,.065,1.66,Ft,0,.22,0,.03,.01,.009)),_t(M,0,0,0,.7,1.14,.52);const V=Gt(1.06,.1,2.02,Le,0,.84,0,.035,.014,.011);V.userData.station="workbench",vn.push(V),M.add(V),O=V,M.add(Gt(.17,.16,.28,st,-.56,.79,.58,.025,.01,.008));const q=St(.018,.018,.3,8,yt,-.68,.79,.58,!1);q.rotation.x=Math.PI/2,Nt(q,.006),M.add(q);const ht=new ne;ht.add(Gt(.12,.022,.54,X,-.15,.902,-.25,.012,.005,.006,!1)),ht.add(Gt(.1,.055,.14,yt,-.15,.915,-.54,.018,.008,.007));const wt=St(.019,.021,.28,8,Ft,.12,.912,.35,!1);wt.rotation.z=Math.PI/2,Nt(wt,.006),ht.add(wt),ht.add(Gt(.095,.095,.145,yt,.26,.925,.35,.022,.009,.007)),M.add(ht),Rd.push(ht);const Z=new rt(new fn(1.04,1.66),mt);Z.rotation.x=-Math.PI/2,Z.rotation.z=.02,Z.position.set(-.96,.016,.12),Z.receiveShadow=!0,M.add(Z);const j=J=>{const bt=J?4.86:4.78,vt=J?2.02:1.72,Dt=J?.9:.82,It=U+(J?1.12:1.14),Xt=-.46;v.add(Gt(vt,Dt,.048,yt,bt,It,Xt,.035,.011,.01,!1)),v.add(Gt(vt-.12,Dt-.12,.052,Ft,bt,It,Xt+.008,.025,.008,.006,!1));const we=bt-vt*.34,Me=Gt(.11,.44,.018,X,we,It-.04,Xt+.044,.01,.004,.006,!1);Me.rotation.z=.08,v.add(Me);const Ct=Gt(.14,.12,.034,yt,we+.02,It+.19,Xt+.048,.022,.008,.007,!1);Ct.rotation.z=.08,v.add(Ct);const Qt=J?[11028534,13079110,6060114,8016950]:[11028534,13079110,6060114];for(let rn=0;rn<Qt.length;rn++){const Zn=bt-vt*.14+rn*.14,Hn=.22+rn%2*.05;v.add(Gt(.032,Hn,.016,st,Zn,It-.06,Xt+.044,.006,.003,.005,!1));const Qn=St(.022,.018,.13,8,Ut(null,Qt[rn],.85,.02),Zn,It+.11,Xt+.048,!1);Nt(Qn,.005),v.add(Qn)}const se=bt+vt*.14,_n=St(.016,.018,.3,8,Ft,se,It-.06,Xt+.046,!1);Nt(_n,.005),v.add(_n),v.add(Gt(.15,.085,.075,yt,se,It+.11,Xt+.056,.018,.008,.007,!1));const Ie=bt+vt*.32,dn=new rt(new ri(.115,.028,7,14),Lt);dn.position.set(Ie,It-.1,Xt+.055),Nt(dn,.007),v.add(dn);const En=St(.018,.018,.08,8,yt,Ie,It+.03,Xt+.05,!1);En.rotation.x=Math.PI/2,Nt(En,.005),v.add(En);const Ln=J?bt+vt*.32:bt+vt*.3,xn=J?It+.2:It+.18,Bn=new rt(new fn(.32,.32),At);Bn.position.set(Ln,xn,Xt+.046),Bn.rotation.z=-.06,v.add(Bn),J&&(v.add(Gt(.36,.032,.12,yt,bt-.12,It-.31,Xt+.08,.012,.005,.006,!1)),v.add(Gt(.18,.065,.075,Ft,bt-.12,It-.26,Xt+.09,.016,.006,.006,!1)))},G=(J,bt,vt,Dt)=>{const It=new ne;It.position.set(J,bt,-.39),It.add(Gt(vt,.052,.22,Ft,0,0,0,.025,.01,.009,!1));for(const Ct of[-vt*.36,vt*.36]){const Qt=new rt(cs(.11,.14,.14),yt);Qt.rotation.y=Math.PI/2,Qt.position.set(Ct,-.09,-.02),Nt(Qt,.007),It.add(Qt)}for(const Ct of[-vt*.34,-vt*.2]){const Qt=St(.044,.046,.11,10,Ns,Ct,.082,.01,!1);Nt(Qt,.005),It.add(Qt);const se=St(.048,.048,.022,10,K,Ct,.142,.01,!1);Nt(se,.004),It.add(se)}const Xt=St(.062,.064,.14,10,gi,vt*.04,.096,0,!1);Nt(Xt,.006),It.add(Xt);const we=St(.048,.058,.11,10,K,vt*.26,.082,.01,!1);Nt(we,.006),It.add(we);const Me=St(.007,.016,.1,6,K,vt*.26,.17,.01,!1);if(Nt(Me,.004),It.add(Me),Dt){const Ct=St(.058,.06,.13,10,Bt,-vt*.06,.092,.01,!1);Nt(Ct,.006),It.add(Ct);const Qt=Gt(.11,.13,.1,Lt,vt*.4,.092,0,.016,.006,.006,!1);It.add(Qt);const se=new rt(new Ii(.095,.08,4),pn);se.rotation.y=Math.PI/4,se.position.set(vt*.4,.19,0),Nt(se,.006),It.add(se)}v.add(It)};if(D===1){const J=St(.072,.072,.18,10,new Ve({color:16764016}),.22,1,-.72,!1);M.add(J);const bt=St(.095,.115,.045,10,K,.22,.91,-.72,!1);Nt(bt,.006),M.add(bt);const vt=St(.045,.115,.065,10,K,.22,1.11,-.72,!1);Nt(vt,.006),M.add(vt),gt(M,.22,1.02,-.72,1.15),jn(v,5.1,U+1.25,.15,16757076,3.6,7.2,.2,"workshop",1,J),M.add(Gt(.32,.17,.36,Lt,.06,.98,.08,.024,.009,.008)),M.add(Gt(.28,.042,.32,Ft,.06,1.08,.08,.018,.006,.007,!1));const Dt=St(.056,.06,.11,10,gi,-.22,.945,.44,!1);Nt(Dt,.006),M.add(Dt);const It=St(.042,.044,.095,10,Ns,.24,.938,.62,!1);Nt(It,.005),M.add(It);for(const[Xt,we,Me]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Ct=new rt(new ri(.044,.014,5,8,Math.PI*1.4),Lt);Ct.rotation.x=Math.PI/2,Ct.rotation.z=Me,Ct.position.set(Xt,.02,we),M.add(Ct)}M.add(Gt(.42,.1,1.16,Ft,.08,.3,-.05,.02,.008,.008));for(let Xt=0;Xt<3;Xt++){const we=Gt(.065,1.08,.22,Ft,6.02+Xt*.1,U+.52,1.9,.016,.007,.007);we.rotation.x=-.22,v.add(we)}j(!1),G(3.6,U+1.44,.64,!1)}else{const J=new ne;J.position.set(.05,.89,.08),J.rotation.y=-.35,J.add(Gt(.28,.27,.26,Lt,0,.14,0,.022,.009,.008));const bt=Gt(.24,.036,.34,pn,-.09,.32,0,.012,.006,.007);bt.rotation.z=.6,J.add(bt);const vt=Gt(.24,.036,.34,pn,.09,.32,0,.012,.006,.007);vt.rotation.z=-.6,J.add(vt);const Dt=St(.045,.045,.032,10,st,-.14,.16,0,!1);Dt.rotation.z=Math.PI/2,J.add(Dt),M.add(J);const It=St(.095,.115,.045,10,K,.26,.91,-.72);Nt(It,.007),M.add(It);const Xt=St(.018,.018,.44,8,K,.26,1.12,-.72);Xt.rotation.z=.22,Nt(Xt,.005),M.add(Xt);const we=St(.055,.175,.15,12,wn,.12,1.3,-.68);we.rotation.z=.45,Nt(we,.008),M.add(we);const Me=new rt(new Je(.064,8,6),new Ve({color:16766334}));Me.position.set(.11,1.24,-.66),M.add(Me),jn(v,5.15,U+1.48,.2,16758876,4.4,8.2,.12,"workshop",2,Me),gt(M,.11,1.24,-.66,1.35);const Ct=St(.055,.066,.12,10,gi,-.22,.95,.42,!1);Nt(Ct,.006),M.add(Ct);const Qt=St(.008,.018,.12,6,K,-.22,1.06,.42,!1);M.add(Qt);const se=St(.062,.062,.11,10,Bt,.26,.945,.48,!1);Nt(se,.006),M.add(se),M.add(Gt(.18,.065,.078,yt,-.2,.925,-.42,.016,.006,.006,!1));for(const[rn,Zn,Hn]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const Qn=new rt(new ri(.046,.015,5,8,Math.PI*1.4),Lt);Qn.rotation.x=Math.PI/2,Qn.rotation.z=Hn,Qn.position.set(rn,.02,Zn),M.add(Qn)}const _n=new rt(new ri(.16,.038,7,14),Lt);_n.rotation.x=Math.PI/2,_n.position.set(-.78,.042,-.92),Nt(_n,.007),M.add(_n),M.add(Gt(.44,.22,.28,Ft,-.82,.11,.92,.028,.01,.009));const Ie=new ne;Ie.position.set(3.84,U,-.14);const dn=St(.24,.19,.34,12,yt,0,.17,0);Nt(dn,.009),Ie.add(dn);for(const[rn,Zn,Hn]of[[-.08,-.04,.18],[.06,-.05,-.14],[0,.07,.08],[.09,.05,-.22]]){const Qn=St(.042,.046,.34,8,Ft,rn,.34,Zn,!1);Qn.rotation.z=Hn,Nt(Qn,.006),Ie.add(Qn)}v.add(Ie);for(let rn=0;rn<3;rn++){const Zn=Gt(.065,1.15,.22,Ft,6.02+rn*.1,U+.54,1.9,.016,.007,.007);Zn.rotation.x=-.22,v.add(Zn)}M.add(Gt(.42,.12,1.2,Ft,.1,.31,-.1,.02,.008,.008));const En=St(.08,.08,.18,10,gi,-.22,.34,.45);Nt(En,.006),M.add(En);const Ln=St(.075,.075,.16,10,Bt,-.22,.33,.65);Nt(Ln,.006),M.add(Ln),j(!0),G(4.86,U+1.66,1.78,!0);const xn=Gt(.42,.42,.036,yt,3.54,U+1.14,-.465,.028,.009,.009,!1);xn.rotation.z=.03,v.add(xn);const Bn=new rt(new fn(.32,.32),At);Bn.position.set(3.54,U+1.14,-.442),Bn.rotation.z=.03,v.add(Bn)}}v.add(M),pe.registerWorktopSurface({id:"workbench",tier:D,worktopMesh:O,frontMeshes:[Dn],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function Pd(v,D){const M=new ne;M.position.set(.55,U,D===2?-.12:-.15),_t(M,0,0,0,.74,.36,.48);for(const[Ct,Qt]of[[-.44,-.16],[.44,-.16],[-.44,.16],[.44,.16]]){const se=new rt(new Je(.052,10,8),yt);se.scale.set(1,.72,1),se.position.set(Ct,.036,Qt),Nt(se,.007),M.add(se)}const O=D===2?1.12:1.06,V=D===2?.48:.46;M.add(Gt(O,.39,V,Ot,0,.25,0,.045,.015,.012));const q=new rt(cs(O-.12,.09,.032),Ot);q.position.set(0,.06,V/2+.004),Nt(q,.007),M.add(q);for(const Ct of[-.3,.3])M.add(Gt(.042,.32,.018,st,Ct,.27,V/2+.01,.008,.004,.005,!1));M.add(Gt(.07,.07,.02,K,0,.32,V/2+.012,.016,.004,.005,!1));const ht=Gt(O+.08,.068,V+.06,Ft,0,.46,0,.042,.014,.011);if(M.add(ht),D===2){for(const Qt of[-.55,.55]){M.add(Gt(.068,.2,.46,Ot,Qt,.55,0,.028,.01,.009));const se=new rt(ks(.24,.032,!0),yt);se.position.set(Qt,.46,.21),Nt(se,.007),M.add(se)}const Ct=Gt(.32,.075,.34,Oe,-.34,.525,0,.055,.018,.009,!1);Ct.rotation.y=.08,M.add(Ct)}M.add(Gt(.38,.022,.34,yt,.78,.014,.06,.045,.007,.007,!1));for(const[Ct,Qt]of[[.7,.08],[.85,-.1]]){const se=new ne;se.position.set(Ct,0,.06),se.rotation.y=Qt;const _n=St(.05,.054,.26,10,Mt,0,.145,0);Nt(_n,.007),se.add(_n);const Ie=St(.055,.053,.035,10,Lt,0,.265,0,!1);Nt(Ie,.005),se.add(Ie);const dn=new rt(new Je(.056,10,8),Mt);dn.scale.set(.95,.65,1.45),dn.position.set(0,.042,.055),Nt(dn,.007),se.add(dn),M.add(se)}v.add(M);const wt=D===2?.36:.48,Z=D===2?.98:1.08;v.add(Gt(Z,.13,.048,yt,wt,U+1.24,-.465,.022,.009,.009,!1)),v.add(Gt(Z+.08,.055,.22,Ft,wt,U+1.44,-.39,.028,.011,.009,!1));for(const Ct of[-Z*.38,Z*.38]){const Qt=new rt(cs(.11,.15,.14),yt);Qt.rotation.y=Math.PI/2,Qt.position.set(wt+Ct,U+1.34,-.41),Nt(Qt,.007),v.add(Qt)}for(let Ct=0;Ct<4;Ct++){const Qt=wt-Z*.36+Ct*(Z*.24),se=St(.017,.014,.085,8,K,Qt,U+1.23,-.42,!1);se.rotation.x=Math.PI/2,Nt(se,.005),v.add(se)}const j=wt-Z*.34,G=Gt(.28,.54,.1,Mt,j,U+.94,-.38,.055,.018,.009);G.rotation.z=.03,v.add(G);const J=Gt(.18,.08,.09,Lt,j,U+1.2,-.38,.028,.008,.007,!1);v.add(J);const bt=wt-Z*.08,vt=Gt(.12,.44,.06,gi,bt,U+1,-.37,.028,.01,.007,!1);vt.rotation.z=-.04,v.add(vt);const Dt=wt+Z*.24,It=St(.16,.17,.024,12,Lt,Dt,U+1.22,-.36,!1);It.rotation.x=Math.PI/2,Nt(It,.006),v.add(It);const Xt=new rt(new Je(.095,10,8),Lt);Xt.scale.set(1,.95,.72),Xt.position.set(Dt,U+1.22,-.32),Nt(Xt,.006),v.add(Xt);const we=wt-Z*.22;if(v.add(Gt(.28,.16,.18,Lt,we,U+1.545,-.38,.038,.012,.008,!1)),D===1){const Ct=St(.048,.056,.14,10,K,wt+Z*.24,U+1.535,-.38,!1);Nt(Ct,.006),v.add(Ct)}else{const Ct=wt+Z*.22,Qt=St(.068,.05,.11,10,pn,Ct,U+1.52,-.38,!1);Nt(Qt,.006),v.add(Qt);for(const[dn,En,Ln]of[[-.04,.08,.02],[.04,.09,-.01],[0,.11,.03]]){const xn=new rt(new oi(.052,0),Bt);xn.position.set(Ct+dn,U+1.52+En,-.38+Ln),Nt(xn,.005),v.add(xn)}for(const[dn,En]of[[-.02,.15],[.035,.14]]){const Ln=new rt(new oi(.034,0),gi);Ln.position.set(Ct+dn,U+1.52+En,-.36),Nt(Ln,.005),v.add(Ln)}v.add(Gt(.42,.56,.044,yt,1.16,U+1.24,-.465,.04,.012,.009,!1)),v.add(Gt(.32,.44,.048,Ns,1.16,U+1.24,-.452,.028,.006,.005,!1));const se=St(.042,.052,.05,8,K,1.48,U+1.38,-.41,!1);Nt(se,.005),v.add(se);const _n=St(.048,.048,.13,10,new Ve({color:16765048}),1.48,U+1.46,-.41,!1);v.add(_n);const Ie=St(.025,.068,.05,10,K,1.48,U+1.55,-.41,!1);Nt(Ie,.005),v.add(Ie),gt(v,1.48,U+1.46,-.41,.95),jn(v,1.48,U+1.5,-.15,16758876,2.4,5.2,.16,"workshop",2,_n)}const Me=new rt(new fn(D===2?1.58:1.26,D===2?.8:.7),Wt);if(Me.rotation.x=-Math.PI/2,Me.rotation.z=.025,Me.position.set(2.9,U+.017,1.58),Me.receiveShadow=!0,v.add(Me),D===2){const Ct=new rt(new fn(1.42,.76),H);Ct.rotation.x=-Math.PI/2,Ct.rotation.z=-.02,Ct.position.set(.72,U+.016,.92),Ct.receiveShadow=!0,v.add(Ct)}pe.registerWorktopSurface({id:"hall_storage",tier:D,worktopMesh:ht,frontMeshes:[on],standSide:"front",standClearance:D===2?.88:.92,lateralOffset:.16,minStandZ:.96})}function Nt(v,D=.013){const O=v.geometry.clone(),V=O.attributes.position;O.computeVertexNormals();const q=O.attributes.normal,ht=new Map;for(let Z=0;Z<V.count;Z++){const j=`${Math.round(V.getX(Z)*2e3)}_${Math.round(V.getY(Z)*2e3)}_${Math.round(V.getZ(Z)*2e3)}`,G=ht.get(j);G?(G[0]+=q.getX(Z),G[1]+=q.getY(Z),G[2]+=q.getZ(Z)):ht.set(j,[q.getX(Z),q.getY(Z),q.getZ(Z)])}for(let Z=0;Z<V.count;Z++){const j=`${Math.round(V.getX(Z)*2e3)}_${Math.round(V.getY(Z)*2e3)}_${Math.round(V.getZ(Z)*2e3)}`,G=ht.get(j),J=Math.hypot(G[0],G[1],G[2])||1;V.setXYZ(Z,V.getX(Z)+G[0]/J*D,V.getY(Z)+G[1]/J*D,V.getZ(Z)+G[2]/J*D)}V.needsUpdate=!0;const wt=new rt(O,Ze);return wt.castShadow=!1,wt.receiveShadow=!1,v.add(wt),v}function z0(v,D,M,O=.045,V=.014){const q=Math.min(V,D*.32,v*.18,M*.18),ht=Math.max(.02,v-q*2),wt=Math.max(.02,M-q*2),Z=Math.max(.008,D-q*2),j=Math.min(O,ht*.42,wt*.42),G=ht/2,J=wt/2,bt=new Js;bt.moveTo(-G+j,-J),bt.lineTo(G-j,-J),bt.quadraticCurveTo(G,-J,G,-J+j),bt.lineTo(G,J-j),bt.quadraticCurveTo(G,J,G-j,J),bt.lineTo(-G+j,J),bt.quadraticCurveTo(-G,J,-G,J-j),bt.lineTo(-G,-J+j),bt.quadraticCurveTo(-G,-J,-G+j,-J);const vt=new Br(bt,{depth:Z,bevelEnabled:!0,bevelThickness:q,bevelSize:q,bevelSegments:3,curveSegments:8});vt.rotateX(-Math.PI/2),vt.center();const Dt=vt.attributes.position,It=vt.attributes.uv;for(let Xt=0;Xt<Dt.count;Xt++)It.setXY(Xt,Dt.getX(Xt)/v+.5,Dt.getZ(Xt)/M+.5);return It.needsUpdate=!0,vt.computeVertexNormals(),vt}function Gt(v,D,M,O,V,q,ht,wt=.045,Z=.014,j=.012,G=!0){const J=new rt(z0(v,D,M,wt,Z),O);return J.position.set(V,q,ht),J.castShadow=G,J.receiveShadow=!0,j>0&&Nt(J,j),J}function sa(v,D,M,O){const V=v/2,q=new Js;if(q.moveTo(-V,0),q.lineTo(V,0),O==="t1"){q.lineTo(V,D*.66),q.bezierCurveTo(V*.85,D*.72,V*.58,D*.98,0,D*1.04),q.bezierCurveTo(-V*.58,D*.98,-V*.85,D*.72,-V,D*.66);const j=new Rh,G=D*.7;j.moveTo(0,G+.075),j.lineTo(.065,G),j.lineTo(0,G-.075),j.lineTo(-.065,G),j.closePath(),q.holes.push(j)}else O==="t2"?(q.lineTo(V,D*.62),q.bezierCurveTo(V*.92,D*.84,V*.64,D*.76,V*.44,D*.9),q.bezierCurveTo(V*.28,D*1.06,V*.12,D*1.08,0,D*1.12),q.bezierCurveTo(-V*.12,D*1.08,-V*.28,D*1.06,-V*.44,D*.9),q.bezierCurveTo(-V*.64,D*.76,-V*.92,D*.84,-V,D*.62)):(q.lineTo(V,D*.72),q.bezierCurveTo(V*.55,D*.98,-V*.55,D*.98,-V,D*.72));q.closePath();const ht=new Br(q,{depth:M,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:14});ht.translate(0,-D/2,-M/2),ht.rotateY(Math.PI/2);const wt=ht.attributes.position,Z=ht.attributes.uv;for(let j=0;j<wt.count;j++)Z.setXY(j,wt.getZ(j)/v+.5,wt.getY(j)/D+.5);return Z.needsUpdate=!0,ht.computeVertexNormals(),ht}function ks(v,D,M=!0){const O=[new dt(.001,0),new dt(D*.95,.01),new dt(D*1.12,v*.08),new dt(D*.82,v*.16),new dt(D*.92,v*.45),new dt(D*1.1,v*.62),new dt(D*.8,v*.76),new dt(D*1.18,v*.86),new dt(D*.72,v*.93)];M?O.push(new dt(D*1.32,v*1.01),new dt(D*1.18,v*1.07),new dt(D*.58,v*1.13),new dt(.001,v*1.16)):O.push(new dt(D*.96,v),new dt(.001,v));const V=new Ks(O,12);return V.computeVertexNormals(),V}function cs(v,D,M){const O=v/2,V=new Js;V.moveTo(-O,D),V.lineTo(O,D),V.lineTo(O,0),V.quadraticCurveTo(O*.72,D*.02,O*.52,D*.42),V.quadraticCurveTo(0,D*.68,-O*.52,D*.42),V.quadraticCurveTo(-O*.72,D*.02,-O,0),V.closePath();const q=new Br(V,{depth:M,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});return q.translate(0,-D/2,-M/2),q.computeVertexNormals(),q}function ra(v,D,M,O=.24,V=.14,q=1){const Z=new fn(v,D,26,20);Z.rotateX(-Math.PI/2);const j=Z.attributes.position,G=Z.attributes.uv;for(let J=0;J<j.count;J++){const bt=j.getX(J),vt=j.getZ(J),Dt=bt/v+.5,It=vt/D+.5,Xt=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Dt))),.45),we=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,It))),.42);let Me=M*(.42+.58*Xt*we);if(Me+=Math.sin(Dt*13.5+It*4.2+q)*.018*we,Me+=Math.cos(Dt*7.2-It*9+q*1.7)*.012*Xt,It>.76){const Ct=(It-.76)/.24,Qt=Math.sin(Dt*18+q)*.025*Ct;Me-=Ct*Ct*O+Qt,j.setZ(J,vt-Ct*Ct*.035)}if(It<.14){const Ct=(.14-It)/.14;Me-=Ct*Ct*.1}if(Dt<.16){const Ct=(.16-Dt)/.16;Me-=Ct*Ct*V,j.setX(J,bt+Ct*Ct*.02)}if(Dt>.88){const Ct=(Dt-.88)/.12;Me+=Math.sin(Ct*Math.PI)*.028-Ct*Ct*.05}j.setY(J,Me),G.setXY(J,Dt,1-It)}return j.needsUpdate=!0,G.needsUpdate=!0,Z.computeVertexNormals(),Z}function Dd(v,D,M){const O=new Je(.5,18,14),V=O.attributes.position;for(let q=0;q<V.count;q++){const ht=V.getX(q),wt=V.getY(q),Z=V.getZ(q),j=1+.24*Math.abs(ht*Z)*4,G=Math.hypot(ht*2,Z*1.4),J=wt>0?-.14*Math.exp(-G*G*2.8):0;V.setXYZ(q,ht*v*j,(wt+J)*D,Z*M*j)}return V.needsUpdate=!0,O.computeVertexNormals(),O}function B0(v,D,M){const O=v/2,V=new Js;V.moveTo(-O,0),V.lineTo(O,0),V.lineTo(O,D*.62),V.bezierCurveTo(O,D*.96,O*.45,D*1.06,0,D*1.06),V.bezierCurveTo(-O*.45,D*1.06,-O,D*.96,-O,D*.62),V.closePath();const q=new Br(V,{depth:M,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:12});return q.translate(0,-D/2,-M/2),q.computeVertexNormals(),q}function hs(v,D,M,O,V,q,ht,wt,Z=0,j=0){const G=new ne;G.position.set(q,ht,wt),G.rotation.set(0,j,Z);const J=Gt(D,M,O,Ut(null,V,.88,0),0,0,0,.012,.006,.007,!1);G.add(J),v.add(G)}function Rl(v,D){const M=new ne;M.position.set(4.7,U,-3.05);const O=[],V=[];let q=null;if(D===0){const wt=ot(1.92,.13,.96,Q,0,.065,-.44);wt.userData.station="bed",Nn.push(wt),M.add(wt),q=wt;const Z=ot(.9,.06,.98,Yt,-.45,.15,-.44,!1);M.add(Z),V.push(Z);const j=new rt(new Je(.24,10,8),Tt);j.scale.set(.85,.32,1.4),j.position.set(.68,.17,-.44),M.add(j),O.push(j)}else if(D===1){const ht=[[-1.04,-.6,.68,.025],[-1.04,.6,.68,-.025],[1.04,-.6,1.06,-.02],[1.04,.6,1.06,.02]];for(const[xn,Bn,rn,Zn]of ht){const Hn=new rt(ks(rn,.052,!0),yt);Hn.position.set(xn,0,Bn),Hn.rotation.z=Zn,Hn.castShadow=!0,Hn.receiveShadow=!0,Nt(Hn,.012),O.push(Hn)}O.push(Gt(2.08,.17,1.2,Ft,0,.3,0,.06,.018,.012)),O.push(Gt(2.02,.14,.07,Ft,0,.37,-.59,.03,.012,.01));const wt=new rt(sa(1.18,.78,.065,"t1"),Ft);wt.position.set(1.04,.74,0),wt.castShadow=!0,wt.receiveShadow=!0,Nt(wt,.014),O.push(wt);const Z=new rt(sa(1.18,.44,.06,"foot"),Ft);Z.position.set(-1.04,.5,0),Z.castShadow=!0,Z.receiveShadow=!0,Nt(Z,.013),O.push(Z),_t(M,0,0,0,1.32,.84,.52);const j=Gt(1.96,.2,1.1,Y,0,.48,0,.09,.028,.01);j.userData.station="bed",Nn.push(j),q=j,M.add(j);const G=new rt(new On(.055,.058,1.12,12),Y);G.rotation.x=Math.PI/2,G.position.set(.46,.6,0),G.castShadow=!0,M.add(G),O.push(G);const J=ra(1.44,1.16,.14,.11,.13,1.3),bt=new rt(J,qt);bt.position.set(-.26,.53,0),bt.castShadow=!0,bt.receiveShadow=!0,M.add(bt),V.push(bt);const vt=ra(.42,1.18,.09,.11,.11,4.1),Dt=new rt(vt,hn);Dt.position.set(-.78,.59,0),Dt.castShadow=!0,Dt.receiveShadow=!0,M.add(Dt),V.push(Dt);const It=new rt(Dd(.48,.22,.78),Y);It.position.set(.7,.65,0),It.rotation.z=-.1,It.castShadow=!0,It.receiveShadow=!0,Nt(It,.011),O.push(It);const Xt=Gt(2.02,.15,.065,Ft,0,.33,.6,.025,.012,.011);M.add(Xt);const we=-1.52,Me=-.34,Ct=new ne;Ct.position.set(we,0,Me),Ct.rotation.y=.04,_t(Ct,0,0,0,.42,.38,.44);for(const[xn,Bn]of[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]]){const rn=new rt(ks(.5,.032,!1),yt);rn.position.set(xn,0,Bn),rn.rotation.z=xn>0?.05:-.05,rn.rotation.x=Bn>0?-.04:.04,rn.castShadow=!0,Nt(rn,.009),Ct.add(rn)}Ct.add(Gt(.56,.28,.46,Ft,0,.56,0,.05,.016,.012)),Ct.add(Gt(.66,.055,.56,yt,0,.725,0,.065,.016,.012)),Ct.add(Gt(.48,.038,.4,Ft,0,.2,0,.04,.01,.009,!1));const Qt=new rt(cs(.46,.1,.025),yt);Qt.position.set(0,.39,.21),Nt(Qt,.008),Ct.add(Qt),Ct.add(Gt(.44,.15,.035,de,0,.57,.23,.025,.01,.009,!1));const se=new rt(new Je(.028,10,8),K);se.position.set(0,.57,.265),Nt(se,.007),Ct.add(se);const _n=[new dt(.001,0),new dt(.095,.01),new dt(.075,.04),new dt(.092,.1),new dt(.068,.15),new dt(.052,.17)],Ie=new rt(new Ks(_n,12),K);Ie.position.set(.02,.75,-.02),Nt(Ie,.008),Ct.add(Ie);const dn=[new dt(.045,0),new dt(.078,.07),new dt(.07,.14),new dt(.044,.22),new dt(.05,.26),new dt(.001,.265)],En=new rt(new Ks(dn,12),new Ve({color:16767370}));En.position.set(.02,.91,-.02),Nt(En,.008),Ct.add(En),jn(v,3.18,U+1.02,-3.32,16760166,3,6.8,.16,"bedroom",1,En),gt(Ct,.02,1.03,-.02,1.2),hs(Ct,.2,.036,.15,4943487,.02,.238,.02,0,.14),hs(Ct,.18,.032,.13,11030075,.01,.272,.01,0,-.18);const Ln=new rt(new On(.042,.036,.075,10),wn);Ln.position.set(-.18,.79,.13),Nt(Ln,.007),Ct.add(Ln),M.add(Ct)}else{const ht=[[-1.08,-.62,.74],[-1.08,.62,.74],[1.08,-.62,1.14],[1.08,.62,1.14]];for(const[un,Mn,yn]of ht){const xr=new rt(ks(yn,.055,!1),yt);xr.position.set(un,0,Mn),xr.castShadow=!0,Nt(xr,.012),O.push(xr);const ds=new rt(new Je(.072,12,10),K);ds.scale.set(1,1.18,1),ds.position.set(un,yn+.06,Mn),Nt(ds,.009),O.push(ds)}O.push(Gt(2.14,.2,1.24,ie,0,.34,0,.06,.02,.012)),O.push(Gt(2.06,.15,.07,ie,0,.4,-.61,.03,.012,.01));const wt=new rt(sa(1.24,.92,.075,"t2"),Ft);wt.position.set(1.08,.8,0),wt.castShadow=!0,wt.receiveShadow=!0,Nt(wt,.015),O.push(wt);const Z=Gt(.03,.34,.56,ze,1.03,.86,0,.08,.01,.008,!1);O.push(Z);const j=new rt(sa(1.24,.48,.068,"foot"),Ft);j.position.set(-1.08,.54,0),j.castShadow=!0,j.receiveShadow=!0,Nt(j,.014),O.push(j),_t(M,0,0,0,1.36,.86,.54);const G=Gt(2.02,.22,1.14,Y,0,.52,0,.09,.028,.01);G.userData.station="bed",Nn.push(G),M.add(G),q=G;const J=ra(1.56,1.2,.16,.12,.14,2.7),bt=new rt(J,ye);bt.position.set(-.24,.57,0),bt.castShadow=!0,bt.receiveShadow=!0,bt.userData.station="bed",Nn.push(bt),M.add(bt),V.push(bt);const vt=ra(.48,1.22,.1,.12,.12,5.4),Dt=new rt(vt,Pn);Dt.position.set(-.78,.64,0),Dt.castShadow=!0,Dt.receiveShadow=!0,M.add(Dt),V.push(Dt);for(const un of[-.27,.27]){const Mn=new rt(Dd(.46,.22,.52),Y);Mn.position.set(.72,.7,un),Mn.rotation.z=-.11,Mn.rotation.y=un>0?-.06:.06,Mn.castShadow=!0,Nt(Mn,.011),O.push(Mn)}const It=Gt(2.06,.16,.068,ie,0,.36,.62,.025,.012,.011);M.add(It);const Xt=new ne;Xt.position.set(-1.5,0,-.34),_t(Xt,0,0,0,.42,.38,.46);for(const[un,Mn]of[[-.21,-.18],[.21,-.18],[-.21,.18],[.21,.18]]){const yn=new rt(ks(.24,.034,!1),yt);yn.position.set(un,0,Mn),yn.rotation.z=un>0?.04:-.04,Nt(yn,.009),Xt.add(yn)}Xt.add(Gt(.56,.38,.5,ie,0,.41,0,.055,.018,.012)),Xt.add(Gt(.66,.06,.58,Ft,0,.62,0,.07,.018,.012));const we=new rt(cs(.46,.09,.025),ie);we.position.set(0,.21,.23),Nt(we,.008),Xt.add(we),Xt.add(Gt(.44,.16,.035,ze,0,.46,.25,.025,.01,.009,!1));const Me=new rt(new Je(.026,10,8),K);Me.position.set(0,.46,.285),Nt(Me,.007),Xt.add(Me);const Ct=[new dt(.001,0),new dt(.085,.01),new dt(.095,.08),new dt(.065,.16),new dt(.038,.21),new dt(.045,.24)],Qt=new rt(new Ks(Ct,12),pn);Qt.position.set(0,.65,-.04),Nt(Qt,.008),Xt.add(Qt);const se=new rt(new On(.11,.22,.23,14),new Ve({color:16769694}));se.position.set(0,.9,-.04),Nt(se,.009),Xt.add(se),jn(v,3.22,U+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,se),gt(Xt,0,.9,-.04,1.28);const _n=new rt(new On(.042,.034,.072,10),wn);_n.position.set(.17,.68,.14),Nt(_n,.007),Xt.add(_n),hs(Xt,.21,.03,.15,15919316,-.15,.665,.15,0,.18),M.add(Xt);const Ie=new ne;Ie.position.set(2.85,U,-3.86),_t(Ie,0,0,0,.78,.34,.48);for(const[un,Mn]of[[-.5,-.14],[.5,-.14],[-.5,.14],[.5,.14]]){const yn=new rt(new Je(.06,10,8),yt);yn.scale.set(1.1,.85,1.1),yn.position.set(un,.05,Mn),Nt(yn,.009),Ie.add(yn)}Ie.add(Gt(1.2,.88,.42,Ft,0,.54,0,.06,.022,.014)),Ie.add(Gt(1.32,.075,.5,yt,0,1,0,.07,.02,.013));const dn=new rt(cs(1.02,.09,.03),yt);dn.position.set(0,.09,.19),Nt(dn,.009),Ie.add(dn);for(const un of[.27,.51]){Ie.add(Gt(1.02,.18,.038,ze,0,un,.21,.03,.012,.01,!1));for(const Mn of[-.26,.26]){const yn=new rt(new Je(.026,10,8),K);yn.position.set(Mn,un,.245),Nt(yn,.007),Ie.add(yn)}}Ie.add(Gt(1.04,.28,.06,yt,0,.77,.17,.02,.008,0,!1));const En=[10108466,4943487,13079110,6061138,8211554,12085306,4152171,11032642];for(let un=0;un<8;un++){const Mn=.19+un*5%4*.018,yn=un===6?-.22:un===2?.08:(un%3-1)*.03;hs(Ie,.085,Mn,.18,En[un],-.4+un*.112,.65+Mn/2,.13,yn,0)}const Ln=[new dt(.001,0),new dt(.065,.01),new dt(.095,.08),new dt(.072,.16),new dt(.058,.2),new dt(.074,.23)],xn=new rt(new Ks(Ln,12),wn);xn.position.set(.36,1.04,.02),Nt(xn,.008),Ie.add(xn);for(const[un,Mn,yn,xr]of[[.36,1.32,.02,5930568],[.3,1.36,.05,14854214],[.42,1.35,-.02,13193788],[.35,1.4,.04,15918276]]){const ds=new rt(new oi(.068,0),Ut(null,xr,.9,0));ds.position.set(un,Mn,yn),Nt(ds,.007),Ie.add(ds)}const Bn=new rt(new On(.06,.072,.04,10),K);Bn.position.set(-.36,1.06,.04),Nt(Bn,.007),Ie.add(Bn);const rn=new rt(new On(.052,.055,.13,10),new Ve({color:16766850}));rn.position.set(-.36,1.14,.04),Nt(rn,.007),Ie.add(rn);const Zn=new rt(new Ii(.075,.065,10),K);Zn.position.set(-.36,1.24,.04),Nt(Zn,.007),Ie.add(Zn),v.add(Ie);const Hn=new rt(new fn(2.05,1.28),H);Hn.rotation.x=-Math.PI/2,Hn.position.set(4.15,U+.018,-1.65),v.add(Hn);const Qn=Gt(.56,.68,.045,yt,2.85,U+1.66,-4.06,.04,.01,.01,!1);Qn.rotation.z=-.02,v.add(Qn);const $d=ot(.45,.56,.03,Ge,2.85,U+1.66,-4.045,!1,!1,!1);$d.rotation.z=-.02,v.add($d)}for(const ht of O)M.add(ht);v.add(M),q&&pe.registerBedSurface({id:"bed",tier:D,mattressMesh:q,backMeshes:O,frontMeshes:V,headSide:"right"})}function Ld(v,D){const M=new ne;M.position.set(1.35,U,-3.45),_t(M,0,0,0,.82,.48,.46);for(const[Z,j]of[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]]){const G=new rt(ks(.71,.038,!1),yt);G.position.set(Z,0,j),G.rotation.z=Z>0?.04:-.04,G.rotation.x=j>0?-.035:.035,G.castShadow=!0,Nt(G,.01),M.add(G)}M.add(Gt(1.22,.14,.56,D===2?ie:Ft,0,.64,0,.05,.016,.012));const O=new rt(cs(1.06,.11,.028),yt);O.position.set(0,.55,.26),Nt(O,.009),M.add(O),M.add(Gt(.46,.11,.032,D===2?ze:de,0,.64,.285,.02,.008,.008,!1));const V=new rt(new Je(.022,8,6),K);V.position.set(0,.64,.315),Nt(V,.006),M.add(V);const q=Gt(1.4,.075,.72,D===2?Ft:yt,0,.745,0,.075,.02,.013);q.userData.station="radio",De.push(q),M.add(q);const ht=(Z,j,G,J)=>{const bt=new qo({map:i.glowHalo,color:16761962,transparent:!1,opacity:.16,depthWrite:!1,depthTest:!0,blending:Uo}),vt=new eo(bt);return vt.position.set(Z,j,G),vt.scale.set(J,J*.7,1),vt.renderOrder=32,x.push(vt),vt},wt=Z=>{const j=new ne;j.position.set(0,0,Z);const G=new rt(new On(.21,.2,.055,14),Ft);G.position.set(0,.42,0),G.castShadow=!0,Nt(G,.01),j.add(G);for(let J=0;J<3;J++){const bt=J/3*Math.PI*2+.3,vt=new rt(ks(.42,.024,!1),yt);vt.position.set(Math.cos(bt)*.13,0,Math.sin(bt)*.13),vt.rotation.z=-Math.cos(bt)*.12,vt.rotation.x=Math.sin(bt)*.12,Nt(vt,.007),j.add(vt)}return{group:j,seatMesh:G}};if(D===1){const Z=Gt(.44,.26,.25,Mt,-.2,.9,-.06,.05,.018,.011);Z.rotation.y=.06,Z.userData.station="radio",De.push(Z),M.add(Z);const j=new Ve({color:16762472});p.push(j);const G=Gt(.18,.085,.025,j,-.2,.92,.07,.02,.005,.006,!1);G.rotation.y=.06,M.add(G),M.add(ht(-.2,.92,.088,.24));for(const It of[-.33,-.07]){const Xt=new rt(new On(.024,.024,.03,10),K);Xt.rotation.x=Math.PI/2,Xt.position.set(It,.84,.075),Nt(Xt,.006),M.add(Xt)}const J=St(.007,.011,.56,6,st,-.38,1.24,-.1,!1);J.rotation.z=.16,M.add(J),hs(M,.26,.035,.22,15260868,.3,.8,.06,0,.12),hs(M,.22,.03,.18,11031101,.32,.832,.04,0,-.15);const bt=new rt(new On(.042,.036,.078,10),pn);bt.position.set(.52,.82,-.1),Nt(bt,.007),M.add(bt),v.add(M);const vt=wt(.46);vt.group.position.set(1.35,U,-3.45+.46),vt.seatMesh.userData.station="radio",De.push(vt.seatMesh),v.add(vt.group),El.push(vt.group);const Dt=wt(.5);Dt.group.position.set(1.35,U,-3.45+.5),Dt.group.visible=!1,v.add(Dt.group),Tl.push(Dt.group),pe.registerSeatSurface({id:"radio",tier:1,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:[],tableTopMeshes:[M],tableCenter:{x:1.15,z:-3.51},defaultHipOffset:.46,zBias:-.02})}else{const Z=new rt(B0(.54,.38,.26),yt);Z.position.set(-.22,.96,-.08),Z.rotation.y=.05,Z.castShadow=!0,Z.userData.station="radio",De.push(Z),Nt(Z,.012),M.add(Z);const j=new Ve({color:16764011});p.push(j);const G=Gt(.3,.13,.02,Ut(i.knittedThrow,14205851,.95,0),-.22,1.07,.058,.055,.006,.006,!1);G.rotation.y=.05,M.add(G);const J=Gt(.24,.085,.028,j,-.22,.94,.062,.025,.006,.006,!1);J.rotation.y=.05,J.userData.station="radio",De.push(J),M.add(J),M.add(ht(-.22,.94,.082,.28));for(const Xt of[-.36,-.08]){const we=new rt(new On(.028,.028,.032,10),K);we.rotation.x=Math.PI/2,we.position.set(Xt,.87,.07),Nt(we,.006),M.add(we)}const bt=St(.008,.012,.72,6,st,-.44,1.4,-.14,!1);bt.rotation.z=.14,M.add(bt),hs(M,.36,.032,.26,15919058,.3,.8,.06,0,-.08);const vt=new rt(new On(.03,.04,.062,10),K);vt.position.set(.54,.81,-.08),Nt(vt,.007),M.add(vt),v.add(M);const Dt=an(v,1.35,U,-2.89,Math.PI);Dt.seatMesh.userData.station="radio",De.push(Dt.seatMesh),El.push(Dt.group);const It=an(v,1.35,U,-2.85,Math.PI);It.group.visible=!1,Tl.push(It.group),pe.registerSeatSurface({id:"radio",tier:2,seatFacing:"north",seatMesh:It.seatMesh,backMeshes:It.backMeshes,tableTopMeshes:[M],tableCenter:{x:1.13,z:-3.53},defaultHipOffset:.46,zBias:-.02})}}function Pl(v,D,M,O){const V=new ne;V.position.set(D,M,O),V.add(ot(.56,.44,.48,ct,0,.22,0));const q=ot(.42,.34,.4,ft,.46,.17,.18);q.rotation.y=.35,V.add(q);const ht=St(.09,.09,.85,10,Q,-.34,.38,-.12);ht.rotation.z=.28,V.add(ht),v.add(V)}function Id(v,D,M,O,V){const q=new ne;q.position.set(D,0,M),q.add(St(.24,.3,.16,8,kt,0,.08,0)),q.add(ot(.18,2.55,.18,ft,0,1.4,0));const ht=ot(.12,.85,.12,te,.32,.48,0);ht.rotation.z=.68,q.add(ht);const wt=new rt(new Ii(.17,.16,4),ft);wt.position.set(0,2.75,0),q.add(wt),q.add(ot(.76,.055,.055,st,-.38,2.46,0));const Z=new rt(new ri(.22,.022,6,14,Math.PI*.85),st);Z.position.set(-.24,2.24,0),Z.rotation.z=.15,q.add(Z);const j=-.68;q.add(St(.015,.015,.16,6,st,j,2.36,0,!1));const G=new rt(new Ii(.23,.18,4),W);G.position.set(j,2.24,0),q.add(G);const J=St(.16,.12,.32,4,new Ve({color:16765562}),j,2.02,0,!1);J.rotation.y=Math.PI/4,q.add(J);const bt=St(.14,.09,.08,4,st,j,1.84,0,!1);if(bt.rotation.y=Math.PI/4,q.add(bt),O){q.add(ot(.78,.3,.44,gi,-.38,.15,.24));const vt=Ut(null,4943420,.94,0),Dt=Ut(null,13187890,.88,0);for(const[It,Xt]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const we=new rt(new oi(.14,1),vt);we.position.set(It,.34,Xt),q.add(we);const Me=new rt(new oi(.075,0),Dt);Me.position.set(It,.46,Xt),q.add(Me)}}v.add(q),jn(v,D-.68,2.02,M,16757324,O?4.8:2.8,O?10:7,.22,"yard",V,J)}function H0(v,D,M){const O=new ne;O.position.set(D,0,M),_t(O,0,0,0,1.15,1.05,.52);const V=St(.86,.92,.92,14,Se,0,.46,0);V.userData.station="well",Di.push(V),O.add(V),O.add(St(.94,.94,.12,14,kt,0,.95,0)),O.add(St(.72,.72,.06,12,Ut(null,2504770,.35,.05),0,.98,0,!1));for(const j of[-.74,.74])O.add(ot(.12,1.48,.12,ft,j,1.66,0));const q=ot(1.88,.08,.98,L,0,2.52,-.38);q.rotation.x=-.62,O.add(q);const ht=ot(1.88,.08,.98,L,0,2.52,.38);ht.rotation.x=.62,O.add(ht);const wt=St(.06,.06,1.48,10,te,0,1.72,0);wt.rotation.z=Math.PI/2,O.add(wt),O.add(St(.014,.014,.46,6,ct,0,1.46,0,!1));const Z=St(.18,.14,.28,10,te,0,1.18,0);Z.userData.station="well",Di.push(Z),w.push({mesh:Z,baseY:1.18}),O.add(Z),v.add(O)}function G0(v,D,M){const O=new ne;O.position.set(D,0,M),O.add(ot(.62,.46,.52,te,0,.23,0));const V=ot(.5,.38,.46,ct,-.45,.19,.32);V.rotation.y=.38,O.add(V);const q=new rt(new Je(.28,10,8),Ut(null,11046760,.96,0));q.scale.set(.95,1.15,.95),q.position.set(.45,.28,.24),q.castShadow=!0,O.add(q),O.add(St(.14,.16,.52,12,X,.78,.26,-.1)),O.add(St(.09,.12,.14,10,X,.78,.58,-.1)),v.add(O)}{const v=Be.kitchen[0];N(v,"./sprites/props/window-base.webp",-3.55,U+1.48,-4.06,1.18,1.38,0),Fs(v,0),_i(v,0),Al(v,0),Pl(v,-5.25,U,.95)}{const v=Be.kitchen[1];N(v,"./sprites/props/window-base.webp",-3.55,U+1.48,-4.06,1.18,1.38,0),Fs(v,1),_i(v,1),Al(v,1)}{const v=Be.kitchen[2];N(v,"./sprites/props/window-t2.webp",-3.55,U+1.48,-4.06,1.24,1.44,0),Fs(v,2),_i(v,2),Al(v,2),v.add(ot(.05,.05,1.35,st,-6.34,U+1.65,-2.55,!1));for(let M=0;M<3;M++){const O=-2.95+M*.4,V=St(.14-M*.015,.14-M*.015,.03,12,W,-6.3,U+1.38,O,!1);V.rotation.z=Math.PI/2,v.add(V),v.add(ot(.03,.22,.03,st,-6.3,U+1.54,O,!1))}for(const[M,O]of[[-5.75,-4.04],[-5.45,-4.04]]){const V=new rt(new Ii(.09,.34,7),Mt);V.position.set(M,U+1.72,O),v.add(V)}v.add(ot(.24,.05,.95,te,-6.24,U+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((M,O)=>{v.add(St(.045,.048,.13,8,Ut(null,M,.5,.05),-6.24,U+1.24,-2.9+O*.2,!1))}),v.add(ot(.56,.68,.04,Ge,-1.05,U+1.62,-4.06,!0,!1,!1)),v.add(St(.11,.13,.06,12,pn,-1.15,U+.03,-2.75,!1)),v.add(St(.11,.13,.06,12,wn,-.88,U+.03,-2.68,!1)),v.add(ot(.45,.02,.85,ct,-6.05,U+.015,-.8,!1))}on.position.set(.55,U+.48,-.14),on.add(ot(.38,.22,.28,Lt,-.14,.11,0)),on.add(ot(.4,.04,.3,ft,-.14,.23,0));const gr=new ne;gr.position.set(.24,0,.02),gr.rotation.y=-.35,gr.add(ot(.22,.24,.2,Bt,0,.12,0));const Ud=ot(.2,.03,.26,ft,-.07,.27,0);Ud.rotation.z=.58,gr.add(Ud);const Nd=ot(.2,.03,.26,ft,.07,.27,0);Nd.rotation.z=-.58,gr.add(Nd),on.add(gr),on.visible=!1,e.add(on);function V0(v){on.visible=v}Dn.position.set(5.35,U+.895,.8),e.add(Dn);const _r={wood:new ne,electronics:new ne,textile:new ne,items:new ne};for(const v of Object.values(_r))v.visible=!1,Dn.add(v);const Fd=Ut(i.woodFurniture,14728582,.9,0),W0=Ut(null,3107653,.7,.05),Dl=Ut(null,13073221,.5,.35),kd=Ut(null,9321266,.98,0),X0=Ut(null,14206880,.98,0),q0=Ut(null,15853256,.9,0),Y0=Ut(null,8014376,.9,0),Z0=Ut(null,9276036,.95,0),$0=new Ve({color:16762990}),K0=new Ve({color:16751164});{const v=_r.wood;v.add(ot(.34,.035,.9,Fd,-.22,.018,-.05)),v.add(ot(.3,.035,.82,ct,-.2,.053,-.02)),v.add(ot(.26,.035,.7,Fd,-.18,.088,0));const D=St(.016,.018,.34,6,te,.2,.02,.42,!1);D.rotation.x=Math.PI/2,v.add(D),v.add(ot(.06,.05,.16,st,.2,.025,.6,!1)),v.add(ot(.1,.018,.5,X,.22,.012,-.42,!1)),v.add(ot(.09,.04,.13,ft,.22,.022,-.7,!1))}{const v=_r.electronics;v.add(ot(.42,.02,.34,W0,-.12,.01,.02));for(const[V,q]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])v.add(ot(.05,.035,.04,st,V,.035,q,!1));v.add(St(.035,.035,.06,10,Dl,-.02,.04,.12,!1)),v.add(ot(.2,.12,.16,te,.26,.06,-.36)),v.add(St(.045,.045,.02,12,K,.26,.125,-.36,!1));const D=new rt(new ri(.06,.018,6,14),Dl);D.rotation.x=Math.PI/2,D.position.set(.24,.02,.3),v.add(D);const M=St(.018,.022,.3,8,X,.2,.025,.02,!1);M.rotation.x=Math.PI/2,M.rotation.z=.5,v.add(M);const O=St(.006,.012,.08,6,K0,.1,.025,-.12,!1);O.rotation.x=Math.PI/2,O.rotation.z=.5,v.add(O);for(const[V,q,ht]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const wt=St(.008,.008,.22,5,Ut(null,ht,.8,0),V,.012,q,!1);wt.rotation.x=Math.PI/2,wt.rotation.z=V*3,v.add(wt)}}{const v=_r.textile;v.add(ot(.46,.04,.4,kd,-.14,.02,-.02)),v.add(ot(.42,.035,.36,kd,-.13,.057,-.01)),v.add(ot(.36,.03,.3,X0,-.12,.09,0)),v.add(St(.05,.05,.12,12,q0,.24,.06,.32,!1)),v.add(St(.065,.065,.012,12,te,.24,.006,.32,!1)),v.add(St(.065,.065,.012,12,te,.24,.12,.32,!1)),v.add(St(.045,.045,.1,12,Dl,.26,.05,-.36,!1));const D=ot(.025,.008,.22,X,.2,.008,-.02,!1);D.rotation.y=.25,v.add(D);const M=ot(.025,.008,.22,X,.24,.008,-.02,!1);M.rotation.y=-.25,v.add(M)}{const v=_r.items;v.add(St(.085,.1,.03,10,K,-.12,.015,0,!1)),v.add(St(.07,.07,.16,10,$0,-.12,.11,0,!1)),v.add(St(.05,.09,.05,10,K,-.12,.215,0,!1));const D=new rt(new ri(.06,.008,5,12,Math.PI),K);D.position.set(-.12,.24,0),v.add(D);for(const[O,V]of[[.36,.2],[.46,-.35]]){const q=ot(.5,.012,.06,Y0,.12,.008,O,!1);q.rotation.y=V,v.add(q)}v.add(ot(.12,.035,.3,Z0,.22,.018,-.34,!1));const M=ot(.035,.01,.26,X,.22,.04,-.36,!1);M.rotation.y=.15,v.add(M),v.add(ot(.03,.025,.1,ft,.25,.04,-.2,!1))}const Os=new ne;Os.visible=!1,e.add(Os);const J0=Ut(i.woodFurniture,15123594,.92,0);Ut(null,14135930,.96,0);function vr(v,D,M,O,V=1){const q=new rt(new ri(.038*V,.011*V,5,8,Math.PI*1.45),J0);q.rotation.x=Math.PI/2,q.rotation.z=O,q.position.set(v,D,M),Os.add(q)}vr(4.98,U+.905,1.55,.5,1.05),vr(5.08,U+.905,1.42,1.7,.85),vr(4.9,U+.905,1.68,2.4,.75),vr(4.42,U+.028,1.22,.3,1.1),vr(4.28,U+.028,.98,1.4,.9),vr(4.52,U+.028,1.42,2.2,.8);const Ll=new rt(new pl(.16,12),new Ve({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Ll.rotation.x=-Math.PI/2,Ll.position.set(4.4,U+.022,1.18),Os.add(Ll);const Il=new rt(new pl(.11,12),new Ve({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Il.rotation.x=-Math.PI/2,Il.position.set(5,U+.898,1.52),Os.add(Il);let Od=!1,zd=!1;function j0(v){Od=v,v?(zd=!0,Os.visible=!0):zd&&(Os.visible=!0)}function Q0(v,D){for(const[M,O]of Object.entries(_r))O.visible=D&&M===v}const Li=new Map,zs=new k,oa=new ee;Li.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const v of Rd)v.visible=!0},update(){}});let Ul=!1;const po=[];function Nl(){for(const v of po){const D=Li.get(v.seatId),M=!!(D!=null&&D.state)&&D.state.occupant===v.occupant;v.sprite.group.visible=M&&!Ul}}function tp(v){Ul!==v&&(Ul=v,Nl())}function ep(){const v={};for(const D of po){const M=Li.get(D.seatId);M!=null&&M.state&&M.state.occupant===D.occupant&&(D.sprite.group.getWorldPosition(zs),v[D.occupant]={x:zs.x,z:zs.z})}return v}function aa(v,D,M,O=0,V=!1){const q=new ne;q.visible=!1,e.add(q);const ht=V?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",wt=V?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",Z=new Yr(t,{eat:{url:ht,frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);Z.group.visible=!1,q.add(Z.group);const j=new Yr(t,{eat:{url:wt,frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);j.group.visible=!1,q.add(j.group),po.push({seatId:v,occupant:"player",sprite:Z}),po.push({seatId:v,occupant:"erik",sprite:j});const G=J=>{const bt=pe.getSeat(v);if(bt){if(!J){fi(bt,Z,!1),fi(bt,j,!1);return}if(V){J.occupant==="player"?(fi(bt,j,!1),fi(bt,Z,!0,{hipOffset:.46,extraZ:-.02})):(fi(bt,Z,!1),fi(bt,j,!0,{hipOffset:.62,extraZ:-.02}));return}J.occupant==="player"?(fi(bt,j,!1),fi(bt,Z,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(fi(bt,Z,!1),fi(bt,j,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Li.set(v,{id:v,state:null,apply(J){const bt=ia>=O,vt=bt&&J!==null;for(const Dt of D)Dt.visible=bt&&!vt;for(const Dt of M)Dt.visible=vt;if(q.visible=vt,!vt||!J){Z.group.visible=!1,j.group.visible=!1,G(null);return}J.occupant==="player"?(Z.group.visible=!0,j.group.visible=!1,Z.setAnim("eat")):(Z.group.visible=!1,j.group.visible=!0,j.setAnim("eat")),G(J),Nl()},update(J,bt,vt){if(!this.state||ia<O)return;const Dt=this.state.occupant==="player"?Z:j;Dt.group.getWorldPosition(zs);const It=vt(zs,oa);Dt.setLighting(oa,It,J),Dt.update(J,bt)}})}aa("table_seat_left",_d,vd,0,!1),aa("table_seat_right",xd,Md,0,!1),aa("table_seat_front_left",yd,Sd,1,!0),aa("table_seat_front_right",bd,wd,2,!0);{const v=new ne;v.visible=!1,e.add(v);const D=new Yr(t,{radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4}},"radio",1.88,i.contactShadow,.54);D.group.visible=!1,v.add(D.group),po.push({seatId:"radio",occupant:"player",sprite:D});const M=O=>{const V=pe.getSeat("radio");if(V){if(!O){fi(V,D,!1);return}fi(V,D,!0,{hipOffset:.46,extraZ:-.02})}};Li.set("radio",{id:"radio",state:null,apply(O){const V=O!==null;for(const q of El)q.visible=!V;for(const q of Tl)q.visible=V;if(v.visible=V,!V||!O){D.group.visible=!1,M(null);return}D.group.visible=!0,D.setAnim("radio"),M(O),Nl()},update(O,V,q){if(!this.state)return;D.group.getWorldPosition(zs);const ht=q(zs,oa);D.setLighting(oa,ht,O),D.update(O,V)}})}function np(v){ia=Math.max(0,Math.min(2,Math.round(v)));for(const D of["table_seat_front_left","table_seat_front_right"]){const M=Li.get(D);M&&M.apply(M.state)}}function ip(){return ia}function sp(v,D){return v===D?!0:!v||!D?!1:v.occupant===D.occupant&&(v.variant??"")===(D.variant??"")}function rp(v,D){const M=v==="table_seat"?"table_seat_left":v,O=Li.get(M);O&&(sp(O.state,D)||(O.state=D?{occupant:D.occupant,variant:D.variant}:null,O.apply(O.state)))}function op(){const v={};for(const[D,M]of Li.entries())v[D]=M.state?{occupant:M.state.occupant,variant:M.state.variant}:null;return v}function ap(v,D,M){for(const O of Li.values())O.state&&O.update(v,D,M)}{const v=Be.workshop[0];Cl(v,0),Pl(v,.65,U,1.1)}{const v=Be.workshop[1];Cl(v,1),Pd(v,1)}{const v=Be.workshop[2];Cl(v,2),Pd(v,2)}{const v=Be.bedroom[0];N(v,"./sprites/props/window-base.webp",1.3,U+1.48,-4.06,1.16,1.36,0),N(v,"./sprites/props/window-base.webp",4.6,U+1.48,-4.06,1.16,1.36,0),N(v,"./sprites/props/window-base.webp",6.36,U+1.38,-2.3,1.08,1.28,-Math.PI/2),Rl(v,0),Pl(v,.75,U,-3.3)}{const v=Be.bedroom[1];N(v,"./sprites/props/window-base.webp",1.3,U+1.48,-4.06,1.16,1.36,0),N(v,"./sprites/props/window-base.webp",4.6,U+1.48,-4.06,1.16,1.36,0),N(v,"./sprites/props/window-base.webp",6.36,U+1.38,-2.3,1.08,1.28,-Math.PI/2),Rl(v,1),Ld(v,1);const D=new rt(new fn(1.38,.86),Wt);D.rotation.x=-Math.PI/2,D.rotation.z=.04,D.position.set(2.65,U+.017,-2.28),D.receiveShadow=!0,v.add(D);for(const[j,G]of[[3.14,.28],[3.34,.14]]){const J=new rt(new Je(.075,10,8),pn);J.scale.set(1.5,.45,.82),J.position.set(j,U+.036,-2),J.rotation.y=G,J.castShadow=!0,Nt(J,.007),v.add(J)}const M=new ne;M.position.set(2.95,U+1.4,-4),M.add(Gt(.96,.055,.22,Ft,0,0,0,.03,.012,.01));for(const j of[-.34,.34]){const G=new rt(cs(.12,.16,.14),yt);G.rotation.y=Math.PI/2,G.position.set(j,-.1,-.02),Nt(G,.008),M.add(G)}const O=[10108466,4943487,13079110,6061138,8737643];for(let j=0;j<5;j++){const G=.2+j%3*.025,J=j===4?-.24:j===0?.06:0;hs(M,.058,G,.15,O[j],-.32+j*.072,.028+G/2,0,J,0)}const V=new rt(new On(.042,.046,.11,10),Ns);V.position.set(.16,.082,0),Nt(V,.006),M.add(V);const q=new rt(new oi(.055,0),Ut(null,14195778,.9,0));q.position.set(.16,.17,0),Nt(q,.006),M.add(q);const ht=new rt(new On(.032,.036,.11,10),Zt);ht.position.set(.32,.082,.02),Nt(ht,.006),M.add(ht),v.add(M);const wt=Gt(.4,.34,.038,yt,2.95,U+1.88,-4.07,.03,.01,.009,!1);wt.rotation.z=.035,v.add(wt);const Z=ot(.31,.25,.032,Ge,2.95,U+1.88,-4.056,!1,!1,!1);Z.rotation.z=.035,v.add(Z)}{const v=Be.bedroom[2];N(v,"./sprites/props/window-t2.webp",1.3,U+1.48,-4.06,1.22,1.42,0),N(v,"./sprites/props/window-t2.webp",4.6,U+1.48,-4.06,1.22,1.42,0),N(v,"./sprites/props/window-t2.webp",6.36,U+1.38,-2.3,1.12,1.32,-Math.PI/2),Rl(v,2),Ld(v,2)}{const v=Be.yard[1];Id(v,1.15,5.2,!1,1),v.add(ot(1.5,.08,.42,te,.5,.44,2.72)),v.add(ot(.12,.44,.36,ft,-.1,.22,2.72)),v.add(ot(.12,.44,.36,ft,1.1,.22,2.72));const D=ot(1.5,.85,.95,kt,-9.8,.425,-2);D.userData.station="utekok",Fn.push(D),v.add(D),v.add(St(.11,.12,1.5,10,st,-10.1,1.55,-2.2)),v.add(ot(1.6,1.25,1.4,zt,9.6,.625,-1.8));const M=new rt(new Ii(1.42,.78,4),L);M.rotation.y=Math.PI/4,M.position.set(9.6,1.62,-1.8),M.castShadow=!0,v.add(M),Re(v,8.2,-.4,0,!1,.92),Re(v,9.3,.1,1,!0,.88),Re(v,10.2,-.6,2,!1,.86),v.add(ot(2.1,.35,1.05,ft,8.8,.175,4.4)),v.add(ot(1.9,.37,.88,Ut(null,4930348,.96,0),8.8,.18,4.4,!1))}{const v=Be.yard[2];Id(v,1.15,5.2,!0,2),H0(v,-9.4,4.6),G0(v,-3.4,5.3),v.add(ot(1.6,.08,.45,te,.5,.46,2.75)),v.add(ot(1.6,.42,.08,te,.5,.72,2.55)),v.add(ot(.12,.46,.38,ft,-.15,.23,2.75)),v.add(ot(.12,.46,.38,ft,1.15,.23,2.75));const D=ot(2.1,.95,1.35,Se,-9.8,.475,-2);D.userData.station="utekok",Fn.push(D),v.add(D),xt(v,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),xt(v,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),gt(v,-9.8,.55,-1.25,1.3);const M=ot(.45,.25,.05,new Ve({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);v.add(M),jn(v,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,M),v.add(St(.24,.2,.3,12,W,-9.3,1.1,-2));for(const[Z,j]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])v.add(ot(.14,2.35,.14,ft,Z,1.175,j));const O=ot(3,.16,2.8,L,-9.75,2.4,-2);O.rotation.z=.06,v.add(O),v.add(St(.13,.14,1.2,10,st,-10.1,2.95,-2.2)),v.add(ot(2,1.6,1.5,ft,-9,.8,-5)),v.add(ot(2.3,.15,1.8,L,-9,1.68,-5)),v.add(ot(2.2,1.45,1.75,zt,9.6,.725,-2));const V=new rt(new Ii(1.9,.92,4),L);V.rotation.y=Math.PI/4,V.position.set(9.6,1.9,-2),V.castShadow=!0,v.add(V);const q=ot(.45,.08,.9,te,9.6,.25,-.82);q.rotation.x=.45,v.add(q),Re(v,7.8,-.5,0,!1,.96),Re(v,9.1,.2,1,!0,.9),Re(v,10.6,.5,2,!1,.92),Re(v,8.7,.95,3,!0,.86);for(const[Z,j]of[[8.8,3.6],[9.4,5.4]]){v.add(ot(2.3,.4,1.15,ft,Z,.2,j)),v.add(ot(2.1,.42,.98,Ut(null,4930348,.96,0),Z,.21,j,!1));for(let G=-1;G<=1;G++){const J=new rt(new oi(.24,0),Ut(null,6061128,.92,0));J.position.set(Z+G*.65,.52,j),J.scale.set(1.1,.78,1),v.add(J)}}for(const Z of[7.8,9.8])v.add(ot(.08,1.4,.08,te,Z,.7,2.95));v.add(ot(2.1,.06,.06,te,8.8,1.32,2.95)),v.add(St(.14,.16,.34,12,X,7.2,.17,4.1));const ht=St(.02,.035,.32,8,X,7.42,.25,4.1,!1);ht.rotation.z=-.8,v.add(ht);for(const[Z,j,G]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])v.add(St(G,G*1.05,.05,9,Se,Z,.025,j,!1));const wt=[15123277,13193796,15262416,9282768];for(const[Z,j,G]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const J=new rt(new oi(.15,0),Mt);J.position.set(Z,.08,j),J.scale.set(1.2,.65,1.2),v.add(J);const bt=new rt(new oi(.06,0),Ut(null,wt[G],.9,0));bt.position.set(Z,.17,j),v.add(bt)}for(let Z=0;Z<3;Z++)for(let j=0;j<5;j++){const G=St(.055,.058,.48,8,o,-5.8+j*.13,.12+Z*.11,2.55);G.rotation.x=Math.PI/2,v.add(G)}}const mo=new ne;mo.visible=!1,e.add(mo);const go=new ne;go.position.set(-7.5,.08,6);const la=new Js;la.moveTo(0,0);const lp=8.4,Bd=.38;la.absarc(0,0,lp,-Bd,Bd,!1),la.lineTo(0,0);const Fl=new ed(la,18);Fl.rotateX(-Math.PI/2);const cp=new rt(Fl,new Ve({color:15100482,transparent:!0,opacity:.24,side:Xn,depthWrite:!1}));go.add(cp);const hp=new cg(new s0(Fl),new Jh({color:16027752,transparent:!0,opacity:.75}));go.add(hp),mo.add(go);const dp=new Ve({color:6731992,transparent:!0,opacity:.55,side:Xn,depthWrite:!1});for(const[v,D]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const M=new rt(new ta(.45,.62,18),dp);M.rotation.x=-Math.PI/2,M.position.set(v,.09,D),mo.add(M)}let Hd=!1;function Gd(){if(!Hd)return;for(const M of Zd){const O=pe.getSeat(M.id);if(O){M.standPos.x=O.standPos.x,M.standPos.z=M.id==="radio"?Math.max(O.standPos.z,-2.06):O.standPos.z,M.faceTarget.x=O.faceTarget.x,M.faceTarget.z=O.faceTarget.z;continue}const V=pe.getWorktop(M.id);V&&(M.standPos.x=V.standPos.x,M.standPos.z=V.standPos.z,M.faceTarget.x=V.faceTarget.x,M.faceTarget.z=V.faceTarget.z)}const v=pe.getWorktop("workbench");v&&Dn.position.set(v.worktopCenter.x,v.worktopY+.005,v.worktopCenter.z);const D=pe.getWorktop("hall_storage");D&&on.position.set(D.worktopCenter.x,D.worktopY,D.worktopCenter.z);for(const M of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right","radio"]){const O=Li.get(M);O!=null&&O.state&&O.apply(O.state)}}function _o(v,D){Be[v].forEach((M,O)=>{M.visible=O===D}),v==="kitchen"?(zn.map=D===0?y:D===1?E:z,zn.needsUpdate=!0,os.map=D===0?F:P,os.needsUpdate=!0,pe.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],D)):v==="bedroom"?(ni.map=D===0?y:D===1?i.bedroomWallT1:et,ni.needsUpdate=!0,ur.map=D===0?F:P,ur.needsUpdate=!0,pe.setActiveTierForIds(["bed","radio"],D)):v==="workshop"&&(Pi.map=D===0?y:D===1?i.workshopWallT1:tt,Pi.needsUpdate=!0,di.map=D===0?y:D===1?i.hallWallT1:ut,di.needsUpdate=!0,as.map=D===0?F:P,as.needsUpdate=!0,pe.setActiveTierForIds(["workbench","hall_storage"],D)),Gd()}_o("kitchen",0),_o("workshop",0),_o("bedroom",0),_o("yard",0);function up(v){at.map=v?i.winterTerrain:i.summerTerrain,at.needsUpdate=!0,b.map=v?i.snowFoliage:i.birchFoliage,b.needsUpdate=!0,S.map=v?i.snowSpruce:i.spruceFoliage,S.needsUpdate=!0,L.map=v?i.snowRoof:i.roofShingle,L.needsUpdate=!0,mr.color.setHex(v?14279656:7307854),pr.map=v?na:fr,pr.needsUpdate=!0}const ca=38,ha=new Float32Array(ca*3),Vd=new Float32Array(ca);for(let v=0;v<ca;v++)ha[v*3]=(Math.random()-.5)*11.5,ha[v*3+1]=U+.5+Math.random()*1.9,ha[v*3+2]=-3.6+Math.random()*5.2,Vd[v]=Math.random()*Math.PI*2;const kl=new gn;kl.setAttribute("position",new ei(ha,3));const Wd=new fl({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),fp=new Ah(kl,Wd);e.add(fp);const da=18,ua=new Float32Array(da*3),Gi=new Float32Array(da*3);for(let v=0;v<da;v++)Gi[v*3]=(Math.random()-.5)*18,Gi[v*3+1]=.5+Math.random()*1.8,Gi[v*3+2]=3+Math.random()*5.5,ua[v*3]=Gi[v*3],ua[v*3+1]=Gi[v*3+1],ua[v*3+2]=Gi[v*3+2];const Ol=new gn;Ol.setAttribute("position",new ei(ua,3));const Xd=new fl({color:16770168,size:.16,transparent:!0,opacity:0,blending:Uo,depthWrite:!1}),pp=new Ah(Ol,Xd);e.add(pp);const qd=new ee,mp=new ee(13124630),gp=new ee(16743726),_p=new ee(15232040),vp=new ee(16753738),xp=new ee(15119450),Mp=new ee(16773286);sn.position.set(Hi,U+.76,ln),sn.visible=!1;const Yd=Ut(null,13136942,.75,0),yp=Ut(null,15918799,.72,.05),zl=new rt(new Je(.145,12,10),pn);zl.scale.set(1,.72,1),zl.position.set(.08,.09,-.06),sn.add(zl),sn.add(St(.11,.11,.03,12,Yd,.08,.16,-.06,!1));for(const[v,D]of[[-.42,.02],[.42,.06]]){sn.add(St(.115,.072,.08,12,yp,v,.042,D)),sn.add(St(.095,.095,.018,12,Yd,v,.076,D,!1));const M=ot(.16,.016,.026,te,v+.08,.09,D+.05,!1);M.rotation.y=.45,M.rotation.z=.18,sn.add(M)}xt(sn,-.42,.14,.02,3,.055,.62,!1,"served-meal"),xt(sn,.08,.22,-.06,3,.062,.72,!1,"served-meal"),xt(sn,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(sn);function Sp(v){sn.visible=v}function bp(v){g=v}function wp(v){T=v,pr.color.setRGB(1-v*.65,1-v*.62,1-v*.45),qd.setRGB(1-v*.55,.98-v*.48,.95-v*.3);for(const D of r)D.mesh.material.color.copy(qd);Wd.opacity=(1-v)*.52,Xd.opacity=v*.85;for(const D of C)D.material.opacity=v*.55}function Ep(v,D){for(const G of r)G.mesh.quaternion.copy(D.quaternion),G.mesh.position.y=G.baseY+Math.max(0,Math.sin(v*4.2+G.phase))*.04;for(const G of a)G.group.rotation.z=Math.sin(v*.9+G.phase)*.018,G.group.rotation.x=Math.cos(v*.7+G.phase)*.012;for(const G of l)G.group.rotation.z=Math.sin(v*1.3+G.phase)*.035;for(const G of s){if(G.zone!=="workshop"||!G.glowMesh)continue;const J=G.glowMesh.material;G.glowMesh.userData.baseGlow||(G.glowMesh.userData.baseGlow=J.color.clone(),G.glowMesh.userData.baseScale=G.glowMesh.scale.x);const bt=G.glowMesh.userData.baseGlow,vt=G.glowMesh.userData.baseScale;if(Od){const Dt=.5+.5*Math.sin(v*3.4);J.color.copy(bt).lerp(new ee(1,.92,.62),.18+Dt*.28),G.glowMesh.scale.setScalar(vt*(1+Dt*.08))}else J.color.copy(bt),G.glowMesh.scale.setScalar(vt)}const M=g.has("stove"),O=g.has("utekok"),V=g.has("radio"),q=g.has("well");m+=((M?1:0)-m)*.08,A+=((O?1:0)-A)*.08;const ht=.5+.5*Math.sin(v*4.2);h&&h.color.copy(mp).lerp(gp,Math.min(1,m*.82+ht*.18)),d&&d.color.copy(_p).lerp(vp,Math.min(1,m*.72+ht*.2));const wt=g.has("counter");for(const G of f)G.mesh.visible=!wt,G.mesh.position.y=G.baseY,G.mesh.rotation.z=0;for(const G of u)G.mesh.position.y=G.baseY+(m>.05?Math.abs(Math.sin(v*14))*.016*m:0);const Z=V?.45+.55*(.5+.5*Math.sin(v*6.5)):.15;for(const G of p)G.color.copy(xp).lerp(Mp,Z);const j=V?.16+.1*(.5+.5*Math.sin(v*7.2)):.06;for(const G of x)G.material.opacity=j;for(const G of w){const J=G.baseY+(q?Math.sin(v*3.8)*.16:0);G.mesh.position.y+=(J-G.mesh.position.y)*.12}for(const G of c){const J=G.tag==="base-stove"||G.tag==="t1-stove"||G.tag==="t2-stove"||G.tag==="stove-pot"?m:G.tag==="utekok"?A:0,bt=G.tag==="served-meal"?.22:0,vt=(v*(G.speed+J*.1)+G.phase)%1;G.mesh.position.set(G.baseX+Math.sin(vt*Math.PI*2+G.phase*6)*.14*vt,G.baseY+vt*G.maxRise*(1+J*.25),G.baseZ+Math.cos(vt*Math.PI*2+G.phase*5)*.08*vt);const Dt=(.65+vt*1.35)*(1+J*.28);G.mesh.scale.setScalar(Dt),G.mesh.material.opacity=Math.sin(vt*Math.PI)*(G.baseOpacity+J*.18+bt)}if(T<.95){const G=kl.attributes.position;for(let J=0;J<ca;J++)G.setY(J,U+.55+(Vd[J]+v*.08)%1.8);G.needsUpdate=!0}if(T>.05){const G=Ol.attributes.position;for(let J=0;J<da;J++)G.setXYZ(J,Gi[J*3]+Math.sin(v*.8+J*1.7)*.55,Gi[J*3+1]+Math.sin(v*1.5+J*2.3)*.28,Gi[J*3+2]+Math.cos(v*.7+J*1.3)*.45);G.needsUpdate=!0}}const Zd=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:Pe,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:v=>v===0?"Cooking over the low stove embers":v===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Ke,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:Hi,z:ln-.98},faceTarget:{x:Hi,z:ln},iconPos:{x:Hi,y:2.15,z:ln},hitMeshes:le,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:ln},faceTarget:{x:Hi,z:ln},iconPos:{x:-4.12,y:2.35,z:ln},hitMeshes:Ed,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:ln},faceTarget:{x:Hi,z:ln},iconPos:{x:-2.58,y:2.35,z:ln},hitMeshes:Td,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:ln+1.18},faceTarget:{x:Hi,z:ln},iconPos:{x:-3.72,y:2.35,z:ln+.84},hitMeshes:Ad,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:ln+1.18},faceTarget:{x:Hi,z:ln},iconPos:{x:-2.98,y:2.35,z:ln+.84},hitMeshes:Cd,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:vn,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Kortvågsradio",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Ingen radio ännu — uppgradera Sovrum till T1",verb:"radio",icon:"radio",standPos:{x:1.35,z:-2.06},faceTarget:{x:1.14,z:-3.52},iconPos:{x:1.18,y:2.42,z:-3.45},hitMeshes:De,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Nn,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:Di,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:Fn,occupantId:null}];Hd=!0,Gd();const Tp={kitchen:new k(-3.5,1,-1),workshop:new k(4.5,1,.8),bedroom:new k(3.2,1,-2.5),yard:new k(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Zd,warmLights:s,tacticalGroup:mo,sightConePivot:go,setZoneTier:_o,setSnow:up,setNight:wp,setActiveStations:bp,setMealServed:Sp,setCraftedChairs:np,getCraftedChairs:ip,setCraftStored:V0,setCraftCategoryProps:Q0,setWorkbenchCrafting:j0,setStationOccupied:rp,setSeatedBodiesHidden:tp,getSeatedPositions:ep,getStationStates:op,updateStationStates:ap,updateProps:Ep,getSeatSurface:v=>pe.getSeat(v),getWorktopSurface:v=>pe.getWorktop(v),getBedSurface:(v="bed")=>pe.getBed(v),applyBedRest:(v,D,M="bed")=>{const O=pe.getBed(M);return!O||!v.setSeatSandwichMode?!1:(Zx(O,v,D),!0)},getSurfacesSummary:()=>pe.getDebugSummary(),zoneCenters:Tp}}const w0=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function Wn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const Gr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},Jx=["wood","electronics","textile","items"];function E0(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Ka(i,t,e){var h;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",a=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((h=s==null?void 0:s.animOverrides)!=null&&h[n])){const d=s.animOverrides[n];if(t.has(d))return d}if(n!==void 0){const d=`${r}_${a}_${i}_t${n}`;if(t.has(d))return d}const l=`${a}_${i}`;if(t.has(l))return l;const c=e==null?void 0:e.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${r}_${a}_craft_${c}_t${n}`;if(t.has(f))return f}const d=`${a}_craft_${c}`;if(t.has(d))return d;const u=`craft_${c}`;if(t.has(u))return u}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function uf(i){return i.faceTarget.x<i.standPos.x-.05}function jx(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Ss(t);return s.colorSpace=Qe,s.needsUpdate=!0,s}class Qx{constructor(){re(this,"fxGroup",new ne);re(this,"anchors",new Map);re(this,"iconSprites",new Map);re(this,"iconTextures",new Map);re(this,"particles",[]);re(this,"radioRings",[]);re(this,"sawdustGeo",new dr(.055,.025,.035));re(this,"dropletGeo",new Je(.042,6,5));re(this,"ringGeo",new ta(.1,.145,22));re(this,"radioNoteTex",null);re(this,"radioNoteFlip",0);re(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});re(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=e.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),e.fillStyle=n,e.beginPath(),e.arc(48,48,44,0,Math.PI*2),e.fill(),e.strokeStyle="#5c3c22",e.lineWidth=4.5,e.lineCap="round",e.fillStyle="#fff5cc";for(const r of[16,25])e.beginPath(),e.arc(54,42,r,-Math.PI*.42,Math.PI*.08),e.stroke();e.beginPath(),e.moveTo(42,62),e.lineTo(42,28),e.lineTo(58,24),e.stroke(),e.beginPath(),e.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),e.fill(),e.stroke();const s=new Ss(t);return s.colorSpace=Qe,this.radioNoteTex=s,s}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=jx(t.icon),this.iconTextures.set(t.icon,e));const n=new qo({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new eo(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const a=this.anchors.get(r);a&&(e[a.zone]<a.minTier||a.occupantId&&a.occupantId!==t||s.push(a))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const c of this.anchors.values()){const h=this.iconSprites.get(c.id);if(!h)continue;const d=c.occupantId!==null&&n[c.zone]>=c.minTier,u=h.material,f=d?.94:0;u.opacity+=(f-u.opacity)*Math.min(1,t*7),h.visible=u.opacity>.02,h.visible&&(h.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let h=0;h<2;h++){const d=new Ve({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),u=new rt(this.sawdustGeo,d);u.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new k((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const h=r.occupantId==="erik"?"wood":this.craftCategory,d={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new Ve({color:d[h][c%2],transparent:!0,opacity:.92}),f=new rt(h==="electronics"?this.dropletGeo:this.sawdustGeo,u);h==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:h==="electronics"?new k((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new k((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:h==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Ve({color:16766586,transparent:!0,opacity:.88,side:Xn,depthWrite:!1,depthTest:!1}),h=new rt(this.ringGeo,c);if(h.position.set(a.faceTarget.x-.14,1.66,a.faceTarget.z+.08),h.rotation.x=-.35,h.renderOrder=45,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new k(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const d=new qo({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),u=new eo(d),f=(this.radioNoteFlip%4===1?1:-1)*.11;u.position.set(a.faceTarget.x-.14+f*.5,1.72,a.faceTarget.z+.1),u.scale.set(.32,.32,1),u.renderOrder=46,this.fxGroup.add(u),this.particles.push({mesh:u,vel:new k(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const h=new Ve({color:10147051,transparent:!0,opacity:.88}),d=new rt(this.dropletGeo,h);d.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new k((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const h=this.particles[c];if(h.age+=t,h.age>=h.maxAge){this.fxGroup.remove(h.mesh),h.mesh.material.dispose(),this.particles.splice(c,1);continue}const d=h.age/h.maxAge;if(h.mesh.position.addScaledVector(h.vel,t),h.kind==="sawdust"||h.kind==="droplet"||h.kind==="chop")h.vel.y-=3.6*t;else if(h.kind==="ring")h.mesh.scale.setScalar(.55+d*1.45);else if(h.kind==="note"){const u=.28+Math.sin(d*Math.PI)*.14;h.mesh.scale.set(u,u,1)}h.mesh.material.opacity=Math.max(0,(1-d)*.92)}}}const tM={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},zr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Do={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},bc=-2.15,eM=-2.55,nM=-2.55,iM={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},sM=-1.8,rM={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},oM=-5.04,T0={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},aM=-2.1;function lM(i){return i.x>-.5&&i.x<=6.65&&Oi(i,T0)?{x:i.x,z:aM}:i}function cM(i,t=!1){let{x:e,z:n}=i;return Oi({x:e,z:n},Do)?n=bc:!t&&e>=Do.minX&&e<=Do.maxX&&n>=Do.minZ&&n<eM&&(n=nM),Oi({x:e,z:n},iM)&&(e=sM,n=Math.max(n,bc)),Oi({x:e,z:n},rM)&&(e=oM,n=Math.max(n,bc)),{x:e,z:n}}const A0=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],yi={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},hM={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},dM=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function Oi(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function ff(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Nh(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(Oi({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function ea(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function pf(i){for(const t of A0)if(Oi(i,t.rect))return t.name;return Oi(i,Do)?"kitchen-back-furniture":i.x>-.5&&i.x<=6.65&&Oi(i,T0)?"bedroom-back-furniture":null}function gl(i,t=!1){let e=i.x,n=i.z;for(const s of A0){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const a=Math.abs(e-r.minX),l=Math.abs(r.maxX-e),c=Math.abs(n-r.minZ),h=Math.abs(r.maxZ-n),d=Math.min(a,l,c,h);d===h?n=r.maxZ+.04:d===c?n=r.minZ-.04:d===a?e=r.minX-.04:e=r.maxX+.04}}return lM(cM({x:e,z:n},t))}function mf(i,t=!1){const e=ea(i);if(e!=="yard"){let s=ff(i,tM[e]);if(e==="workshop"&&Oi(s,zr)){const r=Math.abs(zr.maxX-s.x);Math.abs(zr.maxZ-s.z)<=r?s.z=zr.maxZ+.06:s.x=zr.maxX+.06}return s=gl(s,t),{point:s,region:e}}const n=ff(i,hM);if(Oi(n,yi)){const s=Math.abs(n.x-yi.minX),r=Math.abs(yi.maxX-n.x),a=Math.abs(n.z-yi.minZ),l=Math.abs(yi.maxZ-n.z),c=Math.min(s,r,a,l);c===s?n.x=yi.minX-.1:c===r?n.x=yi.maxX+.1:c===a?n.z=yi.minZ-.1:n.z=yi.maxZ+.1}return{point:n,region:"yard"}}function uM(i,t){if(!Nh(i,t,yi))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),a=new Array(s).fill(-1),l=new Array(s).fill(!1);r[0]=0;for(let d=0;d<s;d++){let u=-1;for(let f=0;f<s;f++)!l[f]&&(u===-1||r[f]<r[u])&&(u=f);if(u===-1||r[u]===1/0)break;l[u]=!0;for(let f=0;f<s;f++){if(l[f]||u===f||Nh(n[u],n[f],yi))continue;const p=Math.hypot(n[u].x-n[f].x,n[u].z-n[f].z);r[u]+p<r[f]&&(r[f]=r[u]+p,a[f]=u)}}if(a[s-1]===-1)return[t];const c=[];let h=s-1;for(;h!==0&&h!==-1;)c.push(n[h]),h=a[h];return c.reverse()}function wc(i,t,e,n){if(n==="yard"){i.push(...uM(t,e));return}n==="workshop"&&Nh(t,e,zr)&&i.push({x:1.95,z:1.15}),i.push(e)}function bs(i,t,e=!1){const n=mf(i,e),s=mf(t,e),r=n.point,a=s.point;if(n.region===s.region){const p=[];return wc(p,r,a,n.region),p}const l=[{region:n.region,portals:[]}],c=new Set([n.region]);let h=null;for(;l.length>0;){const p=l.shift();for(const x of dM){let w=null,g=!0;if(x.a===p.region?(w=x.b,g=!0):x.b===p.region&&(w=x.a,g=!1),!w||c.has(w))continue;const m=[...p.portals,{portal:x,forward:g}];if(w===s.region){h=m;break}c.add(w),l.push({region:w,portals:m})}if(h)break}if(!h)return[a];const d=[];let u=r,f=n.region;for(const p of h){const x=p.forward?p.portal.pointA:p.portal.pointB,w=p.forward?p.portal.pointB:p.portal.pointA;wc(d,u,x,f),d.push(p.portal.mid),d.push(w),u=w,f=p.forward?p.portal.b:p.portal.a}return wc(d,u,a,f),d}const _l={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},nr=2,gf="solstorm_hd2d_state_v2";function Tn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Ja(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class fM{constructor(){re(this,"state");re(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(gf);if(!n)return Ja();const s=JSON.parse(n),r=Ja();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(nr,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Ja()}}save(){try{window.localStorage.setItem(gf,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Ja(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=_l[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=_l[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=Tn(r.varme+8),r.humor=Tn(r.humor+6),r.energi=Tn(r.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:a}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=Tn(n.hunger+34),n.humor=Tn(n.humor+18),n.energi=Tn(n.energi+10),n.varme=Tn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=Tn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=Tn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let a=null;const l=this.state.characters.player.equipment;return e>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:a}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=Tn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=Tn(n.energi+(e===2?32:e===1?24:18)),n.varme=Tn(n.varme+(e===2?14:8)),n.humor=Tn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,a=n.yard===2?2:1;e.ravaror+=r,e.ved+=a;for(const c of["player","erik"]){const h=this.state.characters[c].needs;h.hunger=Tn(h.hunger-14),h.energi=Tn(h.energi+10);const d=(n.kitchen+n.bedroom)*3-(t?12:4);h.varme=Tn(h.varme+d),h.humor=Tn(h.humor+(n.kitchen>=2?4:0)-(h.hunger<30?8:0))}this.save();const l=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(nr,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,n=Math.min(nr,e+1);this.state.craftedChairs=n;const s=24,r=this.addXp(t,"snickeri",s),a=this.state.characters[t].needs;return a.humor=Tn(a.humor+6),a.energi=Tn(a.energi-3),this.save(),{craftedChairs:n,maxChairs:nr,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(l=>e[l]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],a=r.filter(l=>l.done).length;return{milestones:r,readinessPct:Math.round(a/r.length*100)}}}const pM={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},mM={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function ja(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function gM(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),a=pM[n];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+ja("Hunger","🍲",i.needs.hunger,"fill-hunger")+ja("Energi","⚡",i.needs.energi,"fill-energy")+ja("Värme","🔥",i.needs.varme,"fill-warmth")+ja("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class _M{constructor(t,e){re(this,"activeTab","player");re(this,"isOpen",!1);re(this,"resBarEl");re(this,"dayBadgeEl");re(this,"modalEl");re(this,"bodyEl");re(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,h,d;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=gM(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),a=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(u=>{const f=t.zoneTiers[u],p=f===0?"Bas":"T"+f,x=_l[u][1],w=_l[u][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const m=f===0?x:w,A=m.vatten?", "+m.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+m.virke+" Virke, "+m.ved+" Ved"+A})();return'<div class="cost-row"><div><strong>'+mM[u]+'</strong> <span class="tier-tag">'+p+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(h=document.getElementById("chk-free-upg"))==null||h.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(d=document.getElementById("btn-reset-save"))==null||d.addEventListener("click",()=>this.cb.onResetState())}}class vM{constructor(t,e){re(this,"root");re(this,"selected","wood");re(this,"visible",!1);re(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const a of Jx){const l=Gr[a],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(a===this.selected?" active":""),c.dataset.craft=a,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",h=>{h.stopPropagation(),t(a)}),n.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",a=>{a.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const a of["pointerdown","pointerup","click"])n.addEventListener(a,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Is="../assets/animations/",ss=document.getElementById("scene"),rs=new zx({canvas:ss,antialias:!0,powerPreference:"high-performance"});rs.setPixelRatio(Math.min(window.devicePixelRatio||1,2));rs.setSize(window.innerWidth,window.innerHeight);rs.outputColorSpace=Qe;rs.toneMapping=Rf;rs.toneMappingExposure=1.06;rs.shadowMap.enabled=!0;rs.shadowMap.type=Af;const An=new sg,C0=new ee("#d8cdb8"),xM=new ee("#cfdbe3"),MM=new ee("#121b2a");An.background=C0.clone();An.fog=new $h("#d8cdb8",.014);const ti=new ai(34,window.innerWidth/window.innerHeight,.5,95),R0=new Kg(16774366,7037e3,.92);An.add(R0);const hi=new t1(16770749,1.55);hi.position.set(14,21,12);hi.castShadow=!0;hi.shadow.mapSize.set(1024,1024);hi.shadow.camera.left=-18;hi.shadow.camera.right=18;hi.shadow.camera.top=16;hi.shadow.camera.bottom=-16;hi.shadow.camera.near=2;hi.shadow.camera.far=52;hi.shadow.bias=-8e-4;An.add(hi);const ao=new $g,Sl=Bx(),Ae=Kx(Sl,ao);An.add(Ae.root);const Ne=new Qx;for(const i of Ae.anchors)Ne.register(i);An.add(Ne.fxGroup);const _f=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),vf=new Set(["idle","walk","eat","craft"]),jt=new Yr(ao,{idle:{url:Is+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Is+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Hx,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Sl.contactShadow,.54);jt.group.position.set(-3.1,.28,-1.35);An.add(jt.group);const me=new Yr(ao,{idle:{url:Is+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Is+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Sl.contactShadow,.54);me.group.position.set(1.2,0,5.2);An.add(me.group);const Ki=new Yr(ao,{idle:{url:Is+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Is+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Sl.contactShadow,.28);Ki.group.position.set(2.4,.28,-1.8);An.add(Ki.group);const ws=new g0(ao,{...Gx,portraitUrl:Is+"life/player-idle-strip.webp"}),Es=new g0(ao,{...Vx,portraitUrl:Is+"life/erik-idle-strip.webp"});An.add(ws.group);An.add(Es.group);function yM(){var s,r,a,l;const i=Ni;if(ws.group.visible=i,Es.group.visible=i,(s=jt.setBodyVisible)==null||s.call(jt,!i),(r=me.setBodyVisible)==null||r.call(me,!i),Ae.setSeatedBodiesHidden(i),!i)return;const t=Ae.getSeatedPositions(),e=t.player??{x:jt.group.position.x,z:jt.group.position.z},n=t.erik??{x:me.group.position.x,z:me.group.position.z};ws.placeAt(e.x,e.z,.28),Es.placeAt(n.x,n.z,.28),ws.setFacingLeft(((a=jt.getFlipX)==null?void 0:a.call(jt))??!1),Es.setFacingLeft(((l=me.getFlipX)==null?void 0:l.call(me))??!1),ws.update(ti),Es.update(ti)}const ns=new rt(new ta(.18,.34,24),new Ve({color:16770227,transparent:!0,opacity:0,side:Xn,depthWrite:!1}));ns.rotation.x=-Math.PI/2;ns.visible=!1;An.add(ns);let Lo=99;function SM(i,t,e){ns.position.set(i,t+.04,e),ns.scale.setScalar(.5),ns.visible=!0,Lo=0}const ol=[],bM=new oi(.12,0);function P0(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new rt(bM,new Ve({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new k((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),An.add(n),ol.push({mesh:n,vel:new k(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const bl=260,al=new Float32Array(bl*3),D0=new Float32Array(bl);for(let i=0;i<bl;i++)al[i*3]=(Math.random()-.5)*32,al[i*3+1]=Math.random()*14,al[i*3+2]=(Math.random()-.5)*28,D0[i]=1.1+Math.random()*1.3;const ld=new gn;ld.setAttribute("position",new ei(al,3));const cd=new Ah(ld,new fl({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));cd.visible=!1;An.add(cd);let Qs=!1,mi=!1,Ni=!1,Ec=!1,Jn=0,Tc=0;const qe=new fM,Vr=qe.get(),Ue={kitchen:Vr.zoneTiers.kitchen,workshop:Vr.zoneTiers.workshop,bedroom:Vr.zoneTiers.bedroom,yard:Vr.zoneTiers.yard},Fh=["Base","T1","T2"],wM={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Ac=document.getElementById("toast"),L0=document.getElementById("hint"),Io=document.getElementById("btn-action");let xf=0;function Fe(i){Ac.textContent=i,Ac.classList.add("show"),L0.classList.add("faded"),window.clearTimeout(xf),xf=window.setTimeout(()=>Ac.classList.remove("show"),2e3)}function I0(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Ue[t];Ae.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Fh[e])})}const wl=new _M(qe,{onAdvanceDay:()=>{const{summary:i}=qe.advanceDay(mi);Fe(i)},onResetState:()=>{qe.reset();const i=qe.get();for(const t of["kitchen","workshop","bedroom","yard"])Ue[t]=i.zoneTiers[t];Ji=!1,Fi=!1,Ae.setMealServed(!1),lo(),I0(),Fe("Testdata nollställd (Dag 1)")}}),Oo=new vM(i=>{pd(i)},()=>{N0()});function lo(i){const t=qe.getCraftedChairs();Ae.setCraftedChairs(t);const e=i!==void 0?i:cn==="craft_chair";Oo.setChairProgress(t,nr,e)}I0();Ae.setMealServed(Vr.tableMealServed);lo(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Ue[t]+1)%3;if(!qe.payUpgradeIfEnabled(t,e)){Fe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ue[t]=e,qe.setZoneTier(t,e),Ae.setZoneTier(t,e),Rt&&Rt.zone===t&&e<Rt.minTier&&(Ne.releaseByOccupant("player"),Rt=null,jt.setAnim("idle")),We&&We.zone===t&&e<We.minTier&&(We=null),ve&&ve.zone===t&&e<ve.minTier&&(Ne.releaseByOccupant("erik"),ve=null,me.setAnim("idle")),Xe&&Xe.zone===t&&e<Xe.minTier&&(Xe=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Fh[e]),P0(Ae.zoneCenters[t]),Fe(`${wM[t]} → ${Fh[e]}`)})});const Cc=document.getElementById("btn-night"),Rc=document.getElementById("btn-snow"),Pc=document.getElementById("btn-cam");Cc.addEventListener("click",()=>{Qs=!Qs,Cc.setAttribute("aria-pressed",String(Qs)),Cc.innerHTML=Qs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Fe(Qs?"Night · Warm lanterns lit":"Swedish afternoon sun")});Rc.addEventListener("click",()=>{mi=!mi,Rc.setAttribute("aria-pressed",String(mi)),Rc.innerHTML=mi?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ae.setSnow(mi),cd.visible=mi,Fe(mi?"Winter snow settled":"Summer meadow restored")});Pc.addEventListener("click",()=>{Ni=!Ni,Pc.setAttribute("aria-pressed",String(Ni)),Pc.innerHTML=Ni?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ae.tacticalGroup.visible=Ni,Fe(Ni?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Si=[],We=null,Rt=null;const Mf=3.6;let kn="none",tr=0,Ji=Vr.tableMealServed,Fi=!1,ir=0;const EM=2.8,kh=4.5;let Ts=0;const yf=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],co=document.createElement("div");co.id="radio-progress";co.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";co.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(co);const TM=co.querySelector("#radio-progress-fill");function zo(){const i=(Rt==null?void 0:Rt.id)==="radio"&&Si.length===0&&Ts>0;if(co.style.display=i?"flex":"none",i){const t=Math.max(0,Math.min(100,(kh-Ts)/kh*100));TM.style.width=t.toFixed(1)+"%"}}function AM(){Ts=0,zo();const i=qe.completeRadioScan("player"),t=yf[(i.signals-1)%yf.length],e=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";Fe(`📻 ${t} (+10 Humör · +25 XP)${e}`),Ne.releaseByOccupant("player"),Rt=null,Ae.setStationOccupied("radio",null),jt.group.visible=!0,jt.setAnim("idle")}let cn="none",sr=0,bi="wood",Dc="wood",Co=0;const vl=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],CM=["workbench","well","utekok"],RM=.72,PM=2.5;let pi=[],Xe=null,ve=null,xs=1.6,Zr=0;function hd(i){((ve==null?void 0:ve.id)===i||(Xe==null?void 0:Xe.id)===i)&&(Ne.releaseByOccupant("erik"),ve=null,Xe=null,Zr=(Zr+1)%vl.length,pi=bs({x:me.group.position.x,z:me.group.position.z},vl[Zr]),xs=2.6)}function dd(i){return i==="table_seat_front_left"?qe.getCraftedChairs()>=1:i==="table_seat_front_right"?qe.getCraftedChairs()>=2:!0}function ud(i,t){let e=null,n=1/0;for(const s of w0){if(!dd(s))continue;const r=Ne.get(s);if(!r)continue;const a=t!=="player"&&((Rt==null?void 0:Rt.id)===s||(We==null?void 0:We.id)===s),l=t!=="erik"&&((ve==null?void 0:ve.id)===s||(Xe==null?void 0:Xe.id)===s);if(a||l)continue;const c=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);c<n&&(n=c,e=r)}return e}function DM(){return Wn(ve==null?void 0:ve.id)||Wn(Xe==null?void 0:Xe.id)}function LM(){const i=ud({x:me.group.position.x,z:me.group.position.z},"erik");i&&(Ne.releaseByOccupant("erik"),ve=null,Xe=i,pi=bs({x:me.group.position.x,z:me.group.position.z},i.standPos))}function U0(){if(qe.get().tableMealServed||Ji)return Fe("Mat står redan på bordet — ät upp den först!"),!1;const i=Ne.get("counter");return i?(kn="chop",tr=0,ci(i.standPos,i,!0),Fe("Går till bänken för att laga mat..."),!0):!1}function fd(i){bi=i,Oo.setSelected(i)}function pd(i){i&&E0(i)&&fd(i);const t=Ne.get("workbench");return t?Ue[t.zone]<t.minTier?(ci(t.standPos,null),Fe(t.coldMessage),!1):(cn="craft",sr=0,ci(t.standPos,t,!1,!0),lo(),Fe(Gr[bi].startToast),!0):!1}function N0(){if(qe.getCraftedChairs()>=nr)return Fe("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=Ne.get("workbench");return i?Ue[i.zone]<i.minTier?(ci(i.standPos,null),Fe("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(fd("wood"),cn="craft_chair",sr=0,ci(i.standPos,i,!1,!0),lo(),Fe("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function md(){return Ji||qe.get().tableMealServed}function IM(i){if(!md())return!1;if(Fi&&(!i||(Rt==null?void 0:Rt.id)===i||(We==null?void 0:We.id)===i))return!0;let t=null;if(i&&Wn(i)&&dd(i)&&(t=Ne.get(i)??null),t||(t=ud({x:jt.group.position.x,z:jt.group.position.z},"player")),!t){if(t=Ne.get("table_seat_left")??null,!t)return!1;hd(t.id)}return ci(t.standPos,t),Fi=!0,ir=0,Fe("Sätter sig och äter varm gryta"),!0}function UM(){if(Fi=!1,ir=0,Ts=0,zo(),md()){const i=DM();qe.eatTableMeal("player",!i),i||(Ji=!1,Ae.setMealServed(!1)),Fe("Mätt & varm (+Hunger, +Energi)")}Ne.releaseByOccupant("player"),Rt=null,jt.setAnim("idle")}function ci(i,t=null,e=!1,n=!1){Fi=!1,ir=0,e||(kn="none",tr=0),n||(cn="none",sr=0),Ne.releaseByOccupant("player"),Rt=null,We=t,t&&hd(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Si=bs({x:jt.group.position.x,z:jt.group.position.z},i,s);const r=ea(i)==="yard"?0:.28;SM(i.x,r,i.z),L0.classList.add("faded")}function gd(i){if(i==="counter"||i==="stove")return U0();if(i==="workbench")return pd();if(Wn(i)&&!dd(i))return Fe("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||Wn(i))&&md())return IM(Wn(i)?i:void 0);const t=Ne.get(i);return t?Ue[t.zone]<t.minTier?(ci(t.standPos,null),Fe(t.coldMessage),!1):(ci(t.standPos,t),Fe(`Walking to ${t.label}`),!0):!1}let wi=null;Io.addEventListener("click",()=>{wi&&gd(wi.id)});const Sf=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Lc=[],Ic=1.6,Uc=0;function bf(){const i=(Rt==null?void 0:Rt.id)??(We==null?void 0:We.id);return i==="counter"||i==="stove"}function Nc(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],a=r.x-i.group.position.x,l=r.z-i.group.position.z,c=Math.hypot(a,l);Math.abs(a)>.04&&i.setFlipX(a<0),c<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=a/c*e*n,i.group.position.z+=l/c*e*n);const h=gl({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=h.x,i.group.position.z=h.z;const d=ea(h)==="yard"?0:.28;return i.group.position.y+=(d-i.group.position.y)*Math.min(1,n*12),t.length>0}const ts=new k(0,.4,.3);let io=window.innerWidth<520?1.38:.96;function Oh(){ts.x=Math.max(-7.5,Math.min(7.5,ts.x)),ts.z=Math.max(-5,Math.min(6.5,ts.z)),io=Math.max(.68,Math.min(1.9,io))}function F0(i){Tc+=((Ni?1:0)-Tc)*Math.min(1,i*5.5);const e=new k(0,14.5,16.5),n=new k(0,22,6.2),s=e.lerp(n,Tc).multiplyScalar(io);ti.position.copy(ts).add(s),ti.lookAt(ts.x,.2,ts.z)}const Fc=new n1,kc=new dt,Ci=new Map;let or=null,rr=null,Ko=!1,$r=0;function NM(i,t){const e=ss.getBoundingClientRect();kc.x=(i-e.left)/e.width*2-1,kc.y=-((t-e.top)/e.height)*2+1,Fc.setFromCamera(kc,ti);const n=[];for(const a of Ne.all())for(const l of a.hitMeshes){let c=!0,h=l;for(;h;){if(!h.visible){c=!1;break}h=h.parent}c&&n.push(l)}const s=Fc.intersectObjects(n,!1);if(s.length>0){const a=s[0].object.userData.station;if(Ne.get(a)){gd(a);return}}const r=Fc.intersectObjects(Ae.walkableMeshes,!1);if(r.length>0){const a=r[0].point;ci({x:a.x,z:a.z},null)}}ss.addEventListener("pointerdown",i=>{if(!wl.isDrawerOpen()){if(ss.setPointerCapture(i.pointerId),Ci.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ci.size===1)or={x:i.clientX,y:i.clientY},rr={x:i.clientX,y:i.clientY},Ko=!1;else if(Ci.size===2){const t=[...Ci.values()];$r=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),Ko=!0}}});ss.addEventListener("pointermove",i=>{if(Ci.has(i.pointerId)){if(Ci.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ci.size===2){const t=[...Ci.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);$r>0&&(io*=$r/Math.max(10,e),Oh()),$r=e;return}if(or&&rr){if(Math.hypot(i.clientX-or.x,i.clientY-or.y)>9&&(Ko=!0),Ko){const e=i.clientX-rr.x,n=i.clientY-rr.y,s=.024*io;ts.x-=e*s,ts.z-=n*s,Oh()}rr={x:i.clientX,y:i.clientY}}}});ss.addEventListener("pointerup",i=>{Ci.delete(i.pointerId),Ci.size===0&&(!Ko&&or&&NM(i.clientX,i.clientY),or=null,rr=null,$r=0)});ss.addEventListener("pointercancel",i=>{Ci.delete(i.pointerId),or=null,rr=null,$r=0});ss.addEventListener("wheel",i=>{i.preventDefault(),io*=i.deltaY>0?1.07:.93,Oh()},{passive:!1});window.addEventListener("resize",()=>{ti.aspect=window.innerWidth/window.innerHeight,ti.updateProjectionMatrix(),rs.setSize(window.innerWidth,window.innerHeight)});const FM={0:new ee(11708828),1:new ee(14143166),2:new ee(15590095)},kM={0:new ee(4871531),1:new ee(6581373),2:new ee(8156786)},OM=new ee(16578282),zM=new ee(14542576),BM=new ee(6190745),HM=new ee(16754773),GM=new ee(16743994),Oc=new ee,wf=new ee;function k0(i,t,e){const n=ea({x:i,z:t});if(n==="yard")Oc.copy(mi?zM:OM).lerp(BM,Jn);else{const a=Ue[n];Oc.copy(FM[a]).lerp(kM[a],Jn)}let s=0,r=!1;for(const a of Ae.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(n==="yard"))continue;const c=i-a.light.position.x,h=t-a.light.position.z,d=c*c+h*h,u=Math.max(3.2,a.light.distance*.85);if(d<u*u){const f=Math.sqrt(d),x=Math.pow(1-f/u,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&Ue.kitchen===0&&x>s&&(r=!0),s=Math.min(.78,s+x*(.42+Jn*.36))}}if(e.copy(Oc),s>.01){const a=r?GM:HM;e.lerp(a,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?Ms.lerp(.78,.42,Jn):Ms.lerp(.72,.48,Jn)}function VM(i,t){return k0(i.x,i.z,t)}function zc(i,t){const e=k0(i.group.position.x,i.group.position.z,wf);i.setLighting(wf,e,t)}let Ef=performance.now(),qs=0;const Bc=new ee;function O0(i){var N,F;requestAnimationFrame(O0);const t=Math.min(.05,(i-Ef)/1e3);Ef=i,qs+=t,F0(t),Jn+=((Qs?1:0)-Jn)*Math.min(1,t*3.8);const n=mi?xM:C0;Bc.copy(n).lerp(MM,Jn),An.background.copy(Bc),An.fog.color.copy(Bc),hi.intensity=Ms.lerp(mi?1.45:1.55,.14,Jn),hi.color.setRGB(Ms.lerp(1,.48,Jn),Ms.lerp(.9,.58,Jn),Ms.lerp(.75,.85,Jn)),R0.intensity=Ms.lerp(.92,.21,Jn),Ae.setNight(Jn);const s=Ne.getActiveStationIds();Ae.setActiveStations(s);const r=s.has("stove"),a=s.has("workbench"),l=s.has("utekok");for(const P of Ae.warmLights){const E=(!P.light.parent||P.light.parent.visible)&&Ue[P.zone]>=P.minTier,z=1+Math.sin(qs*7.5+P.light.position.x*2)*P.flicker*.25+Math.sin(qs*13.2)*P.flicker*.12,et=P.zone==="kitchen"?Ue.kitchen===0?.48:Ue.kitchen===1?.54:.6:P.zone==="workshop"&&a?.55:.18,tt=Ms.lerp(et,1.35,Jn);let ut=1;P.zone==="kitchen"&&r&&(ut=Ue.kitchen===0?1.48:1.25),P.zone==="workshop"&&a&&(ut=1.38),P.zone==="yard"&&l&&P.light.position.x<-5&&(ut=1.32),P.light.intensity=E?P.baseIntensity*tt*z*ut:0}const c=cn==="carry_store";if(Nc(jt,Si,c?Mf*RM:Mf,t,bf()))jt.setAnim(c?"carry_box":kn==="carry_serve"?"carry":"walk");else if(We)if(Ue[We.zone]>=We.minTier)if(hd(We.id),Ne.reserve(We.id,"player"),Rt=We,We=null,jt.setFlipX(uf(Rt)),jt.setAnim(Ka(Rt.verb,_f,{tier:Ue[Rt.zone],anchor:Rt,craftCategory:bi})),Fe(Rt.id==="workbench"?cn==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Gr[bi].workToast:Rt.activeToast(Ue[Rt.zone])),kn==="chop"&&Rt.id==="counter")tr=3.4;else if(kn==="cook"&&Rt.id==="stove")tr=3.8;else if(Fi&&Wn(Rt.id))ir=EM,jt.setAnim("eat");else if(kn==="carry_serve"&&Rt.id==="table_serve"){const P=qe.completeMealCook(Ue.kitchen);Ji=!0,Ae.setMealServed(!0);const y=P.leveledUp?" · Matlagning NIVA UPP!":"";Fe(`Mat serverad! +${P.yieldMeals} Måltid (+28 XP)${y}`),LM(),kn="served_pause",tr=1.1}else if((cn==="craft"||cn==="craft_chair")&&Rt.id==="workbench")sr=cn==="craft_chair"?3.2:3.6;else if(cn==="carry_store"&&Rt.id==="hall_storage"){const P=qe.completeWorkbenchCraft("player",Ue.workshop);Ae.setCraftStored(!1),jt.setAnim("place_box");const y=P.unlockedGear?` · Ny: ${P.unlockedGear}!`:"";Fe(`${Gr[bi].doneToast} +${P.virkeGain} Virke (+${Gr[bi].xp} XP)${y}`),cn="stored_pause",sr=PM}else Rt.id==="radio"?(Ts=kh,zo()):(Rt.id==="well"||Rt.id==="bed"||Rt.id==="utekok")&&(Co=2.8);else Fe(We.coldMessage),We=null,Rt=null,kn="none",jt.setAnim("idle");else if(Rt)if(Ue[Rt.zone]>=Rt.minTier){if(cn==="stored_pause"&&Rt.id==="hall_storage"?jt.setAnim("place_box"):jt.setAnim(Fi&&Wn(Rt.id)?"eat":Ka(Rt.verb,_f,{tier:Ue[Rt.zone],anchor:Rt,craftCategory:bi})),Fi&&Wn(Rt.id)&&(ir-=t,ir<=0&&UM()),Rt.id==="radio"&&Ts>0&&(Ts-=t,zo(),Ts<=0&&AM()),Co>0&&(Co-=t,Co<=0&&Rt)){const P=Rt.id;if(P==="workbench"){const y=qe.completeWorkbenchCraft("player",Ue.workshop),E=y.unlockedGear?` · Ny: ${y.unlockedGear}!`:"";Fe(`+${y.virkeGain} Virke (+24 Snickeri XP)${E}`)}else if(P==="well"){const y=qe.completeWellDraw("player",Ue.yard);Fe(`+${y.waterGain} Vatten (+18 Överlevnad XP)`)}else if(P==="radio"){const y=qe.completeRadioScan("player");Fe(`Radiosignal #${y.signals} mottagen! (+25 Överlevnad XP)`)}else if(P==="bed")qe.completeBedRest("player",Ue.bedroom),Fe("Utvilad! +Energi & +Värme");else if(P==="utekok"){const y=qe.completeMealCook(Ue.yard);Fe(`Utekök klart! +${y.yieldMeals} Måltider (+28 XP)`)}Co=4.2}if(kn!=="none"&&(tr-=t,tr<=0))if(kn==="chop"){const P=Ne.get("stove");P&&(kn="cook",ci(P.standPos,P,!0))}else if(kn==="cook"){const P=Ne.get("table_serve");P&&(kn="carry_serve",ci(P.standPos,P,!0),Fe("Carrying hot stew to the kitchen table..."))}else kn==="served_pause"&&(Ne.releaseByOccupant("player"),Rt=null,kn="none",jt.setAnim("idle"));if(cn!=="none"&&(sr-=t,sr<=0))if(cn==="craft"){const P=Ne.get("hall_storage");P&&(cn="carry_store",ci(P.standPos,P,!1,!0),Fe(Gr[bi].carryToast))}else if(cn==="craft_chair"){const P=qe.completeChairCraft("player");cn="none",Ne.releaseByOccupant("player"),Rt=null,jt.setAnim("idle"),lo();const y=P.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",E=Ae.getSeatSurface(y);E&&P0(new k(E.seatCenter.x,E.seatTopY+.35,E.seatCenter.z));const z=P.leveledUp?" · Snickeri NIVÅ UPP!":"";Fe("Ny köksstol placerad framför bordet! ("+P.craftedChairs+"/"+P.maxChairs+" · +"+P.xp+" XP)"+z)}else cn==="stored_pause"&&(Ae.setCraftStored(!0),Ne.releaseByOccupant("player"),Rt=null,cn="none",jt.setAnim("idle"))}else Ne.releaseByOccupant("player"),Rt=null,kn="none",jt.setAnim("idle");else jt.setAnim("idle");{const P=Ne.get("workbench"),y=!!P&&Ue[P.zone]>=P.minTier,E=(Rt==null?void 0:Rt.id)==="workbench"||(We==null?void 0:We.id)==="workbench",z=(ve==null?void 0:ve.id)==="workbench",et=(wi==null?void 0:wi.id)==="workbench",tt=cn==="craft"||cn==="craft_chair",ut=y&&!wl.isDrawerOpen()&&(et||E||tt);Oo.setVisible(ut),Oo.setChairProgress(qe.getCraftedChairs(),nr,cn==="craft_chair");const pt=E||tt?bi:z?Dc:bi,lt=(Rt==null?void 0:Rt.id)==="workbench"||(ve==null?void 0:ve.id)==="workbench";Ae.setCraftCategoryProps(pt,y&&lt),Ae.setWorkbenchCrafting(y&&lt),Ne.setCraftCategory(pt)}let d=null,u=2.45;for(const P of Ne.all()){if(Wn(P.id)||P.id==="table_serve"||Ue[P.zone]<P.minTier)continue;const y=Math.hypot(jt.group.position.x-P.standPos.x,jt.group.position.z-P.standPos.z);y<u&&(u=y,d=P)}if(wi=d,wi&&!Rt?((wi.id==="counter"||wi.id==="stove")&&(qe.get().tableMealServed||Ji)?Io.textContent="Mat står på bordet":Io.textContent=wi.actionLabel(Ue[wi.zone]),Io.classList.remove("hidden")):Io.classList.add("hidden"),pi.length>0){const P=Wn(Xe==null?void 0:Xe.id)?2.85:1.85;Nc(me,pi,P,t),me.setAnim("walk")}else if(Xe)if(Wn(Xe.id)&&((Rt==null?void 0:Rt.id)===Xe.id||(We==null?void 0:We.id)===Xe.id)){const P=ud({x:me.group.position.x,z:me.group.position.z},"erik");P?(Xe=P,pi=bs({x:me.group.position.x,z:me.group.position.z},P.standPos)):(Xe=null,xs=1.5)}else Ue[Xe.zone]>=Xe.minTier&&Ne.reserve(Xe.id,"erik")?(ve=Xe,Xe=null,me.setFlipX(uf(ve)),me.setAnim(Ka(ve.verb,vf,{tier:Ue[ve.zone],anchor:ve,craftCategory:Dc})),Wn(ve.id)?(xs=9.5,Fe("Erik sat down to enjoy the warm stew!")):xs=5.5+Math.random()*2.5):(Xe=null,xs=1.2);else if(me.setAnim(ve?Ka(ve.verb,vf,{tier:Ue[ve.zone],anchor:ve,craftCategory:Dc}):"idle"),xs-=t,xs<=0){if(ve){if(Wn(ve.id)&&(Ji||qe.get().tableMealServed)){const y=Fi||Wn(Rt==null?void 0:Rt.id)||Wn(We==null?void 0:We.id),E=qe.eatTableMeal("erik",!y);y||(Ji=!1,Ae.setMealServed(!1)),Fe(`Erik åt upp grytan! +${E.hungerGain} Hunger, +${E.humorGain} Humör`)}else if(ve.id==="workbench"){const y=qe.completeWorkbenchCraft("erik",Ue.workshop);Fe(`Erik snickrade: +${y.virkeGain} Virke`)}else if(ve.id==="well"){const y=qe.completeWellDraw("erik",Ue.yard);Fe(`Erik hämtade vatten: +${y.waterGain} Vatten`)}Ne.releaseByOccupant("erik"),ve=null}const P=Math.random()<.72?Ne.pickNpcAnchor("erik",Ue,CM):null;P?(Xe=P,pi=bs({x:me.group.position.x,z:me.group.position.z},P.standPos)):(Zr=(Zr+1)%vl.length,pi=bs({x:me.group.position.x,z:me.group.position.z},vl[Zr]),xs=3+Math.random()*2.2)}cn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"?(jt.setAnim("place_box"),jt.setPlaybackRate(1),jt.getFrame()>=3&&Ae.setCraftStored(!0)):jt.setPlaybackRate(1),Ae.setStationOccupied("workbench",null);let f=!1,p=!1;for(const P of w0){const y=(Rt==null?void 0:Rt.id)===P&&Si.length===0?{occupant:"player",variant:"eat"}:(ve==null?void 0:ve.id)===P&&pi.length===0?{occupant:"erik",variant:"eat"}:null;Ae.setStationOccupied(P,y),(y==null?void 0:y.occupant)==="player"&&(f=!0),(y==null?void 0:y.occupant)==="erik"&&(p=!0)}const x=(Rt==null?void 0:Rt.id)==="radio"&&Si.length===0&&Ue.bedroom>=1?{occupant:"player",variant:"radio"}:null;Ae.setStationOccupied("radio",x),x&&(f=!0),zo(),jt.group.visible=!f,me.group.visible=!p;const w=Si.length===0&&Rt?Ae.getWorktopSurface(Rt.id):null,g=pi.length===0&&ve?Ae.getWorktopSurface(ve.id):null,m=(Rt==null?void 0:Rt.id)==="workbench"&&Si.length===0,A=(ve==null?void 0:ve.id)==="workbench"&&pi.length===0,C=cn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"&&Si.length===0,T=((Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&Si.length===0;hf(jt,m||C||T),hf(me,A),w&&(m||C||(Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&(jt.group.position.x=w.standPos.x,jt.group.position.z=w.standPos.z,jt.setFlipX(w.facingFlipX)),g&&A&&(me.group.position.x=g.standPos.x,me.group.position.z=g.standPos.z,me.setFlipX(g.facingFlipX));{const P=jt.group.position,y=me.group.position,E=y.x-P.x,z=y.z-P.z,et=Math.hypot(E,z);if(et>.001&&et<.72&&Si.length===0&&pi.length===0){const pt=(.72-et)*.5,lt=E/et,Et=z/et;ve?Rt||(P.x-=lt*pt,P.z-=Et*pt):(y.x+=lt*pt,y.z+=Et*pt)}const tt=gl({x:P.x,z:P.z},bf());P.x=tt.x,P.z=tt.z;const ut=gl({x:y.x,z:y.z});y.x=ut.x,y.z=ut.z}if(!f&&Si.length===0&&(Rt==null?void 0:Rt.id)==="bed"?(jt.setAnim("sleep"),Ae.applyBedRest(jt,!0),Ec=!0):Ec&&(Ae.applyBedRest(jt,!1),Ec=!1,jt.group.position.y=ea({x:jt.group.position.x,z:jt.group.position.z})==="yard"?0:.28,jt.getAnim()==="sleep"&&jt.setAnim("idle")),Lc.length>0?(Nc(Ki,Lc,1.45,t),Ki.setAnim("walk")):(Ki.setAnim("idle"),Ic-=t,Ic<=0&&(Uc=(Uc+1)%Sf.length,Lc=bs({x:Ki.group.position.x,z:Ki.group.position.z},Sf[Uc]),Ic=2.8+Math.random()*3)),zc(jt,t),zc(me,t),zc(Ki,t),jt.update(t,ti),me.update(t,ti),Ki.update(t,ti),Ae.updateStationStates(t,ti,VM),Ae.updateProps(qs,ti),Ne.update(t,qs,Ue),window.__hd2dState={playerAnim:jt.getAnim(),playerFrame:jt.getFrame(),playerPos:{x:+jt.group.position.x.toFixed(2),z:+jt.group.position.z.toFixed(2)},playerWallViolation:pf({x:jt.group.position.x,z:jt.group.position.z}),erikPos:{x:+me.group.position.x.toFixed(2),z:+me.group.position.z.toFixed(2)},erikWallViolation:pf({x:me.group.position.x,z:me.group.position.z}),zoneTiers:{...Ue},isNight:Qs,workingStation:(Rt==null?void 0:Rt.id)??null,erikStation:(ve==null?void 0:ve.id)??null,erikAnim:me.getAnim(),mealStep:kn,mealServed:Ji,playerEatingMeal:Fi,playerEatTimer:+ir.toFixed(2),workshopStep:cn,craftCategory:bi,craftedChairs:qe.getCraftedChairs(),craftPickerVisible:Oo.isVisible(),activeStations:[...s],stationStates:Ae.getStationStates(),playerVisible:jt.group.visible,erikVisible:me.group.visible,isTactical:Ni,playerIconVisible:ws.group.visible,erikIconVisible:Es.group.visible,playerBodyVisible:jt.group.visible&&(((N=jt.isBodyVisible)==null?void 0:N.call(jt))??!0),erikBodyVisible:me.group.visible&&(((F=me.isBodyVisible)==null?void 0:F.call(me))??!0),playerIconPos:{x:+ws.group.position.x.toFixed(2),z:+ws.group.position.z.toFixed(2)},erikIconPos:{x:+Es.group.position.x.toFixed(2),z:+Es.group.position.z.toFixed(2)},surfaces:Ae.getSurfacesSummary()},Ni&&(Ae.sightConePivot.rotation.y=Math.PI*.85+Math.sin(qs*.75)*.52),Lo<.55){Lo+=t;const P=Lo/.55;ns.scale.setScalar(.6+P*1.45),ns.material.opacity=(1-P)*.85,Lo>=.55&&(ns.visible=!1)}for(let P=ol.length-1;P>=0;P--){const y=ol[P];if(y.life+=t,y.life>=y.maxLife){An.remove(y.mesh),y.mesh.material.dispose(),ol.splice(P,1);continue}y.vel.y-=4.2*t,y.mesh.position.addScaledVector(y.vel,t);const E=y.life/y.maxLife;y.mesh.scale.setScalar(1-E*.7),y.mesh.material.opacity=(1-E)*.9}if(mi){const P=ld.attributes.position;for(let y=0;y<bl;y++){let E=P.getY(y)-D0[y]*t,z=P.getX(y)+Math.sin(qs*1.2+y)*.35*t;E<.1&&(E=13.5,z=(Math.random()-.5)*32),P.setXY(y,z,E)}P.needsUpdate=!0}yM(),rs.render(An,ti)}window.__hd2dScene=An;window.__hd2dGoToStation=i=>gd(i);window.__hd2dStartMealFlow=()=>U0();window.__hd2dProject=(i,t,e)=>{const n=new k(i,t,e).project(ti),s=ss.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>pd(i);window.__hd2dStartChairCraftFlow=()=>N0();window.__hd2dSetCraftedChairs=i=>{const t=qe.setCraftedChairs(i);return lo(),t};window.__hd2dSetCraftCategory=i=>E0(i)?(fd(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>ci({x:i,z:t},null);window.__hd2dGameState=()=>qe.get();window.__hd2dOpenSheet=i=>wl.open(i);window.__hd2dCloseSheet=()=>wl.close();window.__hd2dAssignErik=i=>{const t=Ne.get(i);return!t||Ue[t.zone]<t.minTier?!1:(Ne.releaseByOccupant("erik"),ve=null,Xe=t,pi=bs({x:me.group.position.x,z:me.group.position.z},t.standPos),!0)};F0(1);requestAnimationFrame(O0);
