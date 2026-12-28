var _p=Object.defineProperty;var vp=(i,t,e)=>t in i?_p(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var oe=(i,t,e)=>vp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ah="175",xp=0,Hd=1,Mp=2,gf=1,_f=2,qi=3,Es=0,Yn=1,qn=2,Ss=0,zr=1,ja=2,Gd=3,Vd=4,yp=5,Gs=100,Sp=101,bp=102,wp=103,Ep=104,Tp=200,Ap=201,Cp=202,Rp=203,Pc=204,Dc=205,Pp=206,Dp=207,Lp=208,Ip=209,Up=210,Np=211,Fp=212,kp=213,Op=214,Lc=0,Ic=1,Uc=2,Wr=3,Nc=4,Fc=5,kc=6,Oc=7,vf=0,zp=1,Bp=2,bs=0,Hp=1,Gp=2,Vp=3,xf=4,Wp=5,Xp=6,qp=7,Mf=300,Xr=301,qr=302,zc=303,Bc=304,hl=306,er=1e3,Ei=1001,Hc=1002,Ci=1003,Yp=1004,ia=1005,Fn=1006,Rl=1007,Zs=1008,ns=1009,yf=1010,Sf=1011,Lo=1012,Ch=1013,nr=1014,Ji=1015,Vo=1016,Rh=1017,Ph=1018,Io=1020,bf=35902,wf=1021,Ef=1022,Ti=1023,Tf=1024,Af=1025,Uo=1026,No=1027,Cf=1028,Dh=1029,Rf=1030,Lh=1031,Ih=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Gc=35840,Vc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,$c=37808,Kc=37809,Jc=37810,jc=37811,Qc=37812,th=37813,eh=37814,nh=37815,ih=37816,sh=37817,rh=37818,oh=37819,ah=37820,lh=37821,Ya=36492,ch=36494,hh=36495,Pf=36283,dh=36284,uh=36285,fh=36286,Zp=3200,$p=3201,Df=0,Kp=1,vs="",sn="srgb",Yr="srgb-linear",Qa="linear",Qe="srgb",mr=7680,Wd=519,Jp=512,jp=513,Qp=514,Lf=515,tm=516,em=517,nm=518,im=519,ph=35044,Xd="300 es",ji=2e3,tl=2001;class Jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qd=1234567;const Br=Math.PI/180,Fo=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function Uh(i,t){return(i%t+t)%t}function sm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rm(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function om(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function am(i,t=1){return t-Math.abs(Uh(i,t*2)-t)}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function dm(i,t){return i+Math.random()*(t-i)}function um(i){return i*(.5-Math.random())}function fm(i){i!==void 0&&(qd=i);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pm(i){return i*Br}function mm(i){return i*Fo}function gm(i){return(i&i-1)===0&&i!==0}function _m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,t,e,n,s){const r=Math.cos,a=Math.sin,l=r(e/2),c=a(e/2),h=r((t+n)/2),d=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(l*d,c*u,c*f,l*h);break;case"YZY":i.set(c*f,l*d,c*u,l*h);break;case"ZXZ":i.set(c*u,c*f,l*d,l*h);break;case"XZX":i.set(l*d,c*v,c*p,l*h);break;case"YXY":i.set(c*p,l*d,c*v,l*h);break;case"ZYZ":i.set(c*v,c*p,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _s={DEG2RAD:Br,RAD2DEG:Fo,generateUUID:Ni,clamp:Te,euclideanModulo:Uh,mapLinear:sm,inverseLerp:rm,lerp:Co,damp:om,pingpong:am,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:dm,randFloatSpread:um,seededRandom:fm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:_m,floorPowerOfTwo:vm,setQuaternionFromProperEuler:xm,normalize:Je,denormalize:wi};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class be{constructor(t,e,n,s,r,a,l,c,h){be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h)}set(t,e,n,s,r,a,l,c,h){const d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],d=n[4],u=n[7],f=n[2],p=n[5],v=n[8],b=s[0],g=s[3],m=s[6],R=s[1],P=s[4],E=s[7],O=s[2],N=s[5],C=s[8];return r[0]=a*b+l*R+c*O,r[3]=a*g+l*P+c*N,r[6]=a*m+l*E+c*C,r[1]=h*b+d*R+u*O,r[4]=h*g+d*P+u*N,r[7]=h*m+d*E+u*C,r[2]=f*b+p*R+v*O,r[5]=f*g+p*P+v*N,r[8]=f*m+p*E+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*l*h-n*r*d+n*l*c+s*r*h-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8],u=d*a-l*h,f=l*c-d*r,p=h*r-a*c,v=e*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return t[0]=u*b,t[1]=(s*h-d*n)*b,t[2]=(l*n-s*a)*b,t[3]=f*b,t[4]=(d*e-s*c)*b,t[5]=(s*r-l*e)*b,t[6]=p*b,t[7]=(n*c-h*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-s*h,s*c,-s*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pl=new be;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mm(){const i=ko("canvas");return i.style.display="block",i}const Yd={};function Za(i){i in Yd||(Yd[i]=!0,console.warn(i))}function ym(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){const i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Qa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:t,whitePoint:n,transfer:Qa,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:Zd,fromXYZ:$d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const Ye=wm();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let gr;class Em{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=ko("canvas")),gr.width=t.width,gr.height=t.height;const s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tm=0;class Nh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Dl(s[a].image)):r.push(Dl(s[a]))}else r=Dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Em.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Am=0;class Zn extends Jr{constructor(t=Zn.DEFAULT_IMAGE,e=Zn.DEFAULT_MAPPING,n=Ei,s=Ei,r=Fn,a=Zs,l=Ti,c=ns,h=Zn.DEFAULT_ANISOTROPY,d=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ni(),this.name="",this.source=new Nh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Mf;Zn.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,n=0,s=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,h=c[0],d=c[4],u=c[8],f=c[1],p=c[5],v=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-b)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+b)<.1&&Math.abs(v+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(h+1)/2,E=(p+1)/2,O=(m+1)/2,N=(d+f)/4,C=(u+b)/4,U=(v+g)/4;return P>E&&P>O?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=C/n):E>O?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=N/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=U/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-v)*(g-v)+(u-b)*(u-b)+(f-d)*(f-d));return Math.abs(R)<.001&&(R=1),this.x=(g-v)/R,this.y=(u-b)/R,this.z=(f-d)/R,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cm extends Jr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends Cm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uf extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rm extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],v=r[a+2],b=r[a+3];if(l===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=b;return}if(u!==b||c!==f||h!==p||d!==v){let g=1-l;const m=c*f+h*p+d*v+u*b,R=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){const O=Math.sqrt(P),N=Math.atan2(O,m*R);g=Math.sin(g*N)/O,l=Math.sin(l*N)/O}const E=l*R;if(c=c*g+f*E,h=h*g+p*E,d=d*g+v*E,u=u*g+b*E,g===1-l){const O=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=O,h*=O,d*=O,u*=O}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const l=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=l*v+d*u+c*p-h*f,t[e+1]=c*v+d*f+h*u-l*p,t[e+2]=h*v+d*p+l*f-c*u,t[e+3]=d*v-l*u-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),d=l(s/2),u=l(r/2),f=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=f*d*u+h*p*v,this._y=h*p*u-f*d*v,this._z=h*d*v+f*p*u,this._w=h*d*u-f*p*v;break;case"YXZ":this._x=f*d*u+h*p*v,this._y=h*p*u-f*d*v,this._z=h*d*v-f*p*u,this._w=h*d*u+f*p*v;break;case"ZXY":this._x=f*d*u-h*p*v,this._y=h*p*u+f*d*v,this._z=h*d*v+f*p*u,this._w=h*d*u-f*p*v;break;case"ZYX":this._x=f*d*u-h*p*v,this._y=h*p*u+f*d*v,this._z=h*d*v-f*p*u,this._w=h*d*u+f*p*v;break;case"YZX":this._x=f*d*u+h*p*v,this._y=h*p*u+f*d*v,this._z=h*d*v-f*p*u,this._w=h*d*u-f*p*v;break;case"XZY":this._x=f*d*u-h*p*v,this._y=h*p*u-f*d*v,this._z=h*d*v+f*p*u,this._w=h*d*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],h=e[2],d=e[6],u=e[10],f=n+l+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>l&&n>u){const p=2*Math.sqrt(1+n-l-u);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(l>u){const p=2*Math.sqrt(1+l-n-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-n-l);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*l+s*h-r*c,this._y=s*d+a*c+r*l-n*h,this._z=r*d+a*h+n*c-s*l,this._w=a*d-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let l=a*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-l*l;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,l),u=Math.sin((1-e)*d)/h,f=Math.sin(e*d)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*s-l*n),d=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+c*h+a*u-l*d,this.y=n+c*d+l*h-r*u,this.z=s+c*u+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new F,Kd=new Wo;class jr{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),ra.subVectors(this.max,uo),_r.subVectors(t.a,uo),vr.subVectors(t.b,uo),xr.subVectors(t.c,uo),cs.subVectors(vr,_r),hs.subVectors(xr,vr),Is.subVectors(_r,xr);let e=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Is.z,Is.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Is.z,0,-Is.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Is.y,Is.x,0];return!Il(e,_r,vr,xr,ra)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,_r,vr,xr,ra))?!1:(oa.crossVectors(cs,hs),e=[oa.x,oa.y,oa.z],Il(e,_r,vr,xr,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hi=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,sa=new jr,_r=new F,vr=new F,xr=new F,cs=new F,hs=new F,Is=new F,uo=new F,ra=new F,oa=new F,Us=new F;function Il(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);const l=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=t.dot(Us),h=e.dot(Us),d=n.dot(Us);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}const Pm=new jr,fo=new F,Ul=new F;class Xo{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);const e=fo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Ul)),this.expandByPoint(fo.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new F,Nl=new F,aa=new F,ds=new F,Fl=new F,la=new F,kl=new F;class dl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(Nl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),l=ds.dot(this.direction),c=-ds.dot(aa),h=ds.lengthSq(),d=Math.abs(1-a*a);let u,f,p,v;if(d>0)if(u=a*c-l,f=a*l-c,v=r*d,u>=0)if(f>=-v)if(f<=v){const b=1/d;u*=b,f*=b,p=u*(u+a*f+2*l)+f*(a*u+f+2*c)+h}else f=r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;else f<=-v?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+h):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nl).addScaledVector(aa,f),p}intersectSphere(t,e){Gi.subVectors(t.center,this.origin);const n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){Fl.subVectors(e,t),la.subVectors(n,t),kl.crossVectors(Fl,la);let a=this.direction.dot(kl),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;ds.subVectors(this.origin,t);const c=l*this.direction.dot(la.crossVectors(ds,la));if(c<0)return null;const h=l*this.direction.dot(Fl.cross(ds));if(h<0||c+h>a)return null;const d=-l*ds.dot(kl);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(t,e,n,s,r,a,l,c,h,d,u,f,p,v,b,g){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h,d,u,f,p,v,b,g)}set(t,e,n,s,r,a,l,c,h,d,u,f,p,v,b,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=h,m[6]=d,m[10]=u,m[14]=f,m[3]=p,m[7]=v,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*d,p=a*u,v=l*d,b=l*u;e[0]=c*d,e[4]=-c*u,e[8]=h,e[1]=p+v*h,e[5]=f-b*h,e[9]=-l*c,e[2]=b-f*h,e[6]=v+p*h,e[10]=a*c}else if(t.order==="YXZ"){const f=c*d,p=c*u,v=h*d,b=h*u;e[0]=f+b*l,e[4]=v*l-p,e[8]=a*h,e[1]=a*u,e[5]=a*d,e[9]=-l,e[2]=p*l-v,e[6]=b+f*l,e[10]=a*c}else if(t.order==="ZXY"){const f=c*d,p=c*u,v=h*d,b=h*u;e[0]=f-b*l,e[4]=-a*u,e[8]=v+p*l,e[1]=p+v*l,e[5]=a*d,e[9]=b-f*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){const f=a*d,p=a*u,v=l*d,b=l*u;e[0]=c*d,e[4]=v*h-p,e[8]=f*h+b,e[1]=c*u,e[5]=b*h+f,e[9]=p*h-v,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*h,v=l*c,b=l*h;e[0]=c*d,e[4]=b-f*u,e[8]=v*u+p,e[1]=u,e[5]=a*d,e[9]=-l*d,e[2]=-h*d,e[6]=p*u+v,e[10]=f-b*u}else if(t.order==="XZY"){const f=a*c,p=a*h,v=l*c,b=l*h;e[0]=c*d,e[4]=-u,e[8]=h*d,e[1]=f*u+b,e[5]=a*d,e[9]=p*u-v,e[2]=v*u-p,e[6]=l*d,e[10]=b*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Lm)}lookAt(t,e,n){const s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),us.crossVectors(n,ni),us.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),us.crossVectors(n,ni)),us.normalize(),ca.crossVectors(ni,us),s[0]=us.x,s[4]=ca.x,s[8]=ni.x,s[1]=us.y,s[5]=ca.y,s[9]=ni.y,s[2]=us.z,s[6]=ca.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],d=n[1],u=n[5],f=n[9],p=n[13],v=n[2],b=n[6],g=n[10],m=n[14],R=n[3],P=n[7],E=n[11],O=n[15],N=s[0],C=s[4],U=s[8],A=s[12],T=s[1],k=s[5],it=s[9],tt=s[13],ut=s[2],pt=s[6],ft=s[10],yt=s[14],lt=s[3],Ot=s[7],Wt=s[11],Jt=s[15];return r[0]=a*N+l*T+c*ut+h*lt,r[4]=a*C+l*k+c*pt+h*Ot,r[8]=a*U+l*it+c*ft+h*Wt,r[12]=a*A+l*tt+c*yt+h*Jt,r[1]=d*N+u*T+f*ut+p*lt,r[5]=d*C+u*k+f*pt+p*Ot,r[9]=d*U+u*it+f*ft+p*Wt,r[13]=d*A+u*tt+f*yt+p*Jt,r[2]=v*N+b*T+g*ut+m*lt,r[6]=v*C+b*k+g*pt+m*Ot,r[10]=v*U+b*it+g*ft+m*Wt,r[14]=v*A+b*tt+g*yt+m*Jt,r[3]=R*N+P*T+E*ut+O*lt,r[7]=R*C+P*k+E*pt+O*Ot,r[11]=R*U+P*it+E*ft+O*Wt,r[15]=R*A+P*tt+E*yt+O*Jt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],h=t[13],d=t[2],u=t[6],f=t[10],p=t[14],v=t[3],b=t[7],g=t[11],m=t[15];return v*(+r*c*u-s*h*u-r*l*f+n*h*f+s*l*p-n*c*p)+b*(+e*c*p-e*h*f+r*a*f-s*a*p+s*h*d-r*c*d)+g*(+e*h*u-e*l*p-r*a*u+n*a*p+r*l*d-n*h*d)+m*(-s*l*d-e*c*u+e*l*f+s*a*u-n*a*f+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],d=t[8],u=t[9],f=t[10],p=t[11],v=t[12],b=t[13],g=t[14],m=t[15],R=u*g*h-b*f*h+b*c*p-l*g*p-u*c*m+l*f*m,P=v*f*h-d*g*h-v*c*p+a*g*p+d*c*m-a*f*m,E=d*b*h-v*u*h+v*l*p-a*b*p-d*l*m+a*u*m,O=v*u*c-d*b*c-v*l*f+a*b*f+d*l*g-a*u*g,N=e*R+n*P+s*E+r*O;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/N;return t[0]=R*C,t[1]=(b*f*r-u*g*r-b*s*p+n*g*p+u*s*m-n*f*m)*C,t[2]=(l*g*r-b*c*r+b*s*h-n*g*h-l*s*m+n*c*m)*C,t[3]=(u*c*r-l*f*r-u*s*h+n*f*h+l*s*p-n*c*p)*C,t[4]=P*C,t[5]=(d*g*r-v*f*r+v*s*p-e*g*p-d*s*m+e*f*m)*C,t[6]=(v*c*r-a*g*r-v*s*h+e*g*h+a*s*m-e*c*m)*C,t[7]=(a*f*r-d*c*r+d*s*h-e*f*h-a*s*p+e*c*p)*C,t[8]=E*C,t[9]=(v*u*r-d*b*r-v*n*p+e*b*p+d*n*m-e*u*m)*C,t[10]=(a*b*r-v*l*r+v*n*h-e*b*h-a*n*m+e*l*m)*C,t[11]=(d*l*r-a*u*r-d*n*h+e*u*h+a*n*p-e*l*p)*C,t[12]=O*C,t[13]=(d*b*s-v*u*s+v*n*f-e*b*f-d*n*g+e*u*g)*C,t[14]=(v*l*s-a*b*s-v*n*c+e*b*c+a*n*g-e*l*g)*C,t[15]=(a*u*s-d*l*s+d*n*c-e*u*c-a*n*f+e*l*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,h=r*a,d=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,d*l+n,d*c-s*a,0,h*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,h=r+r,d=a+a,u=l+l,f=r*h,p=r*d,v=r*u,b=a*d,g=a*u,m=l*u,R=c*h,P=c*d,E=c*u,O=n.x,N=n.y,C=n.z;return s[0]=(1-(b+m))*O,s[1]=(p+E)*O,s[2]=(v-P)*O,s[3]=0,s[4]=(p-E)*N,s[5]=(1-(f+m))*N,s[6]=(g+R)*N,s[7]=0,s[8]=(v+P)*C,s[9]=(g-R)*C,s[10]=(1-(f+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Mr.set(s[0],s[1],s[2]).length();const a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);const h=1/r,d=1/a,u=1/l;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=d,xi.elements[5]*=d,xi.elements[6]*=d,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=r,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,a,l=ji){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,v;if(l===ji)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===tl)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ji){const c=this.elements,h=1/(e-t),d=1/(n-s),u=1/(a-r),f=(e+t)*h,p=(n+s)*d;let v,b;if(l===ji)v=(a+r)*u,b=-2*u;else if(l===tl)v=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mr=new F,xi=new en,Dm=new F(0,0,0),Lm=new F(1,1,1),us=new F,ca=new F,ni=new F,Jd=new en,jd=new Wo;class ki{constructor(t=0,e=0,n=0,s=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Im=0;const Qd=new F,yr=new Wo,Vi=new en,ha=new F,po=new F,Um=new F,Nm=new Wo,tu=new F(1,0,0),eu=new F(0,1,0),nu=new F(0,0,1),iu={type:"added"},Fm={type:"removed"},Sr={type:"childadded",child:null},Ol={type:"childremoved",child:null};class En extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const t=new F,e=new ki,n=new Wo,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new en},normalMatrix:{value:new be}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qd.copy(t).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(po,ha,this.up):Vi.lookAt(ha,po,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Vi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fm),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,Um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){const l=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){const c=[];for(const h in l){const d=l[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}En.DEFAULT_UP=new F(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new F,Wi=new F,zl=new F,Xi=new F,br=new F,wr=new F,su=new F,Bl=new F,Hl=new F,Gl=new F,Vl=new tn,Wl=new tn,Xl=new tn;class ai{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),Wi.subVectors(n,e),zl.subVectors(t,e);const a=Mi.dot(Mi),l=Mi.dot(Wi),c=Mi.dot(zl),h=Wi.dot(Wi),d=Wi.dot(zl),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(h*c-l*d)*f,v=(a*d-l*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(l,Xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Vl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,n),Xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Wl,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),Wi.subVectors(t,e),Mi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,l;br.subVectors(s,n),wr.subVectors(r,n),Bl.subVectors(t,n);const c=br.dot(Bl),h=wr.dot(Bl);if(c<=0&&h<=0)return e.copy(n);Hl.subVectors(t,s);const d=br.dot(Hl),u=wr.dot(Hl);if(d>=0&&u<=d)return e.copy(s);const f=c*u-d*h;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(br,a);Gl.subVectors(t,r);const p=br.dot(Gl),v=wr.dot(Gl);if(v>=0&&p<=v)return e.copy(r);const b=p*h-c*v;if(b<=0&&h>=0&&v<=0)return l=h/(h-v),e.copy(n).addScaledVector(wr,l);const g=d*v-p*u;if(g<=0&&u-d>=0&&p-v>=0)return su.subVectors(r,s),l=(u-d)/(u-d+(p-v)),e.copy(s).addScaledVector(su,l);const m=1/(g+b+f);return a=b*m,l=f*m,e.copy(n).addScaledVector(br,a).addScaledVector(wr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},da={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=Uh(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ql(a,r,t+1/3),this.g=ql(a,r,t),this.b=ql(a,r,t-1/3)}return Ye.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Ye.fromWorkingColorSpace(Wn.copy(this),t),Math.round(Te(Wn.r*255,0,255))*65536+Math.round(Te(Wn.g*255,0,255))*256+Math.round(Te(Wn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Wn.copy(this),e);const n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let c,h;const d=(l+a)/2;if(l===a)c=0,h=0;else{const u=a-l;switch(h=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=sn){Ye.fromWorkingColorSpace(Wn.copy(this),t);const e=Wn.r,n=Wn.g,s=Wn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(da);const n=Co(fs.h,da.h,e),s=Co(fs.s,da.s,e),r=Co(fs.l,da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new ne;ne.NAMES=Nf;let km=0;class Rs extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=zr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Dc,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zr&&(n.blending=this.blending),this.side!==Es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==Gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class We extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const wn=new F,ua=new ht;let Om=0;class ei{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ua.fromBufferAttribute(this,e),ua.applyMatrix3(t),this.setXY(e,ua.x,ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ph&&(t.usage=this.usage),t}}class Ff extends ei{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kf extends ei{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Fe extends ei{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zm=0;const ui=new en,Yl=new En,Er=new F,ii=new jr,mo=new jr,Nn=new F;class mn extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?kf:Ff)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];mo.setFromBufferAttribute(l),this.morphTargetsRelative?(Nn.addVectors(ii.min,mo.min),ii.expandByPoint(Nn),Nn.addVectors(ii.max,mo.max),ii.expandByPoint(Nn)):(ii.expandByPoint(mo.min),ii.expandByPoint(mo.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Nn));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)Nn.fromBufferAttribute(l,h),c&&(Er.fromBufferAttribute(t,h),Nn.add(Er)),s=Math.max(s,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ei(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let U=0;U<n.count;U++)l[U]=new F,c[U]=new F;const h=new F,d=new F,u=new F,f=new ht,p=new ht,v=new ht,b=new F,g=new F;function m(U,A,T){h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,T),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(b.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),l[U].add(b),l[A].add(b),l[T].add(b),c[U].add(g),c[A].add(g),c[T].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let U=0,A=R.length;U<A;++U){const T=R[U],k=T.start,it=T.count;for(let tt=k,ut=k+it;tt<ut;tt+=3)m(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const P=new F,E=new F,O=new F,N=new F;function C(U){O.fromBufferAttribute(s,U),N.copy(O);const A=l[U];P.copy(A),P.sub(O.multiplyScalar(O.dot(A))).normalize(),E.crossVectors(N,A);const k=E.dot(c[U])<0?-1:1;a.setXYZW(U,P.x,P.y,P.z,k)}for(let U=0,A=R.length;U<A;++U){const T=R[U],k=T.start,it=T.count;for(let tt=k,ut=k+it;tt<ut;tt+=3)C(t.getX(tt+0)),C(t.getX(tt+1)),C(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,l=new F,c=new F,h=new F,d=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){const v=t.getX(f+0),b=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,g),l.add(d),c.add(d),h.add(d),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Nn.fromBufferAttribute(t,e),Nn.normalize(),t.setXYZ(e,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(l,c){const h=l.array,d=l.itemSize,u=l.normalized,f=new h.constructor(c.length*d);let p=0,v=0;for(let b=0,g=c.length;b<g;b++){l.isInterleavedBufferAttribute?p=c[b]*l.data.stride+l.offset:p=c[b]*d;for(let m=0;m<d;m++)f[v++]=h[p++]}return new ei(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new mn,n=this.index.array,s=this.attributes;for(const l in s){const c=s[l],h=t(c,n);e.setAttribute(l,h)}const r=this.morphAttributes;for(const l in r){const c=[],h=r[l];for(let d=0,u=h.length;d<u;d++){const f=h[d],p=t(f,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let u=0,f=h.length;u<f;u++){const p=h[u];d.push(p.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(e))}const r=t.morphAttributes;for(const h in r){const d=[],u=r[h];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,d=a.length;h<d;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new en,Ns=new dl,fa=new Xo,ou=new F,pa=new F,ma=new F,ga=new F,Zl=new F,_a=new F,au=new F,va=new F;class ot extends En{constructor(t=new mn,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){_a.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const d=l[c],u=r[c];d!==0&&(Zl.fromBufferAttribute(u,t),a?_a.addScaledVector(Zl,d):_a.addScaledVector(Zl.sub(e),d))}e.add(_a)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(fa.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(fa,ou)===null||Ns.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(ru.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,b=f.length;v<b;v++){const g=f[v],m=a[g.materialIndex],R=Math.max(g.start,p.start),P=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=R,O=P;E<O;E+=3){const N=l.getX(E),C=l.getX(E+1),U=l.getX(E+2);s=xa(this,m,t,n,h,d,u,N,C,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let g=v,m=b;g<m;g+=3){const R=l.getX(g),P=l.getX(g+1),E=l.getX(g+2);s=xa(this,a,t,n,h,d,u,R,P,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,b=f.length;v<b;v++){const g=f[v],m=a[g.materialIndex],R=Math.max(g.start,p.start),P=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=R,O=P;E<O;E+=3){const N=E,C=E+1,U=E+2;s=xa(this,m,t,n,h,d,u,N,C,U),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=v,m=b;g<m;g+=3){const R=g,P=g+1,E=g+2;s=xa(this,a,t,n,h,d,u,R,P,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Bm(i,t,e,n,s,r,a,l){let c;if(t.side===Yn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Es,l),c===null)return null;va.copy(l),va.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(va);return h<e.near||h>e.far?null:{distance:h,point:va.clone(),object:i}}function xa(i,t,e,n,s,r,a,l,c,h){i.getVertexPosition(l,pa),i.getVertexPosition(c,ma),i.getVertexPosition(h,ga);const d=Bm(i,t,e,n,pa,ma,ga,au);if(d){const u=new F;ai.getBarycoord(au,pa,ma,ga,u),s&&(d.uv=ai.getInterpolatedAttribute(s,l,c,h,u,new ht)),r&&(d.uv1=ai.getInterpolatedAttribute(r,l,c,h,u,new ht)),a&&(d.normal=ai.getInterpolatedAttribute(a,l,c,h,u,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:l,b:c,c:h,normal:new F,materialIndex:0};ai.getNormal(pa,ma,ga,f.normal),d.face=f,d.barycoord=u}return d}class rr extends mn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],d=[],u=[];let f=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(u,2));function v(b,g,m,R,P,E,O,N,C,U,A){const T=E/C,k=O/U,it=E/2,tt=O/2,ut=N/2,pt=C+1,ft=U+1;let yt=0,lt=0;const Ot=new F;for(let Wt=0;Wt<ft;Wt++){const Jt=Wt*k-tt;for(let Ht=0;Ht<pt;Ht++){const ve=Ht*T-it;Ot[b]=ve*R,Ot[g]=Jt*P,Ot[m]=ut,h.push(Ot.x,Ot.y,Ot.z),Ot[b]=0,Ot[g]=0,Ot[m]=N>0?1:-1,d.push(Ot.x,Ot.y,Ot.z),u.push(Ht/C),u.push(1-Wt/U),yt+=1}}for(let Wt=0;Wt<U;Wt++)for(let Jt=0;Jt<C;Jt++){const Ht=f+Jt+pt*Wt,ve=f+Jt+pt*(Wt+1),j=f+(Jt+1)+pt*(Wt+1),Rt=f+(Jt+1)+pt*Wt;c.push(Ht,ve,Rt),c.push(ve,j,Rt),lt+=6}l.addGroup(p,lt,A),p+=lt,f+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Jn(i){const t={};for(let e=0;e<i.length;e++){const n=Zr(i[e]);for(const s in n)t[s]=n[s]}return t}function Hm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Of(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}const Gm={clone:Zr,merge:Jn};var Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ts extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=Hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zf extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new F,lu=new ht,cu=new ht;class oi extends zf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Tr=-90,Ar=1;class Xm extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new oi(Tr,Ar,t,e);s.layers=this.layers,this.add(s);const r=new oi(Tr,Ar,t,e);r.layers=this.layers,this.add(r);const a=new oi(Tr,Ar,t,e);a.layers=this.layers,this.add(a);const l=new oi(Tr,Ar,t,e);l.layers=this.layers,this.add(l);const c=new oi(Tr,Ar,t,e);c.layers=this.layers,this.add(c);const h=new oi(Tr,Ar,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(const h of e)this.remove(h);if(t===ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,h,d]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Bf extends Zn{constructor(t=[],e=Xr,n,s,r,a,l,c,h,d){super(t,e,n,s,r,a,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qm extends ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new Ts({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Ss});r.uniforms.tEquirect.value=e;const a=new ot(s,r),l=e.minFilter;return e.minFilter===Zs&&(e.minFilter=Fn),new Xm(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class se extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ym={type:"move"};class $l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const b of t.hand.values()){const g=e.getJointPose(b,n),m=this._getHandJoint(h,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,v=.005;h.inputState.pinching&&f>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class kh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new kh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zm extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $m{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kn=new F;class el{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new el(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oh extends Rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cr;const go=new F,Rr=new F,Pr=new F,Dr=new ht,_o=new ht,Hf=new en,Ma=new F,vo=new F,ya=new F,hu=new ht,Kl=new ht,du=new ht;class ul extends En{constructor(t=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new mn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $m(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new el(n,3,0,!1)),Cr.setAttribute("uv",new el(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Pr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Sa(Ma.set(-.5,-.5,0),Pr,a,Rr,s,r),Sa(vo.set(.5,-.5,0),Pr,a,Rr,s,r),Sa(ya.set(.5,.5,0),Pr,a,Rr,s,r),hu.set(0,0),Kl.set(1,0),du.set(1,1);let l=t.ray.intersectTriangle(Ma,vo,ya,!1,go);if(l===null&&(Sa(vo.set(-.5,.5,0),Pr,a,Rr,s,r),Kl.set(0,1),l=t.ray.intersectTriangle(Ma,ya,vo,!1,go),l===null))return;const c=t.ray.origin.distanceTo(go);c<t.near||c>t.far||e.push({distance:c,point:go.clone(),uv:ai.getInterpolation(go,Ma,vo,ya,hu,Kl,du,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sa(i,t,e,n,s,r){Dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*Dr.x-s*Dr.y,_o.y=s*Dr.x+r*Dr.y):_o.copy(Dr),i.copy(t),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Hf)}const Jl=new F,Km=new F,Jm=new be;class Bs{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jl.subVectors(n,e).cross(Km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jm.getNormalMatrix(t),s=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new Xo,ba=new F;class zh{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,a=new Bs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ji){const n=this.planes,s=t.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],v=s[9],b=s[10],g=s[11],m=s[12],R=s[13],P=s[14],E=s[15];if(n[0].setComponents(c-r,f-h,g-p,E-m).normalize(),n[1].setComponents(c+r,f+h,g+p,E+m).normalize(),n[2].setComponents(c+a,f+d,g+v,E+R).normalize(),n[3].setComponents(c-a,f-d,g-v,E-R).normalize(),n[4].setComponents(c-l,f-u,g-b,E-P).normalize(),e===ji)n[5].setComponents(c+l,f+u,g+b,E+P).normalize();else if(e===tl)n[5].setComponents(l,u,b,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bh extends Rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const nl=new F,il=new F,uu=new en,xo=new dl,wa=new Xo,jl=new F,fu=new F;class Gf extends En{constructor(t=new mn,e=new Bh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)nl.fromBufferAttribute(e,s-1),il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;uu.copy(s).invert(),xo.copy(t.ray).applyMatrix4(uu);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let b=p,g=v-1;b<g;b+=h){const m=d.getX(b),R=d.getX(b+1),P=Ea(this,t,xo,c,m,R,b);P&&e.push(P)}if(this.isLineLoop){const b=d.getX(v-1),g=d.getX(p),m=Ea(this,t,xo,c,b,g,v-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let b=p,g=v-1;b<g;b+=h){const m=Ea(this,t,xo,c,b,b+1,b);m&&e.push(m)}if(this.isLineLoop){const b=Ea(this,t,xo,c,v-1,p,v-1);b&&e.push(b)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Ea(i,t,e,n,s,r,a){const l=i.geometry.attributes.position;if(nl.fromBufferAttribute(l,s),il.fromBufferAttribute(l,r),e.distanceSqToSegment(nl,il,jl,fu)>n)return;jl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(jl);if(!(h<t.near||h>t.far))return{distance:h,point:fu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const pu=new F,mu=new F;class jm extends Gf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pu.fromBufferAttribute(e,s),mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pu.distanceTo(mu);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qm extends Gf{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class sl extends Rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gu=new en,mh=new dl,Ta=new Xo,Aa=new F;class gh extends En{constructor(t=new mn,e=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;gu.copy(s).invert(),mh.copy(t.ray).applyMatrix4(gu);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,b=p;v<b;v++){const g=h.getX(v);Aa.fromBufferAttribute(u,g),_u(Aa,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,b=p;v<b;v++)Aa.fromBufferAttribute(u,v),_u(Aa,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function _u(i,t,e,n,s,r,a){const l=mh.distanceSqToPoint(i);if(l<e){const c=new F;mh.closestPointToPoint(i,c),c.applyMatrix4(n);const h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class $s extends Zn{constructor(t,e,n,s,r,a,l,c,h){super(t,e,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vf extends Zn{constructor(t,e,n=nr,s,r,a,l=Ci,c=Ci,h,d=Uo){if(d!==Uo&&d!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,l,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new ht:new F);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],a=[],l=new F,c=new en;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new F)}r[0]=new F,a[0]=new F;let h=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const v=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hh extends Oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*d-p*u+this.aX,h=f*u+p*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tg extends Hh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Gh(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,h){s(a,l,h*(l-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,h,d,u){let f=(a-r)/h-(l-r)/(h+d)+(l-a)/d,p=(l-a)/d-(c-a)/(d+u)+(c-l)/u;f*=d,p*=d,s(a,l,f,p)},calc:function(r){const a=r*r,l=a*r;return i+t*r+e*a+n*l}}}const Ca=new F,Ql=new Gh,tc=new Gh,ec=new Gh;class eg extends Oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,d;this.closed||l>0?h=s[(l-1)%r]:(Ca.subVectors(s[0],s[1]).add(s[0]),h=Ca);const u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(h.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);b<1e-4&&(b=1),v<1e-4&&(v=b),g<1e-4&&(g=b),Ql.initNonuniformCatmullRom(h.x,u.x,f.x,d.x,v,b,g),tc.initNonuniformCatmullRom(h.y,u.y,f.y,d.y,v,b,g),ec.initNonuniformCatmullRom(h.z,u.z,f.z,d.z,v,b,g)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(h.x,u.x,f.x,d.x,this.tension),tc.initCatmullRom(h.y,u.y,f.y,d.y,this.tension),ec.initCatmullRom(h.z,u.z,f.z,d.z,this.tension));return n.set(Ql.calc(c),tc.calc(c),ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function ng(i,t){const e=1-i;return e*e*t}function ig(i,t){return 2*(1-i)*i*t}function sg(i,t){return i*i*t}function Ro(i,t,e,n){return ng(i,t)+ig(i,e)+sg(i,n)}function rg(i,t){const e=1-i;return e*e*e*t}function og(i,t){const e=1-i;return 3*e*e*i*t}function ag(i,t){return 3*(1-i)*i*i*t}function lg(i,t){return i*i*i*t}function Po(i,t,e,n,s){return rg(i,t)+og(i,e)+ag(i,n)+lg(i,s)}class Wf extends Oi{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Po(t,s.x,r.x,a.x,l.x),Po(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cg extends Oi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Po(t,s.x,r.x,a.x,l.x),Po(t,s.y,r.y,a.y,l.y),Po(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xf extends Oi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hg extends Oi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends Oi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ro(t,s.x,r.x,a.x),Ro(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dg extends Oi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ro(t,s.x,r.x,a.x),Ro(t,s.y,r.y,a.y),Ro(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],h=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vu(l,c.x,h.x,d.x,u.x),vu(l,c.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var _h=Object.freeze({__proto__:null,ArcCurve:tg,CatmullRomCurve3:eg,CubicBezierCurve:Wf,CubicBezierCurve3:cg,EllipseCurve:Hh,LineCurve:Xf,LineCurve3:hg,QuadraticBezierCurve:qf,QuadraticBezierCurve3:dg,SplineCurve:Yf});class ug extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,l=this.curves[r],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){const d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _h[s.type]().fromJSON(s))}return this}}class vh extends ug{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xf(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new qf(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const l=new Wf(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){const h=new Hh(t,e,n,s,r,a,l,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vs extends mn{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);const r=[],a=[],l=[],c=[],h=[],d=1/e,u=new F,f=new ht,p=new F,v=new F,b=new F;let g=0,m=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:g=t[R+1].x-t[R].x,m=t[R+1].y-t[R].y,p.x=m*1,p.y=-g,p.z=m*0,b.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(b.x,b.y,b.z);break;default:g=t[R+1].x-t[R].x,m=t[R+1].y-t[R].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),c.push(p.x,p.y,p.z),b.copy(v)}for(let R=0;R<=e;R++){const P=n+R*d*s,E=Math.sin(P),O=Math.cos(P);for(let N=0;N<=t.length-1;N++){u.x=t[N].x*E,u.y=t[N].y,u.z=t[N].x*O,a.push(u.x,u.y,u.z),f.x=R/e,f.y=N/(t.length-1),l.push(f.x,f.y);const C=c[3*N+0]*E,U=c[3*N+1],A=c[3*N+0]*O;h.push(C,U,A)}}for(let R=0;R<e;R++)for(let P=0;P<t.length-1;P++){const E=P+R*t.length,O=E,N=E+t.length,C=E+t.length+1,U=E+1;r.push(O,N,U),r.push(C,U,N)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2)),this.setAttribute("normal",new Fe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.points,t.segments,t.phiStart,t.phiLength)}}class rl extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],c=[],h=new F,d=new ht;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zn extends mn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let v=0;const b=[],g=n/2;let m=0;R(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function R(){const E=new F,O=new F;let N=0;const C=(e-t)/n;for(let U=0;U<=r;U++){const A=[],T=U/r,k=T*(e-t)+t;for(let it=0;it<=s;it++){const tt=it/s,ut=tt*c+l,pt=Math.sin(ut),ft=Math.cos(ut);O.x=k*pt,O.y=-T*n+g,O.z=k*ft,u.push(O.x,O.y,O.z),E.set(pt,C,ft).normalize(),f.push(E.x,E.y,E.z),p.push(tt,1-T),A.push(v++)}b.push(A)}for(let U=0;U<s;U++)for(let A=0;A<r;A++){const T=b[A][U],k=b[A+1][U],it=b[A+1][U+1],tt=b[A][U+1];(t>0||A!==0)&&(d.push(T,k,tt),N+=3),(e>0||A!==r-1)&&(d.push(k,it,tt),N+=3)}h.addGroup(m,N,0),m+=N}function P(E){const O=v,N=new ht,C=new F;let U=0;const A=E===!0?t:e,T=E===!0?1:-1;for(let it=1;it<=s;it++)u.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),v++;const k=v;for(let it=0;it<=s;it++){const ut=it/s*c+l,pt=Math.cos(ut),ft=Math.sin(ut);C.x=A*ft,C.y=g*T,C.z=A*pt,u.push(C.x,C.y,C.z),f.push(0,T,0),N.x=pt*.5+.5,N.y=ft*.5*T+.5,p.push(N.x,N.y),v++}for(let it=0;it<s;it++){const tt=O+it,ut=k+it;E===!0?d.push(ut,ut+1,tt):d.push(ut+1,ut,tt),U+=3}h.addGroup(m,U,E===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Di extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new Di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vh extends mn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];l(s),h(n),d(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(R){const P=new F,E=new F,O=new F;for(let N=0;N<e.length;N+=3)p(e[N+0],P),p(e[N+1],E),p(e[N+2],O),c(P,E,O,R)}function c(R,P,E,O){const N=O+1,C=[];for(let U=0;U<=N;U++){C[U]=[];const A=R.clone().lerp(E,U/N),T=P.clone().lerp(E,U/N),k=N-U;for(let it=0;it<=k;it++)it===0&&U===N?C[U][it]=A:C[U][it]=A.clone().lerp(T,it/k)}for(let U=0;U<N;U++)for(let A=0;A<2*(N-U)-1;A++){const T=Math.floor(A/2);A%2===0?(f(C[U][T+1]),f(C[U+1][T]),f(C[U][T])):(f(C[U][T+1]),f(C[U+1][T+1]),f(C[U+1][T]))}}function h(R){const P=new F;for(let E=0;E<r.length;E+=3)P.x=r[E+0],P.y=r[E+1],P.z=r[E+2],P.normalize().multiplyScalar(R),r[E+0]=P.x,r[E+1]=P.y,r[E+2]=P.z}function d(){const R=new F;for(let P=0;P<r.length;P+=3){R.x=r[P+0],R.y=r[P+1],R.z=r[P+2];const E=g(R)/2/Math.PI+.5,O=m(R)/Math.PI+.5;a.push(E,1-O)}v(),u()}function u(){for(let R=0;R<a.length;R+=6){const P=a[R+0],E=a[R+2],O=a[R+4],N=Math.max(P,E,O),C=Math.min(P,E,O);N>.9&&C<.1&&(P<.2&&(a[R+0]+=1),E<.2&&(a[R+2]+=1),O<.2&&(a[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function p(R,P){const E=R*3;P.x=t[E+0],P.y=t[E+1],P.z=t[E+2]}function v(){const R=new F,P=new F,E=new F,O=new F,N=new ht,C=new ht,U=new ht;for(let A=0,T=0;A<r.length;A+=9,T+=6){R.set(r[A+0],r[A+1],r[A+2]),P.set(r[A+3],r[A+4],r[A+5]),E.set(r[A+6],r[A+7],r[A+8]),N.set(a[T+0],a[T+1]),C.set(a[T+2],a[T+3]),U.set(a[T+4],a[T+5]),O.copy(R).add(P).add(E).divideScalar(3);const k=g(O);b(N,T+0,R,k),b(C,T+2,P,k),b(U,T+4,E,k)}}function b(R,P,E,O){O<0&&R.x===1&&(a[P]=R.x-1),E.x===0&&E.z===0&&(a[P]=O/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vh(t.vertices,t.indices,t.radius,t.details)}}class ri extends Vh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ri(t.radius,t.detail)}}const Ra=new F,Pa=new F,nc=new F,Da=new ai;class Zf extends mn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Br*e),a=t.getIndex(),l=t.getAttribute("position"),c=a?a.count:l.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),f={},p=[];for(let v=0;v<c;v+=3){a?(h[0]=a.getX(v),h[1]=a.getX(v+1),h[2]=a.getX(v+2)):(h[0]=v,h[1]=v+1,h[2]=v+2);const{a:b,b:g,c:m}=Da;if(b.fromBufferAttribute(l,h[0]),g.fromBufferAttribute(l,h[1]),m.fromBufferAttribute(l,h[2]),Da.getNormal(nc),u[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let R=0;R<3;R++){const P=(R+1)%3,E=u[R],O=u[P],N=Da[d[R]],C=Da[d[P]],U=`${E}_${O}`,A=`${O}_${E}`;A in f&&f[A]?(nc.dot(f[A].normal)<=r&&(p.push(N.x,N.y,N.z),p.push(C.x,C.y,C.z)),f[A]=null):U in f||(f[U]={index0:h[R],index1:h[P],normal:nc.clone()})}}for(const v in f)if(f[v]){const{index0:b,index1:g}=f[v];Ra.fromBufferAttribute(l,b),Pa.fromBufferAttribute(l,g),p.push(Ra.x,Ra.y,Ra.z),p.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new Fe(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ws extends vh{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vh().fromJSON(s))}return this}}function fg(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=$f(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let l,c,h;if(n&&(r=vg(i,t,r,e)),i.length>80*e){l=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const p=i[f],v=i[f+1];p<l&&(l=p),v<c&&(c=v),p>d&&(d=p),v>u&&(u=v)}h=Math.max(d-l,u-c),h=h!==0?32767/h:0}return Oo(r,a,e,l,c,h,0),a}function $f(i,t,e,n,s){let r;if(s===Rg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xu(a/n|0,i[a],i[a+1],r);return r&&$r(r,r.next)&&(Bo(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||pn(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Oo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&bg(i,n,s,r);let l=i;for(;i.prev!==i.next;){const c=i.prev,h=i.next;if(r?mg(i,n,s,r):pg(i)){t.push(c.i,i.i,h.i),Bo(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=gg(sr(i),t),Oo(i,t,e,n,s,r,2)):a===2&&_g(i,t,e,n,s,r):Oo(sr(i),t,e,n,s,r,1);break}}}function pg(i){const t=i.prev,e=i,n=i.next;if(pn(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,h=n.y,d=Math.min(s,r,a),u=Math.min(l,c,h),f=Math.max(s,r,a),p=Math.max(l,c,h);let v=n.next;for(;v!==t;){if(v.x>=d&&v.x<=f&&v.y>=u&&v.y<=p&&bo(s,l,r,c,a,h,v.x,v.y)&&pn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function mg(i,t,e,n){const s=i.prev,r=i,a=i.next;if(pn(s,r,a)>=0)return!1;const l=s.x,c=r.x,h=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(l,c,h),v=Math.min(d,u,f),b=Math.max(l,c,h),g=Math.max(d,u,f),m=xh(p,v,t,e,n),R=xh(b,g,t,e,n);let P=i.prevZ,E=i.nextZ;for(;P&&P.z>=m&&E&&E.z<=R;){if(P.x>=p&&P.x<=b&&P.y>=v&&P.y<=g&&P!==s&&P!==a&&bo(l,d,c,u,h,f,P.x,P.y)&&pn(P.prev,P,P.next)>=0||(P=P.prevZ,E.x>=p&&E.x<=b&&E.y>=v&&E.y<=g&&E!==s&&E!==a&&bo(l,d,c,u,h,f,E.x,E.y)&&pn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;P&&P.z>=m;){if(P.x>=p&&P.x<=b&&P.y>=v&&P.y<=g&&P!==s&&P!==a&&bo(l,d,c,u,h,f,P.x,P.y)&&pn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;E&&E.z<=R;){if(E.x>=p&&E.x<=b&&E.y>=v&&E.y<=g&&E!==s&&E!==a&&bo(l,d,c,u,h,f,E.x,E.y)&&pn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function gg(i,t){let e=i;do{const n=e.prev,s=e.next.next;!$r(n,s)&&Jf(n,e,e.next,s)&&zo(n,s)&&zo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function _g(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Tg(a,l)){let c=jf(a,l);a=sr(a,a.next),c=sr(c,c.next),Oo(a,t,e,n,s,r,0),Oo(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function vg(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=$f(i,l,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Eg(h))}s.sort(xg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function xg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){const e=yg(i,t);if(!e)return t;const n=jf(e,i);return sr(n,n.next),sr(e,e.next)}function yg(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if($r(i,e))return e;do{if($r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const l=a,c=a.x,h=a.y;let d=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kf(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);zo(e,i)&&(u<d||u===d&&(e.x>a.x||e.x===a.x&&Sg(a,e)))&&(a=e,d=u)}e=e.next}while(e!==l);return a}function Sg(i,t){return pn(i.prev,i,t.prev)<0&&pn(t.next,i,i.next)<0}function bg(i,t,e,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kf(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function bo(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Kf(i,t,e,n,s,r,a,l)}function Tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ag(i,t)&&(zo(i,t)&&zo(t,i)&&Cg(i,t)&&(pn(i.prev,i,t.prev)||pn(i,t.prev,t))||$r(i,t)&&pn(i.prev,i,i.next)>0&&pn(t.prev,t,t.next)>0)}function pn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function Jf(i,t,e,n){const s=Ia(pn(i,t,e)),r=Ia(pn(i,t,n)),a=Ia(pn(e,n,i)),l=Ia(pn(e,n,t));return!!(s!==r&&a!==l||s===0&&La(i,e,t)||r===0&&La(i,n,t)||a===0&&La(e,i,n)||l===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ia(i){return i>0?1:i<0?-1:0}function Ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zo(i,t){return pn(i.prev,i,i.next)<0?pn(i,t,i.next)>=0&&pn(i,i.prev,t)>=0:pn(i,t,i.prev)<0||pn(i,i.next,t)<0}function Cg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jf(i,t){const e=Mh(i.i,i.x,i.y),n=Mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xu(i,t,e,n){const s=Mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Pg{static triangulate(t,e,n=2){return fg(t,e,n)}}class ws{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mu(t),yu(n,t);let a=t.length;e.forEach(Mu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,yu(n,e[c]);const l=Pg.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}}function Mu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Nr extends mn{constructor(t=new Ws([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];a(h)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(l){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Dg;let P,E=!1,O,N,C,U;m&&(P=m.getSpacedPoints(d),E=!0,f=!1,O=m.computeFrenetFrames(d,!1),N=new F,C=new F,U=new F),f||(g=0,p=0,v=0,b=0);const A=l.extractPoints(h);let T=A.shape;const k=A.holes;if(!ws.isClockWise(T)){T=T.reverse();for(let mt=0,Mt=k.length;mt<Mt;mt++){const ct=k[mt];ws.isClockWise(ct)&&(k[mt]=ct.reverse())}}function tt(mt){const ct=10000000000000001e-36;let Et=mt[0];for(let gt=1;gt<=mt.length;gt++){const D=gt%mt.length,_=mt[D],o=_.x-Et.x,w=_.y-Et.y,S=o*o+w*w,L=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(Et.x),Math.abs(Et.y)),V=ct*L*L;if(S<=V){mt.splice(D,1),gt--;continue}Et=_}}tt(T),k.forEach(tt);const ut=k.length,pt=T;for(let mt=0;mt<ut;mt++){const Mt=k[mt];T=T.concat(Mt)}function ft(mt,Mt,ct){return Mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Mt,ct)}const yt=T.length;function lt(mt,Mt,ct){let Et,gt,D;const _=mt.x-Mt.x,o=mt.y-Mt.y,w=ct.x-mt.x,S=ct.y-mt.y,L=_*_+o*o,V=_*S-o*w;if(Math.abs(V)>Number.EPSILON){const z=Math.sqrt(L),Q=Math.sqrt(w*w+S*S),Tt=Mt.x-o/z,J=Mt.y+_/z,St=ct.x-S/Q,Ct=ct.y+w/Q,Pt=((St-Tt)*S-(Ct-J)*w)/(_*S-o*w);Et=Tt+_*Pt-mt.x,gt=J+o*Pt-mt.y;const kt=Et*Et+gt*gt;if(kt<=2)return new ht(Et,gt);D=Math.sqrt(kt/2)}else{let z=!1;_>Number.EPSILON?w>Number.EPSILON&&(z=!0):_<-Number.EPSILON?w<-Number.EPSILON&&(z=!0):Math.sign(o)===Math.sign(S)&&(z=!0),z?(Et=-o,gt=_,D=Math.sqrt(L)):(Et=_,gt=o,D=Math.sqrt(L/2))}return new ht(Et/D,gt/D)}const Ot=[];for(let mt=0,Mt=pt.length,ct=Mt-1,Et=mt+1;mt<Mt;mt++,ct++,Et++)ct===Mt&&(ct=0),Et===Mt&&(Et=0),Ot[mt]=lt(pt[mt],pt[ct],pt[Et]);const Wt=[];let Jt,Ht=Ot.concat();for(let mt=0,Mt=ut;mt<Mt;mt++){const ct=k[mt];Jt=[];for(let Et=0,gt=ct.length,D=gt-1,_=Et+1;Et<gt;Et++,D++,_++)D===gt&&(D=0),_===gt&&(_=0),Jt[Et]=lt(ct[Et],ct[D],ct[_]);Wt.push(Jt),Ht=Ht.concat(Jt)}const ve=[],j=[];for(let mt=0;mt<g;mt++){const Mt=mt/g,ct=p*Math.cos(Mt*Math.PI/2),Et=v*Math.sin(Mt*Math.PI/2)+b;for(let gt=0,D=pt.length;gt<D;gt++){const _=ft(pt[gt],Ot[gt],Et);Re(_.x,_.y,-ct),Mt==0&&ve.push(_)}for(let gt=0,D=ut;gt<D;gt++){const _=k[gt];Jt=Wt[gt];const o=[];for(let w=0,S=_.length;w<S;w++){const L=ft(_[w],Jt[w],Et);Re(L.x,L.y,-ct),Mt==0&&o.push(L)}Mt==0&&j.push(o)}}const Rt=ws.triangulateShape(ve,j),Zt=Rt.length,zt=v+b;for(let mt=0;mt<yt;mt++){const Mt=f?ft(T[mt],Ht[mt],zt):T[mt];E?(C.copy(O.normals[0]).multiplyScalar(Mt.x),N.copy(O.binormals[0]).multiplyScalar(Mt.y),U.copy(P[0]).add(C).add(N),Re(U.x,U.y,U.z)):Re(Mt.x,Mt.y,0)}for(let mt=1;mt<=d;mt++)for(let Mt=0;Mt<yt;Mt++){const ct=f?ft(T[Mt],Ht[Mt],zt):T[Mt];E?(C.copy(O.normals[mt]).multiplyScalar(ct.x),N.copy(O.binormals[mt]).multiplyScalar(ct.y),U.copy(P[mt]).add(C).add(N),Re(U.x,U.y,U.z)):Re(ct.x,ct.y,u/d*mt)}for(let mt=g-1;mt>=0;mt--){const Mt=mt/g,ct=p*Math.cos(Mt*Math.PI/2),Et=v*Math.sin(Mt*Math.PI/2)+b;for(let gt=0,D=pt.length;gt<D;gt++){const _=ft(pt[gt],Ot[gt],Et);Re(_.x,_.y,u+ct)}for(let gt=0,D=k.length;gt<D;gt++){const _=k[gt];Jt=Wt[gt];for(let o=0,w=_.length;o<w;o++){const S=ft(_[o],Jt[o],Et);E?Re(S.x,S.y+P[d-1].y,P[d-1].x+ct):Re(S.x,S.y,u+ct)}}}le(),Ce();function le(){const mt=s.length/3;if(f){let Mt=0,ct=yt*Mt;for(let Et=0;Et<Zt;Et++){const gt=Rt[Et];He(gt[2]+ct,gt[1]+ct,gt[0]+ct)}Mt=d+g*2,ct=yt*Mt;for(let Et=0;Et<Zt;Et++){const gt=Rt[Et];He(gt[0]+ct,gt[1]+ct,gt[2]+ct)}}else{for(let Mt=0;Mt<Zt;Mt++){const ct=Rt[Mt];He(ct[2],ct[1],ct[0])}for(let Mt=0;Mt<Zt;Mt++){const ct=Rt[Mt];He(ct[0]+yt*d,ct[1]+yt*d,ct[2]+yt*d)}}n.addGroup(mt,s.length/3-mt,0)}function Ce(){const mt=s.length/3;let Mt=0;he(pt,Mt),Mt+=pt.length;for(let ct=0,Et=k.length;ct<Et;ct++){const gt=k[ct];he(gt,Mt),Mt+=gt.length}n.addGroup(mt,s.length/3-mt,1)}function he(mt,Mt){let ct=mt.length;for(;--ct>=0;){const Et=ct;let gt=ct-1;gt<0&&(gt=mt.length-1);for(let D=0,_=d+g*2;D<_;D++){const o=yt*D,w=yt*(D+1),S=Mt+Et+o,L=Mt+gt+o,V=Mt+gt+w,z=Mt+Et+w;ye(S,L,V,z)}}}function Re(mt,Mt,ct){c.push(mt),c.push(Mt),c.push(ct)}function He(mt,Mt,ct){G(mt),G(Mt),G(ct);const Et=s.length/3,gt=R.generateTopUV(n,s,Et-3,Et-2,Et-1);Pe(gt[0]),Pe(gt[1]),Pe(gt[2])}function ye(mt,Mt,ct,Et){G(mt),G(Mt),G(Et),G(Mt),G(ct),G(Et);const gt=s.length/3,D=R.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Pe(D[0]),Pe(D[1]),Pe(D[3]),Pe(D[1]),Pe(D[2]),Pe(D[3])}function G(mt){s.push(c[mt*3+0]),s.push(c[mt*3+1]),s.push(c[mt*3+2])}function Pe(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const l=e[t.shapes[r]];n.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _h[s.type]().fromJSON(s)),new Nr(n,t.options)}}const Dg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new ht(r,a),new ht(l,c),new ht(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],v=t[s*3+2],b=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(l-d)<Math.abs(a-h)?[new ht(a,1-c),new ht(h,1-u),new ht(f,1-v),new ht(b,1-m)]:[new ht(l,1-c),new ht(d,1-u),new ht(p,1-v),new ht(g,1-m)]}};function Lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class un extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,d=c+1,u=t/l,f=e/c,p=[],v=[],b=[],g=[];for(let m=0;m<d;m++){const R=m*f-a;for(let P=0;P<h;P++){const E=P*u-r;v.push(E,-R,0),b.push(0,0,1),g.push(P/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let R=0;R<l;R++){const P=R+h*m,E=R+h*(m+1),O=R+1+h*(m+1),N=R+1+h*m;p.push(P,E,N),p.push(E,O,N)}this.setIndex(p),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class qo extends mn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const l=[],c=[],h=[],d=[];let u=t;const f=(e-t)/s,p=new F,v=new ht;for(let b=0;b<=s;b++){for(let g=0;g<=n;g++){const m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,d.push(v.x,v.y)}u+=f}for(let b=0;b<s;b++){const g=b*(n+1);for(let m=0;m<n;m++){const R=m+g,P=R,E=R+n+1,O=R+n+2,N=R+1;l.push(P,E,N),l.push(E,O,N)}}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wh extends mn{constructor(t=new Ws([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let l=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(l,c,d),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function h(d){const u=s.length/3,f=d.extractPoints(e);let p=f.shape;const v=f.holes;ws.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=v.length;g<m;g++){const R=v[g];ws.isClockWise(R)===!0&&(v[g]=R.reverse())}const b=ws.triangulateShape(p,v);for(let g=0,m=v.length;g<m;g++){const R=v[g];p=p.concat(R)}for(let g=0,m=p.length;g<m;g++){const R=p[g];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let g=0,m=b.length;g<m;g++){const R=b[g],P=R[0]+u,E=R[1]+u,O=R[2]+u;n.push(P,E,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ig(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Wh(n,t.curveSegments)}}function Ig(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class je extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+l,Math.PI);let h=0;const d=[],u=new F,f=new F,p=[],v=[],b=[],g=[];for(let m=0;m<=n;m++){const R=[],P=m/n;let E=0;m===0&&a===0?E=.5/e:m===n&&c===Math.PI&&(E=-.5/e);for(let O=0;O<=e;O++){const N=O/e;u.x=-t*Math.cos(s+N*r)*Math.sin(a+P*l),u.y=t*Math.cos(a+P*l),u.z=t*Math.sin(s+N*r)*Math.sin(a+P*l),v.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(N+E,1-P),R.push(h++)}d.push(R)}for(let m=0;m<n;m++)for(let R=0;R<e;R++){const P=d[m][R+1],E=d[m][R],O=d[m+1][R],N=d[m+1][R+1];(m!==0||a>0)&&p.push(P,E,N),(m!==n-1||c<Math.PI)&&p.push(E,O,N)}this.setIndex(p),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(b,3)),this.setAttribute("uv",new Fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends mn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],l=[],c=[],h=[],d=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const b=v/s*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(b),u.y=(t+e*Math.cos(g))*Math.sin(b),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(v/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const b=(s+1)*p+v-1,g=(s+1)*(p-1)+v-1,m=(s+1)*(p-1)+v,R=(s+1)*p+v;a.push(b,g,R),a.push(g,m,R)}this.setIndex(a),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yi extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ug extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ng extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Su={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Fg{constructor(t,e,n){const s=this;let r=!1,a=0,l=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=h.length;u<f;u+=2){const p=h[u],v=h[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null}}}const kg=new Fg;class Xh{constructor(t){this.manager=t!==void 0?t:kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Og extends Xh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Su.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const l=ko("img");function c(){d(),Su.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){d(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){l.removeEventListener("load",c,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(t),l.src=t,l}}class zg extends Xh{constructor(t){super(t)}load(t,e,n,s){const r=new Zn,a=new Og(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class qh extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bg extends qh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ic=new en,bu=new F,wu=new F;class Qf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zh,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Eu=new en,Mo=new F,sc=new F;class Hg extends Qf{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new tn(2,1,1,1),new tn(0,1,1,1),new tn(3,1,1,1),new tn(1,1,1,1),new tn(3,0,1,1),new tn(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mo),sc.copy(n.position),sc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sc),n.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Eu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu)}}class Gg extends qh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class t0 extends zf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vg extends Qf{constructor(){super(new t0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wg extends qh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Vg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xg extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Tu=new en;class qg{constructor(t,e,n=0,s=1/0){this.ray=new dl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return yh(t,this,n,e),n.sort(Au),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,n,e);return n.sort(Au),n}}function Au(i,t){return i.distance-t.distance}function yh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,l=r.length;a<l;a++)yh(r[a],t,e,!0)}}function Cu(i,t,e,n){const s=Yg(n);switch(e){case wf:return i*t;case Tf:return i*t;case Af:return i*t*2;case Cf:return i*t/s.components*s.byteLength;case Dh:return i*t/s.components*s.byteLength;case Rf:return i*t*2/s.components*s.byteLength;case Lh:return i*t*2/s.components*s.byteLength;case Ef:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Ih:return i*t*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ya:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pf:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yg(i){switch(i){case ns:case yf:return{byteLength:1,components:1};case Lo:case Sf:case Vo:return{byteLength:2,components:1};case Rh:case Ph:return{byteLength:2,components:4};case nr:case Ch:case Ji:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ah);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function e0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zg(i){const t=new WeakMap;function e(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){const v=u[f],b=u[p];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){const b=u[p];i.bufferSubData(h,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:a}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,n1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,x1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,Y1=`struct PhysicalMaterial {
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
}`,Z1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s_=`#if defined( USE_POINTS_UV )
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
#endif`,r_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,v_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,e2=`#if DEPTH_PACKING == 3200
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
}`,n2=`#define DISTANCE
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
}`,i2=`#define DISTANCE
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`uniform float scale;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,h2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,p2=`#define NORMAL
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
}`,m2=`#define NORMAL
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
}`,g2=`#define PHONG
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
}`,_2=`#define PHONG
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
}`,v2=`#define STANDARD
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
}`,x2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,y2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:$g,alphahash_pars_fragment:Kg,alphamap_fragment:Jg,alphamap_pars_fragment:jg,alphatest_fragment:Qg,alphatest_pars_fragment:t1,aomap_fragment:e1,aomap_pars_fragment:n1,batching_pars_vertex:i1,batching_vertex:s1,begin_vertex:r1,beginnormal_vertex:o1,bsdfs:a1,iridescence_fragment:l1,bumpmap_pars_fragment:c1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:d1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:p1,color_pars_fragment:m1,color_pars_vertex:g1,color_vertex:_1,common:v1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:M1,displacementmap_pars_vertex:y1,displacementmap_vertex:S1,emissivemap_fragment:b1,emissivemap_pars_fragment:w1,colorspace_fragment:E1,colorspace_pars_fragment:T1,envmap_fragment:A1,envmap_common_pars_fragment:C1,envmap_pars_fragment:R1,envmap_pars_vertex:P1,envmap_physical_pars_fragment:H1,envmap_vertex:D1,fog_vertex:L1,fog_pars_vertex:I1,fog_fragment:U1,fog_pars_fragment:N1,gradientmap_pars_fragment:F1,lightmap_pars_fragment:k1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:z1,lights_pars_begin:B1,lights_toon_fragment:G1,lights_toon_pars_fragment:V1,lights_phong_fragment:W1,lights_phong_pars_fragment:X1,lights_physical_fragment:q1,lights_physical_pars_fragment:Y1,lights_fragment_begin:Z1,lights_fragment_maps:$1,lights_fragment_end:K1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:t_,map_fragment:e_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:h_,morphtarget_vertex:d_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:v_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:y_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:w_,project_vertex:E_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:D_,shadowmap_vertex:L_,shadowmask_pars_fragment:I_,skinbase_vertex:U_,skinning_pars_vertex:N_,skinning_vertex:F_,skinnormal_vertex:k_,specularmap_fragment:O_,specularmap_pars_fragment:z_,tonemapping_fragment:B_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:Z_,background_frag:$_,backgroundCube_vert:K_,backgroundCube_frag:J_,cube_vert:j_,cube_frag:Q_,depth_vert:t2,depth_frag:e2,distanceRGBA_vert:n2,distanceRGBA_frag:i2,equirect_vert:s2,equirect_frag:r2,linedashed_vert:o2,linedashed_frag:a2,meshbasic_vert:l2,meshbasic_frag:c2,meshlambert_vert:h2,meshlambert_frag:d2,meshmatcap_vert:u2,meshmatcap_frag:f2,meshnormal_vert:p2,meshnormal_frag:m2,meshphong_vert:g2,meshphong_frag:_2,meshphysical_vert:v2,meshphysical_frag:x2,meshtoon_vert:M2,meshtoon_frag:y2,points_vert:S2,points_frag:b2,shadow_vert:w2,shadow_frag:E2,sprite_vert:T2,sprite_frag:A2},Vt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Li={basic:{uniforms:Jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Jn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Jn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Jn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ne(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Jn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Jn([Vt.points,Vt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Jn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Jn([Vt.common,Vt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Jn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Jn([Vt.sprite,Vt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Jn([Vt.common,Vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Jn([Vt.lights,Vt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Li.physical={uniforms:Jn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Ua={r:0,b:0,g:0},ks=new ki,C2=new en;function R2(i,t,e,n,s,r,a){const l=new ne(0);let c=r===!0?0:1,h,d,u=null,f=0,p=null;function v(P){let E=P.isScene===!0?P.background:null;return E&&E.isTexture&&(E=(P.backgroundBlurriness>0?e:t).get(E)),E}function b(P){let E=!1;const O=v(P);O===null?m(l,c):O&&O.isColor&&(m(O,1),E=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(P,E){const O=v(E);O&&(O.isCubeTexture||O.mapping===hl)?(d===void 0&&(d=new ot(new rr(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:Zr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ks.copy(E.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),d.material.uniforms.envMap.value=O,d.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(ks)),d.material.toneMapped=Ye.getTransfer(O.colorSpace)!==Qe,(u!==O||f!==O.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=O,f=O.version,p=i.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null)):O&&O.isTexture&&(h===void 0&&(h=new ot(new un(2,2),new Ts({name:"BackgroundMaterial",uniforms:Zr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=O,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Ye.getTransfer(O.colorSpace)!==Qe,O.matrixAutoUpdate===!0&&O.updateMatrix(),h.material.uniforms.uvTransform.value.copy(O.matrix),(u!==O||f!==O.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=O,f=O.version,p=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function m(P,E){P.getRGB(Ua,Of(i)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,E,a)}function R(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(P,E=1){l.set(P),c=E,m(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,m(l,c)},render:b,addToRenderList:g,dispose:R}}function P2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function l(T,k,it,tt,ut){let pt=!1;const ft=u(tt,it,k);r!==ft&&(r=ft,h(r.object)),pt=p(T,tt,it,ut),pt&&v(T,tt,it,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(pt||a)&&(a=!1,E(T,k,it,tt),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function c(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function d(T){return i.deleteVertexArray(T)}function u(T,k,it){const tt=it.wireframe===!0;let ut=n[T.id];ut===void 0&&(ut={},n[T.id]=ut);let pt=ut[k.id];pt===void 0&&(pt={},ut[k.id]=pt);let ft=pt[tt];return ft===void 0&&(ft=f(c()),pt[tt]=ft),ft}function f(T){const k=[],it=[],tt=[];for(let ut=0;ut<e;ut++)k[ut]=0,it[ut]=0,tt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:it,attributeDivisors:tt,object:T,attributes:{},index:null}}function p(T,k,it,tt){const ut=r.attributes,pt=k.attributes;let ft=0;const yt=it.getAttributes();for(const lt in yt)if(yt[lt].location>=0){const Wt=ut[lt];let Jt=pt[lt];if(Jt===void 0&&(lt==="instanceMatrix"&&T.instanceMatrix&&(Jt=T.instanceMatrix),lt==="instanceColor"&&T.instanceColor&&(Jt=T.instanceColor)),Wt===void 0||Wt.attribute!==Jt||Jt&&Wt.data!==Jt.data)return!0;ft++}return r.attributesNum!==ft||r.index!==tt}function v(T,k,it,tt){const ut={},pt=k.attributes;let ft=0;const yt=it.getAttributes();for(const lt in yt)if(yt[lt].location>=0){let Wt=pt[lt];Wt===void 0&&(lt==="instanceMatrix"&&T.instanceMatrix&&(Wt=T.instanceMatrix),lt==="instanceColor"&&T.instanceColor&&(Wt=T.instanceColor));const Jt={};Jt.attribute=Wt,Wt&&Wt.data&&(Jt.data=Wt.data),ut[lt]=Jt,ft++}r.attributes=ut,r.attributesNum=ft,r.index=tt}function b(){const T=r.newAttributes;for(let k=0,it=T.length;k<it;k++)T[k]=0}function g(T){m(T,0)}function m(T,k){const it=r.newAttributes,tt=r.enabledAttributes,ut=r.attributeDivisors;it[T]=1,tt[T]===0&&(i.enableVertexAttribArray(T),tt[T]=1),ut[T]!==k&&(i.vertexAttribDivisor(T,k),ut[T]=k)}function R(){const T=r.newAttributes,k=r.enabledAttributes;for(let it=0,tt=k.length;it<tt;it++)k[it]!==T[it]&&(i.disableVertexAttribArray(it),k[it]=0)}function P(T,k,it,tt,ut,pt,ft){ft===!0?i.vertexAttribIPointer(T,k,it,ut,pt):i.vertexAttribPointer(T,k,it,tt,ut,pt)}function E(T,k,it,tt){b();const ut=tt.attributes,pt=it.getAttributes(),ft=k.defaultAttributeValues;for(const yt in pt){const lt=pt[yt];if(lt.location>=0){let Ot=ut[yt];if(Ot===void 0&&(yt==="instanceMatrix"&&T.instanceMatrix&&(Ot=T.instanceMatrix),yt==="instanceColor"&&T.instanceColor&&(Ot=T.instanceColor)),Ot!==void 0){const Wt=Ot.normalized,Jt=Ot.itemSize,Ht=t.get(Ot);if(Ht===void 0)continue;const ve=Ht.buffer,j=Ht.type,Rt=Ht.bytesPerElement,Zt=j===i.INT||j===i.UNSIGNED_INT||Ot.gpuType===Ch;if(Ot.isInterleavedBufferAttribute){const zt=Ot.data,le=zt.stride,Ce=Ot.offset;if(zt.isInstancedInterleavedBuffer){for(let he=0;he<lt.locationSize;he++)m(lt.location+he,zt.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let he=0;he<lt.locationSize;he++)g(lt.location+he);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let he=0;he<lt.locationSize;he++)P(lt.location+he,Jt/lt.locationSize,j,Wt,le*Rt,(Ce+Jt/lt.locationSize*he)*Rt,Zt)}else{if(Ot.isInstancedBufferAttribute){for(let zt=0;zt<lt.locationSize;zt++)m(lt.location+zt,Ot.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let zt=0;zt<lt.locationSize;zt++)g(lt.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let zt=0;zt<lt.locationSize;zt++)P(lt.location+zt,Jt/lt.locationSize,j,Wt,Jt*Rt,Jt/lt.locationSize*zt*Rt,Zt)}}else if(ft!==void 0){const Wt=ft[yt];if(Wt!==void 0)switch(Wt.length){case 2:i.vertexAttrib2fv(lt.location,Wt);break;case 3:i.vertexAttrib3fv(lt.location,Wt);break;case 4:i.vertexAttrib4fv(lt.location,Wt);break;default:i.vertexAttrib1fv(lt.location,Wt)}}}}R()}function O(){U();for(const T in n){const k=n[T];for(const it in k){const tt=k[it];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete k[it]}delete n[T]}}function N(T){if(n[T.id]===void 0)return;const k=n[T.id];for(const it in k){const tt=k[it];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete k[it]}delete n[T.id]}function C(T){for(const k in n){const it=n[k];if(it[T.id]===void 0)continue;const tt=it[T.id];for(const ut in tt)d(tt[ut].object),delete tt[ut];delete it[T.id]}}function U(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:g,disableUnusedAttributes:R}}function D2(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function a(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function l(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=d[v];e.update(p,n,1)}function c(h,d,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)a(h[v],d[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,d,0,f,0,u);let v=0;for(let b=0;b<u;b++)v+=d[b]*f[b];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function L2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){const U=C===Vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ns&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ji&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=v>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:E,vertexTextures:O,maxSamples:N}}function I2(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Bs,l=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=d(u,f,0)},this.setState=function(u,f,p){const v=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?d(null):h();else{const R=r?0:n,P=R*4;let E=m.clippingState||null;c.value=E,E=d(v,f,P,p);for(let O=0;O!==P;++O)E[O]=e[O];m.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,f,p,v){const b=u!==null?u.length:0;let g=null;if(b!==0){if(g=c.value,v!==!0||g===null){const m=p+b*4,R=f.matrixWorldInverse;l.getNormalMatrix(R),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,E=p;P!==b;++P,E+=4)a.copy(u[P]).applyMatrix4(R,l),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function U2(i){let t=new WeakMap;function e(a,l){return l===zc?a.mapping=Xr:l===Bc&&(a.mapping=qr),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===zc||l===Bc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new qm(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fr=4,Ru=[.125,.215,.35,.446,.526,.582],Xs=20,rc=new t0,Pu=new ne;let oc=null,ac=0,lc=0,cc=!1;const Hs=(1+Math.sqrt(5))/2,Lr=1/Hs,Du=[new F(-Hs,Lr,0),new F(Hs,Lr,0),new F(-Lr,0,Hs),new F(Lr,0,Hs),new F(0,Hs,-Lr),new F(0,Hs,Lr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],N2=new F;class Lu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:l=N2}=r;oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,l),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oc,ac,lc),this._renderer.xr.enabled=cc,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xr||t.mapping===qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Vo,format:Ti,colorSpace:Yr,depthBuffer:!1},s=Iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F2(r)),this._blurMaterial=k2(r,t,e)}return s}_compileMaterial(t){const e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,n,s,r){const c=new oi(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Pu),u.toneMapping=bs,u.autoClear=!1;const v=new We({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),b=new ot(new rr,v);let g=!1;const m=t.background;m?m.isColor&&(v.color.copy(m),t.background=null,g=!0):(v.color.copy(Pu),g=!0);for(let R=0;R<6;R++){const P=R%3;P===0?(c.up.set(0,h[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[R],r.y,r.z)):P===1?(c.up.set(0,0,h[R]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[R],r.z)):(c.up.set(0,h[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[R]));const E=this._cubeSize;Na(s,P*E,R>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(b,c),u.render(t,c)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xr||t.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const c=this._cubeSize;Na(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,rc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Du[(s-r-1)%Du.length];this._blur(t,r-1,r,a,l)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,l){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ot(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xs-1),b=r/v,g=isFinite(r)?1+Math.floor(d*b):Xs;g>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xs}`);const m=[];let R=0;for(let C=0;C<Xs;++C){const U=C/b,A=Math.exp(-U*U/2);m.push(A),C===0?R+=A:C<g&&(R+=2*A)}for(let C=0;C<m.length;C++)m[C]=m[C]/R;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:P}=this;f.dTheta.value=v,f.mipInt.value=P-n;const E=this._sizeLods[s],O=3*E*(s>P-Fr?s-P+Fr:0),N=4*(this._cubeSize-E);Na(e,O,N,3*E,2*E),c.setRenderTarget(e),c.render(u,rc)}}function F2(i){const t=[],e=[],n=[];let s=i;const r=i-Fr+1+Ru.length;for(let a=0;a<r;a++){const l=Math.pow(2,s);e.push(l);let c=1/l;a>i-Fr?c=Ru[a-i+Fr-1]:a===0&&(c=0),n.push(c);const h=1/(l-2),d=-h,u=1+h,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,v=6,b=3,g=2,m=1,R=new Float32Array(b*v*p),P=new Float32Array(g*v*p),E=new Float32Array(m*v*p);for(let N=0;N<p;N++){const C=N%3*2/3-1,U=N>2?0:-1,A=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];R.set(A,b*v*N),P.set(f,g*v*N);const T=[N,N,N,N,N,N];E.set(T,m*v*N)}const O=new mn;O.setAttribute("position",new ei(R,b)),O.setAttribute("uv",new ei(P,g)),O.setAttribute("faceIndex",new ei(E,m)),t.push(O),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Iu(i,t,e){const n=new ir(i,t,e);return n.texture.mapping=hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k2(i,t,e){const n=new Float32Array(Xs),s=new F(0,1,0);return new Ts({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Uu(){return new Ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Nu(){return new Ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function O2(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){const c=l.mapping,h=c===zc||c===Bc,d=c===Xr||c===qr;if(h||d){let u=t.get(l);const f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new Lu(i)),u=h?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{const p=l.image;return h&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new Lu(i)),u=h?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let c=0;const h=6;for(let d=0;d<h;d++)l[d]!==void 0&&c++;return c===h}function r(l){const c=l.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function z2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Za("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B2(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function h(u){const f=[],p=u.index,v=u.attributes.position;let b=0;if(p!==null){const R=p.array;b=p.version;for(let P=0,E=R.length;P<E;P+=3){const O=R[P+0],N=R[P+1],C=R[P+2];f.push(O,N,N,C,C,O)}}else if(v!==void 0){const R=v.array;b=v.version;for(let P=0,E=R.length/3-1;P<E;P+=3){const O=P+0,N=P+1,C=P+2;f.push(O,N,N,C,C,O)}}else return;const g=new(If(f)?kf:Ff)(f,1);g.version=b;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function d(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:d}}function H2(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,f*a,v),e.update(p,n,v))}function d(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];e.update(g,n,1)}function u(f,p,v,b){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/a,p[m],b[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,b,0,v);let m=0;for(let R=0;R<v;R++)m+=p[R]*b[R];e.update(m,n,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function G2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V2(i,t,e){const n=new WeakMap,s=new tn;function r(a,l,c){const h=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(l);if(f===void 0||f.count!==u){let T=function(){U.dispose(),n.delete(l),l.removeEventListener("dispose",T)};var p=T;f!==void 0&&f.texture.dispose();const v=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],P=l.morphAttributes.color||[];let E=0;v===!0&&(E=1),b===!0&&(E=2),g===!0&&(E=3);let O=l.attributes.position.count*E,N=1;O>t.maxTextureSize&&(N=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const C=new Float32Array(O*N*4*u),U=new Uf(C,O,N,u);U.type=Ji,U.needsUpdate=!0;const A=E*4;for(let k=0;k<u;k++){const it=m[k],tt=R[k],ut=P[k],pt=O*N*4*k;for(let ft=0;ft<it.count;ft++){const yt=ft*A;v===!0&&(s.fromBufferAttribute(it,ft),C[pt+yt+0]=s.x,C[pt+yt+1]=s.y,C[pt+yt+2]=s.z,C[pt+yt+3]=0),b===!0&&(s.fromBufferAttribute(tt,ft),C[pt+yt+4]=s.x,C[pt+yt+5]=s.y,C[pt+yt+6]=s.z,C[pt+yt+7]=0),g===!0&&(s.fromBufferAttribute(ut,ft),C[pt+yt+8]=s.x,C[pt+yt+9]=s.y,C[pt+yt+10]=s.z,C[pt+yt+11]=ut.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new ht(O,N)},n.set(l,f),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let g=0;g<h.length;g++)v+=h[g];const b=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function W2(i,t,e,n){let s=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const n0=new Zn,Fu=new Vf(1,1),i0=new Uf,s0=new Rm,r0=new Bf,ku=[],Ou=[],zu=new Float32Array(16),Bu=new Float32Array(9),Hu=new Float32Array(4);function Qr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fl(i,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2fv(this.addr,t),Dn(e,t)}}function Y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;i.uniform3fv(this.addr,t),Dn(e,t)}}function Z2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4fv(this.addr,t),Dn(e,t)}}function $2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Pn(e,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),Dn(e,n)}}function K2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Pn(e,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),Dn(e,n)}}function J2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Pn(e,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),Dn(e,n)}}function j2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2iv(this.addr,t),Dn(e,t)}}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3iv(this.addr,t),Dn(e,t)}}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4iv(this.addr,t),Dn(e,t)}}function nv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;i.uniform2uiv(this.addr,t),Dn(e,t)}}function sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;i.uniform3uiv(this.addr,t),Dn(e,t)}}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;i.uniform4uiv(this.addr,t),Dn(e,t)}}function ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=Lf,r=Fu):r=n0,e.setTexture2D(t||r,s)}function av(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||s0,s)}function lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||r0,s)}function cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||i0,s)}function hv(i){switch(i){case 5126:return X2;case 35664:return q2;case 35665:return Y2;case 35666:return Z2;case 35674:return $2;case 35675:return K2;case 35676:return J2;case 5124:case 35670:return j2;case 35667:case 35671:return Q2;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function dv(i,t){i.uniform1fv(this.addr,t)}function uv(i,t){const e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function fv(i,t){const e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function pv(i,t){const e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function mv(i,t){const e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gv(i,t){const e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){const e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vv(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function Mv(i,t){i.uniform3iv(this.addr,t)}function yv(i,t){i.uniform4iv(this.addr,t)}function Sv(i,t){i.uniform1uiv(this.addr,t)}function bv(i,t){i.uniform2uiv(this.addr,t)}function wv(i,t){i.uniform3uiv(this.addr,t)}function Ev(i,t){i.uniform4uiv(this.addr,t)}function Tv(i,t,e){const n=this.cache,s=t.length,r=fl(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||n0,r[a])}function Av(i,t,e){const n=this.cache,s=t.length,r=fl(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||s0,r[a])}function Cv(i,t,e){const n=this.cache,s=t.length,r=fl(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r0,r[a])}function Rv(i,t,e){const n=this.cache,s=t.length,r=fl(e,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||i0,r[a])}function Pv(i){switch(i){case 5126:return dv;case 35664:return uv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return Mv;case 35669:case 35673:return yv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}class Dv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}}class Lv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}}class Iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const hc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){const n=i.name,s=n.length;for(hc.lastIndex=0;;){const r=hc.exec(n),a=hc.lastIndex;let l=r[1];const c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Gu(e,h===void 0?new Dv(l,i,t):new Lv(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Iv(l),Gu(e,u)),e=u}}}class $a{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Uv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Vu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Nv=37297;let Fv=0;function kv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}const Wu=new be;function Ov(i){Ye._getMatrix(Wu,Ye.workingColorSpace,i);const t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Qa:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kv(i.getShaderSource(t),a)}else return s}function zv(i,t){const e=Ov(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bv(i,t){let e;switch(t){case Hp:e="Linear";break;case Gp:e="Reinhard";break;case Vp:e="Cineon";break;case xf:e="ACESFilmic";break;case Xp:e="AgX";break;case qp:e="Neutral";break;case Wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new F;function Hv(){Ye.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function Vv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function wo(i){return i!==""}function qu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(Xv,Yv)}const qv=new Map;function Yv(i,t){let e=we[t];if(e===void 0){const n=qv.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sh(e)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(Zv,$v)}function $v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xr:case qr:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qr:t="ENVMAP_MODE_REFRACTION";break}return t}function Qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case zp:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function tx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ex(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const c=Kv(e),h=Jv(e),d=jv(e),u=Qv(e),f=tx(e),p=Gv(e),v=Vv(r),b=s.createProgram();let g,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(wo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(wo).join(`
`),m.length>0&&(m+=`
`)):(g=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),m=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?we.tonemapping_pars_fragment:"",e.toneMapping!==bs?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Hv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),a=Sh(a),a=qu(a,e),a=Yu(a,e),l=Sh(l),l=qu(l,e),l=Yu(l,e),a=Zu(a),l=Zu(l),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const P=R+g+a,E=R+m+l,O=Vu(s,s.VERTEX_SHADER,P),N=Vu(s,s.FRAGMENT_SHADER,E);s.attachShader(b,O),s.attachShader(b,N),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(k){if(i.debug.checkShaderErrors){const it=s.getProgramInfoLog(b).trim(),tt=s.getShaderInfoLog(O).trim(),ut=s.getShaderInfoLog(N).trim();let pt=!0,ft=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(pt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,O,N);else{const yt=Xu(s,O,"vertex"),lt=Xu(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+it+`
`+yt+`
`+lt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(tt===""||ut==="")&&(ft=!1);ft&&(k.diagnostics={runnable:pt,programLog:it,vertexShader:{log:tt,prefix:g},fragmentShader:{log:ut,prefix:m}})}s.deleteShader(O),s.deleteShader(N),U=new $a(s,b),A=Wv(s,b)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(b,Nv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=N,this}let nx=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sx(t),e.set(t,n)),n}}class sx{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}}function rx(i,t,e,n,s,r,a){const l=new Fh,c=new ix,h=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return h.add(A),A===0?"uv":`uv${A}`}function g(A,T,k,it,tt){const ut=it.fog,pt=tt.geometry,ft=A.isMeshStandardMaterial?it.environment:null,yt=(A.isMeshStandardMaterial?e:t).get(A.envMap||ft),lt=yt&&yt.mapping===hl?yt.image.height:null,Ot=v[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const Wt=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Jt=Wt!==void 0?Wt.length:0;let Ht=0;pt.morphAttributes.position!==void 0&&(Ht=1),pt.morphAttributes.normal!==void 0&&(Ht=2),pt.morphAttributes.color!==void 0&&(Ht=3);let ve,j,Rt,Zt;if(Ot){const Se=Li[Ot];ve=Se.vertexShader,j=Se.fragmentShader}else ve=A.vertexShader,j=A.fragmentShader,c.update(A),Rt=c.getVertexShaderID(A),Zt=c.getFragmentShaderID(A);const zt=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ce=tt.isInstancedMesh===!0,he=tt.isBatchedMesh===!0,Re=!!A.map,He=!!A.matcap,ye=!!yt,G=!!A.aoMap,Pe=!!A.lightMap,mt=!!A.bumpMap,Mt=!!A.normalMap,ct=!!A.displacementMap,Et=!!A.emissiveMap,gt=!!A.metalnessMap,D=!!A.roughnessMap,_=A.anisotropy>0,o=A.clearcoat>0,w=A.dispersion>0,S=A.iridescence>0,L=A.sheen>0,V=A.transmission>0,z=_&&!!A.anisotropyMap,Q=o&&!!A.clearcoatMap,Tt=o&&!!A.clearcoatNormalMap,J=o&&!!A.clearcoatRoughnessMap,St=S&&!!A.iridescenceMap,Ct=S&&!!A.iridescenceThicknessMap,Pt=L&&!!A.sheenColorMap,kt=L&&!!A.sheenRoughnessMap,ae=!!A.specularMap,de=!!A.specularColorMap,Ie=!!A.specularIntensityMap,q=V&&!!A.transmissionMap,Xt=V&&!!A.thicknessMap,dt=!!A.gradientMap,wt=!!A.alphaMap,Yt=A.alphaTest>0,qt=!!A.alphaHash,Me=!!A.extensions;let ln=bs;A.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ln=i.toneMapping);const Ln={shaderID:Ot,shaderType:A.type,shaderName:A.name,vertexShader:ve,fragmentShader:j,defines:A.defines,customVertexShaderID:Rt,customFragmentShaderID:Zt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:he,batchingColor:he&&tt._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&tt.instanceColor!==null,instancingMorph:Ce&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Yr,alphaToCoverage:!!A.alphaToCoverage,map:Re,matcap:He,envMap:ye,envMapMode:ye&&yt.mapping,envMapCubeUVHeight:lt,aoMap:G,lightMap:Pe,bumpMap:mt,normalMap:Mt,displacementMap:f&&ct,emissiveMap:Et,normalMapObjectSpace:Mt&&A.normalMapType===Kp,normalMapTangentSpace:Mt&&A.normalMapType===Df,metalnessMap:gt,roughnessMap:D,anisotropy:_,anisotropyMap:z,clearcoat:o,clearcoatMap:Q,clearcoatNormalMap:Tt,clearcoatRoughnessMap:J,dispersion:w,iridescence:S,iridescenceMap:St,iridescenceThicknessMap:Ct,sheen:L,sheenColorMap:Pt,sheenRoughnessMap:kt,specularMap:ae,specularColorMap:de,specularIntensityMap:Ie,transmission:V,transmissionMap:q,thicknessMap:Xt,gradientMap:dt,opaque:A.transparent===!1&&A.blending===zr&&A.alphaToCoverage===!1,alphaMap:wt,alphaTest:Yt,alphaHash:qt,combine:A.combine,mapUv:Re&&b(A.map.channel),aoMapUv:G&&b(A.aoMap.channel),lightMapUv:Pe&&b(A.lightMap.channel),bumpMapUv:mt&&b(A.bumpMap.channel),normalMapUv:Mt&&b(A.normalMap.channel),displacementMapUv:ct&&b(A.displacementMap.channel),emissiveMapUv:Et&&b(A.emissiveMap.channel),metalnessMapUv:gt&&b(A.metalnessMap.channel),roughnessMapUv:D&&b(A.roughnessMap.channel),anisotropyMapUv:z&&b(A.anisotropyMap.channel),clearcoatMapUv:Q&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:kt&&b(A.sheenRoughnessMap.channel),specularMapUv:ae&&b(A.specularMap.channel),specularColorMapUv:de&&b(A.specularColorMap.channel),specularIntensityMapUv:Ie&&b(A.specularIntensityMap.channel),transmissionMapUv:q&&b(A.transmissionMap.channel),thicknessMapUv:Xt&&b(A.thicknessMap.channel),alphaMapUv:wt&&b(A.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(Mt||_),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!pt.attributes.uv&&(Re||wt),fog:!!ut,useFog:A.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:le,skinning:tt.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:Ht,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ln,decodeVideoTexture:Re&&A.map.isVideoTexture===!0&&Ye.getTransfer(A.map.colorSpace)===Qe,decodeVideoTextureEmissive:Et&&A.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(A.emissiveMap.colorSpace)===Qe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===qn,flipSided:A.side===Yn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Me&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&A.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ln.vertexUv1s=h.has(1),Ln.vertexUv2s=h.has(2),Ln.vertexUv3s=h.has(3),h.clear(),Ln}function m(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const k in A.defines)T.push(k),T.push(A.defines[k]);return A.isRawShaderMaterial===!1&&(R(T,A),P(T,A),T.push(i.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function R(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function P(A,T){l.disableAll(),T.supportsVertexTextures&&l.enable(0),T.instancing&&l.enable(1),T.instancingColor&&l.enable(2),T.instancingMorph&&l.enable(3),T.matcap&&l.enable(4),T.envMap&&l.enable(5),T.normalMapObjectSpace&&l.enable(6),T.normalMapTangentSpace&&l.enable(7),T.clearcoat&&l.enable(8),T.iridescence&&l.enable(9),T.alphaTest&&l.enable(10),T.vertexColors&&l.enable(11),T.vertexAlphas&&l.enable(12),T.vertexUv1s&&l.enable(13),T.vertexUv2s&&l.enable(14),T.vertexUv3s&&l.enable(15),T.vertexTangents&&l.enable(16),T.anisotropy&&l.enable(17),T.alphaHash&&l.enable(18),T.batching&&l.enable(19),T.dispersion&&l.enable(20),T.batchingColor&&l.enable(21),A.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reverseDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),A.push(l.mask)}function E(A){const T=v[A.type];let k;if(T){const it=Li[T];k=Gm.clone(it.uniforms)}else k=A.uniforms;return k}function O(A,T){let k;for(let it=0,tt=d.length;it<tt;it++){const ut=d[it];if(ut.cacheKey===T){k=ut,++k.usedTimes;break}}return k===void 0&&(k=new ex(i,T,A,r),d.push(k)),k}function N(A){if(--A.usedTimes===0){const T=d.indexOf(A);d[T]=d[d.length-1],d.pop(),A.destroy()}}function C(A){c.remove(A)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:E,acquireProgram:O,releaseProgram:N,releaseShaderCache:C,programs:d,dispose:U}}function ox(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ju(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,v,b,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:b,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=b,m.group=g),t++,m}function l(u,f,p,v,b,g){const m=a(u,f,p,v,b,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,f,p,v,b,g){const m=a(u,f,p,v,b,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||ax),n.length>1&&n.sort(f||Ku),s.length>1&&s.sort(f||Ku)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function lx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ne};break;case"SpotLight":e={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dx=0;function ux(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){const t=new cx,e=hx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);const s=new F,r=new en,a=new en;function l(h){let d=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,v=0,b=0,g=0,m=0,R=0,P=0,E=0,O=0,N=0,C=0;h.sort(ux);for(let A=0,T=h.length;A<T;A++){const k=h[A],it=k.color,tt=k.intensity,ut=k.distance,pt=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=it.r*tt,u+=it.g*tt,f+=it.b*tt;else if(k.isLightProbe){for(let ft=0;ft<9;ft++)n.probe[ft].addScaledVector(k.sh.coefficients[ft],tt);C++}else if(k.isDirectionalLight){const ft=t.get(k);if(ft.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const yt=k.shadow,lt=e.get(k);lt.shadowIntensity=yt.intensity,lt.shadowBias=yt.bias,lt.shadowNormalBias=yt.normalBias,lt.shadowRadius=yt.radius,lt.shadowMapSize=yt.mapSize,n.directionalShadow[p]=lt,n.directionalShadowMap[p]=pt,n.directionalShadowMatrix[p]=k.shadow.matrix,R++}n.directional[p]=ft,p++}else if(k.isSpotLight){const ft=t.get(k);ft.position.setFromMatrixPosition(k.matrixWorld),ft.color.copy(it).multiplyScalar(tt),ft.distance=ut,ft.coneCos=Math.cos(k.angle),ft.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ft.decay=k.decay,n.spot[b]=ft;const yt=k.shadow;if(k.map&&(n.spotLightMap[O]=k.map,O++,yt.updateMatrices(k),k.castShadow&&N++),n.spotLightMatrix[b]=yt.matrix,k.castShadow){const lt=e.get(k);lt.shadowIntensity=yt.intensity,lt.shadowBias=yt.bias,lt.shadowNormalBias=yt.normalBias,lt.shadowRadius=yt.radius,lt.shadowMapSize=yt.mapSize,n.spotShadow[b]=lt,n.spotShadowMap[b]=pt,E++}b++}else if(k.isRectAreaLight){const ft=t.get(k);ft.color.copy(it).multiplyScalar(tt),ft.halfWidth.set(k.width*.5,0,0),ft.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=ft,g++}else if(k.isPointLight){const ft=t.get(k);if(ft.color.copy(k.color).multiplyScalar(k.intensity),ft.distance=k.distance,ft.decay=k.decay,k.castShadow){const yt=k.shadow,lt=e.get(k);lt.shadowIntensity=yt.intensity,lt.shadowBias=yt.bias,lt.shadowNormalBias=yt.normalBias,lt.shadowRadius=yt.radius,lt.shadowMapSize=yt.mapSize,lt.shadowCameraNear=yt.camera.near,lt.shadowCameraFar=yt.camera.far,n.pointShadow[v]=lt,n.pointShadowMap[v]=pt,n.pointShadowMatrix[v]=k.shadow.matrix,P++}n.point[v]=ft,v++}else if(k.isHemisphereLight){const ft=t.get(k);ft.skyColor.copy(k.color).multiplyScalar(tt),ft.groundColor.copy(k.groundColor).multiplyScalar(tt),n.hemi[m]=ft,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==p||U.pointLength!==v||U.spotLength!==b||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==R||U.numPointShadows!==P||U.numSpotShadows!==E||U.numSpotMaps!==O||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=E+O-N,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,U.directionalLength=p,U.pointLength=v,U.spotLength=b,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=R,U.numPointShadows=P,U.numSpotShadows=E,U.numSpotMaps=O,U.numLightProbes=C,n.version=dx++)}function c(h,d){let u=0,f=0,p=0,v=0,b=0;const g=d.matrixWorldInverse;for(let m=0,R=h.length;m<R;m++){const P=h[m];if(P.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(P.isSpotLight){const E=n.spot[p];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(P.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(P.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(P.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(P.matrixWorld),E.position.applyMatrix4(g),f++}else if(P.isHemisphereLight){const E=n.hemi[b];E.direction.setFromMatrixPosition(P.matrixWorld),E.direction.transformDirection(g),b++}}}return{setup:l,setupView:c,state:n}}function ju(i){const t=new fx(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function l(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function px(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new ju(i),t.set(s,[l])):r>=a.length?(l=new ju(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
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
}`;function _x(i,t,e){let n=new zh;const s=new ht,r=new ht,a=new tn,l=new Ug({depthPacking:$p}),c=new Ng,h={},d=e.maxTextureSize,u={[Es]:Yn,[Yn]:Es,[qn]:qn},f=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:mx,fragmentShader:gx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new mn;v.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ot(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let m=this.type;this.render=function(N,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;const A=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Ss),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const tt=m!==qi&&this.type===qi,ut=m===qi&&this.type!==qi;for(let pt=0,ft=N.length;pt<ft;pt++){const yt=N[pt],lt=yt.shadow;if(lt===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(lt.autoUpdate===!1&&lt.needsUpdate===!1)continue;s.copy(lt.mapSize);const Ot=lt.getFrameExtents();if(s.multiply(Ot),r.copy(lt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Ot.x),s.x=r.x*Ot.x,lt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Ot.y),s.y=r.y*Ot.y,lt.mapSize.y=r.y)),lt.map===null||tt===!0||ut===!0){const Jt=this.type!==qi?{minFilter:Ci,magFilter:Ci}:{};lt.map!==null&&lt.map.dispose(),lt.map=new ir(s.x,s.y,Jt),lt.map.texture.name=yt.name+".shadowMap",lt.camera.updateProjectionMatrix()}i.setRenderTarget(lt.map),i.clear();const Wt=lt.getViewportCount();for(let Jt=0;Jt<Wt;Jt++){const Ht=lt.getViewport(Jt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),it.viewport(a),lt.updateMatrices(yt,Jt),n=lt.getFrustum(),E(C,U,lt.camera,yt,this.type)}lt.isPointLightShadow!==!0&&this.type===qi&&R(lt,U),lt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,T,k)};function R(N,C){const U=t.update(b);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ir(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(C,null,U,f,b,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(C,null,U,p,b,null)}function P(N,C,U,A){let T=null;const k=U.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(k!==void 0)T=k;else if(T=U.isPointLight===!0?c:l,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const it=T.uuid,tt=C.uuid;let ut=h[it];ut===void 0&&(ut={},h[it]=ut);let pt=ut[tt];pt===void 0&&(pt=T.clone(),ut[tt]=pt,C.addEventListener("dispose",O)),T=pt}if(T.visible=C.visible,T.wireframe=C.wireframe,A===qi?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:u[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const it=i.properties.get(T);it.light=U}return T}function E(N,C,U,A,T){if(N.visible===!1)return;if(N.layers.test(C.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&T===qi)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,N.matrixWorld);const tt=t.update(N),ut=N.material;if(Array.isArray(ut)){const pt=tt.groups;for(let ft=0,yt=pt.length;ft<yt;ft++){const lt=pt[ft],Ot=ut[lt.materialIndex];if(Ot&&Ot.visible){const Wt=P(N,Ot,A,T);N.onBeforeShadow(i,N,C,U,tt,Wt,lt),i.renderBufferDirect(U,null,tt,Wt,N,lt),N.onAfterShadow(i,N,C,U,tt,Wt,lt)}}}else if(ut.visible){const pt=P(N,ut,A,T);N.onBeforeShadow(i,N,C,U,tt,pt,null),i.renderBufferDirect(U,null,tt,pt,N,null),N.onAfterShadow(i,N,C,U,tt,pt,null)}}const it=N.children;for(let tt=0,ut=it.length;tt<ut;tt++)E(it[tt],C,U,A,T)}function O(N){N.target.removeEventListener("dispose",O);for(const U in h){const A=h[U],T=N.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const vx={[Lc]:Ic,[Uc]:kc,[Nc]:Oc,[Wr]:Fc,[Ic]:Lc,[kc]:Uc,[Oc]:Nc,[Fc]:Wr};function xx(i,t){function e(){let q=!1;const Xt=new tn;let dt=null;const wt=new tn(0,0,0,0);return{setMask:function(Yt){dt!==Yt&&!q&&(i.colorMask(Yt,Yt,Yt,Yt),dt=Yt)},setLocked:function(Yt){q=Yt},setClear:function(Yt,qt,Me,ln,Ln){Ln===!0&&(Yt*=ln,qt*=ln,Me*=ln),Xt.set(Yt,qt,Me,ln),wt.equals(Xt)===!1&&(i.clearColor(Yt,qt,Me,ln),wt.copy(Xt))},reset:function(){q=!1,dt=null,wt.set(-1,0,0,0)}}}function n(){let q=!1,Xt=!1,dt=null,wt=null,Yt=null;return{setReversed:function(qt){if(Xt!==qt){const Me=t.get("EXT_clip_control");qt?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),Xt=qt;const ln=Yt;Yt=null,this.setClear(ln)}},getReversed:function(){return Xt},setTest:function(qt){qt?zt(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(qt){dt!==qt&&!q&&(i.depthMask(qt),dt=qt)},setFunc:function(qt){if(Xt&&(qt=vx[qt]),wt!==qt){switch(qt){case Lc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=qt}},setLocked:function(qt){q=qt},setClear:function(qt){Yt!==qt&&(Xt&&(qt=1-qt),i.clearDepth(qt),Yt=qt)},reset:function(){q=!1,dt=null,wt=null,Yt=null,Xt=!1}}}function s(){let q=!1,Xt=null,dt=null,wt=null,Yt=null,qt=null,Me=null,ln=null,Ln=null;return{setTest:function(Se){q||(Se?zt(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Se){Xt!==Se&&!q&&(i.stencilMask(Se),Xt=Se)},setFunc:function(Se,vn,In){(dt!==Se||wt!==vn||Yt!==In)&&(i.stencilFunc(Se,vn,In),dt=Se,wt=vn,Yt=In)},setOp:function(Se,vn,In){(qt!==Se||Me!==vn||ln!==In)&&(i.stencilOp(Se,vn,In),qt=Se,Me=vn,ln=In)},setLocked:function(Se){q=Se},setClear:function(Se){Ln!==Se&&(i.clearStencil(Se),Ln=Se)},reset:function(){q=!1,Xt=null,dt=null,wt=null,Yt=null,qt=null,Me=null,ln=null,Ln=null}}}const r=new e,a=new n,l=new s,c=new WeakMap,h=new WeakMap;let d={},u={},f=new WeakMap,p=[],v=null,b=!1,g=null,m=null,R=null,P=null,E=null,O=null,N=null,C=new ne(0,0,0),U=0,A=!1,T=null,k=null,it=null,tt=null,ut=null;const pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ft=!1,yt=0;const lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(lt)[1]),ft=yt>=1):lt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),ft=yt>=2);let Ot=null,Wt={};const Jt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),ve=new tn().fromArray(Jt),j=new tn().fromArray(Ht);function Rt(q,Xt,dt,wt){const Yt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(q,qt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<dt;Me++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Xt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Yt):i.texImage2D(Xt+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Yt);return qt}const Zt={};Zt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),zt(i.DEPTH_TEST),a.setFunc(Wr),mt(!1),Mt(Hd),zt(i.CULL_FACE),G(Ss);function zt(q){d[q]!==!0&&(i.enable(q),d[q]=!0)}function le(q){d[q]!==!1&&(i.disable(q),d[q]=!1)}function Ce(q,Xt){return u[q]!==Xt?(i.bindFramebuffer(q,Xt),u[q]=Xt,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Xt),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Xt),!0):!1}function he(q,Xt){let dt=p,wt=!1;if(q){dt=f.get(Xt),dt===void 0&&(dt=[],f.set(Xt,dt));const Yt=q.textures;if(dt.length!==Yt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,Me=Yt.length;qt<Me;qt++)dt[qt]=i.COLOR_ATTACHMENT0+qt;dt.length=Yt.length,wt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(dt)}function Re(q){return v!==q?(i.useProgram(q),v=q,!0):!1}const He={[Gs]:i.FUNC_ADD,[Sp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};He[wp]=i.MIN,He[Ep]=i.MAX;const ye={[Tp]:i.ZERO,[Ap]:i.ONE,[Cp]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function G(q,Xt,dt,wt,Yt,qt,Me,ln,Ln,Se){if(q===Ss){b===!0&&(le(i.BLEND),b=!1);return}if(b===!1&&(zt(i.BLEND),b=!0),q!==yp){if(q!==g||Se!==A){if((m!==Gs||E!==Gs)&&(i.blendEquation(i.FUNC_ADD),m=Gs,E=Gs),Se)switch(q){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.ONE,i.ONE);break;case Gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}R=null,P=null,O=null,N=null,C.set(0,0,0),U=0,g=q,A=Se}return}Yt=Yt||Xt,qt=qt||dt,Me=Me||wt,(Xt!==m||Yt!==E)&&(i.blendEquationSeparate(He[Xt],He[Yt]),m=Xt,E=Yt),(dt!==R||wt!==P||qt!==O||Me!==N)&&(i.blendFuncSeparate(ye[dt],ye[wt],ye[qt],ye[Me]),R=dt,P=wt,O=qt,N=Me),(ln.equals(C)===!1||Ln!==U)&&(i.blendColor(ln.r,ln.g,ln.b,Ln),C.copy(ln),U=Ln),g=q,A=!1}function Pe(q,Xt){q.side===qn?le(i.CULL_FACE):zt(i.CULL_FACE);let dt=q.side===Yn;Xt&&(dt=!dt),mt(dt),q.blending===zr&&q.transparent===!1?G(Ss):G(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);const wt=q.stencilWrite;l.setTest(wt),wt&&(l.setMask(q.stencilWriteMask),l.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),l.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Et(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?zt(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(q){T!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),T=q)}function Mt(q){q!==xp?(zt(i.CULL_FACE),q!==k&&(q===Hd?i.cullFace(i.BACK):q===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),k=q}function ct(q){q!==it&&(ft&&i.lineWidth(q),it=q)}function Et(q,Xt,dt){q?(zt(i.POLYGON_OFFSET_FILL),(tt!==Xt||ut!==dt)&&(i.polygonOffset(Xt,dt),tt=Xt,ut=dt)):le(i.POLYGON_OFFSET_FILL)}function gt(q){q?zt(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function D(q){q===void 0&&(q=i.TEXTURE0+pt-1),Ot!==q&&(i.activeTexture(q),Ot=q)}function _(q,Xt,dt){dt===void 0&&(Ot===null?dt=i.TEXTURE0+pt-1:dt=Ot);let wt=Wt[dt];wt===void 0&&(wt={type:void 0,texture:void 0},Wt[dt]=wt),(wt.type!==q||wt.texture!==Xt)&&(Ot!==dt&&(i.activeTexture(dt),Ot=dt),i.bindTexture(q,Xt||Zt[q]),wt.type=q,wt.texture=Xt)}function o(){const q=Wt[Ot];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function L(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function V(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(q){ve.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ve.copy(q))}function kt(q){j.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),j.copy(q))}function ae(q,Xt){let dt=h.get(Xt);dt===void 0&&(dt=new WeakMap,h.set(Xt,dt));let wt=dt.get(q);wt===void 0&&(wt=i.getUniformBlockIndex(Xt,q.name),dt.set(q,wt))}function de(q,Xt){const wt=h.get(Xt).get(q);c.get(Xt)!==wt&&(i.uniformBlockBinding(Xt,wt,q.__bindingPointIndex),c.set(Xt,wt))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Ot=null,Wt={},u={},f=new WeakMap,p=[],v=null,b=!1,g=null,m=null,R=null,P=null,E=null,O=null,N=null,C=new ne(0,0,0),U=0,A=!1,T=null,k=null,it=null,tt=null,ut=null,ve.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:zt,disable:le,bindFramebuffer:Ce,drawBuffers:he,useProgram:Re,setBlending:G,setMaterial:Pe,setFlipSided:mt,setCullFace:Mt,setLineWidth:ct,setPolygonOffset:Et,setScissorTest:gt,activeTexture:D,bindTexture:_,unbindTexture:o,compressedTexImage2D:w,compressedTexImage3D:S,texImage2D:St,texImage3D:Ct,updateUBOMapping:ae,uniformBlockBinding:de,texStorage2D:Tt,texStorage3D:J,texSubImage2D:L,texSubImage3D:V,compressedTexSubImage2D:z,compressedTexSubImage3D:Q,scissor:Pt,viewport:kt,reset:Ie}}function Mx(i,t,e,n,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,_){return p?new OffscreenCanvas(D,_):ko("canvas")}function b(D,_,o){let w=1;const S=gt(D);if((S.width>o||S.height>o)&&(w=o/Math.max(S.width,S.height)),w<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const L=Math.floor(w*S.width),V=Math.floor(w*S.height);u===void 0&&(u=v(L,V));const z=_?v(L,V):u;return z.width=L,z.height=V,z.getContext("2d").drawImage(D,0,0,L,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+V+")."),z}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(D,_,o,w,S=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let L=_;if(_===i.RED&&(o===i.FLOAT&&(L=i.R32F),o===i.HALF_FLOAT&&(L=i.R16F),o===i.UNSIGNED_BYTE&&(L=i.R8)),_===i.RED_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.R8UI),o===i.UNSIGNED_SHORT&&(L=i.R16UI),o===i.UNSIGNED_INT&&(L=i.R32UI),o===i.BYTE&&(L=i.R8I),o===i.SHORT&&(L=i.R16I),o===i.INT&&(L=i.R32I)),_===i.RG&&(o===i.FLOAT&&(L=i.RG32F),o===i.HALF_FLOAT&&(L=i.RG16F),o===i.UNSIGNED_BYTE&&(L=i.RG8)),_===i.RG_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RG8UI),o===i.UNSIGNED_SHORT&&(L=i.RG16UI),o===i.UNSIGNED_INT&&(L=i.RG32UI),o===i.BYTE&&(L=i.RG8I),o===i.SHORT&&(L=i.RG16I),o===i.INT&&(L=i.RG32I)),_===i.RGB_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RGB8UI),o===i.UNSIGNED_SHORT&&(L=i.RGB16UI),o===i.UNSIGNED_INT&&(L=i.RGB32UI),o===i.BYTE&&(L=i.RGB8I),o===i.SHORT&&(L=i.RGB16I),o===i.INT&&(L=i.RGB32I)),_===i.RGBA_INTEGER&&(o===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),o===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),o===i.UNSIGNED_INT&&(L=i.RGBA32UI),o===i.BYTE&&(L=i.RGBA8I),o===i.SHORT&&(L=i.RGBA16I),o===i.INT&&(L=i.RGBA32I)),_===i.RGB&&o===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),_===i.RGBA){const V=S?Qa:Ye.getTransfer(w);o===i.FLOAT&&(L=i.RGBA32F),o===i.HALF_FLOAT&&(L=i.RGBA16F),o===i.UNSIGNED_BYTE&&(L=V===Qe?i.SRGB8_ALPHA8:i.RGBA8),o===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),o===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function E(D,_){let o;return D?_===null||_===nr||_===Io?o=i.DEPTH24_STENCIL8:_===Ji?o=i.DEPTH32F_STENCIL8:_===Lo&&(o=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===nr||_===Io?o=i.DEPTH_COMPONENT24:_===Ji?o=i.DEPTH_COMPONENT32F:_===Lo&&(o=i.DEPTH_COMPONENT16),o}function O(D,_){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ci&&D.minFilter!==Fn?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function N(D){const _=D.target;_.removeEventListener("dispose",N),U(_),_.isVideoTexture&&d.delete(_)}function C(D){const _=D.target;_.removeEventListener("dispose",C),T(_)}function U(D){const _=n.get(D);if(_.__webglInit===void 0)return;const o=D.source,w=f.get(o);if(w){const S=w[_.__cacheKey];S.usedTimes--,S.usedTimes===0&&A(D),Object.keys(w).length===0&&f.delete(o)}n.remove(D)}function A(D){const _=n.get(D);i.deleteTexture(_.__webglTexture);const o=D.source,w=f.get(o);delete w[_.__cacheKey],a.memory.textures--}function T(D){const _=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(_.__webglFramebuffer[w]))for(let S=0;S<_.__webglFramebuffer[w].length;S++)i.deleteFramebuffer(_.__webglFramebuffer[w][S]);else i.deleteFramebuffer(_.__webglFramebuffer[w]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[w])}else{if(Array.isArray(_.__webglFramebuffer))for(let w=0;w<_.__webglFramebuffer.length;w++)i.deleteFramebuffer(_.__webglFramebuffer[w]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let w=0;w<_.__webglColorRenderbuffer.length;w++)_.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[w]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const o=D.textures;for(let w=0,S=o.length;w<S;w++){const L=n.get(o[w]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(o[w])}n.remove(D)}let k=0;function it(){k=0}function tt(){const D=k;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function ut(D){const _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function pt(D,_){const o=n.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.version>0&&o.__version!==D.version){const w=D.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(o,D,_);return}}e.bindTexture(i.TEXTURE_2D,o.__webglTexture,i.TEXTURE0+_)}function ft(D,_){const o=n.get(D);if(D.version>0&&o.__version!==D.version){j(o,D,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,o.__webglTexture,i.TEXTURE0+_)}function yt(D,_){const o=n.get(D);if(D.version>0&&o.__version!==D.version){j(o,D,_);return}e.bindTexture(i.TEXTURE_3D,o.__webglTexture,i.TEXTURE0+_)}function lt(D,_){const o=n.get(D);if(D.version>0&&o.__version!==D.version){Rt(o,D,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,o.__webglTexture,i.TEXTURE0+_)}const Ot={[er]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},Wt={[Ci]:i.NEAREST,[Yp]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},Jt={[Jp]:i.NEVER,[im]:i.ALWAYS,[jp]:i.LESS,[Lf]:i.LEQUAL,[Qp]:i.EQUAL,[nm]:i.GEQUAL,[tm]:i.GREATER,[em]:i.NOTEQUAL};function Ht(D,_){if(_.type===Ji&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Fn||_.magFilter===Rl||_.magFilter===ia||_.magFilter===Zs||_.minFilter===Fn||_.minFilter===Rl||_.minFilter===ia||_.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ot[_.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ot[_.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ot[_.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Wt[_.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Wt[_.minFilter]),_.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Jt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ci||_.minFilter!==ia&&_.minFilter!==Zs||_.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const o=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ve(D,_){let o=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",N));const w=_.source;let S=f.get(w);S===void 0&&(S={},f.set(w,S));const L=ut(_);if(L!==D.__cacheKey){S[L]===void 0&&(S[L]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,o=!0),S[L].usedTimes++;const V=S[D.__cacheKey];V!==void 0&&(S[D.__cacheKey].usedTimes--,V.usedTimes===0&&A(_)),D.__cacheKey=L,D.__webglTexture=S[L].texture}return o}function j(D,_,o){let w=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(w=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(w=i.TEXTURE_3D);const S=ve(D,_),L=_.source;e.bindTexture(w,D.__webglTexture,i.TEXTURE0+o);const V=n.get(L);if(L.version!==V.__version||S===!0){e.activeTexture(i.TEXTURE0+o);const z=Ye.getPrimaries(Ye.workingColorSpace),Q=_.colorSpace===vs?null:Ye.getPrimaries(_.colorSpace),Tt=_.colorSpace===vs||z===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let J=b(_.image,!1,s.maxTextureSize);J=Et(_,J);const St=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type);let Pt=P(_.internalFormat,St,Ct,_.colorSpace,_.isVideoTexture);Ht(w,_);let kt;const ae=_.mipmaps,de=_.isVideoTexture!==!0,Ie=V.__version===void 0||S===!0,q=L.dataReady,Xt=O(_,J);if(_.isDepthTexture)Pt=E(_.format===No,_.type),Ie&&(de?e.texStorage2D(i.TEXTURE_2D,1,Pt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Pt,J.width,J.height,0,St,Ct,null));else if(_.isDataTexture)if(ae.length>0){de&&Ie&&e.texStorage2D(i.TEXTURE_2D,Xt,Pt,ae[0].width,ae[0].height);for(let dt=0,wt=ae.length;dt<wt;dt++)kt=ae[dt],de?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,St,Ct,kt.data):e.texImage2D(i.TEXTURE_2D,dt,Pt,kt.width,kt.height,0,St,Ct,kt.data);_.generateMipmaps=!1}else de?(Ie&&e.texStorage2D(i.TEXTURE_2D,Xt,Pt,J.width,J.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,St,Ct,J.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,J.width,J.height,0,St,Ct,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){de&&Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Pt,ae[0].width,ae[0].height,J.depth);for(let dt=0,wt=ae.length;dt<wt;dt++)if(kt=ae[dt],_.format!==Ti)if(St!==null)if(de){if(q)if(_.layerUpdates.size>0){const Yt=Cu(kt.width,kt.height,_.format,_.type);for(const qt of _.layerUpdates){const Me=kt.data.subarray(qt*Yt/kt.data.BYTES_PER_ELEMENT,(qt+1)*Yt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,qt,kt.width,kt.height,1,St,Me)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,J.depth,St,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Pt,kt.width,kt.height,J.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,kt.width,kt.height,J.depth,St,Ct,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Pt,kt.width,kt.height,J.depth,0,St,Ct,kt.data)}else{de&&Ie&&e.texStorage2D(i.TEXTURE_2D,Xt,Pt,ae[0].width,ae[0].height);for(let dt=0,wt=ae.length;dt<wt;dt++)kt=ae[dt],_.format!==Ti?St!==null?de?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,St,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Pt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,kt.width,kt.height,St,Ct,kt.data):e.texImage2D(i.TEXTURE_2D,dt,Pt,kt.width,kt.height,0,St,Ct,kt.data)}else if(_.isDataArrayTexture)if(de){if(Ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,Pt,J.width,J.height,J.depth),q)if(_.layerUpdates.size>0){const dt=Cu(J.width,J.height,_.format,_.type);for(const wt of _.layerUpdates){const Yt=J.data.subarray(wt*dt/J.data.BYTES_PER_ELEMENT,(wt+1)*dt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,J.width,J.height,1,St,Ct,Yt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,St,Ct,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,J.width,J.height,J.depth,0,St,Ct,J.data);else if(_.isData3DTexture)de?(Ie&&e.texStorage3D(i.TEXTURE_3D,Xt,Pt,J.width,J.height,J.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,St,Ct,J.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,J.width,J.height,J.depth,0,St,Ct,J.data);else if(_.isFramebufferTexture){if(Ie)if(de)e.texStorage2D(i.TEXTURE_2D,Xt,Pt,J.width,J.height);else{let dt=J.width,wt=J.height;for(let Yt=0;Yt<Xt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Pt,dt,wt,0,St,Ct,null),dt>>=1,wt>>=1}}else if(ae.length>0){if(de&&Ie){const dt=gt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Xt,Pt,dt.width,dt.height)}for(let dt=0,wt=ae.length;dt<wt;dt++)kt=ae[dt],de?q&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St,Ct,kt):e.texImage2D(i.TEXTURE_2D,dt,Pt,St,Ct,kt);_.generateMipmaps=!1}else if(de){if(Ie){const dt=gt(J);e.texStorage2D(i.TEXTURE_2D,Xt,Pt,dt.width,dt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ct,J)}else e.texImage2D(i.TEXTURE_2D,0,Pt,St,Ct,J);g(_)&&m(w),V.__version=L.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function Rt(D,_,o){if(_.image.length!==6)return;const w=ve(D,_),S=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+o);const L=n.get(S);if(S.version!==L.__version||w===!0){e.activeTexture(i.TEXTURE0+o);const V=Ye.getPrimaries(Ye.workingColorSpace),z=_.colorSpace===vs?null:Ye.getPrimaries(_.colorSpace),Q=_.colorSpace===vs||V===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const Tt=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,St=[];for(let wt=0;wt<6;wt++)!Tt&&!J?St[wt]=b(_.image[wt],!0,s.maxCubemapSize):St[wt]=J?_.image[wt].image:_.image[wt],St[wt]=Et(_,St[wt]);const Ct=St[0],Pt=r.convert(_.format,_.colorSpace),kt=r.convert(_.type),ae=P(_.internalFormat,Pt,kt,_.colorSpace),de=_.isVideoTexture!==!0,Ie=L.__version===void 0||w===!0,q=S.dataReady;let Xt=O(_,Ct);Ht(i.TEXTURE_CUBE_MAP,_);let dt;if(Tt){de&&Ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ae,Ct.width,Ct.height);for(let wt=0;wt<6;wt++){dt=St[wt].mipmaps;for(let Yt=0;Yt<dt.length;Yt++){const qt=dt[Yt];_.format!==Ti?Pt!==null?de?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,0,0,qt.width,qt.height,Pt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,ae,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,0,0,qt.width,qt.height,Pt,kt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt,ae,qt.width,qt.height,0,Pt,kt,qt.data)}}}else{if(dt=_.mipmaps,de&&Ie){dt.length>0&&Xt++;const wt=gt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ae,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(J){de?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,St[wt].width,St[wt].height,Pt,kt,St[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ae,St[wt].width,St[wt].height,0,Pt,kt,St[wt].data);for(let Yt=0;Yt<dt.length;Yt++){const Me=dt[Yt].image[wt].image;de?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,0,0,Me.width,Me.height,Pt,kt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,ae,Me.width,Me.height,0,Pt,kt,Me.data)}}else{de?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Pt,kt,St[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ae,Pt,kt,St[wt]);for(let Yt=0;Yt<dt.length;Yt++){const qt=dt[Yt];de?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,0,0,Pt,kt,qt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Yt+1,ae,Pt,kt,qt.image[wt])}}}g(_)&&m(i.TEXTURE_CUBE_MAP),L.__version=S.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function Zt(D,_,o,w,S,L){const V=r.convert(o.format,o.colorSpace),z=r.convert(o.type),Q=P(o.internalFormat,V,z,o.colorSpace),Tt=n.get(_),J=n.get(o);if(J.__renderTarget=_,!Tt.__hasExternalTextures){const St=Math.max(1,_.width>>L),Ct=Math.max(1,_.height>>L);S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?e.texImage3D(S,L,Q,St,Ct,_.depth,0,V,z,null):e.texImage2D(S,L,Q,St,Ct,0,V,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Mt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,w,S,J.__webglTexture,0,mt(_)):(S===i.TEXTURE_2D||S>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,w,S,J.__webglTexture,L),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(D,_,o){if(i.bindRenderbuffer(i.RENDERBUFFER,D),_.depthBuffer){const w=_.depthTexture,S=w&&w.isDepthTexture?w.type:null,L=E(_.stencilBuffer,S),V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=mt(_);Mt(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,L,_.width,_.height):o?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,L,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,L,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,D)}else{const w=_.textures;for(let S=0;S<w.length;S++){const L=w[S],V=r.convert(L.format,L.colorSpace),z=r.convert(L.type),Q=P(L.internalFormat,V,z,L.colorSpace),Tt=mt(_);o&&Mt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Q,_.width,_.height):Mt(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Q,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(D,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const w=n.get(_.depthTexture);w.__renderTarget=_,(!w.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),pt(_.depthTexture,0);const S=w.__webglTexture,L=mt(_);if(_.depthTexture.format===Uo)Mt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else if(_.depthTexture.format===No)Mt(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0);else throw new Error("Unknown depthTexture format")}function Ce(D){const _=n.get(D),o=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){const w=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),w){const S=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,w.removeEventListener("dispose",S)};w.addEventListener("dispose",S),_.__depthDisposeCallback=S}_.__boundDepthTexture=w}if(D.depthTexture&&!_.__autoAllocateDepthBuffer){if(o)throw new Error("target.depthTexture not supported in Cube render targets");le(_.__webglFramebuffer,D)}else if(o){_.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[w]),_.__webglDepthbuffer[w]===void 0)_.__webglDepthbuffer[w]=i.createRenderbuffer(),zt(_.__webglDepthbuffer[w],D,!1);else{const S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=_.__webglDepthbuffer[w];i.bindRenderbuffer(i.RENDERBUFFER,L),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,L)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),zt(_.__webglDepthbuffer,D,!1);else{const w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,S),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,S)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,_,o){const w=n.get(D);_!==void 0&&Zt(w.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),o!==void 0&&Ce(D)}function Re(D){const _=D.texture,o=n.get(D),w=n.get(_);D.addEventListener("dispose",C);const S=D.textures,L=D.isWebGLCubeRenderTarget===!0,V=S.length>1;if(V||(w.__webglTexture===void 0&&(w.__webglTexture=i.createTexture()),w.__version=_.version,a.memory.textures++),L){o.__webglFramebuffer=[];for(let z=0;z<6;z++)if(_.mipmaps&&_.mipmaps.length>0){o.__webglFramebuffer[z]=[];for(let Q=0;Q<_.mipmaps.length;Q++)o.__webglFramebuffer[z][Q]=i.createFramebuffer()}else o.__webglFramebuffer[z]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){o.__webglFramebuffer=[];for(let z=0;z<_.mipmaps.length;z++)o.__webglFramebuffer[z]=i.createFramebuffer()}else o.__webglFramebuffer=i.createFramebuffer();if(V)for(let z=0,Q=S.length;z<Q;z++){const Tt=n.get(S[z]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Mt(D)===!1){o.__webglMultisampledFramebuffer=i.createFramebuffer(),o.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let z=0;z<S.length;z++){const Q=S[z];o.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,o.__webglColorRenderbuffer[z]);const Tt=r.convert(Q.format,Q.colorSpace),J=r.convert(Q.type),St=P(Q.internalFormat,Tt,J,Q.colorSpace,D.isXRRenderTarget===!0),Ct=mt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,St,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,o.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(o.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(o.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(L){e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,_);for(let z=0;z<6;z++)if(_.mipmaps&&_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Zt(o.__webglFramebuffer[z][Q],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q);else Zt(o.__webglFramebuffer[z],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);g(_)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let z=0,Q=S.length;z<Q;z++){const Tt=S[z],J=n.get(Tt);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),Ht(i.TEXTURE_2D,Tt),Zt(o.__webglFramebuffer,D,Tt,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,0),g(Tt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,w.__webglTexture),Ht(z,_),_.mipmaps&&_.mipmaps.length>0)for(let Q=0;Q<_.mipmaps.length;Q++)Zt(o.__webglFramebuffer[Q],D,_,i.COLOR_ATTACHMENT0,z,Q);else Zt(o.__webglFramebuffer,D,_,i.COLOR_ATTACHMENT0,z,0);g(_)&&m(z),e.unbindTexture()}D.depthBuffer&&Ce(D)}function He(D){const _=D.textures;for(let o=0,w=_.length;o<w;o++){const S=_[o];if(g(S)){const L=R(D),V=n.get(S).__webglTexture;e.bindTexture(L,V),m(L),e.unbindTexture()}}}const ye=[],G=[];function Pe(D){if(D.samples>0){if(Mt(D)===!1){const _=D.textures,o=D.width,w=D.height;let S=i.COLOR_BUFFER_BIT;const L=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(D),z=_.length>1;if(z)for(let Q=0;Q<_.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let Q=0;Q<_.length;Q++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(S|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(S|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const Tt=n.get(_[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,o,w,0,0,o,w,S,i.NEAREST),c===!0&&(ye.length=0,G.length=0,ye.push(i.COLOR_ATTACHMENT0+Q),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ye.push(L),G.push(L),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let Q=0;Q<_.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const Tt=n.get(_[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const _=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function mt(D){return Math.min(s.maxSamples,D.samples)}function Mt(D){const _=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(D){const _=a.render.frame;d.get(D)!==_&&(d.set(D,_),D.update())}function Et(D,_){const o=D.colorSpace,w=D.format,S=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||o!==Yr&&o!==vs&&(Ye.getTransfer(o)===Qe?(w!==Ti||S!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",o)),_}function gt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=it,this.setTexture2D=pt,this.setTexture2DArray=ft,this.setTexture3D=yt,this.setTextureCube=lt,this.rebindTextures=he,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=Mt}function yx(i,t){function e(n,s=vs){let r;const a=Ye.getTransfer(s);if(n===ns)return i.UNSIGNED_BYTE;if(n===Rh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.BYTE;if(n===Sf)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===Ch)return i.INT;if(n===nr)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===Vo)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===Ti)return i.RGBA;if(n===Tf)return i.LUMINANCE;if(n===Af)return i.LUMINANCE_ALPHA;if(n===Uo)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===Cf)return i.RED;if(n===Dh)return i.RED_INTEGER;if(n===Rf)return i.RG;if(n===Lh)return i.RG_INTEGER;if(n===Ih)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===qa)if(a===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Kc||n===Jc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pf||n===dh||n===uh||n===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`;class wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ts({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Jr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,l="local-floor",c=1,h=null,d=null,u=null,f=null,p=null,v=null;const b=new wx,g=e.getContextAttributes();let m=null,R=null;const P=[],E=[],O=new ht;let N=null;const C=new oi;C.viewport=new tn;const U=new oi;U.viewport=new tn;const A=[C,U],T=new Xg;let k=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Rt=P[j];return Rt===void 0&&(Rt=new $l,P[j]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(j){let Rt=P[j];return Rt===void 0&&(Rt=new $l,P[j]=Rt),Rt.getGripSpace()},this.getHand=function(j){let Rt=P[j];return Rt===void 0&&(Rt=new $l,P[j]=Rt),Rt.getHandSpace()};function tt(j){const Rt=E.indexOf(j.inputSource);if(Rt===-1)return;const Zt=P[Rt];Zt!==void 0&&(Zt.update(j.inputSource,j.frame,h||a),Zt.dispatchEvent({type:j.type,data:j.inputSource}))}function ut(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",pt);for(let j=0;j<P.length;j++){const Rt=E[j];Rt!==null&&(E[j]=null,P[j].disconnect(Rt))}k=null,it=null,b.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,R=null,ve.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",pt),g.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Zt=null,zt=null,le=null;g.depth&&(le=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Zt=g.stencil?No:Uo,zt=g.stencil?Io:nr);const Ce={colorFormat:e.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new ir(f.textureWidth,f.textureHeight,{format:Ti,type:ns,depthTexture:new Vf(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Zt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Zt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Zt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new ir(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function pt(j){for(let Rt=0;Rt<j.removed.length;Rt++){const Zt=j.removed[Rt],zt=E.indexOf(Zt);zt>=0&&(E[zt]=null,P[zt].disconnect(Zt))}for(let Rt=0;Rt<j.added.length;Rt++){const Zt=j.added[Rt];let zt=E.indexOf(Zt);if(zt===-1){for(let Ce=0;Ce<P.length;Ce++)if(Ce>=E.length){E.push(Zt),zt=Ce;break}else if(E[Ce]===null){E[Ce]=Zt,zt=Ce;break}if(zt===-1)break}const le=P[zt];le&&le.connect(Zt)}}const ft=new F,yt=new F;function lt(j,Rt,Zt){ft.setFromMatrixPosition(Rt.matrixWorld),yt.setFromMatrixPosition(Zt.matrixWorld);const zt=ft.distanceTo(yt),le=Rt.projectionMatrix.elements,Ce=Zt.projectionMatrix.elements,he=le[14]/(le[10]-1),Re=le[14]/(le[10]+1),He=(le[9]+1)/le[5],ye=(le[9]-1)/le[5],G=(le[8]-1)/le[0],Pe=(Ce[8]+1)/Ce[0],mt=he*G,Mt=he*Pe,ct=zt/(-G+Pe),Et=ct*-G;if(Rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Et),j.translateZ(ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),le[10]===-1)j.projectionMatrix.copy(Rt.projectionMatrix),j.projectionMatrixInverse.copy(Rt.projectionMatrixInverse);else{const gt=he+ct,D=Re+ct,_=mt-Et,o=Mt+(zt-Et),w=He*Re/D*gt,S=ye*Re/D*gt;j.projectionMatrix.makePerspective(_,o,w,S,gt,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Ot(j,Rt){Rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Rt=j.near,Zt=j.far;b.texture!==null&&(b.depthNear>0&&(Rt=b.depthNear),b.depthFar>0&&(Zt=b.depthFar)),T.near=U.near=C.near=Rt,T.far=U.far=C.far=Zt,(k!==T.near||it!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),k=T.near,it=T.far),C.layers.mask=j.layers.mask|2,U.layers.mask=j.layers.mask|4,T.layers.mask=C.layers.mask|U.layers.mask;const zt=j.parent,le=T.cameras;Ot(T,zt);for(let Ce=0;Ce<le.length;Ce++)Ot(le[Ce],zt);le.length===2?lt(T,C,U):T.projectionMatrix.copy(C.projectionMatrix),Wt(j,T,zt)};function Wt(j,Rt,Zt){Zt===null?j.matrix.copy(Rt.matrixWorld):(j.matrix.copy(Zt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Rt.projectionMatrix),j.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(T)};let Jt=null;function Ht(j,Rt){if(d=Rt.getViewerPose(h||a),v=Rt,d!==null){const Zt=d.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let zt=!1;Zt.length!==T.cameras.length&&(T.cameras.length=0,zt=!0);for(let he=0;he<Zt.length;he++){const Re=Zt[he];let He=null;if(p!==null)He=p.getViewport(Re);else{const G=u.getViewSubImage(f,Re);He=G.viewport,he===0&&(t.setRenderTargetTextures(R,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(R))}let ye=A[he];ye===void 0&&(ye=new oi,ye.layers.enable(he),ye.viewport=new tn,A[he]=ye),ye.matrix.fromArray(Re.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Re.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(He.x,He.y,He.width,He.height),he===0&&(T.matrix.copy(ye.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),zt===!0&&T.cameras.push(ye)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const he=u.getDepthInformation(Zt[0]);he&&he.isValid&&he.texture&&b.init(t,he,s.renderState)}}for(let Zt=0;Zt<P.length;Zt++){const zt=E[Zt],le=P[Zt];zt!==null&&le!==void 0&&le.update(zt,Rt,h||a)}Jt&&Jt(j,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),v=null}const ve=new e0;ve.setAnimationLoop(Ht),this.setAnimationLoop=function(j){Jt=j},this.dispose=function(){}}}const Os=new ki,Tx=new en;function Ax(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Of(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,R,P,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,R,P):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const R=t.get(m),P=R.envMap,E=R.envMapRotation;P&&(g.envMap.value=P,Os.copy(E),Os.x*=-1,Os.y*=-1,Os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(Os)),g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,R,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*R,g.scale.value=P*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,R){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){const R=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,t,e,n){let s={},r={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,P){const E=P.program;n.uniformBlockBinding(R,E)}function h(R,P){let E=s[R.id];E===void 0&&(v(R),E=d(R),s[R.id]=E,R.addEventListener("dispose",g));const O=P.program;n.updateUBOMapping(R,O);const N=t.render.frame;r[R.id]!==N&&(f(R),r[R.id]=N)}function d(R){const P=u();R.__bindingPointIndex=P;const E=i.createBuffer(),O=R.__size,N=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,O,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,E),E}function u(){for(let R=0;R<l;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const P=s[R.id],E=R.uniforms,O=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,C=E.length;N<C;N++){const U=Array.isArray(E[N])?E[N]:[E[N]];for(let A=0,T=U.length;A<T;A++){const k=U[A];if(p(k,N,A,O)===!0){const it=k.__offset,tt=Array.isArray(k.value)?k.value:[k.value];let ut=0;for(let pt=0;pt<tt.length;pt++){const ft=tt[pt],yt=b(ft);typeof ft=="number"||typeof ft=="boolean"?(k.__data[0]=ft,i.bufferSubData(i.UNIFORM_BUFFER,it+ut,k.__data)):ft.isMatrix3?(k.__data[0]=ft.elements[0],k.__data[1]=ft.elements[1],k.__data[2]=ft.elements[2],k.__data[3]=0,k.__data[4]=ft.elements[3],k.__data[5]=ft.elements[4],k.__data[6]=ft.elements[5],k.__data[7]=0,k.__data[8]=ft.elements[6],k.__data[9]=ft.elements[7],k.__data[10]=ft.elements[8],k.__data[11]=0):(ft.toArray(k.__data,ut),ut+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,P,E,O){const N=R.value,C=P+"_"+E;if(O[C]===void 0)return typeof N=="number"||typeof N=="boolean"?O[C]=N:O[C]=N.clone(),!0;{const U=O[C];if(typeof N=="number"||typeof N=="boolean"){if(U!==N)return O[C]=N,!0}else if(U.equals(N)===!1)return U.copy(N),!0}return!1}function v(R){const P=R.uniforms;let E=0;const O=16;for(let C=0,U=P.length;C<U;C++){const A=Array.isArray(P[C])?P[C]:[P[C]];for(let T=0,k=A.length;T<k;T++){const it=A[T],tt=Array.isArray(it.value)?it.value:[it.value];for(let ut=0,pt=tt.length;ut<pt;ut++){const ft=tt[ut],yt=b(ft),lt=E%O,Ot=lt%yt.boundary,Wt=lt+Ot;E+=Ot,Wt!==0&&O-Wt<yt.storage&&(E+=O-Wt),it.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=E,E+=yt.storage}}}const N=E%O;return N>0&&(E+=O-N),R.__size=E,R.__cache={},this}function b(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function g(R){const P=R.target;P.removeEventListener("dispose",g);const E=a.indexOf(P.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:h,dispose:m}}class Rx{constructor(t={}){const{canvas:e=Mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=new Uint32Array(4),b=new Int32Array(4);let g=null,m=null;const R=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let O=!1;this._outputColorSpace=sn;let N=0,C=0,U=null,A=-1,T=null;const k=new tn,it=new tn;let tt=null;const ut=new ne(0);let pt=0,ft=e.width,yt=e.height,lt=1,Ot=null,Wt=null;const Jt=new tn(0,0,ft,yt),Ht=new tn(0,0,ft,yt);let ve=!1;const j=new zh;let Rt=!1,Zt=!1;const zt=new en,le=new en,Ce=new F,he=new tn,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let He=!1;function ye(){return U===null?lt:1}let G=n;function Pe(M,$){return e.getContext(M,$)}try{const M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ah}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",qt,!1),G===null){const $="webgl2";if(G=Pe($,M),G===null)throw Pe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let mt,Mt,ct,Et,gt,D,_,o,w,S,L,V,z,Q,Tt,J,St,Ct,Pt,kt,ae,de,Ie,q;function Xt(){mt=new z2(G),mt.init(),de=new yx(G,mt),Mt=new L2(G,mt,t,de),ct=new xx(G,mt),Mt.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),Et=new G2(G),gt=new ox,D=new Mx(G,mt,ct,gt,Mt,de,Et),_=new U2(E),o=new O2(E),w=new Zg(G),Ie=new P2(G,w),S=new B2(G,w,Et,Ie),L=new W2(G,S,w,Et),Pt=new V2(G,Mt,D),J=new I2(gt),V=new rx(E,_,o,mt,Mt,Ie,J),z=new Ax(E,gt),Q=new lx,Tt=new px(mt),Ct=new R2(E,_,o,ct,L,p,c),St=new _x(E,L,Mt),q=new Cx(G,Et,Mt,ct),kt=new D2(G,mt,Et),ae=new H2(G,mt,Et),Et.programs=V.programs,E.capabilities=Mt,E.extensions=mt,E.properties=gt,E.renderLists=Q,E.shadowMap=St,E.state=ct,E.info=Et}Xt();const dt=new Ex(E,G);this.xr=dt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const M=mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(M){M!==void 0&&(lt=M,this.setSize(ft,yt,!1))},this.getSize=function(M){return M.set(ft,yt)},this.setSize=function(M,$,st=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ft=M,yt=$,e.width=Math.floor(M*lt),e.height=Math.floor($*lt),st===!0&&(e.style.width=M+"px",e.style.height=$+"px"),this.setViewport(0,0,M,$)},this.getDrawingBufferSize=function(M){return M.set(ft*lt,yt*lt).floor()},this.setDrawingBufferSize=function(M,$,st){ft=M,yt=$,lt=st,e.width=Math.floor(M*st),e.height=Math.floor($*st),this.setViewport(0,0,M,$)},this.getCurrentViewport=function(M){return M.copy(k)},this.getViewport=function(M){return M.copy(Jt)},this.setViewport=function(M,$,st,et){M.isVector4?Jt.set(M.x,M.y,M.z,M.w):Jt.set(M,$,st,et),ct.viewport(k.copy(Jt).multiplyScalar(lt).round())},this.getScissor=function(M){return M.copy(Ht)},this.setScissor=function(M,$,st,et){M.isVector4?Ht.set(M.x,M.y,M.z,M.w):Ht.set(M,$,st,et),ct.scissor(it.copy(Ht).multiplyScalar(lt).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(M){ct.setScissorTest(ve=M)},this.setOpaqueSort=function(M){Ot=M},this.setTransparentSort=function(M){Wt=M},this.getClearColor=function(M){return M.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(M=!0,$=!0,st=!0){let et=0;if(M){let Y=!1;if(U!==null){const Dt=U.texture.format;Y=Dt===Ih||Dt===Lh||Dt===Dh}if(Y){const Dt=U.texture.type,Bt=Dt===ns||Dt===nr||Dt===Lo||Dt===Io||Dt===Rh||Dt===Ph,$t=Ct.getClearColor(),Kt=Ct.getClearAlpha(),fe=$t.r,ce=$t.g,jt=$t.b;Bt?(v[0]=fe,v[1]=ce,v[2]=jt,v[3]=Kt,G.clearBufferuiv(G.COLOR,0,v)):(b[0]=fe,b[1]=ce,b[2]=jt,b[3]=Kt,G.clearBufferiv(G.COLOR,0,b))}else et|=G.COLOR_BUFFER_BIT}$&&(et|=G.DEPTH_BUFFER_BIT),st&&(et|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Ct.dispose(),Q.dispose(),Tt.dispose(),gt.dispose(),_.dispose(),o.dispose(),L.dispose(),Ie.dispose(),q.dispose(),V.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ps),dt.removeEventListener("sessionend",mi),kn.stop()};function wt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=Et.autoReset,$=St.enabled,st=St.autoUpdate,et=St.needsUpdate,Y=St.type;Xt(),Et.autoReset=M,St.enabled=$,St.autoUpdate=st,St.needsUpdate=et,St.type=Y}function qt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Me(M){const $=M.target;$.removeEventListener("dispose",Me),ln($)}function ln(M){Ln(M),gt.remove(M)}function Ln(M){const $=gt.get(M).programs;$!==void 0&&($.forEach(function(st){V.releaseProgram(st)}),M.isShaderMaterial&&V.releaseShaderCache(M))}this.renderBufferDirect=function(M,$,st,et,Y,Dt){$===null&&($=Re);const Bt=Y.isMesh&&Y.matrixWorld.determinant()<0,$t=cr(M,$,st,et,Y);ct.setMaterial(et,Bt);let Kt=st.index,fe=1;if(et.wireframe===!0){if(Kt=S.getWireframeAttribute(st),Kt===void 0)return;fe=2}const ce=st.drawRange,jt=st.attributes.position;let Ee=ce.start*fe,Ue=(ce.start+ce.count)*fe;Dt!==null&&(Ee=Math.max(Ee,Dt.start*fe),Ue=Math.min(Ue,(Dt.start+Dt.count)*fe)),Kt!==null?(Ee=Math.max(Ee,0),Ue=Math.min(Ue,Kt.count)):jt!=null&&(Ee=Math.max(Ee,0),Ue=Math.min(Ue,jt.count));const fn=Ue-Ee;if(fn<0||fn===1/0)return;Ie.setup(Y,et,$t,st,Kt);let rn,Ae=kt;if(Kt!==null&&(rn=w.get(Kt),Ae=ae,Ae.setIndex(rn)),Y.isMesh)et.wireframe===!0?(ct.setLineWidth(et.wireframeLinewidth*ye()),Ae.setMode(G.LINES)):Ae.setMode(G.TRIANGLES);else if(Y.isLine){let re=et.linewidth;re===void 0&&(re=1),ct.setLineWidth(re*ye()),Y.isLineSegments?Ae.setMode(G.LINES):Y.isLineLoop?Ae.setMode(G.LINE_LOOP):Ae.setMode(G.LINE_STRIP)}else Y.isPoints?Ae.setMode(G.POINTS):Y.isSprite&&Ae.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Za("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const re=Y._multiDrawStarts,xn=Y._multiDrawCounts,Ge=Y._multiDrawCount,Mn=Kt?w.get(Kt).bytesPerElement:1,$e=gt.get(et).currentProgram.getUniforms();for(let nn=0;nn<Ge;nn++)$e.setValue(G,"_gl_DrawID",nn),Ae.render(re[nn]/Mn,xn[nn])}else if(Y.isInstancedMesh)Ae.renderInstances(Ee,fn,Y.count);else if(st.isInstancedBufferGeometry){const re=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,xn=Math.min(st.instanceCount,re);Ae.renderInstances(Ee,fn,xn)}else Ae.render(Ee,fn)};function Se(M,$,st){M.transparent===!0&&M.side===qn&&M.forceSinglePass===!1?(M.side=Yn,M.needsUpdate=!0,Ri(M,$,st),M.side=Es,M.needsUpdate=!0,Ri(M,$,st),M.side=qn):Ri(M,$,st)}this.compile=function(M,$,st=null){st===null&&(st=M),m=Tt.get(st),m.init($),P.push(m),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),M!==st&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test($.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const et=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Dt=Y.material;if(Dt)if(Array.isArray(Dt))for(let Bt=0;Bt<Dt.length;Bt++){const $t=Dt[Bt];Se($t,st,Y),et.add($t)}else Se(Dt,st,Y),et.add(Dt)}),m=P.pop(),et},this.compileAsync=function(M,$,st=null){const et=this.compile(M,$,st);return new Promise(Y=>{function Dt(){if(et.forEach(function(Bt){gt.get(Bt).currentProgram.isReady()&&et.delete(Bt)}),et.size===0){Y(M);return}setTimeout(Dt,10)}mt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let vn=null;function In(M){vn&&vn(M)}function Ps(){kn.stop()}function mi(){kn.start()}const kn=new e0;kn.setAnimationLoop(In),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(M){vn=M,dt.setAnimationLoop(M),M===null?kn.stop():kn.start()},dt.addEventListener("sessionstart",Ps),dt.addEventListener("sessionend",mi),this.render=function(M,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera($),$=dt.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,$,U),m=Tt.get(M,P.length),m.init($),P.push(m),le.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(le),Zt=this.localClippingEnabled,Rt=J.init(this.clippingPlanes,Zt),g=Q.get(M,R.length),g.init(),R.push(g),dt.enabled===!0&&dt.isPresenting===!0){const Dt=E.xr.getDepthSensingMesh();Dt!==null&&gi(Dt,$,-1/0,E.sortObjects)}gi(M,$,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(Ot,Wt),He=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,He&&Ct.addToRenderList(g,M),this.info.render.frame++,Rt===!0&&J.beginShadows();const st=m.state.shadowsArray;St.render(st,M,$),Rt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,Y=g.transmissive;if(m.setupLights(),$.isArrayCamera){const Dt=$.cameras;if(Y.length>0)for(let Bt=0,$t=Dt.length;Bt<$t;Bt++){const Kt=Dt[Bt];or(et,Y,M,Kt)}He&&Ct.render(M);for(let Bt=0,$t=Dt.length;Bt<$t;Bt++){const Kt=Dt[Bt];hi(g,M,Kt,Kt.viewport)}}else Y.length>0&&or(et,Y,M,$),He&&Ct.render(M),hi(g,M,$);U!==null&&C===0&&(D.updateMultisampleRenderTarget(U),D.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(E,M,$),Ie.resetDefaultState(),A=-1,T=null,P.pop(),P.length>0?(m=P[P.length-1],Rt===!0&&J.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function gi(M,$,st,et){if(M.visible===!1)return;if(M.layers.test($.layers)){if(M.isGroup)st=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update($);else if(M.isLight)m.pushLight(M),M.castShadow&&m.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){et&&he.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);const Bt=L.update(M),$t=M.material;$t.visible&&g.push(M,Bt,$t,st,he.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){const Bt=L.update(M),$t=M.material;if(et&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),he.copy(M.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),he.copy(Bt.boundingSphere.center)),he.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray($t)){const Kt=Bt.groups;for(let fe=0,ce=Kt.length;fe<ce;fe++){const jt=Kt[fe],Ee=$t[jt.materialIndex];Ee&&Ee.visible&&g.push(M,Bt,Ee,st,he.z,jt)}}else $t.visible&&g.push(M,Bt,$t,st,he.z,null)}}const Dt=M.children;for(let Bt=0,$t=Dt.length;Bt<$t;Bt++)gi(Dt[Bt],$,st,et)}function hi(M,$,st,et){const Y=M.opaque,Dt=M.transmissive,Bt=M.transparent;m.setupLightsView(st),Rt===!0&&J.setGlobalState(E.clippingPlanes,st),et&&ct.viewport(k.copy(et)),Y.length>0&&rs(Y,$,st),Dt.length>0&&rs(Dt,$,st),Bt.length>0&&rs(Bt,$,st),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function or(M,$,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new ir(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Vo:ns,minFilter:Zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const Dt=m.state.transmissionRenderTarget[et.id],Bt=et.viewport||k;Dt.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);const $t=E.getRenderTarget();E.setRenderTarget(Dt),E.getClearColor(ut),pt=E.getClearAlpha(),pt<1&&E.setClearColor(16777215,.5),E.clear(),He&&Ct.render(st);const Kt=E.toneMapping;E.toneMapping=bs;const fe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),Rt===!0&&J.setGlobalState(E.clippingPlanes,et),rs(M,st,et),D.updateMultisampleRenderTarget(Dt),D.updateRenderTargetMipmap(Dt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let jt=0,Ee=$.length;jt<Ee;jt++){const Ue=$[jt],fn=Ue.object,rn=Ue.geometry,Ae=Ue.material,re=Ue.group;if(Ae.side===qn&&fn.layers.test(et.layers)){const xn=Ae.side;Ae.side=Yn,Ae.needsUpdate=!0,ar(fn,st,et,rn,Ae,re),Ae.side=xn,Ae.needsUpdate=!0,ce=!0}}ce===!0&&(D.updateMultisampleRenderTarget(Dt),D.updateRenderTargetMipmap(Dt))}E.setRenderTarget($t),E.setClearColor(ut,pt),fe!==void 0&&(et.viewport=fe),E.toneMapping=Kt}function rs(M,$,st){const et=$.isScene===!0?$.overrideMaterial:null;for(let Y=0,Dt=M.length;Y<Dt;Y++){const Bt=M[Y],$t=Bt.object,Kt=Bt.geometry,fe=Bt.group;let ce=Bt.material;ce.allowOverride===!0&&et!==null&&(ce=et),$t.layers.test(st.layers)&&ar($t,$,st,Kt,ce,fe)}}function ar(M,$,st,et,Y,Dt){M.onBeforeRender(E,$,st,et,Y,Dt),M.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(E,$,st,et,M,Dt),Y.transparent===!0&&Y.side===qn&&Y.forceSinglePass===!1?(Y.side=Yn,Y.needsUpdate=!0,E.renderBufferDirect(st,$,et,Y,M,Dt),Y.side=Es,Y.needsUpdate=!0,E.renderBufferDirect(st,$,et,Y,M,Dt),Y.side=qn):E.renderBufferDirect(st,$,et,Y,M,Dt),M.onAfterRender(E,$,st,et,Y,Dt)}function Ri(M,$,st){$.isScene!==!0&&($=Re);const et=gt.get(M),Y=m.state.lights,Dt=m.state.shadowsArray,Bt=Y.state.version,$t=V.getParameters(M,Y.state,Dt,$,st),Kt=V.getProgramCacheKey($t);let fe=et.programs;et.environment=M.isMeshStandardMaterial?$.environment:null,et.fog=$.fog,et.envMap=(M.isMeshStandardMaterial?o:_).get(M.envMap||et.environment),et.envMapRotation=et.environment!==null&&M.envMap===null?$.environmentRotation:M.envMapRotation,fe===void 0&&(M.addEventListener("dispose",Me),fe=new Map,et.programs=fe);let ce=fe.get(Kt);if(ce!==void 0){if(et.currentProgram===ce&&et.lightsStateVersion===Bt)return no(M,$t),ce}else $t.uniforms=V.getUniforms(M),M.onBeforeCompile($t,E),ce=V.acquireProgram($t,Kt),fe.set(Kt,ce),et.uniforms=$t.uniforms;const jt=et.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(jt.clippingPlanes=J.uniform),no(M,$t),et.needsLights=hr(M),et.lightsStateVersion=Bt,et.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.directionalShadowMap.value=Y.state.directionalShadowMap,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotShadowMap.value=Y.state.spotShadowMap,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMap.value=Y.state.pointShadowMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=ce,et.uniformsList=null,ce}function lr(M){if(M.uniformsList===null){const $=M.currentProgram.getUniforms();M.uniformsList=$a.seqWithValue($.seq,M.uniforms)}return M.uniformsList}function no(M,$){const st=gt.get(M);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.batchingColor=$.batchingColor,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.instancingMorph=$.instancingMorph,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function cr(M,$,st,et,Y){$.isScene!==!0&&($=Re),D.resetTextureUnits();const Dt=$.fog,Bt=et.isMeshStandardMaterial?$.environment:null,$t=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Yr,Kt=(et.isMeshStandardMaterial?o:_).get(et.envMap||Bt),fe=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ce=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),jt=!!st.morphAttributes.position,Ee=!!st.morphAttributes.normal,Ue=!!st.morphAttributes.color;let fn=bs;et.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(fn=E.toneMapping);const rn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ae=rn!==void 0?rn.length:0,re=gt.get(et),xn=m.state.lights;if(Rt===!0&&(Zt===!0||M!==T)){const Tn=M===T&&et.id===A;J.setState(et,M,Tn)}let Ge=!1;et.version===re.__version?(re.needsLights&&re.lightsStateVersion!==xn.state.version||re.outputColorSpace!==$t||Y.isBatchedMesh&&re.batching===!1||!Y.isBatchedMesh&&re.batching===!0||Y.isBatchedMesh&&re.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&re.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&re.instancing===!1||!Y.isInstancedMesh&&re.instancing===!0||Y.isSkinnedMesh&&re.skinning===!1||!Y.isSkinnedMesh&&re.skinning===!0||Y.isInstancedMesh&&re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&re.instancingMorph===!1&&Y.morphTexture!==null||re.envMap!==Kt||et.fog===!0&&re.fog!==Dt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==J.numPlanes||re.numIntersection!==J.numIntersection)||re.vertexAlphas!==fe||re.vertexTangents!==ce||re.morphTargets!==jt||re.morphNormals!==Ee||re.morphColors!==Ue||re.toneMapping!==fn||re.morphTargetsCount!==Ae)&&(Ge=!0):(Ge=!0,re.__version=et.version);let Mn=re.currentProgram;Ge===!0&&(Mn=Ri(et,$,Y));let $e=!1,nn=!1,_i=!1;const Ve=Mn.getUniforms(),gn=re.uniforms;if(ct.useProgram(Mn.program)&&($e=!0,nn=!0,_i=!0),et.id!==A&&(A=et.id,nn=!0),$e||T!==M){ct.buffers.depth.getReversed()?(zt.copy(M.projectionMatrix),Sm(zt),bm(zt),Ve.setValue(G,"projectionMatrix",zt)):Ve.setValue(G,"projectionMatrix",M.projectionMatrix),Ve.setValue(G,"viewMatrix",M.matrixWorldInverse);const cn=Ve.map.cameraPosition;cn!==void 0&&cn.setValue(G,Ce.setFromMatrixPosition(M.matrixWorld)),Mt.logarithmicDepthBuffer&&Ve.setValue(G,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ve.setValue(G,"isOrthographic",M.isOrthographicCamera===!0),T!==M&&(T=M,nn=!0,_i=!0)}if(Y.isSkinnedMesh){Ve.setOptional(G,Y,"bindMatrix"),Ve.setOptional(G,Y,"bindMatrixInverse");const Tn=Y.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ve.setValue(G,"boneTexture",Tn.boneTexture,D))}Y.isBatchedMesh&&(Ve.setOptional(G,Y,"batchingTexture"),Ve.setValue(G,"batchingTexture",Y._matricesTexture,D),Ve.setOptional(G,Y,"batchingIdTexture"),Ve.setValue(G,"batchingIdTexture",Y._indirectTexture,D),Ve.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ve.setValue(G,"batchingColorTexture",Y._colorsTexture,D));const Bn=st.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Pt.update(Y,st,Mn),(nn||re.receiveShadow!==Y.receiveShadow)&&(re.receiveShadow=Y.receiveShadow,Ve.setValue(G,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(gn.envMap.value=Kt,gn.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&$.environment!==null&&(gn.envMapIntensity.value=$.environmentIntensity),nn&&(Ve.setValue(G,"toneMappingExposure",E.toneMappingExposure),re.needsLights&&io(gn,_i),Dt&&et.fog===!0&&z.refreshFogUniforms(gn,Dt),z.refreshMaterialUniforms(gn,et,lt,yt,m.state.transmissionRenderTarget[M.id]),$a.upload(G,lr(re),gn,D)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&($a.upload(G,lr(re),gn,D),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ve.setValue(G,"center",Y.center),Ve.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Ve.setValue(G,"normalMatrix",Y.normalMatrix),Ve.setValue(G,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Tn=et.uniformsGroups;for(let cn=0,Ke=Tn.length;cn<Ke;cn++){const di=Tn[cn];q.update(di,Mn),q.bind(di,Mn)}}return Mn}function io(M,$){M.ambientLightColor.needsUpdate=$,M.lightProbe.needsUpdate=$,M.directionalLights.needsUpdate=$,M.directionalLightShadows.needsUpdate=$,M.pointLights.needsUpdate=$,M.pointLightShadows.needsUpdate=$,M.spotLights.needsUpdate=$,M.spotLightShadows.needsUpdate=$,M.rectAreaLights.needsUpdate=$,M.hemisphereLights.needsUpdate=$}function hr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,$,st){const et=gt.get(M);et.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),gt.get(M.texture).__webglTexture=$,gt.get(M.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,$){const st=gt.get(M);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0};const so=G.createFramebuffer();this.setRenderTarget=function(M,$=0,st=0){U=M,N=$,C=st;let et=!0,Y=null,Dt=!1,Bt=!1;if(M){const Kt=gt.get(M);if(Kt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(G.FRAMEBUFFER,null),et=!1;else if(Kt.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(Kt.__hasExternalTextures)D.rebindTextures(M,gt.get(M.texture).__webglTexture,gt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const jt=M.depthTexture;if(Kt.__boundDepthTexture!==jt){if(jt!==null&&gt.has(jt)&&(M.width!==jt.image.width||M.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}const fe=M.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Bt=!0);const ce=gt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?Y=ce[$][st]:Y=ce[$],Dt=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?Y=gt.get(M).__webglMultisampledFramebuffer:Array.isArray(ce)?Y=ce[st]:Y=ce,k.copy(M.viewport),it.copy(M.scissor),tt=M.scissorTest}else k.copy(Jt).multiplyScalar(lt).floor(),it.copy(Ht).multiplyScalar(lt).floor(),tt=ve;if(st!==0&&(Y=so),ct.bindFramebuffer(G.FRAMEBUFFER,Y)&&et&&ct.drawBuffers(M,Y),ct.viewport(k),ct.scissor(it),ct.setScissorTest(tt),Dt){const Kt=gt.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Kt.__webglTexture,st)}else if(Bt){const Kt=gt.get(M.texture),fe=$;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.__webglTexture,st,fe)}else if(M!==null&&st!==0){const Kt=gt.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Kt.__webglTexture,st)}A=-1},this.readRenderTargetPixels=function(M,$,st,et,Y,Dt,Bt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&($t=$t[Bt]),$t){ct.bindFramebuffer(G.FRAMEBUFFER,$t);try{const Kt=M.texture,fe=Kt.format,ce=Kt.type;if(!Mt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=M.width-et&&st>=0&&st<=M.height-Y&&G.readPixels($,st,et,Y,de.convert(fe),de.convert(ce),Dt)}finally{const Kt=U!==null?gt.get(U).__webglFramebuffer:null;ct.bindFramebuffer(G.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(M,$,st,et,Y,Dt,Bt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=gt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Bt!==void 0&&($t=$t[Bt]),$t)if($>=0&&$<=M.width-et&&st>=0&&st<=M.height-Y){ct.bindFramebuffer(G.FRAMEBUFFER,$t);const Kt=M.texture,fe=Kt.format,ce=Kt.type;if(!Mt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.bufferData(G.PIXEL_PACK_BUFFER,Dt.byteLength,G.STREAM_READ),G.readPixels($,st,et,Y,de.convert(fe),de.convert(ce),0);const Ee=U!==null?gt.get(U).__webglFramebuffer:null;ct.bindFramebuffer(G.FRAMEBUFFER,Ee);const Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ym(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Dt),G.deleteBuffer(jt),G.deleteSync(Ue),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,$=null,st=0){const et=Math.pow(2,-st),Y=Math.floor(M.image.width*et),Dt=Math.floor(M.image.height*et),Bt=$!==null?$.x:0,$t=$!==null?$.y:0;D.setTexture2D(M,0),G.copyTexSubImage2D(G.TEXTURE_2D,st,0,0,Bt,$t,Y,Dt),ct.unbindTexture()};const ro=G.createFramebuffer(),oo=G.createFramebuffer();this.copyTextureToTexture=function(M,$,st=null,et=null,Y=0,Dt=null){Dt===null&&(Y!==0?(Za("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=Y,Y=0):Dt=0);let Bt,$t,Kt,fe,ce,jt,Ee,Ue,fn;const rn=M.isCompressedTexture?M.mipmaps[Dt]:M.image;if(st!==null)Bt=st.max.x-st.min.x,$t=st.max.y-st.min.y,Kt=st.isBox3?st.max.z-st.min.z:1,fe=st.min.x,ce=st.min.y,jt=st.isBox3?st.min.z:0;else{const Bn=Math.pow(2,-Y);Bt=Math.floor(rn.width*Bn),$t=Math.floor(rn.height*Bn),M.isDataArrayTexture?Kt=rn.depth:M.isData3DTexture?Kt=Math.floor(rn.depth*Bn):Kt=1,fe=0,ce=0,jt=0}et!==null?(Ee=et.x,Ue=et.y,fn=et.z):(Ee=0,Ue=0,fn=0);const Ae=de.convert($.format),re=de.convert($.type);let xn;$.isData3DTexture?(D.setTexture3D($,0),xn=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),xn=G.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),xn=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);const Ge=G.getParameter(G.UNPACK_ROW_LENGTH),Mn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),$e=G.getParameter(G.UNPACK_SKIP_PIXELS),nn=G.getParameter(G.UNPACK_SKIP_ROWS),_i=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,rn.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,rn.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,fe),G.pixelStorei(G.UNPACK_SKIP_ROWS,ce),G.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);const Ve=M.isDataArrayTexture||M.isData3DTexture,gn=$.isDataArrayTexture||$.isData3DTexture;if(M.isDepthTexture){const Bn=gt.get(M),Tn=gt.get($),cn=gt.get(Bn.__renderTarget),Ke=gt.get(Tn.__renderTarget);ct.bindFramebuffer(G.READ_FRAMEBUFFER,cn.__webglFramebuffer),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let di=0;di<Kt;di++)Ve&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gt.get(M).__webglTexture,Y,jt+di),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gt.get($).__webglTexture,Dt,fn+di)),G.blitFramebuffer(fe,ce,Bt,$t,Ee,Ue,Bt,$t,G.DEPTH_BUFFER_BIT,G.NEAREST);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||gt.has(M)){const Bn=gt.get(M),Tn=gt.get($);ct.bindFramebuffer(G.READ_FRAMEBUFFER,ro),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,oo);for(let cn=0;cn<Kt;cn++)Ve?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bn.__webglTexture,Y,jt+cn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bn.__webglTexture,Y),gn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,Dt,fn+cn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,Dt),Y!==0?G.blitFramebuffer(fe,ce,Bt,$t,Ee,Ue,Bt,$t,G.COLOR_BUFFER_BIT,G.NEAREST):gn?G.copyTexSubImage3D(xn,Dt,Ee,Ue,fn+cn,fe,ce,Bt,$t):G.copyTexSubImage2D(xn,Dt,Ee,Ue,fe,ce,Bt,$t);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else gn?M.isDataTexture||M.isData3DTexture?G.texSubImage3D(xn,Dt,Ee,Ue,fn,Bt,$t,Kt,Ae,re,rn.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(xn,Dt,Ee,Ue,fn,Bt,$t,Kt,Ae,rn.data):G.texSubImage3D(xn,Dt,Ee,Ue,fn,Bt,$t,Kt,Ae,re,rn):M.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Dt,Ee,Ue,Bt,$t,Ae,re,rn.data):M.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Dt,Ee,Ue,rn.width,rn.height,Ae,rn.data):G.texSubImage2D(G.TEXTURE_2D,Dt,Ee,Ue,Bt,$t,Ae,re,rn);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ge),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),G.pixelStorei(G.UNPACK_SKIP_ROWS,nn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,_i),Dt===0&&$.generateMipmaps&&G.generateMipmap(xn),ct.unbindTexture()},this.copyTextureToTexture3D=function(M,$,st=null,et=null,Y=0){return Za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,$,st,et,Y)},this.initRenderTarget=function(M){gt.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){N=0,C=0,U=null,ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}}function Qu(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ue(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function me(i,t,e,n,s=.08){for(let r=0;r<16;r++){const a=n()*t,l=n()*e,c=24+n()*(Math.min(t,e)*.28),h=i.createRadialGradient(a,l,2,a,l,c),d=n()>.45;h.addColorStop(0,d?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const a=n()*t,l=n()*e,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(a,l,c,c)}}function ge(i,t=1,e=1,n=!1){const s=new $s(i);return s.colorSpace=sn,s.wrapS=n?Ei:er,s.wrapT=n?Ei:er,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function Ir(i,t,e,n,s,r){const a=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,a,t,e-a);const l=16;for(let c=0;c<t;c+=l)i.fillStyle=s,i.fillRect(c,a,2,e-a),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,a,2,e-a);i.fillStyle=r,i.fillRect(0,a-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,a+2,t,3),i.fillRect(0,a-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Px(){const i=Qu(4219),t=(()=>{const[_,o]=ue(256,256);o.fillStyle="#8E3B2E",o.fillRect(0,0,256,256);const w=8,S=256/w;for(let L=0;L<w;L++){const V=(i()-.5)*18;o.fillStyle=`rgb(${142+V}, ${59+V*.45}, ${46+V*.35})`,o.fillRect(L*S,0,S-1,256),o.strokeStyle="rgba(54, 18, 12, 0.24)",o.lineWidth=1.1;for(let z=0;z<6;z++){const Q=L*S+3+i()*(S-6);o.beginPath(),o.moveTo(Q,0),o.bezierCurveTo(Q+(i()-.5)*4,85,Q+(i()-.5)*4,170,Q,256),o.stroke()}o.fillStyle="rgba(42, 16, 12, 0.55)",o.fillRect(L*S+S-2,0,2,256)}return me(o,256,256,i,.08),ge(_,2,1)})(),e=(()=>{const[_,o]=ue(256,256);o.fillStyle="#C9BCA6",o.fillRect(0,0,256,256);for(let w=0;w<28;w++){const S=i()*256,L=i()*256,V=16+i()*48,z=o.createRadialGradient(S,L,2,S,L,V);z.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),z.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=z,o.fillRect(0,0,256,256)}o.strokeStyle="rgba(84, 68, 52, 0.36)",o.lineWidth=1.1;for(let w=0;w<6;w++){let S=i()*256,L=i()*200;o.beginPath(),o.moveTo(S,L);for(let V=0;V<5;V++)S+=(i()-.5)*22,L+=8+i()*16,o.lineTo(S,L);o.stroke()}return o.fillStyle="#735C44",o.fillRect(0,236,256,20),me(o,256,256,i,.11),ge(_,2,1)})(),n=(()=>{const[_,o]=ue(256,256),w=o.createLinearGradient(0,0,0,256);return w.addColorStop(0,"#F0E4CE"),w.addColorStop(1,"#E2D2B4"),o.fillStyle=w,o.fillRect(0,0,256,256),o.fillStyle="#7D5C3C",o.fillRect(0,230,256,26),o.fillStyle="rgba(46, 30, 16, 0.4)",o.fillRect(0,229,256,2),me(o,256,256,i,.08),ge(_,2,1)})(),s=(()=>{const[_,o]=ue(512,512);o.fillStyle="#8F7B64",o.fillRect(0,0,512,512);const w=10,S=512/w;for(let L=0;L<w;L++){const V=L*S,z=(i()-.5)*18;o.fillStyle=`rgb(${142+z}, ${122+z*.8}, ${98+z*.6})`,o.fillRect(0,V,512,S-1),o.fillStyle="rgba(54, 42, 30, 0.5)",o.fillRect(0,V+S-2,512,2)}for(let L=0;L<36;L++){const V=i()*512,z=i()*512,Q=18+i()*52,Tt=o.createRadialGradient(V,z,2,V,z,Q);Tt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Tt.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Tt,o.fillRect(0,0,512,512)}return me(o,512,512,i,.1),ge(_,2,2)})(),r=(()=>{const[_,o]=ue(256,128);o.fillStyle="#7C8E6E",o.fillRect(0,0,256,128);for(let w=0;w<3;w++){const S=10+w*82;o.fillStyle="#6B7D5E",o.fillRect(S,14,72,98),o.strokeStyle="#DFC89E",o.lineWidth=3,o.strokeRect(S+4,18,64,90),o.fillStyle="#D4A14E",o.beginPath(),o.moveTo(S+36,52),o.lineTo(S+44,63),o.lineTo(S+36,74),o.lineTo(S+28,63),o.closePath(),o.fill(),o.fillStyle="#523620",o.beginPath(),o.arc(S+60,62,4,0,Math.PI*2),o.fill()}return me(o,256,128,i,.08),ge(_,1,1,!0)})(),a=(()=>{const[_,o]=ue(256,128);o.fillStyle="#5B3E26",o.fillRect(0,0,256,128);const w=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let S=0;S<2;S++){const L=S===0?58:118;o.fillStyle="#7A5434",o.fillRect(6,L,244,8);let V=12;for(;V<236;){const z=10+Math.floor(i()*11),Q=32+Math.floor(i()*16);o.fillStyle=w[Math.floor(i()*w.length)],o.fillRect(V,L-Q,z-1,Q),o.strokeStyle="rgba(34, 22, 12, 0.5)",o.strokeRect(V,L-Q,z-1,Q),V+=z+1}}return me(o,256,128,i,.07),ge(_,1,1,!0)})(),l=(()=>{const[_,o]=ue(256,256);o.fillStyle="#F0E5CE",o.fillRect(0,0,256,256);const w=32;for(let S=0;S<256;S+=w){o.fillStyle="rgba(132, 149, 108, 0.26)",o.fillRect(S+4,0,12,176),o.fillStyle="rgba(196, 152, 86, 0.24)",o.fillRect(S+19,0,4,176);for(let L=18;L<168;L+=36)o.strokeStyle="rgba(92, 110, 68, 0.58)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S+26,L+12),o.quadraticCurveTo(S+29,L,S+26,L-10),o.stroke(),o.fillStyle="rgba(104, 124, 74, 0.62)",o.beginPath(),o.ellipse(S+23,L+2,3.2,1.8,-.5,0,Math.PI*2),o.ellipse(S+29,L-3,3.2,1.8,.5,0,Math.PI*2),o.fill(),o.fillStyle="rgba(162, 68, 52, 0.72)",o.beginPath(),o.arc(S+26,L-10,2.2,0,Math.PI*2),o.fill()}return Ir(o,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),me(o,256,256,i,.07),ge(_,2,1)})(),c=(()=>{const[_,o]=ue(256,256);o.fillStyle="#EFE4CF",o.fillRect(0,0,256,256),o.strokeStyle="rgba(108, 132, 148, 0.22)",o.lineWidth=1.4;for(let L=-256;L<512;L+=42)o.beginPath(),o.moveTo(L,0),o.lineTo(L+176,176),o.moveTo(L+176,0),o.lineTo(L,176),o.stroke();const w=6,S=4;for(let L=0;L<S;L++)for(let V=0;V<w;V++){const z=(V+L%2*.5)*(256/w),Q=20+L*40;o.fillStyle="rgba(112, 130, 84, 0.65)",o.beginPath(),o.ellipse(z-6,Q+4,5,2.5,-.5,0,Math.PI*2),o.ellipse(z+6,Q+4,5,2.5,.5,0,Math.PI*2),o.fill();const Tt=(L+V)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";o.fillStyle=Tt;for(let J=0;J<5;J++){const St=J/5*Math.PI*2;o.beginPath(),o.arc(z+Math.cos(St)*4.2,Q+Math.sin(St)*4.2,2.8,0,Math.PI*2),o.fill()}o.fillStyle="#D8A852",o.beginPath(),o.arc(z,Q,2.4,0,Math.PI*2),o.fill()}return Ir(o,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),me(o,256,256,i,.07),ge(_,2,1)})(),h=(()=>{const[_,o]=ue(256,256);o.fillStyle="#B89266",o.fillRect(0,0,256,256);const w=8,S=256/w;for(let L=0;L<w;L++){const V=(i()-.5)*22;o.fillStyle=`rgb(${182+V}, ${144+V*.8}, ${100+V*.6})`,o.fillRect(L*S,0,S-1,256),o.strokeStyle="rgba(72, 46, 22, 0.25)",o.lineWidth=1.1;for(let z=0;z<6;z++){const Q=L*S+4+i()*(S-8);o.beginPath(),o.moveTo(Q,0),o.quadraticCurveTo(Q+(i()-.5)*5,128,Q,256),o.stroke()}i()>.5&&(o.fillStyle="rgba(74, 46, 22, 0.38)",o.beginPath(),o.ellipse(L*S+S*.5,40+i()*170,3.5,6,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(54, 34, 16, 0.52)",o.fillRect(L*S+S-2,0,2,256)}return o.fillStyle="#624328",o.fillRect(0,232,256,24),me(o,256,256,i,.08),ge(_,2,1)})(),d=(()=>{const[_,o]=ue(256,256);o.fillStyle="#ECDDC2",o.fillRect(0,0,256,256);for(let w=16;w<170;w+=32)for(let S=16;S<256;S+=32)o.strokeStyle="rgba(154, 114, 62, 0.38)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S,w-10),o.lineTo(S+10,w),o.lineTo(S,w+10),o.lineTo(S-10,w),o.closePath(),o.stroke(),o.fillStyle="rgba(148, 72, 54, 0.45)",o.beginPath(),o.arc(S,w,2.5,0,Math.PI*2),o.fill();return Ir(o,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),me(o,256,256,i,.07),ge(_,2,1)})(),u=(()=>{const[_,o]=ue(512,512);o.fillStyle="#B48A5E",o.fillRect(0,0,512,512);const w=10,S=512/w;for(let L=0;L<w;L++){const V=L*S,z=(i()-.5)*20;o.fillStyle=`rgb(${178+z}, ${136+z*.8}, ${92+z*.6})`,o.fillRect(0,V,512,S-1);const Q=60+i()*390;o.fillStyle="rgba(62, 38, 18, 0.48)",o.fillRect(Q,V,2,S),o.strokeStyle="rgba(84, 54, 28, 0.2)",o.lineWidth=1.2;for(let Tt=0;Tt<5;Tt++){const J=V+6+i()*(S-12);o.beginPath(),o.moveTo(0,J),o.quadraticCurveTo(256,J+(i()-.5)*6,512,J),o.stroke()}i()>.55&&(o.fillStyle="rgba(82, 50, 24, 0.36)",o.beginPath(),o.ellipse(40+i()*430,V+S*.5,6,3,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(58, 36, 18, 0.5)",o.fillRect(0,V+S-2,512,2)}return me(o,512,512,i,.08),ge(_,3,2)})();function f(_){return(_+34)/68*1024}function p(_){return(_+29)/58*1024}function v(_){const[o,w]=ue(1024,1024),S=Qu(_?9921:7713);w.fillStyle=_?"#E4ECF0":"#6E804B",w.fillRect(0,0,1024,1024);for(let V=0;V<120;V++){const z=S()*1024,Q=S()*1024,Tt=45+S()*135,J=w.createRadialGradient(z,Q,4,z,Q,Tt);if(_){const St=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];J.addColorStop(0,St[Math.floor(S()*St.length)])}else{const St=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];J.addColorStop(0,St[Math.floor(S()*St.length)])}J.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=J,w.fillRect(0,0,1024,1024)}function L(V,z,Q,Tt,J=.92){w.save(),w.translate(f(V),p(z)),w.scale(1,Tt/Q*(68/58));const St=Q/68*1024,Ct=w.createRadialGradient(0,0,St*.38,0,0,St);_?(Ct.addColorStop(0,`rgba(206, 212, 214, ${J})`),Ct.addColorStop(.72,`rgba(216, 222, 226, ${J*.72})`),Ct.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ct.addColorStop(0,`rgba(192, 170, 138, ${J})`),Ct.addColorStop(.7,`rgba(182, 160, 128, ${J*.74})`),Ct.addColorStop(1,"rgba(182, 160, 128, 0)")),w.fillStyle=Ct,w.beginPath(),w.arc(0,0,St,0,Math.PI*2),w.fill(),w.restore()}L(.4,5.1,8.8,3.6,.95),L(.3,9.8,3.2,4.4,.85),L(-8.6,1,3.2,6.2,.92),L(-6.2,4.8,3.8,2.8,.85);for(let V=0;V<650;V++){const z=-10.5+S()*20.5,Q=-2.5+S()*12;if(!(Q>2.4&&Q<8.4&&z>-8.5&&z<8.2||z>-10.8&&z<-6.4&&Q>-3.5&&Q<6.5))continue;const J=f(z),St=p(Q),Ct=1+S()*2.2;w.fillStyle=_?S()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":S()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",w.beginPath(),w.ellipse(J,St,Ct,Ct*.72,S()*Math.PI,0,Math.PI*2),w.fill()}for(let V=0;V<720;V++){const z=S()*1024,Q=S()*1024;if(_)w.strokeStyle="rgba(148, 146, 138, 0.28)",w.lineWidth=1,w.beginPath(),w.moveTo(z,Q),w.lineTo(z+(S()-.5)*4,Q-3-S()*4),w.stroke();else if(w.strokeStyle=S()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",w.lineWidth=1.3,w.beginPath(),w.moveTo(z,Q),w.lineTo(z+(S()-.5)*5,Q-4-S()*6),w.stroke(),S()>.9){const Tt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(S()*4)];w.fillStyle=Tt,w.beginPath(),w.arc(z,Q-5,1.8,0,Math.PI*2),w.fill()}}return me(w,1024,1024,S,_?.05:.07),ge(o,1,1,!0)}const b=v(!1),g=v(!0),m=(()=>{const[_,o]=ue(256,128);o.fillStyle="#534F47",o.fillRect(0,0,256,128);for(let w=0;w<3;w++){let S=w%2*-18;for(;S<256;){const L=28+i()*26,V=36+(i()-.5)*6,z=w*42+3,Q=110+Math.floor((i()-.5)*34);o.fillStyle=`rgb(${Q}, ${Q-4}, ${Q-10})`,o.beginPath(),o.roundRect(S+2,z,L-4,V,6),o.fill(),o.strokeStyle="rgba(38, 34, 28, 0.55)",o.lineWidth=2,o.stroke(),S+=L}}return me(o,256,128,i,.07),ge(_,4,1)})(),R=(()=>{const[_,o]=ue(256,128),w=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],S=256/16;for(let L=0;L<16;L++)o.fillStyle=w[L%w.length],o.fillRect(L*S,0,S+1,128);for(let L=0;L<128;L+=4)o.fillStyle=L%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",o.fillRect(0,L,256,2);return me(o,256,128,i,.07),ge(_,1,1)})(),P=(()=>{const[_,o]=ue(256,256);o.fillStyle="#966A42",o.fillRect(0,0,256,256);for(let w=0;w<42;w++){o.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",o.lineWidth=1.5;const S=i()*256;o.beginPath(),o.moveTo(0,S),o.quadraticCurveTo(128,S+(i()-.5)*10,256,S),o.stroke()}return me(o,256,256,i,.08),ge(_,1,1)})(),E=(()=>{const[_,o]=ue(256,256);o.fillStyle="#5F422A",o.fillRect(0,0,256,256);for(let w=0;w<36;w++){o.strokeStyle="rgba(28, 16, 8, 0.32)",o.lineWidth=1.6;const S=i()*256;o.beginPath(),o.moveTo(0,S),o.lineTo(256,S+(i()-.5)*6),o.stroke()}return me(o,256,256,i,.08),ge(_,1,1)})(),O=(()=>{const[_,o]=ue(256,256),w=8,S=256/w,L=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let V=0;V<w;V++)for(let z=0;z<w;z++)o.fillStyle=(z+V)%2===0?L[0]:L[(z+V*2)%2===0?1:3],(z*3+V)%5===0&&(o.fillStyle=L[2]),o.fillRect(z*S,V*S,S,S),o.strokeStyle="rgba(65, 36, 24, 0.28)",o.strokeRect(z*S,V*S,S,S);return me(o,256,256,i,.07),ge(_,1,1)})(),N=(()=>{const[_,o]=ue(128,128);o.fillStyle="#F5EBDA",o.fillRect(0,0,128,128),o.fillStyle="rgba(168, 66, 52, 0.65)";for(let w=0;w<128;w+=16)o.fillRect(w,0,8,128),o.fillRect(0,w,128,8);return me(o,128,128,i,.06),ge(_,1,1)})(),C=(()=>{const[_,o]=ue(128,256);o.fillStyle="#EAE4D8",o.fillRect(0,0,128,256);for(let w=0;w<48;w++){const S=i()*256,L=i()*110,V=10+i()*28;o.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",o.fillRect(L,S,V,2+i()*3)}return me(o,128,256,i,.06),ge(_,1,2)})(),U=(()=>{const[_,o]=ue(256,256);o.fillStyle="#6A7D43",o.fillRect(0,0,256,256);const w=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let S=0;S<240;S++)o.fillStyle=w[Math.floor(i()*w.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return me(o,256,256,i,.08),ge(_,1,1)})(),A=(()=>{const[_,o]=ue(256,256);o.fillStyle="#CFD9DD",o.fillRect(0,0,256,256);const w=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let S=0;S<200;S++)o.fillStyle=w[Math.floor(i()*w.length)],o.beginPath(),o.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return me(o,256,256,i,.06),ge(_,1,1)})(),T=(()=>{const[_,o]=ue(256,256);o.fillStyle="#364A34",o.fillRect(0,0,256,256);const w=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let S=0;S<240;S++)o.fillStyle=w[Math.floor(i()*w.length)],o.beginPath(),o.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),o.fill();return me(o,256,256,i,.07),ge(_,1,1)})(),k=(()=>{const[_,o]=ue(256,256);o.fillStyle="#4B5E52",o.fillRect(0,0,256,256);const w=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let S=0;S<240;S++)o.fillStyle=w[Math.floor(i()*w.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),o.fill();return me(o,256,256,i,.06),ge(_,1,1)})(),it=(()=>{const[_,o]=ue(128,128);return o.fillStyle="#333438",o.fillRect(0,0,128,128),me(o,128,128,i,.12),ge(_,1,1)})(),tt=(()=>{const[_,o]=ue(256,256);o.fillStyle="#4B3E35",o.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32;for(let L=0;L<8;L++){const V=L*32+w%2*16-16,z=(i()-.5)*18;o.fillStyle=`rgb(${78+z}, ${64+z*.8}, ${55+z*.7})`,o.fillRect(V,S,30,30),o.strokeStyle="rgba(26, 20, 16, 0.52)",o.strokeRect(V,S,30,30)}}return me(o,256,256,i,.08),ge(_,2,2)})(),ut=(()=>{const[_,o]=ue(256,256);return o.fillStyle="#E6EEF2",o.fillRect(0,0,256,256),me(o,256,256,i,.06),ge(_,1,1)})(),pt=(()=>{const[_,o]=ue(128,128);return o.fillStyle="#B89468",o.fillRect(0,0,128,128),o.fillStyle="#9C7A52",o.fillRect(0,58,128,12),o.strokeStyle="rgba(66, 46, 24, 0.48)",o.lineWidth=3,o.strokeRect(2,2,124,124),me(o,128,128,i,.1),ge(_,1,1)})(),ft=(()=>{const[_,o]=ue(128,96);return o.fillStyle="#D9E4E8",o.fillRect(0,0,128,54),o.fillStyle="#849A5C",o.fillRect(0,54,128,42),o.fillStyle="#963C2E",o.fillRect(46,42,34,24),o.fillStyle="#4A3C32",o.beginPath(),o.moveTo(40,44),o.lineTo(63,26),o.lineTo(86,44),o.fill(),o.fillStyle="#F2E8D5",o.fillRect(58,50,8,8),me(o,128,96,i,.08),ge(_,1,1,!0)})(),yt=(()=>{const[_,o]=ue(128,128),w=o.createRadialGradient(64,64,6,64,64,58);w.addColorStop(0,"rgba(28, 18, 10, 0.52)"),w.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),w.addColorStop(1,"rgba(28, 18, 10, 0)"),o.fillStyle=w,o.fillRect(0,0,128,128);const S=new $s(_);return S.colorSpace=sn,S})(),lt=(()=>{const[_,o]=ue(256,256);o.fillStyle="#8FA07F",o.fillRect(0,0,256,256),o.strokeStyle="#53432E",o.lineWidth=6,o.strokeRect(18,18,220,220),o.fillStyle="#D5B57B",o.fillRect(28,28,200,200),o.strokeStyle="#6E7F5E",o.lineWidth=4,o.strokeRect(36,36,184,184),o.strokeStyle="#4B3624",o.lineWidth=2.5,o.beginPath(),o.moveTo(128,198),o.quadraticCurveTo(116,140,128,72),o.stroke(),o.fillStyle="#5E784B";for(const[w,S,L]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])o.save(),o.translate(w,S),o.rotate(L),o.beginPath(),o.ellipse(0,0,20,9,0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();o.fillStyle="#B8543A";for(let w=0;w<6;w++){const S=w/6*Math.PI*2;o.beginPath(),o.arc(128+Math.cos(S)*16,86+Math.sin(S)*16,12,0,Math.PI*2),o.fill(),o.stroke()}return o.fillStyle="#E5B85B",o.beginPath(),o.arc(128,86,11,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#38312B",o.fillRect(4,52,30,10),o.fillRect(4,192,30,10),me(o,256,256,i,.1),ge(_,1,1,!0)})(),Ot=(()=>{const[_,o]=ue(256,256);o.fillStyle="#B6844E",o.fillRect(0,0,256,256);for(let w=0;w<5;w++){const S=w*51;o.fillStyle=w%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",o.fillRect(0,S,256,51),o.strokeStyle="rgba(54, 34, 18, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(0,S),o.lineTo(256,S),o.stroke();for(let L=0;L<6;L++){o.strokeStyle="rgba(66, 42, 20, 0.22)",o.lineWidth=1.2,o.beginPath();const V=S+8+L*7;o.moveTo(0,V),o.bezierCurveTo(85,V+(i()-.5)*8,170,V+(i()-.5)*8,256,V),o.stroke()}}for(const[w,S,L]of[[68,84,24],[185,166,18],[142,58,14]])o.strokeStyle="rgba(58, 36, 18, 0.34)",o.lineWidth=3,o.beginPath(),o.arc(w,S,L,0,Math.PI*2),o.stroke();for(let w=0;w<18;w++){o.strokeStyle="rgba(48, 28, 14, 0.38)",o.lineWidth=1.2;const S=20+i()*210,L=15+i()*220;o.beginPath(),o.moveTo(S,L),o.lineTo(S+(i()-.5)*28,L+(i()-.5)*14),o.stroke()}return me(o,256,256,i,.11),ge(_,1,1)})(),Wt=(()=>{const[_,o]=ue(256,256);o.fillStyle="#332E2A",o.fillRect(0,0,256,256),o.strokeStyle="#534B44",o.lineWidth=5,o.strokeRect(14,14,228,228),o.strokeStyle="#201C19",o.lineWidth=3,o.strokeRect(22,22,212,212);for(let w=0;w<420;w++)o.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",o.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return o.strokeStyle="rgba(118, 106, 94, 0.42)",o.lineWidth=2.5,o.beginPath(),o.ellipse(128,128,56,36,0,0,Math.PI*2),o.stroke(),me(o,256,256,i,.08),ge(_,1,1,!0)})(),Jt=(()=>{const[_,o]=ue(256,160);o.fillStyle="#5B3A24",o.fillRect(0,0,256,160),o.strokeStyle="#2D1A0E",o.lineWidth=6,o.strokeRect(4,4,248,152),o.fillStyle="#D8C59E",o.fillRect(18,20,118,92),o.strokeStyle="rgba(92, 68, 42, 0.45)",o.lineWidth=2;for(let S=22;S<136;S+=6)o.beginPath(),o.moveTo(S,20),o.lineTo(S,112),o.stroke();for(let S=24;S<112;S+=6)o.beginPath(),o.moveTo(18,S),o.lineTo(136,S),o.stroke();const w=o.createLinearGradient(148,22,238,96);w.addColorStop(0,"#FFE394"),w.addColorStop(1,"#F2A83B"),o.fillStyle=w,o.fillRect(148,24,90,56),o.strokeStyle="#382212",o.lineWidth=3,o.strokeRect(148,24,90,56),o.strokeStyle="#4E2E14",o.lineWidth=1.5;for(let S=156;S<=230;S+=8)o.beginPath(),o.moveTo(S,48),o.lineTo(S,58),o.stroke();o.strokeStyle="#B83024",o.lineWidth=2.5,o.beginPath(),o.moveTo(192,26),o.lineTo(192,78),o.stroke();for(const S of[46,108,170,218])o.fillStyle="#C99A49",o.beginPath(),o.arc(S,134,11,0,Math.PI*2),o.fill(),o.strokeStyle="#3A2412",o.lineWidth=2,o.stroke();return me(o,256,160,i,.06),ge(_,1,1,!0)})(),Ht=(()=>{const[_,o]=ue(256,160);o.fillStyle="#5C7485",o.fillRect(0,0,256,160),o.strokeStyle="rgba(32, 42, 50, 0.45)",o.lineWidth=2;for(const w of[40,80,120])o.beginPath(),o.moveTo(0,w),o.lineTo(256,w),o.stroke();return o.strokeStyle="#D5BC88",o.lineWidth=3,o.strokeRect(16,16,224,128),o.fillStyle="#2B2622",o.fillRect(42,0,16,135),o.fillRect(198,0,16,135),o.beginPath(),o.arc(128,48,12,0,Math.PI*2),o.fill(),me(o,256,160,i,.1),ge(_,1,1,!0)})(),ve=(()=>{const[_,o]=ue(256,160);o.clearRect(0,0,256,160);const w=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let L=0;L<w.length;L++){const V=120-L*13,z=72-L*7.8;if(V<=6||z<=4)break;o.fillStyle=w[L],o.beginPath(),o.ellipse(128,80,V,z,0,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(54, 34, 18, 0.42)",o.lineWidth=2,o.setLineDash([5,3]),o.stroke(),o.setLineDash([])}const S=new $s(_);return S.colorSpace=sn,S.needsUpdate=!0,S})(),j=(()=>{const[_,o]=ue(128,128);o.fillStyle="#9C4B3B",o.fillRect(0,0,128,128),o.strokeStyle="rgba(242, 224, 198, 0.45)",o.lineWidth=2;for(let w=8;w<128;w+=16)for(let S=0;S<128;S+=16)o.beginPath(),o.moveTo(S,w),o.lineTo(S+8,w+6),o.lineTo(S+16,w),o.stroke();return me(o,128,128,i,.08),ge(_,2,2)})(),Rt=(()=>{const[_,o]=ue(128,160);o.fillStyle="#5C3D24",o.fillRect(0,0,128,160),o.fillStyle="#F2E8D2",o.fillRect(14,14,100,132),o.strokeStyle="#9B8768",o.lineWidth=2,o.strokeRect(20,20,88,120),o.strokeStyle="#4B633C",o.lineWidth=2.5,o.beginPath(),o.moveTo(64,132),o.quadraticCurveTo(56,86,66,38),o.stroke(),o.fillStyle="#658050";for(const[w,S,L]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])o.save(),o.translate(w,S),o.rotate(L),o.beginPath(),o.ellipse(0,0,12,5,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#C4503B";for(const[w,S]of[[66,38],[54,48],[76,50],[62,58]])o.beginPath(),o.arc(w,S,6,0,Math.PI*2),o.fill();return me(o,128,160,i,.08),ge(_,1,1,!0)})(),Zt=(()=>{const[_,o]=ue(256,256);o.fillStyle="#6E695E",o.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32,L=w%2*20;for(let V=-1;V<7;V++){const z=V*42+L,Q=110+Math.floor(i()*44);o.fillStyle=`rgb(${Q}, ${Q-4}, ${Q-10})`,o.beginPath(),o.roundRect(z+2,S+2,38,28,6),o.fill(),o.strokeStyle="rgba(42, 36, 28, 0.55)",o.lineWidth=2,o.stroke(),i()>.65&&(o.fillStyle="rgba(92, 118, 62, 0.45)",o.beginPath(),o.arc(z+12+i()*18,S+24,6+i()*6,0,Math.PI*2),o.fill())}}return me(o,256,256,i,.1),ge(_,2,1)})(),zt=(()=>{const[_,o]=ue(64,64),w=o.createLinearGradient(0,0,0,64);w.addColorStop(0,"rgba(30, 18, 8, 0.42)"),w.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),w.addColorStop(1,"rgba(30, 18, 8, 0)"),o.fillStyle=w,o.fillRect(0,0,64,64);const S=new $s(_);return S.colorSpace=sn,S})(),le=(()=>{const[_,o]=ue(128,128),w=o.createRadialGradient(64,64,2,64,64,60);w.addColorStop(0,"rgba(255, 240, 195, 0.95)"),w.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),w.addColorStop(1,"rgba(255, 160, 60, 0)"),o.fillStyle=w,o.fillRect(0,0,128,128);const S=new $s(_);return S.colorSpace=sn,S})(),Ce=(()=>{const[_,o]=ue(512,512),w=o.createLinearGradient(0,0,512,512);w.addColorStop(0,"#BC8954"),w.addColorStop(.5,"#A97442"),w.addColorStop(1,"#986536"),o.fillStyle=w,o.fillRect(0,0,512,512);const S=4,L=512/S;for(let V=0;V<S;V++){const z=V*L;o.fillStyle=V%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",o.fillRect(0,z,512,L),o.strokeStyle="rgba(48, 28, 14, 0.48)",o.lineWidth=2.2,o.beginPath(),o.moveTo(0,z+1);for(let Q=32;Q<=512;Q+=32)o.lineTo(Q,z+1+(i()-.5)*2.2);o.stroke(),o.strokeStyle="rgba(248, 218, 168, 0.34)",o.lineWidth=1.4,o.beginPath(),o.moveTo(0,z+4),o.lineTo(512,z+4),o.stroke()}for(let V=0;V<68;V++){const z=i()*512,Q=i()>.38;o.strokeStyle=Q?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",o.lineWidth=Q?1.2+i()*1.4:1+i()*1.2,o.beginPath(),o.moveTo(0,z),o.bezierCurveTo(170,z+(i()-.5)*18,340,z+(i()-.5)*18,512,z+(i()-.5)*8),o.stroke()}for(let V=0;V<5;V++){const z=54+i()*404,Q=44+i()*424,Tt=14+i()*16,J=6+i()*6;for(let St=3;St>=1;St--)o.strokeStyle=St===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",o.lineWidth=1.5,o.beginPath(),o.ellipse(z,Q,Tt*(St/3),J*(St/3),(i()-.5)*.2,0,Math.PI*2),o.stroke()}return o.strokeStyle="rgba(48, 28, 14, 0.36)",o.lineWidth=6,o.strokeRect(3,3,506,506),me(o,512,512,i,.09),ge(_,1,1)})(),he=(()=>{const[_,o]=ue(512,512),w=o.createLinearGradient(0,0,512,512);w.addColorStop(0,"#E8DAC1"),w.addColorStop(.55,"#DECBA9"),w.addColorStop(1,"#CEB58E"),o.fillStyle=w,o.fillRect(0,0,512,512);for(let S=0;S<60;S++){const L=i()*512;o.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",o.lineWidth=1.5+i()*2.5,o.beginPath(),o.moveTo(0,L),o.quadraticCurveTo(256,L+(i()-.5)*10,512,L),o.stroke()}return o.strokeStyle="rgba(56, 36, 20, 0.38)",o.lineWidth=5,o.strokeRect(4,4,504,504),me(o,512,512,i,.08),ge(_,1,1)})(),Re=(()=>{const[_,o]=ue(256,128);o.fillStyle="#C9954E",o.fillRect(0,0,256,128),o.fillStyle="#D7A862",o.fillRect(14,14,228,100),o.strokeStyle="#3C2414",o.lineWidth=3.5,o.strokeRect(6,6,244,116),o.strokeStyle="rgba(60, 36, 20, 0.65)",o.lineWidth=2,o.strokeRect(16,16,224,96);for(const[w,S]of[[30,30],[226,30],[30,98],[226,98]])o.fillStyle="#7A4B2E",o.beginPath(),o.arc(w,S,4.5,0,Math.PI*2),o.fill(),o.fillStyle="#F2E5C9",o.beginPath(),o.arc(w,S,2,0,Math.PI*2),o.fill();return me(o,256,128,i,.08),ge(_,1,1,!0)})(),He=(()=>{const[_,o]=ue(256,128);o.fillStyle="#788E6D",o.fillRect(0,0,256,128),o.fillStyle="#E8DAC0",o.fillRect(16,16,224,96),o.strokeStyle="#332012",o.lineWidth=3.8,o.strokeRect(5,5,246,118),o.strokeStyle="#4B321E",o.lineWidth=2.2,o.strokeRect(16,16,224,96);for(const w of[-1,1]){const S=128+w*66;o.strokeStyle="#536D48",o.lineWidth=2.4,o.beginPath(),o.moveTo(S-w*26,68),o.quadraticCurveTo(S,48,S+w*24,66),o.stroke(),o.fillStyle="#6B885A";for(const[L,V,z]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])o.save(),o.translate(S+L*w,64+V),o.rotate(z*w),o.beginPath(),o.ellipse(0,0,8,4,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#B84D38";for(let L=0;L<5;L++){const V=L/5*Math.PI*2;o.beginPath(),o.arc(S+Math.cos(V)*7,62+Math.sin(V)*7,4.5,0,Math.PI*2),o.fill()}o.fillStyle="#E6B655",o.beginPath(),o.arc(S,62,4.2,0,Math.PI*2),o.fill(),o.strokeStyle="#3B2414",o.lineWidth=1.2,o.stroke()}return me(o,256,128,i,.08),ge(_,1,1,!0)})(),ye=(()=>{const[_,o]=ue(512,512),w=6,S=5,L=512/w,V=512/S,z=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let Q=0;Q<S;Q++)for(let Tt=0;Tt<w;Tt++){const J=Tt*L,St=Q*V,Ct=z[(Q*3+Tt*2+Q%2)%z.length];o.fillStyle=Ct,o.fillRect(J,St,L+1,V+1);const Pt=o.createRadialGradient(J+L*.45,St+V*.4,4,J+L*.5,St+V*.5,L*.72);Pt.addColorStop(0,"rgba(255, 248, 232, 0.18)"),Pt.addColorStop(1,"rgba(48, 30, 16, 0.14)"),o.fillStyle=Pt,o.fillRect(J,St,L,V);const kt=(Q+Tt*2)%4;if(kt===0){o.strokeStyle="rgba(248, 238, 218, 0.28)",o.lineWidth=2;for(let ae=J+10;ae<J+L-6;ae+=12)o.beginPath(),o.moveTo(ae,St+6),o.lineTo(ae,St+V-6),o.stroke()}else if(kt===1){o.fillStyle="rgba(252, 244, 224, 0.34)";for(let ae=St+18;ae<St+V-10;ae+=22)for(let de=J+16;de<J+L-10;de+=22)o.beginPath(),o.arc(de,ae,2.6,0,Math.PI*2),o.fill()}else kt===2&&(o.strokeStyle="rgba(54, 34, 18, 0.28)",o.lineWidth=1.6,o.beginPath(),o.moveTo(J+L/2,St+18),o.lineTo(J+L-18,St+V/2),o.lineTo(J+L/2,St+V-18),o.lineTo(J+18,St+V/2),o.closePath(),o.stroke());o.strokeStyle="rgba(52, 32, 18, 0.56)",o.lineWidth=2,o.strokeRect(J,St,L,V),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(246, 236, 212, 0.58)",o.lineWidth=1.6,o.strokeRect(J+5,St+5,L-10,V-10),o.restore()}return o.strokeStyle="#566948",o.lineWidth=14,o.strokeRect(7,7,498,498),o.strokeStyle="#332012",o.lineWidth=4,o.strokeRect(2,2,508,508),me(o,512,512,i,.09),ge(_,1,1,!0)})(),G=(()=>{const[_,o]=ue(512,512),w=6,S=5,L=512/w,V=512/S,z=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let Q=0;Q<S;Q++)for(let Tt=0;Tt<w;Tt++){const J=Tt*L,St=Q*V,Ct=(Q*2+Tt+(Q%2===0?0:2))%z.length;o.fillStyle=z[Ct],o.fillRect(J,St,L+1,V+1);const Pt=o.createRadialGradient(J+L*.44,St+V*.38,4,J+L*.5,St+V*.5,L*.7);if(Pt.addColorStop(0,"rgba(255, 250, 236, 0.24)"),Pt.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),Pt.addColorStop(1,"rgba(54, 28, 16, 0.22)"),o.fillStyle=Pt,o.fillRect(J,St,L,V),Ct===1||Ct===5){const kt=J+L/2,ae=St+V/2;o.fillStyle="#B34E39";for(let de=0;de<6;de++){const Ie=de/6*Math.PI*2;o.beginPath(),o.ellipse(kt+Math.cos(Ie)*11,ae+Math.sin(Ie)*11,6,3.6,Ie,0,Math.PI*2),o.fill()}o.fillStyle="#E0A84B",o.beginPath(),o.arc(kt,ae,5.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(58, 30, 16, 0.55)",o.lineWidth=1.2,o.stroke()}else if(Ct===0||Ct===2){const kt=J+L/2,ae=St+V/2;o.strokeStyle="rgba(248, 236, 212, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(kt,ae-16),o.lineTo(kt+16,ae),o.lineTo(kt,ae+16),o.lineTo(kt-16,ae),o.closePath(),o.stroke(),o.fillStyle="rgba(248, 236, 212, 0.65)",o.beginPath(),o.arc(kt,ae,3.2,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(54, 28, 16, 0.62)",o.lineWidth=2.2,o.strokeRect(J,St,L,V),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(250, 240, 218, 0.65)",o.lineWidth=1.6,o.strokeRect(J+6,St+6,L-12,V-12),o.restore()}return o.strokeStyle="#993E2D",o.lineWidth=16,o.strokeRect(8,8,496,496),o.strokeStyle="#331D11",o.lineWidth=4.5,o.strokeRect(2,2,508,508),me(o,512,512,i,.09),ge(_,1,1,!0)})(),Pe=(()=>{const[_,o]=ue(256,256),w=o.createRadialGradient(128,122,16,128,128,148);w.addColorStop(0,"#F7EFE0"),w.addColorStop(.72,"#EAE0CB"),w.addColorStop(1,"#D2C2A6"),o.fillStyle=w,o.fillRect(0,0,256,256),o.strokeStyle="rgba(130, 108, 82, 0.12)",o.lineWidth=1;for(let S=0;S<256;S+=6)o.beginPath(),o.moveTo(0,S),o.lineTo(256,S),o.stroke(),o.beginPath(),o.moveTo(S,0),o.lineTo(S,256),o.stroke();return o.strokeStyle="rgba(155, 76, 56, 0.42)",o.lineWidth=2.5,o.setLineDash([6,4]),o.strokeRect(18,18,220,220),o.setLineDash([]),o.strokeStyle="rgba(72, 50, 32, 0.22)",o.lineWidth=3,o.beginPath(),o.moveTo(64,124),o.quadraticCurveTo(128,138,192,122),o.stroke(),me(o,256,256,i,.08),ge(_,1,1,!0)})(),mt=(()=>{const[_,o]=ue(512,512),w=o.createLinearGradient(0,0,0,360);w.addColorStop(0,"#E3D4B4"),w.addColorStop(.5,"#EADEC2"),w.addColorStop(1,"#DCCAA6"),o.fillStyle=w,o.fillRect(0,0,512,512);for(let S=0;S<512;S+=32)o.fillStyle=S/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",o.fillRect(S,0,14,350);for(let S=0;S<4;S++)for(let L=0;L<6;L++){const V=L*86+(S%2===0?28:70),z=S*82+44;if(!(z>325)){o.strokeStyle="rgba(104, 120, 86, 0.52)",o.lineWidth=1.8,o.beginPath(),o.moveTo(V,z+14),o.quadraticCurveTo(V-4,z,V+2,z-14),o.stroke(),o.fillStyle="rgba(116, 134, 96, 0.48)";for(const[Q,Tt,J]of[[-6,2,-.5],[6,-2,.5]])o.save(),o.translate(V+Q,z+Tt),o.rotate(J),o.beginPath(),o.ellipse(0,0,6,3,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="rgba(184, 118, 62, 0.55)",o.beginPath(),o.arc(V+2,z-15,3.6,0,Math.PI*2),o.fill()}}return Ir(o,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),o.fillStyle="#7A5837",o.fillRect(0,0,512,12),o.fillStyle="rgba(42, 24, 12, 0.48)",o.fillRect(0,12,512,3),me(o,512,512,i,.11),ge(_,1.4,1)})(),Mt=(()=>{const[_,o]=ue(512,256);o.clearRect(0,0,512,256);const w=44,S=26,L=424,V=204;o.strokeStyle="#DFD1B4",o.lineWidth=3;for(let Tt=S+12;Tt<=S+V-12;Tt+=11){const J=(i()-.5)*6;o.beginPath(),o.moveTo(w+2,Tt),o.lineTo(w-28+J,Tt+(i()-.5)*5),o.stroke(),o.beginPath(),o.moveTo(w+L-2,Tt),o.lineTo(w+L+28+J,Tt+(i()-.5)*5),o.stroke()}o.strokeStyle="rgba(54, 34, 18, 0.45)",o.lineWidth=1.2;for(let Tt=S+12;Tt<=S+V-12;Tt+=11)o.beginPath(),o.moveTo(w-2,Tt+1.5),o.lineTo(w-24,Tt+1.5),o.stroke(),o.beginPath(),o.moveTo(w+L+2,Tt+1.5),o.lineTo(w+L+24,Tt+1.5),o.stroke();o.save(),o.beginPath(),o.roundRect(w,S,L,V,28),o.clip();const z=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let Q=w;for(const Tt of z){o.fillStyle=Tt.col,o.fillRect(Q,S,Tt.w+1,V),o.strokeStyle="rgba(48, 30, 16, 0.22)",o.lineWidth=1.5;for(let J=S+6;J<S+V;J+=9)o.beginPath(),o.moveTo(Q,J),o.lineTo(Q+Tt.w,J+(i()-.5)*2.5),o.stroke();Q+=Tt.w}return me(o,512,256,i,.08),o.restore(),o.strokeStyle="#3B2414",o.lineWidth=4,o.beginPath(),o.roundRect(w,S,L,V,28),o.stroke(),ge(_,1,1,!0)})(),ct=(()=>{const[_,o]=ue(512,512),w=o.createLinearGradient(0,0,0,340);w.addColorStop(0,"#DFCDA8"),w.addColorStop(.55,"#E7D8B7"),w.addColorStop(1,"#D5BF96"),o.fillStyle=w,o.fillRect(0,0,512,512);for(let S=0;S<28;S++){const L=i()*512,V=i()*320,z=26+i()*44;o.fillStyle=S%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",o.beginPath(),o.arc(L,V,z,0,Math.PI*2),o.fill()}for(const S of[6,254,502])o.fillStyle="rgba(138, 98, 58, 0.28)",o.fillRect(S,14,10,326),o.strokeStyle="rgba(54, 34, 18, 0.26)",o.lineWidth=1.4,o.beginPath(),o.moveTo(S,14),o.lineTo(S,340),o.moveTo(S+10,14),o.lineTo(S+10,340),o.stroke();return Ir(o,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),o.fillStyle="#734E2E",o.fillRect(0,0,512,14),o.fillStyle="rgba(42, 24, 12, 0.52)",o.fillRect(0,14,512,3),me(o,512,512,i,.11),ge(_,1.4,1)})(),Et=(()=>{const[_,o]=ue(512,512),w=o.createLinearGradient(0,0,0,345);w.addColorStop(0,"#DFE0CE"),w.addColorStop(.5,"#E7E4D1"),w.addColorStop(1,"#D7D2BA"),o.fillStyle=w,o.fillRect(0,0,512,512);for(let S=0;S<512;S+=28)o.fillStyle=S/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",o.fillRect(S,12,12,336);for(let S=0;S<4;S++)for(let L=0;L<7;L++){const V=L*74+(S%2===0?22:58),z=S*76+48;z>320||(o.fillStyle="rgba(116, 134, 98, 0.42)",o.beginPath(),o.moveTo(V,z-6),o.lineTo(V+5,z),o.lineTo(V,z+6),o.lineTo(V-5,z),o.closePath(),o.fill(),o.fillStyle="rgba(176, 102, 62, 0.36)",o.beginPath(),o.arc(V,z,1.8,0,Math.PI*2),o.fill())}return Ir(o,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),o.fillStyle="#755233",o.fillRect(0,0,512,13),o.fillStyle="rgba(42, 24, 12, 0.50)",o.fillRect(0,13,512,3),me(o,512,512,i,.1),ge(_,1.3,1)})(),gt=(()=>{const[_,o]=ue(512,256);o.clearRect(0,0,512,256);const w=38,S=22,L=436,V=212;o.strokeStyle="#D8C7A6",o.lineWidth=3;for(let Tt=S+12;Tt<=S+V-12;Tt+=12){const J=(i()-.5)*5;o.beginPath(),o.moveTo(w+2,Tt),o.lineTo(w-22+J,Tt+(i()-.5)*4),o.stroke(),o.beginPath(),o.moveTo(w+L-2,Tt),o.lineTo(w+L+22+J,Tt+(i()-.5)*4),o.stroke()}o.save(),o.beginPath(),o.roundRect(w,S,L,V,24),o.clip();const z=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let Q=w;for(const Tt of z){o.fillStyle=Tt.col,o.fillRect(Q,S,Tt.w+1,V),o.strokeStyle="rgba(46, 28, 14, 0.22)",o.lineWidth=1.5;for(let J=S+6;J<S+V;J+=9)o.beginPath(),o.moveTo(Q,J),o.lineTo(Q+Tt.w,J+(i()-.5)*2.5),o.stroke();Q+=Tt.w}for(let Tt=0;Tt<40;Tt++)o.fillStyle="rgba(228, 196, 140, 0.34)",o.beginPath(),o.arc(w+60+i()*(L-120),S+30+i()*(V-60),1.5+i()*2.2,0,Math.PI*2),o.fill();return me(o,512,256,i,.08),o.restore(),o.strokeStyle="#382212",o.lineWidth=4,o.beginPath(),o.roundRect(w,S,L,V,24),o.stroke(),ge(_,1,1,!0)})(),D=(()=>{const[_,o]=ue(256,256);o.fillStyle="#EFE3C6",o.fillRect(0,0,256,256),o.strokeStyle="rgba(90, 118, 132, 0.18)",o.lineWidth=1;for(let w=24;w<256;w+=24)o.beginPath(),o.moveTo(w,12),o.lineTo(w,244),o.stroke(),o.beginPath(),o.moveTo(12,w),o.lineTo(244,w),o.stroke();return o.strokeStyle="#4B321C",o.lineWidth=4,o.strokeRect(10,10,236,236),o.strokeStyle="#3B2718",o.lineWidth=3.5,o.beginPath(),o.moveTo(46,74),o.lineTo(46,200),o.moveTo(46,140),o.lineTo(108,140),o.lineTo(108,200),o.moveTo(46,92),o.lineTo(96,92),o.moveTo(46,114),o.lineTo(96,114),o.stroke(),o.beginPath(),o.moveTo(146,126),o.lineTo(182,86),o.lineTo(218,126),o.strokeRect(156,126,52,66),o.stroke(),o.beginPath(),o.arc(182,152,10,0,Math.PI*2),o.stroke(),o.lineWidth=2,o.beginPath(),o.moveTo(36,42),o.lineTo(132,42),o.moveTo(36,54),o.lineTo(102,54),o.stroke(),o.fillStyle="#B54032",o.beginPath(),o.arc(128,24,9,0,Math.PI*2),o.fill(),o.strokeStyle="#3B1E14",o.lineWidth=2,o.stroke(),me(o,256,256,i,.09),ge(_,1,1)})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:a,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:h,entryWallpaper:d,pineFloor:u,summerTerrain:b,winterTerrain:g,stoneFoundation:m,ragRug:R,woodFurniture:P,darkWood:E,quilt:O,curtainCheck:N,birchBark:C,birchFoliage:U,snowFoliage:A,spruceFoliage:T,snowSpruce:k,castIron:it,roofShingle:tt,snowRoof:ut,cardboard:pt,cottageArt:ft,contactShadow:yt,allmogePanel:lt,workbenchTop:Ot,castIronRelief:Wt,radioFront:Jt,hallChestBlue:Ht,braidedRug:ve,knittedThrow:j,botanicalPrint:Rt,mossyStone:Zt,aoStrip:zt,glowHalo:le,storybookPine:Ce,storybookBirch:he,storybookFolkDrawerT1:Re,storybookFolkDrawerT2:He,quiltT1Patchwork:ye,quiltT2Folk:G,pillowLinen:Pe,bedroomWallT1:mt,ragRugT1:Mt,workshopWallT1:ct,hallWallT1:Et,workshopMatT1:gt,blueprintPinTex:D}}class Ho{constructor(t,e,n,s,r,a=.52){oe(this,"group",new se);oe(this,"mesh");oe(this,"material");oe(this,"shadowMesh");oe(this,"shadowMat");oe(this,"textures",new Map);oe(this,"currentKey","");oe(this,"frame",0);oe(this,"accum",0);oe(this,"flipX",!1);oe(this,"playbackRate",1);oe(this,"craftOnTop",!1);oe(this,"seatSandwich",!1);oe(this,"currentTint",new ne(16777215));for(const[d,u]of Object.entries(e)){const f=t.load(u.url);f.colorSpace=sn,f.wrapS=Ei,f.wrapT=Ei,f.minFilter=Fn,f.magFilter=Fn,f.generateMipmaps=!1;const p=.5/(u.frames*256);f.repeat.set(1/u.frames-p*2,1),f.offset.set(p,0),this.textures.set(d,{tex:f,def:u})}const l=new un(s,s);l.translate(0,s*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new We({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:qn}),this.material.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new ot(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const h=new un(a*2,a*1.38);h.rotateX(-Math.PI/2),this.shadowMat=new We({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new ot(h,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function tf(i,t){i.setCraftOnTop(t)}const Dx={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Lx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Ix={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},ms=256;class o0{constructor(t,e){oe(this,"group",new se);oe(this,"mesh");oe(this,"material");oe(this,"canvas");oe(this,"ctx");oe(this,"texture");oe(this,"portrait",null);oe(this,"facingLeft",!1);oe(this,"drawnFacingLeft",null);oe(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=ms,this.canvas.height=ms,this.ctx=this.canvas.getContext("2d"),this.texture=new $s(this.canvas),this.texture.colorSpace=sn,this.texture.minFilter=Fn,this.texture.magFilter=Fn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new We({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:qn}),this.mesh=new ot(new un(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=ms/2,s=92;e.clearRect(0,0,ms,ms),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const a=s-20;if(e.save(),e.beginPath(),e.arc(n,n,a,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,ms,ms),this.portrait){const{x:h,y:d,w:u,h:f}=t.crop,p=a*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(ms,0),e.scale(-1,1)),e.drawImage(this.portrait,h,d,u,f,n-a,n-a+4,p,p)}e.restore(),e.beginPath(),e.arc(n,n,a+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const l=this.facingLeft?-1:1,c=n+l*(s-12);e.beginPath(),e.moveTo(c+l*9,n),e.lineTo(c-l*6,n-11),e.lineTo(c-l*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Zh=10,a0=20,$h=30,l0=31,Ux=35,c0=40,h0=10,Nx=15,d0=18;function Be(i){return Math.round(i*1e3)/1e3}function ol(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new jr().setFromObject(i)}function Kh(i){return{minX:Be(i.min.x),maxX:Be(i.max.x),minY:Be(i.min.y),maxY:Be(i.max.y),minZ:Be(i.min.z),maxZ:Be(i.max.z)}}function As(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof ot){const r=Array.isArray(s.material)?s.material[0]:s.material,a=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=a?e:t}else s instanceof ul&&(s.renderOrder=e)})}function ka(i){const t=ol(i.seatMesh),e={x:Be((t.min.x+t.max.x)*.5),z:Be((t.min.z+t.max.z)*.5)},n=Be(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,a=null;i.tableMesh?(a=ol(i.tableMesh),r={x:Be((a.min.x+a.max.x)*.5),z:Be((a.min.z+a.max.z)*.5)}):i.tableCenter?r={x:Be(i.tableCenter.x),z:Be(i.tableCenter.z)}:r={x:Be(e.x+1),z:e.z};const l=i.seatFacing??"side",c=r.x<e.x,h=c?-1:1;let d=0;if(l==="side"){const m=i.tuckFraction??.22;let R=s*m;if(a){const P=c?a.max.x:a.min.x,E=Math.abs(P-e.x);R=Math.min(R,Math.max(0,E-.26))}d=Be(h*R)}const u=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),p={x:Be(e.x+d),y:Be(n-u),z:Be(e.z+f)},v=i.backMeshes??[],b=i.tableTopMeshes??[];As(v,l==="north"?c0:Zh),As(b,$h,l0);const g=l==="north"?{x:e.x,z:Be(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:c,tuckOffsetX:d,anchorPos:p,standPos:g,faceTarget:{x:r.x,z:r.z},bounds:Kh(t),backMeshes:v,tableTopMeshes:b}}function Pi(i,t,e,n){const s=i.seatFacing==="north";As(i.backMeshes,s?c0:Zh),As(i.tableTopMeshes,$h,l0);const r=s?Ux:a0;if(t.setSeatSandwichMode(e,r),!e)return;const a=i.facingFlipX?-1:1,l=(n==null?void 0:n.hipOffset)??.44,c=s?0:((n==null?void 0:n.extraTuckX)??0)*a,h=s?0:((n==null?void 0:n.backrestRevealX)??0)*a,d=(n==null?void 0:n.extraZ)??0;t.group.position.set(Be(i.seatCenter.x+i.tuckOffsetX+c+h),Be(i.seatTopY-l),Be(i.anchorPos.z+d)),t.setFlipX(i.facingFlipX)}function Oa(i){const t=ol(i.worktopMesh),e={x:Be((t.min.x+t.max.x)*.5),z:Be((t.min.z+t.max.z)*.5)},n=Be(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let a=e.x,l=e.z;switch(i.standSide){case"front":a=e.x+r,l=t.max.z+s;break;case"back":a=e.x+r,l=t.min.z-s;break;case"left":a=t.min.x-s,l=e.z+r;break;case"right":a=t.max.x+s,l=e.z+r;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:Be(a),z:Be(l)},h=e.x<c.x,d=i.activeRenderOrder??Nx,u=i.backMeshes??[],f=i.frontMeshes??[];return As(u,h0),As(f,d0),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:h,activeRenderOrder:d,bounds:Kh(t),backMeshes:u,frontMeshes:f}}class Fx{constructor(){oe(this,"seats",new Map);oe(this,"worktops",new Map);oe(this,"seatCache",new Map);oe(this,"worktopCache",new Map);oe(this,"activeTierBySurface",new Map);oe(this,"beds",new Map);oe(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ka(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Oa(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,ka(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,Oa(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let a=r[0];for(const l of r)l<=s&&(a=l);return n.get(a)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let a=r[0];for(const l of r)l<=s&&(a=l);return n.get(a)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=ka(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=Oa(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,ka(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,Oa(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ef(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const c=[...n.keys()].sort((d,u)=>d-u);let h=c[0];for(const d of c)d<=s&&(h=d);r=n.get(h)}const a=`${t}:${r.tier??0}`;let l=this.bedCache.get(a);return l||(l=ef(r),this.bedCache.set(a,l)),l}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Zh,character:a0,front:$h}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:h0,character:n.activeRenderOrder,front:d0}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:bh,character:u0,front:f0}})}return t}}const bh=10,u0=20,f0=30;function ef(i){const t=ol(i.mattressMesh),e={x:Be((t.min.x+t.max.x)*.5),z:Be((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,a=i.standLateral??r*n*.35,l=i.standClearance??.42;return As(i.backMeshes??[],bh),As([i.mattressMesh],bh),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:Be(t.max.y),headSide:s,standPos:{x:Be(e.x+a),z:Be(t.max.z+l)},faceTarget:{...e},bounds:Kh(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const za=new WeakMap,yo=new Map,dc=new Map;function kx(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof ot)&&!(n instanceof ul))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(a=>!!a&&a.side!==Yn);if(s.length===0)return;const r=za.has(n);if(t&&!r){za.set(n,n.renderOrder),n.renderOrder=f0;for(const a of s){const l=yo.get(a)??0;l===0&&dc.set(a,a.depthTest),yo.set(a,l+1),a.depthTest=!1}}else if(!t&&r){n.renderOrder=za.get(n),za.delete(n);for(const a of s){const l=(yo.get(a)??1)-1;l<=0?(yo.delete(a),a.depthTest=dc.get(a)??!0,dc.delete(a)):yo.set(a,l)}}})}function Ox(i,t,e,n){var l;if(t.setSeatSandwichMode(e,u0),kx(i.frontMeshes,e),(l=t.setShadowVisible)==null||l.call(t,!e),!e)return;const s=1.88,a=(.3125-.5)*s+.43*s;t.group.position.set(Be(i.mattressCenter.x+.06),Be(i.mattressTopY-a-.08),Be(i.mattressCenter.z+.34)),t.setFlipX(i.headSide==="right")}const zx=new Bh({color:3876632,transparent:!0,opacity:.34});function It(i,t=16777215,e=.92,n=.02){return new Yi({map:i??void 0,color:t,roughness:e,metalness:n})}function at(i,t,e,n,s=0,r=0,a=0,l=!0,c=!0,h=!0){const d=new rr(i,t,e),u=new ot(d,n);return u.position.set(s,r,a),u.castShadow=c,u.receiveShadow=h,l&&u.add(new jm(new Zf(d),zx)),u}function vt(i,t,e,n,s,r=0,a=0,l=0,c=!0){const h=new ot(new zn(i,t,e,n),s);return h.position.set(r,a,l),h.castShadow=c,h.receiveShadow=!0,h}function Bx(i,t){const e=new se,n=[],s=[],r=[],a=[],l=[],c=[];let h=null,d=null;const u=[],f=[],p=[],v=[];let b=new Set,g=0,m=0;const R=[];let P=0;function E(x,I=1,y=1){const B=t.load(x);return B.colorSpace=sn,B.wrapS=er,B.wrapT=er,B.repeat.set(I,y),B.anisotropy=4,B}function O(x,I,y,B,W,X,rt,_t=0){const Z=t.load(I);Z.colorSpace=sn,Z.minFilter=Fn,Z.magFilter=Fn;const H=new ot(new un(X,rt),new Yi({map:Z,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));H.position.set(y,B,W),H.rotation.y=_t,x.add(H)}const N=E("./sprites/rooms/floor-base.webp",2.4,2.4),C=E("./sprites/rooms/floor-upgraded.webp",2.4,2.4),U=E("./sprites/rooms/wall-base.webp",1.4,1),A=E("./sprites/rooms/wall-t1.webp",1.4,1),T=E("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),k=E("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),it=E("./sprites/rooms/wall-workshop-t2.webp",1.5,1),tt=E("./sprites/rooms/wall-hall-t2.webp",1.3,1),ut=E("./sprites/rooms/wall-exterior-falu.webp",2.2,1),pt=t.load("./sprites/props/trasmatta.webp");pt.colorSpace=sn;const ft=new Yi({map:pt,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),yt=It(i.summerTerrain,16777215,.96,0),lt=It(i.stoneFoundation,16777215,.95,0),Ot=It(ut,16777215,.92,0),Wt=It(null,15722197,.9,0),Jt=It(i.woodFurniture,14204569,.92,0),Ht=It(i.woodFurniture,16777215,.9,.02),ve=It(i.woodFurniture,12100488,.94,0),j=It(i.darkWood,16777215,.92,.02),Rt=It(i.woodFurniture,10070411,.9,0),Zt=It(i.hallChestBlue,16777215,.9,0),zt=It(i.allmogePanel,16777215,.88,.02),le=It(i.workbenchTop,16777215,.9,.02),Ce=It(i.castIronRelief,16777215,.82,.12);It(i.radioFront,16777215,.82,.04);const he=It(i.knittedThrow,16777215,.96,0),Re=It(i.botanicalPrint,16777215,.88,0),He=It(i.mossyStone,16777215,.95,0),ye=new Yi({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),G=new We({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function Pe(x,I,y,B,W,X,rt=.56){const _t=new ot(new un(W*2,X*2),new We({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:rt}));_t.rotation.x=-Math.PI/2,_t.position.set(I,y+.01,B),x.add(_t)}function mt(x,I,y,B,W,X,rt,_t=!1,Z){const H=_t?.3:.42,K=new We({color:_t?13946308:16446955,transparent:!0,opacity:H,depthWrite:!1});for(let nt=0;nt<W;nt++){const xt=new ot(new je(X*(.75+nt*.12),8,6),K.clone());xt.position.set(I,y,B),x.add(xt),c.push({mesh:xt,baseX:I,baseY:y,baseZ:B,phase:nt*(1/W),speed:_t?.24:.38,maxRise:rt,baseOpacity:H,tag:Z})}}function Mt(x,I,y,B,W=1.6){const X=new ul(new Oh({map:i.glowHalo,transparent:!0,blending:ja,depthWrite:!1,opacity:0}));X.position.set(I,y,B),X.scale.set(W,W,1),x.add(X),R.push(X)}const ct=It(i.woodFurniture,13806702,.9,0),Et=It(i.castIron,16777215,.84,.1),gt=It(i.castIron,9341830,.92,.06);It(i.quilt,16777215,.94,0);const D=It(i.curtainCheck,16777215,.92,0),_=It(i.birchBark,16777215,.92,0),o=It(i.birchFoliage,16777215,.94,0),w=It(i.spruceFoliage,16777215,.94,0),S=It(i.roofShingle,16777215,.93,0),L=It(null,12086587,.68,.18),V=It(null,9344668,.72,.18),z=It(null,13212748,.62,.22),Q=It(null,15919576,.94,0),Tt=It(null,9209724,.96,0),J=It(null,7570532,.95,0);It(null,8360297,.96,0),It(null,6715471,.96,0),It(null,12174287,.95,0);const St=It(null,15326402,.96,0),Ct=It(i.storybookPine,16777215,.9,.02),Pt=It(i.storybookPine,10187598,.92,.02),kt=It(i.storybookBirch,16777215,.9,.02),ae=It(i.storybookFolkDrawerT1,16777215,.88,.02),de=It(i.storybookFolkDrawerT2,16777215,.88,.02),Ie=It(i.pillowLinen,16777215,.95,0),q=new Yi({map:i.ragRugT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),Xt=new Yi({map:i.workshopMatT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),dt=It(i.blueprintPinTex,16777215,.9,0),wt=It(null,7570532,.95,0),Yt=It(i.quiltT1Patchwork,16777215,.94,0),qt=It(i.quiltT2Folk,16777215,.94,0),Me=It(i.knittedThrow,15787212,.96,0),ln=It(i.knittedThrow,16777215,.96,0),Ln=new We({color:2890512,side:Yn}),Se=It(null,11952190,.88,.02),vn=It(null,4549501,.45,.12),In=It(null,10369582,.84,.08),Ps=new Yi({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),mi=It(U,16777215,.94,0),kn=It(U,16777215,.94,0),gi=It(U,16777215,.94,0),hi=It(U,16777215,.94,0),or=It(N,16777215,.94,0),rs=It(N,16777215,.94,0),ar=It(N,16777215,.94,0),Ri=new ot(new un(68,58),yt);Ri.rotation.x=-Math.PI/2,Ri.receiveShadow=!0,Ri.userData.walkable=!0,e.add(Ri),n.push(Ri);const lr=t.load("./sprites/horizon-summer.webp");lr.colorSpace=sn;const no=t.load("./sprites/horizon-winter.webp");no.colorSpace=sn;const cr=new We({map:lr,fog:!1,color:16777215}),io=new ot(new un(88,34),cr);io.position.set(0,5.2,-24.5),io.rotation.x=.16,e.add(io);const hr=It(null,7307854,.96,0),so=new ot(new je(18,20,12),hr);so.scale.set(2,.26,.9),so.position.set(-19,-1.5,-20),e.add(so);const ro=new ot(new je(20,20,12),hr);ro.scale.set(2.1,.25,.95),ro.position.set(0,-1.7,-21.5),e.add(ro);const oo=new ot(new je(19,20,12),hr);oo.scale.set(2,.27,.9),oo.position.set(19,-1.5,-20.5),e.add(oo);const M=.28;e.add(at(13.3,M,6.7,lt,0,M/2,-1,!0,!0,!0));function $(x,I,y,B,W){const X=new ot(new un(x,I),W);X.rotation.x=-Math.PI/2,X.position.set(y,M+.005,B),X.receiveShadow=!0,X.userData.walkable=!0,e.add(X),n.push(X)}$(6,6.3,-3.5,-1,or),$(7,3.6,3,-2.4,rs),$(7,2.8,3,.8,ar);function st(x,I,y,B=0){const W=new ot(new un(x,.48),G);W.rotation.x=-Math.PI/2,W.rotation.z=B,W.position.set(I,M+.012,y),e.add(W)}st(12.8,0,-3.86,0),st(6,-6.16,-1,Math.PI/2),st(6,6.16,-1,-Math.PI/2),st(12.6,0,1.88,Math.PI),st(5.6,-.78,-.9,-Math.PI/2),st(5.6,-.22,-.9,Math.PI/2),e.add(at(1.5,.14,.55,j,2.9,.07,2.65)),e.add(at(1.4,.24,.35,Ht,2.9,.12,2.38)),e.add(at(.55,.14,1.5,j,-6.95,.07,-.8)),e.add(at(.35,.24,1.4,Ht,-6.68,.12,-.8));const et=.22;function Y(x,I,y,B,W,X,rt){const Z=at(x,I,y,[X==="east"?Ot:rt,X==="west"?Ot:rt,Jt,j,X==="south"?Ot:rt,X==="north"?Ot:rt],B,M+I/2,W,!1,!0,!0);X==="south"&&(Z.renderOrder=25,Z.traverse(H=>{H.renderOrder=25})),e.add(Z)}function Dt(x,I,y,B,W,X,rt,_t,Z){e.add(at(x,I,y,[X,rt,Jt,j,_t,Z],B,M+I/2,W,!1,!0,!0))}Y(6,2.48,et,-3.5,-4.2,"north",mi),Y(7,2.48,et,3,-4.2,"north",kn),Y(et,2.28,2.6,-6.5,-2.9,"west",mi),Y(et,2.28,2.2,-6.5,1.1,"west",mi),Y(et,2.28,3.6,6.5,-2.4,"east",kn),Y(et,2.28,2.8,6.5,.8,"east",gi),Y(6,.94,et,-3.5,2.2,"south",mi),Y(2.7,.94,et,.85,2.2,"south",hi),Y(2.9,.94,et,5.05,2.2,"south",gi);for(const[x,I,y]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(at(.18,y,.18,Wt,x,M+y/2,I));for(const[x,I]of[[2.2,2.2],[3.6,2.2]]){const y=at(.14,1.04,.28,Wt,x,M+.52,I);y.renderOrder=25,y.traverse(B=>{B.renderOrder=25}),e.add(y)}Dt(et,2.15,1.8,-.5,-3.3,kn,mi,kn,kn),Dt(et,1.95,3,-.5,.7,hi,mi,hi,hi),e.add(at(.26,2.1,.1,j,-.5,M+1.05,-2.4)),e.add(at(.26,1.96,.1,j,-.5,M+.98,-.8)),Dt(2.1,1.85,et,.55,-.6,hi,hi,hi,kn),Dt(3.3,1.85,et,4.85,-.6,gi,gi,gi,kn),e.add(at(.1,1.86,.26,j,1.6,M+.93,-.6)),e.add(at(.1,1.86,.26,j,3.2,M+.93,-.6));function Bt(x,I,y=1){const B=new se;B.position.set(x,0,I),B.add(vt(.13*y,.2*y,3.5*y,8,_,0,1.75*y,0));const W=[[0,3.6*y,0,1.4*y],[-.78*y,3.15*y,.42*y,1.05*y],[.75*y,3.2*y,-.35*y,1.1*y],[.15*y,4.35*y,.15*y,.92*y]];for(const[X,rt,_t,Z]of W){const H=new ot(new ri(Z,1),o);H.position.set(X,rt,_t),H.scale.set(1.08,.84,1.02),H.castShadow=!0,B.add(H)}a.push({group:B,phase:x*.7+I*.5}),e.add(B)}function $t(x,I,y=1){const B=new se;B.position.set(x,0,I),B.add(vt(.12*y,.2*y,1.2*y,7,j,0,.6*y,0));const W=[[1.45*y,1.7*y,1.55*y],[1.15*y,1.55*y,2.55*y],[.82*y,1.35*y,3.45*y],[.48*y,1.05*y,4.18*y]];for(const[X,rt,_t]of W){const Z=new ot(new Di(X,rt,8),w);Z.position.y=_t,Z.castShadow=!0,B.add(Z)}a.push({group:B,phase:x*.5+I*.8}),e.add(B)}Bt(-10.5,-9,1.15),Bt(10.2,-8.5,1.08),Bt(-12.2,6.2,.98),Bt(13.2,3.4,.96),$t(-14.5,-13.5,1.25),$t(-6.2,-13.8,1.15),$t(5.6,-14.2,1.2),$t(14.8,-12.8,1.28);function Kt(x,I,y,B){const W=y-x,X=B-I,rt=Math.hypot(W,X),_t=Math.atan2(W,X),Z=new se;Z.position.set((x+y)/2,0,(I+B)/2),Z.rotation.y=_t;const H=Math.max(2,Math.round(rt/2.2)+1);for(let K=0;K<H;K++){const nt=-rt/2+rt*K/(H-1);Z.add(at(.11,.95,.11,j,0,.475,nt))}Z.add(at(.06,.08,rt,Ht,.05,.72,0)),Z.add(at(.06,.08,rt,Ht,.05,.38,0)),e.add(Z)}Kt(-13,8.8,-2,8.8),Kt(3.8,8.8,13.5,8.8),Kt(-13,-7.8,-13,8.8),Kt(13.5,-7.8,13.5,8.8);const fe=t.load("./sprites/chickens-sheet.webp");fe.colorSpace=sn,fe.minFilter=Fn,fe.magFilter=Fn,fe.generateMipmaps=!1;function ce(x,I,y,B,W=!1,X=.88){const rt=fe.clone();rt.needsUpdate=!0,rt.repeat.set(.25,1),rt.offset.set(B%4*.25,0),W&&(rt.repeat.x=-.25,rt.offset.x=(B%4+1)*.25);const _t=new se;_t.position.set(I,0,y);const Z=new un(.76*X,.76*X);Z.translate(0,.35*X,0);const H=new ot(Z,new Yi({map:rt,alphaTest:.35,transparent:!0,depthWrite:!0,side:qn,roughness:.92}));_t.add(H);const K=new un(.56*X,.38*X);K.rotateX(-Math.PI/2);const nt=new ot(K,new We({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));nt.position.y=.015,_t.add(nt),x.add(_t),r.push({mesh:H,baseY:0,phase:B*1.7+I})}const jt={kitchen:[new se,new se,new se],workshop:[new se,new se,new se],bedroom:[new se,new se,new se],yard:[new se,new se,new se]};for(const x of Object.keys(jt))for(const I of jt[x])e.add(I);const Ee=[],Ue=[],fn=[],rn=[],Ae=[],re=[],xn=[],Ge=[];function Mn(x,I,y,B,W,X,rt,_t,Z,H,K){const nt=new Gg(W,0,rt,1.6);nt.position.set(I,y,B),x.add(nt),s.push({light:nt,baseIntensity:X,flicker:_t,zone:Z,minTier:H,glowMesh:K})}const $e=new Fx,nn=new se,_i=new se,Ve=new se;function gn(x,I,y,B,W=0,X=!1){const rt=new se;rt.position.set(I,y,B),rt.rotation.y=W;const _t=X?ve:Ht,Z=[],H=at(.46,.055,.44,_t,0,.44,0);rt.add(H);for(const[Nt,Ut]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const Qt=vt(.024,.018,.44,7,j,Nt,.22,Ut);rt.add(Qt),Ut<0&&Z.push(Qt)}const K=vt(.014,.014,.34,6,j,0,.16,-.16);rt.add(K),Z.push(K);const nt=vt(.014,.014,.32,6,j,-.17,.16,0);nt.rotation.x=Math.PI/2,rt.add(nt);const xt=vt(.014,.014,.32,6,j,.17,.16,0);xt.rotation.x=Math.PI/2,rt.add(xt);for(const Nt of[-.18,.18]){const Ut=vt(.022,.024,.54,7,j,Nt,.7,-.19);Ut.rotation.x=-.1,rt.add(Ut),Z.push(Ut)}const At=at(.44,.08,.045,_t,0,.94,-.22);At.rotation.x=-.1,rt.add(At),Z.push(At);for(const Nt of[-.09,0,.09]){const Ut=vt(.012,.012,.46,6,_t,Nt,.68,-.19);Ut.rotation.x=-.1,rt.add(Ut),Z.push(Ut)}return x.add(rt),{group:rt,seatMesh:H,backMeshes:Z}}function Bn(x,I){const y=new se;y.position.set(-4.65,M,-3.45);const B=I===0?gt:Ce;Pe(y,0,0,.05,.95,.68,.58),y.add(at(1.56,.05,1.08,lt,0,.025,.02));for(const[bt,te]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const ie=vt(.055,.036,.24,7,B,bt,.14,te);ie.rotation.z=bt<0?.14:-.14,y.add(ie)}y.add(at(1.24,.08,.82,B,0,.25,0));const W=at(1.18,.56,.78,B,0,.56,0);W.userData.station="stove",Ee.push(W),y.add(W);const X=at(1.3,.07,.88,B,0,.87,0);X.userData.station="stove",Ee.push(X),y.add(X),y.add(at(.42,.34,.04,B,.26,.56,.4)),y.add(at(.04,.12,.05,I===2?z:B,.09,.56,.42,!1)),y.add(at(.38,.24,.04,B,-.26,.62,.4)),y.add(at(.36,.12,.04,B,-.26,.4,.4));for(const[bt,te,ie]of[[-.28,.04,.18],[.24,-.04,.15]])y.add(vt(ie,ie+.015,.02,14,B,bt,.915,te,!1));const rt=I===0?1.15:1.78,_t=vt(.085,.095,rt,12,B,-.36,.9+rt/2,-.22),Z=vt(.13,.13,.05,12,I===2?z:B,-.36,.93,-.22,!1);y.add(_t),y.add(Z);const H=[_t,Z],K=I===0?13124630:I===1?15232040:16749629,nt=new We({color:K});I===0&&(h=nt),I===1&&(d=nt);const xt=at(.28,.15,.03,nt,-.26,.62,.425,!1,!1,!1);y.add(xt);for(const bt of[-.33,-.26,-.19])y.add(at(.018,.16,.035,B,bt,.62,.435,!1,!1,!1));if(Mn(x,-4.65,M+.85,-2.75,I===0?16738342:I===1?16743984:16749115,I===0?1.65:I===1?2.85:4.4,I===0?4.8:I===1?6.5:8.4,I===0?.24:I===1?.34:.44,"kitchen",I,xt),I===0&&(mt(y,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),mt(y,-.26,.96,.12,3,.048,.58,!0,"base-stove")),I>=1){const bt=I===2?L:V,te=new ot(new je(.16,12,10),bt);te.scale.set(1,.78,1),te.position.set(-.26,1.03,.04),te.castShadow=!0,te.userData.station="stove",Ee.push(te),u.push({mesh:te,baseY:1.03}),y.add(te),y.add(vt(.05,.08,.05,10,bt,-.26,1.15,.04,!1));const ie=new ot(new je(.025,8,6),j);ie.position.set(-.26,1.19,.04),y.add(ie);const _n=vt(.018,.03,.16,8,bt,-.1,1.08,.04,!1);_n.rotation.z=-.85,y.add(_n);const De=new ot(new si(.14,.015,6,14,Math.PI),j);De.position.set(-.26,1.1,.04),y.add(De),I===1?(mt(y,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),mt(y,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):mt(y,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const hn=I===2?.92:-.92;y.add(at(.46,.3,.42,I===2?Ht:j,hn,.15,.05));for(const[An,Un]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const yn=vt(.045,.048,.36,8,_,hn+An,Un,.05);yn.rotation.x=Math.PI/2,y.add(yn)}}const At=.22,Nt=.12,Ut=vt(.165,.145,.17,14,Et,At,1.005,Nt);Ut.userData.station="stove",Ee.push(Ut),y.add(Ut),y.add(vt(.176,.17,.024,14,Et,At,1.088,Nt,!1));for(const bt of[-.175,.175])y.add(at(.055,.024,.045,Et,At+bt,1.05,Nt,!1));const Qt=It(null,13134374,.42,.05);y.add(vt(.145,.145,.016,12,Qt,At,1.082,Nt,!1));const ke=It(null,15242298,.65,0),xe=It(null,5211194,.75,0);for(const[bt,te]of[[-.04,.03],[.05,-.02],[-.01,-.05]])y.add(vt(.022,.022,.014,7,ke,At+bt,1.092,Nt+te,!1));for(const[bt,te]of[[.03,.04],[-.05,-.02]])y.add(at(.032,.012,.02,xe,At+bt,1.093,Nt+te,!1));if(mt(y,At,1.13,Nt,4,.055,.78,!1,"stove-pot"),I===2){const bt=vt(.014,.014,1.24,8,z,0,.85,.48,!1);bt.rotation.z=Math.PI/2,y.add(bt),y.add(vt(.14,.125,.045,14,Et,-.02,.932,-.22));const te=at(.22,.024,.038,Et,.17,.95,-.25,!1);te.rotation.y=.22,y.add(te),y.add(at(.22,.28,.025,D,.34,.72,.5,!1)),Mt(y,-.26,.62,.48,1.35)}x.add(y),$e.registerWorktopSurface({id:"stove",tier:I,worktopMesh:X,backMeshes:H,standSide:"front",standClearance:.14,lateralOffset:.64})}function Tn(x,I){const y=new se;y.position.set(-2.15,M,-3.55);let B;const W=[];if(I===0){for(const[At,Nt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])y.add(at(.08,.12,.08,j,At,.06,Nt));y.add(at(1.75,.72,.68,ve,0,.48,0));const K=at(1.84,.07,.74,j,0,.86,0);K.userData.station="counter",Ue.push(K),y.add(K),B=K,y.add(at(.68,.56,.03,ve,-.42,.48,.35));const nt=at(.68,.56,.03,ve,.46,.48,.4);nt.rotation.y=.22,y.add(nt);const xt=new Yi({color:8825018,roughness:.45,metalness:.04});y.add(vt(.07,.07,.18,10,xt,.68,.98,-.18,!1))}else if(I===1){for(const[xt,At]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(at(.09,.12,.09,j,xt,.06,At));y.add(at(1.9,.74,.72,Ht,0,.49,0));const K=at(2,.075,.78,j,0,.88,0);K.userData.station="counter",Ue.push(K),y.add(K),B=K;for(const xt of[-.58,0,.58]){y.add(at(.52,.56,.03,Ht,xt,.49,.37));const At=new ot(new je(.025,8,6),Et);At.position.set(xt+.16,.52,.4),y.add(At)}y.add(at(.46,.035,.3,ve,-.4,.935,.05)),y.add(vt(.08,.12,.28,12,Q,.58,1.05,-.05));const nt=new ot(new si(.07,.014,6,10,Math.PI),Q);nt.position.set(.68,1.06,-.05),nt.rotation.z=-Math.PI/2,y.add(nt)}else{for(const[At,Nt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(vt(.06,.04,.14,8,j,At,.07,Nt));y.add(at(1.9,.78,.72,Rt,0,.52,0));const K=at(2.02,.08,.78,Ht,0,.93,0);K.userData.station="counter",Ue.push(K),y.add(K),B=K,Pe(y,0,0,.02,1.12,.5,.52);for(const At of[-.52,.52]){y.add(at(.76,.58,.035,zt,At,.52,.37));const Nt=new ot(new je(.03,8,6),z);Nt.position.set(At>0?.22:-.22,.55,.41),y.add(Nt)}const nt=at(1.84,1.12,.06,Rt,0,1.52,-.3);y.add(nt),W.push(nt),y.add(at(.08,1.12,.36,Rt,-.88,1.52,-.15)),y.add(at(.08,1.12,.36,Rt,.88,1.52,-.15)),y.add(at(1.76,.05,.34,Ht,0,1.38,-.15)),y.add(at(1.76,.05,.34,Ht,0,1.76,-.15)),y.add(at(2.02,.12,.44,Rt,0,2.1,-.15)),y.add(at(2.08,.05,.48,ct,0,2.18,-.15));for(const At of[-.58,-.2,.18,.56]){const Nt=vt(.14,.14,.025,14,Q,At,1.92,-.24,!1);Nt.rotation.x=Math.PI/2-.15,y.add(Nt);const Ut=vt(.09,.09,.028,12,vn,At,1.92,-.235,!1);Ut.rotation.x=Math.PI/2-.15,y.add(Ut)}[12143160,14194232,7048022,12143160,13139250].forEach((At,Nt)=>{const Ut=-.64+Nt*.31;y.add(vt(.065,.068,.16,10,It(null,At,.4,.05),Ut,1.49,-.12,!1)),y.add(vt(.055,.055,.03,10,Q,Ut,1.58,-.12,!1))}),y.add(vt(.12,.11,.15,12,L,-.58,1.04,.05)),y.add(vt(.13,.08,.1,12,Se,.45,1.02,.08))}const X=I===0?.905:.935,rt=at(.46,.03,.3,Ht,-.05,X,.12);rt.userData.station="counter",Ue.push(rt),y.add(rt);const _t=It(null,14511656,.88,0),Z=It(null,5210683,.9,0);for(const[K,nt]of[[-.14,.1],[-.08,.15],[-.02,.09]])y.add(vt(.028,.028,.022,8,_t,K,X+.026,nt,!1));for(const[K,nt]of[[.05,.14],[.1,.1]])y.add(at(.06,.018,.03,Z,K,X+.024,nt,!1));const H=at(.24,.022,.045,V,.02,X+.035,.12,!1);H.rotation.y=.25,f.push({mesh:H,baseY:X+.035}),y.add(H),x.add(y),$e.registerWorktopSurface({id:"counter",tier:I,worktopMesh:B,backMeshes:[...W,rt,H],standSide:"front",standClearance:.16,lateralOffset:-.38})}const cn=-3.35,Ke=.05;let di=0;const od=[],ad=[],ld=[],cd=[],hd=[],dd=[],ud=[],fd=[],pd=[],md=[],gd=[],_d=[],vd=[];function _l(x,I){const y=new se;y.position.set(cn,M,Ke);const B=I===0?ve:Ht,W=I===0?1.48:1.66,X=I===0?.84:.98;for(const[xe,bt]of[[-W/2+.11,-X/2+.1],[W/2-.11,-X/2+.1],[-W/2+.11,X/2-.1],[W/2-.11,X/2-.1]])y.add(vt(.044,.03,.7,8,j,xe,.35,bt));y.add(at(W-.2,.09,X-.2,j,0,.65,0,!1)),Pe(y,0,0,0,W*.56,X*.58,.45);const rt=at(W,.075,X,B,0,.72,0);rt.userData.station="table_serve",fn.push(rt),y.add(rt);const _t=gn(x,-4.46,M,Ke,Math.PI/2,I===0),Z=gn(x,-4.53,M,Ke+.03,Math.PI/2-.12,I===0);Z.group.visible=!1,_t.seatMesh.userData.station="table_seat_left",pd.push(_t.seatMesh),od.push(_t.group),ad.push(Z.group);const H=gn(x,-2.24,M,Ke,-Math.PI/2,I===0),K=gn(x,-2.17,M,Ke+.03,-Math.PI/2+.12,I===0);K.group.visible=!1,H.seatMesh.userData.station="table_seat_right",md.push(H.seatMesh),ld.push(H.group),cd.push(K.group);const nt=gn(x,-3.72,M,Ke+.79,Math.PI+.06,I===0),xt=gn(x,-3.72,M,Ke+.85,Math.PI+.08,I===0);nt.group.visible=!1,xt.group.visible=!1,nt.seatMesh.userData.station="table_seat_front_left",gd.push(nt.seatMesh),hd.push(nt.group),dd.push(xt.group);const At=gn(x,-2.98,M,Ke+.79,Math.PI-.06,I===0),Nt=gn(x,-2.98,M,Ke+.85,Math.PI-.08,I===0);if(At.group.visible=!1,Nt.group.visible=!1,At.seatMesh.userData.station="table_seat_front_right",_d.push(At.seatMesh),ud.push(At.group),fd.push(Nt.group),I>=1){const xe=new ot(new un(2.55,1.55),ft);xe.rotation.x=-Math.PI/2,xe.position.set(.05,.018,-.35),y.add(xe)}const Ut=y.children.length;if(I===2){y.add(at(.56,.015,X+.04,D,0,.765,0,!1)),y.add(at(.56,.18,.015,D,0,.67,X/2+.015,!1)),y.add(at(.56,.18,.015,D,0,.67,-X/2-.015,!1)),y.add(vt(.07,.105,.22,12,vn,.16,.87,-.05));const xe=new ot(new je(.02,8,6),Et);xe.position.set(.16,.99,-.05),y.add(xe);const bt=vt(.014,.024,.12,8,vn,.27,.91,-.05,!1);bt.rotation.z=-.8,y.add(bt);const te=new ot(new si(.06,.012,6,10,Math.PI),Et);te.position.set(.07,.88,-.05),te.rotation.z=Math.PI/2,y.add(te),y.add(at(.38,.025,.24,ve,-.26,.775,.06));const ie=new ot(new je(.13,10,8),It(null,12221506,.92,0));ie.scale.set(1.35,.65,.88),ie.position.set(-.26,.84,.06),ie.castShadow=!0,y.add(ie),y.add(vt(.085,.055,.06,12,Q,.44,.79,.16,!1)),y.add(vt(.085,.055,.06,12,Q,-.54,.79,-.14,!1)),y.add(at(.16,.05,.11,ct,.1,.79,.24,!1)),y.add(at(.24,.015,.03,V,-.04,.775,.18,!1)),y.add(vt(.042,.038,.08,10,vn,.56,.8,-.08,!1)),y.add(vt(.042,.038,.08,10,Se,-.58,.8,.14,!1))}x.add(y);const Qt=I===2?y.children.slice(Ut):[],ke=[rt,...Qt,nn];$e.registerSeatSurface({id:"table_seat_left",tier:I,seatMesh:Z.seatMesh,backMeshes:Z.backMeshes,tableTopMeshes:ke,tableMesh:rt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),$e.registerSeatSurface({id:"table_seat_right",tier:I,seatMesh:K.seatMesh,backMeshes:K.backMeshes,tableTopMeshes:ke,tableMesh:rt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),$e.registerSeatSurface({id:"table_seat_front_left",tier:I,seatFacing:"north",seatMesh:xt.seatMesh,backMeshes:xt.backMeshes,tableTopMeshes:ke,tableMesh:rt,defaultHipOffset:.48,zBias:-.02}),$e.registerSeatSurface({id:"table_seat_front_right",tier:I,seatFacing:"north",seatMesh:Nt.seatMesh,backMeshes:Nt.backMeshes,tableTopMeshes:ke,tableMesh:rt,defaultHipOffset:.48,zBias:-.02})}function vl(x,I){const y=new se;y.position.set(5.35,M,.8);let B;if(I===0){for(const rt of[-.62,.62]){const _t=at(.08,.78,.08,ve,-.28,.38,rt);_t.rotation.z=-.16,y.add(_t);const Z=at(.08,.78,.08,ve,.28,.38,rt);Z.rotation.z=.16,y.add(Z)}const W=at(.92,.08,1.78,ve,0,.76,0);W.userData.station="workbench",rn.push(W),y.add(W),B=W;const X=at(.06,1.15,.24,Ht,-.58,.52,-.35);X.rotation.z=.32,y.add(X),y.add(at(.48,.24,.26,In,-.35,.12,.55)),y.add(at(.22,.04,.03,Et,-.35,.26,.55,!1))}else{for(const[nt,xt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]]){const At=Gt(.11,.8,.11,Pt,nt,.4,xt,.025,.01,.009);y.add(At)}y.add(Gt(.86,.065,1.66,Ct,0,.22,0,.03,.01,.009)),Pe(y,0,0,0,.7,1.14,.52);const W=Gt(1.06,.1,2.02,le,0,.84,0,.035,.014,.011);W.userData.station="workbench",rn.push(W),y.add(W),B=W,y.add(Gt(.17,.16,.28,Et,-.56,.79,.58,.025,.01,.008));const X=vt(.018,.018,.3,8,Pt,-.68,.79,.58,!1);X.rotation.x=Math.PI/2,Ft(X,.006),y.add(X);const rt=new se;rt.add(Gt(.12,.022,.54,V,-.15,.902,-.25,.012,.005,.006,!1)),rt.add(Gt(.1,.055,.14,Pt,-.15,.915,-.54,.018,.008,.007));const _t=vt(.019,.021,.28,8,Ct,.12,.912,.35,!1);_t.rotation.z=Math.PI/2,Ft(_t,.006),rt.add(_t),rt.add(Gt(.095,.095,.145,Pt,.26,.925,.35,.022,.009,.007)),y.add(rt),vd.push(rt);const Z=new ot(new un(1.04,1.66),Xt);Z.rotation.x=-Math.PI/2,Z.rotation.z=.02,Z.position.set(-.96,.016,.12),Z.receiveShadow=!0,y.add(Z);const H=nt=>{const xt=nt?4.86:4.78,At=nt?2.02:1.72,Nt=nt?.9:.82,Ut=M+(nt?1.12:1.14),Qt=-.46;x.add(Gt(At,Nt,.048,Pt,xt,Ut,Qt,.035,.011,.01,!1)),x.add(Gt(At-.12,Nt-.12,.052,Ct,xt,Ut,Qt+.008,.025,.008,.006,!1));const ke=xt-At*.34,xe=Gt(.11,.44,.018,V,ke,Ut-.04,Qt+.044,.01,.004,.006,!1);xe.rotation.z=.08,x.add(xe);const bt=Gt(.14,.12,.034,Pt,ke+.02,Ut+.19,Qt+.048,.022,.008,.007,!1);bt.rotation.z=.08,x.add(bt);const te=nt?[11028534,13079110,6060114,8016950]:[11028534,13079110,6060114];for(let on=0;on<te.length;on++){const $n=xt-At*.14+on*.14,Gn=.22+on%2*.05;x.add(Gt(.032,Gn,.016,Et,$n,Ut-.06,Qt+.044,.006,.003,.005,!1));const Qn=vt(.022,.018,.13,8,It(null,te[on],.85,.02),$n,Ut+.11,Qt+.048,!1);Ft(Qn,.005),x.add(Qn)}const ie=xt+At*.14,_n=vt(.016,.018,.3,8,Ct,ie,Ut-.06,Qt+.046,!1);Ft(_n,.005),x.add(_n),x.add(Gt(.15,.085,.075,Pt,ie,Ut+.11,Qt+.056,.018,.008,.007,!1));const De=xt+At*.32,hn=new ot(new si(.115,.028,7,14),ct);hn.position.set(De,Ut-.1,Qt+.055),Ft(hn,.007),x.add(hn);const An=vt(.018,.018,.08,8,Pt,De,Ut+.03,Qt+.05,!1);An.rotation.x=Math.PI/2,Ft(An,.005),x.add(An);const Un=nt?xt+At*.32:xt+At*.3,yn=nt?Ut+.2:Ut+.18,Hn=new ot(new un(.32,.32),dt);Hn.position.set(Un,yn,Qt+.046),Hn.rotation.z=-.06,x.add(Hn),nt&&(x.add(Gt(.36,.032,.12,Pt,xt-.12,Ut-.31,Qt+.08,.012,.005,.006,!1)),x.add(Gt(.18,.065,.075,Ct,xt-.12,Ut-.26,Qt+.09,.016,.006,.006,!1)))},K=(nt,xt,At,Nt)=>{const Ut=new se;Ut.position.set(nt,xt,-.39),Ut.add(Gt(At,.052,.22,Ct,0,0,0,.025,.01,.009,!1));for(const bt of[-At*.36,At*.36]){const te=new ot(os(.11,.14,.14),Pt);te.rotation.y=Math.PI/2,te.position.set(bt,-.09,-.02),Ft(te,.007),Ut.add(te)}for(const bt of[-At*.34,-At*.2]){const te=vt(.044,.046,.11,10,Ps,bt,.082,.01,!1);Ft(te,.005),Ut.add(te);const ie=vt(.048,.048,.022,10,z,bt,.142,.01,!1);Ft(ie,.004),Ut.add(ie)}const Qt=vt(.062,.064,.14,10,In,At*.04,.096,0,!1);Ft(Qt,.006),Ut.add(Qt);const ke=vt(.048,.058,.11,10,z,At*.26,.082,.01,!1);Ft(ke,.006),Ut.add(ke);const xe=vt(.007,.016,.1,6,z,At*.26,.17,.01,!1);if(Ft(xe,.004),Ut.add(xe),Nt){const bt=vt(.058,.06,.13,10,Rt,-At*.06,.092,.01,!1);Ft(bt,.006),Ut.add(bt);const te=Gt(.11,.13,.1,ct,At*.4,.092,0,.016,.006,.006,!1);Ut.add(te);const ie=new ot(new Di(.095,.08,4),Se);ie.rotation.y=Math.PI/4,ie.position.set(At*.4,.19,0),Ft(ie,.006),Ut.add(ie)}x.add(Ut)};if(I===1){const nt=vt(.072,.072,.18,10,new We({color:16764016}),.22,1,-.72,!1);y.add(nt);const xt=vt(.095,.115,.045,10,z,.22,.91,-.72,!1);Ft(xt,.006),y.add(xt);const At=vt(.045,.115,.065,10,z,.22,1.11,-.72,!1);Ft(At,.006),y.add(At),Mt(y,.22,1.02,-.72,1.15),Mn(x,5.1,M+1.25,.15,16757076,3.6,7.2,.2,"workshop",1,nt),y.add(Gt(.32,.17,.36,ct,.06,.98,.08,.024,.009,.008)),y.add(Gt(.28,.042,.32,Ct,.06,1.08,.08,.018,.006,.007,!1));const Nt=vt(.056,.06,.11,10,In,-.22,.945,.44,!1);Ft(Nt,.006),y.add(Nt);const Ut=vt(.042,.044,.095,10,Ps,.24,.938,.62,!1);Ft(Ut,.005),y.add(Ut);for(const[Qt,ke,xe]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const bt=new ot(new si(.044,.014,5,8,Math.PI*1.4),ct);bt.rotation.x=Math.PI/2,bt.rotation.z=xe,bt.position.set(Qt,.02,ke),y.add(bt)}y.add(Gt(.42,.1,1.16,Ct,.08,.3,-.05,.02,.008,.008));for(let Qt=0;Qt<3;Qt++){const ke=Gt(.065,1.08,.22,Ct,6.02+Qt*.1,M+.52,1.9,.016,.007,.007);ke.rotation.x=-.22,x.add(ke)}H(!1),K(3.6,M+1.44,.64,!1)}else{const nt=new se;nt.position.set(.05,.89,.08),nt.rotation.y=-.35,nt.add(Gt(.28,.27,.26,ct,0,.14,0,.022,.009,.008));const xt=Gt(.24,.036,.34,Se,-.09,.32,0,.012,.006,.007);xt.rotation.z=.6,nt.add(xt);const At=Gt(.24,.036,.34,Se,.09,.32,0,.012,.006,.007);At.rotation.z=-.6,nt.add(At);const Nt=vt(.045,.045,.032,10,Et,-.14,.16,0,!1);Nt.rotation.z=Math.PI/2,nt.add(Nt),y.add(nt);const Ut=vt(.095,.115,.045,10,z,.26,.91,-.72);Ft(Ut,.007),y.add(Ut);const Qt=vt(.018,.018,.44,8,z,.26,1.12,-.72);Qt.rotation.z=.22,Ft(Qt,.005),y.add(Qt);const ke=vt(.055,.175,.15,12,vn,.12,1.3,-.68);ke.rotation.z=.45,Ft(ke,.008),y.add(ke);const xe=new ot(new je(.064,8,6),new We({color:16766334}));xe.position.set(.11,1.24,-.66),y.add(xe),Mn(x,5.15,M+1.48,.2,16758876,4.4,8.2,.12,"workshop",2,xe),Mt(y,.11,1.24,-.66,1.35);const bt=vt(.055,.066,.12,10,In,-.22,.95,.42,!1);Ft(bt,.006),y.add(bt);const te=vt(.008,.018,.12,6,z,-.22,1.06,.42,!1);y.add(te);const ie=vt(.062,.062,.11,10,Rt,.26,.945,.48,!1);Ft(ie,.006),y.add(ie),y.add(Gt(.18,.065,.078,Pt,-.2,.925,-.42,.016,.006,.006,!1));for(const[on,$n,Gn]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const Qn=new ot(new si(.046,.015,5,8,Math.PI*1.4),ct);Qn.rotation.x=Math.PI/2,Qn.rotation.z=Gn,Qn.position.set(on,.02,$n),y.add(Qn)}const _n=new ot(new si(.16,.038,7,14),ct);_n.rotation.x=Math.PI/2,_n.position.set(-.78,.042,-.92),Ft(_n,.007),y.add(_n),y.add(Gt(.44,.22,.28,Ct,-.82,.11,.92,.028,.01,.009));const De=new se;De.position.set(3.84,M,-.14);const hn=vt(.24,.19,.34,12,Pt,0,.17,0);Ft(hn,.009),De.add(hn);for(const[on,$n,Gn]of[[-.08,-.04,.18],[.06,-.05,-.14],[0,.07,.08],[.09,.05,-.22]]){const Qn=vt(.042,.046,.34,8,Ct,on,.34,$n,!1);Qn.rotation.z=Gn,Ft(Qn,.006),De.add(Qn)}x.add(De);for(let on=0;on<3;on++){const $n=Gt(.065,1.15,.22,Ct,6.02+on*.1,M+.54,1.9,.016,.007,.007);$n.rotation.x=-.22,x.add($n)}y.add(Gt(.42,.12,1.2,Ct,.1,.31,-.1,.02,.008,.008));const An=vt(.08,.08,.18,10,In,-.22,.34,.45);Ft(An,.006),y.add(An);const Un=vt(.075,.075,.16,10,Rt,-.22,.33,.65);Ft(Un,.006),y.add(Un),H(!0),K(4.86,M+1.66,1.78,!0);const yn=Gt(.42,.42,.036,Pt,3.54,M+1.14,-.465,.028,.009,.009,!1);yn.rotation.z=.03,x.add(yn);const Hn=new ot(new un(.32,.32),dt);Hn.position.set(3.54,M+1.14,-.442),Hn.rotation.z=.03,x.add(Hn)}}x.add(y),$e.registerWorktopSurface({id:"workbench",tier:I,worktopMesh:B,frontMeshes:[_i],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function xd(x,I){const y=new se;y.position.set(.55,M,I===2?-.12:-.15),Pe(y,0,0,0,.74,.36,.48);for(const[bt,te]of[[-.44,-.16],[.44,-.16],[-.44,.16],[.44,.16]]){const ie=new ot(new je(.052,10,8),Pt);ie.scale.set(1,.72,1),ie.position.set(bt,.036,te),Ft(ie,.007),y.add(ie)}const B=I===2?1.12:1.06,W=I===2?.48:.46;y.add(Gt(B,.39,W,Zt,0,.25,0,.045,.015,.012));const X=new ot(os(B-.12,.09,.032),Zt);X.position.set(0,.06,W/2+.004),Ft(X,.007),y.add(X);for(const bt of[-.3,.3])y.add(Gt(.042,.32,.018,Et,bt,.27,W/2+.01,.008,.004,.005,!1));y.add(Gt(.07,.07,.02,z,0,.32,W/2+.012,.016,.004,.005,!1));const rt=Gt(B+.08,.068,W+.06,Ct,0,.46,0,.042,.014,.011);if(y.add(rt),I===2){for(const te of[-.55,.55]){y.add(Gt(.068,.2,.46,Zt,te,.55,0,.028,.01,.009));const ie=new ot(Ds(.24,.032,!0),Pt);ie.position.set(te,.46,.21),Ft(ie,.007),y.add(ie)}const bt=Gt(.32,.075,.34,he,-.34,.525,0,.055,.018,.009,!1);bt.rotation.y=.08,y.add(bt)}y.add(Gt(.38,.022,.34,Pt,.78,.014,.06,.045,.007,.007,!1));for(const[bt,te]of[[.7,.08],[.85,-.1]]){const ie=new se;ie.position.set(bt,0,.06),ie.rotation.y=te;const _n=vt(.05,.054,.26,10,J,0,.145,0);Ft(_n,.007),ie.add(_n);const De=vt(.055,.053,.035,10,ct,0,.265,0,!1);Ft(De,.005),ie.add(De);const hn=new ot(new je(.056,10,8),J);hn.scale.set(.95,.65,1.45),hn.position.set(0,.042,.055),Ft(hn,.007),ie.add(hn),y.add(ie)}x.add(y);const _t=I===2?.36:.48,Z=I===2?.98:1.08;x.add(Gt(Z,.13,.048,Pt,_t,M+1.24,-.465,.022,.009,.009,!1)),x.add(Gt(Z+.08,.055,.22,Ct,_t,M+1.44,-.39,.028,.011,.009,!1));for(const bt of[-Z*.38,Z*.38]){const te=new ot(os(.11,.15,.14),Pt);te.rotation.y=Math.PI/2,te.position.set(_t+bt,M+1.34,-.41),Ft(te,.007),x.add(te)}for(let bt=0;bt<4;bt++){const te=_t-Z*.36+bt*(Z*.24),ie=vt(.017,.014,.085,8,z,te,M+1.23,-.42,!1);ie.rotation.x=Math.PI/2,Ft(ie,.005),x.add(ie)}const H=_t-Z*.34,K=Gt(.28,.54,.1,J,H,M+.94,-.38,.055,.018,.009);K.rotation.z=.03,x.add(K);const nt=Gt(.18,.08,.09,ct,H,M+1.2,-.38,.028,.008,.007,!1);x.add(nt);const xt=_t-Z*.08,At=Gt(.12,.44,.06,In,xt,M+1,-.37,.028,.01,.007,!1);At.rotation.z=-.04,x.add(At);const Nt=_t+Z*.24,Ut=vt(.16,.17,.024,12,ct,Nt,M+1.22,-.36,!1);Ut.rotation.x=Math.PI/2,Ft(Ut,.006),x.add(Ut);const Qt=new ot(new je(.095,10,8),ct);Qt.scale.set(1,.95,.72),Qt.position.set(Nt,M+1.22,-.32),Ft(Qt,.006),x.add(Qt);const ke=_t-Z*.22;if(x.add(Gt(.28,.16,.18,ct,ke,M+1.545,-.38,.038,.012,.008,!1)),I===1){const bt=vt(.048,.056,.14,10,z,_t+Z*.24,M+1.535,-.38,!1);Ft(bt,.006),x.add(bt)}else{const bt=_t+Z*.22,te=vt(.068,.05,.11,10,Se,bt,M+1.52,-.38,!1);Ft(te,.006),x.add(te);for(const[hn,An,Un]of[[-.04,.08,.02],[.04,.09,-.01],[0,.11,.03]]){const yn=new ot(new ri(.052,0),Rt);yn.position.set(bt+hn,M+1.52+An,-.38+Un),Ft(yn,.005),x.add(yn)}for(const[hn,An]of[[-.02,.15],[.035,.14]]){const Un=new ot(new ri(.034,0),In);Un.position.set(bt+hn,M+1.52+An,-.36),Ft(Un,.005),x.add(Un)}x.add(Gt(.42,.56,.044,Pt,1.16,M+1.24,-.465,.04,.012,.009,!1)),x.add(Gt(.32,.44,.048,Ps,1.16,M+1.24,-.452,.028,.006,.005,!1));const ie=vt(.042,.052,.05,8,z,1.48,M+1.38,-.41,!1);Ft(ie,.005),x.add(ie);const _n=vt(.048,.048,.13,10,new We({color:16765048}),1.48,M+1.46,-.41,!1);x.add(_n);const De=vt(.025,.068,.05,10,z,1.48,M+1.55,-.41,!1);Ft(De,.005),x.add(De),Mt(x,1.48,M+1.46,-.41,.95),Mn(x,1.48,M+1.5,-.15,16758876,2.4,5.2,.16,"workshop",2,_n)}const xe=new ot(new un(I===2?1.58:1.26,I===2?.8:.7),q);if(xe.rotation.x=-Math.PI/2,xe.rotation.z=.025,xe.position.set(2.9,M+.017,1.58),xe.receiveShadow=!0,x.add(xe),I===2){const bt=new ot(new un(1.42,.76),ye);bt.rotation.x=-Math.PI/2,bt.rotation.z=-.02,bt.position.set(.72,M+.016,.92),bt.receiveShadow=!0,x.add(bt)}$e.registerWorktopSurface({id:"hall_storage",tier:I,worktopMesh:rt,frontMeshes:[Ve],standSide:"front",standClearance:I===2?.88:.92,lateralOffset:.16,minStandZ:.96})}function Ft(x,I=.013){const B=x.geometry.clone(),W=B.attributes.position;B.computeVertexNormals();const X=B.attributes.normal,rt=new Map;for(let Z=0;Z<W.count;Z++){const H=`${Math.round(W.getX(Z)*2e3)}_${Math.round(W.getY(Z)*2e3)}_${Math.round(W.getZ(Z)*2e3)}`,K=rt.get(H);K?(K[0]+=X.getX(Z),K[1]+=X.getY(Z),K[2]+=X.getZ(Z)):rt.set(H,[X.getX(Z),X.getY(Z),X.getZ(Z)])}for(let Z=0;Z<W.count;Z++){const H=`${Math.round(W.getX(Z)*2e3)}_${Math.round(W.getY(Z)*2e3)}_${Math.round(W.getZ(Z)*2e3)}`,K=rt.get(H),nt=Math.hypot(K[0],K[1],K[2])||1;W.setXYZ(Z,W.getX(Z)+K[0]/nt*I,W.getY(Z)+K[1]/nt*I,W.getZ(Z)+K[2]/nt*I)}W.needsUpdate=!0;const _t=new ot(B,Ln);return _t.castShadow=!1,_t.receiveShadow=!1,x.add(_t),x}function R0(x,I,y,B=.045,W=.014){const X=Math.min(W,I*.32,x*.18,y*.18),rt=Math.max(.02,x-X*2),_t=Math.max(.02,y-X*2),Z=Math.max(.008,I-X*2),H=Math.min(B,rt*.42,_t*.42),K=rt/2,nt=_t/2,xt=new Ws;xt.moveTo(-K+H,-nt),xt.lineTo(K-H,-nt),xt.quadraticCurveTo(K,-nt,K,-nt+H),xt.lineTo(K,nt-H),xt.quadraticCurveTo(K,nt,K-H,nt),xt.lineTo(-K+H,nt),xt.quadraticCurveTo(-K,nt,-K,nt-H),xt.lineTo(-K,-nt+H),xt.quadraticCurveTo(-K,-nt,-K+H,-nt);const At=new Nr(xt,{depth:Z,bevelEnabled:!0,bevelThickness:X,bevelSize:X,bevelSegments:3,curveSegments:8});At.rotateX(-Math.PI/2),At.center();const Nt=At.attributes.position,Ut=At.attributes.uv;for(let Qt=0;Qt<Nt.count;Qt++)Ut.setXY(Qt,Nt.getX(Qt)/x+.5,Nt.getZ(Qt)/y+.5);return Ut.needsUpdate=!0,At.computeVertexNormals(),At}function Gt(x,I,y,B,W,X,rt,_t=.045,Z=.014,H=.012,K=!0){const nt=new ot(R0(x,I,y,_t,Z),B);return nt.position.set(W,X,rt),nt.castShadow=K,nt.receiveShadow=!0,H>0&&Ft(nt,H),nt}function Zo(x,I,y,B){const W=x/2,X=new Ws;if(X.moveTo(-W,0),X.lineTo(W,0),B==="t1"){X.lineTo(W,I*.66),X.bezierCurveTo(W*.85,I*.72,W*.58,I*.98,0,I*1.04),X.bezierCurveTo(-W*.58,I*.98,-W*.85,I*.72,-W,I*.66);const H=new vh,K=I*.7;H.moveTo(0,K+.075),H.lineTo(.065,K),H.lineTo(0,K-.075),H.lineTo(-.065,K),H.closePath(),X.holes.push(H)}else B==="t2"?(X.lineTo(W,I*.62),X.bezierCurveTo(W*.92,I*.84,W*.64,I*.76,W*.44,I*.9),X.bezierCurveTo(W*.28,I*1.06,W*.12,I*1.08,0,I*1.12),X.bezierCurveTo(-W*.12,I*1.08,-W*.28,I*1.06,-W*.44,I*.9),X.bezierCurveTo(-W*.64,I*.76,-W*.92,I*.84,-W,I*.62)):(X.lineTo(W,I*.72),X.bezierCurveTo(W*.55,I*.98,-W*.55,I*.98,-W,I*.72));X.closePath();const rt=new Nr(X,{depth:y,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:14});rt.translate(0,-I/2,-y/2),rt.rotateY(Math.PI/2);const _t=rt.attributes.position,Z=rt.attributes.uv;for(let H=0;H<_t.count;H++)Z.setXY(H,_t.getZ(H)/x+.5,_t.getY(H)/I+.5);return Z.needsUpdate=!0,rt.computeVertexNormals(),rt}function Ds(x,I,y=!0){const B=[new ht(.001,0),new ht(I*.95,.01),new ht(I*1.12,x*.08),new ht(I*.82,x*.16),new ht(I*.92,x*.45),new ht(I*1.1,x*.62),new ht(I*.8,x*.76),new ht(I*1.18,x*.86),new ht(I*.72,x*.93)];y?B.push(new ht(I*1.32,x*1.01),new ht(I*1.18,x*1.07),new ht(I*.58,x*1.13),new ht(.001,x*1.16)):B.push(new ht(I*.96,x),new ht(.001,x));const W=new Vs(B,12);return W.computeVertexNormals(),W}function os(x,I,y){const B=x/2,W=new Ws;W.moveTo(-B,I),W.lineTo(B,I),W.lineTo(B,0),W.quadraticCurveTo(B*.72,I*.02,B*.52,I*.42),W.quadraticCurveTo(0,I*.68,-B*.52,I*.42),W.quadraticCurveTo(-B*.72,I*.02,-B,0),W.closePath();const X=new Nr(W,{depth:y,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});return X.translate(0,-I/2,-y/2),X.computeVertexNormals(),X}function $o(x,I,y,B=.24,W=.14,X=1){const Z=new un(x,I,26,20);Z.rotateX(-Math.PI/2);const H=Z.attributes.position,K=Z.attributes.uv;for(let nt=0;nt<H.count;nt++){const xt=H.getX(nt),At=H.getZ(nt),Nt=xt/x+.5,Ut=At/I+.5,Qt=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Nt))),.45),ke=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Ut))),.42);let xe=y*(.42+.58*Qt*ke);if(xe+=Math.sin(Nt*13.5+Ut*4.2+X)*.018*ke,xe+=Math.cos(Nt*7.2-Ut*9+X*1.7)*.012*Qt,Ut>.76){const bt=(Ut-.76)/.24,te=Math.sin(Nt*18+X)*.025*bt;xe-=bt*bt*B+te,H.setZ(nt,At-bt*bt*.035)}if(Ut<.14){const bt=(.14-Ut)/.14;xe-=bt*bt*.1}if(Nt<.16){const bt=(.16-Nt)/.16;xe-=bt*bt*W,H.setX(nt,xt+bt*bt*.02)}if(Nt>.88){const bt=(Nt-.88)/.12;xe+=Math.sin(bt*Math.PI)*.028-bt*bt*.05}H.setY(nt,xe),K.setXY(nt,Nt,1-Ut)}return H.needsUpdate=!0,K.needsUpdate=!0,Z.computeVertexNormals(),Z}function Md(x,I,y){const B=new je(.5,18,14),W=B.attributes.position;for(let X=0;X<W.count;X++){const rt=W.getX(X),_t=W.getY(X),Z=W.getZ(X),H=1+.24*Math.abs(rt*Z)*4,K=Math.hypot(rt*2,Z*1.4),nt=_t>0?-.14*Math.exp(-K*K*2.8):0;W.setXYZ(X,rt*x*H,(_t+nt)*I,Z*y*H)}return W.needsUpdate=!0,B.computeVertexNormals(),B}function P0(x,I,y){const B=x/2,W=new Ws;W.moveTo(-B,0),W.lineTo(B,0),W.lineTo(B,I*.62),W.bezierCurveTo(B,I*.96,B*.45,I*1.06,0,I*1.06),W.bezierCurveTo(-B*.45,I*1.06,-B,I*.96,-B,I*.62),W.closePath();const X=new Nr(W,{depth:y,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:12});return X.translate(0,-I/2,-y/2),X.computeVertexNormals(),X}function as(x,I,y,B,W,X,rt,_t,Z=0,H=0){const K=new se;K.position.set(X,rt,_t),K.rotation.set(0,H,Z);const nt=Gt(I,y,B,It(null,W,.88,0),0,0,0,.012,.006,.007,!1);K.add(nt),x.add(K)}function xl(x,I){const y=new se;y.position.set(4.7,M,-3.05);const B=[],W=[];let X=null;if(I===0){const _t=at(1.92,.13,.96,Tt,0,.065,-.44);_t.userData.station="bed",re.push(_t),y.add(_t),X=_t;const Z=at(.9,.06,.98,wt,-.45,.15,-.44,!1);y.add(Z),W.push(Z);const H=new ot(new je(.24,10,8),Q);H.scale.set(.85,.32,1.4),H.position.set(.68,.17,-.44),y.add(H),B.push(H)}else if(I===1){const rt=[[-1.04,-.6,.68,.025],[-1.04,.6,.68,-.025],[1.04,-.6,1.06,-.02],[1.04,.6,1.06,.02]];for(const[yn,Hn,on,$n]of rt){const Gn=new ot(Ds(on,.052,!0),Pt);Gn.position.set(yn,0,Hn),Gn.rotation.z=$n,Gn.castShadow=!0,Gn.receiveShadow=!0,Ft(Gn,.012),B.push(Gn)}B.push(Gt(2.08,.17,1.2,Ct,0,.3,0,.06,.018,.012)),B.push(Gt(2.02,.14,.07,Ct,0,.37,-.59,.03,.012,.01));const _t=new ot(Zo(1.18,.78,.065,"t1"),Ct);_t.position.set(1.04,.74,0),_t.castShadow=!0,_t.receiveShadow=!0,Ft(_t,.014),B.push(_t);const Z=new ot(Zo(1.18,.44,.06,"foot"),Ct);Z.position.set(-1.04,.5,0),Z.castShadow=!0,Z.receiveShadow=!0,Ft(Z,.013),B.push(Z),Pe(y,0,0,0,1.32,.84,.52);const H=Gt(1.96,.2,1.1,Ie,0,.48,0,.09,.028,.01);H.userData.station="bed",re.push(H),X=H,y.add(H);const K=new ot(new zn(.055,.058,1.12,12),Ie);K.rotation.x=Math.PI/2,K.position.set(.46,.6,0),K.castShadow=!0,y.add(K),B.push(K);const nt=$o(1.44,1.16,.14,.11,.13,1.3),xt=new ot(nt,Yt);xt.position.set(-.26,.53,0),xt.castShadow=!0,xt.receiveShadow=!0,y.add(xt),W.push(xt);const At=$o(.42,1.18,.09,.11,.11,4.1),Nt=new ot(At,Me);Nt.position.set(-.78,.59,0),Nt.castShadow=!0,Nt.receiveShadow=!0,y.add(Nt),W.push(Nt);const Ut=new ot(Md(.48,.22,.78),Ie);Ut.position.set(.7,.65,0),Ut.rotation.z=-.1,Ut.castShadow=!0,Ut.receiveShadow=!0,Ft(Ut,.011),B.push(Ut);const Qt=Gt(2.02,.15,.065,Ct,0,.33,.6,.025,.012,.011);y.add(Qt);const ke=-1.52,xe=-.34,bt=new se;bt.position.set(ke,0,xe),bt.rotation.y=.04,Pe(bt,0,0,0,.42,.38,.44);for(const[yn,Hn]of[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]]){const on=new ot(Ds(.5,.032,!1),Pt);on.position.set(yn,0,Hn),on.rotation.z=yn>0?.05:-.05,on.rotation.x=Hn>0?-.04:.04,on.castShadow=!0,Ft(on,.009),bt.add(on)}bt.add(Gt(.56,.28,.46,Ct,0,.56,0,.05,.016,.012)),bt.add(Gt(.66,.055,.56,Pt,0,.725,0,.065,.016,.012)),bt.add(Gt(.48,.038,.4,Ct,0,.2,0,.04,.01,.009,!1));const te=new ot(os(.46,.1,.025),Pt);te.position.set(0,.39,.21),Ft(te,.008),bt.add(te),bt.add(Gt(.44,.15,.035,ae,0,.57,.23,.025,.01,.009,!1));const ie=new ot(new je(.028,10,8),z);ie.position.set(0,.57,.265),Ft(ie,.007),bt.add(ie);const _n=[new ht(.001,0),new ht(.095,.01),new ht(.075,.04),new ht(.092,.1),new ht(.068,.15),new ht(.052,.17)],De=new ot(new Vs(_n,12),z);De.position.set(.02,.75,-.02),Ft(De,.008),bt.add(De);const hn=[new ht(.045,0),new ht(.078,.07),new ht(.07,.14),new ht(.044,.22),new ht(.05,.26),new ht(.001,.265)],An=new ot(new Vs(hn,12),new We({color:16767370}));An.position.set(.02,.91,-.02),Ft(An,.008),bt.add(An),Mn(x,3.18,M+1.02,-3.32,16760166,3,6.8,.16,"bedroom",1,An),Mt(bt,.02,1.03,-.02,1.2),as(bt,.2,.036,.15,4943487,.02,.238,.02,0,.14),as(bt,.18,.032,.13,11030075,.01,.272,.01,0,-.18);const Un=new ot(new zn(.042,.036,.075,10),vn);Un.position.set(-.18,.79,.13),Ft(Un,.007),bt.add(Un),y.add(bt)}else{const rt=[[-1.08,-.62,.74],[-1.08,.62,.74],[1.08,-.62,1.14],[1.08,.62,1.14]];for(const[dn,Sn,bn]of rt){const pr=new ot(Ds(bn,.055,!1),Pt);pr.position.set(dn,0,Sn),pr.castShadow=!0,Ft(pr,.012),B.push(pr);const ls=new ot(new je(.072,12,10),z);ls.scale.set(1,1.18,1),ls.position.set(dn,bn+.06,Sn),Ft(ls,.009),B.push(ls)}B.push(Gt(2.14,.2,1.24,kt,0,.34,0,.06,.02,.012)),B.push(Gt(2.06,.15,.07,kt,0,.4,-.61,.03,.012,.01));const _t=new ot(Zo(1.24,.92,.075,"t2"),Ct);_t.position.set(1.08,.8,0),_t.castShadow=!0,_t.receiveShadow=!0,Ft(_t,.015),B.push(_t);const Z=Gt(.03,.34,.56,de,1.03,.86,0,.08,.01,.008,!1);B.push(Z);const H=new ot(Zo(1.24,.48,.068,"foot"),Ct);H.position.set(-1.08,.54,0),H.castShadow=!0,H.receiveShadow=!0,Ft(H,.014),B.push(H),Pe(y,0,0,0,1.36,.86,.54);const K=Gt(2.02,.22,1.14,Ie,0,.52,0,.09,.028,.01);K.userData.station="bed",re.push(K),y.add(K),X=K;const nt=$o(1.56,1.2,.16,.12,.14,2.7),xt=new ot(nt,qt);xt.position.set(-.24,.57,0),xt.castShadow=!0,xt.receiveShadow=!0,xt.userData.station="bed",re.push(xt),y.add(xt),W.push(xt);const At=$o(.48,1.22,.1,.12,.12,5.4),Nt=new ot(At,ln);Nt.position.set(-.78,.64,0),Nt.castShadow=!0,Nt.receiveShadow=!0,y.add(Nt),W.push(Nt);for(const dn of[-.27,.27]){const Sn=new ot(Md(.46,.22,.52),Ie);Sn.position.set(.72,.7,dn),Sn.rotation.z=-.11,Sn.rotation.y=dn>0?-.06:.06,Sn.castShadow=!0,Ft(Sn,.011),B.push(Sn)}const Ut=Gt(2.06,.16,.068,kt,0,.36,.62,.025,.012,.011);y.add(Ut);const Qt=new se;Qt.position.set(-1.5,0,-.34),Pe(Qt,0,0,0,.42,.38,.46);for(const[dn,Sn]of[[-.21,-.18],[.21,-.18],[-.21,.18],[.21,.18]]){const bn=new ot(Ds(.24,.034,!1),Pt);bn.position.set(dn,0,Sn),bn.rotation.z=dn>0?.04:-.04,Ft(bn,.009),Qt.add(bn)}Qt.add(Gt(.56,.38,.5,kt,0,.41,0,.055,.018,.012)),Qt.add(Gt(.66,.06,.58,Ct,0,.62,0,.07,.018,.012));const ke=new ot(os(.46,.09,.025),kt);ke.position.set(0,.21,.23),Ft(ke,.008),Qt.add(ke),Qt.add(Gt(.44,.16,.035,de,0,.46,.25,.025,.01,.009,!1));const xe=new ot(new je(.026,10,8),z);xe.position.set(0,.46,.285),Ft(xe,.007),Qt.add(xe);const bt=[new ht(.001,0),new ht(.085,.01),new ht(.095,.08),new ht(.065,.16),new ht(.038,.21),new ht(.045,.24)],te=new ot(new Vs(bt,12),Se);te.position.set(0,.65,-.04),Ft(te,.008),Qt.add(te);const ie=new ot(new zn(.11,.22,.23,14),new We({color:16769694}));ie.position.set(0,.9,-.04),Ft(ie,.009),Qt.add(ie),Mn(x,3.22,M+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,ie),Mt(Qt,0,.9,-.04,1.28);const _n=new ot(new zn(.042,.034,.072,10),vn);_n.position.set(.17,.68,.14),Ft(_n,.007),Qt.add(_n),as(Qt,.21,.03,.15,15919316,-.15,.665,.15,0,.18),y.add(Qt);const De=new se;De.position.set(2.85,M,-3.86),Pe(De,0,0,0,.78,.34,.48);for(const[dn,Sn]of[[-.5,-.14],[.5,-.14],[-.5,.14],[.5,.14]]){const bn=new ot(new je(.06,10,8),Pt);bn.scale.set(1.1,.85,1.1),bn.position.set(dn,.05,Sn),Ft(bn,.009),De.add(bn)}De.add(Gt(1.2,.88,.42,Ct,0,.54,0,.06,.022,.014)),De.add(Gt(1.32,.075,.5,Pt,0,1,0,.07,.02,.013));const hn=new ot(os(1.02,.09,.03),Pt);hn.position.set(0,.09,.19),Ft(hn,.009),De.add(hn);for(const dn of[.27,.51]){De.add(Gt(1.02,.18,.038,de,0,dn,.21,.03,.012,.01,!1));for(const Sn of[-.26,.26]){const bn=new ot(new je(.026,10,8),z);bn.position.set(Sn,dn,.245),Ft(bn,.007),De.add(bn)}}De.add(Gt(1.04,.28,.06,Pt,0,.77,.17,.02,.008,0,!1));const An=[10108466,4943487,13079110,6061138,8211554,12085306,4152171,11032642];for(let dn=0;dn<8;dn++){const Sn=.19+dn*5%4*.018,bn=dn===6?-.22:dn===2?.08:(dn%3-1)*.03;as(De,.085,Sn,.18,An[dn],-.4+dn*.112,.65+Sn/2,.13,bn,0)}const Un=[new ht(.001,0),new ht(.065,.01),new ht(.095,.08),new ht(.072,.16),new ht(.058,.2),new ht(.074,.23)],yn=new ot(new Vs(Un,12),vn);yn.position.set(.36,1.04,.02),Ft(yn,.008),De.add(yn);for(const[dn,Sn,bn,pr]of[[.36,1.32,.02,5930568],[.3,1.36,.05,14854214],[.42,1.35,-.02,13193788],[.35,1.4,.04,15918276]]){const ls=new ot(new ri(.068,0),It(null,pr,.9,0));ls.position.set(dn,Sn,bn),Ft(ls,.007),De.add(ls)}const Hn=new ot(new zn(.06,.072,.04,10),z);Hn.position.set(-.36,1.06,.04),Ft(Hn,.007),De.add(Hn);const on=new ot(new zn(.052,.055,.13,10),new We({color:16766850}));on.position.set(-.36,1.14,.04),Ft(on,.007),De.add(on);const $n=new ot(new Di(.075,.065,10),z);$n.position.set(-.36,1.24,.04),Ft($n,.007),De.add($n),x.add(De);const Gn=new ot(new un(2.05,1.28),ye);Gn.rotation.x=-Math.PI/2,Gn.position.set(4.15,M+.018,-1.65),x.add(Gn);const Qn=Gt(.56,.68,.045,Pt,2.85,M+1.66,-4.06,.04,.01,.01,!1);Qn.rotation.z=-.02,x.add(Qn);const Bd=at(.45,.56,.03,Re,2.85,M+1.66,-4.045,!1,!1,!1);Bd.rotation.z=-.02,x.add(Bd)}for(const rt of B)y.add(rt);x.add(y),X&&$e.registerBedSurface({id:"bed",tier:I,mattressMesh:X,backMeshes:B,frontMeshes:W,headSide:"right"})}function yd(x,I){const y=new se;y.position.set(1.35,M,-3.45),Pe(y,0,0,0,.82,.48,.46);for(const[rt,_t]of[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]]){const Z=new ot(Ds(.71,.038,!1),Pt);Z.position.set(rt,0,_t),Z.rotation.z=rt>0?.04:-.04,Z.rotation.x=_t>0?-.035:.035,Z.castShadow=!0,Ft(Z,.01),y.add(Z)}y.add(Gt(1.22,.14,.56,I===2?kt:Ct,0,.64,0,.05,.016,.012));const B=new ot(os(1.06,.11,.028),Pt);B.position.set(0,.55,.26),Ft(B,.009),y.add(B),y.add(Gt(.46,.11,.032,I===2?de:ae,0,.64,.285,.02,.008,.008,!1));const W=new ot(new je(.022,8,6),z);W.position.set(0,.64,.315),Ft(W,.006),y.add(W);const X=Gt(1.4,.075,.72,I===2?Ct:Pt,0,.745,0,.075,.02,.013);if(X.userData.station="radio",Ae.push(X),y.add(X),I===1){const rt=Gt(.44,.26,.25,J,-.2,.9,-.06,.05,.018,.011);rt.rotation.y=.06,rt.userData.station="radio",Ae.push(rt),y.add(rt);const _t=new We({color:16762472});p.push(_t);const Z=Gt(.18,.085,.025,_t,-.2,.92,.07,.02,.005,.006,!1);Z.rotation.y=.06,y.add(Z);for(const At of[-.33,-.07]){const Nt=new ot(new zn(.024,.024,.03,10),z);Nt.rotation.x=Math.PI/2,Nt.position.set(At,.84,.075),Ft(Nt,.006),y.add(Nt)}const H=vt(.007,.011,.56,6,Et,-.38,1.24,-.1,!1);H.rotation.z=.16,y.add(H),as(y,.26,.035,.22,15260868,.3,.8,.06,0,.12),as(y,.22,.03,.18,11031101,.32,.832,.04,0,-.15);const K=new ot(new zn(.042,.036,.078,10),Se);K.position.set(.52,.82,-.1),Ft(K,.007),y.add(K);const nt=new se;nt.position.set(.05,0,.44);const xt=new ot(new zn(.2,.19,.05,14),Ct);xt.position.set(0,.42,0),xt.castShadow=!0,Ft(xt,.01),nt.add(xt);for(let At=0;At<3;At++){const Nt=At/3*Math.PI*2+.3,Ut=new ot(Ds(.42,.024,!1),Pt);Ut.position.set(Math.cos(Nt)*.13,0,Math.sin(Nt)*.13),Ut.rotation.z=-Math.cos(Nt)*.12,Ut.rotation.x=Math.sin(Nt)*.12,Ft(Ut,.007),nt.add(Ut)}y.add(nt)}else{const rt=new ot(P0(.54,.38,.26),Pt);rt.position.set(-.22,.96,-.08),rt.rotation.y=.05,rt.castShadow=!0,rt.userData.station="radio",Ae.push(rt),Ft(rt,.012),y.add(rt);const _t=new We({color:16764011});p.push(_t);const Z=Gt(.3,.13,.02,It(i.knittedThrow,14205851,.95,0),-.22,1.07,.058,.055,.006,.006,!1);Z.rotation.y=.05,y.add(Z);const H=Gt(.24,.085,.028,_t,-.22,.94,.062,.025,.006,.006,!1);H.rotation.y=.05,H.userData.station="radio",Ae.push(H),y.add(H);for(const xt of[-.36,-.08]){const At=new ot(new zn(.028,.028,.032,10),z);At.rotation.x=Math.PI/2,At.position.set(xt,.87,.07),Ft(At,.006),y.add(At)}const K=vt(.008,.012,.72,6,Et,-.44,1.4,-.14,!1);K.rotation.z=.14,y.add(K),as(y,.36,.032,.26,15919058,.3,.8,.06,0,-.08);const nt=new ot(new zn(.03,.04,.062,10),z);nt.position.set(.54,.81,-.08),Ft(nt,.007),y.add(nt),gn(x,1.35,M,-2.55,Math.PI)}x.add(y)}function Ml(x,I,y,B){const W=new se;W.position.set(I,y,B),W.add(at(.56,.44,.48,ve,0,.22,0));const X=at(.42,.34,.4,j,.46,.17,.18);X.rotation.y=.35,W.add(X);const rt=vt(.09,.09,.85,10,Tt,-.34,.38,-.12);rt.rotation.z=.28,W.add(rt),x.add(W)}function Sd(x,I,y,B,W){const X=new se;X.position.set(I,0,y),X.add(vt(.24,.3,.16,8,lt,0,.08,0)),X.add(at(.18,2.55,.18,j,0,1.4,0));const rt=at(.12,.85,.12,Ht,.32,.48,0);rt.rotation.z=.68,X.add(rt);const _t=new ot(new Di(.17,.16,4),j);_t.position.set(0,2.75,0),X.add(_t),X.add(at(.76,.055,.055,Et,-.38,2.46,0));const Z=new ot(new si(.22,.022,6,14,Math.PI*.85),Et);Z.position.set(-.24,2.24,0),Z.rotation.z=.15,X.add(Z);const H=-.68;X.add(vt(.015,.015,.16,6,Et,H,2.36,0,!1));const K=new ot(new Di(.23,.18,4),L);K.position.set(H,2.24,0),X.add(K);const nt=vt(.16,.12,.32,4,new We({color:16765562}),H,2.02,0,!1);nt.rotation.y=Math.PI/4,X.add(nt);const xt=vt(.14,.09,.08,4,Et,H,1.84,0,!1);if(xt.rotation.y=Math.PI/4,X.add(xt),B){X.add(at(.78,.3,.44,In,-.38,.15,.24));const At=It(null,4943420,.94,0),Nt=It(null,13187890,.88,0);for(const[Ut,Qt]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const ke=new ot(new ri(.14,1),At);ke.position.set(Ut,.34,Qt),X.add(ke);const xe=new ot(new ri(.075,0),Nt);xe.position.set(Ut,.46,Qt),X.add(xe)}}x.add(X),Mn(x,I-.68,2.02,y,16757324,B?4.8:2.8,B?10:7,.22,"yard",W,nt)}function D0(x,I,y){const B=new se;B.position.set(I,0,y),Pe(B,0,0,0,1.15,1.05,.52);const W=vt(.86,.92,.92,14,He,0,.46,0);W.userData.station="well",xn.push(W),B.add(W),B.add(vt(.94,.94,.12,14,lt,0,.95,0)),B.add(vt(.72,.72,.06,12,It(null,2504770,.35,.05),0,.98,0,!1));for(const H of[-.74,.74])B.add(at(.12,1.48,.12,j,H,1.66,0));const X=at(1.88,.08,.98,S,0,2.52,-.38);X.rotation.x=-.62,B.add(X);const rt=at(1.88,.08,.98,S,0,2.52,.38);rt.rotation.x=.62,B.add(rt);const _t=vt(.06,.06,1.48,10,Ht,0,1.72,0);_t.rotation.z=Math.PI/2,B.add(_t),B.add(vt(.014,.014,.46,6,ve,0,1.46,0,!1));const Z=vt(.18,.14,.28,10,Ht,0,1.18,0);Z.userData.station="well",xn.push(Z),v.push({mesh:Z,baseY:1.18}),B.add(Z),x.add(B)}function L0(x,I,y){const B=new se;B.position.set(I,0,y),B.add(at(.62,.46,.52,Ht,0,.23,0));const W=at(.5,.38,.46,ve,-.45,.19,.32);W.rotation.y=.38,B.add(W);const X=new ot(new je(.28,10,8),It(null,11046760,.96,0));X.scale.set(.95,1.15,.95),X.position.set(.45,.28,.24),X.castShadow=!0,B.add(X),B.add(vt(.14,.16,.52,12,V,.78,.26,-.1)),B.add(vt(.09,.12,.14,10,V,.78,.58,-.1)),x.add(B)}{const x=jt.kitchen[0];O(x,"./sprites/props/window-base.webp",-3.55,M+1.48,-4.06,1.18,1.38,0),Bn(x,0),Tn(x,0),_l(x,0),Ml(x,-5.25,M,.95)}{const x=jt.kitchen[1];O(x,"./sprites/props/window-base.webp",-3.55,M+1.48,-4.06,1.18,1.38,0),Bn(x,1),Tn(x,1),_l(x,1)}{const x=jt.kitchen[2];O(x,"./sprites/props/window-t2.webp",-3.55,M+1.48,-4.06,1.24,1.44,0),Bn(x,2),Tn(x,2),_l(x,2),x.add(at(.05,.05,1.35,Et,-6.34,M+1.65,-2.55,!1));for(let y=0;y<3;y++){const B=-2.95+y*.4,W=vt(.14-y*.015,.14-y*.015,.03,12,L,-6.3,M+1.38,B,!1);W.rotation.z=Math.PI/2,x.add(W),x.add(at(.03,.22,.03,Et,-6.3,M+1.54,B,!1))}for(const[y,B]of[[-5.75,-4.04],[-5.45,-4.04]]){const W=new ot(new Di(.09,.34,7),J);W.position.set(y,M+1.72,B),x.add(W)}x.add(at(.24,.05,.95,Ht,-6.24,M+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((y,B)=>{x.add(vt(.045,.048,.13,8,It(null,y,.5,.05),-6.24,M+1.24,-2.9+B*.2,!1))}),x.add(at(.56,.68,.04,Re,-1.05,M+1.62,-4.06,!0,!1,!1)),x.add(vt(.11,.13,.06,12,Se,-1.15,M+.03,-2.75,!1)),x.add(vt(.11,.13,.06,12,vn,-.88,M+.03,-2.68,!1)),x.add(at(.45,.02,.85,ve,-6.05,M+.015,-.8,!1))}Ve.position.set(.55,M+.48,-.14),Ve.add(at(.38,.22,.28,ct,-.14,.11,0)),Ve.add(at(.4,.04,.3,j,-.14,.23,0));const dr=new se;dr.position.set(.24,0,.02),dr.rotation.y=-.35,dr.add(at(.22,.24,.2,Rt,0,.12,0));const bd=at(.2,.03,.26,j,-.07,.27,0);bd.rotation.z=.58,dr.add(bd);const wd=at(.2,.03,.26,j,.07,.27,0);wd.rotation.z=-.58,dr.add(wd),Ve.add(dr),Ve.visible=!1,e.add(Ve);function I0(x){Ve.visible=x}_i.position.set(5.35,M+.895,.8),e.add(_i);const ur={wood:new se,electronics:new se,textile:new se,items:new se};for(const x of Object.values(ur))x.visible=!1,_i.add(x);const Ed=It(i.woodFurniture,14728582,.9,0),U0=It(null,3107653,.7,.05),yl=It(null,13073221,.5,.35),Td=It(null,9321266,.98,0),N0=It(null,14206880,.98,0),F0=It(null,15853256,.9,0),k0=It(null,8014376,.9,0),O0=It(null,9276036,.95,0),z0=new We({color:16762990}),B0=new We({color:16751164});{const x=ur.wood;x.add(at(.34,.035,.9,Ed,-.22,.018,-.05)),x.add(at(.3,.035,.82,ve,-.2,.053,-.02)),x.add(at(.26,.035,.7,Ed,-.18,.088,0));const I=vt(.016,.018,.34,6,Ht,.2,.02,.42,!1);I.rotation.x=Math.PI/2,x.add(I),x.add(at(.06,.05,.16,Et,.2,.025,.6,!1)),x.add(at(.1,.018,.5,V,.22,.012,-.42,!1)),x.add(at(.09,.04,.13,j,.22,.022,-.7,!1))}{const x=ur.electronics;x.add(at(.42,.02,.34,U0,-.12,.01,.02));for(const[W,X]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])x.add(at(.05,.035,.04,Et,W,.035,X,!1));x.add(vt(.035,.035,.06,10,yl,-.02,.04,.12,!1)),x.add(at(.2,.12,.16,Ht,.26,.06,-.36)),x.add(vt(.045,.045,.02,12,z,.26,.125,-.36,!1));const I=new ot(new si(.06,.018,6,14),yl);I.rotation.x=Math.PI/2,I.position.set(.24,.02,.3),x.add(I);const y=vt(.018,.022,.3,8,V,.2,.025,.02,!1);y.rotation.x=Math.PI/2,y.rotation.z=.5,x.add(y);const B=vt(.006,.012,.08,6,B0,.1,.025,-.12,!1);B.rotation.x=Math.PI/2,B.rotation.z=.5,x.add(B);for(const[W,X,rt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const _t=vt(.008,.008,.22,5,It(null,rt,.8,0),W,.012,X,!1);_t.rotation.x=Math.PI/2,_t.rotation.z=W*3,x.add(_t)}}{const x=ur.textile;x.add(at(.46,.04,.4,Td,-.14,.02,-.02)),x.add(at(.42,.035,.36,Td,-.13,.057,-.01)),x.add(at(.36,.03,.3,N0,-.12,.09,0)),x.add(vt(.05,.05,.12,12,F0,.24,.06,.32,!1)),x.add(vt(.065,.065,.012,12,Ht,.24,.006,.32,!1)),x.add(vt(.065,.065,.012,12,Ht,.24,.12,.32,!1)),x.add(vt(.045,.045,.1,12,yl,.26,.05,-.36,!1));const I=at(.025,.008,.22,V,.2,.008,-.02,!1);I.rotation.y=.25,x.add(I);const y=at(.025,.008,.22,V,.24,.008,-.02,!1);y.rotation.y=-.25,x.add(y)}{const x=ur.items;x.add(vt(.085,.1,.03,10,z,-.12,.015,0,!1)),x.add(vt(.07,.07,.16,10,z0,-.12,.11,0,!1)),x.add(vt(.05,.09,.05,10,z,-.12,.215,0,!1));const I=new ot(new si(.06,.008,5,12,Math.PI),z);I.position.set(-.12,.24,0),x.add(I);for(const[B,W]of[[.36,.2],[.46,-.35]]){const X=at(.5,.012,.06,k0,.12,.008,B,!1);X.rotation.y=W,x.add(X)}x.add(at(.12,.035,.3,O0,.22,.018,-.34,!1));const y=at(.035,.01,.26,V,.22,.04,-.36,!1);y.rotation.y=.15,x.add(y),x.add(at(.03,.025,.1,j,.25,.04,-.2,!1))}const Ls=new se;Ls.visible=!1,e.add(Ls);const H0=It(i.woodFurniture,15123594,.92,0);It(null,14135930,.96,0);function fr(x,I,y,B,W=1){const X=new ot(new si(.038*W,.011*W,5,8,Math.PI*1.45),H0);X.rotation.x=Math.PI/2,X.rotation.z=B,X.position.set(x,I,y),Ls.add(X)}fr(4.98,M+.905,1.55,.5,1.05),fr(5.08,M+.905,1.42,1.7,.85),fr(4.9,M+.905,1.68,2.4,.75),fr(4.42,M+.028,1.22,.3,1.1),fr(4.28,M+.028,.98,1.4,.9),fr(4.52,M+.028,1.42,2.2,.8);const Sl=new ot(new rl(.16,12),new We({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Sl.rotation.x=-Math.PI/2,Sl.position.set(4.4,M+.022,1.18),Ls.add(Sl);const bl=new ot(new rl(.11,12),new We({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));bl.rotation.x=-Math.PI/2,bl.position.set(5,M+.898,1.52),Ls.add(bl);let Ad=!1,Cd=!1;function G0(x){Ad=x,x?(Cd=!0,Ls.visible=!0):Cd&&(Ls.visible=!0)}function V0(x,I){for(const[y,B]of Object.entries(ur))B.visible=I&&y===x}const zi=new Map,ao=new F,Rd=new ne;zi.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const x of vd)x.visible=!0},update(){}});let wl=!1;const Ko=[];function Pd(){for(const x of Ko){const I=zi.get(x.seatId),y=!!(I!=null&&I.state)&&I.state.occupant===x.occupant;x.sprite.group.visible=y&&!wl}}function W0(x){wl!==x&&(wl=x,Pd())}function X0(){const x={};for(const I of Ko){const y=zi.get(I.seatId);y!=null&&y.state&&y.state.occupant===I.occupant&&(I.sprite.group.getWorldPosition(ao),x[I.occupant]={x:ao.x,z:ao.z})}return x}function Jo(x,I,y,B=0,W=!1){const X=new se;X.visible=!1,e.add(X);const rt=W?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",_t=W?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",Z=new Ho(t,{eat:{url:rt,frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);Z.group.visible=!1,X.add(Z.group);const H=new Ho(t,{eat:{url:_t,frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);H.group.visible=!1,X.add(H.group),Ko.push({seatId:x,occupant:"player",sprite:Z}),Ko.push({seatId:x,occupant:"erik",sprite:H});const K=nt=>{const xt=$e.getSeat(x);if(xt){if(!nt){Pi(xt,Z,!1),Pi(xt,H,!1);return}if(W){nt.occupant==="player"?(Pi(xt,H,!1),Pi(xt,Z,!0,{hipOffset:.46,extraZ:-.02})):(Pi(xt,Z,!1),Pi(xt,H,!0,{hipOffset:.62,extraZ:-.02}));return}nt.occupant==="player"?(Pi(xt,H,!1),Pi(xt,Z,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(Pi(xt,Z,!1),Pi(xt,H,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};zi.set(x,{id:x,state:null,apply(nt){const xt=di>=B,At=xt&&nt!==null;for(const Nt of I)Nt.visible=xt&&!At;for(const Nt of y)Nt.visible=At;if(X.visible=At,!At||!nt){Z.group.visible=!1,H.group.visible=!1,K(null);return}nt.occupant==="player"?(Z.group.visible=!0,H.group.visible=!1,Z.setAnim("eat")):(Z.group.visible=!1,H.group.visible=!0,H.setAnim("eat")),K(nt),Pd()},update(nt,xt,At){if(!this.state||di<B)return;const Nt=this.state.occupant==="player"?Z:H;Nt.group.getWorldPosition(ao);const Ut=At(ao,Rd);Nt.setLighting(Rd,Ut,nt),Nt.update(nt,xt)}})}Jo("table_seat_left",od,ad,0,!1),Jo("table_seat_right",ld,cd,0,!1),Jo("table_seat_front_left",hd,dd,1,!0),Jo("table_seat_front_right",ud,fd,2,!0);function q0(x){di=Math.max(0,Math.min(2,Math.round(x)));for(const I of["table_seat_front_left","table_seat_front_right"]){const y=zi.get(I);y&&y.apply(y.state)}}function Y0(){return di}function Z0(x,I){return x===I?!0:!x||!I?!1:x.occupant===I.occupant&&(x.variant??"")===(I.variant??"")}function $0(x,I){const y=x==="table_seat"?"table_seat_left":x,B=zi.get(y);B&&(Z0(B.state,I)||(B.state=I?{occupant:I.occupant,variant:I.variant}:null,B.apply(B.state)))}function K0(){const x={};for(const[I,y]of zi.entries())x[I]=y.state?{occupant:y.state.occupant,variant:y.state.variant}:null;return x}function J0(x,I,y){for(const B of zi.values())B.state&&B.update(x,I,y)}{const x=jt.workshop[0];vl(x,0),Ml(x,.65,M,1.1)}{const x=jt.workshop[1];vl(x,1),xd(x,1)}{const x=jt.workshop[2];vl(x,2),xd(x,2)}{const x=jt.bedroom[0];O(x,"./sprites/props/window-base.webp",1.3,M+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",4.6,M+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",6.36,M+1.38,-2.3,1.08,1.28,-Math.PI/2),xl(x,0),Ml(x,.75,M,-3.3)}{const x=jt.bedroom[1];O(x,"./sprites/props/window-base.webp",1.3,M+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",4.6,M+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",6.36,M+1.38,-2.3,1.08,1.28,-Math.PI/2),xl(x,1),yd(x,1);const I=new ot(new un(1.38,.86),q);I.rotation.x=-Math.PI/2,I.rotation.z=.04,I.position.set(2.65,M+.017,-2.28),I.receiveShadow=!0,x.add(I);for(const[H,K]of[[3.14,.28],[3.34,.14]]){const nt=new ot(new je(.075,10,8),Se);nt.scale.set(1.5,.45,.82),nt.position.set(H,M+.036,-2),nt.rotation.y=K,nt.castShadow=!0,Ft(nt,.007),x.add(nt)}const y=new se;y.position.set(2.95,M+1.4,-4),y.add(Gt(.96,.055,.22,Ct,0,0,0,.03,.012,.01));for(const H of[-.34,.34]){const K=new ot(os(.12,.16,.14),Pt);K.rotation.y=Math.PI/2,K.position.set(H,-.1,-.02),Ft(K,.008),y.add(K)}const B=[10108466,4943487,13079110,6061138,8737643];for(let H=0;H<5;H++){const K=.2+H%3*.025,nt=H===4?-.24:H===0?.06:0;as(y,.058,K,.15,B[H],-.32+H*.072,.028+K/2,0,nt,0)}const W=new ot(new zn(.042,.046,.11,10),Ps);W.position.set(.16,.082,0),Ft(W,.006),y.add(W);const X=new ot(new ri(.055,0),It(null,14195778,.9,0));X.position.set(.16,.17,0),Ft(X,.006),y.add(X);const rt=new ot(new zn(.032,.036,.11,10),St);rt.position.set(.32,.082,.02),Ft(rt,.006),y.add(rt),x.add(y);const _t=Gt(.4,.34,.038,Pt,2.95,M+1.88,-4.07,.03,.01,.009,!1);_t.rotation.z=.035,x.add(_t);const Z=at(.31,.25,.032,Re,2.95,M+1.88,-4.056,!1,!1,!1);Z.rotation.z=.035,x.add(Z)}{const x=jt.bedroom[2];O(x,"./sprites/props/window-t2.webp",1.3,M+1.48,-4.06,1.22,1.42,0),O(x,"./sprites/props/window-t2.webp",4.6,M+1.48,-4.06,1.22,1.42,0),O(x,"./sprites/props/window-t2.webp",6.36,M+1.38,-2.3,1.12,1.32,-Math.PI/2),xl(x,2),yd(x,2)}{const x=jt.yard[1];Sd(x,1.15,5.2,!1,1),x.add(at(1.5,.08,.42,Ht,.5,.44,2.72)),x.add(at(.12,.44,.36,j,-.1,.22,2.72)),x.add(at(.12,.44,.36,j,1.1,.22,2.72));const I=at(1.5,.85,.95,lt,-9.8,.425,-2);I.userData.station="utekok",Ge.push(I),x.add(I),x.add(vt(.11,.12,1.5,10,Et,-10.1,1.55,-2.2)),x.add(at(1.6,1.25,1.4,Ot,9.6,.625,-1.8));const y=new ot(new Di(1.42,.78,4),S);y.rotation.y=Math.PI/4,y.position.set(9.6,1.62,-1.8),y.castShadow=!0,x.add(y),ce(x,8.2,-.4,0,!1,.92),ce(x,9.3,.1,1,!0,.88),ce(x,10.2,-.6,2,!1,.86),x.add(at(2.1,.35,1.05,j,8.8,.175,4.4)),x.add(at(1.9,.37,.88,It(null,4930348,.96,0),8.8,.18,4.4,!1))}{const x=jt.yard[2];Sd(x,1.15,5.2,!0,2),D0(x,-9.4,4.6),L0(x,-3.4,5.3),x.add(at(1.6,.08,.45,Ht,.5,.46,2.75)),x.add(at(1.6,.42,.08,Ht,.5,.72,2.55)),x.add(at(.12,.46,.38,j,-.15,.23,2.75)),x.add(at(.12,.46,.38,j,1.15,.23,2.75));const I=at(2.1,.95,1.35,He,-9.8,.475,-2);I.userData.station="utekok",Ge.push(I),x.add(I),mt(x,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),mt(x,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),Mt(x,-9.8,.55,-1.25,1.3);const y=at(.45,.25,.05,new We({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);x.add(y),Mn(x,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,y),x.add(vt(.24,.2,.3,12,L,-9.3,1.1,-2));for(const[Z,H]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])x.add(at(.14,2.35,.14,j,Z,1.175,H));const B=at(3,.16,2.8,S,-9.75,2.4,-2);B.rotation.z=.06,x.add(B),x.add(vt(.13,.14,1.2,10,Et,-10.1,2.95,-2.2)),x.add(at(2,1.6,1.5,j,-9,.8,-5)),x.add(at(2.3,.15,1.8,S,-9,1.68,-5)),x.add(at(2.2,1.45,1.75,Ot,9.6,.725,-2));const W=new ot(new Di(1.9,.92,4),S);W.rotation.y=Math.PI/4,W.position.set(9.6,1.9,-2),W.castShadow=!0,x.add(W);const X=at(.45,.08,.9,Ht,9.6,.25,-.82);X.rotation.x=.45,x.add(X),ce(x,7.8,-.5,0,!1,.96),ce(x,9.1,.2,1,!0,.9),ce(x,10.6,.5,2,!1,.92),ce(x,8.7,.95,3,!0,.86);for(const[Z,H]of[[8.8,3.6],[9.4,5.4]]){x.add(at(2.3,.4,1.15,j,Z,.2,H)),x.add(at(2.1,.42,.98,It(null,4930348,.96,0),Z,.21,H,!1));for(let K=-1;K<=1;K++){const nt=new ot(new ri(.24,0),It(null,6061128,.92,0));nt.position.set(Z+K*.65,.52,H),nt.scale.set(1.1,.78,1),x.add(nt)}}for(const Z of[7.8,9.8])x.add(at(.08,1.4,.08,Ht,Z,.7,2.95));x.add(at(2.1,.06,.06,Ht,8.8,1.32,2.95)),x.add(vt(.14,.16,.34,12,V,7.2,.17,4.1));const rt=vt(.02,.035,.32,8,V,7.42,.25,4.1,!1);rt.rotation.z=-.8,x.add(rt);for(const[Z,H,K]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])x.add(vt(K,K*1.05,.05,9,He,Z,.025,H,!1));const _t=[15123277,13193796,15262416,9282768];for(const[Z,H,K]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const nt=new ot(new ri(.15,0),J);nt.position.set(Z,.08,H),nt.scale.set(1.2,.65,1.2),x.add(nt);const xt=new ot(new ri(.06,0),It(null,_t[K],.9,0));xt.position.set(Z,.17,H),x.add(xt)}for(let Z=0;Z<3;Z++)for(let H=0;H<5;H++){const K=vt(.055,.058,.48,8,_,-5.8+H*.13,.12+Z*.11,2.55);K.rotation.x=Math.PI/2,x.add(K)}}const lo=new se;lo.visible=!1,e.add(lo);const co=new se;co.position.set(-7.5,.08,6);const jo=new Ws;jo.moveTo(0,0);const j0=8.4,Dd=.38;jo.absarc(0,0,j0,-Dd,Dd,!1),jo.lineTo(0,0);const El=new Wh(jo,18);El.rotateX(-Math.PI/2);const Q0=new ot(El,new We({color:15100482,transparent:!0,opacity:.24,side:qn,depthWrite:!1}));co.add(Q0);const tp=new Qm(new Zf(El),new Bh({color:16027752,transparent:!0,opacity:.75}));co.add(tp),lo.add(co);const ep=new We({color:6731992,transparent:!0,opacity:.55,side:qn,depthWrite:!1});for(const[x,I]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const y=new ot(new qo(.45,.62,18),ep);y.rotation.x=-Math.PI/2,y.position.set(x,.09,I),lo.add(y)}let Ld=!1;function Id(){if(!Ld)return;for(const y of zd){const B=$e.getSeat(y.id);if(B){y.standPos.x=B.standPos.x,y.standPos.z=B.standPos.z,y.faceTarget.x=B.faceTarget.x,y.faceTarget.z=B.faceTarget.z;continue}const W=$e.getWorktop(y.id);W&&(y.standPos.x=W.standPos.x,y.standPos.z=W.standPos.z,y.faceTarget.x=W.faceTarget.x,y.faceTarget.z=W.faceTarget.z)}const x=$e.getWorktop("workbench");x&&_i.position.set(x.worktopCenter.x,x.worktopY+.005,x.worktopCenter.z);const I=$e.getWorktop("hall_storage");I&&Ve.position.set(I.worktopCenter.x,I.worktopY,I.worktopCenter.z);for(const y of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"]){const B=zi.get(y);B!=null&&B.state&&B.apply(B.state)}}function ho(x,I){jt[x].forEach((y,B)=>{y.visible=B===I}),x==="kitchen"?(mi.map=I===0?U:I===1?A:T,mi.needsUpdate=!0,or.map=I===0?N:C,or.needsUpdate=!0,$e.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],I)):x==="bedroom"?(kn.map=I===0?U:I===1?i.bedroomWallT1:k,kn.needsUpdate=!0,rs.map=I===0?N:C,rs.needsUpdate=!0,$e.setActiveTierForIds(["bed"],I)):x==="workshop"&&(gi.map=I===0?U:I===1?i.workshopWallT1:it,gi.needsUpdate=!0,hi.map=I===0?U:I===1?i.hallWallT1:tt,hi.needsUpdate=!0,ar.map=I===0?N:C,ar.needsUpdate=!0,$e.setActiveTierForIds(["workbench","hall_storage"],I)),Id()}ho("kitchen",0),ho("workshop",0),ho("bedroom",0),ho("yard",0);function np(x){yt.map=x?i.winterTerrain:i.summerTerrain,yt.needsUpdate=!0,o.map=x?i.snowFoliage:i.birchFoliage,o.needsUpdate=!0,w.map=x?i.snowSpruce:i.spruceFoliage,w.needsUpdate=!0,S.map=x?i.snowRoof:i.roofShingle,S.needsUpdate=!0,hr.color.setHex(x?14279656:7307854),cr.map=x?no:lr,cr.needsUpdate=!0}const Qo=38,ta=new Float32Array(Qo*3),Ud=new Float32Array(Qo);for(let x=0;x<Qo;x++)ta[x*3]=(Math.random()-.5)*11.5,ta[x*3+1]=M+.5+Math.random()*1.9,ta[x*3+2]=-3.6+Math.random()*5.2,Ud[x]=Math.random()*Math.PI*2;const Tl=new mn;Tl.setAttribute("position",new ei(ta,3));const Nd=new sl({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),ip=new gh(Tl,Nd);e.add(ip);const ea=18,na=new Float32Array(ea*3),Bi=new Float32Array(ea*3);for(let x=0;x<ea;x++)Bi[x*3]=(Math.random()-.5)*18,Bi[x*3+1]=.5+Math.random()*1.8,Bi[x*3+2]=3+Math.random()*5.5,na[x*3]=Bi[x*3],na[x*3+1]=Bi[x*3+1],na[x*3+2]=Bi[x*3+2];const Al=new mn;Al.setAttribute("position",new ei(na,3));const Fd=new sl({color:16770168,size:.16,transparent:!0,opacity:0,blending:ja,depthWrite:!1}),sp=new gh(Al,Fd);e.add(sp);const kd=new ne,rp=new ne(13124630),op=new ne(16743726),ap=new ne(15232040),lp=new ne(16753738),cp=new ne(15119450),hp=new ne(16773286);nn.position.set(cn,M+.76,Ke),nn.visible=!1;const Od=It(null,13136942,.75,0),dp=It(null,15918799,.72,.05),Cl=new ot(new je(.145,12,10),Se);Cl.scale.set(1,.72,1),Cl.position.set(.08,.09,-.06),nn.add(Cl),nn.add(vt(.11,.11,.03,12,Od,.08,.16,-.06,!1));for(const[x,I]of[[-.42,.02],[.42,.06]]){nn.add(vt(.115,.072,.08,12,dp,x,.042,I)),nn.add(vt(.095,.095,.018,12,Od,x,.076,I,!1));const y=at(.16,.016,.026,Ht,x+.08,.09,I+.05,!1);y.rotation.y=.45,y.rotation.z=.18,nn.add(y)}mt(nn,-.42,.14,.02,3,.055,.62,!1,"served-meal"),mt(nn,.08,.22,-.06,3,.062,.72,!1,"served-meal"),mt(nn,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(nn);function up(x){nn.visible=x}function fp(x){b=x}function pp(x){P=x,cr.color.setRGB(1-x*.65,1-x*.62,1-x*.45),kd.setRGB(1-x*.55,.98-x*.48,.95-x*.3);for(const I of r)I.mesh.material.color.copy(kd);Nd.opacity=(1-x)*.52,Fd.opacity=x*.85;for(const I of R)I.material.opacity=x*.55}function mp(x,I){for(const H of r)H.mesh.quaternion.copy(I.quaternion),H.mesh.position.y=H.baseY+Math.max(0,Math.sin(x*4.2+H.phase))*.04;for(const H of a)H.group.rotation.z=Math.sin(x*.9+H.phase)*.018,H.group.rotation.x=Math.cos(x*.7+H.phase)*.012;for(const H of l)H.group.rotation.z=Math.sin(x*1.3+H.phase)*.035;for(const H of s){if(H.zone!=="workshop"||!H.glowMesh)continue;const K=H.glowMesh.material;H.glowMesh.userData.baseGlow||(H.glowMesh.userData.baseGlow=K.color.clone(),H.glowMesh.userData.baseScale=H.glowMesh.scale.x);const nt=H.glowMesh.userData.baseGlow,xt=H.glowMesh.userData.baseScale;if(Ad){const At=.5+.5*Math.sin(x*3.4);K.color.copy(nt).lerp(new ne(1,.92,.62),.18+At*.28),H.glowMesh.scale.setScalar(xt*(1+At*.08))}else K.color.copy(nt),H.glowMesh.scale.setScalar(xt)}const y=b.has("stove"),B=b.has("utekok"),W=b.has("radio"),X=b.has("well");g+=((y?1:0)-g)*.08,m+=((B?1:0)-m)*.08;const rt=.5+.5*Math.sin(x*4.2);h&&h.color.copy(rp).lerp(op,Math.min(1,g*.82+rt*.18)),d&&d.color.copy(ap).lerp(lp,Math.min(1,g*.72+rt*.2));const _t=b.has("counter");for(const H of f)H.mesh.visible=!_t,H.mesh.position.y=H.baseY,H.mesh.rotation.z=0;for(const H of u)H.mesh.position.y=H.baseY+(g>.05?Math.abs(Math.sin(x*14))*.016*g:0);const Z=W?.45+.55*(.5+.5*Math.sin(x*6.5)):.15;for(const H of p)H.color.copy(cp).lerp(hp,Z);for(const H of v){const K=H.baseY+(X?Math.sin(x*3.8)*.16:0);H.mesh.position.y+=(K-H.mesh.position.y)*.12}for(const H of c){const K=H.tag==="base-stove"||H.tag==="t1-stove"||H.tag==="t2-stove"||H.tag==="stove-pot"?g:H.tag==="utekok"?m:0,nt=H.tag==="served-meal"?.22:0,xt=(x*(H.speed+K*.1)+H.phase)%1;H.mesh.position.set(H.baseX+Math.sin(xt*Math.PI*2+H.phase*6)*.14*xt,H.baseY+xt*H.maxRise*(1+K*.25),H.baseZ+Math.cos(xt*Math.PI*2+H.phase*5)*.08*xt);const At=(.65+xt*1.35)*(1+K*.28);H.mesh.scale.setScalar(At),H.mesh.material.opacity=Math.sin(xt*Math.PI)*(H.baseOpacity+K*.18+nt)}if(P<.95){const H=Tl.attributes.position;for(let K=0;K<Qo;K++)H.setY(K,M+.55+(Ud[K]+x*.08)%1.8);H.needsUpdate=!0}if(P>.05){const H=Al.attributes.position;for(let K=0;K<ea;K++)H.setXYZ(K,Bi[K*3]+Math.sin(x*.8+K*1.7)*.55,Bi[K*3+1]+Math.sin(x*1.5+K*2.3)*.28,Bi[K*3+2]+Math.cos(x*.7+K*1.3)*.45);H.needsUpdate=!0}}const zd=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:Ue,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:x=>x===0?"Cooking over the low stove embers":x===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Ee,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:cn,z:Ke-.98},faceTarget:{x:cn,z:Ke},iconPos:{x:cn,y:2.15,z:Ke},hitMeshes:fn,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:Ke},faceTarget:{x:cn,z:Ke},iconPos:{x:-4.12,y:2.35,z:Ke},hitMeshes:pd,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:Ke},faceTarget:{x:cn,z:Ke},iconPos:{x:-2.58,y:2.35,z:Ke},hitMeshes:md,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:Ke+1.18},faceTarget:{x:cn,z:Ke},iconPos:{x:-3.72,y:2.35,z:Ke+.84},hitMeshes:gd,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:Ke+1.18},faceTarget:{x:cn,z:Ke},iconPos:{x:-2.98,y:2.35,z:Ke+.84},hitMeshes:_d,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:rn,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:Ae,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:re,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:xn,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:Ge,occupantId:null}];Ld=!0,Id();const gp={kitchen:new F(-3.5,1,-1),workshop:new F(4.5,1,.8),bedroom:new F(3.2,1,-2.5),yard:new F(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:zd,warmLights:s,tacticalGroup:lo,sightConePivot:co,setZoneTier:ho,setSnow:np,setNight:pp,setActiveStations:fp,setMealServed:up,setCraftedChairs:q0,getCraftedChairs:Y0,setCraftStored:I0,setCraftCategoryProps:V0,setWorkbenchCrafting:G0,setStationOccupied:$0,setSeatedBodiesHidden:W0,getSeatedPositions:X0,getStationStates:K0,updateStationStates:J0,updateProps:mp,getSeatSurface:x=>$e.getSeat(x),getWorktopSurface:x=>$e.getWorktop(x),getBedSurface:(x="bed")=>$e.getBed(x),applyBedRest:(x,I,y="bed")=>{const B=$e.getBed(y);return!B||!x.setSeatSandwichMode?!1:(Ox(B,x,I),!0)},getSurfacesSummary:()=>$e.getDebugSummary(),zoneCenters:gp}}const p0=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function Xn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const kr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},Hx=["wood","electronics","textile","items"];function m0(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Ba(i,t,e){var h;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",a=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((h=s==null?void 0:s.animOverrides)!=null&&h[n])){const d=s.animOverrides[n];if(t.has(d))return d}if(n!==void 0){const d=`${r}_${a}_${i}_t${n}`;if(t.has(d))return d}const l=`${a}_${i}`;if(t.has(l))return l;const c=e==null?void 0:e.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${r}_${a}_craft_${c}_t${n}`;if(t.has(f))return f}const d=`${a}_craft_${c}`;if(t.has(d))return d;const u=`craft_${c}`;if(t.has(u))return u}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function nf(i){return i.faceTarget.x<i.standPos.x-.05}function Gx(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new $s(t);return s.colorSpace=sn,s.needsUpdate=!0,s}class Vx{constructor(){oe(this,"fxGroup",new se);oe(this,"anchors",new Map);oe(this,"iconSprites",new Map);oe(this,"iconTextures",new Map);oe(this,"particles",[]);oe(this,"radioRings",[]);oe(this,"sawdustGeo",new rr(.055,.025,.035));oe(this,"dropletGeo",new je(.042,6,5));oe(this,"ringGeo",new qo(.1,.145,22));oe(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});oe(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=Gx(t.icon),this.iconTextures.set(t.icon,e));const n=new Oh({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new ul(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const a=this.anchors.get(r);a&&(e[a.zone]<a.minTier||a.occupantId&&a.occupantId!==t||s.push(a))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const c of this.anchors.values()){const h=this.iconSprites.get(c.id);if(!h)continue;const d=c.occupantId!==null&&n[c.zone]>=c.minTier,u=h.material,f=d?.94:0;u.opacity+=(f-u.opacity)*Math.min(1,t*7),h.visible=u.opacity>.02,h.visible&&(h.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let h=0;h<2;h++){const d=new We({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),u=new ot(this.sawdustGeo,d);u.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new F((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const h=r.occupantId==="erik"?"wood":this.craftCategory,d={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new We({color:d[h][c%2],transparent:!0,opacity:.92}),f=new ot(h==="electronics"?this.dropletGeo:this.sawdustGeo,u);h==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:h==="electronics"?new F((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new F((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:h==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new We({color:16766586,transparent:!0,opacity:.85,side:qn,depthWrite:!1}),h=new ot(this.ringGeo,c);h.position.set(a.faceTarget.x,1.55,a.faceTarget.z+.08),h.rotation.x=-.35,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new F(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const h=new We({color:10147051,transparent:!0,opacity:.88}),d=new ot(this.dropletGeo,h);d.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new F((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const h=this.particles[c];if(h.age+=t,h.age>=h.maxAge){this.fxGroup.remove(h.mesh),h.mesh.material.dispose(),this.particles.splice(c,1);continue}const d=h.age/h.maxAge;h.mesh.position.addScaledVector(h.vel,t),h.kind==="sawdust"||h.kind==="droplet"||h.kind==="chop"?h.vel.y-=3.6*t:h.kind==="ring"&&h.mesh.scale.setScalar(1+d*2.8),h.mesh.material.opacity=Math.max(0,(1-d)*.9)}}}const Wx={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},Ur={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Eo={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},uc=-2.15,Xx=-2.55,qx=-2.55,Yx={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},Zx=-1.8,$x={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},Kx=-5.04,g0={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},Jx=-2.1;function jx(i){return i.x>-.5&&i.x<=6.65&&Fi(i,g0)?{x:i.x,z:Jx}:i}function Qx(i,t=!1){let{x:e,z:n}=i;return Fi({x:e,z:n},Eo)?n=uc:!t&&e>=Eo.minX&&e<=Eo.maxX&&n>=Eo.minZ&&n<Xx&&(n=qx),Fi({x:e,z:n},Yx)&&(e=Zx,n=Math.max(n,uc)),Fi({x:e,z:n},$x)&&(e=Kx,n=Math.max(n,uc)),{x:e,z:n}}const _0=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],yi={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},tM={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},eM=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function Fi(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function sf(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function wh(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(Fi({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function Yo(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function rf(i){for(const t of _0)if(Fi(i,t.rect))return t.name;return Fi(i,Eo)?"kitchen-back-furniture":i.x>-.5&&i.x<=6.65&&Fi(i,g0)?"bedroom-back-furniture":null}function al(i,t=!1){let e=i.x,n=i.z;for(const s of _0){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const a=Math.abs(e-r.minX),l=Math.abs(r.maxX-e),c=Math.abs(n-r.minZ),h=Math.abs(r.maxZ-n),d=Math.min(a,l,c,h);d===h?n=r.maxZ+.04:d===c?n=r.minZ-.04:d===a?e=r.minX-.04:e=r.maxX+.04}}return jx(Qx({x:e,z:n},t))}function of(i,t=!1){const e=Yo(i);if(e!=="yard"){let s=sf(i,Wx[e]);if(e==="workshop"&&Fi(s,Ur)){const r=Math.abs(Ur.maxX-s.x);Math.abs(Ur.maxZ-s.z)<=r?s.z=Ur.maxZ+.06:s.x=Ur.maxX+.06}return s=al(s,t),{point:s,region:e}}const n=sf(i,tM);if(Fi(n,yi)){const s=Math.abs(n.x-yi.minX),r=Math.abs(yi.maxX-n.x),a=Math.abs(n.z-yi.minZ),l=Math.abs(yi.maxZ-n.z),c=Math.min(s,r,a,l);c===s?n.x=yi.minX-.1:c===r?n.x=yi.maxX+.1:c===a?n.z=yi.minZ-.1:n.z=yi.maxZ+.1}return{point:n,region:"yard"}}function nM(i,t){if(!wh(i,t,yi))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),a=new Array(s).fill(-1),l=new Array(s).fill(!1);r[0]=0;for(let d=0;d<s;d++){let u=-1;for(let f=0;f<s;f++)!l[f]&&(u===-1||r[f]<r[u])&&(u=f);if(u===-1||r[u]===1/0)break;l[u]=!0;for(let f=0;f<s;f++){if(l[f]||u===f||wh(n[u],n[f],yi))continue;const p=Math.hypot(n[u].x-n[f].x,n[u].z-n[f].z);r[u]+p<r[f]&&(r[f]=r[u]+p,a[f]=u)}}if(a[s-1]===-1)return[t];const c=[];let h=s-1;for(;h!==0&&h!==-1;)c.push(n[h]),h=a[h];return c.reverse()}function fc(i,t,e,n){if(n==="yard"){i.push(...nM(t,e));return}n==="workshop"&&wh(t,e,Ur)&&i.push({x:1.95,z:1.15}),i.push(e)}function xs(i,t,e=!1){const n=of(i,e),s=of(t,e),r=n.point,a=s.point;if(n.region===s.region){const p=[];return fc(p,r,a,n.region),p}const l=[{region:n.region,portals:[]}],c=new Set([n.region]);let h=null;for(;l.length>0;){const p=l.shift();for(const v of eM){let b=null,g=!0;if(v.a===p.region?(b=v.b,g=!0):v.b===p.region&&(b=v.a,g=!1),!b||c.has(b))continue;const m=[...p.portals,{portal:v,forward:g}];if(b===s.region){h=m;break}c.add(b),l.push({region:b,portals:m})}if(h)break}if(!h)return[a];const d=[];let u=r,f=n.region;for(const p of h){const v=p.forward?p.portal.pointA:p.portal.pointB,b=p.forward?p.portal.pointB:p.portal.pointA;fc(d,u,v,f),d.push(p.portal.mid),d.push(b),u=b,f=p.forward?p.portal.b:p.portal.a}return fc(d,u,a,f),d}const ll={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},Ks=2,af="solstorm_hd2d_state_v2";function Cn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Ha(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class iM{constructor(){oe(this,"state");oe(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(af);if(!n)return Ha();const s=JSON.parse(n),r=Ha();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(Ks,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Ha()}}save(){try{window.localStorage.setItem(af,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Ha(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=ll[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=ll[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=Cn(r.varme+8),r.humor=Cn(r.humor+6),r.energi=Cn(r.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:a}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=Cn(n.hunger+34),n.humor=Cn(n.humor+18),n.energi=Cn(n.energi+10),n.varme=Cn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=Cn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=Cn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let a=null;const l=this.state.characters.player.equipment;return e>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:a}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=Cn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=Cn(n.energi+(e===2?32:e===1?24:18)),n.varme=Cn(n.varme+(e===2?14:8)),n.humor=Cn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,a=n.yard===2?2:1;e.ravaror+=r,e.ved+=a;for(const c of["player","erik"]){const h=this.state.characters[c].needs;h.hunger=Cn(h.hunger-14),h.energi=Cn(h.energi+10);const d=(n.kitchen+n.bedroom)*3-(t?12:4);h.varme=Cn(h.varme+d),h.humor=Cn(h.humor+(n.kitchen>=2?4:0)-(h.hunger<30?8:0))}this.save();const l=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(Ks,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,n=Math.min(Ks,e+1);this.state.craftedChairs=n;const s=24,r=this.addXp(t,"snickeri",s),a=this.state.characters[t].needs;return a.humor=Cn(a.humor+6),a.energi=Cn(a.energi-3),this.save(),{craftedChairs:n,maxChairs:Ks,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(l=>e[l]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],a=r.filter(l=>l.done).length;return{milestones:r,readinessPct:Math.round(a/r.length*100)}}}const sM={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},rM={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Ga(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function oM(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),a=sM[n];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Ga("Hunger","🍲",i.needs.hunger,"fill-hunger")+Ga("Energi","⚡",i.needs.energi,"fill-energy")+Ga("Värme","🔥",i.needs.varme,"fill-warmth")+Ga("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class aM{constructor(t,e){oe(this,"activeTab","player");oe(this,"isOpen",!1);oe(this,"resBarEl");oe(this,"dayBadgeEl");oe(this,"modalEl");oe(this,"bodyEl");oe(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,h,d;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=oM(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),a=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(u=>{const f=t.zoneTiers[u],p=f===0?"Bas":"T"+f,v=ll[u][1],b=ll[u][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const m=f===0?v:b,R=m.vatten?", "+m.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+m.virke+" Virke, "+m.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+rM[u]+'</strong> <span class="tier-tag">'+p+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(h=document.getElementById("chk-free-upg"))==null||h.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(d=document.getElementById("btn-reset-save"))==null||d.addEventListener("click",()=>this.cb.onResetState())}}class lM{constructor(t,e){oe(this,"root");oe(this,"selected","wood");oe(this,"visible",!1);oe(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const a of Hx){const l=kr[a],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(a===this.selected?" active":""),c.dataset.craft=a,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",h=>{h.stopPropagation(),t(a)}),n.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",a=>{a.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const a of["pointerdown","pointerup","click"])n.addEventListener(a,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Cs="../assets/animations/",is=document.getElementById("scene"),ss=new Rx({canvas:is,antialias:!0,powerPreference:"high-performance"});ss.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ss.setSize(window.innerWidth,window.innerHeight);ss.outputColorSpace=sn;ss.toneMapping=xf;ss.toneMappingExposure=1.06;ss.shadowMap.enabled=!0;ss.shadowMap.type=_f;const Rn=new Zm,v0=new ne("#d8cdb8"),cM=new ne("#cfdbe3"),hM=new ne("#121b2a");Rn.background=v0.clone();Rn.fog=new kh("#d8cdb8",.014);const ti=new oi(34,window.innerWidth/window.innerHeight,.5,95),x0=new Bg(16774366,7037e3,.92);Rn.add(x0);const ci=new Wg(16770749,1.55);ci.position.set(14,21,12);ci.castShadow=!0;ci.shadow.mapSize.set(1024,1024);ci.shadow.camera.left=-18;ci.shadow.camera.right=18;ci.shadow.camera.top=16;ci.shadow.camera.bottom=-16;ci.shadow.camera.near=2;ci.shadow.camera.far=52;ci.shadow.bias=-8e-4;Rn.add(ci);const to=new zg,pl=Px(),Le=Bx(pl,to);Rn.add(Le.root);const Oe=new Vx;for(const i of Le.anchors)Oe.register(i);Rn.add(Oe.fxGroup);const lf=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),cf=new Set(["idle","walk","eat","craft"]),ee=new Ho(to,{idle:{url:Cs+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Cs+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Dx,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,pl.contactShadow,.54);ee.group.position.set(-3.1,.28,-1.35);Rn.add(ee.group);const pe=new Ho(to,{idle:{url:Cs+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Cs+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,pl.contactShadow,.54);pe.group.position.set(1.2,0,5.2);Rn.add(pe.group);const $i=new Ho(to,{idle:{url:Cs+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Cs+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,pl.contactShadow,.28);$i.group.position.set(2.4,.28,-1.8);Rn.add($i.group);const Ms=new o0(to,{...Lx,portraitUrl:Cs+"life/player-idle-strip.webp"}),ys=new o0(to,{...Ix,portraitUrl:Cs+"life/erik-idle-strip.webp"});Rn.add(Ms.group);Rn.add(ys.group);function dM(){var s,r,a,l;const i=Ii;if(Ms.group.visible=i,ys.group.visible=i,(s=ee.setBodyVisible)==null||s.call(ee,!i),(r=pe.setBodyVisible)==null||r.call(pe,!i),Le.setSeatedBodiesHidden(i),!i)return;const t=Le.getSeatedPositions(),e=t.player??{x:ee.group.position.x,z:ee.group.position.z},n=t.erik??{x:pe.group.position.x,z:pe.group.position.z};Ms.placeAt(e.x,e.z,.28),ys.placeAt(n.x,n.z,.28),Ms.setFacingLeft(((a=ee.getFlipX)==null?void 0:a.call(ee))??!1),ys.setFacingLeft(((l=pe.getFlipX)==null?void 0:l.call(pe))??!1),Ms.update(ti),ys.update(ti)}const es=new ot(new qo(.18,.34,24),new We({color:16770227,transparent:!0,opacity:0,side:qn,depthWrite:!1}));es.rotation.x=-Math.PI/2;es.visible=!1;Rn.add(es);let To=99;function uM(i,t,e){es.position.set(i,t+.04,e),es.scale.setScalar(.5),es.visible=!0,To=0}const Ka=[],fM=new ri(.12,0);function M0(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new ot(fM,new We({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new F((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),Rn.add(n),Ka.push({mesh:n,vel:new F(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const ml=260,Ja=new Float32Array(ml*3),y0=new Float32Array(ml);for(let i=0;i<ml;i++)Ja[i*3]=(Math.random()-.5)*32,Ja[i*3+1]=Math.random()*14,Ja[i*3+2]=(Math.random()-.5)*28,y0[i]=1.1+Math.random()*1.3;const Jh=new mn;Jh.setAttribute("position",new ei(Ja,3));const jh=new gh(Jh,new sl({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));jh.visible=!1;Rn.add(jh);let qs=!1,pi=!1,Ii=!1,pc=!1,jn=0,mc=0;const Ze=new iM,Or=Ze.get(),Ne={kitchen:Or.zoneTiers.kitchen,workshop:Or.zoneTiers.workshop,bedroom:Or.zoneTiers.bedroom,yard:Or.zoneTiers.yard},Eh=["Base","T1","T2"],pM={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},gc=document.getElementById("toast"),S0=document.getElementById("hint"),Ao=document.getElementById("btn-action");let hf=0;function ze(i){gc.textContent=i,gc.classList.add("show"),S0.classList.add("faded"),window.clearTimeout(hf),hf=window.setTimeout(()=>gc.classList.remove("show"),2e3)}function b0(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Ne[t];Le.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Eh[e])})}const gl=new aM(Ze,{onAdvanceDay:()=>{const{summary:i}=Ze.advanceDay(pi);ze(i)},onResetState:()=>{Ze.reset();const i=Ze.get();for(const t of["kitchen","workshop","bedroom","yard"])Ne[t]=i.zoneTiers[t];Ki=!1,Ui=!1,Le.setMealServed(!1),eo(),b0(),ze("Testdata nollställd (Dag 1)")}}),Do=new lM(i=>{id(i)},()=>{E0()});function eo(i){const t=Ze.getCraftedChairs();Le.setCraftedChairs(t);const e=i!==void 0?i:an==="craft_chair";Do.setChairProgress(t,Ks,e)}b0();Le.setMealServed(Or.tableMealServed);eo(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Ne[t]+1)%3;if(!Ze.payUpgradeIfEnabled(t,e)){ze("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ne[t]=e,Ze.setZoneTier(t,e),Le.setZoneTier(t,e),Lt&&Lt.zone===t&&e<Lt.minTier&&(Oe.releaseByOccupant("player"),Lt=null,ee.setAnim("idle")),Xe&&Xe.zone===t&&e<Xe.minTier&&(Xe=null),_e&&_e.zone===t&&e<_e.minTier&&(Oe.releaseByOccupant("erik"),_e=null,pe.setAnim("idle")),qe&&qe.zone===t&&e<qe.minTier&&(qe=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Eh[e]),M0(Le.zoneCenters[t]),ze(`${pM[t]} → ${Eh[e]}`)})});const _c=document.getElementById("btn-night"),vc=document.getElementById("btn-snow"),xc=document.getElementById("btn-cam");_c.addEventListener("click",()=>{qs=!qs,_c.setAttribute("aria-pressed",String(qs)),_c.innerHTML=qs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',ze(qs?"Night · Warm lanterns lit":"Swedish afternoon sun")});vc.addEventListener("click",()=>{pi=!pi,vc.setAttribute("aria-pressed",String(pi)),vc.innerHTML=pi?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Le.setSnow(pi),jh.visible=pi,ze(pi?"Winter snow settled":"Summer meadow restored")});xc.addEventListener("click",()=>{Ii=!Ii,xc.setAttribute("aria-pressed",String(Ii)),xc.innerHTML=Ii?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Le.tacticalGroup.visible=Ii,ze(Ii?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Zi=[],Xe=null,Lt=null;const df=3.6;let On="none",Ys=0,Ki=Or.tableMealServed,Ui=!1,Js=0;const mM=2.8;let an="none",js=0,Si="wood",Mc="wood",So=0;const cl=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],gM=["workbench","well","utekok"],_M=.72,vM=2.5;let fi=[],qe=null,_e=null,gs=1.6,Gr=0;function Qh(i){((_e==null?void 0:_e.id)===i||(qe==null?void 0:qe.id)===i)&&(Oe.releaseByOccupant("erik"),_e=null,qe=null,Gr=(Gr+1)%cl.length,fi=xs({x:pe.group.position.x,z:pe.group.position.z},cl[Gr]),gs=2.6)}function td(i){return i==="table_seat_front_left"?Ze.getCraftedChairs()>=1:i==="table_seat_front_right"?Ze.getCraftedChairs()>=2:!0}function ed(i,t){let e=null,n=1/0;for(const s of p0){if(!td(s))continue;const r=Oe.get(s);if(!r)continue;const a=t!=="player"&&((Lt==null?void 0:Lt.id)===s||(Xe==null?void 0:Xe.id)===s),l=t!=="erik"&&((_e==null?void 0:_e.id)===s||(qe==null?void 0:qe.id)===s);if(a||l)continue;const c=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);c<n&&(n=c,e=r)}return e}function xM(){return Xn(_e==null?void 0:_e.id)||Xn(qe==null?void 0:qe.id)}function MM(){const i=ed({x:pe.group.position.x,z:pe.group.position.z},"erik");i&&(Oe.releaseByOccupant("erik"),_e=null,qe=i,fi=xs({x:pe.group.position.x,z:pe.group.position.z},i.standPos))}function w0(){if(Ze.get().tableMealServed||Ki)return ze("Mat står redan på bordet — ät upp den först!"),!1;const i=Oe.get("counter");return i?(On="chop",Ys=0,li(i.standPos,i,!0),ze("Går till bänken för att laga mat..."),!0):!1}function nd(i){Si=i,Do.setSelected(i)}function id(i){i&&m0(i)&&nd(i);const t=Oe.get("workbench");return t?Ne[t.zone]<t.minTier?(li(t.standPos,null),ze(t.coldMessage),!1):(an="craft",js=0,li(t.standPos,t,!1,!0),eo(),ze(kr[Si].startToast),!0):!1}function E0(){if(Ze.getCraftedChairs()>=Ks)return ze("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=Oe.get("workbench");return i?Ne[i.zone]<i.minTier?(li(i.standPos,null),ze("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(nd("wood"),an="craft_chair",js=0,li(i.standPos,i,!1,!0),eo(),ze("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function sd(){return Ki||Ze.get().tableMealServed}function yM(i){if(!sd())return!1;if(Ui&&(!i||(Lt==null?void 0:Lt.id)===i||(Xe==null?void 0:Xe.id)===i))return!0;let t=null;if(i&&Xn(i)&&td(i)&&(t=Oe.get(i)??null),t||(t=ed({x:ee.group.position.x,z:ee.group.position.z},"player")),!t){if(t=Oe.get("table_seat_left")??null,!t)return!1;Qh(t.id)}return li(t.standPos,t),Ui=!0,Js=0,ze("Sätter sig och äter varm gryta"),!0}function SM(){if(Ui=!1,Js=0,sd()){const i=xM();Ze.eatTableMeal("player",!i),i||(Ki=!1,Le.setMealServed(!1)),ze("Mätt & varm (+Hunger, +Energi)")}Oe.releaseByOccupant("player"),Lt=null,ee.setAnim("idle")}function li(i,t=null,e=!1,n=!1){Ui=!1,Js=0,e||(On="none",Ys=0),n||(an="none",js=0),Oe.releaseByOccupant("player"),Lt=null,Xe=t,t&&Qh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Zi=xs({x:ee.group.position.x,z:ee.group.position.z},i,s);const r=Yo(i)==="yard"?0:.28;uM(i.x,r,i.z),S0.classList.add("faded")}function rd(i){if(i==="counter"||i==="stove")return w0();if(i==="workbench")return id();if(Xn(i)&&!td(i))return ze("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||Xn(i))&&sd())return yM(Xn(i)?i:void 0);const t=Oe.get(i);return t?Ne[t.zone]<t.minTier?(li(t.standPos,null),ze(t.coldMessage),!1):(li(t.standPos,t),ze(`Walking to ${t.label}`),!0):!1}let bi=null;Ao.addEventListener("click",()=>{bi&&rd(bi.id)});const uf=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let yc=[],Sc=1.6,bc=0;function ff(){const i=(Lt==null?void 0:Lt.id)??(Xe==null?void 0:Xe.id);return i==="counter"||i==="stove"}function wc(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],a=r.x-i.group.position.x,l=r.z-i.group.position.z,c=Math.hypot(a,l);Math.abs(a)>.04&&i.setFlipX(a<0),c<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=a/c*e*n,i.group.position.z+=l/c*e*n);const h=al({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=h.x,i.group.position.z=h.z;const d=Yo(h)==="yard"?0:.28;return i.group.position.y+=(d-i.group.position.y)*Math.min(1,n*12),t.length>0}const Qi=new F(0,.4,.3);let Kr=window.innerWidth<520?1.38:.96;function Th(){Qi.x=Math.max(-7.5,Math.min(7.5,Qi.x)),Qi.z=Math.max(-5,Math.min(6.5,Qi.z)),Kr=Math.max(.68,Math.min(1.9,Kr))}function T0(i){mc+=((Ii?1:0)-mc)*Math.min(1,i*5.5);const e=new F(0,14.5,16.5),n=new F(0,22,6.2),s=e.lerp(n,mc).multiplyScalar(Kr);ti.position.copy(Qi).add(s),ti.lookAt(Qi.x,.2,Qi.z)}const Ec=new qg,Tc=new ht,Ai=new Map;let tr=null,Qs=null,Go=!1,Vr=0;function bM(i,t){const e=is.getBoundingClientRect();Tc.x=(i-e.left)/e.width*2-1,Tc.y=-((t-e.top)/e.height)*2+1,Ec.setFromCamera(Tc,ti);const n=[];for(const a of Oe.all())for(const l of a.hitMeshes){let c=!0,h=l;for(;h;){if(!h.visible){c=!1;break}h=h.parent}c&&n.push(l)}const s=Ec.intersectObjects(n,!1);if(s.length>0){const a=s[0].object.userData.station;if(Oe.get(a)){rd(a);return}}const r=Ec.intersectObjects(Le.walkableMeshes,!1);if(r.length>0){const a=r[0].point;li({x:a.x,z:a.z},null)}}is.addEventListener("pointerdown",i=>{if(!gl.isDrawerOpen()){if(is.setPointerCapture(i.pointerId),Ai.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ai.size===1)tr={x:i.clientX,y:i.clientY},Qs={x:i.clientX,y:i.clientY},Go=!1;else if(Ai.size===2){const t=[...Ai.values()];Vr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),Go=!0}}});is.addEventListener("pointermove",i=>{if(Ai.has(i.pointerId)){if(Ai.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ai.size===2){const t=[...Ai.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);Vr>0&&(Kr*=Vr/Math.max(10,e),Th()),Vr=e;return}if(tr&&Qs){if(Math.hypot(i.clientX-tr.x,i.clientY-tr.y)>9&&(Go=!0),Go){const e=i.clientX-Qs.x,n=i.clientY-Qs.y,s=.024*Kr;Qi.x-=e*s,Qi.z-=n*s,Th()}Qs={x:i.clientX,y:i.clientY}}}});is.addEventListener("pointerup",i=>{Ai.delete(i.pointerId),Ai.size===0&&(!Go&&tr&&bM(i.clientX,i.clientY),tr=null,Qs=null,Vr=0)});is.addEventListener("pointercancel",i=>{Ai.delete(i.pointerId),tr=null,Qs=null,Vr=0});is.addEventListener("wheel",i=>{i.preventDefault(),Kr*=i.deltaY>0?1.07:.93,Th()},{passive:!1});window.addEventListener("resize",()=>{ti.aspect=window.innerWidth/window.innerHeight,ti.updateProjectionMatrix(),ss.setSize(window.innerWidth,window.innerHeight)});const wM={0:new ne(11708828),1:new ne(14143166),2:new ne(15590095)},EM={0:new ne(4871531),1:new ne(6581373),2:new ne(8156786)},TM=new ne(16578282),AM=new ne(14542576),CM=new ne(6190745),RM=new ne(16754773),PM=new ne(16743994),Ac=new ne,pf=new ne;function A0(i,t,e){const n=Yo({x:i,z:t});if(n==="yard")Ac.copy(pi?AM:TM).lerp(CM,jn);else{const a=Ne[n];Ac.copy(wM[a]).lerp(EM[a],jn)}let s=0,r=!1;for(const a of Le.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(n==="yard"))continue;const c=i-a.light.position.x,h=t-a.light.position.z,d=c*c+h*h,u=Math.max(3.2,a.light.distance*.85);if(d<u*u){const f=Math.sqrt(d),v=Math.pow(1-f/u,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&Ne.kitchen===0&&v>s&&(r=!0),s=Math.min(.78,s+v*(.42+jn*.36))}}if(e.copy(Ac),s>.01){const a=r?PM:RM;e.lerp(a,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?_s.lerp(.78,.42,jn):_s.lerp(.72,.48,jn)}function DM(i,t){return A0(i.x,i.z,t)}function Cc(i,t){const e=A0(i.group.position.x,i.group.position.z,pf);i.setLighting(pf,e,t)}let mf=performance.now(),zs=0;const Rc=new ne;function C0(i){var O,N;requestAnimationFrame(C0);const t=Math.min(.05,(i-mf)/1e3);mf=i,zs+=t,T0(t),jn+=((qs?1:0)-jn)*Math.min(1,t*3.8);const n=pi?cM:v0;Rc.copy(n).lerp(hM,jn),Rn.background.copy(Rc),Rn.fog.color.copy(Rc),ci.intensity=_s.lerp(pi?1.45:1.55,.14,jn),ci.color.setRGB(_s.lerp(1,.48,jn),_s.lerp(.9,.58,jn),_s.lerp(.75,.85,jn)),x0.intensity=_s.lerp(.92,.21,jn),Le.setNight(jn);const s=Oe.getActiveStationIds();Le.setActiveStations(s);const r=s.has("stove"),a=s.has("workbench"),l=s.has("utekok");for(const C of Le.warmLights){const A=(!C.light.parent||C.light.parent.visible)&&Ne[C.zone]>=C.minTier,T=1+Math.sin(zs*7.5+C.light.position.x*2)*C.flicker*.25+Math.sin(zs*13.2)*C.flicker*.12,k=C.zone==="kitchen"?Ne.kitchen===0?.48:Ne.kitchen===1?.54:.6:C.zone==="workshop"&&a?.55:.18,it=_s.lerp(k,1.35,jn);let tt=1;C.zone==="kitchen"&&r&&(tt=Ne.kitchen===0?1.48:1.25),C.zone==="workshop"&&a&&(tt=1.38),C.zone==="yard"&&l&&C.light.position.x<-5&&(tt=1.32),C.light.intensity=A?C.baseIntensity*it*T*tt:0}const c=an==="carry_store";if(wc(ee,Zi,c?df*_M:df,t,ff()))ee.setAnim(c?"carry_box":On==="carry_serve"?"carry":"walk");else if(Xe)if(Ne[Xe.zone]>=Xe.minTier)if(Qh(Xe.id),Oe.reserve(Xe.id,"player"),Lt=Xe,Xe=null,ee.setFlipX(nf(Lt)),ee.setAnim(Ba(Lt.verb,lf,{tier:Ne[Lt.zone],anchor:Lt,craftCategory:Si})),ze(Lt.id==="workbench"?an==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":kr[Si].workToast:Lt.activeToast(Ne[Lt.zone])),On==="chop"&&Lt.id==="counter")Ys=3.4;else if(On==="cook"&&Lt.id==="stove")Ys=3.8;else if(Ui&&Xn(Lt.id))Js=mM,ee.setAnim("eat");else if(On==="carry_serve"&&Lt.id==="table_serve"){const C=Ze.completeMealCook(Ne.kitchen);Ki=!0,Le.setMealServed(!0);const U=C.leveledUp?" · Matlagning NIVA UPP!":"";ze(`Mat serverad! +${C.yieldMeals} Måltid (+28 XP)${U}`),MM(),On="served_pause",Ys=1.1}else if((an==="craft"||an==="craft_chair")&&Lt.id==="workbench")js=an==="craft_chair"?3.2:3.6;else if(an==="carry_store"&&Lt.id==="hall_storage"){const C=Ze.completeWorkbenchCraft("player",Ne.workshop);Le.setCraftStored(!1),ee.setAnim("place_box");const U=C.unlockedGear?` · Ny: ${C.unlockedGear}!`:"";ze(`${kr[Si].doneToast} +${C.virkeGain} Virke (+${kr[Si].xp} XP)${U}`),an="stored_pause",js=vM}else(Lt.id==="well"||Lt.id==="radio"||Lt.id==="bed"||Lt.id==="utekok")&&(So=2.8);else ze(Xe.coldMessage),Xe=null,Lt=null,On="none",ee.setAnim("idle");else if(Lt)if(Ne[Lt.zone]>=Lt.minTier){if(an==="stored_pause"&&Lt.id==="hall_storage"?ee.setAnim("place_box"):ee.setAnim(Ui&&Xn(Lt.id)?"eat":Ba(Lt.verb,lf,{tier:Ne[Lt.zone],anchor:Lt,craftCategory:Si})),Ui&&Xn(Lt.id)&&(Js-=t,Js<=0&&SM()),So>0&&(So-=t,So<=0&&Lt)){const C=Lt.id;if(C==="workbench"){const U=Ze.completeWorkbenchCraft("player",Ne.workshop),A=U.unlockedGear?` · Ny: ${U.unlockedGear}!`:"";ze(`+${U.virkeGain} Virke (+24 Snickeri XP)${A}`)}else if(C==="well"){const U=Ze.completeWellDraw("player",Ne.yard);ze(`+${U.waterGain} Vatten (+18 Överlevnad XP)`)}else if(C==="radio"){const U=Ze.completeRadioScan("player");ze(`Radiosignal #${U.signals} mottagen! (+25 Överlevnad XP)`)}else if(C==="bed")Ze.completeBedRest("player",Ne.bedroom),ze("Utvilad! +Energi & +Värme");else if(C==="utekok"){const U=Ze.completeMealCook(Ne.yard);ze(`Utekök klart! +${U.yieldMeals} Måltider (+28 XP)`)}So=4.2}if(On!=="none"&&(Ys-=t,Ys<=0))if(On==="chop"){const C=Oe.get("stove");C&&(On="cook",li(C.standPos,C,!0))}else if(On==="cook"){const C=Oe.get("table_serve");C&&(On="carry_serve",li(C.standPos,C,!0),ze("Carrying hot stew to the kitchen table..."))}else On==="served_pause"&&(Oe.releaseByOccupant("player"),Lt=null,On="none",ee.setAnim("idle"));if(an!=="none"&&(js-=t,js<=0))if(an==="craft"){const C=Oe.get("hall_storage");C&&(an="carry_store",li(C.standPos,C,!1,!0),ze(kr[Si].carryToast))}else if(an==="craft_chair"){const C=Ze.completeChairCraft("player");an="none",Oe.releaseByOccupant("player"),Lt=null,ee.setAnim("idle"),eo();const U=C.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",A=Le.getSeatSurface(U);A&&M0(new F(A.seatCenter.x,A.seatTopY+.35,A.seatCenter.z));const T=C.leveledUp?" · Snickeri NIVÅ UPP!":"";ze("Ny köksstol placerad framför bordet! ("+C.craftedChairs+"/"+C.maxChairs+" · +"+C.xp+" XP)"+T)}else an==="stored_pause"&&(Le.setCraftStored(!0),Oe.releaseByOccupant("player"),Lt=null,an="none",ee.setAnim("idle"))}else Oe.releaseByOccupant("player"),Lt=null,On="none",ee.setAnim("idle");else ee.setAnim("idle");{const C=Oe.get("workbench"),U=!!C&&Ne[C.zone]>=C.minTier,A=(Lt==null?void 0:Lt.id)==="workbench"||(Xe==null?void 0:Xe.id)==="workbench",T=(_e==null?void 0:_e.id)==="workbench",k=(bi==null?void 0:bi.id)==="workbench",it=an==="craft"||an==="craft_chair",tt=U&&!gl.isDrawerOpen()&&(k||A||it);Do.setVisible(tt),Do.setChairProgress(Ze.getCraftedChairs(),Ks,an==="craft_chair");const ut=A||it?Si:T?Mc:Si,pt=(Lt==null?void 0:Lt.id)==="workbench"||(_e==null?void 0:_e.id)==="workbench";Le.setCraftCategoryProps(ut,U&&pt),Le.setWorkbenchCrafting(U&&pt),Oe.setCraftCategory(ut)}let d=null,u=2.45;for(const C of Oe.all()){if(Xn(C.id)||C.id==="table_serve"||Ne[C.zone]<C.minTier)continue;const U=Math.hypot(ee.group.position.x-C.standPos.x,ee.group.position.z-C.standPos.z);U<u&&(u=U,d=C)}if(bi=d,bi&&!Lt?((bi.id==="counter"||bi.id==="stove")&&(Ze.get().tableMealServed||Ki)?Ao.textContent="Mat står på bordet":Ao.textContent=bi.actionLabel(Ne[bi.zone]),Ao.classList.remove("hidden")):Ao.classList.add("hidden"),fi.length>0){const C=Xn(qe==null?void 0:qe.id)?2.85:1.85;wc(pe,fi,C,t),pe.setAnim("walk")}else if(qe)if(Xn(qe.id)&&((Lt==null?void 0:Lt.id)===qe.id||(Xe==null?void 0:Xe.id)===qe.id)){const C=ed({x:pe.group.position.x,z:pe.group.position.z},"erik");C?(qe=C,fi=xs({x:pe.group.position.x,z:pe.group.position.z},C.standPos)):(qe=null,gs=1.5)}else Ne[qe.zone]>=qe.minTier&&Oe.reserve(qe.id,"erik")?(_e=qe,qe=null,pe.setFlipX(nf(_e)),pe.setAnim(Ba(_e.verb,cf,{tier:Ne[_e.zone],anchor:_e,craftCategory:Mc})),Xn(_e.id)?(gs=9.5,ze("Erik sat down to enjoy the warm stew!")):gs=5.5+Math.random()*2.5):(qe=null,gs=1.2);else if(pe.setAnim(_e?Ba(_e.verb,cf,{tier:Ne[_e.zone],anchor:_e,craftCategory:Mc}):"idle"),gs-=t,gs<=0){if(_e){if(Xn(_e.id)&&(Ki||Ze.get().tableMealServed)){const U=Ui||Xn(Lt==null?void 0:Lt.id)||Xn(Xe==null?void 0:Xe.id),A=Ze.eatTableMeal("erik",!U);U||(Ki=!1,Le.setMealServed(!1)),ze(`Erik åt upp grytan! +${A.hungerGain} Hunger, +${A.humorGain} Humör`)}else if(_e.id==="workbench"){const U=Ze.completeWorkbenchCraft("erik",Ne.workshop);ze(`Erik snickrade: +${U.virkeGain} Virke`)}else if(_e.id==="well"){const U=Ze.completeWellDraw("erik",Ne.yard);ze(`Erik hämtade vatten: +${U.waterGain} Vatten`)}Oe.releaseByOccupant("erik"),_e=null}const C=Math.random()<.72?Oe.pickNpcAnchor("erik",Ne,gM):null;C?(qe=C,fi=xs({x:pe.group.position.x,z:pe.group.position.z},C.standPos)):(Gr=(Gr+1)%cl.length,fi=xs({x:pe.group.position.x,z:pe.group.position.z},cl[Gr]),gs=3+Math.random()*2.2)}an==="stored_pause"&&(Lt==null?void 0:Lt.id)==="hall_storage"?(ee.setAnim("place_box"),ee.setPlaybackRate(1),ee.getFrame()>=3&&Le.setCraftStored(!0)):ee.setPlaybackRate(1),Le.setStationOccupied("workbench",null);let f=!1,p=!1;for(const C of p0){const U=(Lt==null?void 0:Lt.id)===C&&Zi.length===0?{occupant:"player",variant:"eat"}:(_e==null?void 0:_e.id)===C&&fi.length===0?{occupant:"erik",variant:"eat"}:null;Le.setStationOccupied(C,U),(U==null?void 0:U.occupant)==="player"&&(f=!0),(U==null?void 0:U.occupant)==="erik"&&(p=!0)}ee.group.visible=!f,pe.group.visible=!p;const v=Zi.length===0&&Lt?Le.getWorktopSurface(Lt.id):null,b=fi.length===0&&_e?Le.getWorktopSurface(_e.id):null,g=(Lt==null?void 0:Lt.id)==="workbench"&&Zi.length===0,m=(_e==null?void 0:_e.id)==="workbench"&&fi.length===0,R=an==="stored_pause"&&(Lt==null?void 0:Lt.id)==="hall_storage"&&Zi.length===0,P=((Lt==null?void 0:Lt.id)==="counter"||(Lt==null?void 0:Lt.id)==="stove")&&Zi.length===0;tf(ee,g||R||P),tf(pe,m),v&&(g||R||(Lt==null?void 0:Lt.id)==="counter"||(Lt==null?void 0:Lt.id)==="stove")&&(ee.group.position.x=v.standPos.x,ee.group.position.z=v.standPos.z,ee.setFlipX(v.facingFlipX)),b&&m&&(pe.group.position.x=b.standPos.x,pe.group.position.z=b.standPos.z,pe.setFlipX(b.facingFlipX));{const C=ee.group.position,U=pe.group.position,A=U.x-C.x,T=U.z-C.z,k=Math.hypot(A,T);if(k>.001&&k<.72&&Zi.length===0&&fi.length===0){const ut=(.72-k)*.5,pt=A/k,ft=T/k;_e?Lt||(C.x-=pt*ut,C.z-=ft*ut):(U.x+=pt*ut,U.z+=ft*ut)}const it=al({x:C.x,z:C.z},ff());C.x=it.x,C.z=it.z;const tt=al({x:U.x,z:U.z});U.x=tt.x,U.z=tt.z}if(!f&&Zi.length===0&&(Lt==null?void 0:Lt.id)==="bed"?(ee.setAnim("sleep"),Le.applyBedRest(ee,!0),pc=!0):pc&&(Le.applyBedRest(ee,!1),pc=!1,ee.group.position.y=Yo({x:ee.group.position.x,z:ee.group.position.z})==="yard"?0:.28,ee.getAnim()==="sleep"&&ee.setAnim("idle")),yc.length>0?(wc($i,yc,1.45,t),$i.setAnim("walk")):($i.setAnim("idle"),Sc-=t,Sc<=0&&(bc=(bc+1)%uf.length,yc=xs({x:$i.group.position.x,z:$i.group.position.z},uf[bc]),Sc=2.8+Math.random()*3)),Cc(ee,t),Cc(pe,t),Cc($i,t),ee.update(t,ti),pe.update(t,ti),$i.update(t,ti),Le.updateStationStates(t,ti,DM),Le.updateProps(zs,ti),Oe.update(t,zs,Ne),window.__hd2dState={playerAnim:ee.getAnim(),playerFrame:ee.getFrame(),playerPos:{x:+ee.group.position.x.toFixed(2),z:+ee.group.position.z.toFixed(2)},playerWallViolation:rf({x:ee.group.position.x,z:ee.group.position.z}),erikPos:{x:+pe.group.position.x.toFixed(2),z:+pe.group.position.z.toFixed(2)},erikWallViolation:rf({x:pe.group.position.x,z:pe.group.position.z}),zoneTiers:{...Ne},isNight:qs,workingStation:(Lt==null?void 0:Lt.id)??null,erikStation:(_e==null?void 0:_e.id)??null,erikAnim:pe.getAnim(),mealStep:On,mealServed:Ki,playerEatingMeal:Ui,playerEatTimer:+Js.toFixed(2),workshopStep:an,craftCategory:Si,craftedChairs:Ze.getCraftedChairs(),craftPickerVisible:Do.isVisible(),activeStations:[...s],stationStates:Le.getStationStates(),playerVisible:ee.group.visible,erikVisible:pe.group.visible,isTactical:Ii,playerIconVisible:Ms.group.visible,erikIconVisible:ys.group.visible,playerBodyVisible:ee.group.visible&&(((O=ee.isBodyVisible)==null?void 0:O.call(ee))??!0),erikBodyVisible:pe.group.visible&&(((N=pe.isBodyVisible)==null?void 0:N.call(pe))??!0),playerIconPos:{x:+Ms.group.position.x.toFixed(2),z:+Ms.group.position.z.toFixed(2)},erikIconPos:{x:+ys.group.position.x.toFixed(2),z:+ys.group.position.z.toFixed(2)},surfaces:Le.getSurfacesSummary()},Ii&&(Le.sightConePivot.rotation.y=Math.PI*.85+Math.sin(zs*.75)*.52),To<.55){To+=t;const C=To/.55;es.scale.setScalar(.6+C*1.45),es.material.opacity=(1-C)*.85,To>=.55&&(es.visible=!1)}for(let C=Ka.length-1;C>=0;C--){const U=Ka[C];if(U.life+=t,U.life>=U.maxLife){Rn.remove(U.mesh),U.mesh.material.dispose(),Ka.splice(C,1);continue}U.vel.y-=4.2*t,U.mesh.position.addScaledVector(U.vel,t);const A=U.life/U.maxLife;U.mesh.scale.setScalar(1-A*.7),U.mesh.material.opacity=(1-A)*.9}if(pi){const C=Jh.attributes.position;for(let U=0;U<ml;U++){let A=C.getY(U)-y0[U]*t,T=C.getX(U)+Math.sin(zs*1.2+U)*.35*t;A<.1&&(A=13.5,T=(Math.random()-.5)*32),C.setXY(U,T,A)}C.needsUpdate=!0}dM(),ss.render(Rn,ti)}window.__hd2dScene=Rn;window.__hd2dGoToStation=i=>rd(i);window.__hd2dStartMealFlow=()=>w0();window.__hd2dProject=(i,t,e)=>{const n=new F(i,t,e).project(ti),s=is.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>id(i);window.__hd2dStartChairCraftFlow=()=>E0();window.__hd2dSetCraftedChairs=i=>{const t=Ze.setCraftedChairs(i);return eo(),t};window.__hd2dSetCraftCategory=i=>m0(i)?(nd(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>li({x:i,z:t},null);window.__hd2dGameState=()=>Ze.get();window.__hd2dOpenSheet=i=>gl.open(i);window.__hd2dCloseSheet=()=>gl.close();window.__hd2dAssignErik=i=>{const t=Oe.get(i);return!t||Ne[t.zone]<t.minTier?!1:(Oe.releaseByOccupant("erik"),_e=null,qe=t,fi=xs({x:pe.group.position.x,z:pe.group.position.z},t.standPos),!0)};T0(1);requestAnimationFrame(C0);
