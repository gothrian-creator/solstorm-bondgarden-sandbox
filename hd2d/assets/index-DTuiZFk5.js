var cf=Object.defineProperty;var df=(i,e,t)=>e in i?cf(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var We=(i,e,t)=>df(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wc="175",uf=0,ld=1,hf=2,Vu=1,Wu=2,_i=3,$i=0,Sn=1,En=2,Zi=0,es=1,wl=2,cd=3,dd=4,ff=5,dr=100,pf=101,mf=102,gf=103,xf=104,_f=200,vf=201,bf=202,yf=203,El=204,Tl=205,Sf=206,Mf=207,wf=208,Ef=209,Tf=210,Af=211,Rf=212,Cf=213,Pf=214,Al=0,Rl=1,Cl=2,as=3,Pl=4,Ll=5,Dl=6,Il=7,Zu=0,Lf=1,Df=2,Yi=0,If=1,kf=2,zf=3,Yu=4,Uf=5,Ff=6,Nf=7,qu=300,os=301,ls=302,kl=303,zl=304,so=306,zs=1e3,ti=1001,Ul=1002,si=1003,Bf=1004,ia=1005,xn=1006,vo=1007,mr=1008,Ri=1009,$u=1010,Ku=1011,Us=1012,Ec=1013,Er=1014,yi=1015,qs=1016,Tc=1017,Ac=1018,Fs=1020,ju=35902,Ju=1021,Qu=1022,ni=1023,eh=1024,th=1025,Ns=1026,Bs=1027,nh=1028,Rc=1029,ih=1030,Cc=1031,Pc=1033,Oa=33776,Ha=33777,Xa=33778,Ga=33779,Fl=35840,Nl=35841,Bl=35842,Ol=35843,Hl=36196,Xl=37492,Gl=37496,Vl=37808,Wl=37809,Zl=37810,Yl=37811,ql=37812,$l=37813,Kl=37814,jl=37815,Jl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,Va=36492,rc=36494,sc=36495,rh=36283,ac=36284,oc=36285,lc=36286,Of=3200,Hf=3201,sh=0,Xf=1,Xi="",$t="srgb",cs="srgb-linear",ja="linear",Ot="srgb",Pr=7680,ud=519,Gf=512,Vf=513,Wf=514,ah=515,Zf=516,Yf=517,qf=518,$f=519,cc=35044,hd="300 es",Si=2e3,Ja=2001;class hs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fd=1234567;const ts=Math.PI/180,Os=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Lc(i,e){return(i%e+e)%e}function Kf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function jf(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function Jf(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function Qf(i,e=1){return e-Math.abs(Lc(i,e*2)-e)}function ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function np(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ip(i,e){return i+Math.random()*(e-i)}function rp(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(i){return i*ts}function op(i){return i*Os}function lp(i){return(i&i-1)===0&&i!==0}function cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,e,t,n,r){const s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),d=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),g=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(l*u,c*h,c*f,l*d);break;case"YZY":i.set(c*f,l*u,c*h,l*d);break;case"ZXZ":i.set(c*h,c*f,l*u,l*d);break;case"XZX":i.set(l*u,c*x,c*g,l*d);break;case"YXY":i.set(c*g,l*u,c*x,l*d);break;case"ZYZ":i.set(c*x,c*g,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hi={DEG2RAD:ts,RAD2DEG:Os,generateUUID:wi,clamp:Rt,euclideanModulo:Lc,mapLinear:Kf,inverseLerp:jf,lerp:Is,damp:Jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:rp,seededRandom:sp,degToRad:ap,radToDeg:op,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:dp,setQuaternionFromProperEuler:up,normalize:Bt,denormalize:Qn};class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,n,r,s,a,l,c,d){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,c,d)}set(e,t,n,r,s,a,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],d=n[1],u=n[4],h=n[7],f=n[2],g=n[5],x=n[8],_=r[0],m=r[3],p=r[6],R=r[1],P=r[4],w=r[7],B=r[2],z=r[5],A=r[8];return s[0]=a*_+l*R+c*B,s[3]=a*m+l*P+c*z,s[6]=a*p+l*w+c*A,s[1]=d*_+u*R+h*B,s[4]=d*m+u*P+h*z,s[7]=d*p+u*w+h*A,s[2]=f*_+g*R+x*B,s[5]=f*m+g*P+x*z,s[8]=f*p+g*w+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*l*d-n*s*u+n*l*c+r*s*d-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*a-l*d,f=l*c-u*s,g=d*s-a*c,x=t*h+n*f+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=h*_,e[1]=(r*d-u*n)*_,e[2]=(l*n-r*a)*_,e[3]=f*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-l*t)*_,e[6]=g*_,e[7]=(n*c-d*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){const c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*a+d*l)+a+e,-r*d,r*c,-r*(-d*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(bo.makeScale(e,t)),this}rotate(e){return this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bo=new gt;function oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){const i=Hs("canvas");return i.style.display="block",i}const pd={};function Wa(i){i in pd||(pd[i]=!0,console.warn(i))}function fp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function pp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const md=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){const i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ot&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xi?ja:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:ja,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}const zt=gp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Lr;class xp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Hs("canvas")),Lr.width=e.width,Lr.height=e.height;const r=Lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ei(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _p=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(yo(r[a].image)):s.push(yo(r[a]))}else s=yo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vp=0;class _n extends hs{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=ti,r=ti,s=xn,a=mr,l=ni,c=Ri,d=_n.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=wi(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qu;_n.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,n=0,r=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],g=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(d+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(d+1)/2,w=(g+1)/2,B=(p+1)/2,z=(u+f)/4,A=(h+_)/4,L=(x+m)/4;return P>w&&P>B?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=z/n,s=A/n):w>B?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=z/r,s=L/r):B<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(B),n=A/s,r=L/s),this.set(n,r,s,t),this}let R=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(m-x)/R,this.y=(h-_)/R,this.z=(f-u)/R,this.w=Math.acos((d+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bp extends hs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new _n(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class lh extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yp extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let c=n[r+0],d=n[r+1],u=n[r+2],h=n[r+3];const f=s[a+0],g=s[a+1],x=s[a+2],_=s[a+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(h!==_||c!==f||d!==g||u!==x){let m=1-l;const p=c*f+d*g+u*x+h*_,R=p>=0?1:-1,P=1-p*p;if(P>Number.EPSILON){const B=Math.sqrt(P),z=Math.atan2(B,p*R);m=Math.sin(m*z)/B,l=Math.sin(l*z)/B}const w=l*R;if(c=c*m+f*w,d=d*m+g*w,u=u*m+x*w,h=h*m+_*w,m===1-l){const B=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=B,d*=B,u*=B,h*=B}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const l=n[r],c=n[r+1],d=n[r+2],u=n[r+3],h=s[a],f=s[a+1],g=s[a+2],x=s[a+3];return e[t]=l*x+u*h+c*g-d*f,e[t+1]=c*x+u*f+d*h-l*g,e[t+2]=d*x+u*g+l*f-c*h,e[t+3]=u*x-l*h-c*f-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,d=l(n/2),u=l(r/2),h=l(s/2),f=c(n/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=f*u*h+d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h-f*g*x;break;case"YXZ":this._x=f*u*h+d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h+f*g*x;break;case"ZXY":this._x=f*u*h-d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h-f*g*x;break;case"ZYX":this._x=f*u*h-d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h+f*g*x;break;case"YZX":this._x=f*u*h+d*g*x,this._y=d*g*h+f*u*x,this._z=d*u*x-f*g*h,this._w=d*u*h-f*g*x;break;case"XZY":this._x=f*u*h-d*g*x,this._y=d*g*h-f*u*x,this._z=d*u*x+f*g*h,this._w=d*u*h+f*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-d)*g,this._z=(a-r)*g}else if(n>l&&n>h){const g=2*Math.sqrt(1+n-l-h);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+d)/g}else if(l>h){const g=2*Math.sqrt(1+l-n-h);this._w=(s-d)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+h-n-l);this._w=(a-r)/g,this._x=(s+d)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+a*l+r*d-s*c,this._y=r*u+a*c+s*l-n*d,this._z=s*u+a*d+n*c-r*l,this._w=a*u-n*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let l=a*e._w+n*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*n+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,d=2*(a*r-l*n),u=2*(l*t-s*r),h=2*(s*n-a*t);return this.x=t+c*d+a*h-l*u,this.y=n+c*u+l*d-s*h,this.z=r+c*h+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-n*c,this.z=n*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const So=new O,xd=new $s;class fs{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(s,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),sa.subVectors(this.max,_s),Dr.subVectors(e.a,_s),Ir.subVectors(e.b,_s),kr.subVectors(e.c,_s),Di.subVectors(Ir,Dr),Ii.subVectors(kr,Ir),tr.subVectors(Dr,kr);let t=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-tr.z,tr.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,tr.z,0,-tr.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-tr.y,tr.x,0];return!Mo(t,Dr,Ir,kr,sa)||(t=[1,0,0,0,1,0,0,0,1],!Mo(t,Dr,Ir,kr,sa))?!1:(aa.crossVectors(Di,Ii),t=[aa.x,aa.y,aa.z],Mo(t,Dr,Ir,kr,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,ra=new fs,Dr=new O,Ir=new O,kr=new O,Di=new O,Ii=new O,tr=new O,_s=new O,sa=new O,aa=new O,nr=new O;function Mo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){nr.fromArray(i,s);const l=r.x*Math.abs(nr.x)+r.y*Math.abs(nr.y)+r.z*Math.abs(nr.z),c=e.dot(nr),d=t.dot(nr),u=n.dot(nr);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const Sp=new fs,vs=new O,wo=new O;class Ks{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Sp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);const t=vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(wo)),this.expandByPoint(vs.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new O,Eo=new O,oa=new O,ki=new O,To=new O,la=new O,Ao=new O;class ao{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eo.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Eo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(oa),l=ki.dot(this.direction),c=-ki.dot(oa),d=ki.lengthSq(),u=Math.abs(1-a*a);let h,f,g,x;if(u>0)if(h=a*c-l,f=a*l-c,x=s*u,h>=0)if(f>=-x)if(f<=x){const _=1/u;h*=_,f*=_,g=h*(h+a*f+2*l)+f*(a*h+f+2*c)+d}else f=s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;else f<=-x?(h=Math.max(0,-(-a*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),g=-h*h+f*(f+2*c)+d):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+d):(h=Math.max(0,-(a*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),g=-h*h+f*(f+2*c)+d);else f=a>0?-s:s,h=Math.max(0,-(a*f+l)),g=-h*h+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Eo).addScaledVector(oa,f),g}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const n=pi.dot(this.direction),r=pi.dot(pi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(n=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(n=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,s){To.subVectors(t,e),la.subVectors(n,e),Ao.crossVectors(To,la);let a=this.direction.dot(Ao),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;ki.subVectors(this.origin,e);const c=l*this.direction.dot(la.crossVectors(ki,la));if(c<0)return null;const d=l*this.direction.dot(To.cross(ki));if(d<0||c+d>a)return null;const u=-l*ki.dot(Ao);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m)}set(e,t,n,r,s,a,l,c,d,u,h,f,g,x,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=g,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),s=1/zr.setFromMatrixColumn(e,1).length(),a=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,g=a*h,x=l*u,_=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=g+x*d,t[5]=f-_*d,t[9]=-l*c,t[2]=_-f*d,t[6]=x+g*d,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,g=c*h,x=d*u,_=d*h;t[0]=f+_*l,t[4]=x*l-g,t[8]=a*d,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=g*l-x,t[6]=_+f*l,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,g=c*h,x=d*u,_=d*h;t[0]=f-_*l,t[4]=-a*h,t[8]=x+g*l,t[1]=g+x*l,t[5]=a*u,t[9]=_-f*l,t[2]=-a*d,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,g=a*h,x=l*u,_=l*h;t[0]=c*u,t[4]=x*d-g,t[8]=f*d+_,t[1]=c*h,t[5]=_*d+f,t[9]=g*d-x,t[2]=-d,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=_-f*h,t[8]=x*h+g,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-d*u,t[6]=g*h+x,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+_,t[5]=a*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=l*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,wp)}lookAt(e,t,n){const r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),zi.crossVectors(n,An),zi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),zi.crossVectors(n,An)),zi.normalize(),ca.crossVectors(An,zi),r[0]=zi.x,r[4]=ca.x,r[8]=An.x,r[1]=zi.y,r[5]=ca.y,r[9]=An.y,r[2]=zi.z,r[6]=ca.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],d=n[12],u=n[1],h=n[5],f=n[9],g=n[13],x=n[2],_=n[6],m=n[10],p=n[14],R=n[3],P=n[7],w=n[11],B=n[15],z=r[0],A=r[4],L=r[8],S=r[12],b=r[1],U=r[5],Z=r[9],G=r[13],j=r[2],te=r[6],ne=r[10],ce=r[14],oe=r[3],Se=r[7],Ue=r[11],be=r[15];return s[0]=a*z+l*b+c*j+d*oe,s[4]=a*A+l*U+c*te+d*Se,s[8]=a*L+l*Z+c*ne+d*Ue,s[12]=a*S+l*G+c*ce+d*be,s[1]=u*z+h*b+f*j+g*oe,s[5]=u*A+h*U+f*te+g*Se,s[9]=u*L+h*Z+f*ne+g*Ue,s[13]=u*S+h*G+f*ce+g*be,s[2]=x*z+_*b+m*j+p*oe,s[6]=x*A+_*U+m*te+p*Se,s[10]=x*L+_*Z+m*ne+p*Ue,s[14]=x*S+_*G+m*ce+p*be,s[3]=R*z+P*b+w*j+B*oe,s[7]=R*A+P*U+w*te+B*Se,s[11]=R*L+P*Z+w*ne+B*Ue,s[15]=R*S+P*G+w*ce+B*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],g=e[14],x=e[3],_=e[7],m=e[11],p=e[15];return x*(+s*c*h-r*d*h-s*l*f+n*d*f+r*l*g-n*c*g)+_*(+t*c*g-t*d*f+s*a*f-r*a*g+r*d*u-s*c*u)+m*(+t*d*h-t*l*g-s*a*h+n*a*g+s*l*u-n*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*a*h-n*a*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],g=e[11],x=e[12],_=e[13],m=e[14],p=e[15],R=h*m*d-_*f*d+_*c*g-l*m*g-h*c*p+l*f*p,P=x*f*d-u*m*d-x*c*g+a*m*g+u*c*p-a*f*p,w=u*_*d-x*h*d+x*l*g-a*_*g-u*l*p+a*h*p,B=x*h*c-u*_*c-x*l*f+a*_*f+u*l*m-a*h*m,z=t*R+n*P+r*w+s*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/z;return e[0]=R*A,e[1]=(_*f*s-h*m*s-_*r*g+n*m*g+h*r*p-n*f*p)*A,e[2]=(l*m*s-_*c*s+_*r*d-n*m*d-l*r*p+n*c*p)*A,e[3]=(h*c*s-l*f*s-h*r*d+n*f*d+l*r*g-n*c*g)*A,e[4]=P*A,e[5]=(u*m*s-x*f*s+x*r*g-t*m*g-u*r*p+t*f*p)*A,e[6]=(x*c*s-a*m*s-x*r*d+t*m*d+a*r*p-t*c*p)*A,e[7]=(a*f*s-u*c*s+u*r*d-t*f*d-a*r*g+t*c*g)*A,e[8]=w*A,e[9]=(x*h*s-u*_*s-x*n*g+t*_*g+u*n*p-t*h*p)*A,e[10]=(a*_*s-x*l*s+x*n*d-t*_*d-a*n*p+t*l*p)*A,e[11]=(u*l*s-a*h*s-u*n*d+t*h*d+a*n*g-t*l*g)*A,e[12]=B*A,e[13]=(u*_*r-x*h*r+x*n*f-t*_*f-u*n*m+t*h*m)*A,e[14]=(x*l*r-a*_*r-x*n*c+t*_*c+a*n*m-t*l*m)*A,e[15]=(a*h*r-u*l*r+u*n*c-t*h*c-a*n*f+t*l*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,d=s*a,u=s*l;return this.set(d*a+n,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+n,u*c-r*a,0,d*c-r*l,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,d=s+s,u=a+a,h=l+l,f=s*d,g=s*u,x=s*h,_=a*u,m=a*h,p=l*h,R=c*d,P=c*u,w=c*h,B=n.x,z=n.y,A=n.z;return r[0]=(1-(_+p))*B,r[1]=(g+w)*B,r[2]=(x-P)*B,r[3]=0,r[4]=(g-w)*z,r[5]=(1-(f+p))*z,r[6]=(m+R)*z,r[7]=0,r[8]=(x+P)*A,r[9]=(m-R)*A,r[10]=(1-(f+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=zr.set(r[0],r[1],r[2]).length();const a=zr.set(r[4],r[5],r[6]).length(),l=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);const d=1/s,u=1/a,h=1/l;return qn.elements[0]*=d,qn.elements[1]*=d,qn.elements[2]*=d,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,a,l=Si){const c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let g,x;if(l===Si)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===Ja)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=Si){const c=this.elements,d=1/(t-e),u=1/(n-r),h=1/(a-s),f=(t+e)*d,g=(n+r)*u;let x,_;if(l===Si)x=(a+s)*h,_=-2*h;else if(l===Ja)x=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zr=new O,qn=new Gt,Mp=new O(0,0,0),wp=new O(1,1,1),zi=new O,ca=new O,An=new O,_d=new Gt,vd=new $s;class hi{constructor(e=0,t=0,n=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ep=0;const bd=new O,Ur=new $s,mi=new Gt,da=new O,bs=new O,Tp=new O,Ap=new $s,yd=new O(1,0,0),Sd=new O(0,1,0),Md=new O(0,0,1),wd={type:"added"},Rp={type:"removed"},Fr={type:"childadded",child:null},Ro={type:"childremoved",child:null};class tn extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new O,t=new hi,n=new $s,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Gt},normalMatrix:{value:new gt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(bs,da,this.up):mi.lookAt(da,bs,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(mi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rp),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}tn.DEFAULT_UP=new O(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new O,gi=new O,Co=new O,xi=new O,Nr=new O,Br=new O,Ed=new O,Po=new O,Lo=new O,Do=new O,Io=new Ht,ko=new Ht,zo=new Ht;class Dn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$n.subVectors(r,t),gi.subVectors(n,t),Co.subVectors(e,t);const a=$n.dot($n),l=$n.dot(gi),c=$n.dot(Co),d=gi.dot(gi),u=gi.dot(Co),h=a*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,g=(d*c-l*u)*f,x=(a*u-l*c)*f;return s.set(1-g-x,x,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,s,a,l,c){return this.getBarycoord(e,t,n,r,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(l,xi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Io.setScalar(0),ko.setScalar(0),zo.setScalar(0),Io.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Io,s.x),a.addScaledVector(ko,s.y),a.addScaledVector(zo,s.z),a}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),gi.subVectors(e,t),$n.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$n.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,l;Nr.subVectors(r,n),Br.subVectors(s,n),Po.subVectors(e,n);const c=Nr.dot(Po),d=Br.dot(Po);if(c<=0&&d<=0)return t.copy(n);Lo.subVectors(e,r);const u=Nr.dot(Lo),h=Br.dot(Lo);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Nr,a);Do.subVectors(e,s);const g=Nr.dot(Do),x=Br.dot(Do);if(x>=0&&g<=x)return t.copy(s);const _=g*d-c*x;if(_<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(n).addScaledVector(Br,l);const m=u*x-g*h;if(m<=0&&h-u>=0&&g-x>=0)return Ed.subVectors(s,r),l=(h-u)/(h-u+(g-x)),t.copy(r).addScaledVector(Ed,l);const p=1/(m+_+f);return a=_*p,l=f*p,t.copy(n).addScaledVector(Nr,a).addScaledVector(Br,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Uo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=Lc(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Uo(a,s,e+1/3),this.g=Uo(a,s,e),this.b=Uo(a,s,e-1/3)}return zt.toWorkingColorSpace(this,r),this}setStyle(e,t=$t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return zt.fromWorkingColorSpace(pn.copy(this),e),Math.round(Rt(pn.r*255,0,255))*65536+Math.round(Rt(pn.g*255,0,255))*256+Math.round(Rt(pn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(pn.copy(this),t);const n=pn.r,r=pn.g,s=pn.b,a=Math.max(n,r,s),l=Math.min(n,r,s);let c,d;const u=(l+a)/2;if(l===a)c=0,d=0;else{const h=a-l;switch(d=u<=.5?h/(a+l):h/(2-a-l),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=$t){zt.fromWorkingColorSpace(pn.copy(this),e);const t=pn.r,n=pn.g,r=pn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ua);const n=Is(Ui.h,ua.h,t),r=Is(Ui.s,ua.s,t),s=Is(Ui.l,ua.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new $e;$e.NAMES=ch;let Cp=0;class Ji extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=es,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==El&&(n.blendSrc=this.blendSrc),this.blendDst!==Tl&&(n.blendDst=this.blendDst),this.blendEquation!==dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zt extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new O,ha=new pt;let Pp=0;class Vn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}}class dh extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uh extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xt extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Lp=0;const Nn=new Gt,Fo=new tn,Or=new O,Rn=new fs,ys=new fs,on=new O;class dn extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?uh:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];ys.setFromBufferAttribute(l),this.morphTargetsRelative?(on.addVectors(Rn.min,ys.min),Rn.expandByPoint(on),on.addVectors(Rn.max,ys.max),Rn.expandByPoint(on)):(Rn.expandByPoint(ys.min),Rn.expandByPoint(ys.max))}Rn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)on.fromBufferAttribute(l,d),c&&(Or.fromBufferAttribute(e,d),on.add(Or)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let L=0;L<n.count;L++)l[L]=new O,c[L]=new O;const d=new O,u=new O,h=new O,f=new pt,g=new pt,x=new pt,_=new O,m=new O;function p(L,S,b){d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(s,L),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,b),u.sub(d),h.sub(d),g.sub(f),x.sub(f);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(U),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(U),l[L].add(_),l[S].add(_),l[b].add(_),c[L].add(m),c[S].add(m),c[b].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let L=0,S=R.length;L<S;++L){const b=R[L],U=b.start,Z=b.count;for(let G=U,j=U+Z;G<j;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const P=new O,w=new O,B=new O,z=new O;function A(L){B.fromBufferAttribute(r,L),z.copy(B);const S=l[L];P.copy(S),P.sub(B.multiplyScalar(B.dot(S))).normalize(),w.crossVectors(z,S);const U=w.dot(c[L])<0?-1:1;a.setXYZW(L,P.x,P.y,P.z,U)}for(let L=0,S=R.length;L<S;++L){const b=R[L],U=b.start,Z=b.count;for(let G=U,j=U+Z;G<j;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const r=new O,s=new O,a=new O,l=new O,c=new O,d=new O,u=new O,h=new O;if(e)for(let f=0,g=e.count;f<g;f+=3){const x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,m),l.add(u),c.add(u),d.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let g=0,x=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?g=c[_]*l.data.stride+l.offset:g=c[_]*u;for(let p=0;p<u;p++)f[x++]=d[g++]}return new Vn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,n=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,n);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],g=e(f,n);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const d=n[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const g=d[h];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Td=new Gt,ir=new ao,fa=new Ks,Ad=new O,pa=new O,ma=new O,ga=new O,No=new O,xa=new O,Rd=new O,_a=new O;class mt extends tn{constructor(e=new dn,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){xa.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(No.fromBufferAttribute(h,e),a?xa.addScaledVector(No,u):xa.addScaledVector(No.sub(t),u))}t.add(xa)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),ir.copy(e.ray).recast(e.near),!(fa.containsPoint(ir.origin)===!1&&(ir.intersectSphere(fa,Ad)===null||ir.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(s).invert(),ir.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){const m=f[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),P=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,B=P;w<B;w+=3){const z=l.getX(w),A=l.getX(w+1),L=l.getX(w+2);r=va(this,p,e,n,d,u,h,z,A,L),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=l.getX(m),P=l.getX(m+1),w=l.getX(m+2);r=va(this,a,e,n,d,u,h,R,P,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){const m=f[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),P=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,B=P;w<B;w+=3){const z=w,A=w+1,L=w+2;r=va(this,p,e,n,d,u,h,z,A,L),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=m,P=m+1,w=m+2;r=va(this,a,e,n,d,u,h,R,P,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Dp(i,e,t,n,r,s,a,l){let c;if(e.side===Sn?c=n.intersectTriangle(a,s,r,!0,l):c=n.intersectTriangle(r,s,a,e.side===$i,l),c===null)return null;_a.copy(l),_a.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(_a);return d<t.near||d>t.far?null:{distance:d,point:_a.clone(),object:i}}function va(i,e,t,n,r,s,a,l,c,d){i.getVertexPosition(l,pa),i.getVertexPosition(c,ma),i.getVertexPosition(d,ga);const u=Dp(i,e,t,n,pa,ma,ga,Rd);if(u){const h=new O;Dn.getBarycoord(Rd,pa,ma,ga,h),r&&(u.uv=Dn.getInterpolatedAttribute(r,l,c,d,h,new pt)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,l,c,d,h,new pt)),a&&(u.normal=Dn.getInterpolatedAttribute(a,l,c,d,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new O,materialIndex:0};Dn.getNormal(pa,ma,ga,f.normal),u.face=f,u.barycoord=h}return u}class Pi extends dn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],d=[],u=[],h=[];let f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function x(_,m,p,R,P,w,B,z,A,L,S){const b=w/A,U=B/L,Z=w/2,G=B/2,j=z/2,te=A+1,ne=L+1;let ce=0,oe=0;const Se=new O;for(let Ue=0;Ue<ne;Ue++){const be=Ue*U-G;for(let De=0;De<te;De++){const ot=De*b-Z;Se[_]=ot*R,Se[m]=be*P,Se[p]=j,d.push(Se.x,Se.y,Se.z),Se[_]=0,Se[m]=0,Se[p]=z>0?1:-1,u.push(Se.x,Se.y,Se.z),h.push(De/A),h.push(1-Ue/L),ce+=1}}for(let Ue=0;Ue<L;Ue++)for(let be=0;be<A;be++){const De=f+be+te*Ue,ot=f+be+te*(Ue+1),de=f+(be+1)+te*(Ue+1),Me=f+(be+1)+te*Ue;c.push(De,ot,Me),c.push(ot,de,Me),oe+=6}l.addGroup(g,oe,S),g+=oe,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){const e={};for(let t=0;t<i.length;t++){const n=ds(i[t]);for(const r in n)e[r]=n[r]}return e}function Ip(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const kp={clone:ds,merge:yn};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new O,Cd=new pt,Pd=new pt;class Ln extends fh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ts*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/d,r*=a.width/c,n*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hr=-90,Xr=1;class Fp extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(Hr,Xr,e,t);r.layers=this.layers,this.add(r);const s=new Ln(Hr,Xr,e,t);s.layers=this.layers,this.add(s);const a=new Ln(Hr,Xr,e,t);a.layers=this.layers,this.add(a);const l=new Ln(Hr,Xr,e,t);l.layers=this.layers,this.add(l);const c=new Ln(Hr,Xr,e,t);c.layers=this.layers,this.add(c);const d=new Ln(Hr,Xr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,c]=t;for(const d of t)this.remove(d);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class ph extends _n{constructor(e=[],t=os,n,r,s,a,l,c,d,u){super(e,t,n,r,s,a,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Np extends Tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ph(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pi(5,5,5),s=new Ki({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Zi});s.uniforms.tEquirect.value=t;const a=new mt(r,s),l=t.minFilter;return t.minFilter===mr&&(t.minFilter=xn),new Fp(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class Mt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bp={type:"move"};class Bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(d,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,x=.005;d.inputState.pinching&&f>g+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=g-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class kc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Op extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bn=new O;class Qa{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eo extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gr;const Ss=new O,Vr=new O,Wr=new O,Zr=new pt,Ms=new pt,mh=new Gt,ba=new O,ws=new O,ya=new O,Ld=new pt,Oo=new pt,Dd=new pt;class Xs extends tn{constructor(e=new eo){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new dn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hp(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new Qa(n,3,0,!1)),Gr.setAttribute("uv",new Qa(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new pt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),mh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Wr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Sa(ba.set(-.5,-.5,0),Wr,a,Vr,r,s),Sa(ws.set(.5,-.5,0),Wr,a,Vr,r,s),Sa(ya.set(.5,.5,0),Wr,a,Vr,r,s),Ld.set(0,0),Oo.set(1,0),Dd.set(1,1);let l=e.ray.intersectTriangle(ba,ws,ya,!1,Ss);if(l===null&&(Sa(ws.set(-.5,.5,0),Wr,a,Vr,r,s),Oo.set(0,1),l=e.ray.intersectTriangle(ba,ya,ws,!1,Ss),l===null))return;const c=e.ray.origin.distanceTo(Ss);c<e.near||c>e.far||t.push({distance:c,point:Ss.clone(),uv:Dn.getInterpolation(Ss,ba,ws,ya,Ld,Oo,Dd,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Sa(i,e,t,n,r,s){Zr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ms.x=s*Zr.x-r*Zr.y,Ms.y=r*Zr.x+s*Zr.y):Ms.copy(Zr),i.copy(e),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(mh)}const Ho=new O,Xp=new O,Gp=new gt;class lr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ho.subVectors(n,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ho),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Gp.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rr=new Ks,Ma=new O;class zc{constructor(e=new lr,t=new lr,n=new lr,r=new lr,s=new lr,a=new lr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){const n=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],g=r[8],x=r[9],_=r[10],m=r[11],p=r[12],R=r[13],P=r[14],w=r[15];if(n[0].setComponents(c-s,f-d,m-g,w-p).normalize(),n[1].setComponents(c+s,f+d,m+g,w+p).normalize(),n[2].setComponents(c+a,f+u,m+x,w+R).normalize(),n[3].setComponents(c-a,f-u,m-x,w-R).normalize(),n[4].setComponents(c-l,f-h,m-_,w-P).normalize(),t===Si)n[5].setComponents(c+l,f+h,m+_,w+P).normalize();else if(t===Ja)n[5].setComponents(l,h,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ma.x=r.normal.x>0?e.max.x:e.min.x,Ma.y=r.normal.y>0?e.max.y:e.min.y,Ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uc extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const to=new O,no=new O,Id=new Gt,Es=new ao,wa=new Ks,Xo=new O,kd=new O;class Vp extends tn{constructor(e=new dn,t=new Uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)to.fromBufferAttribute(t,r-1),no.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=to.distanceTo(no);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),wa.radius+=s,e.ray.intersectsSphere(wa)===!1)return;Id.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Id);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const g=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=u.getX(_),R=u.getX(_+1),P=Ea(this,e,Es,c,p,R,_);P&&t.push(P)}if(this.isLineLoop){const _=u.getX(x-1),m=u.getX(g),p=Ea(this,e,Es,c,_,m,x-1);p&&t.push(p)}}else{const g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=Ea(this,e,Es,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Ea(this,e,Es,c,x-1,g,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Ea(i,e,t,n,r,s,a){const l=i.geometry.attributes.position;if(to.fromBufferAttribute(l,r),no.fromBufferAttribute(l,s),t.distanceSqToSegment(to,no,Xo,kd)>n)return;Xo.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Xo);if(!(d<e.near||d>e.far))return{distance:d,point:kd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zd=new O,Ud=new O;class gh extends Vp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)zd.fromBufferAttribute(t,r),Ud.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zd.distanceTo(Ud);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xh extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fd=new Gt,dc=new ao,Ta=new Ks,Aa=new O;class Wp extends tn{constructor(e=new dn,t=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Ta.radius+=s,e.ray.intersectsSphere(Ta)===!1)return;Fd.copy(r).invert(),dc.copy(e.ray).applyMatrix4(Fd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,_=g;x<_;x++){const m=d.getX(x);Aa.fromBufferAttribute(h,m),Nd(Aa,m,c,r,e,t,this)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,_=g;x<_;x++)Aa.fromBufferAttribute(h,x),Nd(Aa,x,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Nd(i,e,t,n,r,s,a){const l=dc.distanceSqToPoint(i);if(l<t){const c=new O;dc.closestPointToPoint(i,c),c.applyMatrix4(n);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Sr extends _n{constructor(e,t,n,r,s,a,l,c,d){super(e,t,n,r,s,a,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _h extends _n{constructor(e,t,n=Er,r,s,a,l=si,c=si,d,u=Ns){if(u!==Ns&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,l,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Fc extends dn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],l=[],c=[],d=new O,u=new pt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=n+h/t*r;d.x=e*Math.cos(g),d.y=e*Math.sin(g),a.push(d.x,d.y,d.z),l.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class js extends dn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],g=[];let x=0;const _=[],m=n/2;let p=0;R(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(g,2));function R(){const w=new O,B=new O;let z=0;const A=(t-e)/n;for(let L=0;L<=s;L++){const S=[],b=L/s,U=b*(t-e)+e;for(let Z=0;Z<=r;Z++){const G=Z/r,j=G*c+l,te=Math.sin(j),ne=Math.cos(j);B.x=U*te,B.y=-b*n+m,B.z=U*ne,h.push(B.x,B.y,B.z),w.set(te,A,ne).normalize(),f.push(w.x,w.y,w.z),g.push(G,1-b),S.push(x++)}_.push(S)}for(let L=0;L<r;L++)for(let S=0;S<s;S++){const b=_[S][L],U=_[S+1][L],Z=_[S+1][L+1],G=_[S][L+1];(e>0||S!==0)&&(u.push(b,U,G),z+=3),(t>0||S!==s-1)&&(u.push(U,Z,G),z+=3)}d.addGroup(p,z,0),p+=z}function P(w){const B=x,z=new pt,A=new O;let L=0;const S=w===!0?e:t,b=w===!0?1:-1;for(let Z=1;Z<=r;Z++)h.push(0,m*b,0),f.push(0,b,0),g.push(.5,.5),x++;const U=x;for(let Z=0;Z<=r;Z++){const j=Z/r*c+l,te=Math.cos(j),ne=Math.sin(j);A.x=S*ne,A.y=m*b,A.z=S*te,h.push(A.x,A.y,A.z),f.push(0,b,0),z.x=te*.5+.5,z.y=ne*.5*b+.5,g.push(z.x,z.y),x++}for(let Z=0;Z<r;Z++){const G=B+Z,j=U+Z;w===!0?u.push(j,j+1,G):u.push(j+1,j,G),L+=3}d.addGroup(p,L,w===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends js{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,n,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new Js(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nc extends dn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];l(r),d(n),u(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(R){const P=new O,w=new O,B=new O;for(let z=0;z<t.length;z+=3)g(t[z+0],P),g(t[z+1],w),g(t[z+2],B),c(P,w,B,R)}function c(R,P,w,B){const z=B+1,A=[];for(let L=0;L<=z;L++){A[L]=[];const S=R.clone().lerp(w,L/z),b=P.clone().lerp(w,L/z),U=z-L;for(let Z=0;Z<=U;Z++)Z===0&&L===z?A[L][Z]=S:A[L][Z]=S.clone().lerp(b,Z/U)}for(let L=0;L<z;L++)for(let S=0;S<2*(z-L)-1;S++){const b=Math.floor(S/2);S%2===0?(f(A[L][b+1]),f(A[L+1][b]),f(A[L][b])):(f(A[L][b+1]),f(A[L+1][b+1]),f(A[L+1][b]))}}function d(R){const P=new O;for(let w=0;w<s.length;w+=3)P.x=s[w+0],P.y=s[w+1],P.z=s[w+2],P.normalize().multiplyScalar(R),s[w+0]=P.x,s[w+1]=P.y,s[w+2]=P.z}function u(){const R=new O;for(let P=0;P<s.length;P+=3){R.x=s[P+0],R.y=s[P+1],R.z=s[P+2];const w=m(R)/2/Math.PI+.5,B=p(R)/Math.PI+.5;a.push(w,1-B)}x(),h()}function h(){for(let R=0;R<a.length;R+=6){const P=a[R+0],w=a[R+2],B=a[R+4],z=Math.max(P,w,B),A=Math.min(P,w,B);z>.9&&A<.1&&(P<.2&&(a[R+0]+=1),w<.2&&(a[R+2]+=1),B<.2&&(a[R+4]+=1))}}function f(R){s.push(R.x,R.y,R.z)}function g(R,P){const w=R*3;P.x=e[w+0],P.y=e[w+1],P.z=e[w+2]}function x(){const R=new O,P=new O,w=new O,B=new O,z=new pt,A=new pt,L=new pt;for(let S=0,b=0;S<s.length;S+=9,b+=6){R.set(s[S+0],s[S+1],s[S+2]),P.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),z.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),B.copy(R).add(P).add(w).divideScalar(3);const U=m(B);_(z,b+0,R,U),_(A,b+2,P,U),_(L,b+4,w,U)}}function _(R,P,w,B){B<0&&R.x===1&&(a[P]=R.x-1),w.x===0&&w.z===0&&(a[P]=B/2/Math.PI+.5)}function m(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.vertices,e.indices,e.radius,e.details)}}class Qs extends Nc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qs(e.radius,e.detail)}}const Ra=new O,Ca=new O,Go=new O,Pa=new Dn;class Zp extends dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(ts*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},g=[];for(let x=0;x<c;x+=3){a?(d[0]=a.getX(x),d[1]=a.getX(x+1),d[2]=a.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:_,b:m,c:p}=Pa;if(_.fromBufferAttribute(l,d[0]),m.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),Pa.getNormal(Go),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let R=0;R<3;R++){const P=(R+1)%3,w=h[R],B=h[P],z=Pa[u[R]],A=Pa[u[P]],L=`${w}_${B}`,S=`${B}_${w}`;S in f&&f[S]?(Go.dot(f[S].normal)<=s&&(g.push(z.x,z.y,z.z),g.push(A.x,A.y,A.z)),f[S]=null):L in f||(f[L]={index0:d[R],index1:d[P],normal:Go.clone()})}}for(const x in f)if(f[x]){const{index0:_,index1:m}=f[x];Ra.fromBufferAttribute(l,_),Ca.fromBufferAttribute(l,m),g.push(Ra.x,Ra.y,Ra.z),g.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new Xt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Wn extends dn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,g=[],x=[],_=[],m=[];for(let p=0;p<u;p++){const R=p*f-a;for(let P=0;P<d;P++){const w=P*h-s;x.push(w,-R,0),_.push(0,0,1),m.push(P/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<l;R++){const P=R+d*p,w=R+d*(p+1),B=R+1+d*(p+1),z=R+1+d*p;g.push(P,w,z),g.push(w,B,z)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ea extends dn{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let h=e;const f=(t-e)/r,g=new O,x=new pt;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*a;g.x=h*Math.cos(p),g.y=h*Math.sin(p),c.push(g.x,g.y,g.z),d.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const R=p+m,P=R,w=R+n+1,B=R+n+2,z=R+1;l.push(P,w,z),l.push(w,B,z)}}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ta extends dn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+l,Math.PI);let d=0;const u=[],h=new O,f=new O,g=[],x=[],_=[],m=[];for(let p=0;p<=n;p++){const R=[],P=p/n;let w=0;p===0&&a===0?w=.5/t:p===n&&c===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){const z=B/t;h.x=-e*Math.cos(r+z*s)*Math.sin(a+P*l),h.y=e*Math.cos(a+P*l),h.z=e*Math.sin(r+z*s)*Math.sin(a+P*l),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(z+w,1-P),R.push(d++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<t;R++){const P=u[p][R+1],w=u[p][R],B=u[p+1][R],z=u[p+1][R+1];(p!==0||a>0)&&g.push(P,w,z),(p!==n-1||c<Math.PI)&&g.push(w,B,z)}this.setIndex(g),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kr extends dn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],l=[],c=[],d=[],u=new O,h=new O,f=new O;for(let g=0;g<=n;g++)for(let x=0;x<=r;x++){const _=x/r*s,m=g/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),d.push(x/r),d.push(g/n)}for(let g=1;g<=n;g++)for(let x=1;x<=r;x++){const _=(r+1)*g+x-1,m=(r+1)*(g-1)+x-1,p=(r+1)*(g-1)+x,R=(r+1)*g+x;a.push(_,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class di extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yp extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qp extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bd={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class $p{constructor(e,t,n){const r=this;let s=!1,a=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,l),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const g=d[h],x=d[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}}const Kp=new $p;class Bc{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";class jp extends Bc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Bd.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const l=Hs("img");function c(){u(),Bd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class vh extends Bc{constructor(e){super(e)}load(e,t,n,r){const s=new _n,a=new jp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Oc extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Jp extends Oc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vo=new Gt,Od=new O,Hd=new O;class bh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xd=new Gt,Ts=new O,Wo=new O;class Qp extends bh{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ts),Wo.copy(n.position),Wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wo),n.updateMatrixWorld(),r.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}}class La extends Oc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yh extends fh{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class e0 extends bh{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class t0 extends Oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new e0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class n0 extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Gd=new Gt;class i0{constructor(e,t,n=0,r=1/0){this.ray=new ao(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,n=[]){return uc(e,this,n,t),n.sort(Vd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)uc(e[r],this,n,t);return n.sort(Vd),n}}function Vd(i,e){return i.distance-e.distance}function uc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,l=s.length;a<l;a++)uc(s[a],e,t,!0)}}function Wd(i,e,t,n){const r=r0(n);switch(t){case Ju:return i*e;case eh:return i*e;case th:return i*e*2;case nh:return i*e/r.components*r.byteLength;case Rc:return i*e/r.components*r.byteLength;case ih:return i*e*2/r.components*r.byteLength;case Cc:return i*e*2/r.components*r.byteLength;case Qu:return i*e*3/r.components*r.byteLength;case ni:return i*e*4/r.components*r.byteLength;case Pc:return i*e*4/r.components*r.byteLength;case Oa:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Ol:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Va:case rc:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rh:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r0(i){switch(i){case Ri:case $u:return{byteLength:1,components:1};case Us:case Ku:case qs:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Er:case Ec:case yi:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function s0(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort((g,x)=>g.start-x.start);let f=0;for(let g=1;g<h.length;g++){const x=h[f],_=h[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){const _=h[g];i.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:a}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:d0,alphatest_pars_fragment:u0,aomap_fragment:h0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:b0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:w0,color_fragment:E0,color_pars_fragment:T0,color_pars_vertex:A0,color_vertex:R0,common:C0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:I0,emissivemap_fragment:k0,emissivemap_pars_fragment:z0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:N0,envmap_common_pars_fragment:B0,envmap_pars_fragment:O0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:J0,envmap_vertex:X0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:Z0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:q0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:Q0,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:rm,lights_fragment_begin:sm,lights_fragment_maps:am,lights_fragment_end:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:um,map_fragment:hm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphinstance_vertex:_m,morphcolor_vertex:vm,morphnormal_vertex:bm,morphtarget_pars_vertex:ym,morphtarget_vertex:Sm,normal_fragment_begin:Mm,normal_fragment_maps:wm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Im,packing:km,premultiplied_alpha_fragment:zm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Nm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Zm,skinning_vertex:Ym,skinnormal_vertex:qm,specularmap_fragment:$m,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Jm,transmission_fragment:Qm,transmission_pars_fragment:eg,uv_pars_fragment:tg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:rg,background_vert:sg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:lg,cube_vert:cg,cube_frag:dg,depth_vert:ug,depth_frag:hg,distanceRGBA_vert:fg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:xg,linedashed_frag:_g,meshbasic_vert:vg,meshbasic_frag:bg,meshlambert_vert:yg,meshlambert_frag:Sg,meshmatcap_vert:Mg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ig,points_frag:kg,shadow_vert:zg,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Ng},ze={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ci={basic:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new $e(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:yn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:yn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:yn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new $e(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:yn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:yn([ze.points,ze.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:yn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:yn([ze.common,ze.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:yn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:yn([ze.sprite,ze.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:yn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:yn([ze.lights,ze.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};ci.physical={uniforms:yn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Da={r:0,b:0,g:0},sr=new hi,Bg=new Gt;function Og(i,e,t,n,r,s,a){const l=new $e(0);let c=s===!0?0:1,d,u,h=null,f=0,g=null;function x(P){let w=P.isScene===!0?P.background:null;return w&&w.isTexture&&(w=(P.backgroundBlurriness>0?t:e).get(w)),w}function _(P){let w=!1;const B=x(P);B===null?p(l,c):B&&B.isColor&&(p(B,1),w=!0);const z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(P,w){const B=x(w);B&&(B.isCubeTexture||B.mapping===so)?(u===void 0&&(u=new mt(new Pi(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:ds(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),sr.copy(w.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(sr)),u.material.toneMapped=zt.getTransfer(B.colorSpace)!==Ot,(h!==B||f!==B.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=B,f=B.version,g=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(d===void 0&&(d=new mt(new Wn(2,2),new Ki({name:"BackgroundMaterial",uniforms:ds(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=B,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=zt.getTransfer(B.colorSpace)!==Ot,B.matrixAutoUpdate===!0&&B.updateMatrix(),d.material.uniforms.uvTransform.value.copy(B.matrix),(h!==B||f!==B.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,h=B,f=B.version,g=i.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null))}function p(P,w){P.getRGB(Da,hh(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,w,a)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(P,w=1){l.set(P),c=w,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,p(l,c)},render:_,addToRenderList:m,dispose:R}}function Hg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function l(b,U,Z,G,j){let te=!1;const ne=h(G,Z,U);s!==ne&&(s=ne,d(s.object)),te=g(b,G,Z,j),te&&x(b,G,Z,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,w(b,U,Z,G),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function d(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,U,Z){const G=Z.wireframe===!0;let j=n[b.id];j===void 0&&(j={},n[b.id]=j);let te=j[U.id];te===void 0&&(te={},j[U.id]=te);let ne=te[G];return ne===void 0&&(ne=f(c()),te[G]=ne),ne}function f(b){const U=[],Z=[],G=[];for(let j=0;j<t;j++)U[j]=0,Z[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Z,attributeDivisors:G,object:b,attributes:{},index:null}}function g(b,U,Z,G){const j=s.attributes,te=U.attributes;let ne=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){const Ue=j[oe];let be=te[oe];if(be===void 0&&(oe==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),oe==="instanceColor"&&b.instanceColor&&(be=b.instanceColor)),Ue===void 0||Ue.attribute!==be||be&&Ue.data!==be.data)return!0;ne++}return s.attributesNum!==ne||s.index!==G}function x(b,U,Z,G){const j={},te=U.attributes;let ne=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){let Ue=te[oe];Ue===void 0&&(oe==="instanceMatrix"&&b.instanceMatrix&&(Ue=b.instanceMatrix),oe==="instanceColor"&&b.instanceColor&&(Ue=b.instanceColor));const be={};be.attribute=Ue,Ue&&Ue.data&&(be.data=Ue.data),j[oe]=be,ne++}s.attributes=j,s.attributesNum=ne,s.index=G}function _(){const b=s.newAttributes;for(let U=0,Z=b.length;U<Z;U++)b[U]=0}function m(b){p(b,0)}function p(b,U){const Z=s.newAttributes,G=s.enabledAttributes,j=s.attributeDivisors;Z[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),j[b]!==U&&(i.vertexAttribDivisor(b,U),j[b]=U)}function R(){const b=s.newAttributes,U=s.enabledAttributes;for(let Z=0,G=U.length;Z<G;Z++)U[Z]!==b[Z]&&(i.disableVertexAttribArray(Z),U[Z]=0)}function P(b,U,Z,G,j,te,ne){ne===!0?i.vertexAttribIPointer(b,U,Z,j,te):i.vertexAttribPointer(b,U,Z,G,j,te)}function w(b,U,Z,G){_();const j=G.attributes,te=Z.getAttributes(),ne=U.defaultAttributeValues;for(const ce in te){const oe=te[ce];if(oe.location>=0){let Se=j[ce];if(Se===void 0&&(ce==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),ce==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),Se!==void 0){const Ue=Se.normalized,be=Se.itemSize,De=e.get(Se);if(De===void 0)continue;const ot=De.buffer,de=De.type,Me=De.bytesPerElement,ke=de===i.INT||de===i.UNSIGNED_INT||Se.gpuType===Ec;if(Se.isInterleavedBufferAttribute){const Ce=Se.data,Re=Ce.stride,Fe=Se.offset;if(Ce.isInstancedInterleavedBuffer){for(let q=0;q<oe.locationSize;q++)p(oe.location+q,Ce.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let q=0;q<oe.locationSize;q++)m(oe.location+q);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let q=0;q<oe.locationSize;q++)P(oe.location+q,be/oe.locationSize,de,Ue,Re*Me,(Fe+be/oe.locationSize*q)*Me,ke)}else{if(Se.isInstancedBufferAttribute){for(let Ce=0;Ce<oe.locationSize;Ce++)p(oe.location+Ce,Se.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ce=0;Ce<oe.locationSize;Ce++)m(oe.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ce=0;Ce<oe.locationSize;Ce++)P(oe.location+Ce,be/oe.locationSize,de,Ue,be*Me,be/oe.locationSize*Ce*Me,ke)}}else if(ne!==void 0){const Ue=ne[ce];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(oe.location,Ue);break;case 3:i.vertexAttrib3fv(oe.location,Ue);break;case 4:i.vertexAttrib4fv(oe.location,Ue);break;default:i.vertexAttrib1fv(oe.location,Ue)}}}}R()}function B(){L();for(const b in n){const U=n[b];for(const Z in U){const G=U[Z];for(const j in G)u(G[j].object),delete G[j];delete U[Z]}delete n[b]}}function z(b){if(n[b.id]===void 0)return;const U=n[b.id];for(const Z in U){const G=U[Z];for(const j in G)u(G[j].object),delete G[j];delete U[Z]}delete n[b.id]}function A(b){for(const U in n){const Z=n[U];if(Z[b.id]===void 0)continue;const G=Z[b.id];for(const j in G)u(G[j].object),delete G[j];delete Z[b.id]}}function L(){S(),a=!0,s!==r&&(s=r,d(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:L,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:z,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:R}}function Xg(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function a(d,u,h){h!==0&&(i.drawArraysInstanced(n,d,u,h),t.update(u,n,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];t.update(g,n,1)}function c(d,u,h,f){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d.length;x++)a(d[x],u[x],f[x]);else{g.multiDrawArraysInstancedWEBGL(n,d,0,u,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=u[_]*f[_];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Gg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==ni&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const L=A===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,z=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:B,maxSamples:z}}function Vg(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new lr,l=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||n!==0||r;return r=f,n=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){const x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):d();else{const R=s?0:n,P=R*4;let w=p.clippingState||null;c.value=w,w=u(x,f,P,g);for(let B=0;B!==P;++B)w[B]=t[B];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,g,x){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,x!==!0||m===null){const p=g+_*4,R=f.matrixWorldInverse;l.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let P=0,w=g;P!==_;++P,w+=4)a.copy(h[P]).applyMatrix4(R,l),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Wg(i){let e=new WeakMap;function t(a,l){return l===kl?a.mapping=os:l===zl&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture){const l=a.mapping;if(l===kl||l===zl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const d=new Np(c.height);return d.fromEquirectangularTexture(i,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const jr=4,Zd=[.125,.215,.35,.446,.526,.582],ur=20,Zo=new yh,Yd=new $e;let Yo=null,qo=0,$o=0,Ko=!1;const cr=(1+Math.sqrt(5))/2,Yr=1/cr,qd=[new O(-cr,Yr,0),new O(cr,Yr,0),new O(-Yr,0,cr),new O(Yr,0,cr),new O(0,cr,-Yr),new O(0,cr,Yr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Zg=new O;class $d{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:l=Zg}=s;Yo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yo,qo,$o),this._renderer.xr.enabled=Ko,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:qs,format:ni,colorSpace:cs,depthBuffer:!1},r=Kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kd(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(s)),this._blurMaterial=qg(s,e,t)}return r}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,n,r,s){const c=new Ln(90,1,t,n),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,g=h.toneMapping;h.getClearColor(Yd),h.toneMapping=Yi,h.autoClear=!1;const x=new Zt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),_=new mt(new Pi,x);let m=!1;const p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,m=!0):(x.color.copy(Yd),m=!0);for(let R=0;R<6;R++){const P=R%3;P===0?(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[R],s.y,s.z)):P===1?(c.up.set(0,0,d[R]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[R],s.z)):(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[R]));const w=this._cubeSize;Ia(r,P*w,R>2?w:0,w,w),h.setRenderTarget(r),m&&h.render(_,c),h.render(e,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=g,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===os||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Ia(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Zo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=qd[(r-s-1)%qd.length];this._blur(e,s-1,s,a,l)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,l){const c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new mt(this._lodPlanes[r],d),f=d.uniforms,g=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*ur-1),_=s/x,m=isFinite(s)?1+Math.floor(u*_):ur;m>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ur}`);const p=[];let R=0;for(let A=0;A<ur;++A){const L=A/_,S=Math.exp(-L*L/2);p.push(S),A===0?R+=S:A<m&&(R+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/R;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:P}=this;f.dTheta.value=x,f.mipInt.value=P-n;const w=this._sizeLods[r],B=3*w*(r>P-jr?r-P+jr:0),z=4*(this._cubeSize-w);Ia(t,B,z,3*w,2*w),c.setRenderTarget(t),c.render(h,Zo)}}function Yg(i){const e=[],t=[],n=[];let r=i;const s=i-jr+1+Zd.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);t.push(l);let c=1/l;a>i-jr?c=Zd[a-i+jr-1]:a===0&&(c=0),n.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,x=6,_=3,m=2,p=1,R=new Float32Array(_*x*g),P=new Float32Array(m*x*g),w=new Float32Array(p*x*g);for(let z=0;z<g;z++){const A=z%3*2/3-1,L=z>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];R.set(S,_*x*z),P.set(f,m*x*z);const b=[z,z,z,z,z,z];w.set(b,p*x*z)}const B=new dn;B.setAttribute("position",new Vn(R,_)),B.setAttribute("uv",new Vn(P,m)),B.setAttribute("faceIndex",new Vn(w,p)),e.push(B),r>jr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kd(i,e,t){const n=new Tr(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qg(i,e,t){const n=new Float32Array(ur),r=new O(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function jd(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Jd(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function $g(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const c=l.mapping,d=c===kl||c===zl,u=c===os||c===ls;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new $d(i)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const g=l.image;return d&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new $d(i)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Kg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function jg(i,e,t,n){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete r[f.id];const g=s.get(f);g&&(e.remove(g),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER)}function d(h){const f=[],g=h.index,x=h.attributes.position;let _=0;if(g!==null){const R=g.array;_=g.version;for(let P=0,w=R.length;P<w;P+=3){const B=R[P+0],z=R[P+1],A=R[P+2];f.push(B,z,z,A,A,B)}}else if(x!==void 0){const R=x.array;_=x.version;for(let P=0,w=R.length/3-1;P<w;P+=3){const B=P+0,z=P+1,A=P+2;f.push(B,z,z,A,A,B)}}else return;const m=new(oh(f)?uh:dh)(f,1);m.version=_;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const g=h.index;g!==null&&f.version<g.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Jg(i,e,t){let n;function r(f){n=f}let s,a;function l(f){s=f.type,a=f.bytesPerElement}function c(f,g){i.drawElements(n,g,s,f*a),t.update(g,n,1)}function d(f,g,x){x!==0&&(i.drawElementsInstanced(n,g,s,f*a,x),t.update(g,n,x))}function u(f,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,f,0,x);let m=0;for(let p=0;p<x;p++)m+=g[p];t.update(m,n,1)}function h(f,g,x,_){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)d(f[p]/a,g[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,g,0,s,f,0,_,0,x);let p=0;for(let R=0;R<x;R++)p+=g[R]*_[R];t.update(p,n,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function e1(i,e,t){const n=new WeakMap,r=new Ht;function s(a,l,c){const d=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==h){let b=function(){L.dispose(),n.delete(l),l.removeEventListener("dispose",b)};var g=b;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],P=l.morphAttributes.color||[];let w=0;x===!0&&(w=1),_===!0&&(w=2),m===!0&&(w=3);let B=l.attributes.position.count*w,z=1;B>e.maxTextureSize&&(z=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const A=new Float32Array(B*z*4*h),L=new lh(A,B,z,h);L.type=yi,L.needsUpdate=!0;const S=w*4;for(let U=0;U<h;U++){const Z=p[U],G=R[U],j=P[U],te=B*z*4*U;for(let ne=0;ne<Z.count;ne++){const ce=ne*S;x===!0&&(r.fromBufferAttribute(Z,ne),A[te+ce+0]=r.x,A[te+ce+1]=r.y,A[te+ce+2]=r.z,A[te+ce+3]=0),_===!0&&(r.fromBufferAttribute(G,ne),A[te+ce+4]=r.x,A[te+ce+5]=r.y,A[te+ce+6]=r.z,A[te+ce+7]=0),m===!0&&(r.fromBufferAttribute(j,ne),A[te+ce+8]=r.x,A[te+ce+9]=r.y,A[te+ce+10]=r.z,A[te+ce+11]=j.itemSize===4?r.w:1)}}f={count:h,texture:L,size:new pt(B,z)},n.set(l,f),l.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<d.length;m++)x+=d[m];const _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function t1(i,e,t,n){let r=new WeakMap;function s(c){const d=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}const Mh=new _n,Qd=new _h(1,1),wh=new lh,Eh=new yp,Th=new ph,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),ru=new Float32Array(4);function ps(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=eu[r];if(s===void 0&&(s=new Float32Array(r),eu[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oo(i,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function r1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function s1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function a1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),an(t,n)}}function o1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),an(t,n)}}function l1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),an(t,n)}}function c1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function u1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function h1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function f1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function m1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function g1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function x1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Qd.compareFunction=ah,s=Qd):s=Mh,t.setTexture2D(e||s,r)}function _1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Eh,r)}function v1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Th,r)}function b1(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wh,r)}function y1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return r1;case 35666:return s1;case 35674:return a1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return d1;case 35668:case 35672:return u1;case 35669:case 35673:return h1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return b1}}function S1(i,e){i.uniform1fv(this.addr,e)}function M1(i,e){const t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function w1(i,e){const t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function E1(i,e){const t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function T1(i,e){const t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A1(i,e){const t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R1(i,e){const t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C1(i,e){i.uniform1iv(this.addr,e)}function P1(i,e){i.uniform2iv(this.addr,e)}function L1(i,e){i.uniform3iv(this.addr,e)}function D1(i,e){i.uniform4iv(this.addr,e)}function I1(i,e){i.uniform1uiv(this.addr,e)}function k1(i,e){i.uniform2uiv(this.addr,e)}function z1(i,e){i.uniform3uiv(this.addr,e)}function U1(i,e){i.uniform4uiv(this.addr,e)}function F1(i,e,t){const n=this.cache,r=e.length,s=oo(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Mh,s[a])}function N1(i,e,t){const n=this.cache,r=e.length,s=oo(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Eh,s[a])}function B1(i,e,t){const n=this.cache,r=e.length,s=oo(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Th,s[a])}function O1(i,e,t){const n=this.cache,r=e.length,s=oo(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||wh,s[a])}function H1(i){switch(i){case 5126:return S1;case 35664:return M1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return I1;case 36294:return k1;case 36295:return z1;case 36296:return U1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return O1}}class X1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}}class G1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}}class V1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function su(i,e){i.seq.push(e),i.map[e.id]=e}function W1(i,e,t){const n=i.name,r=n.length;for(jo.lastIndex=0;;){const s=jo.exec(n),a=jo.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&a+2===r){su(t,d===void 0?new X1(l,i,e):new G1(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new V1(l),su(t,h)),t=h}}}class Za{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);W1(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function au(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Z1=37297;let Y1=0;function q1(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const ou=new gt;function $1(i){zt._getMatrix(ou,zt.workingColorSpace,i);const e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case ja:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(e),a)}else return r}function K1(i,e){const t=$1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j1(i,e){let t;switch(e){case If:t="Linear";break;case kf:t="Reinhard";break;case zf:t="Cineon";break;case Yu:t="ACESFilmic";break;case Ff:t="AgX";break;case Nf:t="Neutral";break;case Uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ka=new O;function J1(){zt.getLuminanceCoefficients(ka);const i=ka.x.toFixed(4),e=ka.y.toFixed(4),t=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function ex(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ps(i){return i!==""}function cu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function du(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(nx,rx)}const ix=new Map;function rx(i,e){let t=bt[e];if(t===void 0){const n=ix.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}const sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(sx,ax)}function ax(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ox(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case ls:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function dx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:e="ENVMAP_BLENDING_MULTIPLY";break;case Lf:e="ENVMAP_BLENDING_MIX";break;case Df:e="ENVMAP_BLENDING_ADD";break}return e}function ux(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hx(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=ox(t),d=lx(t),u=cx(t),h=dx(t),f=ux(t),g=Q1(t),x=ex(s),_=r.createProgram();let m,p,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),p.length>0&&(p+=`
`)):(m=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),p=[hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?j1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,K1("linearToOutputTexel",t.outputColorSpace),J1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=hc(a),a=cu(a,t),a=du(a,t),l=hc(l),l=cu(l,t),l=du(l,t),a=uu(a),l=uu(l),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const P=R+m+a,w=R+p+l,B=au(r,r.VERTEX_SHADER,P),z=au(r,r.FRAGMENT_SHADER,w);r.attachShader(_,B),r.attachShader(_,z),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(U){if(i.debug.checkShaderErrors){const Z=r.getProgramInfoLog(_).trim(),G=r.getShaderInfoLog(B).trim(),j=r.getShaderInfoLog(z).trim();let te=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,B,z);else{const ce=lu(r,B,"vertex"),oe=lu(r,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+ce+`
`+oe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(G===""||j==="")&&(ne=!1);ne&&(U.diagnostics={runnable:te,programLog:Z,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(B),r.deleteShader(z),L=new Za(r,_),S=tx(r,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,Z1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=z,this}let fx=0;class px{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new mx(e),t.set(e,n)),n}}class mx{constructor(e){this.id=fx++,this.code=e,this.usedTimes=0}}function gx(i,e,t,n,r,s,a){const l=new Ic,c=new px,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let g=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return d.add(S),S===0?"uv":`uv${S}`}function m(S,b,U,Z,G){const j=Z.fog,te=G.geometry,ne=S.isMeshStandardMaterial?Z.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||ne),oe=ce&&ce.mapping===so?ce.image.height:null,Se=x[S.type];S.precision!==null&&(g=r.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const Ue=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,be=Ue!==void 0?Ue.length:0;let De=0;te.morphAttributes.position!==void 0&&(De=1),te.morphAttributes.normal!==void 0&&(De=2),te.morphAttributes.color!==void 0&&(De=3);let ot,de,Me,ke;if(Se){const pe=ci[Se];ot=pe.vertexShader,de=pe.fragmentShader}else ot=S.vertexShader,de=S.fragmentShader,c.update(S),Me=c.getVertexShaderID(S),ke=c.getFragmentShaderID(S);const Ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Fe=G.isInstancedMesh===!0,q=G.isBatchedMesh===!0,st=!!S.map,wt=!!S.matcap,_t=!!ce,H=!!S.aoMap,nn=!!S.lightMap,vt=!!S.bumpMap,lt=!!S.normalMap,Be=!!S.displacementMap,Ct=!!S.emissiveMap,Ve=!!S.metalnessMap,D=!!S.roughnessMap,y=S.anisotropy>0,ee=S.clearcoat>0,fe=S.dispersion>0,me=S.iridescence>0,ue=S.sheen>0,Y=S.transmission>0,o=y&&!!S.anisotropyMap,M=ee&&!!S.clearcoatMap,E=ee&&!!S.clearcoatNormalMap,k=ee&&!!S.clearcoatRoughnessMap,F=me&&!!S.iridescenceMap,J=me&&!!S.iridescenceThicknessMap,W=ue&&!!S.sheenColorMap,Q=ue&&!!S.sheenRoughnessMap,le=!!S.specularMap,he=!!S.specularColorMap,et=!!S.specularIntensityMap,V=Y&&!!S.transmissionMap,Ae=Y&&!!S.thicknessMap,ie=!!S.gradientMap,v=!!S.alphaMap,C=S.alphaTest>0,N=!!S.alphaHash,X=!!S.extensions;let I=Yi;S.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(I=i.toneMapping);const ge={shaderID:Se,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:de,defines:S.defines,customVertexShaderID:Me,customFragmentShaderID:ke,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:q,batchingColor:q&&G._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&G.instanceColor!==null,instancingMorph:Fe&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:cs,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:wt,envMap:_t,envMapMode:_t&&ce.mapping,envMapCubeUVHeight:oe,aoMap:H,lightMap:nn,bumpMap:vt,normalMap:lt,displacementMap:f&&Be,emissiveMap:Ct,normalMapObjectSpace:lt&&S.normalMapType===Xf,normalMapTangentSpace:lt&&S.normalMapType===sh,metalnessMap:Ve,roughnessMap:D,anisotropy:y,anisotropyMap:o,clearcoat:ee,clearcoatMap:M,clearcoatNormalMap:E,clearcoatRoughnessMap:k,dispersion:fe,iridescence:me,iridescenceMap:F,iridescenceThicknessMap:J,sheen:ue,sheenColorMap:W,sheenRoughnessMap:Q,specularMap:le,specularColorMap:he,specularIntensityMap:et,transmission:Y,transmissionMap:V,thicknessMap:Ae,gradientMap:ie,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:v,alphaTest:C,alphaHash:N,combine:S.combine,mapUv:st&&_(S.map.channel),aoMapUv:H&&_(S.aoMap.channel),lightMapUv:nn&&_(S.lightMap.channel),bumpMapUv:vt&&_(S.bumpMap.channel),normalMapUv:lt&&_(S.normalMap.channel),displacementMapUv:Be&&_(S.displacementMap.channel),emissiveMapUv:Ct&&_(S.emissiveMap.channel),metalnessMapUv:Ve&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:o&&_(S.anisotropyMap.channel),clearcoatMapUv:M&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:W&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(S.sheenRoughnessMap.channel),specularMapUv:le&&_(S.specularMap.channel),specularColorMapUv:he&&_(S.specularColorMap.channel),specularIntensityMapUv:et&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:Ae&&_(S.thicknessMap.channel),alphaMapUv:v&&_(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(lt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!te.attributes.uv&&(st||v),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Re,skinning:G.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:I,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&zt.getTransfer(S.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&zt.getTransfer(S.emissiveMap.colorSpace)===Ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===En,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:X&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&S.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=d.has(1),ge.vertexUv2s=d.has(2),ge.vertexUv3s=d.has(3),d.clear(),ge}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const U in S.defines)b.push(U),b.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(R(b,S),P(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function R(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function P(S,b){l.disableAll(),b.supportsVertexTextures&&l.enable(0),b.instancing&&l.enable(1),b.instancingColor&&l.enable(2),b.instancingMorph&&l.enable(3),b.matcap&&l.enable(4),b.envMap&&l.enable(5),b.normalMapObjectSpace&&l.enable(6),b.normalMapTangentSpace&&l.enable(7),b.clearcoat&&l.enable(8),b.iridescence&&l.enable(9),b.alphaTest&&l.enable(10),b.vertexColors&&l.enable(11),b.vertexAlphas&&l.enable(12),b.vertexUv1s&&l.enable(13),b.vertexUv2s&&l.enable(14),b.vertexUv3s&&l.enable(15),b.vertexTangents&&l.enable(16),b.anisotropy&&l.enable(17),b.alphaHash&&l.enable(18),b.batching&&l.enable(19),b.dispersion&&l.enable(20),b.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),b.fog&&l.enable(0),b.useFog&&l.enable(1),b.flatShading&&l.enable(2),b.logarithmicDepthBuffer&&l.enable(3),b.reverseDepthBuffer&&l.enable(4),b.skinning&&l.enable(5),b.morphTargets&&l.enable(6),b.morphNormals&&l.enable(7),b.morphColors&&l.enable(8),b.premultipliedAlpha&&l.enable(9),b.shadowMapEnabled&&l.enable(10),b.doubleSided&&l.enable(11),b.flipSided&&l.enable(12),b.useDepthPacking&&l.enable(13),b.dithering&&l.enable(14),b.transmission&&l.enable(15),b.sheen&&l.enable(16),b.opaque&&l.enable(17),b.pointsUvs&&l.enable(18),b.decodeVideoTexture&&l.enable(19),b.decodeVideoTextureEmissive&&l.enable(20),b.alphaToCoverage&&l.enable(21),S.push(l.mask)}function w(S){const b=x[S.type];let U;if(b){const Z=ci[b];U=kp.clone(Z.uniforms)}else U=S.uniforms;return U}function B(S,b){let U;for(let Z=0,G=u.length;Z<G;Z++){const j=u[Z];if(j.cacheKey===b){U=j,++U.usedTimes;break}}return U===void 0&&(U=new hx(i,b,S,s),u.push(U)),U}function z(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:B,releaseProgram:z,releaseShaderCache:A,programs:u,dispose:L}}function xx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _x(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,g,x,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:g,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=g,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function l(h,f,g,x,_,m){const p=a(h,f,g,x,_,m);g.transmission>0?n.push(p):g.transparent===!0?r.push(p):t.push(p)}function c(h,f,g,x,_,m){const p=a(h,f,g,x,_,m);g.transmission>0?n.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||_x),n.length>1&&n.sort(f||fu),r.length>1&&r.sort(f||fu)}function u(){for(let h=e,f=i.length;h<f;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function vx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new pu,i.set(n,[a])):r>=s.length?(a=new pu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new $e};break;case"SpotLight":t={position:new O,direction:new O,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function yx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Sx=0;function Mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wx(i){const e=new bx,t=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new O);const r=new O,s=new Gt,a=new Gt;function l(d){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let g=0,x=0,_=0,m=0,p=0,R=0,P=0,w=0,B=0,z=0,A=0;d.sort(Mx);for(let S=0,b=d.length;S<b;S++){const U=d[S],Z=U.color,G=U.intensity,j=U.distance,te=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=Z.r*G,h+=Z.g*G,f+=Z.b*G;else if(U.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(U.sh.coefficients[ne],G);A++}else if(U.isDirectionalLight){const ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ce=U.shadow,oe=t.get(U);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,n.directionalShadow[g]=oe,n.directionalShadowMap[g]=te,n.directionalShadowMatrix[g]=U.shadow.matrix,R++}n.directional[g]=ne,g++}else if(U.isSpotLight){const ne=e.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(Z).multiplyScalar(G),ne.distance=j,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,n.spot[_]=ne;const ce=U.shadow;if(U.map&&(n.spotLightMap[B]=U.map,B++,ce.updateMatrices(U),U.castShadow&&z++),n.spotLightMatrix[_]=ce.matrix,U.castShadow){const oe=t.get(U);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,n.spotShadow[_]=oe,n.spotShadowMap[_]=te,w++}_++}else if(U.isRectAreaLight){const ne=e.get(U);ne.color.copy(Z).multiplyScalar(G),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=ne,m++}else if(U.isPointLight){const ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){const ce=U.shadow,oe=t.get(U);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,oe.shadowCameraNear=ce.camera.near,oe.shadowCameraFar=ce.camera.far,n.pointShadow[x]=oe,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=U.shadow.matrix,P++}n.point[x]=ne,x++}else if(U.isHemisphereLight){const ne=e.get(U);ne.skyColor.copy(U.color).multiplyScalar(G),ne.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[p]=ne,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==g||L.pointLength!==x||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==R||L.numPointShadows!==P||L.numSpotShadows!==w||L.numSpotMaps!==B||L.numLightProbes!==A)&&(n.directional.length=g,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=w+B-z,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=A,L.directionalLength=g,L.pointLength=x,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=R,L.numPointShadows=P,L.numSpotShadows=w,L.numSpotMaps=B,L.numLightProbes=A,n.version=Sx++)}function c(d,u){let h=0,f=0,g=0,x=0,_=0;const m=u.matrixWorldInverse;for(let p=0,R=d.length;p<R;p++){const P=d[p];if(P.isDirectionalLight){const w=n.directional[h];w.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),h++}else if(P.isSpotLight){const w=n.spot[g];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(P.isRectAreaLight){const w=n.rectArea[x];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(P.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(P.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(m),f++}else if(P.isHemisphereLight){const w=n.hemi[_];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:n}}function mu(i){const e=new wx(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function Ex(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new mu(i),e.set(r,[l])):s>=a.length?(l=new mu(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`;function Rx(i,e,t){let n=new zc;const r=new pt,s=new pt,a=new Ht,l=new Yp({depthPacking:Hf}),c=new qp,d={},u=t.maxTextureSize,h={[$i]:Sn,[Sn]:$i,[En]:En},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const x=new dn;x.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new mt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let p=this.type;this.render=function(z,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||z.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Zi),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const G=p!==_i&&this.type===_i,j=p===_i&&this.type!==_i;for(let te=0,ne=z.length;te<ne;te++){const ce=z[te],oe=ce.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);const Se=oe.getFrameExtents();if(r.multiply(Se),s.copy(oe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Se.x),r.x=s.x*Se.x,oe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Se.y),r.y=s.y*Se.y,oe.mapSize.y=s.y)),oe.map===null||G===!0||j===!0){const be=this.type!==_i?{minFilter:si,magFilter:si}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Tr(r.x,r.y,be),oe.map.texture.name=ce.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();const Ue=oe.getViewportCount();for(let be=0;be<Ue;be++){const De=oe.getViewport(be);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),Z.viewport(a),oe.updateMatrices(ce,be),n=oe.getFrustum(),w(A,L,oe.camera,ce,this.type)}oe.isPointLightShadow!==!0&&this.type===_i&&R(oe,L),oe.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,U)};function R(z,A){const L=e.update(_);f.defines.VSM_SAMPLES!==z.blurSamples&&(f.defines.VSM_SAMPLES=z.blurSamples,g.defines.VSM_SAMPLES=z.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Tr(r.x,r.y)),f.uniforms.shadow_pass.value=z.map.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,_,null),g.uniforms.shadow_pass.value=z.mapPass.texture,g.uniforms.resolution.value=z.mapSize,g.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(A,null,L,g,_,null)}function P(z,A,L,S){let b=null;const U=L.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(U!==void 0)b=U;else if(b=L.isPointLight===!0?c:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const Z=b.uuid,G=A.uuid;let j=d[Z];j===void 0&&(j={},d[Z]=j);let te=j[G];te===void 0&&(te=b.clone(),j[G]=te,A.addEventListener("dispose",B)),b=te}if(b.visible=A.visible,b.wireframe=A.wireframe,S===_i?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Z=i.properties.get(b);Z.light=L}return b}function w(z,A,L,S,b){if(z.visible===!1)return;if(z.layers.test(A.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&b===_i)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,z.matrixWorld);const G=e.update(z),j=z.material;if(Array.isArray(j)){const te=G.groups;for(let ne=0,ce=te.length;ne<ce;ne++){const oe=te[ne],Se=j[oe.materialIndex];if(Se&&Se.visible){const Ue=P(z,Se,S,b);z.onBeforeShadow(i,z,A,L,G,Ue,oe),i.renderBufferDirect(L,null,G,Ue,z,oe),z.onAfterShadow(i,z,A,L,G,Ue,oe)}}}else if(j.visible){const te=P(z,j,S,b);z.onBeforeShadow(i,z,A,L,G,te,null),i.renderBufferDirect(L,null,G,te,z,null),z.onAfterShadow(i,z,A,L,G,te,null)}}const Z=z.children;for(let G=0,j=Z.length;G<j;G++)w(Z[G],A,L,S,b)}function B(z){z.target.removeEventListener("dispose",B);for(const L in d){const S=d[L],b=z.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Cx={[Al]:Rl,[Cl]:Dl,[Pl]:Il,[as]:Ll,[Rl]:Al,[Dl]:Cl,[Il]:Pl,[Ll]:as};function Px(i,e){function t(){let V=!1;const Ae=new Ht;let ie=null;const v=new Ht(0,0,0,0);return{setMask:function(C){ie!==C&&!V&&(i.colorMask(C,C,C,C),ie=C)},setLocked:function(C){V=C},setClear:function(C,N,X,I,ge){ge===!0&&(C*=I,N*=I,X*=I),Ae.set(C,N,X,I),v.equals(Ae)===!1&&(i.clearColor(C,N,X,I),v.copy(Ae))},reset:function(){V=!1,ie=null,v.set(-1,0,0,0)}}}function n(){let V=!1,Ae=!1,ie=null,v=null,C=null;return{setReversed:function(N){if(Ae!==N){const X=e.get("EXT_clip_control");N?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),Ae=N;const I=C;C=null,this.setClear(I)}},getReversed:function(){return Ae},setTest:function(N){N?Ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(N){ie!==N&&!V&&(i.depthMask(N),ie=N)},setFunc:function(N){if(Ae&&(N=Cx[N]),v!==N){switch(N){case Al:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}v=N}},setLocked:function(N){V=N},setClear:function(N){C!==N&&(Ae&&(N=1-N),i.clearDepth(N),C=N)},reset:function(){V=!1,ie=null,v=null,C=null,Ae=!1}}}function r(){let V=!1,Ae=null,ie=null,v=null,C=null,N=null,X=null,I=null,ge=null;return{setTest:function(pe){V||(pe?Ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(pe){Ae!==pe&&!V&&(i.stencilMask(pe),Ae=pe)},setFunc:function(pe,ve,Pe){(ie!==pe||v!==ve||C!==Pe)&&(i.stencilFunc(pe,ve,Pe),ie=pe,v=ve,C=Pe)},setOp:function(pe,ve,Pe){(N!==pe||X!==ve||I!==Pe)&&(i.stencilOp(pe,ve,Pe),N=pe,X=ve,I=Pe)},setLocked:function(pe){V=pe},setClear:function(pe){ge!==pe&&(i.clearStencil(pe),ge=pe)},reset:function(){V=!1,Ae=null,ie=null,v=null,C=null,N=null,X=null,I=null,ge=null}}}const s=new t,a=new n,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,P=null,w=null,B=null,z=null,A=new $e(0,0,0),L=0,S=!1,b=null,U=null,Z=null,G=null,j=null;const te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,ce=0;const oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ne=ce>=1):oe.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ne=ce>=2);let Se=null,Ue={};const be=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ot=new Ht().fromArray(be),de=new Ht().fromArray(De);function Me(V,Ae,ie,v){const C=new Uint8Array(4),N=i.createTexture();i.bindTexture(V,N),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<ie;X++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,v,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(Ae+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return N}const ke={};ke[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ce(i.DEPTH_TEST),a.setFunc(as),vt(!1),lt(ld),Ce(i.CULL_FACE),H(Zi);function Ce(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Re(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Fe(V,Ae){return h[V]!==Ae?(i.bindFramebuffer(V,Ae),h[V]=Ae,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ae),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function q(V,Ae){let ie=g,v=!1;if(V){ie=f.get(Ae),ie===void 0&&(ie=[],f.set(Ae,ie));const C=V.textures;if(ie.length!==C.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let N=0,X=C.length;N<X;N++)ie[N]=i.COLOR_ATTACHMENT0+N;ie.length=C.length,v=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,v=!0);v&&i.drawBuffers(ie)}function st(V){return x!==V?(i.useProgram(V),x=V,!0):!1}const wt={[dr]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};wt[gf]=i.MIN,wt[xf]=i.MAX;const _t={[_f]:i.ZERO,[vf]:i.ONE,[bf]:i.SRC_COLOR,[El]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Tl]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function H(V,Ae,ie,v,C,N,X,I,ge,pe){if(V===Zi){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(Ce(i.BLEND),_=!0),V!==ff){if(V!==m||pe!==S){if((p!==dr||w!==dr)&&(i.blendEquation(i.FUNC_ADD),p=dr,w=dr),pe)switch(V){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.ONE,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}R=null,P=null,B=null,z=null,A.set(0,0,0),L=0,m=V,S=pe}return}C=C||Ae,N=N||ie,X=X||v,(Ae!==p||C!==w)&&(i.blendEquationSeparate(wt[Ae],wt[C]),p=Ae,w=C),(ie!==R||v!==P||N!==B||X!==z)&&(i.blendFuncSeparate(_t[ie],_t[v],_t[N],_t[X]),R=ie,P=v,B=N,z=X),(I.equals(A)===!1||ge!==L)&&(i.blendColor(I.r,I.g,I.b,ge),A.copy(I),L=ge),m=V,S=!1}function nn(V,Ae){V.side===En?Re(i.CULL_FACE):Ce(i.CULL_FACE);let ie=V.side===Sn;Ae&&(ie=!ie),vt(ie),V.blending===es&&V.transparent===!1?H(Zi):H(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const v=V.stencilWrite;l.setTest(v),v&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function lt(V){V!==uf?(Ce(i.CULL_FACE),V!==U&&(V===ld?i.cullFace(i.BACK):V===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=V}function Be(V){V!==Z&&(ne&&i.lineWidth(V),Z=V)}function Ct(V,Ae,ie){V?(Ce(i.POLYGON_OFFSET_FILL),(G!==Ae||j!==ie)&&(i.polygonOffset(Ae,ie),G=Ae,j=ie)):Re(i.POLYGON_OFFSET_FILL)}function Ve(V){V?Ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function D(V){V===void 0&&(V=i.TEXTURE0+te-1),Se!==V&&(i.activeTexture(V),Se=V)}function y(V,Ae,ie){ie===void 0&&(Se===null?ie=i.TEXTURE0+te-1:ie=Se);let v=Ue[ie];v===void 0&&(v={type:void 0,texture:void 0},Ue[ie]=v),(v.type!==V||v.texture!==Ae)&&(Se!==ie&&(i.activeTexture(ie),Se=ie),i.bindTexture(V,Ae||ke[V]),v.type=V,v.texture=Ae)}function ee(){const V=Ue[Se];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function o(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function M(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function E(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(V){ot.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ot.copy(V))}function Q(V){de.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),de.copy(V))}function le(V,Ae){let ie=d.get(Ae);ie===void 0&&(ie=new WeakMap,d.set(Ae,ie));let v=ie.get(V);v===void 0&&(v=i.getUniformBlockIndex(Ae,V.name),ie.set(V,v))}function he(V,Ae){const v=d.get(Ae).get(V);c.get(Ae)!==v&&(i.uniformBlockBinding(Ae,v,V.__bindingPointIndex),c.set(Ae,v))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Se=null,Ue={},h={},f=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,P=null,w=null,B=null,z=null,A=new $e(0,0,0),L=0,S=!1,b=null,U=null,Z=null,G=null,j=null,ot.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Ce,disable:Re,bindFramebuffer:Fe,drawBuffers:q,useProgram:st,setBlending:H,setMaterial:nn,setFlipSided:vt,setCullFace:lt,setLineWidth:Be,setPolygonOffset:Ct,setScissorTest:Ve,activeTexture:D,bindTexture:y,unbindTexture:ee,compressedTexImage2D:fe,compressedTexImage3D:me,texImage2D:F,texImage3D:J,updateUBOMapping:le,uniformBlockBinding:he,texStorage2D:E,texStorage3D:k,texSubImage2D:ue,texSubImage3D:Y,compressedTexSubImage2D:o,compressedTexSubImage3D:M,scissor:W,viewport:Q,reset:et}}function Lx(i,e,t,n,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,u=new WeakMap;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,y){return g?new OffscreenCanvas(D,y):Hs("canvas")}function _(D,y,ee){let fe=1;const me=Ve(D);if((me.width>ee||me.height>ee)&&(fe=ee/Math.max(me.width,me.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ue=Math.floor(fe*me.width),Y=Math.floor(fe*me.height);h===void 0&&(h=x(ue,Y));const o=y?x(ue,Y):h;return o.width=ue,o.height=Y,o.getContext("2d").drawImage(D,0,0,ue,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+Y+")."),o}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(D,y,ee,fe,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ue=y;if(y===i.RED&&(ee===i.FLOAT&&(ue=i.R32F),ee===i.HALF_FLOAT&&(ue=i.R16F),ee===i.UNSIGNED_BYTE&&(ue=i.R8)),y===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.R8UI),ee===i.UNSIGNED_SHORT&&(ue=i.R16UI),ee===i.UNSIGNED_INT&&(ue=i.R32UI),ee===i.BYTE&&(ue=i.R8I),ee===i.SHORT&&(ue=i.R16I),ee===i.INT&&(ue=i.R32I)),y===i.RG&&(ee===i.FLOAT&&(ue=i.RG32F),ee===i.HALF_FLOAT&&(ue=i.RG16F),ee===i.UNSIGNED_BYTE&&(ue=i.RG8)),y===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ee===i.UNSIGNED_INT&&(ue=i.RG32UI),ee===i.BYTE&&(ue=i.RG8I),ee===i.SHORT&&(ue=i.RG16I),ee===i.INT&&(ue=i.RG32I)),y===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ee===i.UNSIGNED_INT&&(ue=i.RGB32UI),ee===i.BYTE&&(ue=i.RGB8I),ee===i.SHORT&&(ue=i.RGB16I),ee===i.INT&&(ue=i.RGB32I)),y===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ee===i.BYTE&&(ue=i.RGBA8I),ee===i.SHORT&&(ue=i.RGBA16I),ee===i.INT&&(ue=i.RGBA32I)),y===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),y===i.RGBA){const Y=me?ja:zt.getTransfer(fe);ee===i.FLOAT&&(ue=i.RGBA32F),ee===i.HALF_FLOAT&&(ue=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ue=Y===Ot?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function w(D,y){let ee;return D?y===null||y===Er||y===Fs?ee=i.DEPTH24_STENCIL8:y===yi?ee=i.DEPTH32F_STENCIL8:y===Us&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Er||y===Fs?ee=i.DEPTH_COMPONENT24:y===yi?ee=i.DEPTH_COMPONENT32F:y===Us&&(ee=i.DEPTH_COMPONENT16),ee}function B(D,y){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==xn?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function z(D){const y=D.target;y.removeEventListener("dispose",z),L(y),y.isVideoTexture&&u.delete(y)}function A(D){const y=D.target;y.removeEventListener("dispose",A),b(y)}function L(D){const y=n.get(D);if(y.__webglInit===void 0)return;const ee=D.source,fe=f.get(ee);if(fe){const me=fe[y.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(D),Object.keys(fe).length===0&&f.delete(ee)}n.remove(D)}function S(D){const y=n.get(D);i.deleteTexture(y.__webglTexture);const ee=D.source,fe=f.get(ee);delete fe[y.__cacheKey],a.memory.textures--}function b(D){const y=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(y.__webglFramebuffer[fe]))for(let me=0;me<y.__webglFramebuffer[fe].length;me++)i.deleteFramebuffer(y.__webglFramebuffer[fe][me]);else i.deleteFramebuffer(y.__webglFramebuffer[fe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[fe])}else{if(Array.isArray(y.__webglFramebuffer))for(let fe=0;fe<y.__webglFramebuffer.length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[fe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let fe=0;fe<y.__webglColorRenderbuffer.length;fe++)y.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[fe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ee=D.textures;for(let fe=0,me=ee.length;fe<me;fe++){const ue=n.get(ee[fe]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ee[fe])}n.remove(D)}let U=0;function Z(){U=0}function G(){const D=U;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),U+=1,D}function j(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function te(D,y){const ee=n.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const fe=D.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(ee,D,y);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+y)}function ne(D,y){const ee=n.get(D);if(D.version>0&&ee.__version!==D.version){de(ee,D,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+y)}function ce(D,y){const ee=n.get(D);if(D.version>0&&ee.__version!==D.version){de(ee,D,y);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+y)}function oe(D,y){const ee=n.get(D);if(D.version>0&&ee.__version!==D.version){Me(ee,D,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+y)}const Se={[zs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},Ue={[si]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},be={[Gf]:i.NEVER,[$f]:i.ALWAYS,[Vf]:i.LESS,[ah]:i.LEQUAL,[Wf]:i.EQUAL,[qf]:i.GEQUAL,[Zf]:i.GREATER,[Yf]:i.NOTEQUAL};function De(D,y){if(y.type===yi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xn||y.magFilter===vo||y.magFilter===ia||y.magFilter===mr||y.minFilter===xn||y.minFilter===vo||y.minFilter===ia||y.minFilter===mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Se[y.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Se[y.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Se[y.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ue[y.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ue[y.minFilter]),y.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,be[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===si||y.minFilter!==ia&&y.minFilter!==mr||y.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ot(D,y){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",z));const fe=y.source;let me=f.get(fe);me===void 0&&(me={},f.set(fe,me));const ue=j(y);if(ue!==D.__cacheKey){me[ue]===void 0&&(me[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),me[ue].usedTimes++;const Y=me[D.__cacheKey];Y!==void 0&&(me[D.__cacheKey].usedTimes--,Y.usedTimes===0&&S(y)),D.__cacheKey=ue,D.__webglTexture=me[ue].texture}return ee}function de(D,y,ee){let fe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(fe=i.TEXTURE_3D);const me=ot(D,y),ue=y.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+ee);const Y=n.get(ue);if(ue.version!==Y.__version||me===!0){t.activeTexture(i.TEXTURE0+ee);const o=zt.getPrimaries(zt.workingColorSpace),M=y.colorSpace===Xi?null:zt.getPrimaries(y.colorSpace),E=y.colorSpace===Xi||o===M?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let k=_(y.image,!1,r.maxTextureSize);k=Ct(y,k);const F=s.convert(y.format,y.colorSpace),J=s.convert(y.type);let W=P(y.internalFormat,F,J,y.colorSpace,y.isVideoTexture);De(fe,y);let Q;const le=y.mipmaps,he=y.isVideoTexture!==!0,et=Y.__version===void 0||me===!0,V=ue.dataReady,Ae=B(y,k);if(y.isDepthTexture)W=w(y.format===Bs,y.type),et&&(he?t.texStorage2D(i.TEXTURE_2D,1,W,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,W,k.width,k.height,0,F,J,null));else if(y.isDataTexture)if(le.length>0){he&&et&&t.texStorage2D(i.TEXTURE_2D,Ae,W,le[0].width,le[0].height);for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],he?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Q.width,Q.height,F,J,Q.data):t.texImage2D(i.TEXTURE_2D,ie,W,Q.width,Q.height,0,F,J,Q.data);y.generateMipmaps=!1}else he?(et&&t.texStorage2D(i.TEXTURE_2D,Ae,W,k.width,k.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,F,J,k.data)):t.texImage2D(i.TEXTURE_2D,0,W,k.width,k.height,0,F,J,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){he&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,W,le[0].width,le[0].height,k.depth);for(let ie=0,v=le.length;ie<v;ie++)if(Q=le[ie],y.format!==ni)if(F!==null)if(he){if(V)if(y.layerUpdates.size>0){const C=Wd(Q.width,Q.height,y.format,y.type);for(const N of y.layerUpdates){const X=Q.data.subarray(N*C/Q.data.BYTES_PER_ELEMENT,(N+1)*C/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,N,Q.width,Q.height,1,F,X)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Q.width,Q.height,k.depth,F,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,W,Q.width,Q.height,k.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Q.width,Q.height,k.depth,F,J,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,W,Q.width,Q.height,k.depth,0,F,J,Q.data)}else{he&&et&&t.texStorage2D(i.TEXTURE_2D,Ae,W,le[0].width,le[0].height);for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],y.format!==ni?F!==null?he?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Q.width,Q.height,F,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,W,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Q.width,Q.height,F,J,Q.data):t.texImage2D(i.TEXTURE_2D,ie,W,Q.width,Q.height,0,F,J,Q.data)}else if(y.isDataArrayTexture)if(he){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,W,k.width,k.height,k.depth),V)if(y.layerUpdates.size>0){const ie=Wd(k.width,k.height,y.format,y.type);for(const v of y.layerUpdates){const C=k.data.subarray(v*ie/k.data.BYTES_PER_ELEMENT,(v+1)*ie/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,v,k.width,k.height,1,F,J,C)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,F,J,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,k.width,k.height,k.depth,0,F,J,k.data);else if(y.isData3DTexture)he?(et&&t.texStorage3D(i.TEXTURE_3D,Ae,W,k.width,k.height,k.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,F,J,k.data)):t.texImage3D(i.TEXTURE_3D,0,W,k.width,k.height,k.depth,0,F,J,k.data);else if(y.isFramebufferTexture){if(et)if(he)t.texStorage2D(i.TEXTURE_2D,Ae,W,k.width,k.height);else{let ie=k.width,v=k.height;for(let C=0;C<Ae;C++)t.texImage2D(i.TEXTURE_2D,C,W,ie,v,0,F,J,null),ie>>=1,v>>=1}}else if(le.length>0){if(he&&et){const ie=Ve(le[0]);t.texStorage2D(i.TEXTURE_2D,Ae,W,ie.width,ie.height)}for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],he?V&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,F,J,Q):t.texImage2D(i.TEXTURE_2D,ie,W,F,J,Q);y.generateMipmaps=!1}else if(he){if(et){const ie=Ve(k);t.texStorage2D(i.TEXTURE_2D,Ae,W,ie.width,ie.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,F,J,k)}else t.texImage2D(i.TEXTURE_2D,0,W,F,J,k);m(y)&&p(fe),Y.__version=ue.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Me(D,y,ee){if(y.image.length!==6)return;const fe=ot(D,y),me=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ee);const ue=n.get(me);if(me.version!==ue.__version||fe===!0){t.activeTexture(i.TEXTURE0+ee);const Y=zt.getPrimaries(zt.workingColorSpace),o=y.colorSpace===Xi?null:zt.getPrimaries(y.colorSpace),M=y.colorSpace===Xi||Y===o?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);const E=y.isCompressedTexture||y.image[0].isCompressedTexture,k=y.image[0]&&y.image[0].isDataTexture,F=[];for(let v=0;v<6;v++)!E&&!k?F[v]=_(y.image[v],!0,r.maxCubemapSize):F[v]=k?y.image[v].image:y.image[v],F[v]=Ct(y,F[v]);const J=F[0],W=s.convert(y.format,y.colorSpace),Q=s.convert(y.type),le=P(y.internalFormat,W,Q,y.colorSpace),he=y.isVideoTexture!==!0,et=ue.__version===void 0||fe===!0,V=me.dataReady;let Ae=B(y,J);De(i.TEXTURE_CUBE_MAP,y);let ie;if(E){he&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,le,J.width,J.height);for(let v=0;v<6;v++){ie=F[v].mipmaps;for(let C=0;C<ie.length;C++){const N=ie[C];y.format!==ni?W!==null?he?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,0,0,N.width,N.height,W,N.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,le,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,0,0,N.width,N.height,W,Q,N.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,le,N.width,N.height,0,W,Q,N.data)}}}else{if(ie=y.mipmaps,he&&et){ie.length>0&&Ae++;const v=Ve(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,le,v.width,v.height)}for(let v=0;v<6;v++)if(k){he?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,F[v].width,F[v].height,W,Q,F[v].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,le,F[v].width,F[v].height,0,W,Q,F[v].data);for(let C=0;C<ie.length;C++){const X=ie[C].image[v].image;he?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,0,0,X.width,X.height,W,Q,X.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,le,X.width,X.height,0,W,Q,X.data)}}else{he?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,W,Q,F[v]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,le,W,Q,F[v]);for(let C=0;C<ie.length;C++){const N=ie[C];he?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,0,0,W,Q,N.image[v]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,le,W,Q,N.image[v])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),ue.__version=me.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function ke(D,y,ee,fe,me,ue){const Y=s.convert(ee.format,ee.colorSpace),o=s.convert(ee.type),M=P(ee.internalFormat,Y,o,ee.colorSpace),E=n.get(y),k=n.get(ee);if(k.__renderTarget=y,!E.__hasExternalTextures){const F=Math.max(1,y.width>>ue),J=Math.max(1,y.height>>ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ue,M,F,J,y.depth,0,Y,o,null):t.texImage2D(me,ue,M,F,J,0,Y,o,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),lt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,me,k.__webglTexture,0,vt(y)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,me,k.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(D,y,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,D),y.depthBuffer){const fe=y.depthTexture,me=fe&&fe.isDepthTexture?fe.type:null,ue=w(y.stencilBuffer,me),Y=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,o=vt(y);lt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,o,ue,y.width,y.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,o,ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,D)}else{const fe=y.textures;for(let me=0;me<fe.length;me++){const ue=fe[me],Y=s.convert(ue.format,ue.colorSpace),o=s.convert(ue.type),M=P(ue.internalFormat,Y,o,ue.colorSpace),E=vt(y);ee&&lt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,E,M,y.width,y.height):lt(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,E,M,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,M,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(D,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=n.get(y.depthTexture);fe.__renderTarget=y,(!fe.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),te(y.depthTexture,0);const me=fe.__webglTexture,ue=vt(y);if(y.depthTexture.format===Ns)lt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(y.depthTexture.format===Bs)lt(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Fe(D){const y=n.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const fe=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),fe){const me=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,fe.removeEventListener("dispose",me)};fe.addEventListener("dispose",me),y.__depthDisposeCallback=me}y.__boundDepthTexture=fe}if(D.depthTexture&&!y.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Re(y.__webglFramebuffer,D)}else if(ee){y.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[fe]),y.__webglDepthbuffer[fe]===void 0)y.__webglDepthbuffer[fe]=i.createRenderbuffer(),Ce(y.__webglDepthbuffer[fe],D,!1);else{const me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ce(y.__webglDepthbuffer,D,!1);else{const fe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(D,y,ee){const fe=n.get(D);y!==void 0&&ke(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Fe(D)}function st(D){const y=D.texture,ee=n.get(D),fe=n.get(y);D.addEventListener("dispose",A);const me=D.textures,ue=D.isWebGLCubeRenderTarget===!0,Y=me.length>1;if(Y||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=y.version,a.memory.textures++),ue){ee.__webglFramebuffer=[];for(let o=0;o<6;o++)if(y.mipmaps&&y.mipmaps.length>0){ee.__webglFramebuffer[o]=[];for(let M=0;M<y.mipmaps.length;M++)ee.__webglFramebuffer[o][M]=i.createFramebuffer()}else ee.__webglFramebuffer[o]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){ee.__webglFramebuffer=[];for(let o=0;o<y.mipmaps.length;o++)ee.__webglFramebuffer[o]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Y)for(let o=0,M=me.length;o<M;o++){const E=n.get(me[o]);E.__webglTexture===void 0&&(E.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&lt(D)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let o=0;o<me.length;o++){const M=me[o];ee.__webglColorRenderbuffer[o]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[o]);const E=s.convert(M.format,M.colorSpace),k=s.convert(M.type),F=P(M.internalFormat,E,k,M.colorSpace,D.isXRRenderTarget===!0),J=vt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+o,i.RENDERBUFFER,ee.__webglColorRenderbuffer[o])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let o=0;o<6;o++)if(y.mipmaps&&y.mipmaps.length>0)for(let M=0;M<y.mipmaps.length;M++)ke(ee.__webglFramebuffer[o][M],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+o,M);else ke(ee.__webglFramebuffer[o],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let o=0,M=me.length;o<M;o++){const E=me[o],k=n.get(E);t.bindTexture(i.TEXTURE_2D,k.__webglTexture),De(i.TEXTURE_2D,E),ke(ee.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0+o,i.TEXTURE_2D,0),m(E)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let o=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(o,fe.__webglTexture),De(o,y),y.mipmaps&&y.mipmaps.length>0)for(let M=0;M<y.mipmaps.length;M++)ke(ee.__webglFramebuffer[M],D,y,i.COLOR_ATTACHMENT0,o,M);else ke(ee.__webglFramebuffer,D,y,i.COLOR_ATTACHMENT0,o,0);m(y)&&p(o),t.unbindTexture()}D.depthBuffer&&Fe(D)}function wt(D){const y=D.textures;for(let ee=0,fe=y.length;ee<fe;ee++){const me=y[ee];if(m(me)){const ue=R(D),Y=n.get(me).__webglTexture;t.bindTexture(ue,Y),p(ue),t.unbindTexture()}}}const _t=[],H=[];function nn(D){if(D.samples>0){if(lt(D)===!1){const y=D.textures,ee=D.width,fe=D.height;let me=i.COLOR_BUFFER_BIT;const ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=n.get(D),o=y.length>1;if(o)for(let M=0;M<y.length;M++)t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let M=0;M<y.length;M++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),o){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Y.__webglColorRenderbuffer[M]);const E=n.get(y[M]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,ee,fe,0,0,ee,fe,me,i.NEAREST),c===!0&&(_t.length=0,H.length=0,_t.push(i.COLOR_ATTACHMENT0+M),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_t.push(ue),H.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),o)for(let M=0;M<y.length;M++){t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.RENDERBUFFER,Y.__webglColorRenderbuffer[M]);const E=n.get(y[M]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+M,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function vt(D){return Math.min(r.maxSamples,D.samples)}function lt(D){const y=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Be(D){const y=a.render.frame;u.get(D)!==y&&(u.set(D,y),D.update())}function Ct(D,y){const ee=D.colorSpace,fe=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==cs&&ee!==Xi&&(zt.getTransfer(ee)===Ot?(fe!==ni||me!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),y}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=G,this.resetTextureUnits=Z,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=q,this.setupRenderTarget=st,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=lt}function Dx(i,e){function t(n,r=Xi){let s;const a=zt.getTransfer(r);if(n===Ri)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===Qu)return i.RGB;if(n===ni)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===th)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===nh)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===Oa||n===Ha||n===Xa||n===Ga)if(a===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Nl||n===Bl||n===Ol)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Xl||n===Gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hl||n===Xl)return a===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Wl||n===Zl||n===Yl||n===ql||n===$l||n===Kl||n===jl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===rc||n===sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Va)return a===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===ac||n===oc||n===lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Va)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`;class zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new _n,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ki({vertexShader:Ix,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ux extends hs{constructor(e,t){super();const n=this;let r=null,s=1,a=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,g=null,x=null;const _=new zx,m=t.getContextAttributes();let p=null,R=null;const P=[],w=[],B=new pt;let z=null;const A=new Ln;A.viewport=new Ht;const L=new Ln;L.viewport=new Ht;const S=[A,L],b=new n0;let U=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Me=P[de];return Me===void 0&&(Me=new Bo,P[de]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(de){let Me=P[de];return Me===void 0&&(Me=new Bo,P[de]=Me),Me.getGripSpace()},this.getHand=function(de){let Me=P[de];return Me===void 0&&(Me=new Bo,P[de]=Me),Me.getHandSpace()};function G(de){const Me=w.indexOf(de.inputSource);if(Me===-1)return;const ke=P[Me];ke!==void 0&&(ke.update(de.inputSource,de.frame,d||a),ke.dispatchEvent({type:de.type,data:de.inputSource}))}function j(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",te);for(let de=0;de<P.length;de++){const Me=w[de];Me!==null&&(w[de]=null,P[de].disconnect(Me))}U=null,Z=null,_.reset(),e.setRenderTarget(p),g=null,f=null,h=null,r=null,R=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(z),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){s=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){l=de,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(de){d=de},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(de){if(r=de,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",j),r.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ce=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=m.stencil?Bs:Ns,Ce=m.stencil?Fs:Er);const Fe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new Tr(f.textureWidth,f.textureHeight,{format:ni,type:Ri,depthTexture:new _h(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ke={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Tr(g.framebufferWidth,g.framebufferHeight,{format:ni,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(l),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(de){for(let Me=0;Me<de.removed.length;Me++){const ke=de.removed[Me],Ce=w.indexOf(ke);Ce>=0&&(w[Ce]=null,P[Ce].disconnect(ke))}for(let Me=0;Me<de.added.length;Me++){const ke=de.added[Me];let Ce=w.indexOf(ke);if(Ce===-1){for(let Fe=0;Fe<P.length;Fe++)if(Fe>=w.length){w.push(ke),Ce=Fe;break}else if(w[Fe]===null){w[Fe]=ke,Ce=Fe;break}if(Ce===-1)break}const Re=P[Ce];Re&&Re.connect(ke)}}const ne=new O,ce=new O;function oe(de,Me,ke){ne.setFromMatrixPosition(Me.matrixWorld),ce.setFromMatrixPosition(ke.matrixWorld);const Ce=ne.distanceTo(ce),Re=Me.projectionMatrix.elements,Fe=ke.projectionMatrix.elements,q=Re[14]/(Re[10]-1),st=Re[14]/(Re[10]+1),wt=(Re[9]+1)/Re[5],_t=(Re[9]-1)/Re[5],H=(Re[8]-1)/Re[0],nn=(Fe[8]+1)/Fe[0],vt=q*H,lt=q*nn,Be=Ce/(-H+nn),Ct=Be*-H;if(Me.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Ct),de.translateZ(Be),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),Re[10]===-1)de.projectionMatrix.copy(Me.projectionMatrix),de.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const Ve=q+Be,D=st+Be,y=vt-Ct,ee=lt+(Ce-Ct),fe=wt*st/D*Ve,me=_t*st/D*Ve;de.projectionMatrix.makePerspective(y,ee,fe,me,Ve,D),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function Se(de,Me){Me===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Me.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(r===null)return;let Me=de.near,ke=de.far;_.texture!==null&&(_.depthNear>0&&(Me=_.depthNear),_.depthFar>0&&(ke=_.depthFar)),b.near=L.near=A.near=Me,b.far=L.far=A.far=ke,(U!==b.near||Z!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,Z=b.far),A.layers.mask=de.layers.mask|2,L.layers.mask=de.layers.mask|4,b.layers.mask=A.layers.mask|L.layers.mask;const Ce=de.parent,Re=b.cameras;Se(b,Ce);for(let Fe=0;Fe<Re.length;Fe++)Se(Re[Fe],Ce);Re.length===2?oe(b,A,L):b.projectionMatrix.copy(A.projectionMatrix),Ue(de,b,Ce)};function Ue(de,Me,ke){ke===null?de.matrix.copy(Me.matrixWorld):(de.matrix.copy(ke.matrixWorld),de.matrix.invert(),de.matrix.multiply(Me.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Me.projectionMatrix),de.projectionMatrixInverse.copy(Me.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Os*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(de){c=de,f!==null&&(f.fixedFoveation=de),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=de)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let be=null;function De(de,Me){if(u=Me.getViewerPose(d||a),x=Me,u!==null){const ke=u.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Ce=!1;ke.length!==b.cameras.length&&(b.cameras.length=0,Ce=!0);for(let q=0;q<ke.length;q++){const st=ke[q];let wt=null;if(g!==null)wt=g.getViewport(st);else{const H=h.getViewSubImage(f,st);wt=H.viewport,q===0&&(e.setRenderTargetTextures(R,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(R))}let _t=S[q];_t===void 0&&(_t=new Ln,_t.layers.enable(q),_t.viewport=new Ht,S[q]=_t),_t.matrix.fromArray(st.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(st.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(wt.x,wt.y,wt.width,wt.height),q===0&&(b.matrix.copy(_t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ce===!0&&b.cameras.push(_t)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const q=h.getDepthInformation(ke[0]);q&&q.isValid&&q.texture&&_.init(e,q,r.renderState)}}for(let ke=0;ke<P.length;ke++){const Ce=w[ke],Re=P[ke];Ce!==null&&Re!==void 0&&Re.update(Ce,Me,d||a)}be&&be(de,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),x=null}const ot=new Sh;ot.setAnimationLoop(De),this.setAnimationLoop=function(de){be=de},this.dispose=function(){}}}const ar=new hi,Fx=new Gt;function Nx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,R,P,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&g(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,R,P):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=e.get(p),P=R.envMap,w=R.envMapRotation;P&&(m.envMap.value=P,ar.copy(w),ar.x*=-1,ar.y*=-1,ar.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(ar)),m.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,P){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=P*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const R=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bx(i,e,t,n){let r={},s={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,P){const w=P.program;n.uniformBlockBinding(R,w)}function d(R,P){let w=r[R.id];w===void 0&&(x(R),w=u(R),r[R.id]=w,R.addEventListener("dispose",m));const B=P.program;n.updateUBOMapping(R,B);const z=e.render.frame;s[R.id]!==z&&(f(R),s[R.id]=z)}function u(R){const P=h();R.__bindingPointIndex=P;const w=i.createBuffer(),B=R.__size,z=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,B,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,w),w}function h(){for(let R=0;R<l;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const P=r[R.id],w=R.uniforms,B=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let z=0,A=w.length;z<A;z++){const L=Array.isArray(w[z])?w[z]:[w[z]];for(let S=0,b=L.length;S<b;S++){const U=L[S];if(g(U,z,S,B)===!0){const Z=U.__offset,G=Array.isArray(U.value)?U.value:[U.value];let j=0;for(let te=0;te<G.length;te++){const ne=G[te],ce=_(ne);typeof ne=="number"||typeof ne=="boolean"?(U.__data[0]=ne,i.bufferSubData(i.UNIFORM_BUFFER,Z+j,U.__data)):ne.isMatrix3?(U.__data[0]=ne.elements[0],U.__data[1]=ne.elements[1],U.__data[2]=ne.elements[2],U.__data[3]=0,U.__data[4]=ne.elements[3],U.__data[5]=ne.elements[4],U.__data[6]=ne.elements[5],U.__data[7]=0,U.__data[8]=ne.elements[6],U.__data[9]=ne.elements[7],U.__data[10]=ne.elements[8],U.__data[11]=0):(ne.toArray(U.__data,j),j+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(R,P,w,B){const z=R.value,A=P+"_"+w;if(B[A]===void 0)return typeof z=="number"||typeof z=="boolean"?B[A]=z:B[A]=z.clone(),!0;{const L=B[A];if(typeof z=="number"||typeof z=="boolean"){if(L!==z)return B[A]=z,!0}else if(L.equals(z)===!1)return L.copy(z),!0}return!1}function x(R){const P=R.uniforms;let w=0;const B=16;for(let A=0,L=P.length;A<L;A++){const S=Array.isArray(P[A])?P[A]:[P[A]];for(let b=0,U=S.length;b<U;b++){const Z=S[b],G=Array.isArray(Z.value)?Z.value:[Z.value];for(let j=0,te=G.length;j<te;j++){const ne=G[j],ce=_(ne),oe=w%B,Se=oe%ce.boundary,Ue=oe+Se;w+=Se,Ue!==0&&B-Ue<ce.storage&&(w+=B-Ue),Z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=ce.storage}}}const z=w%B;return z>0&&(w+=B-z),R.__size=w,R.__cache={},this}function _(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function m(R){const P=R.target;P.removeEventListener("dispose",m);const w=a.indexOf(P.__bindingPointIndex);a.splice(w,1),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function p(){for(const R in r)i.deleteBuffer(r[R]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}class Ox{constructor(e={}){const{canvas:t=hp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const R=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let B=!1;this._outputColorSpace=$t;let z=0,A=0,L=null,S=-1,b=null;const U=new Ht,Z=new Ht;let G=null;const j=new $e(0);let te=0,ne=t.width,ce=t.height,oe=1,Se=null,Ue=null;const be=new Ht(0,0,ne,ce),De=new Ht(0,0,ne,ce);let ot=!1;const de=new zc;let Me=!1,ke=!1;const Ce=new Gt,Re=new Gt,Fe=new O,q=new Ht,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function _t(){return L===null?oe:1}let H=n;function nn(T,$){return t.getContext(T,$)}try{const T={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wc}`),t.addEventListener("webglcontextlost",v,!1),t.addEventListener("webglcontextrestored",C,!1),t.addEventListener("webglcontextcreationerror",N,!1),H===null){const $="webgl2";if(H=nn($,T),H===null)throw nn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let vt,lt,Be,Ct,Ve,D,y,ee,fe,me,ue,Y,o,M,E,k,F,J,W,Q,le,he,et,V;function Ae(){vt=new Kg(H),vt.init(),he=new Dx(H,vt),lt=new Gg(H,vt,e,he),Be=new Px(H,vt),lt.reverseDepthBuffer&&f&&Be.buffers.depth.setReversed(!0),Ct=new Qg(H),Ve=new xx,D=new Lx(H,vt,Be,Ve,lt,he,Ct),y=new Wg(w),ee=new $g(w),fe=new s0(H),et=new Hg(H,fe),me=new jg(H,fe,Ct,et),ue=new t1(H,me,fe,Ct),W=new e1(H,lt,D),k=new Vg(Ve),Y=new gx(w,y,ee,vt,lt,et,k),o=new Nx(w,Ve),M=new vx,E=new Ex(vt),J=new Og(w,y,ee,Be,ue,g,c),F=new Rx(w,ue,lt),V=new Bx(H,Ct,lt,Be),Q=new Xg(H,vt,Ct),le=new Jg(H,vt,Ct),Ct.programs=Y.programs,w.capabilities=lt,w.extensions=vt,w.properties=Ve,w.renderLists=M,w.shadowMap=F,w.state=Be,w.info=Ct}Ae();const ie=new Ux(w,H);this.xr=ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ne,ce,!1))},this.getSize=function(T){return T.set(ne,ce)},this.setSize=function(T,$,re=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,ce=$,t.width=Math.floor(T*oe),t.height=Math.floor($*oe),re===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(ne*oe,ce*oe).floor()},this.setDrawingBufferSize=function(T,$,re){ne=T,ce=$,oe=re,t.width=Math.floor(T*re),t.height=Math.floor($*re),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(U)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,$,re,se){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,$,re,se),Be.viewport(U.copy(be).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,$,re,se){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,$,re,se),Be.scissor(Z.copy(De).multiplyScalar(oe).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){Be.setScissorTest(ot=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){Ue=T},this.getClearColor=function(T){return T.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,re=!0){let se=0;if(T){let K=!1;if(L!==null){const Te=L.texture.format;K=Te===Pc||Te===Cc||Te===Rc}if(K){const Te=L.texture.type,Ne=Te===Ri||Te===Er||Te===Us||Te===Fs||Te===Tc||Te===Ac,Xe=J.getClearColor(),Ge=J.getClearAlpha(),ht=Xe.r,ut=Xe.g,nt=Xe.b;Ne?(x[0]=ht,x[1]=ut,x[2]=nt,x[3]=Ge,H.clearBufferuiv(H.COLOR,0,x)):(_[0]=ht,_[1]=ut,_[2]=nt,_[3]=Ge,H.clearBufferiv(H.COLOR,0,_))}else se|=H.COLOR_BUFFER_BIT}$&&(se|=H.DEPTH_BUFFER_BIT),re&&(se|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",v,!1),t.removeEventListener("webglcontextrestored",C,!1),t.removeEventListener("webglcontextcreationerror",N,!1),J.dispose(),M.dispose(),E.dispose(),Ve.dispose(),y.dispose(),ee.dispose(),ue.dispose(),et.dispose(),V.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ye),ie.removeEventListener("sessionend",Ee),qe.stop()};function v(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const T=Ct.autoReset,$=F.enabled,re=F.autoUpdate,se=F.needsUpdate,K=F.type;Ae(),Ct.autoReset=T,F.enabled=$,F.autoUpdate=re,F.needsUpdate=se,F.type=K}function N(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function X(T){const $=T.target;$.removeEventListener("dispose",X),I($)}function I(T){ge(T),Ve.remove(T)}function ge(T){const $=Ve.get(T).programs;$!==void 0&&($.forEach(function(re){Y.releaseProgram(re)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,re,se,K,Te){$===null&&($=st);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Xe=Jt(T,$,re,se,K);Be.setMaterial(se,Ne);let Ge=re.index,ht=1;if(se.wireframe===!0){if(Ge=me.getWireframeAttribute(re),Ge===void 0)return;ht=2}const ut=re.drawRange,nt=re.attributes.position;let Pt=ut.start*ht,Ft=(ut.start+ut.count)*ht;Te!==null&&(Pt=Math.max(Pt,Te.start*ht),Ft=Math.min(Ft,(Te.start+Te.count)*ht)),Ge!==null?(Pt=Math.max(Pt,0),Ft=Math.min(Ft,Ge.count)):nt!=null&&(Pt=Math.max(Pt,0),Ft=Math.min(Ft,nt.count));const Qt=Ft-Pt;if(Qt<0||Qt===1/0)return;et.setup(K,se,Xe,re,Ge);let qt,It=Q;if(Ge!==null&&(qt=fe.get(Ge),It=le,It.setIndex(qt)),K.isMesh)se.wireframe===!0?(Be.setLineWidth(se.wireframeLinewidth*_t()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(K.isLine){let it=se.linewidth;it===void 0&&(it=1),Be.setLineWidth(it*_t()),K.isLineSegments?It.setMode(H.LINES):K.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else K.isPoints?It.setMode(H.POINTS):K.isSprite&&It.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Wa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))It.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const it=K._multiDrawStarts,un=K._multiDrawCounts,Nt=K._multiDrawCount,Zn=Ge?fe.get(Ge).bytesPerElement:1,Cr=Ve.get(se).currentProgram.getUniforms();for(let Tn=0;Tn<Nt;Tn++)Cr.setValue(H,"_gl_DrawID",Tn),It.render(it[Tn]/Zn,un[Tn])}else if(K.isInstancedMesh)It.renderInstances(Pt,Qt,K.count);else if(re.isInstancedBufferGeometry){const it=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,un=Math.min(re.instanceCount,it);It.renderInstances(Pt,Qt,un)}else It.render(Pt,Qt)};function pe(T,$,re){T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,jt(T,$,re),T.side=$i,T.needsUpdate=!0,jt(T,$,re),T.side=En):jt(T,$,re)}this.compile=function(T,$,re=null){re===null&&(re=T),p=E.get(re),p.init($),P.push(p),re.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),T!==re&&T.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const se=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Te=K.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){const Xe=Te[Ne];pe(Xe,re,K),se.add(Xe)}else pe(Te,re,K),se.add(Te)}),p=P.pop(),se},this.compileAsync=function(T,$,re=null){const se=this.compile(T,$,re);return new Promise(K=>{function Te(){if(se.forEach(function(Ne){Ve.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){K(T);return}setTimeout(Te,10)}vt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ve=null;function Pe(T){ve&&ve(T)}function ye(){qe.stop()}function Ee(){qe.start()}const qe=new Sh;qe.setAnimationLoop(Pe),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(T){ve=T,ie.setAnimationLoop(T),T===null?qe.stop():qe.start()},ie.addEventListener("sessionstart",ye),ie.addEventListener("sessionend",Ee),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera($),$=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,$,L),p=E.get(T,P.length),p.init($),P.push(p),Re.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),de.setFromProjectionMatrix(Re),ke=this.localClippingEnabled,Me=k.init(this.clippingPlanes,ke),m=M.get(T,R.length),m.init(),R.push(m),ie.enabled===!0&&ie.isPresenting===!0){const Te=w.xr.getDepthSensingMesh();Te!==null&&dt(Te,$,-1/0,w.sortObjects)}dt(T,$,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(Se,Ue),wt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,wt&&J.addToRenderList(m,T),this.info.render.frame++,Me===!0&&k.beginShadows();const re=p.state.shadowsArray;F.render(re,T,$),Me===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=m.opaque,K=m.transmissive;if(p.setupLights(),$.isArrayCamera){const Te=$.cameras;if(K.length>0)for(let Ne=0,Xe=Te.length;Ne<Xe;Ne++){const Ge=Te[Ne];He(se,K,T,Ge)}wt&&J.render(T);for(let Ne=0,Xe=Te.length;Ne<Xe;Ne++){const Ge=Te[Ne];Ie(m,T,Ge,Ge.viewport)}}else K.length>0&&He(se,K,T,$),wt&&J.render(T),Ie(m,T,$);L!==null&&A===0&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(w,T,$),et.resetDefaultState(),S=-1,b=null,P.pop(),P.length>0?(p=P[P.length-1],Me===!0&&k.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function dt(T,$,re,se){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||de.intersectsSprite(T)){se&&q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);const Ne=ue.update(T),Xe=T.material;Xe.visible&&m.push(T,Ne,Xe,re,q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||de.intersectsObject(T))){const Ne=ue.update(T),Xe=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),q.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),q.copy(Ne.boundingSphere.center)),q.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Xe)){const Ge=Ne.groups;for(let ht=0,ut=Ge.length;ht<ut;ht++){const nt=Ge[ht],Pt=Xe[nt.materialIndex];Pt&&Pt.visible&&m.push(T,Ne,Pt,re,q.z,nt)}}else Xe.visible&&m.push(T,Ne,Xe,re,q.z,null)}}const Te=T.children;for(let Ne=0,Xe=Te.length;Ne<Xe;Ne++)dt(Te[Ne],$,re,se)}function Ie(T,$,re,se){const K=T.opaque,Te=T.transmissive,Ne=T.transparent;p.setupLightsView(re),Me===!0&&k.setGlobalState(w.clippingPlanes,re),se&&Be.viewport(U.copy(se)),K.length>0&&tt(K,$,re),Te.length>0&&tt(Te,$,re),Ne.length>0&&tt(Ne,$,re),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function He(T,$,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Tr(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?qs:Ri,minFilter:mr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const Te=p.state.transmissionRenderTarget[se.id],Ne=se.viewport||U;Te.setSize(Ne.z*w.transmissionResolutionScale,Ne.w*w.transmissionResolutionScale);const Xe=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(j),te=w.getClearAlpha(),te<1&&w.setClearColor(16777215,.5),w.clear(),wt&&J.render(re);const Ge=w.toneMapping;w.toneMapping=Yi;const ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),Me===!0&&k.setGlobalState(w.clippingPlanes,se),tt(T,re,se),D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let nt=0,Pt=$.length;nt<Pt;nt++){const Ft=$[nt],Qt=Ft.object,qt=Ft.geometry,It=Ft.material,it=Ft.group;if(It.side===En&&Qt.layers.test(se.layers)){const un=It.side;It.side=Sn,It.needsUpdate=!0,ct(Qt,re,se,qt,It,it),It.side=un,It.needsUpdate=!0,ut=!0}}ut===!0&&(D.updateMultisampleRenderTarget(Te),D.updateRenderTargetMipmap(Te))}w.setRenderTarget(Xe),w.setClearColor(j,te),ht!==void 0&&(se.viewport=ht),w.toneMapping=Ge}function tt(T,$,re){const se=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Te=T.length;K<Te;K++){const Ne=T[K],Xe=Ne.object,Ge=Ne.geometry,ht=Ne.group;let ut=Ne.material;ut.allowOverride===!0&&se!==null&&(ut=se),Xe.layers.test(re.layers)&&ct(Xe,$,re,Ge,ut,ht)}}function ct(T,$,re,se,K,Te){T.onBeforeRender(w,$,re,se,K,Te),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(w,$,re,se,T,Te),K.transparent===!0&&K.side===En&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,w.renderBufferDirect(re,$,se,K,T,Te),K.side=$i,K.needsUpdate=!0,w.renderBufferDirect(re,$,se,K,T,Te),K.side=En):w.renderBufferDirect(re,$,se,K,T,Te),T.onAfterRender(w,$,re,se,K,Te)}function jt(T,$,re){$.isScene!==!0&&($=st);const se=Ve.get(T),K=p.state.lights,Te=p.state.shadowsArray,Ne=K.state.version,Xe=Y.getParameters(T,K.state,Te,$,re),Ge=Y.getProgramCacheKey(Xe);let ht=se.programs;se.environment=T.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(T.isMeshStandardMaterial?ee:y).get(T.envMap||se.environment),se.envMapRotation=se.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,ht===void 0&&(T.addEventListener("dispose",X),ht=new Map,se.programs=ht);let ut=ht.get(Ge);if(ut!==void 0){if(se.currentProgram===ut&&se.lightsStateVersion===Ne)return Tt(T,Xe),ut}else Xe.uniforms=Y.getUniforms(T),T.onBeforeCompile(Xe,w),ut=Y.acquireProgram(Xe,Ge),ht.set(Ge,ut),se.uniforms=Xe.uniforms;const nt=se.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(nt.clippingPlanes=k.uniform),Tt(T,Xe),se.needsLights=Ut(T),se.lightsStateVersion=Ne,se.needsLights&&(nt.ambientLightColor.value=K.state.ambient,nt.lightProbe.value=K.state.probe,nt.directionalLights.value=K.state.directional,nt.directionalLightShadows.value=K.state.directionalShadow,nt.spotLights.value=K.state.spot,nt.spotLightShadows.value=K.state.spotShadow,nt.rectAreaLights.value=K.state.rectArea,nt.ltc_1.value=K.state.rectAreaLTC1,nt.ltc_2.value=K.state.rectAreaLTC2,nt.pointLights.value=K.state.point,nt.pointLightShadows.value=K.state.pointShadow,nt.hemisphereLights.value=K.state.hemi,nt.directionalShadowMap.value=K.state.directionalShadowMap,nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,nt.spotShadowMap.value=K.state.spotShadowMap,nt.spotLightMatrix.value=K.state.spotLightMatrix,nt.spotLightMap.value=K.state.spotLightMap,nt.pointShadowMap.value=K.state.pointShadowMap,nt.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=ut,se.uniformsList=null,ut}function hn(T){if(T.uniformsList===null){const $=T.currentProgram.getUniforms();T.uniformsList=Za.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Tt(T,$){const re=Ve.get(T);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Jt(T,$,re,se,K){$.isScene!==!0&&($=st),D.resetTextureUnits();const Te=$.fog,Ne=se.isMeshStandardMaterial?$.environment:null,Xe=L===null?w.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:cs,Ge=(se.isMeshStandardMaterial?ee:y).get(se.envMap||Ne),ht=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ut=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),nt=!!re.morphAttributes.position,Pt=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color;let Qt=Yi;se.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Qt=w.toneMapping);const qt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,It=qt!==void 0?qt.length:0,it=Ve.get(se),un=p.state.lights;if(Me===!0&&(ke===!0||T!==b)){const vn=T===b&&se.id===S;k.setState(se,T,vn)}let Nt=!1;se.version===it.__version?(it.needsLights&&it.lightsStateVersion!==un.state.version||it.outputColorSpace!==Xe||K.isBatchedMesh&&it.batching===!1||!K.isBatchedMesh&&it.batching===!0||K.isBatchedMesh&&it.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&it.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&it.instancing===!1||!K.isInstancedMesh&&it.instancing===!0||K.isSkinnedMesh&&it.skinning===!1||!K.isSkinnedMesh&&it.skinning===!0||K.isInstancedMesh&&it.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&it.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&it.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&it.instancingMorph===!1&&K.morphTexture!==null||it.envMap!==Ge||se.fog===!0&&it.fog!==Te||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==k.numPlanes||it.numIntersection!==k.numIntersection)||it.vertexAlphas!==ht||it.vertexTangents!==ut||it.morphTargets!==nt||it.morphNormals!==Pt||it.morphColors!==Ft||it.toneMapping!==Qt||it.morphTargetsCount!==It)&&(Nt=!0):(Nt=!0,it.__version=se.version);let Zn=it.currentProgram;Nt===!0&&(Zn=jt(se,$,K));let Cr=!1,Tn=!1,xs=!1;const Yt=Zn.getUniforms(),Un=it.uniforms;if(Be.useProgram(Zn.program)&&(Cr=!0,Tn=!0,xs=!0),se.id!==S&&(S=se.id,Tn=!0),Cr||b!==T){Be.buffers.depth.getReversed()?(Ce.copy(T.projectionMatrix),pp(Ce),mp(Ce),Yt.setValue(H,"projectionMatrix",Ce)):Yt.setValue(H,"projectionMatrix",T.projectionMatrix),Yt.setValue(H,"viewMatrix",T.matrixWorldInverse);const Mn=Yt.map.cameraPosition;Mn!==void 0&&Mn.setValue(H,Fe.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&Yt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Yt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Tn=!0,xs=!0)}if(K.isSkinnedMesh){Yt.setOptional(H,K,"bindMatrix"),Yt.setOptional(H,K,"bindMatrixInverse");const vn=K.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Yt.setValue(H,"boneTexture",vn.boneTexture,D))}K.isBatchedMesh&&(Yt.setOptional(H,K,"batchingTexture"),Yt.setValue(H,"batchingTexture",K._matricesTexture,D),Yt.setOptional(H,K,"batchingIdTexture"),Yt.setValue(H,"batchingIdTexture",K._indirectTexture,D),Yt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Yt.setValue(H,"batchingColorTexture",K._colorsTexture,D));const Fn=re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&W.update(K,re,Zn),(Tn||it.receiveShadow!==K.receiveShadow)&&(it.receiveShadow=K.receiveShadow,Yt.setValue(H,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Un.envMap.value=Ge,Un.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(Un.envMapIntensity.value=$.environmentIntensity),Tn&&(Yt.setValue(H,"toneMappingExposure",w.toneMappingExposure),it.needsLights&&rn(Un,xs),Te&&se.fog===!0&&o.refreshFogUniforms(Un,Te),o.refreshMaterialUniforms(Un,se,oe,ce,p.state.transmissionRenderTarget[T.id]),Za.upload(H,hn(it),Un,D)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Za.upload(H,hn(it),Un,D),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Yt.setValue(H,"center",K.center),Yt.setValue(H,"modelViewMatrix",K.modelViewMatrix),Yt.setValue(H,"normalMatrix",K.normalMatrix),Yt.setValue(H,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const vn=se.uniformsGroups;for(let Mn=0,_o=vn.length;Mn<_o;Mn++){const er=vn[Mn];V.update(er,Zn),V.bind(er,Zn)}}return Zn}function rn(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function Ut(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,$,re){const se=Ve.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=$,Ve.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:re,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){const re=Ve.get(T);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0};const Wt=H.createFramebuffer();this.setRenderTarget=function(T,$=0,re=0){L=T,z=$,A=re;let se=!0,K=null,Te=!1,Ne=!1;if(T){const Ge=Ve.get(T);if(Ge.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(H.FRAMEBUFFER,null),se=!1;else if(Ge.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Ge.__hasExternalTextures)D.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const nt=T.depthTexture;if(Ge.__boundDepthTexture!==nt){if(nt!==null&&Ve.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const ht=T.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Ne=!0);const ut=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ut[$])?K=ut[$][re]:K=ut[$],Te=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?K=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(ut)?K=ut[re]:K=ut,U.copy(T.viewport),Z.copy(T.scissor),G=T.scissorTest}else U.copy(be).multiplyScalar(oe).floor(),Z.copy(De).multiplyScalar(oe).floor(),G=ot;if(re!==0&&(K=Wt),Be.bindFramebuffer(H.FRAMEBUFFER,K)&&se&&Be.drawBuffers(T,K),Be.viewport(U),Be.scissor(Z),Be.setScissorTest(G),Te){const Ge=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,re)}else if(Ne){const Ge=Ve.get(T.texture),ht=$;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.__webglTexture,re,ht)}else if(T!==null&&re!==0){const Ge=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ge.__webglTexture,re)}S=-1},this.readRenderTargetPixels=function(T,$,re,se,K,Te,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe){Be.bindFramebuffer(H.FRAMEBUFFER,Xe);try{const Ge=T.texture,ht=Ge.format,ut=Ge.type;if(!lt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-se&&re>=0&&re<=T.height-K&&H.readPixels($,re,se,K,he.convert(ht),he.convert(ut),Te)}finally{const Ge=L!==null?Ve.get(L).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,$,re,se,K,Te,Ne){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe)if($>=0&&$<=T.width-se&&re>=0&&re<=T.height-K){Be.bindFramebuffer(H.FRAMEBUFFER,Xe);const Ge=T.texture,ht=Ge.format,ut=Ge.type;if(!lt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),H.readPixels($,re,se,K,he.convert(ht),he.convert(ut),0);const Pt=L!==null?Ve.get(L).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,Pt);const Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await fp(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.deleteBuffer(nt),H.deleteSync(Ft),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,re=0){const se=Math.pow(2,-re),K=Math.floor(T.image.width*se),Te=Math.floor(T.image.height*se),Ne=$!==null?$.x:0,Xe=$!==null?$.y:0;D.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Ne,Xe,K,Te),Be.unbindTexture()};const oi=H.createFramebuffer(),Rr=H.createFramebuffer();this.copyTextureToTexture=function(T,$,re=null,se=null,K=0,Te=null){Te===null&&(K!==0?(Wa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let Ne,Xe,Ge,ht,ut,nt,Pt,Ft,Qt;const qt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(re!==null)Ne=re.max.x-re.min.x,Xe=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,ht=re.min.x,ut=re.min.y,nt=re.isBox3?re.min.z:0;else{const Fn=Math.pow(2,-K);Ne=Math.floor(qt.width*Fn),Xe=Math.floor(qt.height*Fn),T.isDataArrayTexture?Ge=qt.depth:T.isData3DTexture?Ge=Math.floor(qt.depth*Fn):Ge=1,ht=0,ut=0,nt=0}se!==null?(Pt=se.x,Ft=se.y,Qt=se.z):(Pt=0,Ft=0,Qt=0);const It=he.convert($.format),it=he.convert($.type);let un;$.isData3DTexture?(D.setTexture3D($,0),un=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),un=H.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),un=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const Nt=H.getParameter(H.UNPACK_ROW_LENGTH),Zn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Cr=H.getParameter(H.UNPACK_SKIP_PIXELS),Tn=H.getParameter(H.UNPACK_SKIP_ROWS),xs=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,qt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ht),H.pixelStorei(H.UNPACK_SKIP_ROWS,ut),H.pixelStorei(H.UNPACK_SKIP_IMAGES,nt);const Yt=T.isDataArrayTexture||T.isData3DTexture,Un=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){const Fn=Ve.get(T),vn=Ve.get($),Mn=Ve.get(Fn.__renderTarget),_o=Ve.get(vn.__renderTarget);Be.bindFramebuffer(H.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let er=0;er<Ge;er++)Yt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,K,nt+er),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get($).__webglTexture,Te,Qt+er)),H.blitFramebuffer(ht,ut,Ne,Xe,Pt,Ft,Ne,Xe,H.DEPTH_BUFFER_BIT,H.NEAREST);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ve.has(T)){const Fn=Ve.get(T),vn=Ve.get($);Be.bindFramebuffer(H.READ_FRAMEBUFFER,oi),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rr);for(let Mn=0;Mn<Ge;Mn++)Yt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fn.__webglTexture,K,nt+Mn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fn.__webglTexture,K),Un?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,Te,Qt+Mn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,Te),K!==0?H.blitFramebuffer(ht,ut,Ne,Xe,Pt,Ft,Ne,Xe,H.COLOR_BUFFER_BIT,H.NEAREST):Un?H.copyTexSubImage3D(un,Te,Pt,Ft,Qt+Mn,ht,ut,Ne,Xe):H.copyTexSubImage2D(un,Te,Pt,Ft,ht,ut,Ne,Xe);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Un?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(un,Te,Pt,Ft,Qt,Ne,Xe,Ge,It,it,qt.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(un,Te,Pt,Ft,Qt,Ne,Xe,Ge,It,qt.data):H.texSubImage3D(un,Te,Pt,Ft,Qt,Ne,Xe,Ge,It,it,qt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,Pt,Ft,Ne,Xe,It,it,qt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,Pt,Ft,qt.width,qt.height,It,qt.data):H.texSubImage2D(H.TEXTURE_2D,Te,Pt,Ft,Ne,Xe,It,it,qt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Cr),H.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,xs),Te===0&&$.generateMipmaps&&H.generateMipmap(un),Be.unbindTexture()},this.copyTextureToTexture3D=function(T,$,re=null,se=null,K=0){return Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,$,re,se,K)},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Be.unbindTexture()},this.resetState=function(){z=0,A=0,L=null,Be.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}function gu(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ye(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function Ke(i,e,t,n,r=.08){for(let s=0;s<16;s++){const a=n()*e,l=n()*t,c=24+n()*(Math.min(e,t)*.28),d=i.createRadialGradient(a,l,2,a,l,c),u=n()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const a=n()*e,l=n()*t,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,i.fillRect(a,l,c,c)}}function je(i,e=1,t=1,n=!1){const r=new Sr(i);return r.colorSpace=$t,r.wrapS=n?ti:zs,r.wrapT=n?ti:zs,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function or(i,e,t,n,r,s){const a=Math.floor(t*.68);i.fillStyle=n,i.fillRect(0,a,e,t-a);const l=16;for(let c=0;c<e;c+=l)i.fillStyle=r,i.fillRect(c,a,2,t-a),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,a,2,t-a);i.fillStyle=s,i.fillRect(0,a-8,e,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,a+2,e,3),i.fillRect(0,a-9,e,2),i.fillStyle="#6B4C30",i.fillRect(0,t-22,e,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,t-23,e,2)}function Hx(){const i=gu(4219),e=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#8E3B2E",o.fillRect(0,0,256,256);const M=8,E=256/M;for(let k=0;k<M;k++){const F=(i()-.5)*18;o.fillStyle=`rgb(${142+F}, ${59+F*.45}, ${46+F*.35})`,o.fillRect(k*E,0,E-1,256),o.strokeStyle="rgba(54, 18, 12, 0.24)",o.lineWidth=1.1;for(let J=0;J<6;J++){const W=k*E+3+i()*(E-6);o.beginPath(),o.moveTo(W,0),o.bezierCurveTo(W+(i()-.5)*4,85,W+(i()-.5)*4,170,W,256),o.stroke()}o.fillStyle="rgba(42, 16, 12, 0.55)",o.fillRect(k*E+E-2,0,2,256)}return Ke(o,256,256,i,.08),je(Y,2,1)})(),t=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#C9BCA6",o.fillRect(0,0,256,256);for(let M=0;M<28;M++){const E=i()*256,k=i()*256,F=16+i()*48,J=o.createRadialGradient(E,k,2,E,k,F);J.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),J.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=J,o.fillRect(0,0,256,256)}o.strokeStyle="rgba(84, 68, 52, 0.36)",o.lineWidth=1.1;for(let M=0;M<6;M++){let E=i()*256,k=i()*200;o.beginPath(),o.moveTo(E,k);for(let F=0;F<5;F++)E+=(i()-.5)*22,k+=8+i()*16,o.lineTo(E,k);o.stroke()}return o.fillStyle="#735C44",o.fillRect(0,236,256,20),Ke(o,256,256,i,.11),je(Y,2,1)})(),n=(()=>{const[Y,o]=Ye(256,256),M=o.createLinearGradient(0,0,0,256);return M.addColorStop(0,"#F0E4CE"),M.addColorStop(1,"#E2D2B4"),o.fillStyle=M,o.fillRect(0,0,256,256),o.fillStyle="#7D5C3C",o.fillRect(0,230,256,26),o.fillStyle="rgba(46, 30, 16, 0.4)",o.fillRect(0,229,256,2),Ke(o,256,256,i,.08),je(Y,2,1)})(),r=(()=>{const[Y,o]=Ye(512,512);o.fillStyle="#8F7B64",o.fillRect(0,0,512,512);const M=10,E=512/M;for(let k=0;k<M;k++){const F=k*E,J=(i()-.5)*18;o.fillStyle=`rgb(${142+J}, ${122+J*.8}, ${98+J*.6})`,o.fillRect(0,F,512,E-1),o.fillStyle="rgba(54, 42, 30, 0.5)",o.fillRect(0,F+E-2,512,2)}for(let k=0;k<36;k++){const F=i()*512,J=i()*512,W=18+i()*52,Q=o.createRadialGradient(F,J,2,F,J,W);Q.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Q.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Q,o.fillRect(0,0,512,512)}return Ke(o,512,512,i,.1),je(Y,2,2)})(),s=(()=>{const[Y,o]=Ye(256,128);o.fillStyle="#7C8E6E",o.fillRect(0,0,256,128);for(let M=0;M<3;M++){const E=10+M*82;o.fillStyle="#6B7D5E",o.fillRect(E,14,72,98),o.strokeStyle="#DFC89E",o.lineWidth=3,o.strokeRect(E+4,18,64,90),o.fillStyle="#D4A14E",o.beginPath(),o.moveTo(E+36,52),o.lineTo(E+44,63),o.lineTo(E+36,74),o.lineTo(E+28,63),o.closePath(),o.fill(),o.fillStyle="#523620",o.beginPath(),o.arc(E+60,62,4,0,Math.PI*2),o.fill()}return Ke(o,256,128,i,.08),je(Y,1,1,!0)})(),a=(()=>{const[Y,o]=Ye(256,128);o.fillStyle="#5B3E26",o.fillRect(0,0,256,128);const M=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let E=0;E<2;E++){const k=E===0?58:118;o.fillStyle="#7A5434",o.fillRect(6,k,244,8);let F=12;for(;F<236;){const J=10+Math.floor(i()*11),W=32+Math.floor(i()*16);o.fillStyle=M[Math.floor(i()*M.length)],o.fillRect(F,k-W,J-1,W),o.strokeStyle="rgba(34, 22, 12, 0.5)",o.strokeRect(F,k-W,J-1,W),F+=J+1}}return Ke(o,256,128,i,.07),je(Y,1,1,!0)})(),l=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#F0E5CE",o.fillRect(0,0,256,256);const M=32;for(let E=0;E<256;E+=M){o.fillStyle="rgba(132, 149, 108, 0.26)",o.fillRect(E+4,0,12,176),o.fillStyle="rgba(196, 152, 86, 0.24)",o.fillRect(E+19,0,4,176);for(let k=18;k<168;k+=36)o.strokeStyle="rgba(92, 110, 68, 0.58)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E+26,k+12),o.quadraticCurveTo(E+29,k,E+26,k-10),o.stroke(),o.fillStyle="rgba(104, 124, 74, 0.62)",o.beginPath(),o.ellipse(E+23,k+2,3.2,1.8,-.5,0,Math.PI*2),o.ellipse(E+29,k-3,3.2,1.8,.5,0,Math.PI*2),o.fill(),o.fillStyle="rgba(162, 68, 52, 0.72)",o.beginPath(),o.arc(E+26,k-10,2.2,0,Math.PI*2),o.fill()}return or(o,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Ke(o,256,256,i,.07),je(Y,2,1)})(),c=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#EFE4CF",o.fillRect(0,0,256,256),o.strokeStyle="rgba(108, 132, 148, 0.22)",o.lineWidth=1.4;for(let k=-256;k<512;k+=42)o.beginPath(),o.moveTo(k,0),o.lineTo(k+176,176),o.moveTo(k+176,0),o.lineTo(k,176),o.stroke();const M=6,E=4;for(let k=0;k<E;k++)for(let F=0;F<M;F++){const J=(F+k%2*.5)*(256/M),W=20+k*40;o.fillStyle="rgba(112, 130, 84, 0.65)",o.beginPath(),o.ellipse(J-6,W+4,5,2.5,-.5,0,Math.PI*2),o.ellipse(J+6,W+4,5,2.5,.5,0,Math.PI*2),o.fill();const Q=(k+F)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";o.fillStyle=Q;for(let le=0;le<5;le++){const he=le/5*Math.PI*2;o.beginPath(),o.arc(J+Math.cos(he)*4.2,W+Math.sin(he)*4.2,2.8,0,Math.PI*2),o.fill()}o.fillStyle="#D8A852",o.beginPath(),o.arc(J,W,2.4,0,Math.PI*2),o.fill()}return or(o,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Ke(o,256,256,i,.07),je(Y,2,1)})(),d=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#B89266",o.fillRect(0,0,256,256);const M=8,E=256/M;for(let k=0;k<M;k++){const F=(i()-.5)*22;o.fillStyle=`rgb(${182+F}, ${144+F*.8}, ${100+F*.6})`,o.fillRect(k*E,0,E-1,256),o.strokeStyle="rgba(72, 46, 22, 0.25)",o.lineWidth=1.1;for(let J=0;J<6;J++){const W=k*E+4+i()*(E-8);o.beginPath(),o.moveTo(W,0),o.quadraticCurveTo(W+(i()-.5)*5,128,W,256),o.stroke()}i()>.5&&(o.fillStyle="rgba(74, 46, 22, 0.38)",o.beginPath(),o.ellipse(k*E+E*.5,40+i()*170,3.5,6,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(54, 34, 16, 0.52)",o.fillRect(k*E+E-2,0,2,256)}return o.fillStyle="#624328",o.fillRect(0,232,256,24),Ke(o,256,256,i,.08),je(Y,2,1)})(),u=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#ECDDC2",o.fillRect(0,0,256,256);for(let M=16;M<170;M+=32)for(let E=16;E<256;E+=32)o.strokeStyle="rgba(154, 114, 62, 0.38)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E,M-10),o.lineTo(E+10,M),o.lineTo(E,M+10),o.lineTo(E-10,M),o.closePath(),o.stroke(),o.fillStyle="rgba(148, 72, 54, 0.45)",o.beginPath(),o.arc(E,M,2.5,0,Math.PI*2),o.fill();return or(o,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Ke(o,256,256,i,.07),je(Y,2,1)})(),h=(()=>{const[Y,o]=Ye(512,512);o.fillStyle="#B48A5E",o.fillRect(0,0,512,512);const M=10,E=512/M;for(let k=0;k<M;k++){const F=k*E,J=(i()-.5)*20;o.fillStyle=`rgb(${178+J}, ${136+J*.8}, ${92+J*.6})`,o.fillRect(0,F,512,E-1);const W=60+i()*390;o.fillStyle="rgba(62, 38, 18, 0.48)",o.fillRect(W,F,2,E),o.strokeStyle="rgba(84, 54, 28, 0.2)",o.lineWidth=1.2;for(let Q=0;Q<5;Q++){const le=F+6+i()*(E-12);o.beginPath(),o.moveTo(0,le),o.quadraticCurveTo(256,le+(i()-.5)*6,512,le),o.stroke()}i()>.55&&(o.fillStyle="rgba(82, 50, 24, 0.36)",o.beginPath(),o.ellipse(40+i()*430,F+E*.5,6,3,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(58, 36, 18, 0.5)",o.fillRect(0,F+E-2,512,2)}return Ke(o,512,512,i,.08),je(Y,3,2)})();function f(Y){return(Y+34)/68*1024}function g(Y){return(Y+29)/58*1024}function x(Y){const[o,M]=Ye(1024,1024),E=gu(Y?9921:7713);M.fillStyle=Y?"#E4ECF0":"#6E804B",M.fillRect(0,0,1024,1024);for(let F=0;F<120;F++){const J=E()*1024,W=E()*1024,Q=45+E()*135,le=M.createRadialGradient(J,W,4,J,W,Q);if(Y){const he=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];le.addColorStop(0,he[Math.floor(E()*he.length)])}else{const he=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];le.addColorStop(0,he[Math.floor(E()*he.length)])}le.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=le,M.fillRect(0,0,1024,1024)}function k(F,J,W,Q,le=.92){M.save(),M.translate(f(F),g(J)),M.scale(1,Q/W*(68/58));const he=W/68*1024,et=M.createRadialGradient(0,0,he*.38,0,0,he);Y?(et.addColorStop(0,`rgba(206, 212, 214, ${le})`),et.addColorStop(.72,`rgba(216, 222, 226, ${le*.72})`),et.addColorStop(1,"rgba(216, 222, 226, 0)")):(et.addColorStop(0,`rgba(192, 170, 138, ${le})`),et.addColorStop(.7,`rgba(182, 160, 128, ${le*.74})`),et.addColorStop(1,"rgba(182, 160, 128, 0)")),M.fillStyle=et,M.beginPath(),M.arc(0,0,he,0,Math.PI*2),M.fill(),M.restore()}k(.4,5.1,8.8,3.6,.95),k(.3,9.8,3.2,4.4,.85),k(-8.6,1,3.2,6.2,.92),k(-6.2,4.8,3.8,2.8,.85);for(let F=0;F<650;F++){const J=-10.5+E()*20.5,W=-2.5+E()*12;if(!(W>2.4&&W<8.4&&J>-8.5&&J<8.2||J>-10.8&&J<-6.4&&W>-3.5&&W<6.5))continue;const le=f(J),he=g(W),et=1+E()*2.2;M.fillStyle=Y?E()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":E()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",M.beginPath(),M.ellipse(le,he,et,et*.72,E()*Math.PI,0,Math.PI*2),M.fill()}for(let F=0;F<720;F++){const J=E()*1024,W=E()*1024;if(Y)M.strokeStyle="rgba(148, 146, 138, 0.28)",M.lineWidth=1,M.beginPath(),M.moveTo(J,W),M.lineTo(J+(E()-.5)*4,W-3-E()*4),M.stroke();else if(M.strokeStyle=E()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",M.lineWidth=1.3,M.beginPath(),M.moveTo(J,W),M.lineTo(J+(E()-.5)*5,W-4-E()*6),M.stroke(),E()>.9){const Q=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(E()*4)];M.fillStyle=Q,M.beginPath(),M.arc(J,W-5,1.8,0,Math.PI*2),M.fill()}}return Ke(M,1024,1024,E,Y?.05:.07),je(o,1,1,!0)}const _=x(!1),m=x(!0),p=(()=>{const[Y,o]=Ye(256,128);o.fillStyle="#534F47",o.fillRect(0,0,256,128);for(let M=0;M<3;M++){let E=M%2*-18;for(;E<256;){const k=28+i()*26,F=36+(i()-.5)*6,J=M*42+3,W=110+Math.floor((i()-.5)*34);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(E+2,J,k-4,F,6),o.fill(),o.strokeStyle="rgba(38, 34, 28, 0.55)",o.lineWidth=2,o.stroke(),E+=k}}return Ke(o,256,128,i,.07),je(Y,4,1)})(),R=(()=>{const[Y,o]=Ye(256,128),M=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],E=256/16;for(let k=0;k<16;k++)o.fillStyle=M[k%M.length],o.fillRect(k*E,0,E+1,128);for(let k=0;k<128;k+=4)o.fillStyle=k%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",o.fillRect(0,k,256,2);return Ke(o,256,128,i,.07),je(Y,1,1)})(),P=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#966A42",o.fillRect(0,0,256,256);for(let M=0;M<42;M++){o.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",o.lineWidth=1.5;const E=i()*256;o.beginPath(),o.moveTo(0,E),o.quadraticCurveTo(128,E+(i()-.5)*10,256,E),o.stroke()}return Ke(o,256,256,i,.08),je(Y,1,1)})(),w=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#5F422A",o.fillRect(0,0,256,256);for(let M=0;M<36;M++){o.strokeStyle="rgba(28, 16, 8, 0.32)",o.lineWidth=1.6;const E=i()*256;o.beginPath(),o.moveTo(0,E),o.lineTo(256,E+(i()-.5)*6),o.stroke()}return Ke(o,256,256,i,.08),je(Y,1,1)})(),B=(()=>{const[Y,o]=Ye(256,256),M=8,E=256/M,k=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let F=0;F<M;F++)for(let J=0;J<M;J++)o.fillStyle=(J+F)%2===0?k[0]:k[(J+F*2)%2===0?1:3],(J*3+F)%5===0&&(o.fillStyle=k[2]),o.fillRect(J*E,F*E,E,E),o.strokeStyle="rgba(65, 36, 24, 0.28)",o.strokeRect(J*E,F*E,E,E);return Ke(o,256,256,i,.07),je(Y,1,1)})(),z=(()=>{const[Y,o]=Ye(128,128);o.fillStyle="#F5EBDA",o.fillRect(0,0,128,128),o.fillStyle="rgba(168, 66, 52, 0.65)";for(let M=0;M<128;M+=16)o.fillRect(M,0,8,128),o.fillRect(0,M,128,8);return Ke(o,128,128,i,.06),je(Y,1,1)})(),A=(()=>{const[Y,o]=Ye(128,256);o.fillStyle="#EAE4D8",o.fillRect(0,0,128,256);for(let M=0;M<48;M++){const E=i()*256,k=i()*110,F=10+i()*28;o.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",o.fillRect(k,E,F,2+i()*3)}return Ke(o,128,256,i,.06),je(Y,1,2)})(),L=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#6A7D43",o.fillRect(0,0,256,256);const M=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(i()*M.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return Ke(o,256,256,i,.08),je(Y,1,1)})(),S=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#CFD9DD",o.fillRect(0,0,256,256);const M=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let E=0;E<200;E++)o.fillStyle=M[Math.floor(i()*M.length)],o.beginPath(),o.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),o.fill();return Ke(o,256,256,i,.06),je(Y,1,1)})(),b=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#364A34",o.fillRect(0,0,256,256);const M=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(i()*M.length)],o.beginPath(),o.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),o.fill();return Ke(o,256,256,i,.07),je(Y,1,1)})(),U=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#4B5E52",o.fillRect(0,0,256,256);const M=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(i()*M.length)],o.beginPath(),o.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),o.fill();return Ke(o,256,256,i,.06),je(Y,1,1)})(),Z=(()=>{const[Y,o]=Ye(128,128);return o.fillStyle="#333438",o.fillRect(0,0,128,128),Ke(o,128,128,i,.12),je(Y,1,1)})(),G=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#4B3E35",o.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32;for(let k=0;k<8;k++){const F=k*32+M%2*16-16,J=(i()-.5)*18;o.fillStyle=`rgb(${78+J}, ${64+J*.8}, ${55+J*.7})`,o.fillRect(F,E,30,30),o.strokeStyle="rgba(26, 20, 16, 0.52)",o.strokeRect(F,E,30,30)}}return Ke(o,256,256,i,.08),je(Y,2,2)})(),j=(()=>{const[Y,o]=Ye(256,256);return o.fillStyle="#E6EEF2",o.fillRect(0,0,256,256),Ke(o,256,256,i,.06),je(Y,1,1)})(),te=(()=>{const[Y,o]=Ye(128,128);return o.fillStyle="#B89468",o.fillRect(0,0,128,128),o.fillStyle="#9C7A52",o.fillRect(0,58,128,12),o.strokeStyle="rgba(66, 46, 24, 0.48)",o.lineWidth=3,o.strokeRect(2,2,124,124),Ke(o,128,128,i,.1),je(Y,1,1)})(),ne=(()=>{const[Y,o]=Ye(128,96);return o.fillStyle="#D9E4E8",o.fillRect(0,0,128,54),o.fillStyle="#849A5C",o.fillRect(0,54,128,42),o.fillStyle="#963C2E",o.fillRect(46,42,34,24),o.fillStyle="#4A3C32",o.beginPath(),o.moveTo(40,44),o.lineTo(63,26),o.lineTo(86,44),o.fill(),o.fillStyle="#F2E8D5",o.fillRect(58,50,8,8),Ke(o,128,96,i,.08),je(Y,1,1,!0)})(),ce=(()=>{const[Y,o]=Ye(128,128),M=o.createRadialGradient(64,64,6,64,64,58);M.addColorStop(0,"rgba(28, 18, 10, 0.52)"),M.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),M.addColorStop(1,"rgba(28, 18, 10, 0)"),o.fillStyle=M,o.fillRect(0,0,128,128);const E=new Sr(Y);return E.colorSpace=$t,E})(),oe=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#8FA07F",o.fillRect(0,0,256,256),o.strokeStyle="#53432E",o.lineWidth=6,o.strokeRect(18,18,220,220),o.fillStyle="#D5B57B",o.fillRect(28,28,200,200),o.strokeStyle="#6E7F5E",o.lineWidth=4,o.strokeRect(36,36,184,184),o.strokeStyle="#4B3624",o.lineWidth=2.5,o.beginPath(),o.moveTo(128,198),o.quadraticCurveTo(116,140,128,72),o.stroke(),o.fillStyle="#5E784B";for(const[M,E,k]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])o.save(),o.translate(M,E),o.rotate(k),o.beginPath(),o.ellipse(0,0,20,9,0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();o.fillStyle="#B8543A";for(let M=0;M<6;M++){const E=M/6*Math.PI*2;o.beginPath(),o.arc(128+Math.cos(E)*16,86+Math.sin(E)*16,12,0,Math.PI*2),o.fill(),o.stroke()}return o.fillStyle="#E5B85B",o.beginPath(),o.arc(128,86,11,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#38312B",o.fillRect(4,52,30,10),o.fillRect(4,192,30,10),Ke(o,256,256,i,.1),je(Y,1,1,!0)})(),Se=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#B6844E",o.fillRect(0,0,256,256);for(let M=0;M<5;M++){const E=M*51;o.fillStyle=M%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",o.fillRect(0,E,256,51),o.strokeStyle="rgba(54, 34, 18, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(0,E),o.lineTo(256,E),o.stroke();for(let k=0;k<6;k++){o.strokeStyle="rgba(66, 42, 20, 0.22)",o.lineWidth=1.2,o.beginPath();const F=E+8+k*7;o.moveTo(0,F),o.bezierCurveTo(85,F+(i()-.5)*8,170,F+(i()-.5)*8,256,F),o.stroke()}}for(const[M,E,k]of[[68,84,24],[185,166,18],[142,58,14]])o.strokeStyle="rgba(58, 36, 18, 0.34)",o.lineWidth=3,o.beginPath(),o.arc(M,E,k,0,Math.PI*2),o.stroke();for(let M=0;M<18;M++){o.strokeStyle="rgba(48, 28, 14, 0.38)",o.lineWidth=1.2;const E=20+i()*210,k=15+i()*220;o.beginPath(),o.moveTo(E,k),o.lineTo(E+(i()-.5)*28,k+(i()-.5)*14),o.stroke()}return Ke(o,256,256,i,.11),je(Y,1,1)})(),Ue=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#332E2A",o.fillRect(0,0,256,256),o.strokeStyle="#534B44",o.lineWidth=5,o.strokeRect(14,14,228,228),o.strokeStyle="#201C19",o.lineWidth=3,o.strokeRect(22,22,212,212);for(let M=0;M<420;M++)o.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",o.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return o.strokeStyle="rgba(118, 106, 94, 0.42)",o.lineWidth=2.5,o.beginPath(),o.ellipse(128,128,56,36,0,0,Math.PI*2),o.stroke(),Ke(o,256,256,i,.08),je(Y,1,1,!0)})(),be=(()=>{const[Y,o]=Ye(256,160);o.fillStyle="#5B3A24",o.fillRect(0,0,256,160),o.strokeStyle="#2D1A0E",o.lineWidth=6,o.strokeRect(4,4,248,152),o.fillStyle="#D8C59E",o.fillRect(18,20,118,92),o.strokeStyle="rgba(92, 68, 42, 0.45)",o.lineWidth=2;for(let E=22;E<136;E+=6)o.beginPath(),o.moveTo(E,20),o.lineTo(E,112),o.stroke();for(let E=24;E<112;E+=6)o.beginPath(),o.moveTo(18,E),o.lineTo(136,E),o.stroke();const M=o.createLinearGradient(148,22,238,96);M.addColorStop(0,"#FFE394"),M.addColorStop(1,"#F2A83B"),o.fillStyle=M,o.fillRect(148,24,90,56),o.strokeStyle="#382212",o.lineWidth=3,o.strokeRect(148,24,90,56),o.strokeStyle="#4E2E14",o.lineWidth=1.5;for(let E=156;E<=230;E+=8)o.beginPath(),o.moveTo(E,48),o.lineTo(E,58),o.stroke();o.strokeStyle="#B83024",o.lineWidth=2.5,o.beginPath(),o.moveTo(192,26),o.lineTo(192,78),o.stroke();for(const E of[46,108,170,218])o.fillStyle="#C99A49",o.beginPath(),o.arc(E,134,11,0,Math.PI*2),o.fill(),o.strokeStyle="#3A2412",o.lineWidth=2,o.stroke();return Ke(o,256,160,i,.06),je(Y,1,1,!0)})(),De=(()=>{const[Y,o]=Ye(256,160);o.fillStyle="#5C7485",o.fillRect(0,0,256,160),o.strokeStyle="rgba(32, 42, 50, 0.45)",o.lineWidth=2;for(const M of[40,80,120])o.beginPath(),o.moveTo(0,M),o.lineTo(256,M),o.stroke();return o.strokeStyle="#D5BC88",o.lineWidth=3,o.strokeRect(16,16,224,128),o.fillStyle="#2B2622",o.fillRect(42,0,16,135),o.fillRect(198,0,16,135),o.beginPath(),o.arc(128,48,12,0,Math.PI*2),o.fill(),Ke(o,256,160,i,.1),je(Y,1,1,!0)})(),ot=(()=>{const[Y,o]=Ye(256,160);o.fillStyle="#E6DAC4",o.fillRect(0,0,256,160);const M=[[14,10,"#C8B89E"],[28,6,"#8FA18B"],[38,12,"#DFD2BC"],[54,8,"#B8836E"],[66,28,"#E4D8C2"],[98,6,"#7E93A1"],[108,28,"#E4D8C2"],[140,8,"#B8836E"],[152,12,"#DFD2BC"],[168,6,"#8FA18B"],[178,10,"#C8B89E"],[194,48,"#E6DAC4"]];for(const[E,k,F]of M)o.fillStyle=F,o.fillRect(E,8,k,144);for(let E=10;E<150;E+=4)o.fillStyle=E%8===0?"rgba(84, 62, 42, 0.08)":"rgba(255, 250, 240, 0.14)",o.fillRect(10,E,236,1.5);o.fillStyle="#EFE6D5";for(let E=12;E<148;E+=6)o.fillRect(0,E,10,3),o.fillRect(246,E,10,3);return Ke(o,256,160,i,.06),je(Y,1,1,!0)})(),de=(()=>{const[Y,o]=Ye(128,128);o.fillStyle="#9C4B3B",o.fillRect(0,0,128,128),o.strokeStyle="rgba(242, 224, 198, 0.45)",o.lineWidth=2;for(let M=8;M<128;M+=16)for(let E=0;E<128;E+=16)o.beginPath(),o.moveTo(E,M),o.lineTo(E+8,M+6),o.lineTo(E+16,M),o.stroke();return Ke(o,128,128,i,.08),je(Y,2,2)})(),Me=(()=>{const[Y,o]=Ye(128,160);o.fillStyle="#5C3D24",o.fillRect(0,0,128,160),o.fillStyle="#F2E8D2",o.fillRect(14,14,100,132),o.strokeStyle="#9B8768",o.lineWidth=2,o.strokeRect(20,20,88,120),o.strokeStyle="#4B633C",o.lineWidth=2.5,o.beginPath(),o.moveTo(64,132),o.quadraticCurveTo(56,86,66,38),o.stroke(),o.fillStyle="#658050";for(const[M,E,k]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])o.save(),o.translate(M,E),o.rotate(k),o.beginPath(),o.ellipse(0,0,12,5,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#C4503B";for(const[M,E]of[[66,38],[54,48],[76,50],[62,58]])o.beginPath(),o.arc(M,E,6,0,Math.PI*2),o.fill();return Ke(o,128,160,i,.08),je(Y,1,1,!0)})(),ke=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#6E695E",o.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32,k=M%2*20;for(let F=-1;F<7;F++){const J=F*42+k,W=110+Math.floor(i()*44);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(J+2,E+2,38,28,6),o.fill(),o.strokeStyle="rgba(42, 36, 28, 0.55)",o.lineWidth=2,o.stroke(),i()>.65&&(o.fillStyle="rgba(92, 118, 62, 0.45)",o.beginPath(),o.arc(J+12+i()*18,E+24,6+i()*6,0,Math.PI*2),o.fill())}}return Ke(o,256,256,i,.1),je(Y,2,1)})(),Ce=(()=>{const[Y,o]=Ye(64,64),M=o.createLinearGradient(0,0,0,64);M.addColorStop(0,"rgba(30, 18, 8, 0.42)"),M.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),M.addColorStop(1,"rgba(30, 18, 8, 0)"),o.fillStyle=M,o.fillRect(0,0,64,64);const E=new Sr(Y);return E.colorSpace=$t,E})(),Re=(()=>{const[Y,o]=Ye(128,128),M=o.createRadialGradient(64,64,2,64,64,60);M.addColorStop(0,"rgba(255, 240, 195, 0.95)"),M.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),M.addColorStop(1,"rgba(255, 160, 60, 0)"),o.fillStyle=M,o.fillRect(0,0,128,128);const E=new Sr(Y);return E.colorSpace=$t,E})(),Fe=(()=>{const[Y,o]=Ye(512,512),M=o.createLinearGradient(0,0,512,512);M.addColorStop(0,"#BC8954"),M.addColorStop(.5,"#A97442"),M.addColorStop(1,"#986536"),o.fillStyle=M,o.fillRect(0,0,512,512);const E=4,k=512/E;for(let F=0;F<E;F++){const J=F*k;o.fillStyle=F%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",o.fillRect(0,J,512,k),o.strokeStyle="rgba(48, 28, 14, 0.48)",o.lineWidth=2.2,o.beginPath(),o.moveTo(0,J+1);for(let W=32;W<=512;W+=32)o.lineTo(W,J+1+(i()-.5)*2.2);o.stroke(),o.strokeStyle="rgba(248, 218, 168, 0.34)",o.lineWidth=1.4,o.beginPath(),o.moveTo(0,J+4),o.lineTo(512,J+4),o.stroke()}for(let F=0;F<68;F++){const J=i()*512,W=i()>.38;o.strokeStyle=W?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",o.lineWidth=W?1.2+i()*1.4:1+i()*1.2,o.beginPath(),o.moveTo(0,J),o.bezierCurveTo(170,J+(i()-.5)*18,340,J+(i()-.5)*18,512,J+(i()-.5)*8),o.stroke()}for(let F=0;F<5;F++){const J=54+i()*404,W=44+i()*424,Q=14+i()*16,le=6+i()*6;for(let he=3;he>=1;he--)o.strokeStyle=he===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",o.lineWidth=1.5,o.beginPath(),o.ellipse(J,W,Q*(he/3),le*(he/3),(i()-.5)*.2,0,Math.PI*2),o.stroke()}return o.strokeStyle="rgba(48, 28, 14, 0.36)",o.lineWidth=6,o.strokeRect(3,3,506,506),Ke(o,512,512,i,.09),je(Y,1,1)})(),q=(()=>{const[Y,o]=Ye(512,512),M=o.createLinearGradient(0,0,512,512);M.addColorStop(0,"#E8DAC1"),M.addColorStop(.55,"#DECBA9"),M.addColorStop(1,"#CEB58E"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<60;E++){const k=i()*512;o.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",o.lineWidth=1.5+i()*2.5,o.beginPath(),o.moveTo(0,k),o.quadraticCurveTo(256,k+(i()-.5)*10,512,k),o.stroke()}return o.strokeStyle="rgba(56, 36, 20, 0.38)",o.lineWidth=5,o.strokeRect(4,4,504,504),Ke(o,512,512,i,.08),je(Y,1,1)})(),st=(()=>{const[Y,o]=Ye(256,128);o.fillStyle="#C9954E",o.fillRect(0,0,256,128),o.fillStyle="#D7A862",o.fillRect(14,14,228,100),o.strokeStyle="#3C2414",o.lineWidth=3.5,o.strokeRect(6,6,244,116),o.strokeStyle="rgba(60, 36, 20, 0.65)",o.lineWidth=2,o.strokeRect(16,16,224,96);for(const[M,E]of[[30,30],[226,30],[30,98],[226,98]])o.fillStyle="#7A4B2E",o.beginPath(),o.arc(M,E,4.5,0,Math.PI*2),o.fill(),o.fillStyle="#F2E5C9",o.beginPath(),o.arc(M,E,2,0,Math.PI*2),o.fill();return Ke(o,256,128,i,.08),je(Y,1,1,!0)})(),wt=(()=>{const[Y,o]=Ye(256,128);o.fillStyle="#788E6D",o.fillRect(0,0,256,128),o.fillStyle="#E8DAC0",o.fillRect(16,16,224,96),o.strokeStyle="#332012",o.lineWidth=3.8,o.strokeRect(5,5,246,118),o.strokeStyle="#4B321E",o.lineWidth=2.2,o.strokeRect(16,16,224,96);for(const M of[-1,1]){const E=128+M*66;o.strokeStyle="#536D48",o.lineWidth=2.4,o.beginPath(),o.moveTo(E-M*26,68),o.quadraticCurveTo(E,48,E+M*24,66),o.stroke(),o.fillStyle="#6B885A";for(const[k,F,J]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])o.save(),o.translate(E+k*M,64+F),o.rotate(J*M),o.beginPath(),o.ellipse(0,0,8,4,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#B84D38";for(let k=0;k<5;k++){const F=k/5*Math.PI*2;o.beginPath(),o.arc(E+Math.cos(F)*7,62+Math.sin(F)*7,4.5,0,Math.PI*2),o.fill()}o.fillStyle="#E6B655",o.beginPath(),o.arc(E,62,4.2,0,Math.PI*2),o.fill(),o.strokeStyle="#3B2414",o.lineWidth=1.2,o.stroke()}return Ke(o,256,128,i,.08),je(Y,1,1,!0)})(),_t=(()=>{const[Y,o]=Ye(512,512),M=6,E=5,k=512/M,F=512/E,J=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let W=0;W<E;W++)for(let Q=0;Q<M;Q++){const le=Q*k,he=W*F,et=J[(W*3+Q*2+W%2)%J.length];o.fillStyle=et,o.fillRect(le,he,k+1,F+1);const V=o.createRadialGradient(le+k*.45,he+F*.4,4,le+k*.5,he+F*.5,k*.72);V.addColorStop(0,"rgba(255, 248, 232, 0.18)"),V.addColorStop(1,"rgba(48, 30, 16, 0.14)"),o.fillStyle=V,o.fillRect(le,he,k,F);const Ae=(W+Q*2)%4;if(Ae===0){o.strokeStyle="rgba(248, 238, 218, 0.28)",o.lineWidth=2;for(let ie=le+10;ie<le+k-6;ie+=12)o.beginPath(),o.moveTo(ie,he+6),o.lineTo(ie,he+F-6),o.stroke()}else if(Ae===1){o.fillStyle="rgba(252, 244, 224, 0.34)";for(let ie=he+18;ie<he+F-10;ie+=22)for(let v=le+16;v<le+k-10;v+=22)o.beginPath(),o.arc(v,ie,2.6,0,Math.PI*2),o.fill()}else Ae===2&&(o.strokeStyle="rgba(54, 34, 18, 0.28)",o.lineWidth=1.6,o.beginPath(),o.moveTo(le+k/2,he+18),o.lineTo(le+k-18,he+F/2),o.lineTo(le+k/2,he+F-18),o.lineTo(le+18,he+F/2),o.closePath(),o.stroke());o.strokeStyle="rgba(52, 32, 18, 0.56)",o.lineWidth=2,o.strokeRect(le,he,k,F),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(246, 236, 212, 0.58)",o.lineWidth=1.6,o.strokeRect(le+5,he+5,k-10,F-10),o.restore()}return o.strokeStyle="#566948",o.lineWidth=14,o.strokeRect(7,7,498,498),o.strokeStyle="#332012",o.lineWidth=4,o.strokeRect(2,2,508,508),Ke(o,512,512,i,.09),je(Y,1,1,!0)})(),H=(()=>{const[Y,o]=Ye(512,512),M=6,E=5,k=512/M,F=512/E,J=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let W=0;W<E;W++)for(let Q=0;Q<M;Q++){const le=Q*k,he=W*F,et=(W*2+Q+(W%2===0?0:2))%J.length;o.fillStyle=J[et],o.fillRect(le,he,k+1,F+1);const V=o.createRadialGradient(le+k*.44,he+F*.38,4,le+k*.5,he+F*.5,k*.7);if(V.addColorStop(0,"rgba(255, 250, 236, 0.24)"),V.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),V.addColorStop(1,"rgba(54, 28, 16, 0.22)"),o.fillStyle=V,o.fillRect(le,he,k,F),et===1||et===5){const Ae=le+k/2,ie=he+F/2;o.fillStyle="#B34E39";for(let v=0;v<6;v++){const C=v/6*Math.PI*2;o.beginPath(),o.ellipse(Ae+Math.cos(C)*11,ie+Math.sin(C)*11,6,3.6,C,0,Math.PI*2),o.fill()}o.fillStyle="#E0A84B",o.beginPath(),o.arc(Ae,ie,5.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(58, 30, 16, 0.55)",o.lineWidth=1.2,o.stroke()}else if(et===0||et===2){const Ae=le+k/2,ie=he+F/2;o.strokeStyle="rgba(248, 236, 212, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(Ae,ie-16),o.lineTo(Ae+16,ie),o.lineTo(Ae,ie+16),o.lineTo(Ae-16,ie),o.closePath(),o.stroke(),o.fillStyle="rgba(248, 236, 212, 0.65)",o.beginPath(),o.arc(Ae,ie,3.2,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(54, 28, 16, 0.62)",o.lineWidth=2.2,o.strokeRect(le,he,k,F),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(250, 240, 218, 0.65)",o.lineWidth=1.6,o.strokeRect(le+6,he+6,k-12,F-12),o.restore()}return o.strokeStyle="#993E2D",o.lineWidth=16,o.strokeRect(8,8,496,496),o.strokeStyle="#331D11",o.lineWidth=4.5,o.strokeRect(2,2,508,508),Ke(o,512,512,i,.09),je(Y,1,1,!0)})(),nn=(()=>{const[Y,o]=Ye(256,256),M=o.createRadialGradient(128,122,16,128,128,148);M.addColorStop(0,"#F7EFE0"),M.addColorStop(.72,"#EAE0CB"),M.addColorStop(1,"#D2C2A6"),o.fillStyle=M,o.fillRect(0,0,256,256),o.strokeStyle="rgba(130, 108, 82, 0.12)",o.lineWidth=1;for(let E=0;E<256;E+=6)o.beginPath(),o.moveTo(0,E),o.lineTo(256,E),o.stroke(),o.beginPath(),o.moveTo(E,0),o.lineTo(E,256),o.stroke();return o.strokeStyle="rgba(155, 76, 56, 0.42)",o.lineWidth=2.5,o.setLineDash([6,4]),o.strokeRect(18,18,220,220),o.setLineDash([]),o.strokeStyle="rgba(72, 50, 32, 0.22)",o.lineWidth=3,o.beginPath(),o.moveTo(64,124),o.quadraticCurveTo(128,138,192,122),o.stroke(),Ke(o,256,256,i,.08),je(Y,1,1,!0)})(),vt=(()=>{const[Y,o]=Ye(512,512),M=o.createLinearGradient(0,0,0,360);M.addColorStop(0,"#E3D4B4"),M.addColorStop(.5,"#EADEC2"),M.addColorStop(1,"#DCCAA6"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<512;E+=32)o.fillStyle=E/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",o.fillRect(E,0,14,350);for(let E=0;E<4;E++)for(let k=0;k<6;k++){const F=k*86+(E%2===0?28:70),J=E*82+44;if(!(J>325)){o.strokeStyle="rgba(104, 120, 86, 0.52)",o.lineWidth=1.8,o.beginPath(),o.moveTo(F,J+14),o.quadraticCurveTo(F-4,J,F+2,J-14),o.stroke(),o.fillStyle="rgba(116, 134, 96, 0.48)";for(const[W,Q,le]of[[-6,2,-.5],[6,-2,.5]])o.save(),o.translate(F+W,J+Q),o.rotate(le),o.beginPath(),o.ellipse(0,0,6,3,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="rgba(184, 118, 62, 0.55)",o.beginPath(),o.arc(F+2,J-15,3.6,0,Math.PI*2),o.fill()}}return or(o,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),o.fillStyle="#7A5837",o.fillRect(0,0,512,12),o.fillStyle="rgba(42, 24, 12, 0.48)",o.fillRect(0,12,512,3),Ke(o,512,512,i,.11),je(Y,1.4,1)})(),lt=(()=>{const[Y,o]=Ye(512,256);o.clearRect(0,0,512,256);const M=44,E=26,k=424,F=204;o.strokeStyle="#DFD1B4",o.lineWidth=3;for(let Q=E+12;Q<=E+F-12;Q+=11){const le=(i()-.5)*6;o.beginPath(),o.moveTo(M+2,Q),o.lineTo(M-28+le,Q+(i()-.5)*5),o.stroke(),o.beginPath(),o.moveTo(M+k-2,Q),o.lineTo(M+k+28+le,Q+(i()-.5)*5),o.stroke()}o.strokeStyle="rgba(54, 34, 18, 0.45)",o.lineWidth=1.2;for(let Q=E+12;Q<=E+F-12;Q+=11)o.beginPath(),o.moveTo(M-2,Q+1.5),o.lineTo(M-24,Q+1.5),o.stroke(),o.beginPath(),o.moveTo(M+k+2,Q+1.5),o.lineTo(M+k+24,Q+1.5),o.stroke();o.save(),o.beginPath(),o.roundRect(M,E,k,F,28),o.clip();const J=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let W=M;for(const Q of J){o.fillStyle=Q.col,o.fillRect(W,E,Q.w+1,F),o.strokeStyle="rgba(48, 30, 16, 0.22)",o.lineWidth=1.5;for(let le=E+6;le<E+F;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+Q.w,le+(i()-.5)*2.5),o.stroke();W+=Q.w}return Ke(o,512,256,i,.08),o.restore(),o.strokeStyle="#3B2414",o.lineWidth=4,o.beginPath(),o.roundRect(M,E,k,F,28),o.stroke(),je(Y,1,1,!0)})(),Be=(()=>{const[Y,o]=Ye(512,512),M=o.createLinearGradient(0,0,0,340);M.addColorStop(0,"#DFCDA8"),M.addColorStop(.55,"#E7D8B7"),M.addColorStop(1,"#D5BF96"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<28;E++){const k=i()*512,F=i()*320,J=26+i()*44;o.fillStyle=E%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",o.beginPath(),o.arc(k,F,J,0,Math.PI*2),o.fill()}for(const E of[6,254,502])o.fillStyle="rgba(138, 98, 58, 0.28)",o.fillRect(E,14,10,326),o.strokeStyle="rgba(54, 34, 18, 0.26)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E,14),o.lineTo(E,340),o.moveTo(E+10,14),o.lineTo(E+10,340),o.stroke();return or(o,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),o.fillStyle="#734E2E",o.fillRect(0,0,512,14),o.fillStyle="rgba(42, 24, 12, 0.52)",o.fillRect(0,14,512,3),Ke(o,512,512,i,.11),je(Y,1.4,1)})(),Ct=(()=>{const[Y,o]=Ye(512,512),M=o.createLinearGradient(0,0,0,345);M.addColorStop(0,"#DFE0CE"),M.addColorStop(.5,"#E7E4D1"),M.addColorStop(1,"#D7D2BA"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<512;E+=28)o.fillStyle=E/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",o.fillRect(E,12,12,336);for(let E=0;E<4;E++)for(let k=0;k<7;k++){const F=k*74+(E%2===0?22:58),J=E*76+48;J>320||(o.fillStyle="rgba(116, 134, 98, 0.42)",o.beginPath(),o.moveTo(F,J-6),o.lineTo(F+5,J),o.lineTo(F,J+6),o.lineTo(F-5,J),o.closePath(),o.fill(),o.fillStyle="rgba(176, 102, 62, 0.36)",o.beginPath(),o.arc(F,J,1.8,0,Math.PI*2),o.fill())}return or(o,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),o.fillStyle="#755233",o.fillRect(0,0,512,13),o.fillStyle="rgba(42, 24, 12, 0.50)",o.fillRect(0,13,512,3),Ke(o,512,512,i,.1),je(Y,1.3,1)})(),Ve=(()=>{const[Y,o]=Ye(512,256);o.clearRect(0,0,512,256);const M=38,E=22,k=436,F=212;o.strokeStyle="#D8C7A6",o.lineWidth=3;for(let Q=E+12;Q<=E+F-12;Q+=12){const le=(i()-.5)*5;o.beginPath(),o.moveTo(M+2,Q),o.lineTo(M-22+le,Q+(i()-.5)*4),o.stroke(),o.beginPath(),o.moveTo(M+k-2,Q),o.lineTo(M+k+22+le,Q+(i()-.5)*4),o.stroke()}o.save(),o.beginPath(),o.roundRect(M,E,k,F,24),o.clip();const J=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let W=M;for(const Q of J){o.fillStyle=Q.col,o.fillRect(W,E,Q.w+1,F),o.strokeStyle="rgba(46, 28, 14, 0.22)",o.lineWidth=1.5;for(let le=E+6;le<E+F;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+Q.w,le+(i()-.5)*2.5),o.stroke();W+=Q.w}for(let Q=0;Q<40;Q++)o.fillStyle="rgba(228, 196, 140, 0.34)",o.beginPath(),o.arc(M+60+i()*(k-120),E+30+i()*(F-60),1.5+i()*2.2,0,Math.PI*2),o.fill();return Ke(o,512,256,i,.08),o.restore(),o.strokeStyle="#382212",o.lineWidth=4,o.beginPath(),o.roundRect(M,E,k,F,24),o.stroke(),je(Y,1,1,!0)})(),D=(()=>{const[Y,o]=Ye(256,256);o.fillStyle="#EFE3C6",o.fillRect(0,0,256,256),o.strokeStyle="rgba(90, 118, 132, 0.18)",o.lineWidth=1;for(let M=24;M<256;M+=24)o.beginPath(),o.moveTo(M,12),o.lineTo(M,244),o.stroke(),o.beginPath(),o.moveTo(12,M),o.lineTo(244,M),o.stroke();return o.strokeStyle="#4B321C",o.lineWidth=4,o.strokeRect(10,10,236,236),o.strokeStyle="#3B2718",o.lineWidth=3.5,o.beginPath(),o.moveTo(46,74),o.lineTo(46,200),o.moveTo(46,140),o.lineTo(108,140),o.lineTo(108,200),o.moveTo(46,92),o.lineTo(96,92),o.moveTo(46,114),o.lineTo(96,114),o.stroke(),o.beginPath(),o.moveTo(146,126),o.lineTo(182,86),o.lineTo(218,126),o.strokeRect(156,126,52,66),o.stroke(),o.beginPath(),o.arc(182,152,10,0,Math.PI*2),o.stroke(),o.lineWidth=2,o.beginPath(),o.moveTo(36,42),o.lineTo(132,42),o.moveTo(36,54),o.lineTo(102,54),o.stroke(),o.fillStyle="#B54032",o.beginPath(),o.arc(128,24,9,0,Math.PI*2),o.fill(),o.strokeStyle="#3B1E14",o.lineWidth=2,o.stroke(),Ke(o,256,256,i,.09),je(Y,1,1)})(),y=(Y,o,M=!1,E=!1)=>{const[k,F]=Ye(256,256);if(F.fillStyle=Y,F.fillRect(0,0,256,256),E){for(let Q=0;Q<10;Q++){const le=Q*22,he=Q%2*(46*.5);for(let et=-46;et<302;et+=46)F.fillStyle=i()>.5?"rgba(255,245,235,0.07)":"rgba(60,32,22,0.08)",F.fillRect(et+he+1,le+1,44,20),F.strokeStyle=o,F.lineWidth=1,F.strokeRect(et+he,le,46,22)}F.fillStyle="#8F8A80",F.fillRect(0,224,256,32)}else if(M){const W=28.444444444444443;for(let Q=0;Q<9;Q++)F.fillStyle=Q%2===0?"rgba(255,248,236,0.06)":"rgba(48,30,18,0.07)",F.fillRect(0,Q*W,256,W-2),F.fillStyle=o,F.fillRect(0,Q*W+W-2,256,2)}else for(let Q=0;Q<8;Q++)F.fillStyle=Q%2===0?"rgba(255,248,236,0.06)":"rgba(42,24,14,0.07)",F.fillRect(Q*32,0,30,256),F.fillStyle=o,F.fillRect(Q*32+32-2,0,2,256);return Ke(F,256,256,i,.08),je(k,2,1)},ee=(Y,o)=>{const[M,E]=Ye(256,256);return E.fillStyle=Y,E.fillRect(0,0,256,256),E.fillStyle="rgba(255, 250, 240, 0.45)",E.fillRect(0,0,256,12),E.fillStyle="rgba(54, 42, 32, 0.22)",E.fillRect(0,12,256,3),E.fillStyle=o,E.fillRect(0,224,256,32),E.fillStyle="rgba(42, 36, 30, 0.28)",E.fillRect(0,222,256,3),Ke(E,256,256,i,.1),je(M,2,1)},fe={farm_1_courtyard:e,farm_2_hillside:y("#8A6343","rgba(44, 26, 14, 0.46)",!0),farm_3_stream:y("#6E2824","rgba(34, 10, 10, 0.50)",!1),house_1_villa:y("#E5D5B5","rgba(112, 92, 64, 0.34)",!0),house_2_bungalow:y("#8F9E84","rgba(48, 60, 42, 0.38)",!1),house_3_veranda:y("#E2BC64","rgba(110, 82, 32, 0.36)",!1),urban_1_hall:ee("#DFBA84","#8E887E"),urban_2_lshape:y("#C67F68","rgba(72, 38, 28, 0.28)",!1,!0),urban_3_corridor:ee("#8DA2B2","#7C7E80")},me=(Y,o,M,E,k,F)=>{const[J,W]=Ye(256,256);W.fillStyle=Y,W.fillRect(0,0,256,256);const Q=Math.floor(256*.68);if(o==="stripe"||o==="nordic_stripe"){const le=o==="stripe"?24:20;for(let he=0;he<256;he+=le)W.fillStyle=M,W.fillRect(he,0,le*.42,Q),W.fillStyle=E,W.fillRect(he+le*.56,0,2,Q)}else if(o==="trellis"){W.strokeStyle=M,W.lineWidth=1.4;for(let le=-256;le<512;le+=32)W.beginPath(),W.moveTo(le,0),W.lineTo(le+Q,Q),W.stroke(),W.beginPath(),W.moveTo(le,0),W.lineTo(le-Q,Q),W.stroke();W.fillStyle=E;for(let le=16;le<Q;le+=32)for(let he=16;he<256;he+=32)W.beginPath(),W.arc(he,le,3.2,0,Math.PI*2),W.fill()}else if(o==="vine")for(let le=24;le<256;le+=48){W.strokeStyle=M,W.lineWidth=1.8,W.beginPath(),W.moveTo(le,0);for(let he=0;he<Q;he+=16)W.lineTo(le+Math.sin(he*.12)*7,he);W.stroke(),W.fillStyle=E;for(let he=14;he<Q;he+=26)W.beginPath(),W.ellipse(le+7,he,5,2.5,.5,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(le-7,he+12,5,2.5,-.5,0,Math.PI*2),W.fill()}else for(let le=18;le<Q-8;le+=34)for(let he=Math.floor(le/34)%2*18+16;he<250;he+=36)W.fillStyle=E,W.beginPath(),W.ellipse(he-5,le+4,4.5,2.2,-.4,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(he+5,le+4,4.5,2.2,.4,0,Math.PI*2),W.fill(),W.fillStyle=M,W.beginPath(),W.arc(he,le,o==="rose"?4.8:3.6,0,Math.PI*2),W.fill(),W.fillStyle="#F6E8C8",W.beginPath(),W.arc(he,le,1.4,0,Math.PI*2),W.fill();return or(W,256,256,k,"rgba(62, 46, 30, 0.24)",F),Ke(W,256,256,i,.06),je(J,2,1)},ue={farm_1_courtyard:me("#F3E8D2","floral","#B85442","#6C8458","#E5D3B3","#B48858"),farm_2_hillside:me("#ECEAE0","stripe","rgba(130, 158, 178, 0.36)","rgba(194, 170, 128, 0.42)","#DCE2E4","#988062"),farm_3_stream:me("#E8ECD9","vine","#68825A","#88A274","#E6E2D2","#8B7454"),house_1_villa:me("#F6E6D4","meadow","#D6865A","#789264","#F4EFE4","#C8A67C"),house_2_bungalow:me("#E4ECF0","sprig","#5F7F96","#7F9872","#E2D0B4","#A8865C"),house_3_veranda:me("#F7EFC8","berry","#C45848","#6B8854","#F3ECD8","#B8925E"),urban_1_hall:me("#F4EBDC","trellis","rgba(176, 146, 102, 0.34)","#B88454","#EDE4D4","#A27C52"),urban_2_lshape:me("#F2E0DC","rose","#B86464","#728A62","#DCC8AC","#8C6240"),urban_3_corridor:me("#E5EAE6","nordic_stripe","rgba(128, 148, 138, 0.30)","rgba(162, 174, 166, 0.45)","#F5F2EA","#9E9484")};return{faluRed:e,wornPlaster:t,cleanPlaster:n,dustyFloor:r,allmogeCupboard:s,bookshelfTex:a,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:_,winterTerrain:m,stoneFoundation:p,ragRug:R,woodFurniture:P,darkWood:w,quilt:B,curtainCheck:z,birchBark:A,birchFoliage:L,snowFoliage:S,spruceFoliage:b,snowSpruce:U,castIron:Z,roofShingle:G,snowRoof:j,cardboard:te,cottageArt:ne,contactShadow:ce,allmogePanel:oe,workbenchTop:Se,castIronRelief:Ue,radioFront:be,hallChestBlue:De,braidedRug:ot,knittedThrow:de,botanicalPrint:Me,mossyStone:ke,aoStrip:Ce,glowHalo:Re,storybookPine:Fe,storybookBirch:q,storybookFolkDrawerT1:st,storybookFolkDrawerT2:wt,quiltT1Patchwork:_t,quiltT2Folk:H,pillowLinen:nn,bedroomWallT1:vt,ragRugT1:lt,workshopWallT1:Be,hallWallT1:Ct,workshopMatT1:Ve,blueprintPinTex:D,baseFacades:fe,baseWallpapers:ue}}class Xc{constructor(e,t,n,r,s,a=.52){We(this,"group",new Mt);We(this,"mesh");We(this,"material");We(this,"shadowMesh");We(this,"shadowMat");We(this,"textures",new Map);We(this,"currentKey","");We(this,"frame",0);We(this,"accum",0);We(this,"flipX",!1);We(this,"playbackRate",1);We(this,"craftOnTop",!1);We(this,"seatSandwich",!1);We(this,"currentTint",new $e(16777215));for(const[u,h]of Object.entries(t)){const f=e.load(h.url);f.colorSpace=$t,f.wrapS=ti,f.wrapT=ti,f.minFilter=xn,f.magFilter=xn,f.generateMipmaps=!1;const g=.5/(h.frames*256);f.repeat.set(1/h.frames-g*2,1),f.offset.set(g,0),this.textures.set(u,{tex:f,def:h})}const l=new Wn(r,r);l.translate(0,r*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new Zt({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new mt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new Wn(a*2,a*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new Zt({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new mt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,n){const r=Math.min(1,n*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,n=.5/(t*256);e.tex.repeat.set(1/t-n*2,1),e.tex.offset.set(this.frame/t+n,0)}update(e,t){const n=this.textures.get(this.currentKey);if(n){this.accum+=e*this.playbackRate;const r=1/n.def.fps;this.accum>=r&&(this.accum%=r,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function xu(i,e){i.setCraftOnTop(e)}const Xx={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Gx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Vx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Ni=256;class Ah{constructor(e,t){We(this,"group",new Mt);We(this,"mesh");We(this,"material");We(this,"canvas");We(this,"ctx");We(this,"texture");We(this,"portrait",null);We(this,"facingLeft",!1);We(this,"drawnFacingLeft",null);We(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Ni,this.canvas.height=Ni,this.ctx=this.canvas.getContext("2d"),this.texture=new Sr(this.canvas),this.texture.colorSpace=$t,this.texture.minFilter=xn,this.texture.magFilter=xn,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,n=>{const r=n.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new Zt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:En}),this.mesh=new mt(new Wn(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,n){this.group.position.set(e,n+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,n=Ni/2,r=92;t.clearRect(0,0,Ni,Ni),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,n-r,0,n+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(n,n,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const a=r-20;if(t.save(),t.beginPath(),t.arc(n,n,a,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,Ni,Ni),this.portrait){const{x:d,y:u,w:h,h:f}=e.crop,g=a*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(Ni,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,h,f,n-a,n-a+4,g,g)}t.restore(),t.beginPath(),t.arc(n,n,a+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=n+l*(r-12);t.beginPath(),t.moveTo(c+l*9,n),t.lineTo(c-l*6,n-11),t.lineTo(c-l*6,n+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Xn=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Kompost",icon:"🌿",maxTier:2,tierLabels:["Bas","T1 Öppen binge","T2 Kompostbinge"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],Wx=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","root_cellar","latrine","generator","fence_gate"],Gc=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","root_cellar","latrine","generator","lookout","fence_gate"],Vc=["kitchen","wash_sauna","garden_greenhouse","well_water","generator","fence_gate"];function Wc(i){const e=i.availableBuildings??Wx,t=new Set(e);return Xn.filter(n=>t.has(n.key))}const fc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function Zx(i){return fc.find(e=>e.role===i)??fc[0]}function On(i=2){const e={};for(const t of Xn)e[t.key]=i>t.maxTier?t.maxTier:i;return e}const Zc={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-24,maxX:26,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:12.2,z:5.4,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:4.4,z:8.6,rotY:0},rootCellar:{x:6.6,z:9.6,rotY:-.45,earthBanked:!0},well:{x:-1.8,z:6.2},generator:{x:-6.2,z:7.4},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:17.6,xMin:-20,xMax:22,gateX:-.6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},Rh={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-23.5,maxX:25.5,minZ:-18,maxZ:22},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:18.4,xMin:-19,xMax:21.5,gateX:6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},Ch={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-22.5,maxX:25.5,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:17.6,xMin:-20.2,xMax:21.5,gateX:-1,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},Ph={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:17.2,minZ:-10.6,maxZ:12.6},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Gc,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],well:{x:9.8,z:-5.2},gardenGreenhouse:{bounds:{minX:4.6,maxX:12.6,minZ:-3.2,maxZ:-.4}},chickenCoop:{x:9.4,z:2.2},rootCellar:{x:5.4,z:5.2},latrine:{x:11.8,z:5.2},generator:{x:5.4,z:8.2},lookout:{x:12,z:8.2,rotY:-.25},powerCables:[],frontFence:{z:10.4,xMin:-12.4,xMax:14.8,gateX:-2.2,gateWidth:3.4},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},Lh={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:16.4,minZ:-10.6,maxZ:12.4},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Gc,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:13,minZ:-2.9,maxZ:9.6},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.4,maxX:2.6,minZ:.6,maxZ:3.2}},chickenCoop:{x:9.6,z:1.8},well:{x:-1.2,z:6.8},rootCellar:{x:4,z:6.8},latrine:{x:8.8,z:6.8},lookout:{x:12,z:6.8,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:9.8,xMin:-3.6,xMax:13.8,gateX:3.4,gateWidth:3.4},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},Dh={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.8,maxX:18.8,minZ:-12.6,maxZ:16.4},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Gc,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:14.6},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-7.6,z:10.4},gardenGreenhouse:{bounds:{minX:3,maxX:8.8,minZ:8.8,maxZ:12.2}},chickenCoop:{x:14.2,z:4.4},rootCellar:{x:14.6,z:-3.6},latrine:{x:14,z:.4},lookout:{x:14.4,z:8.6,rotY:.25},generator:{x:-9.6,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:14.6,xMin:-12,xMax:10.4,gateX:-1.4,gateWidth:3.4,leftReturnZ:-2.2},trees:[{x:-13.2,z:-12.8,kind:"spruce",scale:1.15},{x:-4.2,z:-13.6,kind:"birch",scale:1.1},{x:5.2,z:-13.4,kind:"spruce",scale:1.12},{x:13.8,z:-11.2,kind:"birch",scale:1.08},{x:17.4,z:-8.6,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},Ih={id:"urban_1_hall",name:"Stadshus (Entréhall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.2,maxX:13.8,minZ:-12.2,maxZ:10.8},wallColor:14333568,trimColor:16249317,roofColor:8012846,groundStyle:"urban_cobble",availableBuildings:Vc,houseFootprints:[{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:5.4},{minX:-3.2,maxX:9.2,minZ:-4.2,maxZ:5.4}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"E",pos:-1.6,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-9.6,maxX:-3.2,minZ:-.6,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"E",pos:2.4,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-3.2,maxX:3,minZ:-4.2,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1.6,width:1.2},{wall:"N",pos:-.6,width:1.25,isExterior:!0},{wall:"E",pos:-1.2,width:1.2},{wall:"S",pos:-.1,width:1.25}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:3,minZ:.4,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"N",pos:-.1,width:1.25},{wall:"W",pos:2.4,width:1.2},{wall:"E",pos:1.7,width:1.15},{wall:"E",pos:4.1,width:1.15},{wall:"S",pos:-.1,width:1.4,isExterior:!0}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:-4.2,maxZ:.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-1.2,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:.4,maxZ:2.9},floorStyle:"tile",doorways:[{wall:"W",pos:1.7,width:1.15}]},{id:"flex_4",label:"Flexrum 4 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:3,maxX:9.2,minZ:2.9,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"W",pos:4.1,width:1.15}]}],outdoor:{urbanPatio:{minX:-3,maxX:11.6,minZ:-10.6,maxZ:-4.3},gardenGreenhouse:{bounds:{minX:-2,maxX:2.4,minZ:-9.8,maxZ:-7.6}},well:{x:4.8,z:-8.2},generator:{x:9.6,z:-8.2},powerCables:[{id:"cable_kitchen_u1",targetLabel:"Elverk → Kök",points:[{x:9.6,z:-8.2},{x:6.6,z:-8.2},{x:6.6,z:-2.5}],wallPassThrough:{x:6.6,z:-4.2}},{id:"cable_radio_u1",targetLabel:"Elverk → Radiohörna",points:[{x:9.6,z:-8.2},{x:1.6,z:-8.2},{x:1.6,z:-2.5}],wallPassThrough:{x:1.6,z:-4.2}}],frontFence:{z:8.8,xMin:-11.4,xMax:11.6,gateX:-.1,gateWidth:3.2},trees:[]},spawns:{player:{x:-.1,z:2.8},erik:{x:1.2,z:-5.5},cat:{x:5.4,z:-1.8},erikSpots:[{x:1.2,z:-5.5},{x:-.1,z:2.8},{x:.2,z:-1.8},{x:5.4,z:-1.8},{x:-6.2,z:2.4},{x:-.1,z:6.3}]}},kh={id:"urban_2_lshape",name:"Stadshus (L-form)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.6,maxX:15.4,minZ:-9.6,maxZ:10.8},wallColor:13208436,trimColor:16183268,roofColor:4933186,groundStyle:"urban_cobble",availableBuildings:Vc,houseFootprints:[{minX:-10.4,maxX:5.2,minZ:-6.4,maxZ:-1.4},{minX:-5.4,maxX:5.2,minZ:-1.4,maxZ:6.2}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.4,maxX:-5.4,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"E",pos:-3.8,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-3.8,width:1.2},{wall:"S",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-6.4,maxZ:-1.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-4.2,width:1.25,isExterior:!0}]},{id:"hallway",label:"L-Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.4,maxX:0,minZ:-1.4,maxZ:1.8},floorStyle:"wood",doorways:[{wall:"W",pos:.2,width:1.35,isExterior:!0},{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:.2,width:1.15},{wall:"S",pos:-2.7,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-1.4,maxZ:1.8},floorStyle:"tile",doorways:[{wall:"W",pos:.2,width:1.15}]},{id:"flex_3",label:"Flexrum 3 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:4,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:0,maxX:5.2,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.6,maxZ:3.2},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-6,maxZ:-3.8}},well:{x:10.8,z:-1.4},generator:{x:9.4,z:1.6},powerCables:[{id:"cable_kitchen_radio_u2",targetLabel:"Elverk → Kök & Radio",points:[{x:9.4,z:1.6},{x:7.4,z:1.6},{x:7.4,z:-3},{x:2.6,z:-3},{x:-2.7,z:-3}],wallPassThrough:{x:5.2,z:-3}}],frontFence:{z:9,xMin:-12,xMax:13.6,gateX:-7.8,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:.2},erik:{x:6.6,z:-3.6},cat:{x:2.4,z:-3.8},erikSpots:[{x:6.6,z:-3.6},{x:-2.7,z:.2},{x:2.4,z:-3.8},{x:-2.7,z:-3.6},{x:2.4,z:4},{x:-7.6,z:1.8}]}},zh={id:"urban_3_corridor",name:"Stadshus (Central hall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.8,maxX:15.4,minZ:-9.4,maxZ:10.8},wallColor:10136246,trimColor:16184042,roofColor:5391932,groundStyle:"urban_cobble",availableBuildings:Vc,houseFootprints:[{minX:-10.6,maxX:5.2,minZ:-6.2,maxZ:5.6}],rooms:[{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.6,maxX:-5.4,minZ:-6.2,maxZ:-1.4},floorStyle:"tile",doorways:[{wall:"S",pos:-8,width:1.2}]},{id:"flex_1",label:"Flexrum 1 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:-2.7,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:0,maxX:5.2,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:2.6,width:1.2},{wall:"E",pos:-3.8,width:1.25,isExterior:!0}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-10.6,maxX:5.2,minZ:-1.4,maxZ:.8},floorStyle:"wood",doorways:[{wall:"W",pos:-.3,width:1.4,isExterior:!0},{wall:"N",pos:-8,width:1.2},{wall:"N",pos:-2.7,width:1.2},{wall:"N",pos:2.6,width:1.2},{wall:"S",pos:-8,width:1.2},{wall:"S",pos:-2.7,width:1.2},{wall:"S",pos:2.6,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.6,maxX:-5.4,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-8,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-5.4,maxX:0,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:.8,maxZ:5.6},floorStyle:"checkered",doorways:[{wall:"N",pos:2.6,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.4,maxZ:5.8},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-5.8,maxZ:-3.6}},well:{x:10.8,z:-.6},generator:{x:9.4,z:3.6},powerCables:[{id:"cable_kitchen_u3",targetLabel:"Elverk → Kök",points:[{x:9.4,z:3.6},{x:2.6,z:3.6}],wallPassThrough:{x:5.2,z:3.6}},{id:"cable_radio_u3",targetLabel:"Elverk → Radiohörna",points:[{x:9.4,z:3.6},{x:7.6,z:3.6},{x:7.6,z:-2.6},{x:2.6,z:-2.6}],wallPassThrough:{x:5.2,z:-2.6}}],frontFence:{z:9,xMin:-12.4,xMax:13.6,gateX:-8.6,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:-.3},erik:{x:6.6,z:-2.8},cat:{x:2.6,z:3},erikSpots:[{x:6.6,z:-2.8},{x:-2.7,z:-.3},{x:2.6,z:3},{x:2.6,z:-3.6},{x:-2.7,z:3},{x:-8,z:-.3}]}},Yx={farm_1_courtyard:Zc,farm_2_hillside:Rh,farm_3_stream:Ch,house_1_villa:Ph,house_2_bungalow:Lh,house_3_veranda:Dh,urban_1_hall:Ih,urban_2_lshape:kh,urban_3_corridor:zh};function Qi(i){return Yx[i]??Zc}const qi=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Zc.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:Rh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:Ch.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:Ph.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:Lh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:Dh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!0,tagline:"Enplans stadshus i ockraputs · Entréhall till alla rum · Norr-uteplats med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Entréhall","Uteplats i norr","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Ih.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Tappar upp vatten på uteplatsen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!0,tagline:"Enplans L-format hörnhus i terrakottaputs · Gatuentré i väster · Öster-sidoterrass med elverk & kablar",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","L-formad planlösning","Sidoterrass","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:kh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från regntunnorna på sidoterrassen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!0,tagline:"Enplans stadshus i duvblå puts · Lång central hall (3+3 rum) · Stadsbakgård med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Central hall (3+3 rum)","Stadsbakgård","Odlingslådor","Vattendunkar","Elverk + kablar"]},spawns:zh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från vattendunkarna på bakgården",wellCold:"Uppgradera Vatten i Byggnader"}}],_u=Object.fromEntries(qi.map(i=>[i.id,i]));function Gs(i){return i&&i in _u?_u[i]:qi[0]}function Uh(i,e){const t=qi.filter(r=>r.ready);if(t.length===0)return qi[0];const n=Math.max(0,t.findIndex(r=>r.id===i));return t[(n+e+t.length)%t.length]}const qx=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:qi.filter(i=>i.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:qi.filter(i=>i.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:qi.filter(i=>i.type==="stadshus")}],Fh=10,$x=20,Nh=30,Kx=31,jx=40,Bh=10,Jx=15,Oh=18;function kt(i){return Math.round(i*1e3)/1e3}function io(i){const e=[];let t=i;for(;t;)e.push(t),t=t.parent;for(let n=e.length-1;n>=0;n--)e[n].updateMatrix(),e[n].updateMatrixWorld(!0);return new fs().setFromObject(i)}function Yc(i){return{minX:kt(i.min.x),maxX:kt(i.max.x),minY:kt(i.min.y),maxY:kt(i.max.y),minZ:kt(i.min.z),maxZ:kt(i.max.z)}}function us(i,e,t=e){for(const n of i)n.traverse(r=>{if(r instanceof mt){const s=Array.isArray(r.material)?r.material[0]:r.material,a=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=a?t:e}else r instanceof Xs&&(r.renderOrder=t)})}function Jr(i){const e=io(i.seatMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=kt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,a=null;i.tableMesh?(a=io(i.tableMesh),s={x:kt((a.min.x+a.max.x)*.5),z:kt((a.min.z+a.max.z)*.5)}):i.tableCenter?s={x:kt(i.tableCenter.x),z:kt(i.tableCenter.z)}:s={x:kt(t.x+1),z:t.z};const l=i.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=i.tuckFraction??.22;let R=r*p;if(a){const P=c?a.max.x:a.min.x,w=Math.abs(P-t.x);R=Math.min(R,Math.max(0,w-.26))}u=kt(d*R)}const h=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),g={x:kt(t.x+u),y:kt(n-h),z:kt(t.z+f)},x=i.backMeshes??[],_=i.tableTopMeshes??[];us(x,l==="north"?jx:Fh),us(_,Nh,Kx);const m=l==="north"?{x:t.x,z:kt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:t,seatTopY:n,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:g,standPos:m,faceTarget:{x:s.x,z:s.z},bounds:Yc(e),backMeshes:x,tableTopMeshes:_}}function gr(i){const e=io(i.worktopMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=kt(e.max.y),r=i.standClearance??.62,s=i.lateralOffset??0;let a=t.x,l=t.z;switch(i.standSide){case"front":a=t.x+s,l=e.max.z+r;break;case"back":a=t.x+s,l=e.min.z-r;break;case"left":a=e.min.x-r,l=t.z+s;break;case"right":a=e.max.x+r,l=t.z+s;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:kt(a),z:kt(l)},d=t.x<c.x,u=i.activeRenderOrder??Jx,h=i.backMeshes??[],f=i.frontMeshes??[];return us(h,Bh),us(f,Oh),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:t,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Yc(e),backMeshes:h,frontMeshes:f}}class Qx{constructor(){We(this,"seats",new Map);We(this,"worktops",new Map);We(this,"seatCache",new Map);We(this,"worktopCache",new Map);We(this,"activeTierBySurface",new Map);We(this,"beds",new Map);We(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let n=this.seats.get(e.id);n||(n=new Map,this.seats.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=Jr(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let n=this.worktops.get(e.id);n||(n=new Map,this.worktops.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=gr(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const n of e){this.activeTierBySurface.set(n,t);const r=this.resolveSeatOpts(n,t);r&&this.seatCache.set(`${n}:${r.tier??0}`,Jr(r));const s=this.resolveWorktopOpts(n,t);s&&this.worktopCache.set(`${n}:${s.tier??0}`,gr(s))}}resolveSeatOpts(e,t){const n=this.seats.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return n.get(a)}resolveWorktopOpts(e,t){const n=this.worktops.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return n.get(a)}getSeat(e,t){const n=this.resolveSeatOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.seatCache.get(r);return s||(s=Jr(n),this.seatCache.set(r,s)),s}getWorktop(e,t){const n=this.resolveWorktopOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.worktopCache.get(r);return s||(s=gr(n),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const n=this.resolveSeatOpts(t);n&&this.seatCache.set(`${t}:${n.tier??0}`,Jr(n))}for(const t of this.worktops.keys()){const n=this.resolveWorktopOpts(t);n&&this.worktopCache.set(`${t}:${n.tier??0}`,gr(n))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let n=this.beds.get(e.id);n||(n=new Map,this.beds.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=mc(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const n=this.beds.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=n.get(r);if(!s){const c=[...n.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=r&&(d=u);s=n.get(d)}const a=`${e}:${s.tier??0}`;let l=this.bedCache.get(a);return l||(l=mc(s),this.bedCache.set(a,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const n=this.getSeat(t);n&&(e[t]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Fh,character:$x,front:Nh}})}for(const t of this.worktops.keys()){const n=this.getWorktop(t);n&&(e[t]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:Bh,character:n.activeRenderOrder,front:Oh}})}for(const t of this.beds.keys()){const n=this.getBed(t);n&&(e[t]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:pc,character:Hh,front:Xh}})}return e}}const pc=10,Hh=20,Xh=30;function mc(i){const e=io(i.mattressMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},n=e.max.x-e.min.x,r=i.headSide??"right",s=r==="right"?-1:1,a=i.standLateral??s*n*.35,l=i.standClearance??.42;return us(i.backMeshes??[],pc),us([i.mattressMesh],pc),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:t,mattressTopY:kt(e.max.y),headSide:r,standPos:{x:kt(t.x+a),z:kt(e.max.z+l)},faceTarget:{...t},bounds:Yc(e),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const za=new WeakMap,As=new Map,Jo=new Map;function e_(i,e){for(const t of i)t.traverse(n=>{if(!(n instanceof mt)&&!(n instanceof Xs))return;const r=(Array.isArray(n.material)?n.material:[n.material]).filter(a=>!!a&&a.side!==Sn);if(r.length===0)return;const s=za.has(n);if(e&&!s){za.set(n,n.renderOrder),n.renderOrder=Xh;for(const a of r){const l=As.get(a)??0;l===0&&Jo.set(a,a.depthTest),As.set(a,l+1),a.depthTest=!1}}else if(!e&&s){n.renderOrder=za.get(n),za.delete(n);for(const a of r){const l=(As.get(a)??1)-1;l<=0?(As.delete(a),a.depthTest=Jo.get(a)??!0,Jo.delete(a)):As.set(a,l)}}})}function t_(i,e,t,n){var l;if(e.setSeatSandwichMode(t,Hh),e_(i.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,a=(.3125-.5)*r+.43*r;e.group.position.set(kt(i.mattressCenter.x+.06),kt(i.mattressTopY-a-.08),kt(i.mattressCenter.z+.34)),e.setFlipX(i.headSide==="right")}let ui=null,gc=new Map,xc=new Map,hr=[],Ya=[],qc=[];const Bi=.22;function lo(i,e){return i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function _c(i,e){return{x:Math.max(e.minX,Math.min(e.maxX,i.x)),z:Math.max(e.minZ,Math.min(e.maxZ,i.z))}}function Gh(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function n_(i,e,t){let n=0,r=1;const s=e.x-i.x,a=e.z-i.z,l=[[-s,i.x-t.minX],[s,t.maxX-i.x],[-a,i.z-t.minZ],[a,t.maxZ-i.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>n&&(n=u)}else{if(u<n)return!1;u<r&&(r=u)}}return n<=r}function Ua(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5-.08,a=r.pos+r.width*.5+.08,l=[];for(const[c,d]of n)a<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),a<d-.12&&l.push([a,d]));n=l}return n}function i_(i){if(ui=i,gc=new Map,xc=new Map,hr=[],Ya=[],qc=[],!i)return;for(const t of i.rooms){gc.set(t.id,t);const n=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);xc.set(t.id,{minX:t.bounds.minX+n,maxX:t.bounds.maxX-n,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const a=t.doorways.filter(u=>u.wall==="N");for(const[u,h]of Ua(t.bounds.minX,t.bounds.maxX,a))hr.push({name:t.id+"-wall-N",rect:{minX:u,maxX:h,minZ:t.bounds.minZ-Bi,maxZ:t.bounds.minZ+Bi}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,h]of Ua(t.bounds.minX,t.bounds.maxX,l))hr.push({name:t.id+"-wall-S",rect:{minX:u,maxX:h,minZ:t.bounds.maxZ-Bi,maxZ:t.bounds.maxZ+Bi}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,h]of Ua(t.bounds.minZ,t.bounds.maxZ,c))hr.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-Bi,maxX:t.bounds.minX+Bi,minZ:u,maxZ:h}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,h]of Ua(t.bounds.minZ,t.bounds.maxZ,d))hr.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-Bi,maxX:t.bounds.maxX+Bi,minZ:u,maxZ:h}})}const e=new Set;for(const t of i.rooms)for(const n of t.doorways){let r,s,a;const c=n.isExterior?1.15:.55;if(n.wall==="N"?(r={x:n.pos,z:t.bounds.minZ},s={x:n.pos,z:t.bounds.minZ+.55},a={x:n.pos,z:t.bounds.minZ-c}):n.wall==="S"?(r={x:n.pos,z:t.bounds.maxZ},s={x:n.pos,z:t.bounds.maxZ-.55},a={x:n.pos,z:t.bounds.maxZ+c}):n.wall==="W"?(r={x:t.bounds.minX,z:n.pos},s={x:t.bounds.minX+.55,z:n.pos},a={x:t.bounds.minX-c,z:n.pos}):(r={x:t.bounds.maxX,z:n.pos},s={x:t.bounds.maxX-.55,z:n.pos},a={x:t.bounds.maxX+c,z:n.pos}),n.isExterior)Ya.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:a});else{const d=$c(a);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Ya.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:a}))}}}}function r_(i){qc=i}function $c(i){if(!ui)return null;for(const e of ui.rooms)if(lo(i,e.bounds))return e.id;return null}function co(i){const e=$c(i);if(e){const t=gc.get(e);if(t)return t.zone}return"yard"}function vu(i){for(const e of hr)if(lo(i,e.rect))return e.name;return null}function Vs(i,e=!1){let t=i.x,n=i.z;for(const r of hr){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&n>=s.minZ&&n<=s.maxZ){const a=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(n-s.minZ),d=Math.abs(s.maxZ-n),u=Math.min(a,l,c,d);u===d?n=s.maxZ+.05:u===c?n=s.minZ-.05:u===a?t=s.minX-.05:t=s.maxX+.05}}for(const r of qc)if(t>=r.minX&&t<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const s=Math.abs(t-r.minX),a=Math.abs(r.maxX-t),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),d=Math.min(s,a,l,c);d===c?n=r.maxZ+.05:d===l?n=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:n}}function bu(i,e,t){for(const n of t)if(n_(i,e,n))return!0;return!1}function Qo(i,e){if(!ui)return[e];const t=ui.houseFootprints;if(!bu(i,e,t))return[e];const n=[],r=.95;for(const f of t){const g=[{x:f.minX-r,z:f.minZ-r},{x:f.maxX+r,z:f.minZ-r},{x:f.minX-r,z:f.maxZ+r},{x:f.maxX+r,z:f.maxZ+r}];for(const x of g)t.some(_=>lo(x,_))||n.push(_c(x,ui.yardBounds))}const s=[i,...n,e],a=s.length,l=new Array(a).fill(1/0),c=new Array(a).fill(-1),d=new Array(a).fill(!1);l[0]=0;for(let f=0;f<a;f++){let g=-1;for(let x=0;x<a;x++)!d[x]&&(g===-1||l[x]<l[g])&&(g=x);if(g===-1||l[g]===1/0)break;d[g]=!0;for(let x=0;x<a;x++){if(d[x]||g===x||bu(s[g],s[x],t))continue;const _=l[g]+Gh(s[g],s[x]);_<l[x]&&(l[x]=_,c[x]=g)}}if(c[a-1]===-1)return[e];const u=[];let h=a-1;for(;h!==0&&h!==-1;)u.push(s[h]),h=c[h];return u.reverse(),u}function yu(i){if(!ui)return{point:i,nodeId:"yard"};const e=$c(i);if(e){const n=xc.get(e);return{point:Vs(_c(i,n)),nodeId:e}}let t=_c(i,ui.yardBounds);for(const n of ui.houseFootprints)if(lo(t,n)){const r=Math.abs(t.x-n.minX),s=Math.abs(n.maxX-t.x),a=Math.abs(t.z-n.minZ),l=Math.abs(n.maxZ-t.z),c=Math.min(r,s,a,l);c===r?t.x=n.minX-.35:c===s?t.x=n.maxX+.35:c===a?t.z=n.minZ-.35:t.z=n.maxZ+.35}return{point:Vs(t),nodeId:"yard"}}function s_(i,e,t=!1){if(!ui)return[e];const n=yu(i),r=yu(e);if(n.nodeId===r.nodeId)return n.nodeId==="yard"?Qo(n.point,r.point):[r.point];const s=[{node:n.nodeId,steps:[]}],a=new Set([n.nodeId]);let l=null;for(;s.length>0;){const f=s.shift();if(f.node===r.nodeId){l=f.steps;break}for(const g of Ya){let x=null,_=!0;g.roomA===f.node?(x=g.roomB,_=!0):g.roomB===f.node&&(x=g.roomA,_=!1),x&&!a.has(x)&&(a.add(x),s.push({node:x,steps:[...f.steps,{portal:g,forward:_}]}))}}if(!l)return[r.point];const c=[];let d=n.point,u=n.nodeId;for(const f of l){const g=f.forward?f.portal.pointA:f.portal.pointB,x=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...Qo(d,g)):c.push(g),c.push(f.portal.mid),c.push(x),d=x,u=f.forward?f.portal.roomB:f.portal.roomA}r.nodeId==="yard"?c.push(...Qo(d,r.point)):c.push(r.point);const h=[];for(const f of c){const g=h[h.length-1];(!g||Gh(g,f)>.08)&&h.push(f)}return h.length>0?h:[r.point]}const Gi=s_,Rs=new O;function Bn(i,e,t,n,r,s){const a=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;Rs.copy(e),Rs[n]=0,Rs.normalize();const d=.5*a/(a+l),u=1-Rs.angleTo(i)/c;return Math.sign(Rs[t])===1?u*d:l/(a+l)+d+d*(1-u)}class a_ extends Pi{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new O,c=new O,d=new O(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new O,_=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=d.x*Math.sign(l.x)+c.x*s,u[m+1]=d.y*Math.sign(l.y)+c.y*s,u[m+2]=d.z*Math.sign(l.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),f[p+0]=Bn(x,c,"z","y",s,n),f[p+1]=1-Bn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-Bn(x,c,"z","y",s,n),f[p+1]=1-Bn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-Bn(x,c,"x","z",s,e),f[p+1]=Bn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[p+0]=1-Bn(x,c,"x","z",s,e),f[p+1]=1-Bn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[p+0]=1-Bn(x,c,"x","y",s,e),f[p+1]=1-Bn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=Bn(x,c,"x","y",s,e),f[p+1]=1-Bn(x,c,"y","x",s,t);break}}}new Uc({color:3876632,transparent:!0,opacity:.22});function Le(i,e=16777215,t=.88,n=.04){return new di({map:i??void 0,color:e,roughness:t,metalness:n})}function ae(i,e,t,n,r=0,s=0,a=0,l,c=!0,d=!0){const u=Math.min(i,e,t),h=Math.min(l??u*.14,u*.35),f=h>.008?new a_(i,e,t,2,h):new Pi(i,e,t),g=new mt(f,n);return g.position.set(r,s,a),g.castShadow=c,g.receiveShadow=d,g}function ft(i,e,t,n,r,s=0,a=0,l=0,c=!0){const d=new mt(new js(i,e,t,n),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function xt(i,e,t=0,n=0,r=0,s=1,a=1,l=1,c=!0){const d=new mt(new ta(i,12,10),e);return d.position.set(t,n,r),d.scale.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function o_(i,e=1.25,t=1.05,n=!0){const r=new Mt,s=Le(i.cleanPlaster,16249574,.82),a=new di({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),l=Le(i.curtainCheck,16777215,.92),c=Le(i.woodFurniture,13082220,.85);r.add(ae(e-.12,t-.12,.04,a,0,0,0,.01,!1,!1));const d=.08;if(r.add(ae(e,d,.12,s,0,t*.5,.02,.015,!1)),r.add(ae(e+.08,d*1.15,.18,c,0,-t*.5,.04,.015,!1)),r.add(ae(d,t,.12,s,-e*.5,0,.02,.015,!1)),r.add(ae(d,t,.12,s,e*.5,0,.02,.015,!1)),r.add(ae(.04,t-.08,.07,s,0,0,.025,.008,!1)),r.add(ae(e-.08,.04,.07,s,0,.05,.025,.008,!1)),n){const u=Le(i.darkWood,6044708,.85);r.add(ft(.022,.022,e+.32,8,u,0,t*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const x of[-1,1]){const _=ae(e*.24,t*.92,.05,l,x*(e*.41),-.02,.09,.02,!1);r.add(_)}const h=Le(null,12081722,.86),f=Le(null,4749884,.9),g=Le(null,14170930,.82);r.add(ft(.07,.055,.1,8,h,0,-t*.5+.08,.11,!1)),r.add(xt(.085,f,0,-t*.5+.16,.11,1.3,.8,1,!1)),r.add(xt(.042,g,-.04,-t*.5+.22,.12,1,1,1,!1)),r.add(xt(.042,g,.045,-t*.5+.21,.1,1,1,1,!1))}return r}function l_(i,e,t=.72,n=.56){const r=new Mt,s=Le(i.darkWood,7030312,.82),a=Le(e==="cottage"?i.cottageArt:i.botanicalPrint,16777215,.9);return r.add(ae(t+.09,n+.09,.04,s,0,0,0,.012,!1)),r.add(ae(t,n,.02,a,0,0,.022,.005,!1,!1)),r}function Su(i,e,t,n,r=!1){const s=new Mt;s.position.set(e,0,t),s.rotation.y=n;const a=Le(null,16183266,.9),l=Le(null,r?10242860:3812388,.92),c=Le(null,14985376,.85),d=Le(null,15261384,.82),u=Le(null,2826780,.95),h=new mt(new Wn(1.6,1),new Zt({map:i.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.02,s.add(h);for(const[x,_]of[[-.44,-.21],[.42,-.21],[-.44,.21],[.42,.21]])s.add(ft(.065,.055,.56,8,a,x,.3,_)),s.add(ft(.058,.064,.08,8,u,x,.04,_,!1));s.add(xt(.42,a,0,.8,0,1.65,.92,.88)),s.add(xt(.34,l,-.18,.88,.03,1.15,.88,.92,!1)),s.add(xt(.28,l,.34,.84,-.04,.95,.85,.92,!1)),s.add(xt(.14,c,-.26,.49,0,1.1,.78,.95,!1));const f=ft(.19,.24,.42,10,a,.62,.9,0);f.rotation.z=-.58,s.add(f),s.add(xt(.22,l,.84,1,0,1.25,.96,.92)),s.add(xt(.15,c,1.06,.92,0,.85,.82,1.05,!1));for(const x of[-1,1]){const _=xt(.075,l,.78,1.08,x*.23,.65,.45,1.35,!1);s.add(_);const m=ft(.014,.032,.16,6,d,.78,1.19,x*.13,!1);m.rotation.x=x*.32,s.add(m)}const g=ft(.025,.018,.48,6,a,-.72,.66,0,!1);return g.rotation.z=.28,s.add(g),s.add(xt(.055,l,-.79,.44,0,.8,1.3,.8,!1)),s}function c_(i,e,t,n){const r=new Mt;r.position.set(e,0,t),r.rotation.y=n;const s=Le(null,8867116,.86),a=Le(null,6895902,.88),l=Le(null,2890256,.92),c=Le(null,15919320,.88),d=Le(null,2235158,.95),u=new mt(new Wn(1.75,1),new Zt({map:i.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.02,r.add(u);for(const[x,_]of[[-.48,-.19],[.46,-.19],[-.48,.19],[.46,.19]])r.add(ft(.06,.048,.76,8,a,x,.4,_)),r.add(ft(.052,.06,.09,8,d,x,.045,_,!1));r.add(xt(.38,s,0,.96,0,1.78,.88,.78)),r.add(xt(.34,s,-.42,.98,0,1.05,.95,.82,!1));const h=ft(.15,.24,.72,10,s,.62,1.32,0);h.rotation.z=-.45,r.add(h);const f=xt(.17,s,.94,1.54,0,1.65,.85,.78);f.rotation.z=-.35,r.add(f),r.add(xt(.08,c,1.12,1.48,0,.8,.7,.75,!1));for(const x of[-1,1]){const _=new mt(new Js(.045,.14,6),s);_.position.set(.84,1.7,x*.09),r.add(_)}for(let x=0;x<4;x++)r.add(xt(.085,l,.46+x*.1,1.24+x*.13,0,.9,1.25,.65,!1));const g=ft(.06,.03,.68,8,l,-.78,.78,0);return g.rotation.z=.24,r.add(g),r}function qr(i,e,t,n){const r=new Mt;r.position.set(i,0,e),r.rotation.y=t;const s=Le(null,n,.9),a=Le(null,13185318,.85),l=Le(null,15444278,.85);r.add(xt(.16,s,0,.2,0,1.25,.92,.88)),r.add(xt(.09,s,.16,.34,0,1,1.05,.92)),r.add(xt(.042,a,.16,.44,0,1.2,.9,.55,!1));const c=new mt(new Js(.032,.09,6),l);return c.rotation.z=-Math.PI/2,c.position.set(.26,.33,0),r.add(c),r.add(xt(.08,s,-.17,.27,0,.7,1.15,.6,!1)),r}function d_(i,e,t,n,r,s){const a=new Mt;a.position.set(e,t,n);const l=Le(i.castIronRelief,3882304,.62,.38),c=Le(null,13935690,.35,.65),d=Le(null,12084794,.4,.55),u=ae(1.12,.88,.74,l,0,.44,0,.05);a.add(u),a.add(ae(1.18,.07,.78,l,0,.89,0,.025));const h=ft(.018,.018,1.06,8,c,0,.82,.42,!1);h.rotation.z=Math.PI/2,a.add(h),a.add(ae(.42,.36,.05,l,.22,.46,.37,.02,!1)),a.add(ae(.32,.22,.05,l,-.26,.54,.37,.015,!1)),a.add(ft(.095,.11,2.05,10,l,-.28,1.92,-.2));for(const[f,g,x]of[[-.24,.02,.17],[.24,-.04,.15]])a.add(ft(x,x,.025,12,Le(null,r?s?16750648:15229984:2500651,.5),f,.935,g,!1));return r&&(a.add(ae(.24,.1,.04,new Zt({color:s?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),a.add(xt(.14,d,.24,1.04,-.04,1,.82,1)),a.add(ft(.17,.15,.2,12,Le(i.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:a,bodyMesh:u}}function el(i,e,t,n,r=1){const s=new Mt;s.position.set(e,t,n),s.scale.setScalar(r);const a=Le(null,10251836,.5,.35),l=new di({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});s.add(ft(.055,.075,.18,10,a,0,.09,0,!1)),s.add(ft(.085,.15,.18,12,l,0,.25,0,!1));const c=new mt(new Wn(.65,.65),new Zt({map:i.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:wl}));return c.position.set(0,.24,.04),s.add(c),s}function Mu(i,e,t,n,r,s){const a=new Mt;a.position.set(e,0,t);const l=Le(i.faluRed,10177336,.9),c=Le(i.darkWood,6373929,.9),d=Le(i.roofShingle,13149314,.88),u=Le(null,14728290,.94);a.add(ae(n,s,.16,l,0,s*.5,-r*.5,.02)),a.add(ae(.16,s,r,l,-n*.5,s*.5,0,.02)),a.add(ae(.16,s,r,l,n*.5,s*.5,0,.02));for(const f of[-n*.48,n*.48])a.add(ae(.17,s*1.06,.17,c,f,s*.53,r*.46,.02));a.add(ae(n+.15,.14,.14,c,0,s+.02,r*.46,.02));const h=ae(n+.55,.15,r+.65,d,0,s+.16,.04,.03);return h.rotation.x=-.17,a.add(h),a.add(xt(.55,u,-.3,.32,-r*.16,1.5,.72,.95)),a.add(xt(.42,u,.55,.26,-r*.14,1.25,.65,.85)),a}function u_(i,e,t){const n=new Mt;n.position.set(e,.12,t);const r=Le(i.castIron,2895668,.55,.45),s=Le(null,12859943,.38,.22),a=Le(i.castIron,5659746,.5,.5),l=Le(null,13935690,.32,.68),c=Le(null,10377784,.42,.55),d=Le(null,1974050,.92,.05),u=.94,h=.66,f=.62;for(const[m,p]of[[-u*.5,-f*.5],[u*.5,-f*.5],[-u*.5,f*.5],[u*.5,f*.5]])n.add(ft(.024,.024,h,8,r,m,h*.5+.08,p));for(const m of[.1,h+.06]){for(const p of[-f*.5,f*.5]){const R=ft(.022,.022,u,8,r,0,m,p,!1);R.rotation.z=Math.PI/2,n.add(R)}for(const p of[-u*.5,u*.5]){const R=ft(.022,.022,f,8,r,p,m,0,!1);R.rotation.x=Math.PI/2,n.add(R)}}n.add(ae(.84,.22,.52,s,0,.58,0,.08)),n.add(ft(.055,.06,.06,10,l,-.18,.72,.04,!1));const g=ft(.18,.19,.42,12,a,-.14,.3,-.02);g.rotation.z=Math.PI/2,n.add(g);const x=ft(.14,.14,.09,12,s,-.37,.3,.02);x.rotation.z=Math.PI/2,n.add(x),n.add(ae(.04,.09,.04,d,-.43,.36,.08,.01,!1)),n.add(ft(.055,.06,.24,10,c,-.26,.46,-.24)),n.add(ft(.032,.036,.36,8,r,-.26,.7,-.26)),n.add(ae(.32,.34,.08,r,.28,.3,.26,.02)),n.add(ft(.055,.055,.025,12,Le(null,15920088,.4),.22,.36,.31,!1).rotateX(Math.PI/2)),n.add(ae(.06,.04,.03,new Zt({color:5046120}),.36,.38,.31,.008,!1,!1)),n.add(ft(.035,.035,.04,8,l,.32,.22,.31,!1).rotateX(Math.PI/2));for(const m of[-.33,.33]){const p=ft(.14,.14,.07,14,d,.34,.14,m);p.rotation.x=Math.PI/2,n.add(p);const R=ft(.055,.055,.08,10,l,.34,.14,m,!1);R.rotation.x=Math.PI/2,n.add(R)}for(const m of[-.26,.26])n.add(ft(.045,.05,.09,8,d,-.38,.045,m,!1));const _=ft(.02,.02,.44,8,d,-.62,.56,0,!1);return _.rotation.x=Math.PI/2,n.add(_),n}function h_(i,e,t,n=0,r=2){const s=new Mt;s.position.set(e,0,t),s.rotation.y=n;const a=Le(i.woodFurniture,13804394,.86),l=Le(i.woodFurniture,12488022,.88),c=Le(i.darkWood,9068088,.88),d=Le(null,4074012,.98),u=Le(null,5913894,.97),h=[Le(null,7311166,.92),Le(null,10135114,.92),Le(null,11897404,.92)],f=Le(null,14204010,.94),g=Le(i.castIron,12107974,.35,.7),x=Le(i.cardboard,12755050,.96),_=r>=2,m=_?1.9:1.05,p=1,R=.86,P=.09,w=_?[-m/2,0,m/2]:[-m/2,m/2];for(const Z of w)for(const G of[-p/2,p/2])s.add(ae(P,R+.1,P,c,Z,(R+.1)/2,G,.02));const B=.12,z=4;for(let Z=0;Z<z;Z++){const G=.09+Z*.2,j=Z%2===0?a:l;for(const te of[-p/2-.012,p/2+.012])s.add(ae(m+P,B,.045,j,0,G,te,.018));for(const te of[-m/2-.012,m/2+.012])s.add(ae(.045,B,p+P,j,te,G,0,.018));_&&s.add(ae(.04,B,p,l,0,G,0,.014,!1))}const A=_?[-m/4,m/4]:[0],L=_?m/2:m;if(A.forEach((Z,G)=>{const j=G===0?.78:.66;s.add(xt(.42,d,Z,j-.08,0,L*.95/.84,.55,p*.8/.84)),s.add(xt(.2,u,Z+.1,j+.08,.08,1.3,.5,1,!1));for(let te=0;te<7;te++){const ne=Z+Math.sin(te*2.3+G)*L*.34,ce=Math.cos(te*1.7+G*.8)*p*.28,oe=ae(.13,.018,.08,te%3===0?f:h[te%3],ne,j+.12+te%2*.02,ce,.006,!1,!1);oe.rotation.set(te%3*.25,te*.9,te%2*.3-.15),s.add(oe)}}),_){const Z=new Mt;Z.position.set(-m/4,R+.08,-p/2-.02),Z.rotation.x=-1.05;for(let G=0;G<4;G++)Z.add(ae(m/2-.06,.035,.22,G%2?l:a,0,.02,.14+G*.24,.012));Z.add(ae(.06,.04,p-.02,c,-m/4+.1,.045,p/2,.01,!1)),Z.add(ae(.06,.04,p-.02,c,m/4-.1,.045,p/2,.01,!1)),s.add(Z);for(const G of[-m/4-.25,-m/4+.25])s.add(ft(.025,.025,.1,8,Le(null,12884552,.35,.6),G,R+.08,-p/2-.03,!1).rotateZ(Math.PI/2))}const S=new Mt;S.position.set(m/2+.16,0,.22),S.rotation.z=-.26,S.rotation.x=.08,S.add(ft(.02,.024,1.35,8,a,0,.72,0)),S.add(ae(.16,.05,.04,g,0,.1,0,.012,!1));for(const Z of[-.06,-.02,.02,.06])S.add(ft(.008,.012,.26,6,g,Z,.02,0,!1));S.add(ae(.12,.035,.035,c,0,1.42,0,.012,!1)),s.add(S);const b=xt(.26,x,-m/2-.28,.24,p/2-.05,1,.95,.9);s.add(b),s.add(ft(.07,.11,.12,8,x,-m/2-.28,.5,p/2-.05,!1));const U=ft(.075,.075,.025,8,c,-m/2-.28,.47,p/2-.05,!1);return s.add(U),s.add(xt(.07,d,-m/2-.2,.03,p/2+.2,1.4,.35,1.1,!1)),s}function wu(i,e,t,n,r=0,s=2){const a=new Mt;a.position.set(e,t,n),a.rotation.y=r;const l=Le(i.storybookPine,14859654,.84),c=Le(i.storybookPine,13146722,.86),d=Le(i.workbenchTop,15981746,.78),u=Le(i.woodFurniture,13212258,.86),h=Le(i.castIron,5210022,.42,.45),f=Le(null,14081506,.28,.8),g=Le(i.darkWood,11038782,.8),x=Le(null,14270602,.95),_=Le(i.storybookPine,15255702,.84),m=1.5,p=.07;a.add(ae(m+.08,.1,.05,c,0,1.78,.04,.02,!1));for(const G of[1.62,1.28]){a.add(ae(m,.075,.06,l,0,G,p,.02,!1));for(const j of[-.6,-.3,0,.3,.6]){const te=ft(.014,.014,.07,6,c,j,G,p+.05,!1);te.rotation.x=Math.PI/2,a.add(te)}}for(const G of[-m/2,m/2])a.add(ae(.06,.62,.045,c,G,1.46,.04,.015,!1));const R=new Mt;R.position.set(-.46,1.6,p+.07),R.rotation.z=-.08;const P=ae(.56,.13,.014,f,.06,-.2,0,.004,!1);R.add(P);for(let G=0;G<9;G++)R.add(ae(.025,.025,.012,f,-.18+G*.058,-.275,0,.003,!1,!1));R.add(ae(.1,.2,.035,g,-.27,-.17,.004,.02,!1)),R.add(ae(.05,.08,.04,Le(null,3811868,.8),-.27,-.17,.006,.01,!1,!1)),a.add(R);const w=new Mt;w.position.set(-.02,1.6,p+.07),w.add(ae(.035,.36,.03,g,0,-.2,0,.01,!1)),w.add(ae(.2,.065,.06,Le(i.castIron,6975608,.4,.6),.01,-.02,0,.015,!1)),a.add(w);const B=new Mt;B.position.set(.28,1.6,p+.07),B.rotation.z=.12,B.add(ae(.04,.32,.02,f,0,-.19,0,.006,!1)),B.add(ae(.1,.08,.025,f,0,-.02,0,.012,!1)),B.add(ae(.08,.06,.025,f,0,-.36,0,.012,!1)),a.add(B);const z=new mt(new Kr(.11,.032,8,18),x);z.position.set(.58,1.42,p+.08),z.castShadow=!0,a.add(z);const A=new mt(new Kr(.075,.026,8,16),x);A.position.set(.58,1.42,p+.1),a.add(A),a.add(ft(.012,.012,.16,6,x,.6,1.2,p+.09,!1));for(const[G,j]of[[-.5,13208138],[-.36,11892284]])a.add(ae(.035,.12,.03,Le(null,j,.8),G,1.2,p+.07,.008,!1)),a.add(ae(.022,.14,.012,f,G,1.07,p+.07,.004,!1));a.add(ae(.24,.07,.08,c,.02,1.12,p+.08,.02,!1));const L=.84,S=ae(1.62,.13,.7,d,0,L,.5,.03);S.castShadow=!1,a.add(S);for(const G of[.32,.5,.68])a.add(ae(1.58,.006,.012,c,0,L+.066,G,.002,!1,!1));const b=Le(i.darkWood,9067060,.86);for(const G of[-.62,.62]){for(const j of[.24,.76]){const te=ae(.11,L-.05,.11,b,G+(G<0?-.04:.04)*(j>.5?1:.4),(L-.05)/2,j,.025);te.rotation.x=j>.5?-.1:.1,te.rotation.z=G<0?.08:-.08,a.add(te)}for(const j of[-1,1]){const te=ae(.05,.62,.045,b,G,.4,.5,.012);te.rotation.x=j*.72,a.add(te)}a.add(ae(.12,.06,.66,b,G,.05,.5,.015))}a.add(ae(1.24,.07,.08,b,0,.16,.5,.018)),a.add(ae(.26,.2,.07,h,-.52,L-.1,.88,.02)),a.add(ae(.26,.16,.06,h,-.52,L+0,.93,.02));const U=ft(.018,.018,.2,8,f,-.52,L-.08,.98,!1);U.rotation.x=Math.PI/2,a.add(U);const Z=ft(.012,.012,.26,8,f,-.52,L-.08,1.07,!1);Z.rotation.z=Math.PI/2,a.add(Z);for(const G of[-.65,-.39])a.add(xt(.025,g,G,L-.08,1.07,1,1,1,!1));if(a.add(ae(.5,.06,.16,_,.18,L+.095,.46,.012)),a.add(ae(.16,.05,.07,c,.52,L+.09,.66,.015,!1)),s>=1){for(let j=0;j<3;j++){const te=ae(.16,1.25-j*.08,.035,j%2?_:l,1.02+j*.05,(1.25-j*.08)/2,.2+j*.06,.008);te.rotation.x=-.2,te.rotation.z=-.06,a.add(te)}a.add(ae(.42,.2,.24,c,-1.02,.1,.62,.02)),a.add(ae(.44,.04,.26,l,-1.02,.22,.62,.012));const G=new mt(new Kr(.07,.012,6,12,Math.PI),u);G.position.set(-1.02,.24,.62),a.add(G);for(let j=0;j<7;j++){const te=new mt(new Kr(.035+j%3*.012,.009,5,10,Math.PI*1.4),Le(null,j%2?15850672:15124624,.9));te.position.set(-.3+j*.13,.012,1+Math.sin(j*1.9)*.16),te.rotation.set(Math.PI/2,0,j*.8),a.add(te)}}return{group:a,bench:S}}function f_(i,e,t,n){const r=new Mt,s=e.maxX-e.minX,a=e.maxZ-e.minZ,l=(e.minX+e.maxX)*.5,c=(e.minZ+e.maxZ)*.5,d=Math.max(.16,t*.85),u=s<3.4,h=Le(i.storybookPine,14725232,.82),f=Le(i.storybookPine,13671516,.84),g=Le(i.storybookPine,12157516,.86),x=Le(null,16315626,.62),_=Le(null,7312296,.7),m=Le(null,15853260,.72),p=Le(null,12608826,.86),R=Le(null,4862498,.98),P=Le(null,5209402,.9),w=Le(null,14168618,.78),B=Le(null,13935690,.32,.68),z=new di({color:16770736,emissive:16757844,emissiveIntensity:.9,roughness:.35}),A=Le(null,13218958,.95),L=ae(s,d,a,h,l,d/2,c,.03);r.add(L);const S=Math.max(3,Math.round(a/.22));for(let Re=1;Re<S;Re++){const Fe=e.minZ+a*Re/S;r.add(ae(s-.06,.008,.018,f,l,d+.003,Fe,.002,!1,!1))}r.add(ae(s+.04,.06,.07,g,l,d-.03,e.maxZ+.01,.015,!1));const b=u?1.25:1.9,U=3;for(let Re=0;Re<U;Re++){const Fe=d*((U-Re)/U),q=e.maxZ+.16+Re*.3;r.add(ae(b-Re*0,Fe,.3,Re%2?f:h,n,Fe/2,q,.025))}const Z=.92,G=(Re,Fe,q=!1)=>{const st=q?Z+.12:Z;r.add(ae(.11,st,.11,x,Re,d+st/2,Fe,.025)),r.add(xt(.075,x,Re,d+st+.06,Fe)),r.add(ae(.15,.04,.15,x,Re,d+.02,Fe,.01,!1))},j=(Re,Fe,q,st)=>{const wt=Math.hypot(q-Re,st-Fe);if(wt<.25)return;const _t=Math.abs(q-Re)>Math.abs(st-Fe),H=(Re+q)/2,nn=(Fe+st)/2;for(const[lt,Be]of[[Z-.02,.07],[.16,.05]])r.add(_t?ae(wt,Be,.06,x,H,d+lt,nn,.015,!1):ae(.06,Be,wt,x,H,d+lt,nn,.015,!1));const vt=Math.max(1,Math.floor(wt/.2));for(let lt=1;lt<vt;lt++){const Be=lt/vt,Ct=Re+(q-Re)*Be,Ve=Fe+(st-Fe)*Be;r.add(ae(.045,Z-.2,.045,x,Ct,d+.16+(Z-.2)/2,Ve,.012,!1)),lt%2===0&&r.add(xt(.035,x,Ct,d+Z*.55,Ve,1,1.3,1,!1))}},te=.1,ne=e.minX+te,ce=e.maxX-te,oe=e.minZ+te,Se=e.maxZ-te;G(ne,oe),G(ne,Se,!0),G(ce,oe),G(ce,Se,!0),j(ne,oe,ne,Se),j(ce,oe,ce,Se);const Ue=b/2+.12,be=n-Ue,De=n+Ue;be-ne>.3&&(G(be,Se,!0),j(ne,Se,be,Se)),ce-De>.3&&(G(De,Se,!0),j(De,Se,ce,Se));const ot=u?l:Math.max(e.minX+.95,be-1.05);if(!u){const Fe=e.minZ+.42;r.add(ae(1.35,.08,.42,_,ot,d+.42,Fe,.025));for(const st of[-1.35/2+.08,1.35/2-.08])r.add(ae(.06,.4,.38,m,ot+st,d+.2,Fe,.015));r.add(ae(1.35,.07,.05,m,ot,d+.86,Fe-.18,.015,!1)),r.add(ae(1.35,.06,.05,_,ot,d+.62,Fe-.18,.015,!1));const q=Math.max(3,Math.round(1.35/.16));for(let st=0;st<=q;st++){const wt=ot-.675+.06+1.23*st/q;r.add(ft(.018,.022,.4,6,m,wt,d+.64,Fe-.18,!1))}for(const st of[-1.35/2+.04,1.35/2-.04])r.add(ae(.05,.5,.05,_,ot+st,d+.66,Fe-.18,.012,!1))}if(u){const Re=e.minX+.42,Fe=c;r.add(ae(.34,.07,.78,_,Re,d+.4,Fe,.02));for(const q of[-.3,.3])r.add(ae(.3,.38,.05,m,Re,d+.19,Fe+q,.012));r.add(ae(.05,.42,.78,m,Re-.15,d+.64,Fe,.012,!1)),r.add(ae(.05,.06,.8,_,Re-.15,d+.86,Fe,.012,!1))}const de=(Re,Fe)=>{r.add(ft(.16,.12,.24,10,p,Re,d+.12,Fe)),r.add(ft(.175,.175,.05,10,p,Re,d+.25,Fe,!1)),r.add(ft(.14,.14,.02,10,R,Re,d+.27,Fe,!1)),r.add(xt(.17,P,Re,d+.36,Fe,1.1,.7,1.1));for(let q=0;q<5;q++){const st=q*1.3;r.add(xt(.055,w,Re+Math.cos(st)*.11,d+.44+q%2*.03,Fe+Math.sin(st)*.11,1,.8,1,!1))}};de(be-.28,Se-.3),de(De+.28,Se-.3);const Me=u?.8:1.05;r.add(ae(Me,.018,.46,A,n,d+.012,e.minZ+.42,.006,!1,!0));for(const Re of[-.14,0,.14])r.add(ae(Me-.12,.006,.05,Le(null,Re===0?9194042:7307148,.95),n,d+.024,e.minZ+.34+Re,.002,!1,!1));const ke=ce-.32,Ce=Se-.22;return r.add(ft(.035,.045,1.55,8,Le(i.darkWood,4863012,.8),ke,d+.78,Ce)),r.add(ae(.2,.04,.2,B,ke,d+1.56,Ce,.01,!1)),r.add(ae(.17,.24,.17,z,ke,d+1.7,Ce,.03,!1)),r.add(ae(.22,.05,.22,B,ke,d+1.84,Ce,.012,!1)),r.add(xt(.035,B,ke,d+1.9,Ce,1,1,1,!1)),{group:r,deck:L}}const vc=new Uc({color:3876632,transparent:!0,opacity:.24});function we(i,e=16777215,t=.9,n=.04){return new di({map:i??void 0,color:e,roughness:t,metalness:n})}function xe(i,e,t,n,r=0,s=0,a=0,l=!0,c=!0,d=!0){const u=new Pi(i,e,t),h=new mt(u,n);return h.position.set(r,s,a),h.castShadow=c,h.receiveShadow=d,l&&h.add(new gh(new Zp(u),vc)),h}function At(i,e,t,n,r,s=0,a=0,l=0,c=!0){const d=new mt(new js(i,e,t,n),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function tl(i){const e=new Set;for(i.traverse(t=>{if(t instanceof mt||t instanceof gh){t.geometry&&t.geometry.dispose();const n=t.material;Array.isArray(n)?n.forEach(r=>{r!==vc&&e.add(r)}):n&&n!==vc&&e.add(n)}}),e.forEach(t=>t.dispose());i.children.length>0;)i.remove(i.children[0])}function Eu(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5,a=r.pos+r.width*.5,l=[];for(const[c,d]of n)a<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),a<d-.06&&l.push([a,d]));n=l}return n}function p_(i,e,t,n,r=1,s){const a=new Mt;if(a.position.set(e,0,t),a.scale.setScalar(r),n==="spruce"){a.add(At(.14,.22,1.8,7,we(i.darkWood,6045224),0,.9,0));const l=we(i.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new mt(new Js(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,a.add(d),s.push({mesh:d,kind:"spruce"})}}else{a.add(At(.11,.16,2.5,7,we(i.birchBark,15920610),0,1.25,0));const l=we(i.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new mt(new Qs(h,1),l);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,a.add(f),s.push({mesh:f,kind:"birch"})}}return a}function nl(i,e,t=1.6){const n=new Mt,r=1.05,s=1.8,a=(l,c,d,u,h=!1)=>{const f=Math.hypot(d-l,u-c),g=Math.max(2,Math.round(f/s));for(let m=0;m<=g;m++){const p=m/g,R=l+(d-l)*p,P=c+(u-c)*p;h&&Math.abs(p-.5)*f<t*.5||n.add(xe(.11,r,.11,e,R,r*.5,P,!1))}const x=Math.atan2(u-c,d-l),_=(m,p)=>{const R=l+(d-l)*((m+p)*.5),P=c+(u-c)*((m+p)*.5),w=f*(p-m);if(!(w<.2))for(const B of[.42,.82]){const z=xe(w,.08,.06,e,R,B,P,!1);z.rotation.y=-x,n.add(z)}};if(h&&f>t+.5){const m=t*.5/f;_(0,.5-m),_(.5+m,1)}else _(0,1)};return a(i.minX,i.minZ,i.maxX,i.minZ,!1),a(i.minX,i.maxZ,i.maxX,i.maxZ,!0),a(i.minX,i.minZ,i.minX,i.maxZ,!1),a(i.maxX,i.minZ,i.maxX,i.maxZ,!1),n}function m_(i,e,t="farm_1_courtyard",n,r){const s=Qi(t),a=Gs(t),l=new Mt;l.name="BlueprintWorld_"+s.id,i_(s);const c=[],d=[],u=[],h=new Map,f=new Map,g=new Qx,x=new Map,_=new Map,m=new Map,p={},R=new Set,P=[],w=[],B=[];let z=null,A=null,L=null,S=[],b=0;const U={...On(2),...n??{}},Z=new Map;for(const v of s.rooms)if(v.kind==="flex"){const C=r==null?void 0:r[v.id];Z.set(v.id,{role:(C==null?void 0:C.role)??v.defaultRole,tier:(C==null?void 0:C.tier)??2})}const G=s.groundStyle==="urban_cobble",j=G?we(i.stoneFoundation,10196363,.95):we(i.summerTerrain,s.groundStyle==="suburban_lawn"?14213828:16777215,.96),te=i.baseFacades[s.id]??i.faluRed,ne=we(te,16777215,.88),ce=we(i.cleanPlaster,s.trimColor,.84);we(i.kitchenWallpaper,15391942,.9);const oe=s.groundStyle==="suburban_lawn"||G?13939346:13215882,Se=we(i.roofShingle,oe,.88),Ue=we(i.stoneFoundation,11051156,.94),be=we(i.woodFurniture,13212776,.86),De=we(i.darkWood,10121288,.88),ot=we(i.castIron,3750976,.65,.35),de=we(null,12098676,.96),Me=we(null,9334602,.96),ke=we(null,6045222,.98),Ce=we(null,6196282,.92),Re=new di({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Fe=new mt(new Wn(78,68),j);if(Fe.rotation.x=-Math.PI/2,Fe.position.y=0,Fe.receiveShadow=!0,Fe.name="ground-plane",l.add(Fe),c.push(Fe),s.outdoor.courtyardRect){const v=s.outdoor.courtyardRect,C=v.maxX-v.minX,N=v.maxZ-v.minZ,X=s.groundStyle==="hillside"?.14:.02,I=xe(C,.04,N,de,(v.minX+v.maxX)*.5,X,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(I),c.push(I)}if(s.outdoor.porch){const v=s.outdoor.porch,C=v.maxX-v.minX,N=v.maxZ-v.minZ,X=(v.minX+v.maxX)*.5,I=(v.minZ+v.maxZ)*.5,ge=xe(C,s.floorY*.85,N,be,X,s.floorY*.425,I,!0);l.add(ge),c.push(ge);const pe=s.id==="house_3_veranda"?-1.4:X,ve=f_(i,v,s.floorY,pe);l.add(ve.group)}if(s.groundStyle==="suburban_lawn"){const v=s.outdoor.frontFence.z+1.8;l.add(xe(48,.03,2.6,we(null,7105124,.94),0,.015,v,!1,!1,!0))}if(G){const v=s.outdoor.frontFence.z+2.2;l.add(xe(52,.03,3.4,we(null,6052696,.94),0,.015,v,!1,!1,!0)),l.add(xe(52,.05,1.3,we(i.stoneFoundation,12104100,.92),0,.025,s.outdoor.frontFence.z+.65,!1,!1,!0));for(const I of[-10.6,10.6])l.add(At(.06,.09,3.3,8,ot,I,1.65,s.outdoor.frontFence.z+.75)),l.add(xt(.2,new di({color:16771252,emissive:16758861,emissiveIntensity:.85,roughness:.4}),I,3.42,s.outdoor.frontFence.z+.75,1,1.15,1,!1));const C=we(i.cleanPlaster,12089954,.9),N=we(i.cleanPlaster,13087882,.9);l.add(ae(4.2,4.4,16,C,-19.2,2.2,-1.2,.06)),l.add(ae(4.6,.25,16.5,Se,-19.2,4.5,-1.2,.04)),l.add(ae(4.2,4.2,16,N,19.2,2.1,-1.2,.06)),l.add(ae(4.6,.25,16.5,Se,19.2,4.3,-1.2,.04));const X=Math.min(-11.4,s.yardBounds.minZ-.6);for(let I=-12;I<=12;I+=3)l.add(xt(.75,we(null,4943426,.94),I,.55,X,1.4,.9,.85))}if(s.outdoor.urbanPatio){const v=s.outdoor.urbanPatio,C=v.maxX-v.minX,N=v.maxZ-v.minZ,X=(v.minX+v.maxX)*.5,I=(v.minZ+v.maxZ)*.5,ge=ae(C,.14,N,we(i.storybookPine,12754548,.88),X,.07,I,.03,!1,!0);l.add(ge),c.push(ge);const pe=.72,ve=(Pe,ye,Ee,qe)=>{const dt=Math.hypot(Ee-Pe,qe-ye),Ie=Math.atan2(qe-ye,Ee-Pe),He=xe(dt,.06,.06,ot,(Pe+Ee)*.5,pe,(ye+qe)*.5,!1);He.rotation.y=-Ie,l.add(He);const tt=Math.max(2,Math.round(dt/1.4));for(let ct=0;ct<=tt;ct++){const jt=ct/tt;l.add(xe(.05,pe,.05,ot,Pe+(Ee-Pe)*jt,pe*.5,ye+(qe-ye)*jt,!1))}};ve(v.minX,v.minZ,v.maxX,v.minZ),ve(v.maxX,v.minZ,v.maxX,v.maxZ)}for(const v of s.outdoor.dirtLanes??[]){const C=v.maxX-v.minX,N=v.maxZ-v.minZ,X=xe(C,.03,N,Me,(v.minX+v.maxX)*.5,.015,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(X),c.push(X)}if(s.groundStyle==="hillside"){const v=xe(24,.18,15.5,we(i.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(v),c.push(v)}if(s.outdoor.stoneTerraces){const v=we(i.mossyStone,9407101,.95);for(const C of s.outdoor.stoneTerraces){const N=Math.hypot(C.x2-C.x1,C.z2-C.z1),X=Math.atan2(C.z2-C.z1,C.x2-C.x1),I=xe(N,C.height,.55,v,(C.x1+C.x2)*.5,C.height*.5,(C.z1+C.z2)*.5,!0);I.rotation.y=-X,l.add(I)}}if(s.outdoor.streamCreek){const v=s.outdoor.streamCreek,C=v.xMax-v.xMin,N=v.zMax-v.zMin,X=(v.xMin+v.xMax)*.5,I=(v.zMin+v.zMax)*.5;l.add(xe(C+1,.06,N,we(i.mossyStone,6056024,.95),X,.01,I,!1,!1,!0));const ge=new di({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});z=new mt(new Wn(C,N),ge),z.rotation.x=-Math.PI/2,z.position.set(X,.06,I),l.add(z);for(let pe=0;pe<14;pe++){const ve=v.zMin+1.5+pe*2,Pe=v.xMax-.15+(pe%3-1)*.22,ye=new mt(new Qs(.28+pe%3*.08,0),we(i.mossyStone,8882562));ye.position.set(Pe,.12,ve),ye.scale.set(1.2,.55,1),l.add(ye)}}for(const v of s.outdoor.trees)l.add(p_(i,v.x,v.z,v.kind,v.scale??1,P));const q=s.floorY,st=s.wallHeight,wt=.22;for(const v of s.houseFootprints){const C=v.maxX-v.minX+.35,N=v.maxZ-v.minZ+.35;l.add(xe(C,q,N,Ue,(v.minX+v.maxX)*.5,q*.5,(v.minZ+v.maxZ)*.5,!0))}const _t=(v,C)=>{const N=v.bounds,X=(N.minX+N.maxX)*.5,I=(N.minZ+N.maxZ)*.5,ge=C==="N"?{x:X,z:N.minZ-.35}:C==="S"?{x:X,z:N.maxZ+.35}:C==="W"?{x:N.minX-.35,z:I}:{x:N.maxX+.35,z:I};return s.rooms.some(pe=>pe.id!==v.id&&ge.x>=pe.bounds.minX&&ge.x<=pe.bounds.maxX&&ge.z>=pe.bounds.minZ&&ge.z<=pe.bounds.maxZ)},H={wood:we(i.pineFloor,15258804,.88),checkered:we(i.pineFloor,14206630,.85),tile:we(i.stoneFoundation,13225928,.82),barn_plank:we(i.dustyFloor,12097128,.94)},nn=i.baseWallpapers[s.id]??i.bedroomWallpaper,vt=v=>v.kind==="barn"||v.defaultRole==="workshop"?we(i.workshopWall,15919318,.9):we(nn,16777215,.88),lt=new Set;for(const v of s.rooms){const C=v.bounds,N=C.maxX-C.minX,X=C.maxZ-C.minZ,I=(C.minX+C.maxX)*.5,ge=(C.minZ+C.maxZ)*.5,pe=xe(N,.06,X,H[v.floorStyle],I,q,ge,!1,!1,!0);if(pe.name="floor-"+v.id,l.add(pe),c.push(pe),v.floorStyle==="checkered"){const ye=ae(Math.min(2.6,N*.58),.016,Math.min(1.6,X*.44),we(i.ragRug,16777215,.95),I,q+.038,ge+.28,.008,!1,!0);l.add(ye)}const ve=vt(v),Pe=ye=>{const Ee=_t(v,ye);if(Ee&&(ye==="S"||ye==="E"))return;const qe=ye==="N"?C.minZ:ye==="S"?C.maxZ:ye==="W"?C.minX:C.maxX,dt=ye+"_"+Math.round(qe*10)+"_"+v.id;if(lt.has(dt))return;lt.add(dt);const Ie=v.doorways.filter(ct=>ct.wall===ye),He=!Ee&&ye==="S",tt=He?.62:Ee?2.05:st;if(ye==="N"||ye==="S"){const ct=ye==="N"?C.minZ:C.maxZ,jt=Eu(C.minX,C.maxX,Ie),hn=Ee?[ce,ce,ce,ce,ve,ve]:ye==="N"?[ne,ne,ce,ne,ve,ne]:[ne,ne,ce,ne,ne,ve];for(const[Tt,Jt]of jt){const rn=Jt-Tt;if(rn<.08)continue;const Ut=(Tt+Jt)*.5;if(l.add(xe(rn,tt,wt,hn,Ut,q+tt*.5,ct,!0)),He)l.add(ae(rn,.08,wt+.06,ce,Ut,q+tt+.03,ct,.02,!1));else if(!Ee&&ye==="N"&&rn>=2){const Wt=o_(i,Math.min(1.25,rn*.44),1.02,v.kind!=="barn");Wt.position.set(Ut,q+tt*.58,ct+wt*.42),l.add(Wt)}else if(Ee&&ye==="N"&&rn>=1.8&&v.kind!=="barn"){const Wt=l_(i,v.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Wt.position.set(Ut,q+1.48,ct+wt*.52),l.add(Wt)}}for(const Tt of Ie)Tt.isExterior&&ye==="S"&&(l.add(ae(Tt.width+.45,q*.55,.55,De,Tt.pos,q*.28,ct+.32,.03)),l.add(ae(Tt.width+.55,q*.28,.38,De,Tt.pos,q*.14,ct+.72,.025)))}else{const ct=ye==="W"?C.minX:C.maxX,jt=Eu(C.minZ,C.maxZ,Ie),hn=Ee?[ve,ve,ce,ce,ce,ce]:ye==="W"?[ve,ne,ce,ne,ne,ne]:[ne,ve,ce,ne,ne,ne];for(const[Tt,Jt]of jt){const rn=Jt-Tt;rn<.08||l.add(xe(wt,tt,rn,hn,ct,q+tt*.5,(Tt+Jt)*.5,!0))}}};Pe("N"),Pe("S"),Pe("W"),Pe("E")}for(const v of s.houseFootprints){const C=v.maxX-v.minX;for(const[X,I,ge]of[[v.minX,v.minZ,st],[v.maxX,v.minZ,st],[v.minX,v.maxZ,.75],[v.maxX,v.maxZ,.75]])l.add(xe(.18,ge,.18,ce,X,q+ge*.5,I,!1));if(!s.houseFootprints.some(X=>X!==v&&Math.abs(X.maxZ-v.minZ)<.25&&X.maxX>v.minX+.2&&X.minX<v.maxX-.2)){const X=xe(C+.7,.16,1.45,Se,(v.minX+v.maxX)*.5,q+st+.32,v.minZ-.15,!0);X.rotation.x=-.35,l.add(X),w.push(X)}}const Be=new Map;for(const v of Xn){const C=new Mt;C.name="bldg-"+v.key,l.add(C),Be.set(v.key,C)}const Ct=s.rooms.find(v=>v.id==="kitchen"),Ve=s.rooms.find(v=>v.id==="washroom"),D=s.rooms.find(v=>v.id==="hallway"),y=s.rooms.find(v=>v.id==="barn_wing"),ee=new Set(Wc(s).map(v=>v.key));function fe(v){const C=Be.get(v);if(!C||(tl(C),!ee.has(v)))return;const N=U[v];if(v==="kitchen"){const X=Ct.bounds,I=(X.minX+X.maxX)*.5,ge=(X.minZ+X.maxZ)*.5,pe=U.generator>=1,ve=X.minX+1.05,Pe=X.minZ+.58,ye=N>=1&&(N===1||pe),{group:Ee,bodyMesh:qe}=d_(i,ve,q,Pe,ye,N===2);C.add(Ee);const dt=X.minX+2.55,Ie=X.minZ+.55,He=ae(1.48,.84,.68,we(i.storybookPine,13212776,.84),dt,q+.42,Ie,.04);C.add(He),C.add(ae(1.54,.07,.72,we(i.woodFurniture,14201214,.8),dt,q+.85,Ie,.02)),N>=1&&(C.add(ae(.52,.045,.36,we(null,14860170),dt-.18,q+.9,Ie+.04,.015,!1)),C.add(At(.08,.1,.22,10,we(null,14214378,.4),dt+.42,q+.98,Ie-.08)),C.add(At(.06,.06,.14,8,we(null,13125686,.5),dt+.22,q+.95,Ie-.14))),N>=2&&C.add(ae(1.44,.92,.38,we(i.allmogeCupboard,16777215,.82),dt,q+1.92,X.minZ+.28,.04));const tt=I+.25,ct=ge+.55,jt=ae(1.58,.1,.94,we(i.storybookPine,13146724,.82),tt,q+.72,ct,.03);C.add(jt),C.add(ae(1.56,.018,.34,we(i.curtainCheck,16777215,.92),tt,q+.775,ct,.008,!1));for(const[Ut,Wt]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])C.add(At(.045,.038,.72,8,De,tt+Ut,q+.36,ct+Wt,!1));L=new Mt,L.add(At(.22,.18,.18,12,we(null,12081202,.65),tt,q+.87,ct)),L.add(At(.14,.12,.05,12,we(null,16116952,.45),tt-.42,q+.8,ct+.1)),L.add(At(.14,.12,.05,12,we(null,16116952,.45),tt+.42,q+.8,ct-.08)),L.visible=!1,C.add(L);const hn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const Ut of hn){const Wt=ae(.44,.07,.44,be,tt+Ut.ox,q+.44,ct,.025),oi=tt+Ut.ox+(Ut.side==="L"?-.18:.18),Rr=ae(.06,.14,.44,De,oi,q+.9,ct,.02);C.add(Wt,Rr);for(const T of[-.15,-.05,.05,.15])C.add(At(.016,.018,.44,6,De,oi,q+.66,ct+T,!1));for(const[T,$]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])C.add(At(.024,.02,.44,6,De,tt+Ut.ox+T,q+.22,ct+$,!1));C.updateMatrixWorld(!0),x.set(Ut.id,Jr({id:Ut.id,tier:N,seatMesh:Wt,backMeshes:[Rr],tableTopMeshes:[jt,L],tableMesh:jt,seatFacing:"side"}))}S=[];for(let Ut=0;Ut<2;Ut++){const Wt=new Mt,oi=Ut===0?-.35:.35,Rr=xe(.42,.07,.42,be,tt+oi,q+.44,ct+.72,!0),T=xe(.42,.5,.07,De,tt+oi,q+.7,ct+.9,!0);Wt.add(Rr,T),Wt.visible=Ut<b,C.add(Wt),S.push(Wt)}C.updateMatrixWorld(!0),_.set("stove",gr({id:"stove",tier:N,worktopMesh:qe,standSide:"front",standClearance:.58})),_.set("counter",gr({id:"counter",tier:N,worktopMesh:He,standSide:"front",standClearance:.58}));const Tt=D.bounds,Jt=(Tt.minX+Tt.maxX)*.5,rn=(Tt.minZ+Tt.maxZ)*.5;C.add(ae(1.08,.56,.54,we(i.hallChestBlue,16777215,.84),Tt.minX+.82,q+.28,Tt.minZ+.46,.04)),C.add(ae(.95,.08,.24,De,Tt.minX+.82,q+1.68,Tt.minZ+.24,.02,!1)),C.add(ae(Math.min(2.1,(Tt.maxX-Tt.minX)*.56),.016,Math.min(1.15,(Tt.maxZ-Tt.minZ)*.48),we(i.braidedRug,16777215,.95),Jt,q+.038,rn,.008,!1,!0))}if(v==="wash_sauna"){const X=Ve.bounds,I=(X.minX+X.maxX)*.5,ge=(X.minZ+X.maxZ)*.5;if(N===0)C.add(At(.22,.18,.32,10,be,I,q+.16,ge));else if(N===1)C.add(xe(.85,.52,.52,be,I,q+.26,X.minZ+.45,!0)),C.add(At(.24,.2,.18,12,we(null,14213348),I,q+.58,X.minZ+.45));else{const ve=Math.min(1.48,(X.maxX-X.minX)*.72),Pe=we(null,15920868,.38,.08),ye=we(null,13935690,.35,.65);C.add(ae(ve,.54,.74,Pe,I,q+.31,X.minZ+.58,.16)),C.add(ae(ve-.18,.08,.54,we(null,7057612,.22),I,q+.54,X.minZ+.58,.06,!1)),C.add(At(.03,.035,.22,8,ye,I-ve*.42,q+.66,X.minZ+.58,!1))}const pe=s.outdoor.sauna;if(pe){const ve=new Mt;if(ve.position.set(pe.x,0,pe.z),ve.rotation.y=pe.rotY??0,N===0)ve.add(xe(2,.06,1.8,Me,0,.03,0,!1));else if(N===1)ve.add(xe(1.6,.08,1.4,be,0,.04,0,!0)),ve.add(xe(1.2,.45,.42,be,0,.26,-.25,!0)),ve.add(At(.24,.2,.35,10,we(null,4945046),-.35,.65,-.25));else{ve.add(xe(2.6,1.95,2.2,De,0,.98,0,!0));const Pe=xe(3,.16,2.6,Se,0,2.15,0,!0);Pe.rotation.x=.18,ve.add(Pe),w.push(Pe),ve.add(xe(.68,1.35,.08,be,0,.68,1.12,!0)),ve.add(xe(.45,1.2,.45,Ue,.78,2.45,-.45,!0)),ve.add(xe(.48,.42,.06,new Zt({color:16761963}),-.78,1.15,1.12,!1))}C.add(ve)}else if(N===2&&!G){const ve=we(null,13076812,.85);C.add(xe(Math.min(1.4,(X.maxX-X.minX)*.55),.42,.48,ve,I,q+.21,X.maxZ-.45,!0)),C.add(At(.24,.26,.58,10,Ue,X.minX+.42,q+.29,X.maxZ-.45)),C.add(At(.18,.18,.08,10,new Zt({color:16747576}),X.minX+.42,q+.6,X.maxZ-.45))}}if(v==="barn_workshop"&&y){const X=y.bounds,I=(X.minX+X.maxX)*.5,ge=(X.minZ+X.maxZ)*.5,pe=we(null,14201430,.95);if(C.add(xe(.95,.55,.62,pe,X.maxX-.72,q+.28,X.minZ+.65,!0)),N>=1){const ve=wu(i,X.maxX-.1,q,ge+.2,-Math.PI/2,N);C.add(ve.group);const Pe=ve.bench;C.updateMatrixWorld(!0),_.set("workbench",gr({id:"workbench",tier:N,worktopMesh:Pe,standSide:"left",standClearance:.62}))}if(N>=2){C.add(xe(.55,.52,.42,ot,I-.55,q+.26,X.minZ+.72,!0));const ve=X.minX+.72,Pe=X.maxZ-.85;C.add(xe(1.18,.82,.72,we(null,15659765,.35),ve,q+.41,Pe,!0));const ye=U.generator>=1?3729663:5592405;C.add(xe(.12,.06,.04,new Zt({color:ye}),ve+.35,q+.72,Pe+.38,!1))}}if(v==="crop_field"&&s.outdoor.cropField){const X=s.outdoor.cropField,I=X.bounds,ge=I.maxX-I.minX,pe=I.maxZ-I.minZ,ve=(I.minX+I.maxX)*.5,Pe=(I.minZ+I.maxZ)*.5;for(const[ye,Ee]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.1,.65,.1,De,ye,.32,Ee,!1));if(N>=1){const ye=N===1?.55:1;C.add(xe(ge*ye,.06,pe*ye,ke,ve,.03,Pe,!1,!1,!0));const Ee=N===1?Math.max(3,Math.floor(X.rows*.5)):X.rows,qe=X.rowAxis==="x";for(let dt=0;dt<Ee;dt++){const Ie=(dt+.5)/Ee-.5;if(qe){const He=Pe+Ie*pe*ye*.88;C.add(xe(ge*ye*.9,.14,.36,ke,ve,.09,He,!1)),C.add(xe(ge*ye*.86,N===2?.24:.12,.22,Ce,ve,.2,He,!1))}else{const He=ve+Ie*ge*ye*.88;C.add(xe(.36,.14,pe*ye*.9,ke,He,.09,Pe,!1)),C.add(xe(.22,N===2?.24:.12,pe*ye*.86,Ce,He,.2,Pe,!1))}}if(N===2&&X.irrigated){const dt=we(null,3900584,.3);C.add(xe(.24,.05,pe*.95,dt,I.minX+.15,.04,Pe,!1)),C.add(xe(ge*.92,.05,.22,dt,ve,.04,Pe,!1))}}}if(v==="cow_pasture"&&s.outdoor.cowPasture){const I=s.outdoor.cowPasture.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5;if(N===0)for(const[ve,Pe]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.12,.75,.12,De,ve,.38,Pe,!1));else C.add(nl(I,De)),C.add(Su(i,ge-1.1,pe+.6,.4)),N===2&&(C.add(Mu(i,ge+.6,I.minZ+1.55,3.6,2.2,1.9)),C.add(Su(i,ge+1.4,pe+1.1,-.8)))}if(v==="horse_paddock"&&s.outdoor.horsePaddock){const I=s.outdoor.horsePaddock.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5;if(N===0)for(const[ve,Pe]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.12,.75,.12,De,ve,.38,Pe,!1));else C.add(nl(I,be)),C.add(Mu(i,ge-1.2,I.minZ+1.35,3,2,1.95)),C.add(c_(i,ge+.9,pe+.45,-.55)),C.add(xe(1.1,.42,.52,De,ge+2.4,.21,pe-.5,!0)),C.add(xe(.95,.08,.38,we(null,4951208,.25),ge+2.4,.4,pe-.5,!1))}if(v==="garden_greenhouse"&&s.outdoor.gardenGreenhouse){const I=s.outdoor.gardenGreenhouse.bounds,ge=I.maxX-I.minX,pe=I.maxZ-I.minZ,ve=(I.minX+I.maxX)*.5,Pe=(I.minZ+I.maxZ)*.5;if(N===0){C.add(xe(ge*.92,.05,pe*.9,ke,ve,.025,Pe,!1));for(const[ye,Ee]of[[I.minX+.1,I.minZ+.1],[I.maxX-.1,I.minZ+.1],[I.minX+.1,I.maxZ-.1],[I.maxX-.1,I.maxZ-.1]])C.add(xe(.09,.55,.09,be,ye,.28,Ee,!1))}else if(N===1){const ye=ge>=4.2?3:2,Ee=(ge-.5)/ye-.28;for(let qe=0;qe<ye;qe++){const dt=I.minX+.35+Ee*.5+qe*(Ee+.28);C.add(xe(Ee,.34,pe*.82,be,dt,.17,Pe,!0)),C.add(xe(Ee-.14,.08,pe*.72,ke,dt,.33,Pe,!1)),C.add(xe(Ee-.24,.2,pe*.62,Ce,dt,.44,Pe,!1))}}else if(G){const ye=ge>=3.2?2:1,Ee=(ge-.3)/ye-.22,qe=new di({color:13954792,roughness:.2,transparent:!0,opacity:.48});for(let dt=0;dt<ye;dt++){const Ie=I.minX+.25+Ee*.5+dt*(Ee+.22);C.add(ae(Ee,.42,pe*.86,be,Ie,.21,Pe,.03)),C.add(ae(Ee-.14,.1,pe*.72,ke,Ie,.4,Pe,.02,!1)),C.add(ae(Ee-.22,.26,pe*.62,Ce,Ie,.54,Pe,.05,!1));const He=ae(Ee-.06,.05,pe*.8,qe,Ie,.72,Pe,.015,!1);He.rotation.x=.18,C.add(He)}}else{const ye=Math.min(ge*.94,5.4),Ee=Math.min(pe*.92,2.5),qe=new di({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});C.add(xe(ye,.32,Ee,De,ve,.16,Pe,!0)),C.add(xe(ye*.84,.22,Ee*.32,ke,ve,.28,Pe-Ee*.22,!1)),C.add(xe(ye*.8,.26,Ee*.26,Ce,ve,.46,Pe-Ee*.22,!1)),C.add(xe(ye*.84,.22,Ee*.32,ke,ve,.28,Pe+Ee*.22,!1)),C.add(xe(ye*.8,.26,Ee*.26,Ce,ve,.46,Pe+Ee*.22,!1)),C.add(xe(ye-.12,1.35,Ee-.12,qe,ve,.98,Pe,!1));const dt=xe(ye+.14,.08,Ee*.58,qe,ve,1.88,Pe-Ee*.24,!1);dt.rotation.x=-.34;const Ie=xe(ye+.14,.08,Ee*.58,qe,ve,1.88,Pe+Ee*.24,!1);Ie.rotation.x=.34,C.add(dt,Ie);for(const He of[ve-ye*.48,ve,ve+ye*.48])for(const tt of[Pe-Ee*.48,Pe+Ee*.48])C.add(xe(.09,1.65,.09,ce,He,.85,tt,!1));C.add(xe(ye+.1,.09,.09,ce,ve,2.08,Pe,!1))}}if(v==="chicken_coop"&&s.outdoor.chickenCoop){const X=s.outdoor.chickenCoop,I=new Mt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,N===0)I.add(xe(1.8,.05,1.6,Me,0,.025,0,!1));else if(N===1)I.add(xe(1.2,.95,1,be,0,.48,0,!0)),I.add(qr(-.8,.65,.5,15259832)),I.add(qr(.7,.55,-.7,12085298));else{I.add(xe(1.75,1.35,1.35,ne,-.5,.68,-.35,!0));const ge=xe(2,.14,1.65,Se,-.5,1.48,-.35,!0);ge.rotation.x=.2,I.add(ge),w.push(ge),I.add(nl({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},be,.8)),I.add(qr(.6,.4,.3,15918280)),I.add(qr(1.1,-.2,-1.2,12084272)),I.add(qr(.2,.85,1.6,3877924)),I.add(qr(-.6,.95,-.4,15258792))}C.add(I)}if(v==="well_water"){const X=s.outdoor.well;if(N===0)C.add(At(.22,.18,.35,10,be,X.x,.18,X.z));else if(N===1){const I=we(null,3040394,.65);C.add(At(.38,.36,.88,12,I,X.x-.42,.44,X.z)),C.add(At(.38,.36,.88,12,I,X.x+.42,.44,X.z))}else C.add(At(.82,.88,.72,14,we(i.mossyStone,9604741),X.x,.36,X.z)),C.add(At(.62,.62,.08,14,we(null,3040384,.25),X.x,.68,X.z)),C.add(At(.1,.13,.95,8,ot,X.x+.18,1.12,X.z)),C.add(xe(.55,.08,.08,ot,X.x+.42,1.38,X.z,!1)),C.add(At(.2,.16,.32,10,be,X.x-.55,.16,X.z+.65));if(s.outdoor.streamCreek){const I=s.outdoor.streamCreek.deckPos,ge=N>=2?2.6:1.8,pe=N>=2?2.2:1.6;C.add(xe(ge,.14,pe,be,I.x-.8,.24,I.z,!0));for(const[ve,Pe]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])C.add(At(.08,.09,.6,6,De,I.x+ve,.15,I.z+Pe));N>=2&&(C.add(xe(.14,1.65,.14,De,I.x-1.5,1.05,I.z-.75,!1)),C.add(xe(.14,1.65,.14,De,I.x-1.5,1.05,I.z+.75,!1)),C.add(xe(.16,.16,1.75,De,I.x-1.5,1.82,I.z,!1)),C.add(At(.22,.18,.34,10,be,I.x-1.4,.48,I.z)))}}if(v==="root_cellar"&&s.outdoor.rootCellar){const X=s.outdoor.rootCellar,I=new Mt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,N===0)I.add(xe(1.6,.05,1.4,Me,0,.025,0,!1));else if(N===1){I.add(xe(.12,1.4,.12,be,-.8,.7,0,!1)),I.add(xe(.12,1.4,.12,be,.8,.7,0,!1)),I.add(xe(1.8,.1,.1,be,0,1.32,0,!1));for(const ge of[-.45,0,.45])I.add(xe(.18,.36,.1,we(null,9190440),ge,1.05,0,!1))}else{const ge=new mt(new ta(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),we(i.summerTerrain,7308360,.96));ge.scale.set(1.25,.82,1.05),ge.castShadow=!0,ge.receiveShadow=!0,I.add(ge),I.add(xe(1.15,1.15,.32,De,0,.58,1.25,!0)),I.add(xe(.82,.95,.12,be,0,.5,1.4,!0))}C.add(I)}if(v==="latrine"&&s.outdoor.latrine){const X=s.outdoor.latrine;if(N===0){const I=new Mt;I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,I.add(xt(.42,Me,0,.08,0,1.3,.35,1,!1)),I.add(xt(.16,we(null,7311166,.92),.12,.2,.05,1.2,.4,1,!1)),C.add(I)}else C.add(h_(i,X.x,X.z,X.rotY??0,N))}if(v==="generator"){const X=s.outdoor.generator;if(A=null,C.add(xe(1.45,.12,1.15,Ue,X.x,.06,X.z,!0)),N>=1){const I=u_(i,X.x,X.z);C.add(I),A=I}if(N>=2)for(const I of s.outdoor.powerCables){for(let ge=0;ge<I.points.length-1;ge++){const pe=I.points[ge],ve=I.points[ge+1],Pe=Math.hypot(ve.x-pe.x,ve.z-pe.z);if(Pe<.05)continue;const ye=Math.atan2(ve.z-pe.z,ve.x-pe.x),Ee=G?.18:s.groundStyle==="hillside"?.22:.06,qe=xe(Pe,.08,.08,Re,(pe.x+ve.x)*.5,Ee,(pe.z+ve.z)*.5,!1,!1,!0);qe.rotation.y=-ye,C.add(qe),ge>0&&C.add(At(.08,.08,.09,8,ot,pe.x,Ee+.005,pe.z,!1))}I.wallPassThrough&&C.add(At(.11,.11,.22,8,ot,I.wallPassThrough.x,.16,I.wallPassThrough.z))}}if(v==="lookout"&&s.outdoor.lookout){const X=s.outdoor.lookout,I=new Mt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,N===0)I.add(xe(1.3,.05,1.3,Me,0,.025,0,!1));else if(N===1){I.add(xe(1.45,.25,1.45,be,0,.13,0,!0));for(const[ge,pe]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])I.add(xe(.1,1.1,.1,De,ge,.65,pe,!1));I.add(xe(1.35,.08,.08,be,0,1.05,.64,!1)),I.add(xe(.08,.08,1.35,be,.64,1.05,0,!1))}else{for(const[pe,ve]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])I.add(xe(.13,3.05,.13,De,pe,1.52,ve,!0));I.add(xe(1.65,.16,1.65,be,0,1.55,0,!0)),I.add(xe(1.55,.58,.08,be,0,1.92,.72,!0)),I.add(xe(1.55,.58,.08,be,0,1.92,-.72,!0)),I.add(xe(.08,.58,1.55,be,.72,1.92,0,!0)),I.add(xe(.08,.58,1.55,be,-.72,1.92,0,!0));const ge=xe(1.95,.12,1.95,Se,0,3.12,0,!0);ge.rotation.x=.16,I.add(ge),w.push(ge),I.add(xe(.07,1.65,.07,De,-.22,.82,.84,!1)),I.add(xe(.07,1.65,.07,De,.22,.82,.84,!1));for(let pe=0;pe<5;pe++)I.add(xe(.46,.05,.05,be,0,.26+pe*.3,.84,!1))}C.add(I)}if(v==="fence_gate"){const X=s.outdoor.frontFence;if(N>=1){const I=N===1?be:De,ge=X.gateX-X.gateWidth*.5,pe=X.gateX+X.gateWidth*.5,ve=(ye,Ee)=>{const qe=Ee-ye;if(qe<.4)return;const dt=Math.max(2,Math.round(qe/1.8));for(let Ie=0;Ie<=dt;Ie++){const He=ye+qe*Ie/dt;C.add(xe(.12,N===2?1.15:.92,.12,I,He,.55,X.z,!1))}for(const Ie of[.38,.78])C.add(xe(qe,.09,.06,I,(ye+Ee)*.5,Ie,X.z,!1))},Pe=(ye,Ee,qe)=>{const dt=Math.abs(qe-Ee);if(dt<.4)return;const Ie=Math.min(Ee,qe),He=Math.max(2,Math.round(dt/1.8));for(let tt=0;tt<=He;tt++){const ct=Ie+dt*tt/He;C.add(xe(.12,N===2?1.15:.92,.12,I,ye,.55,ct,!1))}for(const tt of[.38,.78])C.add(xe(.06,.09,dt,I,ye,tt,(Ee+qe)*.5,!1))};if(ve(X.xMin,ge),ve(pe,X.xMax),X.leftReturnZ!==void 0&&Pe(X.xMin,X.leftReturnZ,X.z),X.rightReturnZ!==void 0&&Pe(X.xMax,X.rightReturnZ,X.z),X.backZ!==void 0){const ye=X.xMax-X.xMin,Ee=Math.max(2,Math.round(ye/1.8));for(let qe=0;qe<=Ee;qe++){const dt=X.xMin+ye*qe/Ee;C.add(xe(.12,N===2?1.15:.92,.12,I,dt,.55,X.backZ,!1))}for(const qe of[.38,.78])C.add(xe(ye,.09,.06,I,(X.xMin+X.xMax)*.5,qe,X.backZ,!1))}if(C.add(xe(.22,1.48,.22,De,ge,.74,X.z,!0)),C.add(xe(.22,1.48,.22,De,pe,.74,X.z,!0)),N===2){const ye=X.gateWidth*.46,Ee=xe(ye,.95,.08,be,ge+ye*.42,.58,X.z-.35,!0);Ee.rotation.y=.55;const qe=xe(ye,.95,.08,be,pe-ye*.42,.58,X.z-.35,!0);qe.rotation.y=-.55,C.add(Ee,qe)}}}}const me=new Map;for(const v of s.rooms)if(v.kind==="flex"){const C=new Mt;C.name="flex-"+v.id,l.add(C),me.set(v.id,C)}function ue(){const v=[];for(const C of f.values())v.push(...C);r_(v)}function Y(v){const C=s.rooms.find(Ie=>Ie.id===v),N=me.get(v),X=Z.get(v);if(!C||!N||!X)return;tl(N);const I=C.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5,ve=I.maxX-I.minX,Pe=I.maxZ-I.minZ,{role:ye,tier:Ee}=X,qe=[],dt=[];if(ye==="empty")N.add(ae(.55,.44,.52,we(i.cardboard,13149298),I.minX+.55,q+.22,I.minZ+.55,.03)),N.add(ae(.42,.32,.42,we(i.cardboard,12096096),I.minX+.58,q+.6,I.minZ+.52,.03));else if(ye==="quarters"){const Ie=ge+Math.min(.42,ve*.11),He=I.minZ+Math.min(1.02,Pe*.36),tt=Math.min(1.58,ve*.46),ct=Math.min(1.26,Pe*.42),jt=Ee===2?i.quiltT2Folk:Ee===1?i.quiltT1Patchwork:i.quilt,hn=ae(tt,Ee===0?.22:.4,ct,we(i.storybookPine,12158804,.84),Ie,q+(Ee===0?.11:.2),He,.04),Tt=ae(tt-.1,.2,ct-.1,we(jt,16777215,.92),Ie,q+(Ee===0?.25:.46),He,.08),Jt=xt(.22,we(i.pillowLinen,16446955,.9),Ie,q+(Ee===0?.37:.58),He-ct*.3,tt*.28/.22,.45,.72);if(N.add(hn,Tt,Jt),Ee>=1){N.add(ae(tt+.06,.78,.09,De,Ie,q+.56,He-ct*.5,.03));for(const Wt of[Ie-tt*.5,Ie+tt*.5])N.add(xt(.065,De,Wt,q+.98,He-ct*.5));const Ut=Math.max(I.minX+.42,Ie-tt*.5-.36);N.add(ae(.48,.54,.44,we(i.storybookFolkDrawerT2,16777215,.85),Ut,q+.27,He-.22,.03)),N.add(el(i,Ut,q+.54,He-.22,.95)),N.add(ae(Math.min(1.9,ve*.56),.016,Math.min(1.25,Pe*.36),we(i.ragRug,16777215,.95),ge,q+.036,pe+.36,.008,!1,!0))}Ee>=2&&N.add(ae(.92,1.48,.36,we(i.bookshelfTex,16777215,.86),I.minX+.62,q+.74,I.minZ+.3,.03)),N.updateMatrixWorld(!0);const rn=mc({id:"bed",tier:Ee,mattressMesh:Tt,backMeshes:[hn],frontMeshes:[Jt],headSide:"left"});m.set("bed",rn),qe.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+C.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+C.label+"...",coldMessage:"Sängen är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.45,He+ct*.5+.45)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.4,z:He},hitMeshes:[hn,Tt],occupantId:null})}else if(ye==="infirmary"){const Ie=ge-.3,He=I.minZ+Math.min(.96,Pe*.35),tt=ae(1.38,.34,.82,be,Ie,q+.17,He,.03),ct=ae(1.3,.18,.74,we(null,15922418,.88),Ie,q+.41,He,.07),jt=xt(.18,we(i.pillowLinen,16777215,.9),Ie-.42,q+.52,He,.9,.45,1.35),hn=ae(.28,.025,.08,new Zt({color:13118246}),Ie+.12,q+.51,He,.008,!1),Tt=ae(.08,.025,.28,new Zt({color:13118246}),Ie+.12,q+.51,He,.008,!1);if(N.add(tt,ct,jt,hn,Tt),Ee>=1){const Jt=I.maxX-.65;N.add(ae(.86,1.25,.34,we(null,15265e3,.75),Jt,q+.63,I.minZ+.3,.03)),N.add(At(.045,.045,.14,8,we(null,12085284,.35),Jt-.16,q+1.32,I.minZ+.3,!1)),N.add(At(.045,.045,.16,8,we(null,3897938,.35),Jt+.02,q+1.33,I.minZ+.3,!1)),N.add(el(i,Jt+.22,q+1.26,I.minZ+.3,.85)),N.add(ae(Math.min(1.6,ve*.5),.015,Math.min(1.1,Pe*.34),we(i.ragRugT1,16777215,.95),ge,q+.036,pe+.38,.008,!1,!0))}Ee>=2&&N.add(ae(.08,1.38,1.15,we(i.pillowLinen,16183524,.9),Math.min(I.maxX-.35,Ie+.95),q+.69,He+.15,.02)),qe.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+C.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.45,He+.78)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.4,z:He},hitMeshes:[ct,tt],occupantId:null})}else if(ye==="radio"){const Ie=ge,He=I.minZ+.56,tt=ae(1.32,.08,.6,we(i.storybookPine,12751454,.84),Ie,q+.72,He,.025);for(const[Ut,Wt]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])N.add(At(.032,.026,.72,8,De,Ie+Ut,q+.36,He+Wt,!1));const ct=ae(.58,.36,.3,we(i.radioFront,16777215,.78),Ie,q+.94,He-.08,.04),jt=At(.012,.018,.78,6,ot,Ie+.23,q+1.42,He-.12,!1),hn=ae(.24,.075,.02,new Zt({color:Ee>=1?16763490:6049602}),Ie,q+.94,He+.065,.008,!1,!1);N.add(ae(.32,.24,.22,ot,Ie-.42,q+.12,He,.02)),Ee>=1&&(N.add(ae(.58,.36,.04,we(null,2374492,.25,.45),Ie-.48,q+1.38,I.minZ+.16,.01,!1)),N.add(ae(Math.min(1.85,ve*.52),.016,Math.min(1.15,Pe*.36),we(i.braidedRug,16777215,.95),Ie,q+.036,He+.78,.008,!1,!0))),N.add(tt,ct,jt,hn);const Tt=new mt(new ea(.12,.16,20),new Zt({color:16767083,transparent:!0,opacity:Ee>=1?.52:0,side:En}));Tt.position.set(Ie+.23,q+1.8,He-.12),N.add(Tt),B.push(Tt);const Jt=ae(.42,.07,.42,be,Ie,q+.44,He+.62,.025);for(const[Ut,Wt]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])N.add(At(.022,.018,.44,6,De,Ie+Ut,q+.22,He+.62+Wt,!1));N.add(Jt);const rn=[];if(Ee>=2){const Ut=ae(.44,.14,.06,De,Ie,q+.88,He+.8,.02);N.add(Ut),rn.push(Ut);for(const Wt of[-.14,-.05,.05,.14]){const oi=At(.015,.017,.42,6,De,Ie+Wt,q+.66,He+.8,!1);N.add(oi),rn.push(oi)}}N.updateMatrixWorld(!0),x.set("radio_seat",Jr({id:"radio_seat",tier:Ee,seatMesh:Jt,backMeshes:rn,tableTopMeshes:[tt],tableMesh:tt,seatFacing:"north"})),qe.push({id:"radio",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+C.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.42,He+.88)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.6,z:He},hitMeshes:[tt,ct],occupantId:null})}else if(ye==="storage_freezer"){const Ie=ae(1.32,1.56,.44,we(i.bookshelfTex,16777215,.86),I.minX+.86,q+.78,I.minZ+.4,.03),He=ae(1.18,.82,.68,we(null,15922936,.32,.12),I.maxX-.84,q+.41,I.minZ+.56,.06),tt=ae(.36,.04,.06,we(null,12107972,.3,.7),I.maxX-.84,q+.78,I.minZ+.91,.01,!1),ct=ae(.12,.05,.03,new Zt({color:U.generator>=1?3729663:5592405}),I.maxX-.48,q+.72,I.minZ+.91,.008,!1);N.add(Ie,He,tt,ct),Ee>=1&&(N.add(xt(.28,we(null,13215861,.94),ge-.25,q+.26,pe+.38,1,1.15,.9)),N.add(At(.26,.22,.34,12,we(i.woodFurniture,11830354,.9),ge+.32,q+.17,pe+.42)))}else if(ye==="workshop"){const Ie=wu(i,ge-.1,q,I.minZ+.1,0,Ee);N.add(Ie.group);const He=Ie.bench;N.add(el(i,Math.min(I.maxX-.3,ge+.72),q+.9,I.minZ+.5,.9)),Ee>=1&&(N.add(ae(Math.min(1.65,ve*.52),.015,Math.min(1,Pe*.32),we(i.workshopMatT1,16777215,.95),ge,q+.036,I.minZ+1.25,.008,!1,!0)),N.add(At(.28,.26,.62,12,we(i.woodFurniture,9396794,.88),I.minX+.48,q+.31,I.minZ+.62))),qe.push({id:"workbench",baseId:s.id,buildingId:v,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+C.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+C.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:ge,z:Math.min(I.maxZ-.42,I.minZ+1.25)},faceTarget:{x:ge,z:I.minZ+.52},iconPos:{x:ge,y:q+1.5,z:I.minZ+.52},hitMeshes:[He],occupantId:null})}h.set(v,qe),f.set(v,dt),ue()}for(const v of Xn)fe(v.key);for(const v of me.keys())Y(v);const o=Ct.bounds;if(u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:o.minX+1.05,z:o.minZ+1.35},faceTarget:{x:o.minX+1.05,z:o.minZ+.55},iconPos:{x:o.minX+1.05,y:q+1.6,z:o.minZ+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:o.minX+2.55,z:o.minZ+1.35},faceTarget:{x:o.minX+2.55,z:o.minZ+.55},iconPos:{x:o.minX+2.55,y:q+1.6,z:o.minZ+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(o.minX+o.maxX)*.5-.8,z:(o.minZ+o.maxZ)*.5+.55},faceTarget:{x:(o.minX+o.maxX)*.5+.25,z:(o.minZ+o.maxZ)*.5+.55},iconPos:{x:(o.minX+o.maxX)*.5+.25,y:q+1.5,z:(o.minZ+o.maxZ)*.5+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),y){const v=y.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:v.maxX-1.35,z:(v.minZ+v.maxZ)*.5+.2},faceTarget:{x:v.maxX-.55,z:(v.minZ+v.maxZ)*.5+.2},iconPos:{x:v.maxX-.65,y:q+1.6,z:(v.minZ+v.maxZ)*.5+.2},hitMeshes:[Be.get("barn_workshop")],occupantId:null})}const M=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:a.stationLabels.wellLabel,actionLabel:()=>a.stationLabels.wellAction,activeToast:()=>a.stationLabels.wellToast,coldMessage:a.stationLabels.wellCold,standPos:{x:M.x,z:M.z+1.35},faceTarget:{x:M.x,z:M.z},iconPos:{x:M.x,y:1.6,z:M.z},hitMeshes:[Be.get("well_water")],occupantId:null});const E=new La(16761976,1.9,11);E.position.set((o.minX+o.maxX)*.5,q+2.2,(o.minZ+o.maxZ)*.5),l.add(E),d.push({light:E,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const k=new La(16764808,1.6,12);k.position.set((D.bounds.minX+D.bounds.maxX)*.5,q+2.2,(D.bounds.minZ+D.bounds.maxZ)*.5),l.add(k),d.push({light:k,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const F=s.rooms.find(v=>v.kind==="flex");if(F){const v=new La(16763522,1.5,11);v.position.set((F.bounds.minX+F.bounds.maxX)*.5,q+2.1,(F.bounds.minZ+F.bounds.maxZ)*.5),l.add(v),d.push({light:v,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const J=new La(16753746,1.2,10);J.position.set(M.x,1.8,M.z),l.add(J),d.push({light:J,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const W=new Mt;W.visible=!1,l.add(W);const Q=new Mt;W.add(Q);function le(){const v=[...u];for(const C of h.values())v.push(...C);return v}const he=y??s.rooms.find(v=>v.defaultRole==="workshop")??D,et=s.rooms.find(v=>v.defaultRole==="quarters")??D,V=he.bounds,Ae=et.bounds,ie={kitchen:new O((o.minX+o.maxX)*.5,q+.5,(o.minZ+o.maxZ)*.5),workshop:new O((V.minX+V.maxX)*.5,q+.5,(V.minZ+V.maxZ)*.5),bedroom:new O((Ae.minX+Ae.maxX)*.5,q+.5,(Ae.minZ+Ae.maxZ)*.5),yard:new O(M.x,.5,M.z)};return{baseId:a.id,root:l,dispose(){tl(l)},walkableMeshes:c,get anchors(){return le()},warmLights:d,tacticalGroup:W,sightConePivot:Q,setZoneTier(v,C){for(const N of Xn)if(N.zone===v){const X=C>N.maxTier?N.maxTier:C;U[N.key]!==X&&(U[N.key]=X,fe(N.key))}if(v==="bedroom")for(const[N,X]of Z.entries())X.tier!==C&&(Z.set(N,{...X,tier:C}),Y(N))},setBuildingTier(v,C){const N=Xn.find(ge=>ge.key===v),X=N?N.maxTier:2,I=Math.max(0,Math.min(X,C));if(U[v]=I,fe(v),v==="generator"){fe("kitchen"),fe("barn_workshop");for(const[ge,pe]of Z.entries())pe.role==="storage_freezer"&&Y(ge)}},setAllBuildingTiers(v){for(const C of Xn)U[C.key]=v>C.maxTier?C.maxTier:v,fe(C.key);for(const[C,N]of Z.entries())Z.set(C,{...N,tier:v}),Y(C)},setFlexRoom(v,C,N){Z.has(v)&&(Z.set(v,{role:C,tier:N}),Y(v))},setSnow(v){j.map=G?i.stoneFoundation:v?i.winterTerrain:i.summerTerrain,j.color.setHex(G?v?14473940:10196363:s.groundStyle==="suburban_lawn"&&!v?14213828:16777215),j.needsUpdate=!0;for(const C of w){const N=C.material;N.map=v?i.snowRoof:i.roofShingle,N.color.setHex(v?15660024:s.roofColor),N.needsUpdate=!0}for(const C of P){const N=C.mesh.material;C.kind==="spruce"?(N.map=v?i.snowSpruce:i.spruceFoliage,N.color.setHex(v?13293266:4943433)):(N.map=v?i.snowFoliage:i.birchFoliage,N.color.setHex(v?14410988:8299094)),N.needsUpdate=!0}},setNight(v){},setActiveStations(v){R.clear();for(const C of v)R.add(C)},setMealServed(v){L&&(L.visible=v)},setCraftedChairs(v){b=Math.max(0,Math.min(2,v)),S.forEach((C,N)=>{C.visible=N<b})},getCraftedChairs(){return b},setCraftStored(v){},setCraftCategoryProps(v,C){},setWorkbenchCrafting(v){},setStationOccupied(v,C){p[v]=C},getStationStates(){return{...p}},setSeatedBodiesHidden(v){},getSeatedPositions(){return{}},updateStationStates(v,C,N){},updateProps(v,C){if(z){const N=z.material;N.emissiveIntensity=.25+Math.sin(v*2.2)*.08}A&&(A.position.y=.12+Math.sin(v*32)*.008);for(const N of B){N.quaternion.copy(C.quaternion);const X=1+Math.sin(v*3.2)*.22;N.scale.setScalar(X)}},getSeatSurface(v){return x.get(v)??null},getWorktopSurface(v){return _.get(v)??null},getBedSurface(v="bed"){return m.get(v)??null},applyBedRest(v,C,N="bed"){const X=m.get(N);return!X||!v.setSeatSandwichMode?!1:(t_(X,v,C),!0)},getSurfacesSummary(){return g.getDebugSummary()},zoneCenters:ie}}function Vh(i,e,t="farm_1_courtyard",n,r){return m_(i,e,t,n,r)}const Wh=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function mn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const Qr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},g_=["wood","electronics","textile","items"];function Zh(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Fa(i,e,t){var d;const n=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",a=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(n!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[n])){const u=r.animOverrides[n];if(e.has(u))return u}if(n!==void 0){const u=`${s}_${a}_${i}_t${n}`;if(e.has(u))return u}const l=`${a}_${i}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${s}_${a}_craft_${c}_t${n}`;if(e.has(f))return f}const u=`${a}_craft_${c}`;if(e.has(u))return u;const h=`craft_${c}`;if(e.has(h))return h}return i==="chop"&&e.has("chop")?"chop":i==="tinker"&&e.has("craft_wood")?"craft_wood":i==="cook"&&e.has("cook")?"cook":i==="tinker"&&e.has("craft")?"craft":i==="radio"&&e.has("radio")?"radio":i==="eat"&&e.has("eat")?"eat":i==="rest"&&e.has("sleep")?"sleep":"idle"}function Tu(i){return i.faceTarget.x<i.standPos.x-.05}function x_(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=n,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",i==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(i==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(i==="pot"||i==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(i==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(i==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else i==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):i==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new Sr(e);return r.colorSpace=$t,r.needsUpdate=!0,r}class __{constructor(){We(this,"fxGroup",new Mt);We(this,"anchors",new Map);We(this,"iconSprites",new Map);We(this,"iconTextures",new Map);We(this,"particles",[]);We(this,"radioRings",[]);We(this,"sawdustGeo",new Pi(.055,.025,.035));We(this,"dropletGeo",new ta(.042,6,5));We(this,"ringGeo",new ea(.1,.145,22));We(this,"radioNoteTex",null);We(this,"radioNoteFlip",0);We(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});We(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=n,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new Sr(e);return r.colorSpace=$t,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=x_(e.icon),this.iconTextures.set(e.icon,t));const n=new eo({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new Xs(n);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const n=this.anchors.get(e);return n?t[n.zone]>=n.minTier:!1}reserve(e,t){const n=this.anchors.get(e);return!n||n.occupantId&&n.occupantId!==t?!1:(this.releaseByOccupant(t),n.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,n){const r=[];for(const s of n){const a=this.anchors.get(s);a&&(t[a.zone]<a.minTier||a.occupantId&&a.occupantId!==e||r.push(a))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,n){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&n[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,e*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new Zt({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new mt(this.sawdustGeo,u);h.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new Zt({color:u[d][c%2],transparent:!0,opacity:.92}),f=new mt(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new O((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new O((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Zt({color:16766586,transparent:!0,opacity:.88,side:En,depthWrite:!1,depthTest:!1}),d=new mt(this.ringGeo,c);if(d.position.set(a.faceTarget.x-.14,1.66,a.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new O(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new eo({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new Xs(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(a.faceTarget.x-.14+f*.5,1.72,a.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new Zt({color:10147051,transparent:!0,opacity:.88}),u=new mt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const xr=2,ro={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},Au="solstorm_hd2d_state_v9_blueprint";function ln(i){return Math.max(0,Math.min(100,Math.round(i)))}function v_(i){return typeof i=="string"&&qi.some(e=>e.id===i)}function qa(i,e=2){const t=Qi(i),n={};for(const r of t.rooms)r.kind==="flex"&&(n[r.id]={role:r.defaultRole,tier:e});return n}function Na(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:On(2),farm_2_hillside:On(2),farm_3_stream:On(2),house_1_villa:On(2),house_2_bungalow:On(2),house_3_veranda:On(2),urban_1_hall:On(2),urban_2_lshape:On(2),urban_3_corridor:On(2)},flexRooms:{farm_1_courtyard:qa("farm_1_courtyard",2),farm_2_hillside:qa("farm_2_hillside",2),farm_3_stream:qa("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Yh{constructor(){We(this,"state");We(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const n=window.localStorage.getItem(Au);if(!n)return Na();const r=JSON.parse(n),s=Na();return{currentBaseId:v_(r.currentBaseId)&&Gs(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(xr,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return Na()}}save(){try{window.localStorage.setItem(Au,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Na(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Gs(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=On(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,n=this.state.currentBaseId){const r=Xn.find(c=>c.key===e),s=r?r.maxTier:2,a=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(n);return l[e]=a,this.save(),a}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=On(e);const n=this.getFlexRooms(t);for(const r of Object.keys(n))n[r]={...n[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=qa(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const n=this.getFlexRooms(t);if(!n[e]){const s=Qi(t).rooms.find(a=>a.id===e);n[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return n[e]}setFlexRoom(e,t,n=this.state.currentBaseId){const r=this.getFlexRoom(e,n),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(n)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const n=this.getBuildingTiers(this.state.currentBaseId);for(const r of Xn)r.zone===e&&(n[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const n=ro[e][t],r=this.state.resources;return r.virke>=n.virke&&r.ved>=n.ved&&r.vatten>=(n.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const n=ro[e][t];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(e,t,n){const r=this.state.characters[e].skills[t];r.xp+=n;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+n;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=ln(s.varme+8),s.humor=ln(s.humor+6),s.energi=ln(s.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:a}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const n=this.state.characters[e].needs,r=n.hunger,s=n.humor;return n.hunger=ln(n.hunger+34),n.humor=ln(n.humor+18),n.energi=ln(n.energi+10),n.varme=ln(n.varme+8),this.save(),{hungerGain:n.hunger-r,humorGain:n.humor-s}}completeWellDraw(e,t){const n=t===2?4:t===1?3:2;this.state.resources.vatten+=n,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:r}}completeWorkbenchCraft(e,t){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(n?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let a=null;const l=this.state.characters.player.equipment;return t>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:a}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=ln(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const n=this.state.characters[e].needs;n.energi=ln(n.energi+(t===2?32:t===1?24:18)),n.varme=ln(n.varme+(t===2?14:8)),n.humor=ln(n.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,n=this.state.zoneTiers,r=Math.max(1,3-n.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=n.yard===2?4:n.yard===1?2:0,a=n.yard===2?2:1;t.ravaror+=s,t.ved+=a;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=ln(d.hunger-14),d.energi=ln(d.energi+10);const u=(n.kitchen+n.bedroom)*3-(e?12:4);d.varme=ln(d.varme+u),d.humor=ln(d.humor+(n.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(xr,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(xr,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-4);const n=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:xr,xp:26,leveledUp:n}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],n=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(n/t.length*100)}}}new Yh;const b_=new vh,Ru=new Map;function y_(i){let e=Ru.get(i);return e||(e=b_.load(i),e.colorSpace=$t,e.minFilter=xn,e.magFilter=xn,e.generateMipmaps=!1,Ru.set(i,e)),e}const S_=new Fc(.5,18),M_=new Zt({color:1906191,transparent:!0,opacity:.26,depthWrite:!1});class w_{constructor(){We(this,"group",new Mt);We(this,"animals",[]);We(this,"signature","");this.group.name="AnimalSprites"}sync(e,t){const n=e.id+"|"+JSON.stringify(t);if(n===this.signature)return;this.signature=n;for(const l of this.animals)this.group.remove(l.sprite,l.shadow),l.sprite.material.dispose();this.animals=[];const r=t.cow_pasture??0;if(e.outdoor.cowPasture&&r>=1){const l=e.outdoor.cowPasture.bounds,c={minX:l.minX+1.3,maxX:l.maxX-1.3,minZ:l.minZ+1.4,maxZ:l.maxZ-1.2},d=r>=2?3:1;for(let u=0;u<d;u++)this.spawn("cow",c,u,d)}const s=t.horse_paddock??0;if(e.outdoor.horsePaddock&&s>=1){const l=e.outdoor.horsePaddock.bounds,c={minX:l.minX+1.4,maxX:l.maxX-1.4,minZ:l.minZ+1.5,maxZ:l.maxZ-1.2};this.spawn("horse",c,0,1)}const a=t.chicken_coop??0;if(e.outdoor.chickenCoop&&a>=1){const l=e.outdoor.chickenCoop,c=a>=2?{minX:l.x-1.25,maxX:l.x+1.5,minZ:l.z-.95,maxZ:l.z+1.15}:{minX:l.x-1.7,maxX:l.x+1.7,minZ:l.z-1.3,maxZ:l.z+1.5},d=a>=2?4:2;for(let u=0;u<d;u++)this.spawn("hen",c,u,d)}}spawn(e,t,n,r){const a=y_(e==="cow"?"./sprites/animal-cow.webp":e==="horse"?"./sprites/animal-horse.webp":"./sprites/animal-hens.webp").clone();a.needsUpdate=!0;let l=2,c=1,d=0,u=0;e==="hen"&&(c=3,u=n%3),a.repeat.set(1/l,1/c),a.offset.set(d/l,1-(u+1)/c);const h=new eo({map:a,transparent:!0,alphaTest:.08,depthWrite:!1}),f=new Xs(h),g=e==="cow"?1.55:e==="horse"?1.95:.62,x=e==="hen"?1:320/240;f.scale.set(g*x,g,1),f.center.set(.5,.02),f.renderOrder=2;const _=new mt(S_,M_);_.rotation.x=-Math.PI/2;const m=e==="cow"?1.7:e==="horse"?1.8:.5;_.scale.set(m,m*.55,1),_.position.y=.015,_.renderOrder=1;const p=(n+.5)/r,R=t.minX+(t.maxX-t.minX)*p,P=t.minZ+(t.maxZ-t.minZ)*(.35+.3*(n*7%3)/2),w={kind:e,sprite:f,shadow:_,pen:t,x:R,z:P,tx:R,tz:P,speed:e==="hen"?.42:e==="horse"?.55:.38,wait:.6+Math.random()*2.2,grazing:Math.random()<.4,face:Math.random()<.5?1:-1,phase:Math.random()*6,baseScale:g,aspect:x};f.position.set(R,0,P),_.position.set(R,.015,P),this.group.add(_,f),this.animals.push(w)}update(e,t){for(const n of this.animals){let r=0;if(n.wait>0)if(n.wait-=e,n.wait<=0){n.grazing=!1;const c=n.pen.maxX-n.pen.minX,d=n.pen.maxZ-n.pen.minZ;n.tx=Math.max(n.pen.minX,Math.min(n.pen.maxX,n.x+(Math.random()-.5)*Math.min(c,4))),n.tz=Math.max(n.pen.minZ,Math.min(n.pen.maxZ,n.z+(Math.random()-.5)*Math.min(d,3)))}else n.grazing&&(r=1);else{const c=n.tx-n.x,d=n.tz-n.z,u=Math.hypot(c,d);if(u<.06)n.wait=1.4+Math.random()*2.6,n.grazing=Math.random()<.7;else{const h=Math.min(u,n.speed*e);n.x+=c/u*h,n.z+=d/u*h,Math.abs(c)>.05&&(n.face=c>0?1:-1),r=n.kind==="horse"?Math.sin(t*6+n.phase)>0?1:0:Math.sin(t*5+n.phase)>.2?1:0,n.kind!=="horse"&&(r=0)}}n.x=Math.max(n.pen.minX,Math.min(n.pen.maxX,n.x)),n.z=Math.max(n.pen.minZ,Math.min(n.pen.maxZ,n.z));const s=n.sprite.material.map;if(n.kind==="hen"){const c=Math.round((1-s.repeat.y-s.offset.y)/s.repeat.y);s.offset.set(r/2,1-(c+1)/3)}else s.offset.set(r/2,0);const l=n.wait<=0?Math.abs(Math.sin(t*7+n.phase))*.035:n.grazing?Math.sin(t*3+n.phase)*.012:0;n.sprite.position.set(n.x,l,n.z),n.sprite.scale.set(n.baseScale*n.aspect*n.face,n.baseScale,1),n.shadow.position.set(n.x,.015,n.z+.05)}}get count(){return this.animals.length}}const E_={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},T_={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Ba(i,e,t,n){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+i+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+t+'%"></div></div></div>'}function A_(i){const e=["matlagning","snickeri","overlevnad"].map(n=>{const r=i.skills[n],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),a=E_[n];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Ba("Hunger","🍲",i.needs.hunger,"fill-hunger")+Ba("Energi","⚡",i.needs.energi,"fill-energy")+Ba("Värme","🔥",i.needs.varme,"fill-warmth")+Ba("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class R_{constructor(e,t){We(this,"activeTab","player");We(this,"isOpen",!1);We(this,"resBarEl");We(this,"dayBadgeEl");We(this,"modalEl");We(this,"bodyEl");We(this,"tabBtns");var n,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const n=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=A_(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),a=r.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(h=>{const f=e.zoneTiers[h],g=f===0?"Bas":"T"+f,x=ro[h][1],_=ro[h][2],m=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?x:_,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+T_[h]+'</strong> <span class="tier-tag">'+g+'</span><div class="cost-sub">'+m+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class C_{constructor(e,t){We(this,"root");We(this,"selected","wood");We(this,"visible",!1);We(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",n.appendChild(r);for(const a of g_){const l=Qr[a],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(a===this.selected?" active":""),c.dataset.craft=a,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(a)}),n.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",a=>{a.stopPropagation(),t&&t()}),n.appendChild(s),this.chairBtn=s;for(const a of["pointerdown","pointerup","click"])n.addEventListener(a,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(e,t,n=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",n&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const n=t.dataset.craft===e;t.classList.toggle("active",n),t.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const ji="../assets/animations/",Ci=document.getElementById("scene"),Li=new Ox({canvas:Ci,antialias:!0,powerPreference:"high-performance"});Li.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Li.setSize(window.innerWidth,window.innerHeight);Li.outputColorSpace=$t;Li.toneMapping=Yu;Li.toneMappingExposure=1.06;Li.shadowMap.enabled=!0;Li.shadowMap.type=Wu;const Kt=new Op,qh=new $e("#d8cdb8"),P_=new $e("#cfdbe3"),L_=new $e("#121b2a");Kt.background=qh.clone();Kt.fog=new kc("#d8cdb8",.014);const wn=new Ln(34,window.innerWidth/window.innerHeight,.5,95),$h=new Jp(16774366,7037e3,.92);Kt.add($h);const zn=new t0(16770749,1.55);zn.position.set(14,21,12);zn.castShadow=!0;zn.shadow.mapSize.set(1024,1024);zn.shadow.camera.left=-18;zn.shadow.camera.right=18;zn.shadow.camera.top=16;zn.shadow.camera.bottom=-16;zn.shadow.camera.near=2;zn.shadow.camera.far=52;zn.shadow.bias=-8e-4;Kt.add(zn);const at=new Yh,_r=at.get();let Qe=Gs(_r.currentBaseId);Qe.mirrorX;const Ar=new vh,na=Hx();let Ze=Vh(na,Ar,Qe.id,at.getBuildingTiers(Qe.id),at.getFlexRooms(Qe.id));Kt.add(Ze.root);const bc=new w_;Kt.add(bc.group);const yt=new __;for(const i of Ze.anchors)yt.register(i);Kt.add(yt.fxGroup);const Cu=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Pu=new Set(["idle","walk","eat","craft"]),Oe=new Xc(Ar,{idle:{url:ji+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:ji+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Xx,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,na.contactShadow,.54);Oe.group.position.set(Qe.spawns.player.x,.28,Qe.spawns.player.z);Kt.add(Oe.group);const Je=new Xc(Ar,{idle:{url:ji+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:ji+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,na.contactShadow,.54);Je.group.position.set(Qe.spawns.erik.x,0,Qe.spawns.erik.z);Kt.add(Je.group);const li=new Xc(Ar,{idle:{url:ji+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:ji+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,na.contactShadow,.28);li.group.position.set(Qe.spawns.cat.x,.28,Qe.spawns.cat.z);Kt.add(li.group);const Vi=new Ah(Ar,{...Gx,portraitUrl:ji+"life/player-idle-strip.webp"}),Wi=new Ah(Ar,{...Vx,portraitUrl:ji+"life/erik-idle-strip.webp"});Kt.add(Vi.group);Kt.add(Wi.group);function D_(){var r,s,a,l;const i=Jn;if(Vi.group.visible=i,Wi.group.visible=i,(r=Oe.setBodyVisible)==null||r.call(Oe,!i),(s=Je.setBodyVisible)==null||s.call(Je,!i),Ze.setSeatedBodiesHidden(i),!i)return;const e=Ze.getSeatedPositions(),t=e.player??{x:Oe.group.position.x,z:Oe.group.position.z},n=e.erik??{x:Je.group.position.x,z:Je.group.position.z};Vi.placeAt(t.x,t.z,.28),Wi.placeAt(n.x,n.z,.28),Vi.setFacingLeft(((a=Oe.getFlipX)==null?void 0:a.call(Oe))??!1),Wi.setFacingLeft(((l=Je.getFlipX)==null?void 0:l.call(Je))??!1),Vi.update(wn),Wi.update(wn)}const Ti=new mt(new ea(.18,.34,24),new Zt({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ti.rotation.x=-Math.PI/2;Ti.visible=!1;Kt.add(Ti);let Ls=99;function I_(i,e,t){Ti.position.set(i,e+.04,t),Ti.scale.setScalar(.5),Ti.visible=!0,Ls=0}const $a=[],k_=new Qs(.12,0);function Kh(i){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const n=new mt(k_,new Zt({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;n.position.copy(i).add(new O((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),Kt.add(n),$a.push({mesh:n,vel:new O(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const uo=260,Ka=new Float32Array(uo*3),jh=new Float32Array(uo);for(let i=0;i<uo;i++)Ka[i*3]=(Math.random()-.5)*32,Ka[i*3+1]=Math.random()*14,Ka[i*3+2]=(Math.random()-.5)*28,jh[i]=1.1+Math.random()*1.3;const Kc=new dn;Kc.setAttribute("position",new Vn(Ka,3));const jc=new Wp(Kc,new xh({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));jc.visible=!1;Kt.add(jc);let fr=!1,Pn=!1,Jn=!1,ks=!1,gn=0,il=0;const Et={kitchen:_r.zoneTiers.kitchen,workshop:_r.zoneTiers.workshop,bedroom:_r.zoneTiers.bedroom,yard:_r.zoneTiers.yard},yc=["Base","T1","T2"],z_={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},rl=document.getElementById("toast"),Jh=document.getElementById("hint"),Ds=document.getElementById("btn-action");let Lu=0;function St(i){rl.textContent=i,rl.classList.add("show"),Jh.classList.add("faded"),window.clearTimeout(Lu),Lu=window.setTimeout(()=>rl.classList.remove("show"),2e3)}function Qh(){document.querySelectorAll(".upg-btn").forEach(i=>{const e=i.dataset.zone,t=Et[e];Ze.setZoneTier(e,t),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=yc[t])})}const ho=new R_(at,{onAdvanceDay:()=>{const{summary:i}=at.advanceDay(Pn);St(i)},onResetState:()=>{at.reset();const i=at.get();for(const e of["kitchen","workshop","bedroom","yard"])Et[e]=i.zoneTiers[e];bi=!1,ei=!1,Ze.setMealServed(!1),ms(),Qh(),St("Testdata nollställd (Dag 1)")}}),is=new C_(i=>{nd(i)},()=>{tf()});function ms(i){const e=at.getCraftedChairs();Ze.setCraftedChairs(e);const t=i!==void 0?i:Vt==="craft_chair";is.setChairProgress(e,xr,t)}Qh();Ze.setMealServed(_r.tableMealServed);ms(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.zone,t=(Et[e]+1)%3;if(!at.payUpgradeIfEnabled(e,t)){St("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Et[e]=t,at.setZoneTier(e,t),Ze.setZoneTier(e,t),_e&&_e.zone===e&&t<_e.minTier&&(yt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle")),Lt&&Lt.zone===e&&t<Lt.minTier&&(Lt=null),rt&&rt.zone===e&&t<rt.minTier&&(yt.releaseByOccupant("erik"),rt=null,Je.setAnim("idle")),Dt&&Dt.zone===e&&t<Dt.minTier&&(Dt=null),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=yc[t]),Kh(Ze.zoneCenters[e]),St(`${z_[e]} → ${yc[t]}`)})});const sl=document.getElementById("btn-night"),al=document.getElementById("btn-snow"),ol=document.getElementById("btn-cam");sl.addEventListener("click",()=>{fr=!fr,sl.setAttribute("aria-pressed",String(fr)),sl.innerHTML=fr?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',St(fr?"Night · Warm lanterns lit":"Swedish afternoon sun")});al.addEventListener("click",()=>{Pn=!Pn,al.setAttribute("aria-pressed",String(Pn)),al.innerHTML=Pn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ze.setSnow(Pn),jc.visible=Pn,St(Pn?"Winter snow settled":"Summer meadow restored")});ol.addEventListener("click",()=>{Jn=!Jn,ol.setAttribute("aria-pressed",String(Jn)),ol.innerHTML=Jn?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ze.tacticalGroup.visible=Jn,St(Jn?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Hn=[],Lt=null,_e=null;const Du=3.6;let cn="none",pr=0,bi=_r.tableMealServed,ei=!1,vr=0;const U_=2.8,Sc=4.5;let Mi=0;const Iu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],gs=document.createElement("div");gs.id="radio-progress";gs.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";gs.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(gs);const F_=gs.querySelector("#radio-progress-fill");function rs(){const i=(_e==null?void 0:_e.id)==="radio"&&Hn.length===0&&Mi>0;if(gs.style.display=i?"flex":"none",i){const e=Math.max(0,Math.min(100,(Sc-Mi)/Sc*100));F_.style.width=e.toFixed(1)+"%"}}function N_(){Mi=0,rs();const i=at.completeRadioScan("player"),e=Iu[(i.signals-1)%Iu.length],t=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";St(`📻 ${e} (+10 Humör · +25 XP)${t}`),yt.releaseByOccupant("player"),_e=null,Ze.setStationOccupied("radio",null),Oe.group.visible=!0,Oe.setAnim("idle")}let Vt="none",br=0,Kn="wood",ll="wood",Cs=0,Ws=[...Qe.spawns.erikSpots];const B_=["workbench","well"],O_=.72,H_=2.5;let Cn=[],Dt=null,rt=null,vi=1.6,Mr=0;function Jc(i){((rt==null?void 0:rt.id)===i||(Dt==null?void 0:Dt.id)===i)&&(yt.releaseByOccupant("erik"),rt=null,Dt=null,Mr=(Mr+1)%Ws.length,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},Ws[Mr]),vi=2.6)}function Qc(i){return i==="table_seat_front_left"?at.getCraftedChairs()>=1:i==="table_seat_front_right"?at.getCraftedChairs()>=2:!0}function ed(i,e){let t=null,n=1/0;for(const r of Wh){if(!Qc(r))continue;const s=yt.get(r);if(!s)continue;const a=e!=="player"&&((_e==null?void 0:_e.id)===r||(Lt==null?void 0:Lt.id)===r),l=e!=="erik"&&((rt==null?void 0:rt.id)===r||(Dt==null?void 0:Dt.id)===r);if(a||l)continue;const c=Math.hypot(i.x-s.standPos.x,i.z-s.standPos.z);c<n&&(n=c,t=s)}return t}function X_(){return mn(rt==null?void 0:rt.id)||mn(Dt==null?void 0:Dt.id)}function G_(){const i=ed({x:Je.group.position.x,z:Je.group.position.z},"erik");i&&(yt.releaseByOccupant("erik"),rt=null,Dt=i,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},i.standPos))}function ef(){if(at.get().tableMealServed||bi)return St("Mat står redan på bordet — ät upp den först!"),!1;const i=yt.get("counter");return i?(cn="chop",pr=0,kn(i.standPos,i,!0),St("Går till bänken för att laga mat..."),!0):!1}function td(i){Kn=i,is.setSelected(i)}function nd(i){i&&Zh(i)&&td(i);const e=yt.get("workbench");return e?Et[e.zone]<e.minTier?(kn(e.standPos,null),St(e.coldMessage),!1):(Vt="craft",br=0,kn(e.standPos,e,!1,!0),ms(),St(Qr[Kn].startToast),!0):!1}function tf(){if(at.getCraftedChairs()>=xr)return St("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=yt.get("workbench");return i?Et[i.zone]<i.minTier?(kn(i.standPos,null),St("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(td("wood"),Vt="craft_chair",br=0,kn(i.standPos,i,!1,!0),ms(),St("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function id(){return bi||at.get().tableMealServed}function V_(i){if(!id())return!1;if(ei&&(!i||(_e==null?void 0:_e.id)===i||(Lt==null?void 0:Lt.id)===i))return!0;let e=null;if(i&&mn(i)&&Qc(i)&&(e=yt.get(i)??null),e||(e=ed({x:Oe.group.position.x,z:Oe.group.position.z},"player")),!e){if(e=yt.get("table_seat_left")??null,!e)return!1;Jc(e.id)}return kn(e.standPos,e),ei=!0,vr=0,St("Sätter sig och äter varm gryta"),!0}function W_(){if(ei=!1,vr=0,Mi=0,rs(),id()){const i=X_();at.eatTableMeal("player",!i),i||(bi=!1,Ze.setMealServed(!1)),St("Mätt & varm (+Hunger, +Energi)")}yt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle")}function kn(i,e=null,t=!1,n=!1){ei=!1,vr=0,t||(cn="none",pr=0),n||(Vt="none",br=0),yt.releaseByOccupant("player"),_e=null,Lt=e,e&&Jc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";Hn=Gi({x:Oe.group.position.x,z:Oe.group.position.z},i,r);const s=co(i)==="yard"?0:.28;I_(i.x,s,i.z),Jh.classList.add("faded")}function rd(i){if(i==="counter"||i==="stove")return ef();if(i==="workbench")return nd();if(mn(i)&&!Qc(i))return St("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||mn(i))&&id())return V_(mn(i)?i:void 0);const e=yt.get(i);return e?Et[e.zone]<e.minTier?(kn(e.standPos,null),St(e.coldMessage),!1):(kn(e.standPos,e),St(`Walking to ${e.label}`),!0):!1}let jn=null;Ds.addEventListener("click",()=>{jn&&rd(jn.id)});const ku=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let cl=[],dl=1.6,ul=0;function zu(){const i=(_e==null?void 0:_e.id)??(Lt==null?void 0:Lt.id);return i==="counter"||i==="stove"}function hl(i,e,t,n,r=!1){if(e.length===0)return!1;const s=e[0],a=s.x-i.group.position.x,l=s.z-i.group.position.z,c=Math.hypot(a,l);Math.abs(a)>.04&&i.setFlipX(a<0),c<=t*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,e.shift()):(i.group.position.x+=a/c*t*n,i.group.position.z+=l/c*t*n);const d=Vs({x:i.group.position.x,z:i.group.position.z},r);i.group.position.x=d.x,i.group.position.z=d.z;const u=co(d)==="yard"?0:.28;return i.group.position.y+=(u-i.group.position.y)*Math.min(1,n*12),e.length>0}const In=new O(0,.4,-.4);let ai=window.innerWidth<520?1.78:1.48;function Zs(){In.x=Math.max(-26,Math.min(26,In.x)),In.z=Math.max(-20,Math.min(22,In.z)),ai=Math.max(.62,Math.min(3.2,ai))}function nf(i){il+=((Jn?1:0)-il)*Math.min(1,i*5.5);const t=new O(0,14.5,16.5),n=new O(0,22,6.2),r=t.lerp(n,il).multiplyScalar(ai);wn.position.copy(In).add(r),wn.lookAt(In.x,.2,In.z)}const fl=new i0,pl=new pt,ii=new Map;let wr=null,yr=null,Ys=!1,ss=0;function Z_(i,e){const t=Ci.getBoundingClientRect();pl.x=(i-t.left)/t.width*2-1,pl.y=-((e-t.top)/t.height)*2+1,fl.setFromCamera(pl,wn);const n=[];for(const a of yt.all())for(const l of a.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&n.push(l)}const r=fl.intersectObjects(n,!1);if(r.length>0){const a=r[0].object.userData.station;if(yt.get(a)){rd(a);return}}const s=fl.intersectObjects(Ze.walkableMeshes,!1);if(s.length>0){const a=s[0].point;kn({x:a.x,z:a.z},null)}}Ci.addEventListener("pointerdown",i=>{if(!ho.isDrawerOpen()){if(Ci.setPointerCapture(i.pointerId),ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===1)wr={x:i.clientX,y:i.clientY},yr={x:i.clientX,y:i.clientY},Ys=!1;else if(ii.size===2){const e=[...ii.values()];ss=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Ys=!0}}});Ci.addEventListener("pointermove",i=>{if(ii.has(i.pointerId)){if(ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===2){const e=[...ii.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);ss>0&&(ai*=ss/Math.max(10,t),Zs()),ss=t;return}if(wr&&yr){if(Math.hypot(i.clientX-wr.x,i.clientY-wr.y)>9&&(Ys=!0),Ys){const t=i.clientX-yr.x,n=i.clientY-yr.y,r=.024*ai;In.x-=t*r,In.z-=n*r,Zs()}yr={x:i.clientX,y:i.clientY}}}});Ci.addEventListener("pointerup",i=>{ii.delete(i.pointerId),ii.size===0&&(!Ys&&wr&&Z_(i.clientX,i.clientY),wr=null,yr=null,ss=0)});Ci.addEventListener("pointercancel",i=>{ii.delete(i.pointerId),wr=null,yr=null,ss=0});Ci.addEventListener("wheel",i=>{i.preventDefault(),ai*=i.deltaY>0?1.07:.93,Zs()},{passive:!1});window.addEventListener("resize",()=>{wn.aspect=window.innerWidth/window.innerHeight,wn.updateProjectionMatrix(),Li.setSize(window.innerWidth,window.innerHeight)});const Y_={0:new $e(11708828),1:new $e(14143166),2:new $e(15590095)},q_={0:new $e(4871531),1:new $e(6581373),2:new $e(8156786)},$_=new $e(16578282),K_=new $e(14542576),j_=new $e(6190745),J_=new $e(16754773),Q_=new $e(16743994),ml=new $e,Uu=new $e;function rf(i,e,t){const n=co({x:i,z:e});if(n==="yard")ml.copy(Pn?K_:$_).lerp(j_,gn);else{const a=Et[n];ml.copy(Y_[a]).lerp(q_[a],gn)}let r=0,s=!1;for(const a of Ze.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(n==="yard"))continue;const c=i-a.light.position.x,d=e-a.light.position.z,u=c*c+d*d,h=Math.max(3.2,a.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),x=Math.pow(1-f/h,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&Et.kitchen===0&&x>r&&(s=!0),r=Math.min(.78,r+x*(.42+gn*.36))}}if(t.copy(ml),r>.01){const a=s?Q_:J_;t.lerp(a,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return n==="yard"?Hi.lerp(.78,.42,gn):Hi.lerp(.72,.48,gn)}function e2(i,e){return rf(i.x,i.z,e)}function gl(i,e){const t=rf(i.group.position.x,i.group.position.z,Uu);i.setLighting(Uu,t,e)}let Fu=performance.now(),Oi=0;const xl=new $e;function sf(i){var B,z;requestAnimationFrame(sf);const e=Math.min(.05,(i-Fu)/1e3);Fu=i,Oi+=e,nf(e),bc.sync(Qi(Qe.id),at.getBuildingTiers(Qe.id)),bc.update(e,Oi),gn+=((fr?1:0)-gn)*Math.min(1,e*3.8);const n=Pn?P_:qh;xl.copy(n).lerp(L_,gn),Kt.background.copy(xl),Kt.fog.color.copy(xl),zn.intensity=Hi.lerp(Pn?1.45:1.55,.14,gn),zn.color.setRGB(Hi.lerp(1,.48,gn),Hi.lerp(.9,.58,gn),Hi.lerp(.75,.85,gn)),$h.intensity=Hi.lerp(.92,.21,gn),Ze.setNight(gn);const r=yt.getActiveStationIds();Ze.setActiveStations(r);const s=r.has("stove"),a=r.has("workbench");for(const A of Ze.warmLights){const S=(!A.light.parent||A.light.parent.visible)&&Et[A.zone]>=A.minTier,b=1+Math.sin(Oi*7.5+A.light.position.x*2)*A.flicker*.25+Math.sin(Oi*13.2)*A.flicker*.12,U=A.zone==="kitchen"?Et.kitchen===0?.48:Et.kitchen===1?.54:.6:A.zone==="workshop"&&a?.55:.18,Z=Hi.lerp(U,1.35,gn);let G=1;A.zone==="kitchen"&&s&&(G=Et.kitchen===0?1.48:1.25),A.zone==="workshop"&&a&&(G=1.38),A.light.intensity=S?A.baseIntensity*Z*b*G:0}const l=Vt==="carry_store";if(hl(Oe,Hn,l?Du*O_:Du,e,zu()))Oe.setAnim(l?"carry_box":cn==="carry_serve"?"carry":"walk");else if(Lt)if(Et[Lt.zone]>=Lt.minTier)if(Jc(Lt.id),yt.reserve(Lt.id,"player"),_e=Lt,Lt=null,Oe.setFlipX(Tu(_e)),Oe.setAnim(Fa(_e.verb,Cu,{tier:Et[_e.zone],anchor:_e,craftCategory:Kn})),St(_e.id==="workbench"?Vt==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Qr[Kn].workToast:_e.activeToast(Et[_e.zone])),cn==="chop"&&_e.id==="counter")pr=3.4;else if(cn==="cook"&&_e.id==="stove")pr=3.8;else if(ei&&mn(_e.id))vr=U_,Oe.setAnim("eat");else if(cn==="carry_serve"&&_e.id==="table_serve"){const A=at.completeMealCook(Et.kitchen);bi=!0,Ze.setMealServed(!0);const L=A.leveledUp?" · Matlagning NIVA UPP!":"";St(`Mat serverad! +${A.yieldMeals} Måltid (+28 XP)${L}`),G_(),cn="served_pause",pr=1.1}else if((Vt==="craft"||Vt==="craft_chair")&&_e.id==="workbench")br=Vt==="craft_chair"?3.2:3.6;else if(Vt==="carry_store"&&_e.id==="hall_storage"){const A=at.completeWorkbenchCraft("player",Et.workshop);Ze.setCraftStored(!1),Oe.setAnim("place_box");const L=A.unlockedGear?` · Ny: ${A.unlockedGear}!`:"";St(`${Qr[Kn].doneToast} +${A.virkeGain} Virke (+${Qr[Kn].xp} XP)${L}`),Vt="stored_pause",br=H_}else _e.id==="radio"?(Mi=Sc,rs()):(_e.id==="well"||_e.id==="bed")&&(Cs=2.8);else St(Lt.coldMessage),Lt=null,_e=null,cn="none",Oe.setAnim("idle");else if(_e)if(Et[_e.zone]>=_e.minTier){if(Vt==="stored_pause"&&_e.id==="hall_storage"?Oe.setAnim("place_box"):Oe.setAnim(ei&&mn(_e.id)?"eat":Fa(_e.verb,Cu,{tier:Et[_e.zone],anchor:_e,craftCategory:Kn})),ei&&mn(_e.id)&&(vr-=e,vr<=0&&W_()),_e.id==="radio"&&Mi>0&&(Mi-=e,rs(),Mi<=0&&N_()),Cs>0&&(Cs-=e,Cs<=0&&_e)){const A=_e.id;if(A==="workbench"){const L=at.completeWorkbenchCraft("player",Et.workshop),S=L.unlockedGear?` · Ny: ${L.unlockedGear}!`:"";St(`+${L.virkeGain} Virke (+24 Snickeri XP)${S}`)}else if(A==="well"){const L=at.completeWellDraw("player",Et.yard);St(`+${L.waterGain} Vatten (+18 Överlevnad XP)`)}else if(A==="radio"){const L=at.completeRadioScan("player");St(`Radiosignal #${L.signals} mottagen! (+25 Överlevnad XP)`)}else A==="bed"&&(at.completeBedRest("player",Et.bedroom),St("Utvilad! +Energi & +Värme"));Cs=4.2}if(cn!=="none"&&(pr-=e,pr<=0))if(cn==="chop"){const A=yt.get("stove");A&&(cn="cook",kn(A.standPos,A,!0))}else if(cn==="cook"){const A=yt.get("table_serve");A&&(cn="carry_serve",kn(A.standPos,A,!0),St("Carrying hot stew to the kitchen table..."))}else cn==="served_pause"&&(yt.releaseByOccupant("player"),_e=null,cn="none",Oe.setAnim("idle"));if(Vt!=="none"&&(br-=e,br<=0))if(Vt==="craft"){const A=yt.get("hall_storage");A&&(Vt="carry_store",kn(A.standPos,A,!1,!0),St(Qr[Kn].carryToast))}else if(Vt==="craft_chair"){const A=at.completeChairCraft("player");Vt="none",yt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle"),ms();const L=A.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",S=Ze.getSeatSurface(L);S&&Kh(new O(S.seatCenter.x,S.seatTopY+.35,S.seatCenter.z));const b=A.leveledUp?" · Snickeri NIVÅ UPP!":"";St("Ny köksstol placerad framför bordet! ("+A.craftedChairs+"/"+A.maxChairs+" · +"+A.xp+" XP)"+b)}else Vt==="stored_pause"&&(Ze.setCraftStored(!0),yt.releaseByOccupant("player"),_e=null,Vt="none",Oe.setAnim("idle"))}else yt.releaseByOccupant("player"),_e=null,cn="none",Oe.setAnim("idle");else Oe.setAnim("idle");{const A=yt.get("workbench"),L=!!A&&Et[A.zone]>=A.minTier,S=(_e==null?void 0:_e.id)==="workbench"||(Lt==null?void 0:Lt.id)==="workbench",b=(rt==null?void 0:rt.id)==="workbench",U=(jn==null?void 0:jn.id)==="workbench",Z=Vt==="craft"||Vt==="craft_chair",G=L&&!ho.isDrawerOpen()&&(U||S||Z);is.setVisible(G),is.setChairProgress(at.getCraftedChairs(),xr,Vt==="craft_chair");const j=S||Z?Kn:b?ll:Kn,te=(_e==null?void 0:_e.id)==="workbench"||(rt==null?void 0:rt.id)==="workbench";Ze.setCraftCategoryProps(j,L&&te),Ze.setWorkbenchCrafting(L&&te),yt.setCraftCategory(j)}let d=null,u=2.45;for(const A of yt.all()){if(mn(A.id)||A.id==="table_serve"||Et[A.zone]<A.minTier)continue;const L=Math.hypot(Oe.group.position.x-A.standPos.x,Oe.group.position.z-A.standPos.z);L<u&&(u=L,d=A)}if(jn=d,jn&&!_e?((jn.id==="counter"||jn.id==="stove")&&(at.get().tableMealServed||bi)?Ds.textContent="Mat står på bordet":Ds.textContent=jn.actionLabel(Et[jn.zone]),Ds.classList.remove("hidden")):Ds.classList.add("hidden"),Cn.length>0){const A=mn(Dt==null?void 0:Dt.id)?2.85:1.85;hl(Je,Cn,A,e),Je.setAnim("walk")}else if(Dt)if(mn(Dt.id)&&((_e==null?void 0:_e.id)===Dt.id||(Lt==null?void 0:Lt.id)===Dt.id)){const A=ed({x:Je.group.position.x,z:Je.group.position.z},"erik");A?(Dt=A,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},A.standPos)):(Dt=null,vi=1.5)}else Et[Dt.zone]>=Dt.minTier&&yt.reserve(Dt.id,"erik")?(rt=Dt,Dt=null,Je.setFlipX(Tu(rt)),Je.setAnim(Fa(rt.verb,Pu,{tier:Et[rt.zone],anchor:rt,craftCategory:ll})),mn(rt.id)?(vi=9.5,St("Erik sat down to enjoy the warm stew!")):vi=5.5+Math.random()*2.5):(Dt=null,vi=1.2);else if(Je.setAnim(rt?Fa(rt.verb,Pu,{tier:Et[rt.zone],anchor:rt,craftCategory:ll}):"idle"),vi-=e,vi<=0){if(rt){if(mn(rt.id)&&(bi||at.get().tableMealServed)){const L=ei||mn(_e==null?void 0:_e.id)||mn(Lt==null?void 0:Lt.id),S=at.eatTableMeal("erik",!L);L||(bi=!1,Ze.setMealServed(!1)),St(`Erik åt upp grytan! +${S.hungerGain} Hunger, +${S.humorGain} Humör`)}else if(rt.id==="workbench"){const L=at.completeWorkbenchCraft("erik",Et.workshop);St(`Erik snickrade: +${L.virkeGain} Virke`)}else if(rt.id==="well"){const L=at.completeWellDraw("erik",Et.yard);St(`Erik hämtade vatten: +${L.waterGain} Vatten`)}yt.releaseByOccupant("erik"),rt=null}const A=Math.random()<.72?yt.pickNpcAnchor("erik",Et,B_):null;A?(Dt=A,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},A.standPos)):(Mr=(Mr+1)%Ws.length,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},Ws[Mr]),vi=3+Math.random()*2.2)}Vt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"?(Oe.setAnim("place_box"),Oe.setPlaybackRate(1),Oe.getFrame()>=3&&Ze.setCraftStored(!0)):Oe.setPlaybackRate(1),Ze.setStationOccupied("workbench",null);let h=!1,f=!1;for(const A of Wh){const L=(_e==null?void 0:_e.id)===A&&Hn.length===0?{occupant:"player",variant:"eat"}:(rt==null?void 0:rt.id)===A&&Cn.length===0?{occupant:"erik",variant:"eat"}:null;Ze.setStationOccupied(A,L),(L==null?void 0:L.occupant)==="player"&&(h=!0),(L==null?void 0:L.occupant)==="erik"&&(f=!0)}const g=(_e==null?void 0:_e.id)==="radio"&&Hn.length===0&&Et.bedroom>=1?{occupant:"player",variant:"radio"}:null;Ze.setStationOccupied("radio",g),g&&(h=!0),rs(),Oe.group.visible=!h,Je.group.visible=!f;const x=Hn.length===0&&_e?Ze.getWorktopSurface(_e.id):null,_=Cn.length===0&&rt?Ze.getWorktopSurface(rt.id):null,m=(_e==null?void 0:_e.id)==="workbench"&&Hn.length===0,p=(rt==null?void 0:rt.id)==="workbench"&&Cn.length===0,R=Vt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"&&Hn.length===0,P=((_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&Hn.length===0;xu(Oe,m||R||P),xu(Je,p),x&&(m||R||(_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&(Oe.group.position.x=x.standPos.x,Oe.group.position.z=x.standPos.z,Oe.setFlipX(x.facingFlipX)),_&&p&&(Je.group.position.x=_.standPos.x,Je.group.position.z=_.standPos.z,Je.setFlipX(_.facingFlipX));{const A=Oe.group.position,L=Je.group.position,S=L.x-A.x,b=L.z-A.z,U=Math.hypot(S,b);if(U>.001&&U<.72&&Hn.length===0&&Cn.length===0){const j=(.72-U)*.5,te=S/U,ne=b/U;rt?_e||(A.x-=te*j,A.z-=ne*j):(L.x+=te*j,L.z+=ne*j)}const Z=Vs({x:A.x,z:A.z},zu());A.x=Z.x,A.z=Z.z;const G=Vs({x:L.x,z:L.z});L.x=G.x,L.z=G.z}if(!h&&Hn.length===0&&(_e==null?void 0:_e.id)==="bed"?(Oe.setAnim("sleep"),Ze.applyBedRest(Oe,!0),ks=!0):ks&&(Ze.applyBedRest(Oe,!1),ks=!1,Oe.group.position.y=co({x:Oe.group.position.x,z:Oe.group.position.z})==="yard"?0:.28,Oe.getAnim()==="sleep"&&Oe.setAnim("idle")),cl.length>0?(hl(li,cl,1.45,e),li.setAnim("walk")):(li.setAnim("idle"),dl-=e,dl<=0&&(ul=(ul+1)%ku.length,cl=Gi({x:li.group.position.x,z:li.group.position.z},ku[ul]),dl=2.8+Math.random()*3)),gl(Oe,e),gl(Je,e),gl(li,e),Oe.update(e,wn),Je.update(e,wn),li.update(e,wn),Ze.updateStationStates(e,wn,e2),Ze.updateProps(Oi,wn),yt.update(e,Oi,Et),window.__hd2dState={currentBaseId:Qe.id,currentBaseName:Qe.name,playerAnim:Oe.getAnim(),playerFrame:Oe.getFrame(),playerPos:{x:+Oe.group.position.x.toFixed(2),z:+Oe.group.position.z.toFixed(2)},playerWallViolation:vu({x:Oe.group.position.x,z:Oe.group.position.z}),erikPos:{x:+Je.group.position.x.toFixed(2),z:+Je.group.position.z.toFixed(2)},erikWallViolation:vu({x:Je.group.position.x,z:Je.group.position.z}),zoneTiers:{...Et},isNight:fr,workingStation:(_e==null?void 0:_e.id)??null,erikStation:(rt==null?void 0:rt.id)??null,erikAnim:Je.getAnim(),mealStep:cn,mealServed:bi,playerEatingMeal:ei,playerEatTimer:+vr.toFixed(2),workshopStep:Vt,craftCategory:Kn,craftedChairs:at.getCraftedChairs(),craftPickerVisible:is.isVisible(),activeStations:[...r],stationStates:Ze.getStationStates(),playerVisible:Oe.group.visible,erikVisible:Je.group.visible,isTactical:Jn,playerIconVisible:Vi.group.visible,erikIconVisible:Wi.group.visible,playerBodyVisible:Oe.group.visible&&(((B=Oe.isBodyVisible)==null?void 0:B.call(Oe))??!0),erikBodyVisible:Je.group.visible&&(((z=Je.isBodyVisible)==null?void 0:z.call(Je))??!0),playerIconPos:{x:+Vi.group.position.x.toFixed(2),z:+Vi.group.position.z.toFixed(2)},erikIconPos:{x:+Wi.group.position.x.toFixed(2),z:+Wi.group.position.z.toFixed(2)},surfaces:Ze.getSurfacesSummary()},Jn&&(Ze.sightConePivot.rotation.y=Math.PI*.85+Math.sin(Oi*.75)*.52),Ls<.55){Ls+=e;const A=Ls/.55;Ti.scale.setScalar(.6+A*1.45),Ti.material.opacity=(1-A)*.85,Ls>=.55&&(Ti.visible=!1)}for(let A=$a.length-1;A>=0;A--){const L=$a[A];if(L.life+=e,L.life>=L.maxLife){Kt.remove(L.mesh),L.mesh.material.dispose(),$a.splice(A,1);continue}L.vel.y-=4.2*e,L.mesh.position.addScaledVector(L.vel,e);const S=L.life/L.maxLife;L.mesh.scale.setScalar(1-S*.7),L.mesh.material.opacity=(1-S)*.9}if(Pn){const A=Kc.attributes.position;for(let L=0;L<uo;L++){let S=A.getY(L)-jh[L]*e,b=A.getX(L)+Math.sin(Oi*1.2+L)*.35*e;S<.1&&(S=13.5,b=(Math.random()-.5)*32),A.setXY(L,b,S)}A.needsUpdate=!0}D_(),Li.render(Kt,wn)}window.__hd2dScene=Kt;window.__hd2dGoToStation=i=>rd(i);window.__hd2dStartMealFlow=()=>ef();window.__hd2dProject=(i,e,t)=>{const n=new O(i,e,t).project(wn),r=Ci.getBoundingClientRect();return{x:r.left+(n.x+1)/2*r.width,y:r.top+(1-n.y)/2*r.height}};window.__hd2dStartWorkshopFlow=i=>nd(i);window.__hd2dStartChairCraftFlow=()=>tf();window.__hd2dSetCraftedChairs=i=>{const e=at.setCraftedChairs(i);return ms(),e};window.__hd2dSetCraftCategory=i=>Zh(i)?(td(i),!0):!1;window.__hd2dWalkPlayerTo=(i,e)=>kn({x:i,z:e},null);window.__hd2dGameState=()=>at.get();window.__hd2dOpenSheet=i=>ho.open(i);window.__hd2dCloseSheet=()=>ho.close();window.__hd2dAssignErik=i=>{const e=yt.get(i);return!e||Et[e.zone]<e.minTier?!1:(yt.releaseByOccupant("erik"),rt=null,Dt=e,Cn=Gi({x:Je.group.position.x,z:Je.group.position.z},e.standPos),!0)};const _l=document.getElementById("btn-base-prev"),vl=document.getElementById("btn-base-next"),Ai=document.getElementById("btn-base-picker"),Nu=document.getElementById("base-ico"),Bu=document.getElementById("base-idx"),Ou=document.getElementById("base-name"),ri=document.getElementById("base-modal"),bl=document.getElementById("base-modal-body"),yl=document.getElementById("base-modal-close"),t2={kitchen:"Kök",wash_sauna:"Bastu",barn_workshop:"Verkstad",crop_field:"Åker",cow_pasture:"Kohage",horse_paddock:"Hästhage",garden_greenhouse:"Växthus",chicken_coop:"Hönsgård",well_water:"Brunn",root_cellar:"Jordkällare",latrine:"Kompost",generator:"Elverk",lookout:"Utkik",fence_gate:"Staket"};function n2(i){const t=Qi(Qe.id).outdoor,n=r=>({x:(r.minX+r.maxX)*.5,z:(r.minZ+r.maxZ)*.5});return i==="crop_field"&&t.cropField?n(t.cropField.bounds):i==="cow_pasture"&&t.cowPasture?n(t.cowPasture.bounds):i==="horse_paddock"&&t.horsePaddock?n(t.horsePaddock.bounds):i==="garden_greenhouse"&&t.gardenGreenhouse?n(t.gardenGreenhouse.bounds):i==="chicken_coop"&&t.chickenCoop?{x:t.chickenCoop.x,z:t.chickenCoop.z}:i==="wash_sauna"&&t.sauna?{x:t.sauna.x,z:t.sauna.z}:i==="latrine"&&t.latrine?{x:t.latrine.x,z:t.latrine.z}:i==="root_cellar"&&t.rootCellar?{x:t.rootCellar.x,z:t.rootCellar.z}:i==="well_water"?{x:t.well.x,z:t.well.z}:i==="generator"?{x:t.generator.x,z:t.generator.z}:i==="lookout"&&t.lookout?{x:t.lookout.x,z:t.lookout.z}:i==="fence_gate"?{x:t.frontFence.gateX,z:t.frontFence.z}:i==="kitchen"?{x:Ze.zoneCenters.kitchen.x,z:Ze.zoneCenters.kitchen.z}:i==="barn_workshop"?{x:Ze.zoneCenters.workshop.x,z:Ze.zoneCenters.workshop.z}:i==="wash_sauna"?{x:Ze.zoneCenters.kitchen.x,z:Ze.zoneCenters.kitchen.z}:{x:0,z:0}}function sd(){const i=Qe.id,e=window.innerWidth<520;i==="house_3_veranda"?(In.set(2.4,.4,3),ai=e?2.15:1.92):i==="farm_1_courtyard"||i==="farm_2_hillside"||i==="farm_3_stream"?(In.set(.6,.4,1.2),ai=e?3.15:2.72):(In.set(0,0,0),ai=e?1.78:1.48),Zs()}function fo(){const i=document.getElementById("bldg-scroll");if(!i)return;const e=Qi(Qe.id),t=at.getBuildingTiers(Qe.id);i.innerHTML=Wc(e).map(n=>{const r=t[n.key]??0,s=r===0?"Av":"T"+r,a=t2[n.key]??n.label;return`<div class="bldg-pill" data-tier="${r}" data-bldg-pill="${n.key}">
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="-1" aria-label="Sänk ${a}" ${r<=0?"disabled":""}>−</button>
      <button class="bldg-focus" type="button" data-bldg-focus="${n.key}" title="${n.label}">
        <span class="bldg-ico">${n.icon}</span>
        <span class="bldg-name">${a}</span>
        <span class="bldg-badge">${s}</span>
      </button>
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="1" aria-label="Höj ${a}" ${r>=n.maxTier?"disabled":""}>+</button>
    </div>`}).join("")}function af(){Nu&&(Nu.textContent=Qe.icon),Bu&&(Bu.textContent=`${Qe.index}/9`),Ou&&(Ou.textContent=Qe.name);const i=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');i&&(i.textContent=Qe.yardButtonLabel??"Yard"),fo()}function i2(){bl&&(bl.innerHTML=qx.map(i=>{const e=i.bases.map(t=>{const n=t.id===Qe.id,r=n?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${n?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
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
    </section>`}).join(""),bl.querySelectorAll(".base-item[data-base-id]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.baseId;e&&(mo(e),po())})}))}function r2(){ri&&(i2(),ri.classList.remove("hidden"),Ai==null||Ai.setAttribute("aria-expanded","true"))}function po(){ri&&(ri.classList.add("hidden"),Ai==null||Ai.setAttribute("aria-expanded","false"))}function mo(i){const e=Gs(i);if(!e.ready)return!1;if(e.id===Qe.id)return!0;ks&&(Ze.applyBedRest(Oe,!1,"bed"),ks=!1),Hn=[],Lt=null,_e=null,cn="none",ei=!1,Mi=0,rs(),Vt="none",is.setVisible(!1),Cn=[],Dt=null,rt=null,vi=1.8,yt.clear(),Kt.remove(Ze.root),Ze.dispose(),Qe=e,at.setBaseId(Qe.id),Qe.mirrorX,Ws=[...Qe.spawns.erikSpots],Mr=0,Ze=Vh(na,Ar,Qe.id,at.getBuildingTiers(Qe.id),at.getFlexRooms(Qe.id)),Kt.add(Ze.root);for(const t of Ze.anchors)yt.register(t);for(const t of["kitchen","workshop","bedroom","yard"])Ze.setZoneTier(t,Et[t]);return Ze.setSnow(Pn),Ze.setNight(gn),Ze.tacticalGroup.visible=Jn,Ze.setCraftedChairs(at.getCraftedChairs()),Ze.setMealServed(at.get().tableMealServed),Oe.group.visible=!0,Oe.setAnim("idle"),Oe.group.position.set(Qe.spawns.player.x,.28,Qe.spawns.player.z),Je.group.visible=!0,Je.setAnim("idle"),Je.group.position.set(Qe.spawns.erik.x,0,Qe.spawns.erik.z),li.group.position.set(Qe.spawns.cat.x,.28,Qe.spawns.cat.z),sd(),af(),St(`${Qe.icon} Bytte bas till ${Qe.name}`),!0}_l==null||_l.addEventListener("click",i=>{i.stopPropagation(),mo(Uh(Qe.id,-1).id)});vl==null||vl.addEventListener("click",i=>{i.stopPropagation(),mo(Uh(Qe.id,1).id)});Ai==null||Ai.addEventListener("click",i=>{i.stopPropagation(),ri!=null&&ri.classList.contains("hidden")?r2():po()});yl==null||yl.addEventListener("click",()=>po());ri==null||ri.addEventListener("click",i=>{i.target===ri&&po()});af();window.__hd2dSwitchBase=i=>mo(i);const Sl=document.getElementById("btn-buildings"),Gn=document.getElementById("buildings-modal"),Hu=document.getElementById("buildings-modal-title"),$r=document.getElementById("buildings-modal-body"),Ml=document.getElementById("buildings-modal-close");function ad(){yt.clear();for(const i of Ze.anchors)yt.register(i)}function Mc(i,e,t){const n=at.setFlexRoom(i,{role:e,tier:t},Qe.id);Ze.setFlexRoom(i,n.role,n.tier),ad();const r=Zx(n.role),a=Qi(Qe.id).rooms.find(l=>l.id===i);St(`🧩 ${(a==null?void 0:a.label)??i}: ${r.icon} ${r.label} (T${n.tier})`),go()}function od(i,e){const t=at.setBuildingTier(i,e,Qe.id);Ze.setBuildingTier(i,t),ad();const n=Xn.find(s=>s.key===i),r=(n==null?void 0:n.tierLabels[t])??"T"+t;St(`${(n==null?void 0:n.icon)??"🧱"} ${(n==null?void 0:n.label)??i}: ${r}`),go(),fo()}function of(i){at.setAllBuildingTiers(i,Qe.id);for(const e of["kitchen","workshop","bedroom","yard"])Et[e]=i;Ze.setAllBuildingTiers(i),ad(),St(i===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${i}`),go(),fo()}function go(){if(!$r)return;const i=Qi(Qe.id);Hu&&(Hu.textContent=`Byggnader & Flexrum · ${Qe.name}`);const e=i.rooms.filter(a=>a.kind==="flex"),t=at.getFlexRooms(Qe.id),n=at.getBuildingTiers(Qe.id),r=e.map(a=>{const l=t[a.id]??{role:a.defaultRole,tier:2},c=fc.map(h=>`<button class="flex-role-pill${h.role===l.role?" active":""}" type="button" data-flex-room="${a.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${a.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${a.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=Wc(i).map(a=>{const l=n[a.key]??0,c=l===2?"t2":l===1?"t1":"",d=a.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${a.key}">
      <span class="bldg-row-left"><span>${a.icon}</span><span>${a.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");$r.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,$r.querySelectorAll("[data-all-tier]").forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.allTier);of(l)})}),$r.querySelectorAll("[data-flex-room][data-flex-role]").forEach(a=>{a.addEventListener("click",()=>{Mc(a.dataset.flexRoom,a.dataset.flexRole)})}),$r.querySelectorAll("[data-flex-tier-room]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.flexTierRoom,c=at.getFlexRoom(l,Qe.id),d=(c.tier+1)%3;Mc(l,c.role,d)})}),$r.querySelectorAll("[data-bldg-key]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.bldgKey,c=Xn.find(f=>f.key===l),d=at.getBuildingTier(l,Qe.id),u=c?c.maxTier:2,h=(d+1)%(u+1);od(l,h)})})}function lf(){Gn&&(go(),Gn.classList.remove("hidden"))}function xo(){Gn==null||Gn.classList.add("hidden")}Sl==null||Sl.addEventListener("click",i=>{i.stopPropagation(),Gn!=null&&Gn.classList.contains("hidden")?lf():xo()});Ml==null||Ml.addEventListener("click",()=>xo());Gn==null||Gn.addEventListener("click",i=>{i.target===Gn&&xo()});var Xu;(Xu=document.getElementById("bldg-scroll"))==null||Xu.addEventListener("click",i=>{const e=i.target.closest("button");if(!e)return;const t=e.getAttribute("data-bldg-focus");if(t){const r=n2(t);In.set(r.x,.4,r.z),ai=Math.min(ai,window.innerWidth<520?1.35:1.15),Zs();return}const n=e.getAttribute("data-bldg-step");if(n){const r=Number(e.getAttribute("data-dir")||"0"),s=Xn.find(c=>c.key===n),a=at.getBuildingTier(n,Qe.id),l=Math.max(0,Math.min((s==null?void 0:s.maxTier)??2,a+r));l!==a&&od(n,l)}});var Gu;(Gu=document.getElementById("btn-overview"))==null||Gu.addEventListener("click",()=>sd());fo();sd();window.__hd2dSetFlexRoom=(i,e,t)=>Mc(i,e,t);window.__hd2dSetBuildingTier=(i,e)=>od(i,e);window.__hd2dSetAllBuildingTiers=i=>of(i);window.__hd2dOpenBuildings=()=>lf();window.__hd2dCloseBuildings=()=>xo();nf(1);requestAnimationFrame(sf);
